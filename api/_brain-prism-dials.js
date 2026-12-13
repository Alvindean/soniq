// SONIQ Brain — PRISM genre, subject, flip and metaphor dials. (A part of _brain.js, which exports everything.)
const { LYRIC_CRAFT_UNIVERSAL } = require('./_brain-lyric-craft');
const { CROSS_STYLE_METAPHOR_BORROWS, GENRE_METAPHOR_PALETTE } = require('./_brain-metaphor-palette');
const { FUSION_DATA, GENRE_LABELS } = require('./_brain-fusion-labels');
const { LUCKY_TOPICS } = require('./_brain-agents-lucky');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');

// ═══════════════════════════════════════════════════════════════════════════
// PRISM — concept-first song engine (the deliberate inverse of Lucky)
// ───────────────────────────────────────────────────────────────────────────
// Where buildLuckyPrompt() rolls a FINISHED random song prompt, Prism rolls four
// independent dials — SUBJECT × METAPHOR × PERSPECTIVE-FLIP × GENRE/fusion —
// scores N candidates for coherence, and emits a structured CONCEPT BRIEF
// ("what the song should be about"). buildPrismSongPrompt() then maps that brief
// onto the existing buildSongPrompt() to produce the actual song.
// Spec: docs/PRISM-ENGINE-SPEC.md
//
// Built (spec §1-§11):
//   ✓ Dial 4 GENRE (quality-weighted over the FUSION_DATA whitelist, free-plan gate)
//   ✓ Dial 1 SUBJECT (live sparks pool built server-side + SUBJECT_SEED + LUCKY_TOPICS)
//   ✓ Dial 3 PERSPECTIVE (weighted by subject agency + genre legality; lockable axis)
//   ✓ Dial 2 METAPHOR (genre palette; fusions borrow from the partner genre /
//     CROSS_STYLE_METAPHOR_BORROWS; ~25% cross-genre surprise otherwise)
//   ✓ Dial 5 PHRASE FLIP, N-candidate coherence scoring, Idea Engine pitches
// ═══════════════════════════════════════════════════════════════════════════

// Weighted pick primitive. weightFn(key) -> positive number. Uniform fallback
// when all weights are non-positive/invalid.
function pickWeighted(keys, weightFn) {
  if (!Array.isArray(keys) || keys.length === 0) return undefined;
  const weights = keys.map(k => { const w = Number(weightFn(k)); return (isFinite(w) && w > 0) ? w : 0; });
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return pickRandom(keys);
  let r = Math.random() * total;
  for (let i = 0; i < keys.length; i++) { r -= weights[i]; if (r <= 0) return keys[i]; }
  return keys[keys.length - 1];
}

// Curated evergreen subject seed (extended to ~180 by SUBJECT_SEED_EXT below).
// Dial 1 merges these with the live pool the server passes as params.subjectPool
// (today's live sparks for Prism; sparks + community topics for Ideas).
const SUBJECT_SEED = [
  'the version of yourself you abandoned','a city that never loved you back','the last good day before everything changed',
  'falling for someone at exactly the wrong time','what your hometown took from you','the friend who didn\'t make it out',
  'pretending you\'re fine at a party','the voicemail you never deleted','growing up faster than you wanted to',
  'the people we become in front of everyone','a love that ended before it started','watching your parents get older',
  'the apartment you can\'t afford to keep','chasing a dream nobody believes in','the night you almost called',
  'learning to be alone on purpose','the weight of being the strong one','a summer you keep going back to',
  'the lie you tell to keep the peace','outgrowing the people you love','the first time the city felt like home',
  'money you made that didn\'t fix anything','the ghost of who you used to date','starting over in a town no one knows you',
  'the silence after the argument','being someone\'s second choice','the song that plays at every funeral',
  'forgiving someone who never apologized','the road out of where you\'re from','holding on to a relationship past its end',
  'the version of the story you never told','coming home different than you left','a faith you lost and almost found again',
  'the last text before they stopped answering','being proud and broke at the same time','the dream you gave up to survive',
  'who you are when no one\'s watching','the family you chose over the one you got','dancing through the worst year of your life',
  'the promise you couldn\'t keep','realizing your hero was just a person','the cost of always leaving first',
  'a stranger who felt like an old friend','the weight of a name you didn\'t choose','letting go of a future you planned',
  'the quiet kind of heartbreak','winning and feeling nothing','the long drive home after bad news','becoming the parent you needed'
];

