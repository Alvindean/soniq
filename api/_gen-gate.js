// Who may generate on /api/generate: plan lookup and the song limit.
// Shared by flow-song, flow-score and the standard path.
const { ADMIN_EMAILS, profilePlan } = require('./_lib-http');
const { songsUsed, countSong, scoresUsed, countScore } = require('./_lib-usage');
const { PLAN_LIMITS } = require('./_stream-plans');

// Scores (flow-score) get their own monthly allowance, separate from songs.
const SCORES_PER_SONG = 5;
const FREE_SCORES = 15;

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

// This month's flow-score allowance: 5 per song in the plan (free: 15).
function scoreLimit(ctx) {
  return ctx.plan === 'free' ? FREE_SCORES : ctx.limit * SCORES_PER_SONG;
}

// Sends a 429 and returns true when this month's scores are used up.
async function scoreLimitReached(ctx, res) {
  if (!isMetered(ctx)) return false;
  const limit = scoreLimit(ctx);
  if (await scoresUsed(ctx.user.id) < limit) return false;
  res.status(429).json({ error: 'score_limit_reached', message: 'Monthly score limit reached. It resets next month.', limit, plan: ctx.plan });
  return true;
}

// Counts one score after a success (fire-and-forget).
function recordScore(ctx) {
  if (isMetered(ctx)) countScore(ctx.user.id);
}

module.exports = { withPlan, limitReached, recordUsage, scoreLimitReached, recordScore };
