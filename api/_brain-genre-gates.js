// SONIQ Brain — Emotional arcs, syllable budgets and per-move genre gates. (A part of _brain.js, which exports everything.)

// ═══════════════════════════════════════════════════════════════════════════
// EMOTIONAL ARCS — user-selectable journey templates
// ═══════════════════════════════════════════════════════════════════════════

const EMOTIONAL_ARCS = {
  'none': null,
  'devastation-acceptance': {
    name: 'Devastation → Acceptance',
    arc: 'Verse 1: raw devastation — the wound is fresh. Chorus 1: denial or bargaining. Verse 2: deeper reckoning — understanding the why. Bridge: turning point — not fixed but not broken. Final Chorus: acceptance — same words, different meaning. The listener should feel relief, not joy.',
    genre_fit: ['ss','rnb','country','neosoul','altrock','blues'],
  },
  'joy-nostalgia-gratitude': {
    name: 'Joy → Nostalgia → Gratitude',
    arc: 'Verse 1: a joyful memory in present tense — re-living it. Chorus: the pure feeling before context. Verse 2: realizing that time has passed, the moment is gone. Bridge: the bittersweet recognition that it was perfect. Final Chorus: gratitude for having had it — joy becomes thanksgiving.',
    genre_fit: ['pop','country','ss','rnb','gospel'],
  },
  'anger-clarity-resolve': {
    name: 'Anger → Clarity → Resolve',
    arc: 'Verse 1: the grievance — specific, present tense, raw. Chorus: the explosion of anger. Verse 2: pulling back — understanding who you actually are and what you want. Bridge: the moment anger transforms into vision. Final Chorus: same words, now a war cry instead of a wound cry.',
    genre_fit: ['hiphop','punk','altrock','blues','rock'],
  },
  'longing-action-arrival': {
    name: 'Longing → Action → Arrival',
    arc: 'Verse 1: longing — specific about what is missing or wanted. Pre-chorus: the decision forming. Chorus: the declaration of intent — not arrival yet, but commitment. Verse 2: the journey — obstacles, doubts. Bridge: the darkest moment before arrival. Final Chorus: arrival — same words, earned.',
    genre_fit: ['pop','country','gospel','kpop','edm'],
  },
  'innocence-loss-wisdom': {
    name: 'Innocence → Loss → Wisdom',
    arc: 'Verse 1: innocence — the world as it was believed to be. Chorus: the collision with reality. Verse 2: aftermath — what is lost. Bridge: the question of what to do with the loss. Final Chorus/Outro: wisdom — not restored innocence but something better. The song is a coming-of-age in 3 minutes.',
    genre_fit: ['ss','altrock','country','rnb','neosoul'],
  },
  'isolation-connection-belonging': {
    name: 'Isolation → Connection → Belonging',
    arc: 'Verse 1: alone — specific about the isolation, not generic. Chorus: the reaching out or discovery of another. Verse 2: the risk of connection — vulnerability. Bridge: the moment the walls come down. Final Chorus: belonging — the chorus lands the same but the isolation has been replaced.',
    genre_fit: ['pop','kpop','edm','gospel','rnb'],
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// GENRE SYLLABLE BUDGETS — default syllable constraints per section
// ═══════════════════════════════════════════════════════════════════════════

// hook = the single most repeated phrase (title line / refrain). Tighter than chorus.
const GENRE_SYLLABLE_BUDGETS = {
  pop:       { verse: '8–12', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–9' },
  hiphop:    { verse: '12–20', chorus: '8–12', hook: '5–9', bridge: '10–16', prechorus: '8–12' },
  rnb:       { verse: '8–13', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–9' },
  neosoul:   { verse: '8–14', chorus: '6–10', hook: '4–8',  bridge: '6–12', prechorus: '6–9' },
  country:   { verse: '8–12', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–8' },
  ss:        { verse: '7–14', chorus: '5–10', hook: '3–7',  bridge: '5–10', prechorus: '5–9' },
  jazz:      { verse: '6–12', chorus: '5–9',  hook: '3–6',  bridge: '5–9',  prechorus: '5–8' },
  gospel:    { verse: '8–13', chorus: '6–10', hook: '4–8',  bridge: '6–12', prechorus: '6–9' },
  altrock:   { verse: '8–13', chorus: '5–9',  hook: '3–6',  bridge: '5–9',  prechorus: '5–8' },
  blues:     { verse: '8–14', chorus: '6–10', hook: '4–7',  bridge: '6–12', prechorus: '6–9' },
  edm:       { verse: '6–10', chorus: '4–8',  hook: '2–5',  bridge: '4–8',  prechorus: '4–7' },
  kpop:      { verse: '8–12', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–9' },
  punk:      { verse: '8–14', chorus: '4–8',  hook: '2–5',  bridge: '4–8',  prechorus: '4–7' },
  reggae:    { verse: '8–12', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '5–8' },
  latin:     { verse: '8–13', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–9' },
  reggaeton: { verse: '8–14', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '6–9' },
  afrobeats: { verse: '6–12', chorus: '4–8',  hook: '2–5',  bridge: '4–8',  prechorus: '4–7' },
  rock:      { verse: '8–13', chorus: '5–10', hook: '3–7',  bridge: '5–9',  prechorus: '5–8' },
  folk:      { verse: '7–13', chorus: '5–9',  hook: '3–6',  bridge: '5–9',  prechorus: '5–8' },
  metal:     { verse: '8–16', chorus: '4–9',  hook: '3–6',  bridge: '4–8',  prechorus: '4–8' },
  reggae:    { verse: '8–12', chorus: '6–10', hook: '4–7',  bridge: '6–10', prechorus: '5–8' },
  parody:    { verse: '8–14', chorus: '6–10', hook: '4–8',  bridge: '6–10', prechorus: '6–9' },
  comedy:    { verse: '6–14', chorus: '4–10', hook: '3–8',  bridge: '4–10', prechorus: '4–9' },
  children:  { verse: '4–8',  chorus: '3–6',  hook: '2–5',  bridge: '3–6',  prechorus: '3–5' },
  tvmusical: { verse: '8–14', chorus: '6–11', hook: '4–8',  bridge: '6–12', prechorus: '6–9' },
};

// ═══════════════════════════════════════════════════════════════════════════
// PRINCE METHOD — MELODIC UNITY genre gate (Wave 5p)
// Chorus-driven genres where verse↔chorus melodic unity (LITERAL / TRANSPOSED)
// is the right earworm rule. Genres NOT in this set get the RELAXED variant
// (CADENCE / RIFF-TOPLINE / MOTIF) via buildPrinceMethodNote — never a no-op,
// so non-pop idioms still get the correct non-pitch-parity rule. hiphop is
// intentionally OUT (handled as CADENCE, and only when a sung hookStyle is set).
// ═══════════════════════════════════════════════════════════════════════════
const MELODIC_UNITY_GENRES = new Set([
  'pop', 'kpop', 'country', 'rnb', 'gospel', 'children', 'tvmusical',
  'parody', 'comedy', 'bollywood', 'latin', 'reggae', 'reggaeton',
  'altrock', 'cpop',
]);

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5q — ANTI-DROP (stripped chorus) genre gate
// ARRANGEMENT directive (rides next to productionNote, NOT the lyric rules).
// edm is INTENTIONALLY OUT (festival-drop is the norm; on-only). hiphop is OUT
// (carve-out: Trap/Melodic Rap/Cloud Rap substyle + a sung hook). rock / gospel
// NEED the wall — hard kill. Double-gated (genre+mood) then probability-gated.
// ═══════════════════════════════════════════════════════════════════════════
const ANTI_DROP_GENRES = new Set(['pop', 'rnb']);
const ANTI_DROP_MOOD_RE = /heartbreak|longing|yearning|haunt|tense|eerie|vulnerab|confessional|restrain|intimate|lonely|empty|fragile/i;
const ANTI_DROP_KILL_MOOD_RE = /triumphant|anthemic|celebrat|hype|party|victorious|euphoric/i;

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5q — MELODIC CLICHE genre gate (chant/anthem-eligible genres).
// Sibling of the metaphor palette (palette diversifies WORDS; this gives the
// MELODY a proven shape). LYRIC/topline directive (rides near princeMethodNote).
// PRINCE_MOTIF_GENRES are relaxed to NATIVE-move-only; hiphop only on sung hook.
// ═══════════════════════════════════════════════════════════════════════════
const MELODIC_CLICHE_GENRES = new Set([
  'pop', 'kpop', 'cpop', 'mandopop', 'country', 'rnb', 'gospel', 'rock',
  'altrock', 'punk', 'latin', 'reggaeton', 'reggae', 'afrobeats', 'dancehall',
  'tvmusical', 'children', 'comedy', 'parody', 'bollywood',
]);

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5q — TRESILLO (3-3-2) rhythmic-cell gate.
// PRODUCTION/groove directive (emitted from inside buildProductionNote so it
// travels with PRODUCTION DNA to every call site). 'trap' is a hiphop substyle
// here — gated via substyle when genre==='hiphop'. TRESILLO_POP_GENRES fire on
// auto ONLY with a tropicalPop flag / tropical-dancehall substyle.
// ═══════════════════════════════════════════════════════════════════════════
const TRESILLO_GENRES = new Set(['reggaeton', 'latin', 'afrobeats', 'amapiano', 'dancehall', 'trap']);
const TRESILLO_POP_GENRES = new Set(['pop', 'kpop', 'cpop', 'mandopop', 'bollywood']);
const TRESILLO_GROOVE_PROFILES = {
  reggaeton: { lowEndAnchor: 'kick + 808', percCounter: "the dembow snare on the off-beats (the 'boom-ch-boom-chick')", bpm: '90-95 BPM' },
  dembow:    { lowEndAnchor: 'kick + 808', percCounter: "the dembow snare on the off-beats (the 'boom-ch-boom-chick')", bpm: '90-95 BPM' },
  latin:     { lowEndAnchor: 'bassline (clave-derived)', percCounter: 'clave + conga counter-pattern over the top', bpm: '95-105 BPM' },
  afrobeats: { lowEndAnchor: 'bass + kick with shaker drive', percCounter: 'shaker/conga 16ths over the top', bpm: '~100 BPM' },
  amapiano:  { lowEndAnchor: 'log-drum bassline', percCounter: 'shaker + rimshot', bpm: '~112 BPM' },
  dancehall: { lowEndAnchor: 'riddim kick', percCounter: 'rimshot + hat counter on the off-beats', bpm: '~100 BPM half-time feel' },
  trap:      { lowEndAnchor: '808 glide', percCounter: 'rolling hi-hat triplets against the cell', bpm: '~140 BPM half-time' },
};

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5q — MELODIC BASSLINE / OSTINATO ("Billie Jean Method") gate.
// PRODUCTION/arrangement directive with a topline rider (rides next to
// productionNote). COMPLEMENT of the Prince Method: Prince locks the VOCAL as
// the repeating melody; Billie Jean locks the BASS and frees the vocal to roam.
// FULL variant for in-set groove genres; RELAXED variant for riddim genres.
// ═══════════════════════════════════════════════════════════════════════════
// Real top-level genre keys only. Funk / soul / disco / synthpop / motown reach
// this feature via their PARENT keys (rnb / pop / neosoul) — they are substyles,
// never top-level `genre`, so the literal entries were dead (never matched).
const MELODIC_BASS_GENRES = new Set(['rnb', 'pop', 'afrobeats', 'neosoul']);
const MELODIC_BASS_RELAXED = new Set(['reggae', 'reggaeton', 'dancehall', 'amapiano']);
const MELODIC_BASS_BALLAD_RE = /ballad|slow|intimate|sad|confessional/i;
const MELODIC_BASS_POP_GROOVE_RE = /groov|danceab|upbeat|party|funky|bounce|disco|dance|club/i;
const GENRE_BASS_PROFILES = {
  funk:     { figure: 'syncopated 16th-note slap-and-pop', low: 'mono the bass below 120 Hz, sidechain the kick' },
  disco:    { figure: 'octave-jumping pulsing eighth-note', low: 'mono the bass below 100 Hz, tight kick-bass pocket' },
  synthpop: { figure: 'sequenced/arpeggiated octave-jumping synth-bass', low: 'mono the sub below 120 Hz, sidechain to the kick' },
  rnb:      { figure: 'melodic walking bass that answers the vocal', low: 'mono the bass below 100 Hz, gentle kick duck' },
  soul:     { figure: 'melodic walking bass that answers the vocal (a second vocal line)', low: 'warm mono bass below 120 Hz' },
  neosoul:  { figure: 'behind-the-beat melodic walking bass', low: 'round mono bass below 110 Hz, loose pocket' },
  pop:      { figure: 'pulsing octave-driven melodic bass', low: 'mono the bass below 120 Hz, sidechain the kick' },
  afrobeats:{ figure: 'recurring bass figure threading the log-drum/guitar interplay', low: 'mono the bass below 100 Hz' },
  house:    { figure: 'filtered rolling bass ostinato', low: 'mono the bass below 120 Hz, 4/4 sidechain pump' },
  motown:   { figure: 'melodic walking bass that answers the vocal', low: 'warm mono bass below 120 Hz' },
};

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5r — CHORUS-IN-INTRO (teaser open) gate. INTRO-placement directive.
// Real slugs only (synthpop/altpop/edmpop are NOT top-level slugs); the alt/
// edm/synth/bedroom/hyper flavors are caught by the substyle regex.
// ═══════════════════════════════════════════════════════════════════════════
const CHORUS_INTRO_GENRES = new Set(['pop', 'kpop', 'rnb']);
const CHORUS_INTRO_SUBSTYLE_RE = /Alt-?Pop|Bedroom Pop|EDM-?Pop|Dance-?Pop|Synth-?Pop|Hyper-?Pop/i;

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5r — ONE-NOTE MELODY (static-pitch topline) gate. LYRIC/topline
// directive (verse/pre-hook only, never the chorus). 'country' is gated via the
// talk substyle regex (not the genre Set) so straight-sung country stays sung.
// gospel/soul-runs/musical-theatre/big-range/riff genres are excluded by
// omission from the Set (and never via auto).
// ═══════════════════════════════════════════════════════════════════════════
const ONE_NOTE_MELODY_GENRES = new Set(['pop', 'kpop', 'cpop', 'rnb', 'neosoul', 'ss']);
const ONE_NOTE_SUBSTYLE_RE = /Bedroom Pop|Indie-?Pop/i;
const ONE_NOTE_COUNTRY_TALK_RE = /Country-?Talk|Spoken|Storyteller|Recitation/i;

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5s — CAROLE KING INTERVAL-EMOTION MAP genre gate. Melodic/sung genres
// where directing the topline's emotional LEAPS is the right rule. hiphop is
// intentionally OUT of the Set — it earns this note (via buildIntervalMapNote)
// ONLY when a sung hookStyle is set, mirroring the Prince/one-note hiphopSungHook
// carve-out. Bare rap / freestyle / no-chorus hard no-op inside the builder.
// ═══════════════════════════════════════════════════════════════════════════
const INTERVAL_MAP_GENRES = new Set([
  'pop', 'rnb', 'neosoul', 'soul', 'country', 'gospel', 'folk', 'ss',
  'rock', 'altrock', 'kpop', 'cpop', 'indie', 'jazz', 'blues',
  'americana', 'tvmusical', 'bollywood',
]);

// ═══════════════════════════════════════════════════════════════════════════
// WAVE 5r — POP DROP (instrumental lead-melody post-chorus) gate. STRUCTURE/
// production directive. Real top-level slugs in POP_DROP_GENRES; synth/alt/edm
// flavors via POP_DROP_SUBSTYLE_RE. HURT genres hard-suppressed on auto.
// DISTINCT namespace from the anti-drop (no DROP_* collision).
// ═══════════════════════════════════════════════════════════════════════════
const POP_DROP_GENRES = new Set(['pop', 'rnb', 'afrobeats']);
const POP_DROP_SUBSTYLE_RE = /Alt-?Pop|Synth-?Pop|EDM-?Pop|Dance-?Pop/i;
const POP_DROP_HURT_GENRES = new Set(['folk', 'ss', 'acappella']);
const POP_DROP_LEAD = {
  pop:       'a synth or guitar topline',
  rnb:       'a guitar lick, Rhodes, or sax phrase',
  afrobeats: 'a guitar/marimba/log-drum figure',
};
const POP_DROP_SUBSTYLE_LEAD = {
  synth: 'a bright poly-synth lead',
  alt:   'a synth/guitar topline working the negative space',
  edm:   'the lead synth / pluck riff',
};

module.exports = { EMOTIONAL_ARCS, GENRE_SYLLABLE_BUDGETS, MELODIC_UNITY_GENRES, ANTI_DROP_GENRES, ANTI_DROP_MOOD_RE, ANTI_DROP_KILL_MOOD_RE, MELODIC_CLICHE_GENRES, TRESILLO_GENRES, TRESILLO_POP_GENRES, TRESILLO_GROOVE_PROFILES, MELODIC_BASS_GENRES, MELODIC_BASS_RELAXED, MELODIC_BASS_BALLAD_RE, MELODIC_BASS_POP_GROOVE_RE, GENRE_BASS_PROFILES, CHORUS_INTRO_GENRES, CHORUS_INTRO_SUBSTYLE_RE, ONE_NOTE_MELODY_GENRES, ONE_NOTE_SUBSTYLE_RE, ONE_NOTE_COUNTRY_TALK_RE, INTERVAL_MAP_GENRES, POP_DROP_GENRES, POP_DROP_SUBSTYLE_RE, POP_DROP_HURT_GENRES, POP_DROP_LEAD, POP_DROP_SUBSTYLE_LEAD };
