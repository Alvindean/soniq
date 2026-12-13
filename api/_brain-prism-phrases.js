// SONIQ Brain — PRISM phrase dial, extended pools and scoring. (A part of _brain.js, which exports everything.)
const { LYRIC_CRAFT_UNIVERSAL } = require('./_brain-lyric-craft');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');
const { PHRASE_BANK, SINGLE_GENRE_WEIGHTS, SUBJECT_SEED, rollFlipDial, rollGenreDial, rollMetaphorDial, rollSubjectDial } = require('./_brain-prism-dials');

// ── Idea Engine: expanded evergreen pools (2026-10-17) ─────────────────────
// The original SUBJECT_SEED / PHRASE_BANK leaned melancholic and small. These
// add range across the whole emotional map (swagger, joy, humor, defiance,
// tenderness, nostalgia, wonder) so rolls stop repeating. Live sparks (the
// Spark Factory) and users' own topics layer on top of these at request time.
const SUBJECT_SEED_EXT = [
  // swagger / triumph
  'the first time the bouncer knew your name','paying off your mother\'s car in cash','the comeback nobody bet on','walking into the reunion with nothing to prove',
  'buying the corner store you used to get chased out of','the day your side hustle became the main thing','winning ugly and loving it','the hometown billboard with your face on it',
  'teaching the young ones by never saying a word','outworking everybody who doubted you','the trophy you keep in the kitchen so you see it every morning','getting your flowers while you can still smell them',
  'the rematch you waited a year for','being the plug for your whole block','your first suit that actually fits','the crowd chanting a name they used to mispronounce',
  // joy / celebration
  'the summer the whole street had one sprinkler','dancing in the kitchen while dinner burns','your best friend\'s wedding where you lost your voice','the road trip with a broken radio and no regrets',
  'the night the power went out and nobody wanted it back','your grandmother teaching the whole family her one dance move','the first warm day after a long winter','a birthday nobody forgot',
  'the group chat that saved your year','finally getting the window seat','the cookout that lasted until the streetlights came on','winning the arcade high score at thirty-five',
  // love / tenderness
  'learning someone\'s coffee order by heart','the hoodie you never gave back','slow dancing in a parking lot to car speakers','falling for your best friend at the worst possible wedding',
  'the voice note you play when you can\'t sleep','writing their name in the fog on the bus window','loving someone through their worst year','a second chance at the same diner booth',
  'the long-distance call that ends with both of you asleep','meeting their family and passing the test','the promise you made on a fire escape','choosing each other on a Tuesday for no reason',
  // heartbreak / longing
  'seeing your ex\'s dog at the park without them','the playlist you can\'t delete','driving past their street on purpose','splitting up the vinyl collection',
  'the toothbrush still in the cup','getting over someone in a city that reminds you of them','the wedding you weren\'t invited to','loving someone who is already halfway out the door',
  // defiance / rebellion
  'quitting the job in the middle of the meeting','the tattoo your father swore you\'d regret','leaving town with one bag and no plan','the night you finally said no',
  'refusing to shrink for a room that wanted you small','the rumor you turned into a résumé','burning the bridge and roasting marshmallows','the rules you broke that made you',
  // nostalgia / coming of age
  'the corner store that closed', 'your first car and every sound it made','the mixtape that got you through tenth grade','the last day of school before everyone scattered',
  'the treehouse your dad never finished','the arcade that became a bank','the friend you only see at funerals and weddings now','learning to drive in an empty church parking lot',
  'the bedroom you outgrew in one summer','hearing your old song on the radio in a grocery store','your first apartment with a mattress on the floor','the summer job that taught you everything',
  // family / roots
  'your father\'s hands on the steering wheel','the recipe nobody wrote down','being the first in the family to go to college','raising your little brother when nobody else would',
  'the house your grandparents built with their own hands','your mother singing in another language while she cleans','the family reunion where everybody tells it differently','becoming the parent you needed',
  'the name you carry and the person you made it mean','calling home and pretending everything is fine','the inheritance that was only a story','teaching your kid the song your mother taught you',
  // humor / everyday absurdity
  'the group project where you did everything','your cat\'s secret life while you are at work','arguing with the GPS like it is your ex','the gym membership you pay for and never use',
  'your landlord\'s idea of "fixed"','trying to be cool at the self-checkout','the wedding DJ who would not take requests','your phone at one percent at the worst moment',
  // work / hustle
  'the night shift that nobody thanks','the last bus home after a double','building something from a garage with no heat','the job interview where you were too honest',
  'the restaurant kitchen at 9pm on a Saturday','clocking out and finally being yourself','the boss you outgrew','the dream you work on after the day job',
  // wonder / spiritual / big picture
  'looking at the stars from a city with no stars','the moment you forgave yourself','a prayer you said without believing and it worked anyway','the ocean the first time you saw it',
  'the stranger who changed your life in one sentence','the quiet after you finally stop running','growing older and liking it','the version of you that made it, waving from the future',
  'the river that runs past every house you ever lived in','a sunrise you stayed up for on purpose','finding God in a gas station at 2am','the moment you realize your parents were just kids too',
  // place / city
  'a small town where everybody knows your business','the subway car where strangers all sang along','a city that finally said your name right','the last record store in town',
  'the barbershop where the real news gets told','the beach town in the off-season','moving back home and seeing it new','the rooftop where you planned your whole life',
  // friendship / loyalty
  'the friend who drove four hours at midnight','loyalty that survived the money','the crew that came up together and stayed together','the one who stayed when the party ended',
  'the day your best friend became your business partner','forgiving the friend who told your secret','growing apart from the person who knew you first','the toast you gave and meant every word',
  // reinvention / healing
  'the first morning you didn\'t think about it','learning to be loud again','starting over at forty with a blank page','the scar you stopped hiding',
  'getting sober and getting your laugh back','the therapist who asked the right question','throwing out the old photos and keeping one','becoming someone your younger self would follow',
];
for (const s of SUBJECT_SEED_EXT) if (!SUBJECT_SEED.includes(s)) SUBJECT_SEED.push(s);

