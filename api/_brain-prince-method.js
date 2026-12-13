// SONIQ Brain — Metaphor balance and the Prince Method (melodic unity). (A part of _brain.js, which exports everything.)
const { MELODIC_UNITY_GENRES } = require('./_brain-genre-gates');

// ════════════════════════════════════════════════════════════════════════════
// METAPHOR BALANCE — single-image discipline
// ────────────────────────────────────────────────────────────────────────────
// A metaphor is a TOUCHPOINT, not a THROUGHLINE. When a hook, title, or seed
// line uses an image ("take a picture", "we're on fire", "drowning"), the
// natural failure mode for an LLM is to mine the entire vocabulary of that
// image's domain across the rest of the verse — snapshot, shutter, lens,
// polaroid, exposure, develop, frame, focus, zoom — until the song reads as
// an extended-metaphor exercise rather than a song. Real songwriters touch
// the metaphor lightly, then expand the EMOTIONAL meaning using DIFFERENT
// images that carry the same feeling. Highlight the idea — don't drown in it.
// ════════════════════════════════════════════════════════════════════════════


function _metaBalanceIntroText() {
  return `

🎯 METAPHOR BALANCE — ABSOLUTE RULE (ENFORCE PER VERSE):

When a hook, title, or any seed line uses a metaphor, that metaphor is a TOUCHPOINT, not a THROUGHLINE. Use the image ONCE — at most twice — as a sentiment anchor. Then carry the FEELING forward using DIFFERENT images. Do NOT mine vocabulary from the same domain across the rest of the verse.

THE FAILURE MODE TO AVOID:
The hook says "take a picture." The verse then becomes: snapshot, shutter, lens, polaroid, frame, exposure, develop, flash, zoom, focus, capture, click, lens cap, film roll. That is OVER-EXTENSION. It reads as gimmicky, try-hard, and breaks the listener's emotional connection because every line becomes a vocabulary exercise instead of a feeling.

THE RULE — three steps:
1. IDENTIFY the SENTIMENT the metaphor carries — what FEELING is the listener supposed to walk away with?
2. Touch the metaphor ONCE (or at most a callback in the next chorus) as the anchor line.
3. Expand the SENTIMENT using DIFFERENT images that share the FEELING — not vocabulary that shares the DOMAIN.

SENTIMENT MAP (examples — apply the same logic to any metaphor):
• "Take a picture"  →  sentiment: LOOK / WITNESS / WE'RE HERE / UNDENIABLE MOMENT
                       expand with: eyes on us, can't look away, blocks watching, living loud, leaving a mark, real-time legend, feel it in the air, the room knows
                       NOT with: snapshot, lens, shutter, polaroid, frame, exposure, develop, flash, zoom, focus
• "We're on fire"   →  sentiment: UNTOUCHABLE / PEAK / EVERYONE'S WATCHING / CAN'T BE STOPPED
                       expand with: cant slow us down, whole city tuned in, everything's clicking, no ceiling, in the zone, untouchable run, peak hours, every shot drops
                       NOT with: flames, burn, scorched, ash, smoke, ember, blaze, ignite, kindling, inferno
• "Drowning"        →  sentiment: OVERWHELMED / SINKING UNDER / CAN'T CATCH BREATH / BURIED
                       expand with: can't catch up, weight on my chest, room spinning, head under, lights blurring, no air, falling behind myself, slipping
                       NOT with: ocean, waves, tide, current, surface, anchor, undertow, fathoms, swim, lifeline, shore

WRONG (extended-metaphor mining — do not do this):
  "Take a picture, snapshot, lens cap off
   Polaroid moment, shutter clickin' soft
   Flash on the frame, exposure on max
   Develop the photo, hang it on my wax"

RIGHT (touchpoint + sentiment expansion):
  "Take a picture, we really here
   Whole block watchin', the room go quiet
`;
}