// Pillar single genres + roll weights (Dial 4 single-genre branch). Keys are
// canonical GENRE_LABELS / perspectiveRotation.genres keys.
const SINGLE_GENRE_WEIGHTS = {
  pop:12, hiphop:12, rnb:9, rock:8, country:8, edm:7, ss:6, folk:5,
  indie:5, altrock:5, neosoul:4, jazz:3, gospel:3, americana:3
};

function _prismGenreFromFusion(key) {
  const [g1, g2] = key.split('+');
  const fd = FUSION_DATA[key] || {};
  const p = _normalizeGenreKey(g1), s = _normalizeGenreKey(g2);
  return {
    mode: 'fusion', primary: p, secondary: s, fusionKey: key,
    fusionName: fd.name || (g1 + ' × ' + g2),
    label: (GENRE_LABELS[p] || g1) + ' × ' + (GENRE_LABELS[s] || g2) + (fd.name ? ' (' + fd.name + ')' : ''),
    quality: fd.q || { overall: null }, tip: fd.tip || '', blend: { genre2: s, ratio: 40 }
  };
}
function _prismGenreFromSingle(g) {
  return {
    mode: 'single', primary: g, secondary: null, fusionKey: null, fusionName: null,
    label: GENRE_LABELS[g] || g, quality: { overall: null }, tip: '', blend: {}
  };
}

// Resolve a FUSION_DATA key from two genre tokens, tolerant of casing/order.
// FUSION_DATA keys are title-case ("Pop+Country") but clients may send canonical
// lowercase ("pop"/"country") — normalize both sides before matching.
function _resolveFusionKey(rawG1, rawG2) {
  const n1 = _normalizeGenreKey(rawG1), n2 = _normalizeGenreKey(rawG2);
  for (const key of Object.keys(FUSION_DATA)) {
    const [a, b] = key.split('+');
    const na = _normalizeGenreKey(a), nb = _normalizeGenreKey(b);
    if ((na === n1 && nb === n2) || (na === n2 && nb === n1)) return key;
  }
  const fwd = rawG1 + '+' + rawG2, rev = rawG2 + '+' + rawG1;
  return FUSION_DATA[fwd] ? fwd : (FUSION_DATA[rev] ? rev : null);
}

// Dial 4 — GENRE / fusion. ~35% single / ~65% fusion. Coherence is FREE: fusion
// rolls only over Object.keys(FUSION_DATA), a hand-curated whitelist, so garbage
// pairs can never appear. Honours client g1/g2 (casing/order tolerant) like Lucky.
function rollGenreDial(opts) {
  opts = opts || {};
  const rawG1 = opts.g1 ? sanitizeInput(opts.g1, 50) : null;
  const rawG2 = opts.g2 ? sanitizeInput(opts.g2, 50) : null;
  // Paywall gate: when allowedGenres is set (free/unentitled plan), every genre in
  // the result — single OR both fusion legs — must be in the set. Disallowed client
  // locks are IGNORED (fall through to a random allowed roll), never honored, so a
  // free user can't reach a premium genre via explicit g1/g2.
  const allow = (Array.isArray(opts.allowedGenres) && opts.allowedGenres.length)
    ? new Set(opts.allowedGenres.map(_normalizeGenreKey)) : null;
  const fusionOk = key => { const [a, b] = key.split('+'); return !allow || (allow.has(_normalizeGenreKey(a)) && allow.has(_normalizeGenreKey(b))); };
  if (rawG1 && rawG2) {
    const key = _resolveFusionKey(rawG1, rawG2);
    if (key && fusionOk(key)) return _prismGenreFromFusion(key);
  }
  if (rawG1 && !rawG2) {
    const ng = _normalizeGenreKey(rawG1);
    if (!allow || allow.has(ng)) return _prismGenreFromSingle(ng);
  }
  const fusionKeys = Object.keys(FUSION_DATA).filter(fusionOk);
  if (fusionKeys.length && Math.random() < 0.65) {
    const key = opts.spice
      ? pickWeighted(fusionKeys, k => { const c = (FUSION_DATA[k].q && FUSION_DATA[k].q.compat) || 85; return (c >= 72 && c <= 82) ? 30 : 5; })
      : pickWeighted(fusionKeys, k => (FUSION_DATA[k].q && FUSION_DATA[k].q.overall) || 70);
    return _prismGenreFromFusion(key);
  }
  const singleKeys = Object.keys(SINGLE_GENRE_WEIGHTS).filter(k => !allow || allow.has(_normalizeGenreKey(k)));
  const g = pickWeighted(singleKeys.length ? singleKeys : Object.keys(SINGLE_GENRE_WEIGHTS), k => SINGLE_GENRE_WEIGHTS[k]);
  return _prismGenreFromSingle(g);
}

