/**
 * SONIQ — /api/generate (non-streaming)
 *   { mode: 'flow-song', concept, spec }        → { title, lyrics, sunoPrompt, … }
 *   { mode: 'flow-score', lyrics, genre, topic } → { score }
 *   { messages | variant, … }                    → { content: [{ type: 'text', text }] }
 * Flow piggybacks on this function to fit the 12-function Hobby cap.
 *
 * The work lives in api/_gen-*.js (a leading _ = not a Vercel function):
 *   -flow-song (-genres, -genre-lock, -suno-prompt), -flow-score, -standard,
 *   -gate (plan + song limits), -ai (model calls)
 * Shared with /api/stream: _lib-http.js, _lib-redis.js, _lib-usage.js
 */
const { getUserProvider } = require('./_provider');
const { ALLOWED_ORIGINS, DEFAULT_ORIGIN, applyCors, isAdminToken, signIn } = require('./_lib-http');
const { rawUserKey } = require('./_gen-ai');
const { flowSong } = require('./_gen-flow-song');
const { flowScore } = require('./_gen-flow-score');
const { standardGenerate } = require('./_gen-standard');

const FLOW_MODES = { 'flow-song': flowSong, 'flow-score': flowScore };

// ctx = { isAdmin, user, supabase, body }, or null after an error reply.
async function admit(req, res) {
  if (isAdminToken(req.headers['x-admin-token'] || '')) {
    return { isAdmin: true, user: { id: 'admin' }, supabase: null, body: req.body };
  }
  const session = await signIn(req, res);
  if (!session) return null;
  return { isAdmin: false, user: session.user, supabase: session.supabase, body: req.body };
}

async function generateHandler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const ctx = await admit(req, res);
  if (!ctx) return;

  const flowMode = req.body && req.body.mode;
  const flowKey = rawUserKey(req.body);
  if (flowMode && flowKey && !getUserProvider(flowKey)) {
    return res.status(400).json({ error: 'API key must start with sk-ant- or sk-or-.' });
  }
  const flow = Object.prototype.hasOwnProperty.call(FLOW_MODES, flowMode) ? FLOW_MODES[flowMode] : null;
  return flow ? flow(req, res, ctx) : standardGenerate(req, res, ctx);
}

// Top-level safety net: any uncaught throw becomes a clean JSON 500 with a
// STRING error (Vercel's own error is an object the client printed as
// "[object Object]"), still carrying CORS headers.
module.exports = async function handler(req, res) {
  try {
    return await generateHandler(req, res);
  } catch (e) {
    console.error('[generate] uncaught handler error:', (e && e.stack) || e);
    if (res.headersSent) return;
    if (!res.getHeader || !res.getHeader('Access-Control-Allow-Origin')) {
      const origin = (req.headers && req.headers.origin) || '';
      res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS.includes(origin) ? origin : DEFAULT_ORIGIN);
      res.setHeader('Vary', 'Origin');
    }
    return res.status(500).json({
      error: (e && e.message) ? String(e.message) : 'Server error',
      message: 'Something went wrong generating your song — you were not charged. Please try again.',
      notCharged: true,
    });
  }
};
