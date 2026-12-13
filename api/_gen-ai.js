// Non-streaming model calls for /api/generate, plus Flow's budgeted caller
// that falls back across providers inside a time budget.
const { getProviderOrder, getUserProvider, OPENROUTER_MODEL } = require('./_provider');
const { ANTHROPIC_URL, ANTHROPIC_VERSION, OPENROUTER_URL, SONG_MODEL } = require('./_lib-models');

async function callAnthropic(apiKey, messages, system, max_tokens) {
  const payload = { model: SONG_MODEL, max_tokens, messages };
  if (system) payload.system = system;
  const r = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': ANTHROPIC_VERSION },
    body: JSON.stringify(payload)
  });
  if (!r.ok) {
    const t = await r.text();
    throw new Error('Anthropic error ' + r.status + ': ' + t.slice(0, 200));
  }
  const d = await r.json();
  return d.content?.map(c => c.text || '').join('') || '';
}

function orRequest(apiKey, orMsgs, max_tokens) {
  return fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey,
      'HTTP-Referer': 'https://soniq.vercel.app',
      'X-Title': 'SONIQ'
    },
    body: JSON.stringify({ model: OPENROUTER_MODEL, max_tokens, messages: orMsgs })
  });
}

// On 402, retry once with the token count the balance can afford.
async function retryAffordable(r, apiKey, orMsgs) {
  const t = await r.text();
  const match = t.match(/can only afford (\d+)/);
  const affordable = match ? parseInt(match[1]) - 50 : 0;
  if (affordable < 300) throw new Error('CREDITS_LOW');
  return orRequest(apiKey, orMsgs, affordable);
}

async function callOpenRouter(apiKey, messages, system, max_tokens) {
  const orMsgs = system ? [{ role: 'system', content: system }, ...messages] : messages;
  let r = await orRequest(apiKey, orMsgs, max_tokens);
  if (r.status === 402) r = await retryAffordable(r, apiKey, orMsgs);
  if (!r.ok) {
    const t = await r.text();
    throw new Error('OpenRouter error ' + r.status + ': ' + t.slice(0, 200));
  }
  const d = await r.json();
  return d.choices?.[0]?.message?.content || '';
}

// The request's own key ('server-side' is the client's "no key" sentinel).
function rawUserKey(body) {
  return (body?.userKey && body.userKey !== 'server-side') ? String(body.userKey).trim() : null;
}

// { anthropicKey, openrouterKey, providerPlan } for Flow: the user's key, or
// the server keys (the Anthropic key may also be set as Claude / CLAUDE).
function flowKeys(body) {
  const raw = rawUserKey(body);
  const cred = raw ? getUserProvider(raw) : null;
  if (raw && !cred) throw new Error('API key must start with sk-ant- or sk-or-.');
  const anthropicKey = cred
    ? (cred.provider === 'anthropic' ? cred.key : null)
    : (process.env.ANTHROPIC_API_KEY || process.env.Claude || process.env.CLAUDE);
  const openrouterKey = cred
    ? (cred.provider === 'openrouter' ? cred.key : null)
    : process.env.OPENROUTER_API_KEY;
  if (!anthropicKey && !openrouterKey) throw new Error('No AI provider configured');
  return { anthropicKey, openrouterKey, cred };
}

function withTimeout(promise, ms) {
  let to;
  const guard = new Promise((_, rej) => {
    to = setTimeout(() => rej(new Error('AI timeout (' + ms + 'ms)')), ms);
  });
  guard.catch(() => {});
  return Promise.race([promise, guard]).finally(() => clearTimeout(to));
}

// Calls providers in order inside budgetMs (default 55s). A fallback only
// runs while more than 5s of budget is left (with 0.5s held back).
async function flowCallAI(body, messages, system, max_tokens, budgetMs) {
  const { anthropicKey, openrouterKey, cred } = flowKeys(body);
  const limit = typeof budgetMs === 'number' ? budgetMs : 55000;
  const tStart = Date.now();
  const left = () => limit - (Date.now() - tStart) - 500;
  const providerPlan = cred ? { order: [cred.provider] } : getProviderOrder(anthropicKey, openrouterKey);
  if (providerPlan.error) throw new Error(providerPlan.error);
  const order = providerPlan.order;
  for (let i = 0; i < order.length; i++) {
    try {
      const call = order[i] === 'anthropic'
        ? callAnthropic(anthropicKey, messages, system, max_tokens)
        : callOpenRouter(openrouterKey, messages, system, max_tokens);
      const remaining = i === 0 ? limit : left();
      if (remaining <= 5000) throw new Error('AI timeout (' + limit + 'ms)');
      return await withTimeout(call, remaining);
    } catch (e) {
      if (i === order.length - 1 || left() <= 5000) throw e;
    }
  }
  throw new Error('No AI provider available');
}

module.exports = { callAnthropic, callOpenRouter, rawUserKey, flowCallAI };