function _metaBalanceRulesText() {
  return `   Live loud enough that they feel it from blocks away
   Leave a mark on the night they gon' play it back"

THE TEST — for every verse:
After writing the verse, scan it for the metaphor's domain words. If MORE THAN TWO words from the same image-domain appear in the verse, you over-extended. Rewrite the extras using sentiment-equivalent images from a different domain.

WHY THIS MATTERS:
Listeners feel the SENTIMENT, not the vocabulary. A verse that uses one camera image and then expands into "the room knows / can't look away / leaving a mark" carries the meaning of "take a picture" more powerfully than four bars of camera vocabulary. Highlight the idea. Don't drown in it.

CALLBACKS ARE EXEMPT:
A single callback to the original metaphor in a later chorus or bridge is fine — that's a structural rhyme. The rule is about the BODY of verses, not deliberate hook-callbacks.`;
}

function buildMetaphorBalanceNote() {
  return (_metaBalanceIntroText() + _metaBalanceRulesText());
}

// ════════════════════════════════════════════════════════════════════════════
// PRINCE METHOD — MELODIC UNITY (Wave 5p)
// "Same melody" earworm lock (Prince / Max Martin / Katy Perry): the verse tune
// and chorus tune are ALMOST THE SAME, contrast lives in pre-chorus + dynamics.
// This engine emits LYRICS not notes, so unity is encoded as STRUCTURE:
// syllable + stress parity, same contour, pre-chorus as the sanctioned break.
//
// AUTO-by-genre with a 3-state override (mode = 'auto' | 'on' | 'off'), modelled
// on the loopAnchor zero-op-when-off contract. LITERAL/TRANSPOSED for chorus-
// driven genres (MELODIC_UNITY_GENRES); RELAXED variants (CADENCE / RIFF-TOPLINE
// / MOTIF) for everything else so non-pop idioms get the correct non-pitch rule
// rather than a no-op. Returns '' (no-op) only when hard-gated.
// ════════════════════════════════════════════════════════════════════════════

// Genres whose relaxed rule is RIFF/TOPLINE (the instrumental hook is the constant).
const PRINCE_RIFF_GENRES = new Set(['edm', 'amapiano', 'dancehall', 'afrobeats', 'reggaeton']);
// Genres whose relaxed rule is MOTIF (state-then-vary; strict parity hurts the idiom).
const PRINCE_MOTIF_GENRES = new Set(['jazz', 'neosoul', 'blues', 'metal', 'punk', 'folk', 'ss', 'bossa']);

// Parse a "lo–hi" (or "lo-hi") syllable range into [lo, hi] integers; null if unparseable.
function _princeParseRange(str) {
  if (!str) return null;
  const m = String(str).match(/(\d+)\s*[–-]\s*(\d+)/);
  if (m) return [parseInt(m[1], 10), parseInt(m[2], 10)];
  const single = String(str).match(/(\d+)/);
  if (single) { const n = parseInt(single[1], 10); return [n, n]; }
  return null;
}

function _princeClauses(c) {
  const { octaveOrKeyMove, hasPreChorus, hasBridge } = c;

  // ── LITERAL / TRANSPOSED directive (chorus-driven genres) ────────────────
  const octaveCarveout = octaveOrKeyMove
    ? `\nOCTAVE / KEY CARVE-OUT: this hook uses an Octave Jump / Final-Chorus Key Change — keep the RHYTHM and CONTOUR identical and TRANSPOSE the phrase up; do NOT rewrite the phrase. The leap IS the lift, not a new tune.`
    : '';

  let departureClause;
  if (hasPreChorus) {
    departureClause = `\nDEPARTURE (pre-chorus): put ALL the contrast in the PRE-CHORUS — change the meter, add ≥ +2 syllables, end on an unresolved cadence, then SNAP back to the twinned verse/chorus tune. The pre-chorus is the only sanctioned parity-break.`;
  } else if (hasBridge) {
    departureClause = `\nDEPARTURE (bridge): with no pre-chorus, put the melodic departure in the BRIDGE — a contrasting tune and meter that resolves back into the returning chorus. Verses and choruses stay twinned.`;
  } else {
    departureClause = `\nDEPARTURE (2-bar lift): with no pre-chorus and no bridge, use a 2-bar lift or the last verse line as the micro-departure (small meter/stress break) before the chorus returns. Keep it tiny — the twinned tune is the rule.`;
  }
  return { octaveCarveout, departureClause };
}