// Public-domain sayings, idioms and proverbs (no lyrics, no slogans, no brand lines).
const PHRASE_BANK_EXT = [
  { phrase: 'the early bird gets the worm', meaning: 'those who start first win', register: 'folksy' },
  { phrase: 'don\'t count your chickens before they hatch', meaning: 'don\'t celebrate too soon', register: 'folksy' },
  { phrase: 'a rolling stone gathers no moss', meaning: 'keep moving and nothing sticks to you', register: 'proverb' },
  { phrase: 'still waters run deep', meaning: 'quiet people feel the most', register: 'proverb' },
  { phrase: 'the apple doesn\'t fall far from the tree', meaning: 'children become their parents', register: 'folksy' },
  { phrase: 'you can\'t teach an old dog new tricks', meaning: 'people don\'t change', register: 'folksy' },
  { phrase: 'blood is thicker than water', meaning: 'family comes first', register: 'proverb' },
  { phrase: 'what goes around comes around', meaning: 'karma returns', register: 'street' },
  { phrase: 'the bigger they are, the harder they fall', meaning: 'the mighty fall hardest', register: 'street' },
  { phrase: 'don\'t burn your bridges', meaning: 'never cut off a way back', register: 'proverb' },
  { phrase: 'a picture is worth a thousand words', meaning: 'images say more than talk', register: 'proverb' },
  { phrase: 'actions speak louder than words', meaning: 'what you do is who you are', register: 'proverb' },
  { phrase: 'you made your bed, now lie in it', meaning: 'live with your choices', register: 'southern' },
  { phrase: 'don\'t put all your eggs in one basket', meaning: 'don\'t risk everything on one thing', register: 'folksy' },
  { phrase: 'when it rains, it pours', meaning: 'trouble comes all at once', register: 'folksy' },
  { phrase: 'the squeaky wheel gets the grease', meaning: 'the loud get attention', register: 'folksy' },
  { phrase: 'you reap what you sow', meaning: 'consequences follow choices', register: 'biblical' },
  { phrase: 'pride comes before a fall', meaning: 'arrogance precedes ruin', register: 'biblical' },
  { phrase: 'the truth will set you free', meaning: 'honesty releases you', register: 'biblical' },
  { phrase: 'this too shall pass', meaning: 'nothing lasts, not even pain', register: 'biblical' },
  { phrase: 'an eye for an eye', meaning: 'payback in kind', register: 'biblical' },
  { phrase: 'it takes a village', meaning: 'nobody grows up alone', register: 'proverb' },
  { phrase: 'home is where the heart is', meaning: 'home is a feeling, not a place', register: 'folksy' },
  { phrase: 'absence makes the heart grow fonder', meaning: 'distance deepens love', register: 'romantic' },
  { phrase: 'out of sight, out of mind', meaning: 'distance makes us forget', register: 'proverb' },
  { phrase: 'love is blind', meaning: 'love ignores flaws', register: 'romantic' },
  { phrase: 'all\'s fair in love and war', meaning: 'no rules when the heart is involved', register: 'romantic' },
  { phrase: 'two wrongs don\'t make a right', meaning: 'revenge doesn\'t fix it', register: 'proverb' },
  { phrase: 'the best things in life are free', meaning: 'what matters can\'t be bought', register: 'hopeful' },
  { phrase: 'money can\'t buy happiness', meaning: 'wealth isn\'t joy', register: 'proverb' },
  { phrase: 'time is money', meaning: 'every hour has a price', register: 'hustle' },
  { phrase: 'no pain, no gain', meaning: 'growth hurts', register: 'hustle' },
  { phrase: 'rome wasn\'t built in a day', meaning: 'great things take time', register: 'hustle' },
  { phrase: 'fake it till you make it', meaning: 'act the part until it\'s real', register: 'hustle' },
  { phrase: 'go big or go home', meaning: 'all in or nothing', register: 'hustle' },
  { phrase: 'slow and steady wins the race', meaning: 'patience beats speed', register: 'folksy' },
  { phrase: 'better late than never', meaning: 'late is still worth it', register: 'folksy' },
  { phrase: 'curiosity killed the cat', meaning: 'nosiness gets you hurt', register: 'folksy' },
  { phrase: 'let sleeping dogs lie', meaning: 'leave old trouble alone', register: 'folksy' },
  { phrase: 'the devil is in the details', meaning: 'small things cause big trouble', register: 'proverb' },
  { phrase: 'where there\'s smoke, there\'s fire', meaning: 'rumors usually have a source', register: 'proverb' },
  { phrase: 'speak of the devil', meaning: 'they show up right when you mention them', register: 'folksy' },
  { phrase: 'between a rock and a hard place', meaning: 'no good options', register: 'folksy' },
  { phrase: 'bite the hand that feeds you', meaning: 'betray who helped you', register: 'street' },
  { phrase: 'keep your friends close and your enemies closer', meaning: 'watch your rivals', register: 'street' },
  { phrase: 'it is what it is', meaning: 'accept what you can\'t change', register: 'street' },
  { phrase: 'game recognize game', meaning: 'the skilled see each other', register: 'street' },
  { phrase: 'scared money don\'t make money', meaning: 'fear stops winning', register: 'street' },
  { phrase: 'mind your business', meaning: 'stay in your lane', register: 'street' },
  { phrase: 'the night is young', meaning: 'there\'s still time for everything', register: 'party' },
  { phrase: 'you only live once', meaning: 'take the chance now', register: 'party' },
  { phrase: 'live and let live', meaning: 'let others be', register: 'hopeful' },
  { phrase: 'when life gives you lemons, make lemonade', meaning: 'turn bad luck into good', register: 'hopeful' },
  { phrase: 'it\'s always darkest before the dawn', meaning: 'the worst comes right before relief', register: 'hopeful' },
  { phrase: 'every dog has its day', meaning: 'everyone gets their moment', register: 'folksy' },
  { phrase: 'you can\'t go home again', meaning: 'the past doesn\'t wait for you', register: 'literary' },
  { phrase: 'the road to hell is paved with good intentions', meaning: 'meaning well isn\'t enough', register: 'proverb' },
  { phrase: 'old habits die hard', meaning: 'we fall back into who we were', register: 'proverb' },
  { phrase: 'lightning never strikes twice', meaning: 'the rare thing won\'t repeat', register: 'folksy' },
  { phrase: 'don\'t judge a book by its cover', meaning: 'appearances deceive', register: 'proverb' },
  { phrase: 'you can lead a horse to water', meaning: 'you can\'t force anyone to change', register: 'southern' },
  { phrase: 'the proof is in the pudding', meaning: 'results are the real test', register: 'folksy' },
  { phrase: 'it ain\'t over till it\'s over', meaning: 'never quit early', register: 'southern' },
  { phrase: 'hold your horses', meaning: 'slow down', register: 'southern' },
  { phrase: 'bless your heart', meaning: 'sweet on top, sharp underneath', register: 'southern' },
  { phrase: 'Lord willing', meaning: 'if it\'s meant to be', register: 'southern' },
  { phrase: 'you can\'t have your cake and eat it too', meaning: 'you can\'t have both', register: 'folksy' },
  { phrase: 'a leopard can\'t change its spots', meaning: 'nature doesn\'t change', register: 'proverb' },
  { phrase: 'misery loves company', meaning: 'the hurting want others hurting too', register: 'proverb' },
  { phrase: 'great minds think alike', meaning: 'the clever land on the same idea', register: 'folksy' },
  { phrase: 'the more things change, the more they stay the same', meaning: 'change is surface deep', register: 'literary' },
  { phrase: 'a friend in need is a friend indeed', meaning: 'real friends show up in hard times', register: 'proverb' },
  { phrase: 'you never know what you\'ve got till it\'s gone', meaning: 'loss reveals value', register: 'romantic' },
  { phrase: 'better to have loved and lost', meaning: 'love is worth the heartbreak', register: 'literary' },
  { phrase: 'the writing is on the wall', meaning: 'the ending is already clear', register: 'biblical' },
  { phrase: 'cross that bridge when you come to it', meaning: 'deal with it later', register: 'folksy' },
  { phrase: 'when in Rome', meaning: 'do as the locals do', register: 'proverb' },
  { phrase: 'once in a blue moon', meaning: 'almost never', register: 'folksy' },
];
for (const p of PHRASE_BANK_EXT) if (!PHRASE_BANK.some(x => x.phrase.toLowerCase() === p.phrase.toLowerCase())) PHRASE_BANK.push(p);

