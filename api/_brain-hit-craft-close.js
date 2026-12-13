// SONIQ Brain — Hit Craft close wrapper for the song prompt builders. (A part of _brain.js, which exports everything.)
const { buildFeaturedGuestNote } = require('./_brain-rap-lab-notes');
const { buildCastNote } = require('./_brain-contract-cast');
const { HIT_CRAFT_SYSTEM_MOVES } = require('./_brain-homophones');
const { FREESTYLE_CRAFT_OVERRIDE, _craftNotesFor } = require('./_brain-craft-notes');
const { buildHitCraftFinalCheck } = require('./_brain-hit-craft-final');

function _withHitCraftClose(fn, genreOf, opts) {
  return function (...args) {
    const r = fn.apply(this, args);
    if (r && typeof r === 'object' && typeof r.prompt === 'string') {
      let g = '';
      try { g = genreOf ? genreOf(args, r) : ''; } catch (_) {}
      const p = (args[0] && typeof args[0] === 'object' && !args[0].genre?.primary ? args[0] : args[1]) || {};
      const castNote = p.cast ? buildCastNote(p.cast, g) : '';
      if (castNote) {
        r.prompt += castNote;
        if (typeof r.system === 'string') r.system += '\n\nVOCAL CAST: this song has multiple performers. Every section header names its performer; switches happen only at section boundaries; the style prompt names every voice.';
      } else if (opts && opts.guest && p.featuredGuest && p.featuredGuest.on && !/FEATURED GUEST/.test(r.prompt)) {
        r.prompt += buildFeaturedGuestNote(p.featuredGuest);
      }
      // Freestyle has no hook/chorus/bridge, so the chorus-centred hit-craft
      // moves and checklist would contradict it; send an override instead.
      const freestyle = p.freestyleMode === true;
      if (!freestyle) r.prompt += buildHitCraftFinalCheck(g);
      if (typeof r.system === 'string') r.system += (freestyle ? '' : HIT_CRAFT_SYSTEM_MOVES) + _craftNotesFor({
        primary: g,
        secondary: (p.blend && p.blend.genre2) || (r.meta && r.meta.g2) || '',
        ratio: p.blend && p.blend.ratio,
        graftGenre: p.graftGenre, graftSection: p.graftSection,
        platinum: !!p.platinum
      }) + (freestyle ? FREESTYLE_CRAFT_OVERRIDE : '');
    }
    return r;
  };
}

module.exports = { _withHitCraftClose };
