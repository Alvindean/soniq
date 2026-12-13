// SONIQ Brain — PRISM concept scoring (0-100) and its hash jitter. (A part of _brain.js, which exports everything.)
const { _normalizeGenreKey } = require('./_brain-adlib-bible');
const { LYRIC_CRAFT_UNIVERSAL } = require('./_brain-lyric-craft');
const { SINGLE_GENRE_WEIGHTS } = require('./_brain-prism-dials');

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
  // Genre↔Metaphor fit (0-30). Home image is strongest but still varies by which
  // family/genre it is; a borrow is mid-band friction; a metaphor that claims no
  // home and isn't a borrow fights the genre and earns little.
function _prismMetaphorFit(q, prim) {
  let s = 0;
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
  return s;
}


  // Subject↔Perspective fit. WHO/VOICE on an agent-less abstraction is the failure
  // mode → hard penalty so the floor binds. Otherwise graded by how well the axis
  // suits the subject's agency (agents take any lens cleanly; abstractions read
  // best through EYES/WHEN), with concept jitter inside the band.
function _prismPerspectiveFit(q) {
  let s = 0;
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
  return s;
}


  // Genre↔Perspective legality (0-20). perspectiveRotation lives under LYRIC_CRAFT_UNIVERSAL.
function _prismPerspectiveLegality(q, prim) {
  const legal = (LYRIC_CRAFT_UNIVERSAL.perspectiveRotation && LYRIC_CRAFT_UNIVERSAL.perspectiveRotation.genres) || [];
  const jl = _prismHash01(prim + '|' + q.flip.axis + '|legal');
  return legal.includes(prim) ? (14 + Math.round(jl * 6)) : (2 + Math.round(jl * 8)); // 14-20 vs 2-10
}


  // Fusion quality (0-15). Fusions read their real compat; singles are graded by
  // genre weight so a marquee single beats a fringe one instead of all flat 12.
function _prismFusionQuality(q, prim) {
  let s = 0;
  if (q.genre.mode === 'fusion' && q.genre.quality && isFinite(q.genre.quality.overall)) {
    s += (q.genre.quality.overall / 100) * 15;
  } else {
    const w = Number(SINGLE_GENRE_WEIGHTS[prim]) || Number(SINGLE_GENRE_WEIGHTS[_normalizeGenreKey(prim)]) || 0;
    const ws = Object.values(SINGLE_GENRE_WEIGHTS).filter(x => isFinite(x));
    const maxW = ws.length ? Math.max(...ws) : 1;
    s += 6 + (maxW > 0 ? (w / maxW) : 0.5) * 9;   // 6-15 by genre strength
  }
  return s;
}


  // Metaphor over-extension risk (0-10): a cross-genre borrow is likelier to over-extend.
function _prismOverextension(m) {
  const jo = _prismHash01((m && m.token || '') + '|over');
  return (m && m.borrow) ? (3 + Math.round(jo * 4)) : (7 + Math.round(jo * 3));
}


function _prismScoreTotal(c) {
  const { q } = c;
  let s = 0;
  const prim = q.genre.primary;
  s += _prismMetaphorFit(q, prim);
  s += _prismPerspectiveFit(q);
  s += _prismPerspectiveLegality(q, prim);
  s += _prismFusionQuality(q, prim);
  s += _prismOverextension(q.metaphor);
  return { s };
}



function _scorePrism(q) {
  const c = { q };
  Object.assign(c, _prismScoreTotal(c));
  const { s } = c;
  return Math.max(0, Math.min(100, Math.round(s)));
}

module.exports = { _prismHash01, _prismMetaphorFit, _prismPerspectiveFit, _prismPerspectiveLegality, _prismFusionQuality, _prismOverextension, _prismScoreTotal, _scorePrism };