// label = the listener-facing strategy name shown on the PHRASE chip.
// dir   = the MODEL-facing instruction folded into promptDirective (directive voice).
// desc  = a SHORT human-facing sentence describing the SONG to the user — no
//         "Write a song where…" instruction voice. Feeds the human conceptLine so
//         the brief reads as a description, not as an AI directive (punch-list #2).
const PHRASE_FLIP_STRATEGIES = {
  LITERAL:  { label: 'Take it literal', desc: 'A song that takes the old saying at its word and makes it really happen.', dir: (p, m) => `Write "${p}" LITERALLY — make it an actual event in the song, not a figure of speech. The image is real, the scene is concrete; the saying becomes the thing that physically happens.` },
  SUBVERT:  { label: 'Subvert it',      desc: 'A song that proves the old saying wrong.',                                  dir: (p, m) => `CONTRADICT "${p}". Write a song where the saying fails — the opposite is true (${m}, except it isn't). The whole song is the proof that this old wisdom was wrong this time.` },
  PERSONAL: { label: 'Make it personal',desc: 'A song that shrinks the old saying down to one private, specific moment.',  dir: (p, m) => `Shrink "${p}" down to ONE specific intimate moment. The proverb stops being general wisdom and becomes about a single person, a single night, a single choice.` },
  ANSWER:   { label: 'Answer it back',  desc: 'A song that talks back to the old saying and argues with it.',             dir: (p, m) => `Write the song as a REPLY to whoever says "${p}". Argue with the saying — the narrator has heard it their whole life and is finally talking back to it.` },
  ORIGIN:   { label: 'Tell its origin', desc: 'A song about the first time someone said the old saying and why it stuck.', dir: (p, m) => `Tell the story of the FIRST time someone said "${p}" to the narrator and why it stuck. The saying is the last line they remember; the song is everything that led to it.` }
};
function rollPhraseDial(opts) {
  opts = opts || {};
  let entry;
  if (opts.phrase) {
    entry = { phrase: sanitizeInput(opts.phrase, 120), meaning: opts.meaning ? sanitizeInput(opts.meaning, 160) : 'what the saying means to the narrator', register: 'user' };
  } else {
    entry = pickRandom(PHRASE_BANK);
  }
  const stratKey = opts.strategy && PHRASE_FLIP_STRATEGIES[opts.strategy] ? opts.strategy : pickRandom(Object.keys(PHRASE_FLIP_STRATEGIES));
  const strat = PHRASE_FLIP_STRATEGIES[stratKey];
  return {
    phrase: entry.phrase, meaning: entry.meaning, register: entry.register,
    strategy: stratKey, strategyLabel: strat.label,
    // Human-facing one-liner describing the SONG (punch-list #2) — no directive voice.
    strategyDesc: strat.desc || '',
    flipDirective: strat.dir(entry.phrase, entry.meaning)
  };
}

