// Whitelisting of the song-builder params for the generate / lucky / prism
// actions. Params objects are cleaned IN PLACE: later steps (Suno settings,
// response meta) read the same object the prompt builder saw.
const {
  sanitizeAvoidArray, sanitizeSurprise, sanitizeVocalDescriptors,
  sanitizeLoopAnchor, isLoopAnchorEntitled, sanitizeFeaturedGuest
} = require('./_stream-sanitize');
const { getSunoLearning, getLyricFingerprint } = require('./_stream-memory');
const { FREE_GENRES, PAID_PLANS, TOP_PLANS, STUDIO_PLANS } = require('./_stream-plans');

const VALID_TIERS = new Set(['radio', 'street', 'conscious', 'archival']);
const VALID_AGGRESSION = new Set(['mellow', 'mid', 'heat', 'rage']);
const VALID_REGIONS = new Set(['ireland', 'uk', 'australia', 'japan', 'india_punjab', 'france', 'mexico', 'jamaica']);
const VALID_VELOCITY = new Set(['auto', 'slow_burn', 'standard_arc', 'cycling', 'whiplash', 'plateau_drift']);
// Punchline-timing tools + strategic-mind craft tools.
const VALID_PUNCHLINE_TOOLS = new Set([
  'setup_pause_punchline', 'hashtag_flow', 'brag_vulnerability_pivot',
  'observation_deduction', 'five_moves_ahead', 'patience_as_weapon', 'art_of_war_inversion', 'long_con_callback'
]);
// Album-leaning (Wave 4d) + viral-leaning (Wave 4e) producer templates.
const VALID_PRODUCER_TEMPLATES = new Set([
  'Swizz Beatz', 'Hit-Boy', 'Metro Boomin', 'Pharrell Williams (Neptunes era)', 'J Dilla', 'The Alchemist',
  'Tay Keith', 'Jack Antonoff', 'Murda Beatz'
]);
const VALID_PHRASE_STRATEGIES = new Set(['LITERAL', 'SUBVERT', 'PERSONAL', 'ANSWER', 'ORIGIN']);

// A set value that is not on the list falls back; an empty value stays.
function fixEnum(p, key, allowed, fallback) {
  if (p[key] && !allowed.has(p[key])) p[key] = fallback;
}
function strictBools(p, keys) {
  for (const k of keys) p[k] = p[k] === true;
}
const knownTools = (list) => (Array.isArray(list) ? list.filter(t => VALID_PUNCHLINE_TOOLS.has(t)).slice(0, 3) : []);
const knownProducer = (v) => (typeof v === 'string' && VALID_PRODUCER_TEMPLATES.has(v) ? v : '');
// Genre-craft keys vary per genre (the brain filters them); here: strings, max 3.
const genreCraftKeys = (list) => (Array.isArray(list)
  ? list.filter(t => typeof t === 'string' && /^[a-z0-9_]{1,40}$/.test(t)).slice(0, 3) : []);
function capText(p, key, n) {
  if (typeof p[key] === 'string') p[key] = p[key].trim().slice(0, n);
}

function stampPlan(p, ctx) {
  p.plan = ctx.plan;
  p.isAdmin = ctx.isAdmin;
}
function gatePlatinum(p, ctx) {
  if (p.platinum && !ctx.isAdmin && !TOP_PLANS.has(ctx.plan)) p.platinum = false;
}

// Vocal descriptors, Loop Anchor (Pro+ only), surprise engine, featured guest.
function cleanVoiceLevers(p, ctx) {
  p.vocalDescriptors = sanitizeVocalDescriptors(p.vocalDescriptors);
  p.loopAnchor = sanitizeLoopAnchor(p.loopAnchor);
  if (p.loopAnchor && !isLoopAnchorEntitled(ctx.plan, ctx.isAdmin)) p.loopAnchor = undefined;
  p.surprise = sanitizeSurprise(p.surprise);
  p.featuredGuest = sanitizeFeaturedGuest(p.featuredGuest);
}

