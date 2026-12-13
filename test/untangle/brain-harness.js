// Brain fingerprint: calls every exported function with a fixed set of
// argument lists (Math.random seeded per call) and hashes every result,
// and hashes every exported data table. Usage: node brain-harness.js <_brain.js>
const crypto = require('crypto');
const path = require('path');
const brain = require(path.resolve(process.argv[2]));
const h = (s) => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 20);
function seed(n) { let a = n >>> 0; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const stable = (v) => JSON.stringify(v, (k, x) => (typeof x === 'function' ? 'fn:' + h(x.toString()) : x instanceof Set ? ['Set', ...x] : x instanceof Map ? ['Map', ...x] : x instanceof RegExp ? 're:' + x : x));
const GENRES = [...Object.keys(brain.GENRE_BIBLE), 'unknown', ''];
const MOODS = ['Happy vibes', 'Dark', 'melancholic', 'Hopeful', 'rage', 'chill', ''];
const LYRICS = [
  '',
  '[Verse 1]\nWalking through the neon rain tonight alone\nEvery window glowing like a broken phone\n[Chorus]\nHold me in the neon rain\nHold me in the neon rain\n[Verse 2]\nYesterday I swore I left this town\nNow the sirens sing me down\n[Bridge]\nquiet\n[Chorus]\nHold me in the neon rain',
  'TITLE: X\nLYRICS:\n[Intro]\n(yeah)\n[Hook]\nrun it back run it back\n[Verse]\nI was nineteen, she was twenty, we were broke in a Honda\n[Outro]\nfade',
  'Lorem ipsum without any sections at all just words and more words',
  '[Verse 1]\nmama called me Sunday\n[Chorus]\nI keep on driving\n[Verse 2]\nnow it is winter in Ohio and the bus is late\n[Chorus]\nI keep on driving',
];
let pc = 0;
const pick = (arr) => arr[(pc++ * 7 + 3) % arr.length];
const KEYS = {
  genre: GENRES, substyle: ['', 'Drill', 'Boom Bap', 'Doom Metal', 'Bedroom Pop', 'trance', 'Neo-Soul', 'Afro-Swing'],
  mood: MOODS, topic: ['summer love', 'my grandmother', 'the block', 'rain on a tin roof', ''], structure: ['standard', 'verse-chorus', 'aaba', 'freeform', ''],
  lyricTier: ['radio', 'street', 'conscious', 'archival', undefined], length: ['short', 'standard', 'long', undefined],
  era: ['current', '90s', '2000s', '70s', undefined], vocal: ['female', 'male', 'duet', 'any', undefined],
  region: ['', 'uk', 'jamaica', 'japan', 'mexico'], emotionalVelocity: ['auto', 'whiplash', 'slow_burn', undefined],
  aggression: ['', 'mellow', 'rage'], hookStyle: ['', 'chant', 'melodic', 'anthem'], quality: ['high', 'viral', undefined],
  plan: ['free', 'pro', 'studio', 'founding_t2'], bracketMode: ['suno', undefined], platform: ['suno', 'udio', undefined],
};
const BOOLS = ['platinum', 'edgeMode', 'freestyleMode', 'offTheTopMode', 'viralMode', 'sampleHookMode', 'rapLabActive', 'isAdmin', 'leanBrief'];
function params(i) {
  const p = {};
  for (const [k, vals] of Object.entries(KEYS)) { const v = vals[(i * 31 + k.length * 7) % vals.length]; if (v !== undefined) p[k] = v; }
  BOOLS.forEach((b, j) => { if ((i >> (j % 5)) & 1 && (i + j) % 3 === 0) p[b] = true; });
  if (i % 4 === 0) p.punchlineCraft = ['hashtag_flow', 'five_moves_ahead'];
  if (i % 5 === 0) p.genreCraft = ['ok_one'];
  if (i % 6 === 0) p.loopAnchor = { phrase: 'run it back' };
  if (i % 7 === 0) p.surprise = { intensity: 'high' };
  if (i % 3 === 1) p.vocalDescriptors = { autoMode: true, negativeAdd: ['autotune'] };
  if (i % 8 === 0) p.featuredGuest = { on: true, section: 'Bridge', delivery: 'Rapped', style: 'trap', voice: 'Female' };
  if (i % 9 === 0) p.producerTemplate = 'Metro Boomin';
  if (i % 10 === 0) p.blend = { genre2: 'rock', ratio: 65 };
  if (i % 11 === 0) { p.coachInstruction = 'make it sadder'; p.originalLyrics = LYRICS[1]; }
  if (i % 12 === 0) p.avoidPhrases = ['old line one here'];
  if (i % 13 === 0) p.sunoLearning = { sampleSize: 4, avgWeirdness: 50, avgStyleInfluence: 60, source: 'user' };
  if (i % 2 === 0) p.lyrics = LYRICS[i % LYRICS.length];
  if (i % 3 === 0) p.instruction = 'tighten verse 2';
  if (i % 14 === 0) { p.songA = { title: 'A', analysis: 'x' }; p.songB = { title: 'B', analysis: 'y' }; p.mode = i % 28 ? 'mashup' : 'influence'; }
  return p;
}
const PARAMS = Array.from({ length: 60 }, (_, i) => params(i));
const ARGSETS = [
  [], ...PARAMS.map(p => [p]),
  ...GENRES.map((g, i) => [g, MOODS[i % MOODS.length], 'summer love']),
  ...GENRES.map((g, i) => [g, KEYS.substyle[i % KEYS.substyle.length]]),
  ...LYRICS.map(l => [l]), ...LYRICS.map((l, i) => [l, GENRES[i], 'topic']),
  ['dj_remix', { title: 'T', lyrics: LYRICS[1], genre: 'pop' }], ['acoustic', { title: 'T', lyrics: LYRICS[2], genre: 'rock' }],
  [{ g1: 'pop', g2: 'country', subject: 'rain', spice: true }], [{ g1: 'hiphop' }], [{}], [PARAMS[3], PARAMS[4]],
];
const TIERS = ['radio', 'street', 'conscious', 'archival', 'bogus'];
const REGIONS = ['uk', 'jamaica', 'japan', 'mexico', 'india_punjab', ''];
const VELS = ['auto', 'whiplash', 'slow_burn', 'cycling', 'plateau_drift'];
GENRES.forEach((g, i) => {
  ARGSETS.push([g, TIERS[i % 5]], [g, REGIONS[i % 6]], [g, VELS[i % 5]], [g, KEYS.era[i % 4]], [true, TIERS[i % 5], g], [i % 2 === 0, 'street', g]);
  ARGSETS.push([{ genre: g, substyle: KEYS.substyle[i % 8], mood: MOODS[i % 7], structStr: i % 2 ? 'Intro - Verse 1 - Pre-Chorus - Chorus - Verse 2 - Chorus - Bridge - Chorus - Outro' : 'Verse - Hook - Verse - Hook',
    structure: KEYS.structure[i % 5], hookStyle: KEYS.hookStyle[i % 4], bpm: 80 + i * 3, postChorusName: 'Post-Chorus', freestyleMode: i % 5 === 0, tropicalPop: i % 3 === 0,
    sylBudget: 8 + i % 6, mode: ['auto', 'on', 'off'][i % 3], vocalRide: 'auto', topic: 'rain', lyricTier: TIERS[i % 4], platinum: i % 2 === 0, era: KEYS.era[i % 4] }]);
  ARGSETS.push([g, { title: 'T', lyrics: LYRICS[i % 5], genre: g }], [LYRICS[i % 5], g]);
});
Object.keys(brain.CAST_PRESETS || {}).forEach((c, i) => ARGSETS.push([c, GENRES[i]], [{ preset: c }, GENRES[i + 1]]));
['Swizz Beatz', 'Metro Boomin', 'J Dilla', 'Jack Antonoff', 'nobody'].forEach(p => ARGSETS.push([p]));
GENRES.forEach((g, i) => ARGSETS.push([g, { genre2: GENRES[(i + 5) % GENRES.length], ratio: 40 + i }], [g, MOODS[i % 7], { structStr: 'Verse - Chorus - Verse - Chorus', hookStyle: 'chant', mode: 'on', hasPreChorus: i % 2 === 0 }]));
['Chorus', 'Verse 2', 'Bridge'].forEach(sec => ARGSETS.push([{ section: sec, instruction: 'make it hit harder.', genre: 'pop', lyrics: LYRICS[1] }]));
const VARIANTS = Object.keys(brain.VARIANT_PROMPTS || {});
VARIANTS.forEach(v => ARGSETS.push([v, { title: 'T', lyrics: LYRICS[1], genre: 'hiphop', topic: 'x' }]));
const out = [];
for (const [name, val] of Object.entries(brain)) {
  if (typeof val !== 'function') { out.push(name + ' data ' + h(stable(val))); continue; }
  ARGSETS.forEach((args, i) => {
    seed(7000 + i); let r;
    try { r = 'ok:' + h(stable(val(...structuredClone(args)))); } catch (e) { r = 'err:' + String(e && e.message).replace(/\s+/g, ' ').slice(0, 80); }
    out.push(`${name} ${i} ${r}`);
  });
}
process.stdout.write(out.join('\n') + '\n');
