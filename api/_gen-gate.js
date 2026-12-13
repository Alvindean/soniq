// Who may generate on /api/generate: plan lookup and the song limit.
// Shared by flow-song and the standard path (flow-score is not metered).
const { ADMIN_EMAILS, profilePlan } = require('./_lib-http');
const { songsUsed, countSong } = require('./_lib-usage');

// Must match stream.js — generate.js is a fallback path for the same users.
const PLAN_LIMITS = {
  free:                3,   // lifetime trial
  founding_t1:         20,  founding_t1_annual: 20,
  founding_t2:         10,  founding_t2_annual: 10,
  pro:                 20,  pro_annual:         20,
  studio:              50,  studio_annual:      50,
  founding:            50,
  starter: 10, starter_annual: 10, // legacy
};

// ctx plus { plan, limit }. Whitelisted admin emails become studio and
// skip limits (isAdmin: true).
async function withPlan(ctx, onProfileError) {
  if (ctx.isAdmin) return { ...ctx, plan: 'studio', limit: PLAN_LIMITS.studio };
  const plan = await profilePlan(ctx.supabase, ctx.user.id, onProfileError);
  if (ADMIN_EMAILS.has(ctx.user.email)) return { ...ctx, isAdmin: true, plan: 'studio', limit: PLAN_LIMITS.studio };
  return { ...ctx, plan, limit: PLAN_LIMITS[plan] ?? 3 };
}

const isMetered = (ctx) => !ctx.isAdmin && isFinite(ctx.limit);

// Sends a 429 and returns true when the user has used up their songs.
async function limitReached(ctx, res) {
  if (!isMetered(ctx)) return false;
  if (await songsUsed(ctx.plan, ctx.user.id) < ctx.limit) return false;
  const message = ctx.plan === 'free'
    ? 'Your 3 free songs are used. Upgrade to keep creating.'
    : 'Monthly limit reached. Upgrade for more songs.';
  res.status(429).json({ error: 'limit_reached', message, limit: ctx.limit, plan: ctx.plan });
  return true;
}

// Counts one song after a success (fire-and-forget).
function recordUsage(ctx) {
  if (isMetered(ctx)) countSong(ctx.plan, ctx.user.id);
}

module.exports = { withPlan, limitReached, recordUsage };