// Deterministic 0..1 jitter from a string. Lets the score reflect the ACTUAL
// concept (token/family/axis/subject) instead of bunching every same-tier combo
// on one integer — so the "Coherence NN" badge spreads and means something. FNV-1a.
function _prismHash01(str) {
  let h = 2166136261 >>> 0;
  str = String(str || '');
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return (h >>> 8) / 16777216;
}

// Coherence score (§3 rubric) — GRADUATED so the gate genuinely discriminates.
// Each of the five axes pays partial credit across a band (not a near-binary
// max), and the band position is fixed by a concept-derived hash, so coherent
// concepts spread across ~60-100 and weak ones fall under the REJECT floor.
// User-typed metaphors are graded by real genre fit (no flat +30 inflation).
function _scoreStage1(c) {
  const { q } = c;
  let s = 0;
  const prim = q.genre.primary;
  // Genre↔Metaphor fit (0-30). Home image is strongest but still varies by which
  // family/genre it is; a borrow is mid-band friction; a metaphor that claims no
  // home and isn't a borrow fights the genre and earns little.
  const m = q.metaphor;
  if (m) {
    const j = _prismHash01((m.token || '') + '|' + (m.family || '') + '|' + prim);
    if (m.genres && m.genres.includes(prim)) {
      s += 22 + Math.round(j * 8);          // 22-30 home fit
    } else if (m.fusionBorrow && q.genre.secondary && _normalizeGenreKey(q.genre.secondary) === m.borrow) {
      s += 20 + Math.round(j * 8);          // 20-28 borrow from the fusion partner (spec: +20)
    } else if (m.borrow) {
      s += 8 + Math.round(j * 10);          // 8-18 intentional cross-genre friction
    } else {
      s += Math.round(j * 6);               // 0-6 metaphor fights / has no genre claim
    }
  }
  // Subject↔Perspective fit. WHO/VOICE on an agent-less abstraction is the failure
  // mode → hard penalty so the floor binds. Otherwise graded by how well the axis
  // suits the subject's agency (agents take any lens cleanly; abstractions read
  // best through EYES/WHEN), with concept jitter inside the band.
  const abstraction = q.subject.agency === 'abstraction';
  const whoVoice = q.flip.axis === 'WHO' || q.flip.axis === 'VOICE';
  const ja = _prismHash01((q.subject.surface || '') + '|' + q.flip.axis);
  if (abstraction && whoVoice) {
    s -= 25;                                // the documented failure pairing
  } else if (abstraction) {
    s += 13 + Math.round(ja * 7);           // 13-20 abstraction through EYES/WHEN
  } else {
    s += 18 + Math.round(ja * 7);           // 18-25 agent takes any lens
  }
  // Genre↔Perspective legality (0-20). perspectiveRotation lives under LYRIC_CRAFT_UNIVERSAL.
  const legal = (LYRIC_CRAFT_UNIVERSAL.perspectiveRotation && LYRIC_CRAFT_UNIVERSAL.perspectiveRotation.genres) || [];
  const jl = _prismHash01(prim + '|' + q.flip.axis + '|legal');
  s += legal.includes(prim) ? (14 + Math.round(jl * 6)) : (2 + Math.round(jl * 8)); // 14-20 vs 2-10
  // Fusion quality (0-15). Fusions read their real compat; singles are graded by
  // genre weight so a marquee single beats a fringe one instead of all flat 12.
  if (q.genre.mode === 'fusion' && q.genre.quality && isFinite(q.genre.quality.overall)) {
    s += (q.genre.quality.overall / 100) * 15;
  } else {
    const w = Number(SINGLE_GENRE_WEIGHTS[prim]) || Number(SINGLE_GENRE_WEIGHTS[_normalizeGenreKey(prim)]) || 0;
    const ws = Object.values(SINGLE_GENRE_WEIGHTS).filter(x => isFinite(x));
    const maxW = ws.length ? Math.max(...ws) : 1;
    s += 6 + (maxW > 0 ? (w / maxW) : 0.5) * 9;   // 6-15 by genre strength
  }
  // Metaphor over-extension risk (0-10): a cross-genre borrow is likelier to over-extend.
  const jo = _prismHash01((m && m.token || '') + '|over');
  s += (m && m.borrow) ? (3 + Math.round(jo * 4)) : (7 + Math.round(jo * 3));
  return { s };
}