function _princeNoteText(c) {
  const { target, noOverlapNote, octaveCarveout, departureClause } = c;
  return `\n\n🎼 PRINCE METHOD — MELODIC UNITY (earworm lock):
The VERSE melody and the CHORUS melody must be ALMOST THE SAME TUNE. This is the
Prince / Max Martin / Katy Perry principle: one melodic idea, repeated until it lodges
in the listener's head. Do NOT write a brand-new melody for the chorus.

This engine emits LYRICS, not notes — so encode "same melody" as STRUCTURE:
1. SYLLABLE + STRESS PARITY — write each twinned verse line and chorus line to the SAME
   syllable target (${target} syllables) with the SAME stressed-beat positions, so the
   identical tune literally fits both.${noOverlapNote ? noOverlapNote.trim() + '.' : ''} Match the stress grid line-for-line
   (DA-da-da-DA in the verse = DA-da-da-DA in the chorus). Hook line: ±0 syllables.
   Body lines: within ±1.
2. SAME MELODIC SHAPE — same contour and rhythmic cell. The chorus is the verse melody
   made BIGGER through ENERGY and ARRANGEMENT (fuller production, higher placement,
   stacked vocals), NOT through a different tune.
3. KEEP ENERGY CONTRAST, KEEP MELODY CONSTANT — verse intimate, chorus full; that
   dynamic lift is the contrast budget. The MELODY itself stays twinned.
4. REPETITION = THE EARWORM — the hook phrase recurs at least 3× (ideally 4–6). On each
   repeat keep the melody but allow ONE micro-variation (a held note, an ad-lib, a single
   word change). Because the verse shares the hook's contour, the listener hears the core
   tune 6–10× across the song.${octaveCarveout}${departureClause}
THE TEST: hum the verse, then hum the chorus — a stranger should recognise them as the
SAME melody at two energy levels. If you must change the tune for the chorus to work, the
hook isn't strong enough — rewrite the hook, don't re-melody it.`;
}

// Prince Method eligibility: null when it must not fire (mode off, freestyle,
// no chorus, or the genre is not eligible on auto), else the flags it needs.
function _princeEligibility({ genre, structStr, hookStyle, freestyleMode, mode }) {
  // ── Hard gates → no-op ───────────────────────────────────────────────────
  if (mode === 'off') return null;
  if (freestyleMode) return null;
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return null;

  // ── Genre eligibility (auto) ─────────────────────────────────────────────
  const isRiff  = PRINCE_RIFF_GENRES.has(genre);
  const isMotif = PRINCE_MOTIF_GENRES.has(genre);
  const hs = String(hookStyle || '');
  const hiphopSungHook = genre === 'hiphop' && /Smooth Sung|Half-Sung|Melodic Auto-Tune|Octave Jump|Title Drop/i.test(hs);
  const inUnitySet = MELODIC_UNITY_GENRES.has(genre);
  // RELAXED applies to: hiphop (CADENCE), riff/topline genres, motif genres.
  const isRelaxed = (genre === 'hiphop') || isRiff || isMotif;

  if (mode === 'auto') {
    // On auto, fire when: a LITERAL/TRANSPOSED genre, OR hiphop with a sung hook,
    // OR a relaxed-variant genre (so they get the correct non-pitch rule).
    if (!inUnitySet && !hiphopSungHook && !isRelaxed) return null;
    // hiphop on auto only earns even the CADENCE note when the hook is sung.
    if (genre === 'hiphop' && !hiphopSungHook) return null;
  }
  // mode === 'on' forces emission past the genre check.

  return { sStr, isRiff, isRelaxed, hs };
}

// The syllable target = the verse ∩ chorus overlap (or the chorus window).
function _princeSyllableTarget(sylBudget) {
  const sb = sylBudget || {};
  const vRange = _princeParseRange(sb.verse);
  const cRange = _princeParseRange(sb.chorus);
  let target, noOverlapNote = '';
  if (vRange && cRange) {
    const lo = Math.max(vRange[0], cRange[0]);
    const hi = Math.min(vRange[1], cRange[1]);
    if (lo <= hi) {
      target = lo === hi ? `${lo}` : `${lo}–${hi}`;
    } else {
      // No overlap → snap to the chorus range and compress the verse into it.
      target = cRange[0] === cRange[1] ? `${cRange[0]}` : `${cRange[0]}–${cRange[1]}`;
      noOverlapNote = ` (verse and chorus ranges do not overlap — compress verse phrasing into the chorus window so the same tune fits)`;
    }
  } else if (cRange) {
    target = cRange[0] === cRange[1] ? `${cRange[0]}` : `${cRange[0]}–${cRange[1]}`;
    noOverlapNote = ` (compress verse phrasing into the chorus window so the same tune fits)`;
  } else {
    target = '6–10';
  }

  return { target, noOverlapNote };
}

