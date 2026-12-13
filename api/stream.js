/**
 * SONIQ — Streaming API endpoint (SSE)
 * Tries ANTHROPIC_API_KEY first, falls back to OPENROUTER_API_KEY
 * POST /api/stream → streams response as Server-Sent Events
 * Each text event: data: {"text":"..."}\n\n
 * Final event:     data: {"done":true}\n\n
 * Error event:     data: {"error":"..."}\n\n
 *
 * The work lives in api/_stream-*.js (a leading _ = not a Vercel function):
 *   -access   CORS, admin token, auth, plan, song limits
 *   -prompts  server-side prompt building per action (-params, -sanitize)
 *   -run      scored / hook-retry / streamed generation with fallback
 * Shared with /api/generate: _lib-http.js, _lib-redis.js, _lib-usage.js
 */
const { getProviderOrder, getUserProvider } = require('./_provider');
const { applyCors, checkAdminToken, authenticate, resolvePlan, limitReached, recordUsage } = require('./_stream-access');
const { buildRequestPrompt, SONIQ_SYSTEM } = require('./_stream-prompts');
const { storeLyricFingerprint } = require('./_stream-memory');
const { runGeneration } = require('./_stream-run');
const { PLAN_LIMITS } = require('./_stream-plans');

function parseBody(req) {
  try { return { body: typeof req.body === 'string' ? JSON.parse(req.body) : req.body }; }
  catch { return null; }
}

// Which keys to use: the user's own key (sk-ant- / sk-or-) or the server's.
function resolveKeys(body) {
  // 'server-side' is the client's sentinel for "no user key".
  const rawUserKey = (body?.userKey && body.userKey !== 'server-side') ? String(body.userKey).trim() : null;
  const userCredential = rawUserKey ? getUserProvider(rawUserKey) : null;
  if (rawUserKey && !userCredential) return { error: 'API key must start with sk-ant- or sk-or-.' };
  const keyFor = (provider, envKey) => (userCredential
    ? (userCredential.provider === provider ? userCredential.key : null)
    : envKey);
  const anthropicKey = keyFor('anthropic', process.env.ANTHROPIC_API_KEY);
  const openrouterKey = keyFor('openrouter', process.env.OPENROUTER_API_KEY);
  const providerPlan = userCredential ? { order: [userCredential.provider] } : getProviderOrder(anthropicKey, openrouterKey);
  return { userCredential, anthropicKey, openrouterKey, providerPlan };
}

function setSSEHeaders(res) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
}

// Fire-and-forget: push this song's distinctive lines onto the user's
// fingerprint so their next song avoids them (buffered paths only).
function fingerprintRecorder(user) {
  return (lyricText) => {
    if (!user.id || user.id === 'admin' || !lyricText) return;
    storeLyricFingerprint(user.id, lyricText).catch(e => console.error('Lyric fingerprint store failed:', e.message));
  };
}

async function admit(req, res) {
  checkAdminToken(req);
  if (!req._adminBypass && !(await authenticate(req, res))) return null;
  const { user, plan } = await resolvePlan(req);
  const limit = PLAN_LIMITS[plan] ?? 3;
  if (await limitReached(req, res, plan, user, limit)) return null;
  return { user, plan, limit };
}

module.exports = async function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const who = await admit(req, res);
  if (!who) return;
  const { user, plan, limit } = who;

  const parsed = parseBody(req);
  if (!parsed) return res.status(400).end();
  const body = parsed.body;

  const step = await buildRequestPrompt(body, { plan, isAdmin: !!req._adminBypass, user });
  if (step.reply) return step.reply(res);
  if (step.meta) res.setHeader('X-Soniq-Meta', step.meta);
  const { messages, max_tokens } = step.prompt;

  const keys = resolveKeys(body);
  if (keys.error) return res.status(400).json({ error: keys.error });
  // Server key + legacy raw-message request: lock the system prompt.
  // Brain-built prompts (action/variant) keep their specialized system.
  const system = (!keys.userCredential && !body.action && !body.variant) ? SONIQ_SYSTEM : step.prompt.system;
  if (keys.providerPlan.error) return res.status(keys.providerPlan.status).json({ error: keys.providerPlan.error });
  if (!messages?.length) return res.status(400).end();

  setSSEHeaders(res);
  return runGeneration({
    res, body, plan, messages, system, max_tokens, ...keys,
    recordUsage: () => recordUsage(req, plan, user, limit),
    recordFingerprint: fingerprintRecorder(user),
  });
};