function _scorePrism(q) {
  const c = { q };
  Object.assign(c, _scoreStage1(c));
  const { s } = c;
  return Math.max(0, Math.min(100, Math.round(s)));
}

// Roll all dials N times, score, return the best CONCEPT BRIEF (no prompt/system —
// that's what makes it the inverse of Lucky).
// params: { g1?, g2?, subject?, subjectPool?, metaphor?, flipAxis? (WHO|WHEN|EYES|VOICE),
//           phrase?, phraseStrategy?, phraseMode? ('auto'|true), spice?, candidates?, allowedGenres? }.
const _capFirst = s => String(s || '').replace(/^\s*([a-z])/, (m, c) => m.replace(c, c.toUpperCase()));
function _prismConceptStage1(c) {
  const { params } = c;
  const N = Math.max(1, Math.min(parseInt(params.candidates, 10) || 5, 12));
  // Phrase-flip activates when the user types a phrase, forces it on, or opts into
  // 'auto' (~35% of rolls surface a colloquial-phrase concept).
  const phraseOn = !!params.phrase || params.phraseMode === true ||
    (params.phraseMode === 'auto' && Math.random() < 0.35);
  // Roll ≥N candidates, keep the best, then enforce a quality FLOOR: if the best
  // hasn't cleared the floor after N rolls, keep rolling (capped) until one does.
  // Calibrated EMPIRICALLY, not to the spec's nominal 55 — coherent dials (whitelist
  // fusions, mostly-agent subjects, always-coherent metaphors) floor naturally at
  // ~58, so 55 never binds. 70 sits inside the live winner band (72-100) so the gate
  // actually culls weak batches and forces a re-roll toward the stronger end.
  const REJECT = 70, MAX_ATTEMPTS = N + 15;
  // "Pinned" = the user hard-locked the inputs that drive coherence (subject AND
  // metaphor). With those fixed, candidates barely vary and the reject floor can be
  // unsatisfiable — a low score then reflects the USER'S deliberate choices, not a
  // weak roll. We flag it (coherenceFloorMet/pinned) so the UI shows "Custom concept"
  // instead of silently shipping a misleading low "Coherence NN" badge.
  const pinned = !!(params.subject && params.metaphor) || !!(params.subject && params.flipAxis);
  return { N, phraseOn, REJECT, MAX_ATTEMPTS, pinned };
}