// RELAXED variant (CADENCE / RIFF-TOPLINE / MOTIF) text.
function _princeRelaxedNote(genre, isRiff, target, noOverlapNote) {
  let relaxedRule;
  if (genre === 'hiphop') {
    relaxedRule = `CADENCE UNITY (flow/rhythmic-motif, not pitch): parity is HOOK↔HOOK — every return of the hook keeps the SAME melody and the SAME syllable target (${target}${noOverlapNote}), so the hook is the earworm anchor. The rapped verse is the SANCTIONED contrast: let it run its own cadence and density. Do NOT force verse pitch parity onto the rap.`;
  } else if (isRiff) {
    relaxedRule = `RIFF / TOPLINE UNITY (instrumental hook is the constant): the [Build]→[Drop], log-drum, or riddim figure is the recurring melodic anchor — it returns unchanged every section. Keep the sung topline hook on the SAME syllable target (${target}${noOverlapNote}) each time it lands. Verses ride the groove with their own phrasing; do NOT force verse=chorus pitch parity onto a beat-driven idiom.`;
  } else {
    relaxedRule = `MOTIF UNITY (state-then-vary, relaxed): unify ONLY the head / chorus-slogan — state the central melodic motif clearly, then let the body vary it idiomatically. Keep the chorus-slogan on a steady syllable target (${target}${noOverlapNote}); strict verse=chorus parity would HURT this idiom, so do NOT impose it on the verses.`;
  }
  return `\n\n🎼 PRINCE METHOD — MELODIC UNITY (relaxed for this genre):
Anchor the recurring hook so it lodges as the earworm, but Do NOT force verse=chorus pitch parity — see the per-genre rule below.
${relaxedRule}`;
}

function _princeGate({ genre, structStr, sylBudget, hookStyle, freestyleMode, noBridgeTier, mode }) {
  const el = _princeEligibility({ genre, structStr, hookStyle, freestyleMode, mode });
  if (!el) return { done: true, value: ('') };
  const { sStr, isRiff, isRelaxed, hs } = el;
  const { target, noOverlapNote } = _princeSyllableTarget(sylBudget);

  // ── Structure detection ────────────────────────────────────
  const hasPreChorus   = /\[Pre.?Chorus\]/i.test(sStr);
  const hasBridge      = /\[Bridge/i.test(sStr) && !noBridgeTier;
  const octaveOrKeyMove = /Octave Jump|Final-Chorus Key Change/i.test(hs);

  if (isRelaxed) return { done: true, value: _princeRelaxedNote(genre, isRiff, target, noOverlapNote) };
  return { done: false, target, noOverlapNote, hasPreChorus, hasBridge, octaveOrKeyMove };
}


function buildPrinceMethodNote({ genre, mood, structure, structStr, sylBudget,
  hookStyle, freestyleMode, noBridgeTier, mode = 'auto' } = {}) {
  const _gate = _princeGate({ genre, mood, structure, structStr, sylBudget, hookStyle, freestyleMode, noBridgeTier, mode });
  if (_gate.done) return _gate.value;
  const { target, noOverlapNote, hasPreChorus, hasBridge, octaveOrKeyMove } = _gate;
  const c = { genre, mood, structure, structStr, sylBudget, hookStyle, freestyleMode, noBridgeTier, mode, target, noOverlapNote, hasPreChorus, hasBridge, octaveOrKeyMove };
  Object.assign(c, _princeClauses(c));
  return _princeNoteText(c);
}

module.exports = { buildMetaphorBalanceNote, PRINCE_MOTIF_GENRES, buildPrinceMethodNote };
