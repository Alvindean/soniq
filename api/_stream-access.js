// Who is asking, and may they generate? Admin token, auth, plan lookup and
// the per-plan song limit for /api/stream.
const { ADMIN_EMAILS, applyCors, isAdminToken, signIn, profilePlan } = require('./_lib-http');
const { songsUsed, countSong } = require('./_lib-usage');
const { upgradeHint } = require('./_stream-plans');

// A valid X-Admin-Token skips auth and limits.
function checkAdminToken(req) {
  if (isAdminToken(req.headers['x-admin-token'] || '')) {
    req._adminBypass = true;
    req._adminPlan = 'studio';
  }
}

// Signs the request's user in. Returns false after sending an error reply.
async function authenticate(req, res) {
  const session = await signIn(req, res);
  if (!session) return false;
  req._user = session.user;
  req._supabase = session.supabase;
  return true;
}

// { user, plan }. Whitelisted admin emails become studio + unlimited.
async function resolvePlan(req) {
  if (req._adminBypass) return { user: { id: 'admin' }, plan: req._adminPlan };
  const user = req._user;
  let plan = await profilePlan(req._supabase, user.id, (e) => console.error('Profile fetch error:', e.message));
  if (ADMIN_EMAILS.has(user.email)) {
    plan = 'studio';
    req._adminBypass = true;
  }
  return { user, plan };
}

const isLimited = (req, limit) => !req._adminBypass && isFinite(limit);

// Sends a 429 and returns true when the user has used up their songs.
async function limitReached(req, res, plan, user, limit) {
  if (!isLimited(req, limit)) return false;
  if (await songsUsed(plan, user.id) < limit) return false;
  res.status(429).json({ error: 'limit_reached', message: upgradeHint(plan), limit, plan });
  return true;
}

// Counts one song after a successful generation (fire-and-forget).
function recordUsage(req, plan, user, limit) {
  if (isLimited(req, limit)) countSong(plan, user.id);
}

module.exports = { applyCors, checkAdminToken, authenticate, resolvePlan, limitReached, recordUsage };
