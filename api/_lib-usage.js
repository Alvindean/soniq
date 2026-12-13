// Song-usage counters shared by /api/stream and /api/generate.
// free = lifetime trial counter; every other plan counts per month.
const { redisGet, redisIncrExpire } = require('./_lib-redis');

function getThisMonth() {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

function usageKey(plan, userId) {
  return plan === 'free'
    ? `soniq:ratelimit:lifetime:${userId}`
    : `soniq:ratelimit:monthly:${userId}:${getThisMonth()}`;
}

async function songsUsed(plan, userId) {
  return parseInt(await redisGet(usageKey(plan, userId)) || '0', 10);
}

// Fire-and-forget: one more song for this user.
function countSong(plan, userId) {
  const ttl = plan === 'free' ? 10 * 365 * 24 * 3600 : 32 * 24 * 3600;
  redisIncrExpire(usageKey(plan, userId), ttl);
}

module.exports = { getThisMonth, usageKey, songsUsed, countSong };
