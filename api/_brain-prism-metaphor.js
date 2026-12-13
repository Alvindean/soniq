// SONIQ Brain — PRISM metaphor dial: the metaphor bank, user metaphors and fusion borrows. (A part of _brain.js, which exports everything.)
const { CROSS_STYLE_METAPHOR_BORROWS, GENRE_METAPHOR_PALETTE } = require('./_brain-metaphor-palette');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');
const { GENRE_LABELS } = require('./_brain-fusion-labels');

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
function _metaphorDialRoll(c) {
  const { bank, gk } = c;
  const home = bank.byGenre[gk] && bank.byGenre[gk].length ? bank.byGenre[gk] : null;
  const borrow = Math.random() < 0.25 || !home;
  const pool = borrow ? bank.flat : home;
  const tok = pickRandom(pool) || bank.flat[0];
  return { borrow, tok };
}


// A user-typed metaphor, placed in the metaphor bank when it can be.
function _userMetaphor(opts) {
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
    return ({ token: t, family: hit.family, sentiment: hit.sentiment, genres: [hit.genre],
      directive: 'TOUCHPOINT not THROUGHLINE', borrow: (hit.genre !== gk) ? hit.genre : null, source: 'user' });
  }
  return ({ token: t, family: 'user', sentiment: '', genres: [],
    directive: 'TOUCHPOINT not THROUGHLINE', borrow: null, source: 'user' });
}


// The fusion borrow: a bridge image or the partner genre's own palette; null = none.
function _fusionBorrowMetaphor(bank, gk, sk) {
  const bridge = CROSS_STYLE_METAPHOR_BORROWS[gk + '<-' + sk] || CROSS_STYLE_METAPHOR_BORROWS[sk + '<-' + gk];
  const partner = bank.byGenre[sk] && bank.byGenre[sk].length ? bank.byGenre[sk] : null;
  if (bridge && bridge.images && bridge.images.length && (!partner || Math.random() < 0.6)) {
    return ({ token: pickRandom(bridge.images), family: 'cross-style borrow', sentiment: 'the energy of ' + (GENRE_LABELS[sk] || sk),
      genres: [sk], directive: 'TOUCHPOINT not THROUGHLINE — name the borrow', borrow: sk, fusionBorrow: true,
      nod: pickRandom(bridge.nod_patterns || []) || '' });
  }
  if (partner) {
    const t = pickRandom(partner);
    return ({ token: t.token, family: t.family, sentiment: t.sentiment, genres: [sk],
      directive: 'TOUCHPOINT not THROUGHLINE', borrow: sk, fusionBorrow: true, nod: '' });
  }
  return null;
}


function _metaphorDialGate({ opts }) {
  opts = opts || {};
  if (opts.metaphor) return { done: true, value: _userMetaphor(opts) };
  const bank = buildMetaphorBank();
  const gk = _normalizeGenreKey(opts.genreKey || '');
  // FUSION BORROW: when the genre dial rolled a fusion, ~40% of rolls take the
  // image from the PARTNER genre — first the curated bridge images
  // (CROSS_STYLE_METAPHOR_BORROWS, e.g. country<-hiphop "the come-up"), else the
  // partner's own palette — so a Country × Hip-Hop song can carry a hip-hop image.
  const sk = opts.secondaryKey ? _normalizeGenreKey(opts.secondaryKey) : '';
  if (sk && sk !== gk && Math.random() < 0.4) {
    const borrowed = _fusionBorrowMetaphor(bank, gk, sk);
    if (borrowed) return { done: true, value: borrowed };
  }
  return { done: false, bank, gk, opts };
}



function rollMetaphorDial(opts) {
  const _gate = _metaphorDialGate({ opts });
  if (_gate.done) return _gate.value;
  const { bank, gk } = _gate;
  ({ opts } = _gate);
  const c = { opts, bank, gk };
  Object.assign(c, _metaphorDialRoll(c));
  const { borrow, tok } = c;
  return {
    token: tok.token, family: tok.family, sentiment: tok.sentiment,
    genres: [tok.genre],
    directive: 'TOUCHPOINT not THROUGHLINE',
    borrow: (borrow && tok.genre !== gk) ? tok.genre : null
  };
}

module.exports = { _PRISM_METAPHOR_BANK, buildMetaphorBank, _metaphorDialRoll, _userMetaphor, _fusionBorrowMetaphor, _metaphorDialGate, rollMetaphorDial };
