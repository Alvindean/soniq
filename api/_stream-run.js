// Running a built prompt for /api/stream: paid plans buffer + score + retry,
// the free plan gets one hook retry, and everything else streams through
// the provider order with fallback.
const { generateBuffered, streamAnthropic, streamOpenRouter } = require('./_stream-providers');
const { serverHookScore, scoreSong } = require('./_stream-scoring');
const { sseEvent, streamAdvisories, streamBuffered } = require('./_stream-output');
const { PLAN_MIN_SCORES, PLAN_MAX_RETRIES } = require('./_stream-plans');

// Buffered paths score full songs; a one-line regen would always fail them.
const canBuffer = (job) => job.providerPlan.order.includes('anthropic') && job.anthropicKey && job.body.action !== 'regen-line';

function finishBuffered(job, text, score) {
  job.recordUsage();
  job.recordFingerprint(text);
  streamBuffered(text, score, job.res);
}

// Paid plans: generate up to 1 + retries, keep the best, stop at the plan's minimum.
async function bestScoredSong(job, minScore) {
  let bestText = '', bestScore = 0;
  const totalAttempts = (PLAN_MAX_RETRIES[job.plan] ?? 0) + 1;
  for (let attempts = 0; attempts < totalAttempts; attempts++) {
    const text = await generateBuffered(job.anthropicKey, job.messages, job.system, job.max_tokens);
    const score = await scoreSong(text, job.body.genre, job.anthropicKey);
    if (score > bestScore) { bestScore = score; bestText = text; }
    if (score >= minScore) break;
  }
  return { bestText, bestScore };
}

async function tryScoredGeneration(job) {
  const minScore = PLAN_MIN_SCORES[job.plan] ?? 0;
  if (!canBuffer(job) || !(minScore > 0)) return false;
  try {
    const { bestText, bestScore } = await bestScoredSong(job, minScore);
    finishBuffered(job, bestText, bestScore);
    return true;
  } catch (err) {
    console.error('Buffered generation failed:', err.message);
    return false;
  }
}

// Free plan: one structural retry (regex, no AI) when the hook is clearly weak.
async function tryHookRetryGeneration(job) {
  if (!canBuffer(job) || job.plan !== 'free') return false;
  const generate = () => generateBuffered(job.anthropicKey, job.messages, job.system, job.max_tokens);
  try {
    const first = await generate();
    const q1 = serverHookScore(first);
    if (q1 >= 60) { finishBuffered(job, first, q1); return true; }
    const second = await generate();
    const q2 = serverHookScore(second);
    finishBuffered(job, q2 > q1 ? second : first, Math.max(q1, q2));
    return true;
  } catch (err) {
    console.error('Free plan buffered generation failed:', err.message);
    return false; // fall through to standard streaming
  }
}

async function streamFrom(provider, job) {
  const { res } = job;
  if (provider === 'openrouter') {
    const streamed = await streamOpenRouter(job.openrouterKey, job.messages, job.system, job.max_tokens, res);
    job.recordUsage();
    res.write(sseEvent({ done: true, ...streamAdvisories(streamed), ...(res._soniqTruncated ? { truncated: true } : {}) }));
  } else {
    await streamAnthropic(job.anthropicKey, job.messages, job.system, job.max_tokens, res);
    job.recordUsage();
    res.write(sseEvent({ done: true }));
  }
  return res.end();
}

// Errors after which falling back is impossible; returns the message to send.
function fatalStreamMessage(err, provider, isLast) {
  // Dropped mid-stream: the response is already dirty, so no clean fallback.
  if (err.message === 'terminated' || err.message.includes('terminated')) return 'Connection dropped mid-stream — please try again.';
  // CREDITS_LOW is raised before output begins, so earlier providers may retry.
  if (provider === 'openrouter' && err.message === 'CREDITS_LOW' && isLast) {
    return 'OpenRouter credit balance too low — add credits at openrouter.ai/settings/credits.';
  }
  return null;
}

function clientErrorMessage(errors) {
  const firstError = errors[0] || '';
  if (firstError.includes('401') || firstError.includes('invalid') || firstError.includes('authentication')) {
    return 'API key rejected. Go to Vercel → Settings → Environment Variables and check ANTHROPIC_API_KEY, then Redeploy.';
  }
  if (firstError.includes('429') || firstError.includes('rate')) {
    return 'Anthropic rate limit hit. Wait a moment and try again, or add your own API key in Settings.';
  }
  if (firstError.includes('529') || firstError.includes('overloaded')) {
    return 'Anthropic is overloaded right now. Try again in 30 seconds.';
  }
  return 'Song generation failed. ' + (errors.length ? errors.join(' | ') : 'Check Vercel function logs for details.');
}

const providerLabel = (provider) => (provider === 'anthropic' ? 'Anthropic' : 'OpenRouter');

async function streamWithFallback(job) {
  const { res } = job;
  const order = job.providerPlan.order;
  const errors = [];
  for (let i = 0; i < order.length; i++) {
    const provider = order[i];
    const isLast = i === order.length - 1;
    try {
      return await streamFrom(provider, job);
    } catch (err) {
      const fatal = fatalStreamMessage(err, provider, isLast);
      if (fatal) { res.write(sseEvent({ error: fatal })); return res.end(); }
      console.error(`${provider} stream failed${isLast ? '' : ', trying fallback'}:`, err.message);
      errors.push(`${providerLabel(provider)}: ${err.message === 'CREDITS_LOW' ? 'credit balance too low' : err.message}`);
    }
  }
  res.write(sseEvent({ error: clientErrorMessage(errors) }));
  res.end();
}

async function runGeneration(job) {
  if (await tryScoredGeneration(job)) return;
  if (await tryHookRetryGeneration(job)) return;
  return streamWithFallback(job);
}

module.exports = { runGeneration };