function _prismConceptStage2(c) {
  const { params, N, phraseOn, REJECT, MAX_ATTEMPTS } = c;
  let best = null, attempts = 0;
  while (attempts < MAX_ATTEMPTS) {
    attempts++;
    const genre = rollGenreDial({ g1: params.g1, g2: params.g2, spice: params.spice, allowedGenres: params.allowedGenres });
    const subject = rollSubjectDial({ subject: params.subject, livePool: params.subjectPool });
    const flip = rollFlipDial(genre.primary, subject, params.flipAxis);
    const metaphor = rollMetaphorDial({ genreKey: genre.primary, secondaryKey: genre.secondary, metaphor: params.metaphor });
    const phrase = phraseOn ? rollPhraseDial({ phrase: params.phrase, strategy: params.phraseStrategy }) : null;
    const score = _scorePrism({ genre, subject, flip, metaphor });
    if (!best || score > best.score || (score === best.score && subject.score > best.subject.score)) {
      best = { genre, subject, flip, metaphor, phrase, score };
    }
    if (attempts >= N && best.score >= REJECT) break;
  }
  const g = best.genre;
  const genreLabel = g.mode === 'fusion' ? g.fusionName : (GENRE_LABELS[g.primary] || g.primary);
  // SINGLE display label (punch-list #4). This is the ONE genre string the chip
  // shows; buildPrismSongPrompt echoes the SAME value back into meta so the chip
  // and the prompt can never diverge. For a fusion the chip's marketing fusionName
  // is the listener-facing label; the prompt's own header label (GENRE_LABELS of
  // the primary leg) is a different string, so we surface BOTH and let the chip
  // read displayGenreLabel.
  const displayGenreLabel = genreLabel;
  const m = best.metaphor;
  return { best, g, displayGenreLabel, m };
}

