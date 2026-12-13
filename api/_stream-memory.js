// Per-user memory for /api/stream: the lyric fingerprint (lines this user
// already shipped, so the next song avoids them) and learned Suno settings.
const { redisLRange, redisLPushTrim, redisHGetAll } = require('./_lib-redis');

// Strip ad-lib parens and squeeze whitespace.
const cleanLine = (l) => l.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const isUseful = (l) => l && l.length >= 12 && l.length <= 120 && !/^\[[^\]]+\]$/.test(l) && /[a-zA-Z]/.test(l);

function firstUsefulLines(lyrics, sectionRe, n) {
  const m = lyrics.match(sectionRe);
  return m ? m[1].split('\n').map(cleanLine).filter(isUseful).slice(0, n) : [];
}

// The most distinctive lines of a song: chorus first 4 + verse-1 first 2,
// deduped and capped at 6.
function extractFingerprintLines(lyrics) {
  if (!lyrics || typeof lyrics !== 'string') return [];
  const out = [
    ...firstUsefulLines(lyrics, /\[(?:Hook|Chorus)(?:\s*\d*)?\]([\s\S]*?)(?=\[|$)/i, 4),
    ...firstUsefulLines(lyrics, /\[Verse\s*1?\]([\s\S]*?)(?=\[|$)/i, 2),
  ];
  return [...new Set(out)].slice(0, 6);
}

// Up to N most recent fingerprint lines for this user.
async function getLyricFingerprint(userId, count = 30) {
  if (!userId) return [];
  return await redisLRange(`soniq:lyricfp:u:${userId}`, count);
}

// Keeps the newest 50 lines across all songs; expires after 90 idle days.
async function storeLyricFingerprint(userId, lyrics) {
  if (!userId || !lyrics) return;
  const lines = extractFingerprintLines(lyrics);
  if (lines.length === 0) return;
  await redisLPushTrim(`soniq:lyricfp:u:${userId}`, lines, 50, 90 * 24 * 3600);
}

// Normalize mood for the Redis key (lowercase alphanumerics, fallback 'any').
function sunoMoodKey(mood) {
  const m = (mood || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20);
  return m || 'any';
}

function learningFrom(agg, minCount, source) {
  if (!agg || parseInt(agg.count || '0', 10) < minCount) return null;
  const c = parseInt(agg.count, 10);
  return {
    sampleSize: c,
    avgWeirdness: Math.round(parseInt(agg.w_sum || '0', 10) / c),
    avgStyleInfluence: Math.round(parseInt(agg.s_sum || '0', 10) / c),
    source
  };
}

// Learned Suno settings for (user, genre, mood): the user's own aggregate
// when it has 3+ samples, else the global one when it has 5+, else null.
async function getSunoLearning(userId, genre, mood) {
  if (!genre) return null;
  const mkey = sunoMoodKey(mood);
  const mine = learningFrom(await redisHGetAll(`soniq:sunolearn:u:${userId}:g:${genre}:m:${mkey}`), 3, 'user');
  if (mine) return mine;
  return learningFrom(await redisHGetAll(`soniq:sunolearn:g:${genre}:m:${mkey}`), 5, 'global');
}

module.exports = {
  extractFingerprintLines, getLyricFingerprint,
  storeLyricFingerprint, sunoMoodKey, getSunoLearning
};
