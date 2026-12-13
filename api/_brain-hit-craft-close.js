// SONIQ Brain — Hit Craft close wrapper for the song prompt builders. (A part of _brain.js, which exports everything.)
const { buildFeaturedGuestNote } = require('./_brain-rap-lab-notes');
const { buildCastNote } = require('./_brain-contract-cast');
const { HIT_CRAFT_SYSTEM_MOVES } = require('./_brain-homophones');
const { FREESTYLE_CRAFT_OVERRIDE, _craftNotesFor } = require('./_brain-craft-notes');
const { buildHitCraftFinalCheck } = require('./_brain-hit-craft-final');

// The song's primary genre for the close; a genreOf that throws on odd args means "no genre".
function _closeGenre(genreOf, args, r) {
  if (!genreOf) return '';
  try { return genreOf(args, r); } catch (_) { return ''; /* deliberate: unknown genre → generic close */ }
}

// The params object: arg 0, unless arg 0 is a PRISM concept (then arg 1).
function _closeParams(args) {
  return (args[0] && typeof args[0] === 'object' && !args[0].genre?.primary ? args[0] : args[1]) || {};
}

// A vocal cast note, or else (when asked for) a featured-guest note.
function _addCastOrGuest(r, p, g, opts) {
  const castNote = p.cast ? buildCastNote(p.cast, g) : '';
  if (castNote) {
    r.prompt += castNote;
    if (typeof r.system === 'string') r.system += '\n\nVOCAL CAST: this song has multiple performers. Every section header names its performer; switches happen only at section boundaries; the style prompt names every voice.';
  } else if (opts && opts.guest && p.featuredGuest && p.featuredGuest.on && !/FEATURED GUEST/.test(r.prompt)) {
    r.prompt += buildFeaturedGuestNote(p.featuredGuest);
  }
}

// Freestyle has no hook/chorus/bridge, so the chorus-centred hit-craft
// moves and checklist would contradict it; send an override instead.
function _addHitCraft(r, p, g) {
  const freestyle = p.freestyleMode === true;
  if (!freestyle) r.prompt += buildHitCraftFinalCheck(g);
  if (typeof r.system !== 'string') return;
  r.system += (freestyle ? '' : HIT_CRAFT_SYSTEM_MOVES) + _craftNotesFor({
    primary: g,
    secondary: (p.blend && p.blend.genre2) || (r.meta && r.meta.g2) || '',
    ratio: p.blend && p.blend.ratio,
    graftGenre: p.graftGenre, graftSection: p.graftSection,
    platinum: !!p.platinum
  }) + (freestyle ? FREESTYLE_CRAFT_OVERRIDE : '');
}

function _withHitCraftClose(fn, genreOf, opts) {
  return function (...args) {
    const r = fn.apply(this, args);
    if (!r || typeof r !== 'object' || typeof r.prompt !== 'string') return r;
    const g = _closeGenre(genreOf, args, r);
    const p = _closeParams(args);
    _addCastOrGuest(r, p, g, opts);
    _addHitCraft(r, p, g);
    return r;
  };
}


module.exports = { _withHitCraftClose };
