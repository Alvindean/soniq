// SONIQ Brain — PRISM song prompt (concept brief → buildSongPrompt). (A part of _brain.js, which exports everything.)
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { LUCKY_MOODS, LUCKY_VOCALS } = require('./_brain-agents-lucky');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { buildSongPrompt } = require('./_brain-song-prompt');
const { buildCraftNotes } = require('./_brain-craft-notes');

// Map a CONCEPT BRIEF → buildSongPrompt. Folds the four dials into existing
// params (topic / seedLine / dualPerspective / structure / blend) — no new
// buildSongPrompt param required. extra: { mood?, vocal?, lyricTier?, length?, plan?, isAdmin? }.
function _prismSongStage1(c) {
  const { brief, extra } = c;
  const g = (brief && brief.genre) || {};
  const fp = (brief && brief.flip && brief.flip.generatorParams) || {};
  // seedLine force-locks verbatim into every chorus (buildSongPrompt: seedLineNote).
  // Only a flipped PHRASE earns that — a saying is a real, intended hook/title. A
  // rolled metaphor must stay a TOUCHPOINT (it lives in conceptLine/topic only),
  // honoring the "touchpoint not throughline" rule the app enforces elsewhere.
  const seedLine = (brief && brief.phrase && brief.phrase.phrase) || '';
  // Resolve mood/vocal HERE so they can be surfaced in meta — buildSongPrompt does
  // not echo them back, so reading built.meta.mood would always be undefined.
  const mood  = extra.mood  ? sanitizeInput(extra.mood, 100)  : pickRandom(LUCKY_MOODS);
  const vocal = extra.vocal ? sanitizeInput(extra.vocal, 100) : pickRandom(LUCKY_VOCALS);
  // topic = the MODEL-facing directive (punch-list #2). The UI keeps showing the
  // HUMAN conceptLine; the model still receives the full flip/dial instruction.
  const modelTopic = (brief && brief.promptDirective)
    || (brief && brief.conceptLine)
    || (brief && brief.subject && brief.subject.surface) || '';
  // Single-sourced display label (punch-list #4) — echoed into meta below so the
  // chip and the prompt agree on ONE genre string.
  const displayGenreLabel = (brief && brief.displayGenreLabel)
    || (g.mode === 'fusion' ? g.fusionName : (GENRE_LABELS[g.primary] || g.primary)) || '';
  return { g, fp, seedLine, mood, vocal, modelTopic, displayGenreLabel };
}

function _prismSongStage2(c) {
  const { extra, g, fp, seedLine, mood, vocal, modelTopic } = c;
  const built = buildSongPrompt({
    genre: g.primary || 'pop',
    blend: (g.mode === 'fusion' && g.blend) ? g.blend : {},
    topic: modelTopic,
    seedLine, mood, vocal,
    dualPerspective: fp.dualPerspective === true,
    structure: fp.structure || 'standard',
    lyricTier: extra.lyricTier || 'street',
    length: extra.length || 'medium',
    plan: extra.plan, isAdmin: extra.isAdmin,
    platinum: extra.platinum === true
  });
  return { built };
}

function _prismSongStage3(c) {
  const { brief, g, mood, vocal, displayGenreLabel, built, extra } = c;
  // Surface the brief + the lucky-style meta keys the client reveal UI expects.
  built.meta = Object.assign({}, built.meta, {
    prism: {
      subject: brief.subject, metaphor: brief.metaphor, phrase: brief.phrase,
      flip: brief.flip, genre: brief.genre,
      // HUMAN line for the UI + the MODEL directive that was actually sent (#2).
      conceptLine: brief.conceptLine, promptDirective: brief.promptDirective,
      // Single-sourced display label — chip reads this (#4).
      displayGenreLabel,
      coherenceScore: brief.coherenceScore, coherenceFloorMet: brief.coherenceFloorMet, pinned: brief.pinned
    },
    g1: g.primary, g2: g.secondary,
    // topic echoes the HUMAN line for legacy reveal fallbacks; the model already
    // received promptDirective via buildSongPrompt above.
    topic: brief.conceptLine,
    mood, vocal,
    // fusionName carries the SAME single label so any caller reading meta.fusionName
    // agrees with the chip (#4).
    fusionName: displayGenreLabel, substyle: (built.meta && built.meta.substyle) || ''
  });
  if (built && typeof built.system === 'string') built.system += buildCraftNotes([g.primary, g.secondary], extra.platinum === true);
  return {};
}

function buildPrismSongPrompt(brief, extra) {
  extra = extra || {};
  const c = { brief, extra };
  Object.assign(c, _prismSongStage1(c));
  Object.assign(c, _prismSongStage2(c));
  _prismSongStage3(c);
  const { built } = c;
  return built;
}

module.exports = { buildPrismSongPrompt };
