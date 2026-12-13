// SONIQ Brain — Pop drop, tresillo and melodic bassline. (A part of _brain.js, which exports everything.)
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { GENRE_BASS_PROFILES, MELODIC_BASS_BALLAD_RE, MELODIC_BASS_GENRES, MELODIC_BASS_POP_GROOVE_RE, MELODIC_BASS_RELAXED, POP_DROP_GENRES, POP_DROP_HURT_GENRES, POP_DROP_LEAD, POP_DROP_SUBSTYLE_LEAD, POP_DROP_SUBSTYLE_RE, TRESILLO_GENRES, TRESILLO_GROOVE_PROFILES, TRESILLO_POP_GENRES } = require('./_brain-genre-gates');

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5r — POP DROP (instrumental lead-melody post-chorus). After the chorus,
// a short instrumental section where a single memorable LEAD RIFF replaces the
// vocal for contrast (Billie Eilish / The Weeknd). STRUCTURE/production
// directive (rides next to postChorusNote). DISTINCT from the EDM bass-drop and
// from the anti-drop (which keeps the vocal and strips production — here the
// VOICE drops out and an instrument takes the lead). Gate: pop/rnb/afrobeats +
// Alt/Synth/EDM/Dance-Pop substyle regex; HARD no-op on folk/ss/a-cappella/
// no-[Chorus] and when the post-chorus archetype is already 'Hook Echo'. Its
// riff may reference the MELODIC_CLICHES bank and defers contour to Prince.
// ════════════════════════════════════════════════════════════════════════════
function _popDropStage1(c) {
  const { genre, sub, princeActive, clicheActive, melodicBassActive, antiDropActive } = c;
  // mode === 'on' forces past the genre check (still respects hard gates + Hook Echo).

  // Lead instrument — substyle flavor overrides the base genre lead.
  let leadInstr = POP_DROP_LEAD[genre] || 'a synth or guitar topline';
  if (/Synth-?Pop/i.test(sub)) leadInstr = POP_DROP_SUBSTYLE_LEAD.synth;
  else if (/EDM-?Pop|Dance-?Pop/i.test(sub)) leadInstr = POP_DROP_SUBSTYLE_LEAD.edm;
  else if (/Alt-?Pop/i.test(sub)) leadInstr = POP_DROP_SUBSTYLE_LEAD.alt;

  const sunoTags = (genre === 'afrobeats')
    ? 'instrumental break, lead guitar/marimba riff, no vocals, catchy figure'
    : (genre === 'rnb')
      ? 'instrumental break, lead guitar/Rhodes/sax phrase, no vocals, catchy lick'
      : 'instrumental break, lead synth melody, no vocals, catchy riff';

  const princeClause = princeActive
    ? ` Echo the hook's locked contour (defer to the Prince Method) — do not invent a new pitch shape.`
    : '';
  const clicheClause = clicheActive
    ? ` Draw the riff from a known MELODIC_CLICHES shape if it fits the key — make it inevitable, not random.`
    : '';
  const melodicBassClause = melodicBassActive
    ? ` If the melodic-bass line is the active lead, this is its FEATURE moment — foreground that bass melody here rather than competing with a second lead.`
    : '';
  const antiDropClause = antiDropActive
    ? ` If the chorus was anti-dropped, this riff is its release valve — chain the stripped chorus into this instrumental answer.`
    : '';
  return { leadInstr, sunoTags, princeClause, clicheClause, melodicBassClause, antiDropClause };
}

