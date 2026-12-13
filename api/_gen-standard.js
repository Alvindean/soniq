// The standard /api/generate path: one non-streamed completion for raw
// messages or a brain-built variant → { content: [{ type: 'text', text }] }.
const { getProviderOrder, getUserProvider } = require('./_provider');
const { withPlan, limitReached, recordUsage } = require('./_gen-gate');
const { callAnthropic, callOpenRouter, rawUserKey } = require('./_gen-ai');

const SONIQ_SYSTEM = 'You are Soniq, an expert AI music producer and songwriter. Follow all instructions carefully and output only the requested song content.';
const VARIANT_SYSTEM = 'You are Soniq, an expert music producer and songwriter. Follow the instructions exactly and output only the requested content.';

function parseBody(req) {
  try { return { body: typeof req.body === 'string' ? JSON.parse(req.body) : req.body }; }
  catch { return null; }
}

// Personal keys are validated and routed only to their matching provider.
function resolveKeys(body) {
  const raw = rawUserKey(body);
  const userCredential = raw ? getUserProvider(raw) : null;
  if (raw && !userCredential) return { error: 'API key must start with sk-ant- or sk-or-.' };
  const keyFor = (provider, envKey) => (userCredential
    ? (userCredential.provider === provider ? userCredential.key : null)
    : envKey);
  const anthropicKey = keyFor('anthropic', process.env.ANTHROPIC_API_KEY);
  const openrouterKey = keyFor('openrouter', process.env.OPENROUTER_API_KEY);
  const providerPlan = userCredential ? { order: [userCredential.provider] } : getProviderOrder(anthropicKey, openrouterKey);
  return { userCredential, anthropicKey, openrouterKey, providerPlan };
}

// { messages, system } or { error } for an unknown variant.
function variantMessages(body, ctx) {
  const { buildVariantPrompt } = require('./_brain');
  const song = {
    title: body.title || 'Untitled', lyrics: body.lyrics || '', genre: body.genre || '',
    genre2: body.genre2 || '', topic: body.topic || '', mood: body.mood || '',
    plan: ctx.plan, isAdmin: !!ctx.isAdmin
  };
  try {
    return { messages: [{ role: 'user', content: buildVariantPrompt(body.variant, song) }], system: VARIANT_SYSTEM };
  } catch {
    return { error: 'Unknown variant: ' + body.variant };
  }
}

// { messages, system, max_tokens } for the request, or { error }.
function requestMessages(body, keys, ctx) {
  let { messages, system } = body || {};
  const max_tokens = Math.min(Math.max(parseInt(body?.max_tokens) || 2048, 256), 8192);
  if (body?.variant) {
    const v = variantMessages(body, ctx);
    if (v.error) return v;
    ({ messages, system } = v);
  }
  // Server key + raw-message request: lock the system prompt. Variant
  // prompts keep their specialized system.
  if (!keys.userCredential && !body?.variant) system = SONIQ_SYSTEM;
  return { messages, system, max_tokens };
}

function clientError(errors) {
  const firstError = errors[0] || '';
  if (firstError.includes('401') || firstError.includes('invalid') || firstError.includes('authentication')) {
    return 'API key rejected. Go to Vercel → Settings → Environment Variables, check ANTHROPIC_API_KEY, then Redeploy.';
  }
  if (firstError.includes('429') || firstError.includes('rate')) return 'Rate limit hit. Wait a moment and try again.';
  return 'Song generation failed. ' + (errors.length ? errors.join(' | ') : 'Check Vercel function logs.');
}

// Tries each provider in order; the first success is the answer.
async function complete(job, res, ctx) {
  const order = job.providerPlan.order;
  const errors = [];
  for (const provider of order) {
    try {
      const text = provider === 'anthropic'
        ? await callAnthropic(job.anthropicKey, job.messages, job.system, job.max_tokens)
        : await callOpenRouter(job.openrouterKey, job.messages, job.system, job.max_tokens);
      recordUsage(ctx);
      return res.status(200).json({ content: [{ type: 'text', text }] });
    } catch (err) {
      if (provider === 'openrouter' && err.message === 'CREDITS_LOW' && order.length === 1) {
        return res.status(402).json({ error: 'Your OpenRouter credit balance is too low. Add credits at openrouter.ai/settings/credits to continue.' });
      }
      console.error(`${provider} failed${order.length > 1 ? ', trying fallback' : ''}:`, err.message);
      errors.push(`${provider === 'anthropic' ? 'Anthropic' : 'OpenRouter'}: ${err.message === 'CREDITS_LOW' ? 'credit balance too low' : err.message}`);
    }
  }
  return res.status(502).json({ error: clientError(errors) });
}

async function standardGenerate(req, res, session) {
  const ctx = await withPlan(session, (e) => console.error('Profile fetch error:', e.message));
  if (await limitReached(ctx, res)) return;
  const parsed = parseBody(req);
  if (!parsed) return res.status(400).json({ error: 'Invalid JSON' });
  const body = parsed.body;

  const keys = resolveKeys(body);
  if (keys.error) return res.status(400).json({ error: keys.error });
  if (keys.providerPlan.error) return res.status(keys.providerPlan.status).json({ error: keys.providerPlan.error });

  const job = requestMessages(body, keys, ctx);
  if (job.error) return res.status(400).json({ error: job.error });
  if (!job.messages?.length) return res.status(400).json({ error: 'messages required' });
  return complete({ ...keys, ...job }, res, ctx);
}

module.exports = { standardGenerate };
