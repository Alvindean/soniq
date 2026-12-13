// Request-param sanitizers for /api/stream. Defense-in-depth: the brain
// modules are the canonical gates; these make sure the brain only ever sees
// safe strings and known shapes, because direct API callers exist.
const { validatePhrase: _laValidatePhrase } = require('./_loop_anchor');

const isPlainObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

// Pattern-avoidance arrays (verse-1 openers, hook openers): N entries of
// <=160 chars each, control characters removed.
function sanitizeAvoidArray(arr, maxN = 3) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter(s => typeof s === 'string')
    .map(s => s.replace(/[\x00-\x1f]/g, '').trim().slice(0, 160))
    .filter(s => s.length >= 4)
    .slice(0, maxN);
}

// Lever #8 — surprise-engine config. Ids must be snake_case, max 8 each;
// an invalid intensity is dropped (the engine defaults to 'medium').
const _SURPRISE_VALID_INTENSITY = new Set(['low', 'medium', 'high', 'wild']);
const _SURPRISE_ID_RE = /^[a-z][a-z0-9_]{0,30}$/;
const surpriseIds = (list) => list.filter(id => typeof id === 'string' && _SURPRISE_ID_RE.test(id)).slice(0, 8);
function sanitizeSurprise(s) {
  if (!isPlainObject(s)) return undefined;
  const out = {};
  if (typeof s.intensity === 'string' && _SURPRISE_VALID_INTENSITY.has(s.intensity)) out.intensity = s.intensity;
  if (s.autoMode === false) out.autoMode = false; // auto is the default
  if (Array.isArray(s.userPicks)) out.userPicks = surpriseIds(s.userPicks);
  if (Array.isArray(s.userExcludes)) out.userExcludes = surpriseIds(s.userExcludes);
  return Object.keys(out).length ? out : undefined;
}

// Lever #7 — vocal-descriptor stack. Includes 'pitch' and 'spatial': both are
// in the UI picker and consumed by selectVocalDescriptors().
const _VOCAL_DESC_FAMILIES = ['pitch', 'texture', 'character', 'performance', 'accent', 'era', 'postural', 'processing', 'spatial'];
const _VOCAL_DESC_SAFE = /^[A-Za-z0-9 _\-()'/]{1,40}$/;
function sanitizeVocalDescriptors(v) {
  if (!isPlainObject(v)) return undefined;
  const out = {};
  for (const fam of _VOCAL_DESC_FAMILIES) {
    const val = v[fam];
    if (typeof val === 'string' && _VOCAL_DESC_SAFE.test(val)) out[fam] = val.trim();
  }
  if (v.autoMode === true) out.autoMode = true;
  if (Array.isArray(v.negativeAdd)) {
    out.negativeAdd = v.negativeAdd
      .filter(s => typeof s === 'string' && _VOCAL_DESC_SAFE.test(s))
      .map(s => s.trim().toLowerCase())
      .slice(0, 10);
  }
  return Object.keys(out).length ? out : undefined;
}

// Loop Anchor phrase: printable ASCII, 2–80 chars, no prompt-injection
// tokens (>>>, <<<, fences, role names, "ignore previous instructions"),
// and it must pass the same syllable/quality check the UI advertises.
const _LOOP_ANCHOR_SAFE = /^[\x20-\x7E]{2,80}$/;
const _LOOP_ANCHOR_INJECT_RE = /(>>>|<<<|\bsystem\s*:|\bassistant\s*:|\buser\s*:|\bignore\s+previous\s+instructions\b|\boverride\s*:|```)/i;
// Pro + Studio + early founders + legacy founding. founding_t2 is excluded on
// purpose: Loop Anchor is the upgrade hook from t2 → Pro.
const LOOP_ANCHOR_PLANS = new Set(['pro', 'pro_annual', 'studio', 'studio_annual', 'founding', 'founding_t1', 'founding_t1_annual']);
function sanitizeLoopAnchor(v) {
  if (!isPlainObject(v) || typeof v.phrase !== 'string') return undefined;
  const phrase = v.phrase.trim().slice(0, 80);
  if (!phrase || !_LOOP_ANCHOR_SAFE.test(phrase)) return undefined;
  if (_LOOP_ANCHOR_INJECT_RE.test(phrase)) return undefined;
  const result = _laValidatePhrase(phrase);
  if (!result || !result.ok) return undefined;
  return { phrase: result.normalized || phrase };
}
function isLoopAnchorEntitled(plan, isAdmin) {
  return !!isAdmin || LOOP_ANCHOR_PLANS.has(plan);
}

// Featured Guest — a contrasting vocalist takes one section. Discrete fields
// are whitelisted; free-text style is ASCII-cleaned and capped.
const oneOf = (value, allowed) => (allowed.includes(value) ? value : allowed[0]);
function sanitizeFeaturedGuest(v) {
  if (!isPlainObject(v) || v.on !== true) return undefined;
  const style = (typeof v.style === 'string') ? v.style.replace(/[^\x20-\x7E]/g, '').trim().slice(0, 60) : '';
  return {
    on: true,
    section: oneOf(v.section, ['Hook', 'Bridge', 'Verse 2']),
    delivery: oneOf(v.delivery, ['Sung', 'Rapped']),
    style,
    voice: oneOf(v.voice, ['Auto', 'Male', 'Female']),
  };
}

module.exports = {
  sanitizeAvoidArray, sanitizeSurprise, sanitizeVocalDescriptors,
  sanitizeLoopAnchor, isLoopAnchorEntitled, sanitizeFeaturedGuest
};