function _prismSubjId(s) {
  return 'subj_' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32);
}
const _PRISM_AGENT_WORDS = new Set(['you','your','yourself','yours','her','hers','him','his','she','he','they','them','their',
  'we','us','our','ours','i','me','my','mine','myself','stranger','lover','mother','father','mom','dad','mama','papa',
  'friend','family','parent','child','son','daughter','brother','sister','wife','husband','girl','boy','man','woman',
  'kid','baby','someone','somebody','nobody','everybody','everyone','anyone','neighbor','soldier','preacher','teacher',
  'ex','king','queen','ghost','angel','devil','god','sinner','saint','widow']);
const _PRISM_ABSTRACT_WORDS = new Set(['feeling','silence','loneliness','grief','hope','fear','time','memory','regret',
  'longing','freedom','truth','faith','loss','distance','emptiness','nostalgia','change','ambition','money','fame',
  'success','power','sense','idea','dream','summer','winter','autumn','spring','city','town','road','home','night',
  'morning','light','dark','rain','ocean','sky']);
// Agency heuristic (agent vs abstraction). Deterministic token tally: agent
// signals (pronouns, people/relationship nouns, possessive 's) vs abstraction
// signals (concept nouns, leading "the <noun> of …", -ness/-tion/-ity endings).
// Returns the same two labels _scorePrism keys on; drives Dial-3 axis bias.
function _prismSubjectAgency(s) {
  const text = String(s || '').toLowerCase();
  const tokens = text.split(/[^a-z0-9']+/).filter(Boolean);
  if (!tokens.length) return 'abstraction';
  let agent = 0, abstract = 0;
  for (const t of tokens) {
    if (_PRISM_AGENT_WORDS.has(t)) agent++;
    if (_PRISM_ABSTRACT_WORDS.has(t)) abstract++;
  }
  if (/\b[a-z]+'s\b/.test(text)) agent++;                       // possessive 's → person
  if (/^the\s+\w+(\s+\w+)?\s+of\b/.test(text)) abstract++;     // "the <noun> of …" framing
  if (/\b\w+(ness|tion|ity|hood|ship)\b/.test(text)) abstract++; // abstract-noun endings
  if (agent > abstract) return 'agent';
  if (abstract > agent) return 'abstraction';
  return agent > 0 ? 'agent' : 'abstraction';                     // tie-break
}

// Dial 1 — SUBJECT (hybrid). livePool: array of strings or {surface,score,source}
// (built server-side: live sparks and/or community topics). Live dominates when present;
// SUBJECT_SEED + LUCKY_TOPICS backfill to keep the pool ≥ 20.
function rollSubjectDial(opts) {
  opts = opts || {};
  if (opts.subject) {
    const surf = sanitizeInput(opts.subject, 120);
    return { id: _prismSubjId(surf), surface: surf, score: 100, source: 'user', agency: _prismSubjectAgency(surf) };
  }
  const live = Array.isArray(opts.livePool) ? opts.livePool : [];
  // Filter null/undefined/garbage BEFORE mapping — a sparse live ZSET (missing
  // members, null scores) must never throw a TypeError on the request path.
  const liveTokens = live
    .filter(item => item != null && (typeof item === 'string' || typeof item === 'object'))
    .map(item => typeof item === 'string'
      ? { surface: item.trim(), score: 1 }
      : { surface: String(item.surface || item.name || '').trim(), score: Number(item.score) || 1 })
    .filter(t => t.surface && t.surface.length >= 6);
  let pool = liveTokens.slice(0, 30);
  if (pool.length < 20) {
    const have = new Set(pool.map(t => t.surface.toLowerCase()));
    for (const surf of SUBJECT_SEED.concat(LUCKY_TOPICS)) {
      const key = surf.toLowerCase();
      if (!have.has(key)) { pool.push({ surface: surf, score: 1 }); have.add(key); }
    }
  }
  const tok = pickWeighted(pool, t => t.score) || pool[0] || { surface: SUBJECT_SEED[0], score: 1 };
  const surface = sanitizeInput(tok.surface, 120);
  return { id: _prismSubjId(surface), surface, score: tok.score, source: liveTokens.length ? 'hybrid' : 'seed', agency: _prismSubjectAgency(surface) };
}

// Dial 3 — PERSPECTIVE-FLIP (weighted + legality-aware; a caller can lock the axis).
const PRISM_FLIP_AXES = {
  WHO:   { dual: true, structure: 'storytelling' },
  WHEN:  { dual: true, structure: 'storytelling' },
  EYES:  { dual: true, structure: 'standard' },
  VOICE: { dual: true, structure: 'story_reveal_twist' }
};
function _prismFlipResolve(axis, subject) {
  switch (axis) {
    case 'WHO':   return 'a second character who watched "' + subject + '" happen from the outside';
    case 'WHEN':  return 'the version of you from before "' + subject + '" ever happened';
    case 'EYES':  return 'the place or object at the center of "' + subject + '", watching it unfold';
    case 'VOICE': return 'the subject of "' + subject + '" answering the narrator back';
    default:      return 'the opposite vantage on "' + subject + '"';
  }
}
function rollFlipDial(genreKey, subject, forcedAxis) {
  // WEIGHTED + legality-aware. Axes are BIASED (never pre-filtered) so the coherence
  // SCORE still culls — every axis keeps a nonzero floor. Two signals set the weights:
  //  (1) SUBJECT AGENCY — WHO/VOICE need a second human agent, so an agent subject
  //      favors them; an abstraction leans on EYES (object/place POV) + WHEN (same
  //      self across time), which read coherently without a 2nd person.
  //  (2) GENRE LEGALITY — when genreKey is NOT a perspectiveRotation genre, dampen the
  //      dual-perspective-heavy axes (WHO/VOICE) hardest; lean on the lighter EYES/WHEN.
  const agency = (subject && subject.agency) || 'abstraction';
  const rot = LYRIC_CRAFT_UNIVERSAL.perspectiveRotation;
  const legalForRotation = !!(rot && Array.isArray(rot.genres) && rot.genres.includes(genreKey));
  const AGENCY_WEIGHTS = agency === 'agent'
    ? { WHO: 9, WHEN: 6, EYES: 4, VOICE: 8 }
    : { WHO: 2, WHEN: 7, EYES: 9, VOICE: 2 };
  const LEGAL_MULT = legalForRotation
    ? { WHO: 1, WHEN: 1, EYES: 1, VOICE: 1 }
    : { WHO: 0.3, WHEN: 0.8, EYES: 1, VOICE: 0.3 };
  const axis = (forcedAxis && PRISM_FLIP_AXES[forcedAxis]) ? forcedAxis
    : (pickWeighted(Object.keys(PRISM_FLIP_AXES), a => (AGENCY_WEIGHTS[a] || 1) * (LEGAL_MULT[a] || 1)) || 'WHEN');
  const ax = PRISM_FLIP_AXES[axis];
  return {
    axis,
    defaultPOV: 'first-person narrator living "' + (subject ? subject.surface : '') + '"',
    flippedPOV: _prismFlipResolve(axis, subject ? subject.surface : ''),
    reconciliation: 'the final chorus reconciles both looks into one truth',
    generatorParams: { dualPerspective: ax.dual, structure: ax.structure }
  };
}

// ── Dial 2 — METAPHOR ───────────────────────────────────────────────────────
// Flatten GENRE_METAPHOR_PALETTE (genre → families[] → images[]) into a rollable
// bank, cached once. Each token carries its source genre + family + sentiment so
// the roll can bias toward the active genre and the brief can carry the FEELING.
let _PRISM_METAPHOR_BANK = null;
function buildMetaphorBank() {
  if (_PRISM_METAPHOR_BANK) return _PRISM_METAPHOR_BANK;
  const flat = [];
  const byGenre = {};
  for (const genre of Object.keys(GENRE_METAPHOR_PALETTE)) {
    const fams = (GENRE_METAPHOR_PALETTE[genre] && GENRE_METAPHOR_PALETTE[genre].families) || [];
    byGenre[genre] = [];
    for (const fam of fams) {
      for (const img of (fam.images || [])) {
        const tok = { token: img, family: fam.name, sentiment: fam.sentiment, genre };
        flat.push(tok); byGenre[genre].push(tok);
      }
    }
  }
  _PRISM_METAPHOR_BANK = { flat, byGenre };
  return _PRISM_METAPHOR_BANK;
}

// Roll the metaphor dial. Primary: the active genre's palette (the home
// vocabulary). ~25% of rolls borrow a cross-genre image for surprise. Falls back
// to the full bank when the genre has no palette entry. Honours user override.
function _metaphorDialStage1(c) {
  const { bank, gk } = c;
  const home = bank.byGenre[gk] && bank.byGenre[gk].length ? bank.byGenre[gk] : null;
  const borrow = Math.random() < 0.25 || !home;
  const pool = borrow ? bank.flat : home;
  const tok = pickRandom(pool) || bank.flat[0];
  return { borrow, tok };
}

function rollMetaphorDial(opts) {
  opts = opts || {};
  if (opts.metaphor) {
    const t = sanitizeInput(opts.metaphor, 100);
    // A user-typed metaphor is NOT auto-credited as a home-genre image. We try to
    // place it in the metaphor bank: if its token/family actually belongs to the
    // active genre's palette it earns home fit; if it lives in another genre it is
    // a borrow; otherwise it carries no genre claim (genres:[]) and _scorePrism
    // grades it by fit like a rolled one. This kills the old flat +30 inflation.
    const gk = _normalizeGenreKey(opts.genreKey || '');
    const bank = buildMetaphorBank();
    const needle = t.toLowerCase();
    let hit = null;
    for (const tok of bank.flat) {
      if (String(tok.token).toLowerCase() === needle) { hit = tok; break; }
    }
    if (hit) {
      return { token: t, family: hit.family, sentiment: hit.sentiment, genres: [hit.genre],
        directive: 'TOUCHPOINT not THROUGHLINE', borrow: (hit.genre !== gk) ? hit.genre : null, source: 'user' };
    }
    return { token: t, family: 'user', sentiment: '', genres: [],
      directive: 'TOUCHPOINT not THROUGHLINE', borrow: null, source: 'user' };
  }
  const bank = buildMetaphorBank();
  const gk = _normalizeGenreKey(opts.genreKey || '');
  // FUSION BORROW: when the genre dial rolled a fusion, ~40% of rolls take the
  // image from the PARTNER genre — first the curated bridge images
  // (CROSS_STYLE_METAPHOR_BORROWS, e.g. country<-hiphop "the come-up"), else the
  // partner's own palette — so a Country × Hip-Hop song can carry a hip-hop image.
  const sk = opts.secondaryKey ? _normalizeGenreKey(opts.secondaryKey) : '';
  if (sk && sk !== gk && Math.random() < 0.4) {
    const bridge = CROSS_STYLE_METAPHOR_BORROWS[gk + '<-' + sk] || CROSS_STYLE_METAPHOR_BORROWS[sk + '<-' + gk];
    const partner = bank.byGenre[sk] && bank.byGenre[sk].length ? bank.byGenre[sk] : null;
    if (bridge && bridge.images && bridge.images.length && (!partner || Math.random() < 0.6)) {
      return { token: pickRandom(bridge.images), family: 'cross-style borrow', sentiment: 'the energy of ' + (GENRE_LABELS[sk] || sk),
        genres: [sk], directive: 'TOUCHPOINT not THROUGHLINE — name the borrow', borrow: sk, fusionBorrow: true,
        nod: pickRandom(bridge.nod_patterns || []) || '' };
    }
    if (partner) {
      const t = pickRandom(partner);
      return { token: t.token, family: t.family, sentiment: t.sentiment, genres: [sk],
        directive: 'TOUCHPOINT not THROUGHLINE', borrow: sk, fusionBorrow: true, nod: '' };
    }
  }
  const c = { opts, bank, gk };
  Object.assign(c, _metaphorDialStage1(c));
  const { borrow, tok } = c;
  return {
    token: tok.token, family: tok.family, sentiment: tok.sentiment,
    genres: [tok.genre],
    directive: 'TOUCHPOINT not THROUGHLINE',
    borrow: (borrow && tok.genre !== gk) ? tok.genre : null
  };
}

// ── Dial 5 — PHRASE FLIP ────────────────────────────────────────────────────
// Turn a colloquial saying / idiom / proverb into a song concept by FLIPPING it
// — taking it literal, contradicting it, personalizing it, answering it back, or
// telling its origin. Accepts a user-typed phrase ("God willing and the creek
// don't rise") or rolls one from PHRASE_BANK. Public-domain sayings only.
const PHRASE_BANK = [
  { phrase: "God willing and the creek don't rise", meaning: "barring disaster, I'll be there", register: 'southern' },
  { phrase: 'come hell or high water', meaning: 'no matter what stands in the way', register: 'southern' },
  { phrase: "the grass is always greener on the other side", meaning: 'what we don\'t have looks better', register: 'folksy' },
  { phrase: 'every cloud has a silver lining', meaning: 'there is good hidden in the bad', register: 'hopeful' },
  { phrase: 'when it rains it pours', meaning: 'troubles arrive all at once', register: 'folksy' },
  { phrase: "don't count your chickens before they hatch", meaning: "don't assume the win too early", register: 'cautionary' },
  { phrase: 'a bird in the hand is worth two in the bush', meaning: 'what you hold beats what you chase', register: 'cautionary' },
  { phrase: 'burning the candle at both ends', meaning: 'spending yourself faster than you can refill', register: 'folksy' },
  { phrase: 'the apple never falls far from the tree', meaning: 'we become our people', register: 'folksy' },
  { phrase: 'make hay while the sun shines', meaning: 'use the good time before it ends', register: 'folksy' },
  { phrase: 'still waters run deep', meaning: 'the quiet ones carry the most', register: 'folksy' },
  { phrase: 'blood is thicker than water', meaning: 'family pulls hardest', register: 'folksy' },
  { phrase: 'you reap what you sow', meaning: 'the harvest matches the seed', register: 'biblical' },
  { phrase: 'a house divided cannot stand', meaning: 'split from inside, it falls', register: 'biblical' },
  { phrase: 'the road to hell is paved with good intentions', meaning: 'meaning well is not enough', register: 'biblical' },
  { phrase: 'a wolf in sheep\'s clothing', meaning: 'danger dressed as safety', register: 'biblical' },
  { phrase: 'between a rock and a hard place', meaning: 'no good way out', register: 'folksy' },
  { phrase: 'out of the frying pan into the fire', meaning: 'escaping one bad thing into a worse one', register: 'folksy' },
  { phrase: 'the straw that broke the camel\'s back', meaning: 'the last small thing that ends it', register: 'folksy' },
  { phrase: 'let sleeping dogs lie', meaning: 'leave the buried thing buried', register: 'cautionary' },
  { phrase: 'barking up the wrong tree', meaning: 'chasing the wrong answer', register: 'folksy' },
  { phrase: 'fish or cut bait', meaning: 'commit or walk away', register: 'folksy' },
  { phrase: "you can't have your cake and eat it too", meaning: 'every choice costs the other', register: 'folksy' },
  { phrase: 'a watched pot never boils', meaning: 'wanting it makes the wait longer', register: 'folksy' },
  { phrase: 'curiosity killed the cat', meaning: 'wanting to know has a price', register: 'cautionary' },
  { phrase: 'pull yourself up by your bootstraps', meaning: 'save yourself with nothing but yourself', register: 'americana' },
  { phrase: 'throw caution to the wind', meaning: 'stop being careful and leap', register: 'folksy' },
  { phrase: 'like a moth to a flame', meaning: 'drawn to the thing that burns you', register: 'folksy' },
  { phrase: 'cross that bridge when you come to it', meaning: 'deal with it when it\'s real', register: 'folksy' },
  { phrase: 'speak of the devil', meaning: 'the one you named just appeared', register: 'folksy' },
  { phrase: 'a cold day in hell', meaning: 'never, or only when the impossible happens', register: 'folksy' },
  { phrase: 'the proof is in the pudding', meaning: 'you only know it by how it turns out', register: 'folksy' },
  { phrase: 'actions speak louder than words', meaning: 'what you do outweighs what you say', register: 'folksy' },
  { phrase: 'beggars can\'t be choosers', meaning: 'take what you\'re given when you have nothing', register: 'folksy' },
  { phrase: 'if the shoe fits, wear it', meaning: 'own the truth that describes you', register: 'folksy' },
  { phrase: 'don\'t bite the hand that feeds you', meaning: 'don\'t wound what keeps you alive', register: 'cautionary' },
  { phrase: 'the devil is in the details', meaning: 'the small things hide the danger', register: 'folksy' },
  { phrase: 'don\'t throw the baby out with the bathwater', meaning: 'don\'t lose the good clearing out the bad', register: 'folksy' },
  { phrase: 'hold your horses', meaning: 'slow down before you ruin it', register: 'southern' },
  { phrase: 'that dog won\'t hunt', meaning: 'that excuse won\'t work', register: 'southern' }
];

module.exports = { pickWeighted, SUBJECT_SEED, SINGLE_GENRE_WEIGHTS, _resolveFusionKey, rollGenreDial, rollSubjectDial, rollFlipDial, buildMetaphorBank, rollMetaphorDial, PHRASE_BANK };