// Learned Suno settings (Studio tier only) + the cross-song uniqueness layer.
async function addUserMemory(p, ctx) {
  if (ctx.isAdmin || STUDIO_PLANS.has(ctx.plan)) {
    p.sunoLearning = await getSunoLearning(ctx.user.id, p.genre, p.mood);
  }
  p.avoidHookPatterns = sanitizeAvoidArray(p.avoidHookPatterns, 3);
  p.avoidPatterns      = sanitizeAvoidArray(p.avoidPatterns, 3);
  // Skipped for admin sessions: there is no real history to avoid.
  if (ctx.user.id && ctx.user.id !== 'admin') {
    p.avoidPhrases = await getLyricFingerprint(ctx.user.id, 30);
  }
}

// Returns a 403 body when the free plan asks for a paid genre, else null.
function genreGate(p, ctx) {
  if (!p.genre || FREE_GENRES.has(p.genre) || PAID_PLANS.has(ctx.plan) || ctx.isAdmin) return null;
  return { error: 'plan_required', message: `${p.genre} genre unlocks with Starter — upgrade to access all 14 genres.` };
}

async function prepareSongParams(p, ctx) {
  gatePlatinum(p, ctx);
  stampPlan(p, ctx);
  fixEnum(p, 'lyricTier', VALID_TIERS, 'street');
  fixEnum(p, 'aggression', VALID_AGGRESSION, '');
  p.punchlineCraft = knownTools(p.punchlineCraft);
  p.genreCraft = genreCraftKeys(p.genreCraft);
  // Off-the-top only matters when freestyle is on; viral mode is genre-gated by the brain.
  strictBools(p, ['edgeMode', 'offTheTopMode', 'freestyleMode', 'viralMode', 'sampleHookMode']);
  p.producerTemplate = knownProducer(p.producerTemplate);
  fixEnum(p, 'region', VALID_REGIONS, '');
  cleanVoiceLevers(p, ctx);
  fixEnum(p, 'emotionalVelocity', VALID_VELOCITY, 'auto');
  // Coach-driven rewrite payload — capped to keep the prompt bounded.
  capText(p, 'coachInstruction', 4000);
  capText(p, 'originalLyrics', 6000);
  await addUserMemory(p, ctx);
}

// When a lever is unset, buildLuckyPrompt rolls its own (substyle, tools,
// viral ~25%, sample hook ~50% when viral).
async function prepareLuckyParams(lp, ctx) {
  gatePlatinum(lp, ctx);
  stampPlan(lp, ctx);
  fixEnum(lp, 'lyricTier', VALID_TIERS, 'street');
  lp.edgeMode = lp.edgeMode === true;
  fixEnum(lp, 'emotionalVelocity', VALID_VELOCITY, 'auto');
  fixEnum(lp, 'region', VALID_REGIONS, '');
  cleanVoiceLevers(lp, ctx);
  lp.punchlineCraft = knownTools(lp.punchlineCraft);
  lp.substyle = typeof lp.substyle === 'string' ? lp.substyle.trim().slice(0, 60) : '';
  strictBools(lp, ['viralMode', 'sampleHookMode']);
  lp.producerTemplate = knownProducer(lp.producerTemplate);
  await addUserMemory(lp, ctx);
}

// PRISM concept brief inputs (docs/PRISM-ENGINE-SPEC.md). Top tier only, so
// no genre constraint is needed.
function prismConceptInput(pp) {
  const phraseMode = pp.phraseMode === true ? true : (pp.phraseMode === 'auto' ? 'auto' : undefined);
  return {
    g1: pp.g1, g2: pp.g2, subject: pp.subject,
    subjectPool: Array.isArray(pp.subjectPool) ? pp.subjectPool : undefined,
    metaphor: typeof pp.metaphor === 'string' ? pp.metaphor : undefined,
    phrase: typeof pp.phrase === 'string' ? pp.phrase : undefined,
    phraseStrategy: VALID_PHRASE_STRATEGIES.has(pp.phraseStrategy) ? pp.phraseStrategy : undefined,
    phraseMode,
    spice: pp.spice === true, candidates: pp.candidates
  };
}

function preparePrismParams(pp, ctx) {
  gatePlatinum(pp, ctx);
  fixEnum(pp, 'lyricTier', VALID_TIERS, 'street');
}

module.exports = { stampPlan, genreGate, prepareSongParams, prepareLuckyParams, preparePrismParams, prismConceptInput };
