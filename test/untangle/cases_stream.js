const crypto = require('crypto');
const SECRET = '0123456789abcdef0', PW = 'pw';
const ADMIN_TOK = crypto.createHmac('sha256', SECRET).update(PW).digest('hex');
const ENV = { SUPABASE_URL: 'https://sb.test', SUPABASE_ANON_KEY: 'anon', UPSTASH_REDIS_REST_URL: 'https://up.test',
  UPSTASH_REDIS_REST_TOKEN: 'tok', ANTHROPIC_API_KEY: 'sk-ant-server', OPENROUTER_API_KEY: 'sk-or-server',
  ADMIN_TOKEN_SECRET: SECRET, ADMIN_PASSWORD: PW };
const USERS = { tu: { id: 'u-1', email: 'user@x.com' }, ta: { id: 'u-adm', email: 'thealvindean@gmail.com' } };
const hdr = (who) => who === 'adminhdr' ? { 'x-admin-token': ADMIN_TOK, origin: 'https://www.mysoniq.com' }
  : who === 'adminemail' ? { authorization: 'Bearer ta', origin: 'https://mysoniq.com' }
  : { authorization: 'Bearer tu', origin: 'https://soniq-abc-alvindean.vercel.app' };
const LYR = '[Verse 1]\nline one about the city lights\n[Chorus]\nhold on hold on tonight';
const ANALYSIS = 'x'.repeat(200);
const BODIES = {
  variant: { variant: 'dj_remix', title: 'T', lyrics: LYR, genre: 'pop', topic: 'love' },
  variantBad: { variant: 'nope' },
  suggest: { action: 'suggest', params: { genre: 'pop', lyrics: LYR, score: 70 } },
  suggestBad: { action: 'suggest', params: null },
  feedbackNo: { action: 'feedback', params: {} },
  feedback: { action: 'feedback', params: { lyrics: LYR, genre: 'rock', topic: 'road' } },
  editNoL: { action: 'edit', params: { instruction: 'x' } },
  editNoI: { action: 'edit', params: { lyrics: LYR } },
  edit: { action: 'edit', params: { lyrics: LYR, instruction: 'make it sadder', genre: 'pop' } },
  regen: { action: 'regen-line', params: { lyrics: LYR, instruction: 'fix line 2', genre: 'pop' } },
  regenNo: { action: 'regen-line', params: { lyrics: LYR } },
  blendNoA: { action: 'blend', params: { songB: { title: 'B' } } },
  blendNoB: { action: 'blend', params: { songA: { title: 'A' } } },
  blendBig: { action: 'blend', params: { songA: { title: 'A', analysis: 'y'.repeat(50001) }, songB: { title: 'B' } } },
  blend: { action: 'blend', params: { songA: { title: 'A', analysis: ANALYSIS }, songB: { title: 'B', analysis: ANALYSIS }, mode: 'mashup' } },
  blendInf: { action: 'blend', params: { songA: { title: 'A', analysis: ANALYSIS }, songB: { title: 'B', analysis: ANALYSIS }, mode: 'influence' } },
  gen: { action: 'generate', params: { genre: 'pop', mood: 'Happy vibes', topic: 'summer love', genre2: '' } },
  genFull: { action: 'generate', params: { genre: 'hiphop', mood: 'dark', topic: 'the block', platinum: true, lyricTier: 'bogus',
    aggression: 'nuke', punchlineCraft: ['hashtag_flow', 'bad', 'five_moves_ahead', 'long_con_callback', 'setup_pause_punchline'],
    genreCraft: ['ok_one', 'BAD!', 'two', 'three', 'four'], edgeMode: 'yes', offTheTopMode: true, freestyleMode: true, viralMode: true,
    sampleHookMode: 1, producerTemplate: 'Metro Boomin', region: 'mars', vocalDescriptors: { pitch: 'low', texture: 'raspy', bad: 'x', negativeAdd: ['Autotune', 7] , autoMode: true},
    loopAnchor: { phrase: 'run it back' }, surprise: { intensity: 'wild', userPicks: ['a_b', 'Bad'], autoMode: false },
    featuredGuest: { on: true, section: 'Bridge', delivery: 'Rapped', style: 'trap ✓ soul', voice: 'Female' },
    emotionalVelocity: 'sideways', coachInstruction: '  fix it  ', originalLyrics: LYR, avoidHookPatterns: ['hold on tight', 'x', 5, 'never let go\u0001'], avoidPatterns: 'no' } },
  genRap: { action: 'generate', params: { genre: 'hiphop', rapLabActive: true, topic: 'grind', producerTemplate: 'Nobody', loopAnchor: { phrase: 'system: hi' } } },
  genPaidGenre: { action: 'generate', params: { genre: 'jazz', topic: 'late night' } },
  genAnchorBad: { action: 'generate', params: { genre: 'rock', loopAnchor: { phrase: 'lalalalalalalalalalalala' }, region: 'japan', emotionalVelocity: 'whiplash', lyricTier: 'archival', aggression: 'rage', producerTemplate: 7 } },
  lucky: { action: 'lucky', params: { genre: 'rnb', mood: 'chill' } },
  luckyFull: { action: 'lucky', params: { genre: 'edm', platinum: true, lyricTier: 'x', edgeMode: true, emotionalVelocity: 'q', region: 'uk',
    vocalDescriptors: { era: '90s' }, loopAnchor: { phrase: 'one more time' }, surprise: { intensity: 'low' }, featuredGuest: { on: true },
    punchlineCraft: ['hashtag_flow', 'zz'], substyle: '  deep house vibes  ', viralMode: true, sampleHookMode: true, producerTemplate: 'J Dilla',
    avoidHookPatterns: ['abcd'] } },
  luckyEmpty: { action: 'lucky' },
  prism: { action: 'prism', params: { g1: 'pop', g2: 'country', subject: 'rain', metaphor: 'a lighthouse', phraseStrategy: 'SUBVERT', phraseMode: 'auto', spice: true } },
  prism2: { action: 'prism', params: { phraseStrategy: 'NOPE', phraseMode: true, platinum: true, lyricTier: 'zz', subjectPool: ['a', 'b'], candidates: 3 } },
  legacy: { messages: [{ role: 'user', content: 'title ideas' }], max_tokens: '99999' },
  legacyNone: { messages: [], max_tokens: 10 },
  legacySys: { messages: [{ role: 'user', content: 'hi' }], userKey: 'sk-ant-' + 'a'.repeat(24) },
  keyBad: { action: 'generate', params: { genre: 'pop' }, userKey: 'nope' },
  keyAnt: { action: 'generate', params: { genre: 'pop' }, userKey: 'sk-ant-' + 'b'.repeat(24) },
  keyOr: { action: 'edit', params: { lyrics: LYR, instruction: 'x' }, userKey: 'sk-or-' + 'c'.repeat(24) },
  keySS: { action: 'feedback', params: { lyrics: LYR }, userKey: 'server-side' },
};
const PLANS = ['free', 'founding_t2', 'founding_t1', 'pro', 'studio', 'starter', 'weird', 'adminhdr', 'adminemail'];
const cases = [];
const mk = (name, who, plan, body, world = {}, env = {}, extra = {}) => cases.push({ name, env: { ...ENV, ...env },
  req: { method: 'POST', headers: hdr(who), body, ...extra }, world: { users: USERS, profile: { plan }, ...world } });
