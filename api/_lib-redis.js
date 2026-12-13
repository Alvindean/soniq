// Upstash Redis REST helpers shared by /api/stream and /api/generate.
// Every helper fails soft: a Redis outage must never block a song.
const UPSTASH_URL   = process.env.UPSTASH_REDIS_REST_URL;
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

const configured = () => !!(UPSTASH_URL && UPSTASH_TOKEN);
const authHeader = () => ({ Authorization: `Bearer ${UPSTASH_TOKEN}` });

function postPipeline(commands) {
  return fetch(`${UPSTASH_URL}/pipeline`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(commands)
  });
}

async function redisGet(key) {
  if (!configured()) return null;
  try {
    const r = await fetch(`${UPSTASH_URL}/get/${encodeURIComponent(key)}`, { headers: authHeader() });
    const d = await r.json();
    return d.result;
  } catch (e) {
    console.error('Redis GET error:', e.message);
    return null;
  }
}

async function redisIncrExpire(key, ttl) {
  if (!configured()) return;
  try {
    await postPipeline([['INCR', key], ['EXPIRE', key, ttl]]);
  } catch (e) {
    console.error('Redis INCR/EXPIRE error:', e.message);
  }
}

// LRANGE key 0 N-1 → newest first (we LPUSH newest)
async function redisLRange(key, count) {
  if (!configured()) return [];
  try {
    const r = await fetch(`${UPSTASH_URL}/lrange/${encodeURIComponent(key)}/0/${count - 1}`, { headers: authHeader() });
    const d = await r.json();
    return Array.isArray(d.result) ? d.result : [];
  } catch (e) {
    console.error('Redis LRANGE error:', e.message);
    return [];
  }
}

// LPUSH values, LTRIM to the newest N, EXPIRE for self-cleanup.
async function redisLPushTrim(key, values, keepN, ttlSeconds) {
  if (!configured()) return;
  if (!Array.isArray(values) || values.length === 0) return;
  try {
    await postPipeline([['LPUSH', key, ...values], ['LTRIM', key, 0, keepN - 1], ['EXPIRE', key, ttlSeconds]]);
  } catch (e) {
    console.error('Redis LPUSH/LTRIM error:', e.message);
  }
}

// Upstash returns [field1, val1, field2, val2, ...]; turn it into an object.
function pairsToObject(list) {
  const obj = {};
  for (let i = 0; i < list.length; i += 2) obj[list[i]] = list[i + 1];
  return obj;
}

async function redisHGetAll(key) {
  if (!configured()) return null;
  try {
    const r = await fetch(`${UPSTASH_URL}/hgetall/${encodeURIComponent(key)}`, { headers: authHeader() });
    const d = await r.json();
    if (!d.result || !Array.isArray(d.result) || d.result.length === 0) return null;
    return pairsToObject(d.result);
  } catch (e) {
    console.error('Redis HGETALL error:', e.message);
    return null;
  }
}

module.exports = { redisGet, redisIncrExpire, redisLRange, redisLPushTrim, redisHGetAll };