function buildPopDropNote({ genre, structStr, hookStyle, substyle, postChorusName, freestyleMode,
  princeActive = false, melodicBassActive = false, clicheActive = false, antiDropActive = false, mode = 'auto' } = {}) {
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return '';          // hard-gate (covers a-cappella / no chorus)
  if (/Hook Echo/i.test(String(postChorusName || ''))) return '';        // archetype already covers it — no double-emission

  const sub = String(substyle || '');
  const subHit = POP_DROP_SUBSTYLE_RE.test(sub);
  if (mode === 'auto') {
    if (POP_DROP_HURT_GENRES.has(genre)) return '';
    if (!POP_DROP_GENRES.has(genre) && !subHit) return '';
    if (genre === 'hiphop' && !/Smooth Sung|Half-Sung|Melodic Auto-Tune/i.test(String(hookStyle || ''))) return ''; // rapped hook → off
  }
  const c = { genre, structStr, hookStyle, substyle, postChorusName, freestyleMode, princeActive, melodicBassActive, clicheActive, antiDropActive, mode, sub };
  Object.assign(c, _popDropStage1(c));
  const { leadInstr, sunoTags, princeClause, clicheClause, melodicBassClause, antiDropClause } = c;
  return `\n\n🎹 POP DROP — INSTRUMENTAL LEAD-MELODY POST-CHORUS (${mode}):
After the chorus, insert a SHORT instrumental post-chorus (2–4 bars) where a single MEMORABLE LEAD MELODIC RIFF — ${leadInstr} — carries the section in place of the lead vocal. This is the ear's rest and the song's contrast hook: the listener has just heard words, now they hear the song's most quotable INSTRUMENTAL phrase.
THE RIFF: it must ANSWER or ECHO the vocal hook — a melodic call-and-response, not a brand-new idea. Take the chorus contour and let the instrument 'sing' it back, or land a counter-phrase that resolves the hook's tension. This is NOT a bass drop or an energy explosion — it is a melodic answer-hook.${princeClause}${clicheClause}${melodicBassClause}${antiDropClause}
NO LEAD VOCAL across this section. Permitted: ad-libs in parentheses (oh / yeah / woah), vocal chops, or a hummed fragment of the hook — texture, never a new line. (Distinct from the anti-drop, which keeps the vocal and strips production — here the VOICE drops out and an instrument takes the lead.)
SUNO TAGS: label the section [Post-Chorus] (or [Instrumental Hook]) and tag the production: '${sunoTags}'. Keep it short (2–4 bars) so it reads as a hook moment, not a solo.
THE TEST: if you muted everything but this riff, a listener should still recognize the song. If the riff isn't that strong, it's a transition, not a pop drop — strengthen it or cut it.\n`;
}

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5q — TRESILLO (3-3-2 rhythmic cell). PRODUCTION/groove directive emitted
// from inside buildProductionNote (travels with PRODUCTION DNA to every call
// site). Optional VOCAL-RIDE appendix gated separately (vocalRide). 'trap' is a
// hiphop substyle — gated via substyle when genre==='hiphop'. TRESILLO_POP_GENRES
// fire on auto only with tropicalPop / tropical-dancehall substyle.
// ════════════════════════════════════════════════════════════════════════════
function buildTresilloNote({ genre, mood, substyle, bpm, tropicalPop, mode = 'auto', vocalRide = 'auto' } = {}) {
  if (mode === 'off') return '';

  const sub = String(substyle || '');
  const hiphopTrap = genre === 'hiphop' && /trap|latino/i.test(sub);
  const tropFlag = !!tropicalPop || /tropical|dancehall|reggaeton|afro/i.test(sub);

  // Resolve the profile key (genre, or 'trap' for hiphop+trap substyle).
  let profKey = genre;
  if (hiphopTrap) profKey = 'trap';

  if (mode === 'auto') {
    const eligible = TRESILLO_GENRES.has(genre)
      || hiphopTrap
      || (TRESILLO_POP_GENRES.has(genre) && tropFlag);
    if (!eligible) return '';
  }
  // mode === 'on' forces emission past the genre check (reggae/neosoul cases).

  const prof = TRESILLO_GROOVE_PROFILES[profKey] || TRESILLO_GROOVE_PROFILES.reggaeton;
  const genreLabel = (typeof GENRE_LABELS !== 'undefined' && GENRE_LABELS[genre]) || genre;
  const bpmHint = (bpm ? `Anchor it at ${bpm}.` : `Anchor it at the genre's tempo feel (${prof.bpm}).`);

  // Vocal-ride appendix — gated separately so straight-sung genres stay straight.
  const vocalAppendix = (vocalRide !== 'off')
    ? `\n• VOCAL RIDE (optional): phrase the hook so its stressed syllables fall WITH the 3-3-2 accents — front-load the stress on 1 and the 'and' of 2, leave air on the '2' tail. Stagger the lyric against the cell rather than singing on every downbeat; the off-grid placement is what makes it bounce. Do NOT force every word onto the accent — syncopation needs the gaps.`
    : '';

  return `\n\n🥁 TRESILLO (3-3-2) — RHYTHMIC CELL: Build the groove on the 3-3-2 accent pattern, not on straight 4-on-the-floor or even backbeat. Over 8 eighth-note subdivisions, the accents land 3+3+2 — hits on beat 1, the 'and' of beat 2, and beat 4 (1 . . / 2-and . . / 4 .). This syncopation IS the pulse of ${genreLabel}. Place it concretely:
• KICK/LOW-END: the ${prof.lowEndAnchor} carries the 3-3-2 — it does NOT play four-on-the-floor.
• PERCUSSION/SNARE: counter-accent against the cell (${prof.percCounter}) so the syncopation reads as tension, not just a pattern.
• KEEP IT THE GROOVE CONSTANT: the cell repeats every bar and is the thing the body locks to — do not 'resolve' it to a straight beat except as a deliberate one-bar fill before a drop.
Reference this 3-3-2 placement in the SONG PROMPT 'Texture' line and in the PRODUCTION BRIEF 'ARRANGEMENT BLUEPRINT'. ${bpmHint}${vocalAppendix}`;
}

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5q — MELODIC BASSLINE / OSTINATO ("Billie Jean Method"). PRODUCTION/
// arrangement directive with a topline rider. COMPLEMENT of the Prince Method:
// Prince makes the VOCAL the repeating melody; Billie Jean makes the BASS the
// repeating melody and frees the vocal to roam. Rides next to productionNote.
// FULL variant for groove genres; RELAXED variant for riddim genres. '' when
// hard-gated (off / ballad-slow-intimate / non-set on auto).
// ════════════════════════════════════════════════════════════════════════════
function buildMelodicBassNote({ genre, mood, structure, structStr, sylBudget,
  hookStyle, bassOstinato = 'auto' } = {}) {
  if (bassOstinato === 'off') return '';

  // Ballad / vocal-led hard gate — bass must stay out of the way.
  const ctx = String(structure || '') + ' ' + String(mood || '');
  if (MELODIC_BASS_BALLAD_RE.test(ctx)) return '';

  const inFull    = MELODIC_BASS_GENRES.has(genre);
  const inRelaxed = MELODIC_BASS_RELAXED.has(genre);

  if (bassOstinato === 'auto') {
    if (!inFull && !inRelaxed) return '';
    // pop is broad — require a groove/danceable/upbeat signal on auto.
    if (genre === 'pop' && !MELODIC_BASS_POP_GROOVE_RE.test(String(mood || ''))) return '';
  }
  // bassOstinato === 'on' forces past the genre check (still respects ballad gate).

  const genreLabel = (typeof GENRE_LABELS !== 'undefined' && GENRE_LABELS[genre]) || genre;

  // RELAXED variant for riddim genres (felt foundation, not competing topline).
  if (inRelaxed && bassOstinato !== 'on') {
    const grooveName = genre === 'reggae' ? 'one-drop'
      : genre === 'amapiano' ? 'log-drum pulse'
      : 'dembow';
    return `\n\n🎸 BASS AS GROOVE ANCHOR (relaxed): the bass carries the ${grooveName} — write a recurring, instantly-recognizable bass figure that defines the pocket and returns every cycle, but keep it locked to the riddim/pulse rather than competing with the vocal as a counter-topline. The bass is the foundation hook; the vocal still leads.`;
  }

  // FULL variant (in-set groove genres, or forced via 'on').
  const prof = GENRE_BASS_PROFILES[genre] || {};
  const bassFigure = prof.figure || 'syncopated, loopable melodic';
  const lowEndNote = prof.low || 'mono the bass below 120 Hz, sidechain the kick';

  return `\n\n🎸 MELODIC BASSLINE — OSTINATO LOCK (the Billie Jean principle): in ${genreLabel}, the BASS is not a follower — it is a HOOK. Write the arrangement so the bass plays a memorable, REPEATING melodic riff (an ostinato) that is its own earworm, NOT just root notes tracking the chords. The classic archetype is a ${bassFigure} bass figure that loops unchanged under every section, while the chords/pads sit in the GAPS between bass phrases (call-and-response, not block-chord support) and the lead VOCAL floats on top as the CHANGING melody. The brain locks onto a changing melody stacked over a repeating melody — that contrast is the engine of the groove.
1. THE RIFF IS THE CONSTANT: the bass ostinato returns unchanged (or with one micro-variation per turnaround) section to section — it is the song's spine and second hook. Reference it in the SONG PROMPT 'Instruments' line and put it first in the ARRANGEMENT BLUEPRINT.
2. CHORDS IN THE GAPS: comp the chords/keys/guitar between bass phrases, not on top of them — leave pocket air so the bass reads as melody, not mud. EQ-carve so bass and kick don't fight (${lowEndNote}).
3. VOCAL ROAMS FREE: because the bass already carries a repeating melody, the topline does NOT need verse=chorus pitch parity here — let the vocal be the changing line that the ear tracks against the constant bass. (If the Prince Method note is also active, defer to THIS rule for the verse/chorus relationship: bass = repeating anchor, vocal = free.)
4. POCKET OVER FLASH: the riff must be singable and rhythmic — syncopated but loopable — not a busy slap-bass run. One great 1–2 bar phrase beats sixteen notes of technique.`;
}

module.exports = { buildPopDropNote, buildTresilloNote, buildMelodicBassNote };