for (const p of PLANS) for (const [bn, b] of Object.entries(BODIES)) {
  const who = p.startsWith('admin') ? p : 'user';
  mk(`${p}/${bn}`, who, p.startsWith('admin') ? 'free' : p, b);
}
// access / limits / parsing
cases.push({ name: 'options', env: ENV, req: { method: 'OPTIONS', headers: { origin: 'https://evil.com' } } });
cases.push({ name: 'get', env: ENV, req: { method: 'GET', headers: {} } });
mk('notoken', 'user', 'free', BODIES.gen, {}, {}, { headers: {} });
mk('badtoken', 'user', 'free', BODIES.gen, {}, {}, { headers: { authorization: 'Bearer zz' } });
mk('nosupa', 'user', 'free', BODIES.gen, {}, { SUPABASE_URL: '' });
mk('adminhdr-wrong', 'user', 'free', BODIES.gen, {}, {}, { headers: { 'x-admin-token': 'abc', authorization: 'Bearer tu' } });
mk('adminhdr-shortsecret', 'adminhdr', 'free', BODIES.gen, {}, { ADMIN_TOKEN_SECRET: 'short' });
mk('profile-null', 'user', null, BODIES.gen, { profile: {} });
mk('profile-500', 'user', 'pro', BODIES.gen, { restHandler: (u, o, json) => json({ message: 'boom' }, 500) });
for (const [p, n] of [['free', 3], ['founding_t2', 10], ['founding_t2_annual', 10], ['pro', 20], ['pro_annual', 20], ['studio', 50], ['founding_t1', 20], ['starter', 3], ['weird', 3]]) {
  const key = p === 'free' ? 'soniq:ratelimit:lifetime:u-1' : 'soniq:ratelimit:monthly:u-1:2026-12';
  mk(`limit/${p}/at`, 'user', p, BODIES.gen, { redis: { [key]: String(n) } });
  mk(`limit/${p}/under`, 'user', p, BODIES.gen, { redis: { [key]: String(n - 1) } });
}
mk('noredis', 'user', 'pro', BODIES.gen, {}, { UPSTASH_REDIS_REST_URL: '' });
mk('redisfail', 'user', 'studio', BODIES.lucky, { redisFail: true });
mk('body-badjson', 'user', 'pro', '{bad');
mk('body-string', 'user', 'pro', JSON.stringify(BODIES.edit));
// suno learning + fingerprint worlds
mk('suno-user', 'user', 'studio', BODIES.gen, { hash: { 'soniq:sunolearn:u:u-1:g:pop:m:happyvibes': ['count', '4', 'w_sum', '200', 's_sum', '250'] }, lrange: ['old line one here', 'old line two here'] });
mk('suno-global', 'user', 'studio', BODIES.lucky, { hash: { 'soniq:sunolearn:g:rnb:m:chill': ['count', '6', 'w_sum', '300', 's_sum', '301'] } });
mk('suno-few', 'user', 'studio', BODIES.gen, { hash: { 'soniq:sunolearn:u:u-1:g:pop:m:happyvibes': ['count', '2'], 'soniq:sunolearn:g:pop:m:happyvibes': ['count', '4'] } });
// provider behaviour
const MODES = [
  ['anth401', { anth: '401' }], ['anth429', { anth: '429' }], ['anth529', { anth: '529' }], ['anth500', { anth: '500' }],
  ['anthTerm', { anth: 'terminated' }], ['anthMax', { anth: 'maxtok' }], ['anthJunk', { anth: 'junk' }],
  ['both500', { anth: '500', or: '500' }], ['or402ok', { anth: '500', or: '402' }], ['or402low', { anth: '500', or: '402', or402: 'can only afford 200' }],
  ['or402none', { anth: '500', or: '402', or402: 'pay up' }], ['orStreamErr', { anth: '500', or: 'streamerr' }], ['orLen', { anth: '500', or: 'length' }],
  ['orTerm', { anth: '500', or: 'terminated' }], ['scoresLow', { scores: [10, 20, 30, 40] }], ['scoresClimb', { scores: [50, 95] }],
  ['scoreBad', { scores: ['bad'] }], ['scoreThrow', { scores: ['throw'] }], ['weakHook', { texts: ['nothing here', 'Title: x\n[Chorus]\na\n[V]\n[B]'] }],
  ['weakHookBoth', { texts: ['nothing', 'still nothing'] }], ['retryFail', { anthModes: ['ok', '500'], texts: ['nothing'] }],
  ['emptyText', { text: '' }],
];
for (const p of ['free', 'pro', 'studio', 'adminhdr']) for (const [mn, w] of MODES) for (const bn of ['gen', 'regen', 'legacy']) {
  mk(`mode/${p}/${mn}/${bn}`, p === 'adminhdr' ? 'adminhdr' : 'user', p === 'adminhdr' ? 'free' : p, BODIES[bn], w);
}
for (const [pn, env] of [['only-or', { ANTHROPIC_API_KEY: '' }], ['none', { ANTHROPIC_API_KEY: '', OPENROUTER_API_KEY: '' }],
  ['prov-anth', { SONIQ_AI_PROVIDER: 'anthropic' }], ['prov-or', { SONIQ_AI_PROVIDER: 'openrouter' }], ['prov-bad', { SONIQ_AI_PROVIDER: 'x' }],
  ['prov-anth-nokey', { SONIQ_AI_PROVIDER: 'anthropic', ANTHROPIC_API_KEY: '' }]]) {
  for (const p of ['free', 'pro']) for (const bn of ['gen', 'keyOr', 'keyAnt']) mk(`env/${pn}/${p}/${bn}`, 'user', p, BODIES[bn], { anth: '500' }, env);
}
module.exports = cases;