function _prismConceptStage3(c) {
  const { m } = c;
  // touch = what PEOPLE read (conceptLine); touchModel adds the borrow's nod
  // instruction, which belongs only in the model-facing promptDirective.
  const _borrowLabel = m.fusionBorrow ? (GENRE_LABELS[m.borrow] || m.borrow) : '';
  const touch = m.fusionBorrow
    ? ' the image of "' + m.token + '" (borrowed from ' + _borrowLabel + ')'
    : ' the image of "' + m.token + '" (' + (m.sentiment || 'the feeling underneath') + ')';
  const touchModel = touch + (m.fusionBorrow ? (m.nod ? ' — nod to the borrow, e.g. ' + m.nod : ' — name the borrow, don\'t sneak it') : '');
  return { touch, touchModel };
}

function _prismConceptStage4(c) {
  const { best, displayGenreLabel, m, touch, touchModel } = c;
  // ── TWO fields (punch-list #2) ──────────────────────────────────────────────
  // conceptLine    = HUMAN description (genre + subject + human strategy desc +
  //                  touchstone image). NO "Write a song where…" instruction voice.
  // promptDirective = MODEL-facing directive (flipDirective + dial instructions)
  //                  that buildPrismSongPrompt feeds in as `topic`.
  let conceptLine, promptDirective;
  if (best.phrase) {
    // Phrase-flip drives the concept: the saying is the spine, subject grounds it,
    // metaphor is a supporting touchpoint.
    const human = best.phrase.strategyDesc || (best.phrase.strategyLabel + ' the old saying.');
    conceptLine = displayGenreLabel + '. "' + best.phrase.phrase + '" — ' + human +
      ' Grounded in ' + best.subject.surface + ', touched once by' + touch + '.';
    promptDirective = displayGenreLabel + '. "' + best.phrase.phrase + '" — ' + best.phrase.strategyLabel + '. ' +
      best.phrase.flipDirective + ' Ground it in ' + best.subject.surface +
      ', touched once by' + touchModel + '.';
  } else {
    // Non-phrase path: conceptLine is already a human description (no instruction
    // voice). promptDirective mirrors it — the dials carry their own directives
    // (flip.reconciliation, metaphor.directive) downstream, so the same text
    // serves both the human read and the model topic here.
    conceptLine = displayGenreLabel + '. A song about ' + best.subject.surface +
      ', told from the angle of ' + best.flip.flippedPOV +
      ', with' + touch + ' as a touchstone. ' + _capFirst(best.flip.reconciliation) + '.';
    promptDirective = m.fusionBorrow
      ? displayGenreLabel + '. A song about ' + best.subject.surface +
        ', told from the angle of ' + best.flip.flippedPOV +
        ', with' + touchModel + ' as a touchstone. ' + _capFirst(best.flip.reconciliation) + '.'
      : conceptLine;
  }
  return { conceptLine, promptDirective };
}

function _prismConceptStageResult(c) {
  const { params, N, REJECT, pinned, best, g, displayGenreLabel, m, conceptLine, promptDirective } = c;
  return {
    version: 'prism-1',
    subject: best.subject,
    metaphor: { token: m.token, family: m.family, sentiment: m.sentiment, genres: m.genres, directive: m.directive, borrow: m.borrow, fusionBorrow: !!m.fusionBorrow },
    phrase: best.phrase,
    flip: best.flip,
    genre: { mode: g.mode, primary: g.primary, secondary: g.secondary, fusionName: g.fusionName, label: g.label, quality: g.quality, blend: g.blend, treatment: g.tip || '' },
    // Single-sourced display label — chip + prompt both read this (punch-list #4).
    displayGenreLabel,
    coherenceScore: best.score,
    coherenceFloorMet: best.score >= REJECT,
    pinned,
    conceptLine,                       // HUMAN description (no "Write a song where…")
    promptDirective,                   // MODEL-facing directive (fed to buildSongPrompt as topic)
    meta: { rolledCandidates: N, spice: params.spice ? 'on' : 'low', phraseFlip: !!best.phrase }
  };
}

function buildPrismConcept(params) {
  params = params || {};
  const c = { params };
  Object.assign(c, _prismConceptStage1(c));
  Object.assign(c, _prismConceptStage2(c));
  Object.assign(c, _prismConceptStage3(c));
  Object.assign(c, _prismConceptStage4(c));
  return _prismConceptStageResult(c);
}

module.exports = { PHRASE_FLIP_STRATEGIES, rollPhraseDial, _scorePrism, buildPrismConcept };
