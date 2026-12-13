// SONIQ Brain — Anti-drop, chorus-in-intro, one-note melody and the interval-emotion map. (A part of _brain.js, which exports everything.)
const { ANTI_DROP_GENRES, ANTI_DROP_KILL_MOOD_RE, ANTI_DROP_MOOD_RE, CHORUS_INTRO_GENRES, CHORUS_INTRO_SUBSTYLE_RE, INTERVAL_MAP_GENRES, ONE_NOTE_COUNTRY_TALK_RE, ONE_NOTE_MELODY_GENRES, ONE_NOTE_SUBSTYLE_RE } = require('./_brain-genre-gates');

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5q — ANTI-DROP (stripped chorus). ARRANGEMENT directive, not melody.
// Pre-chorus builds max tension, then the chorus downbeat STRIPS instead of
// walls-of-sound. Negative space IS the payoff. Mirrors buildPrinceMethodNote's
// param shape + Set + 3-state gate. Rides next to productionNote (arrangement),
// NOT the lyric/syllable rules. Returns '' when hard-gated / probability-gated.
// ════════════════════════════════════════════════════════════════════════════
function _antiDropTargets(c) {
  const { genre, princeActive, mode } = c;
  // mode === 'on' forces past genre/mood/probability (still respects structural gate).

  // ── Genre-tuned strip / keep targets ─────────────────────────────────────
  let stripTargets, keepTargets;
  if (genre === 'rnb') {
    stripTargets = 'the bass, keys-wash, and reverb tails';
    keepTargets = 'a single kept element (finger-snap or muted key), lead vocal, and air';
  } else if (genre === 'hiphop') {
    stripTargets = 'the 808 sub and melodic layers (keep the kick/hat skeleton)';
    keepTargets = 'kick + hi-hat, lead vocal, and one atmospheric pad-tail';
  } else {
    // pop / edm-pop / default
    stripTargets = 'the bass, sub, and pads';
    keepTargets = 'kick, lead vocal, and high-air/reverb';
  }

  const princeClause = princeActive
    ? " The Prince Method twins verse and chorus melody — Anti-Drop keeps that twinning and simply removes the energy LIFT, replacing 'chorus = melody made bigger' with 'chorus = melody made barer.' Both rules agree: never re-melody the hook."
    : '';
  const choiceNote = (mode === 'auto')
    ? ' (Use this on ONE chorus — typically the 1st or 2nd hook — not every chorus; an over-used strip loses its shock.)'
    : '';
  return { stripTargets, keepTargets, princeClause, choiceNote };
}

function buildAntiDropNote({ genre, substyle, mood, structStr, hookStyle,
  princeActive, freestyleMode, mode = 'auto' } = {}) {
  // ── Hard gates → no-op ───────────────────────────────────────────────────
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook)/i.test(sStr)) return '';
  const moodStr = String(mood || '');
  if (ANTI_DROP_KILL_MOOD_RE.test(moodStr)) return '';

  // ── hiphop melodic-trap carve-out (mirror the Prince hiphopSungHook gate) ──
  const sub = String(substyle || '');
  const hs = String(hookStyle || '');
  const hiphopMelodicTrap = genre === 'hiphop'
    && /Trap|Melodic Rap|Cloud Rap/i.test(sub)
    && /Smooth Sung|Half-Sung|Melodic Auto-Tune|Octave Jump|Title Drop/i.test(hs);

  // ── Eligibility (auto = genre/substyle AND mood AND probability) ──────────
  if (mode === 'auto') {
    const genreEligible = ANTI_DROP_GENRES.has(genre) || hiphopMelodicTrap;
    if (!genreEligible) return '';
    if (!ANTI_DROP_MOOD_RE.test(moodStr)) return '';
    // Probability gate — keep the strip a special move, not a tic (~50%).
    if (Math.random() > 0.5) return '';
  }
  const c = { genre, substyle, mood, structStr, hookStyle, princeActive, freestyleMode, mode };
  Object.assign(c, _antiDropTargets(c));
  const { stripTargets, keepTargets, princeClause, choiceNote } = c;
  return `\n\n🎚️ ANTI-DROP — STRIPPED CHORUS (arrangement, not melody): Build the PRE-CHORUS to maximum tension — stack layers, rise the synths/strings, tighten the rhythm, end on an unresolved lift as if a huge chorus is coming. Then at the CHORUS DOWNBEAT, do the OPPOSITE of a wall-of-sound drop: STRIP the arrangement. Cut the ${stripTargets} and leave only ${keepTargets}. The hook sits in the hole — negative space IS the payoff, the silence around the vocal is the hook's spotlight. This INVERTS the usual 'chorus is bigger/fuller' reflex: here the chorus is EMPTIER than the build that led to it, and the emptiness lands harder than a crescendo would.
MELODY UNCHANGED: this is an ARRANGEMENT move only. The hook melody, syllable target, and contour stay exactly as written — do NOT rewrite the tune, do NOT drop a word.${princeClause}
In the lyrics, mark the stripped chorus with an inline TYPE 3 tag such as [Stripped] or [Drums + Vocal Only] on the chorus's first line, and use a [Build] tag at the end of the pre-chorus so the platform hears the rise-then-cut.${choiceNote}
The ARRANGEMENT BLUEPRINT must spell this out section-by-section: pre-chorus = additive build, chorus = subtractive drop-out (name what leaves and what stays), and how the FINAL chorus may re-introduce the full arrangement for release (or stay stripped for a haunting close). If there is no [Pre-Chorus] in the structure, use the last 2 bars of the verse as the build.`;
}

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5r — CHORUS-IN-INTRO (teaser open). Play the hook/chorus melody in the
// intro as a teaser, then withhold the full chorus. INTRO-placement directive
// (rides next to introNote). Real slugs {pop,kpop,rnb} + an Alt/EDM/Synth/
// Bedroom/Hyper-Pop substyle regex; HARD no-op on freestyle / no-[Chorus].
// COMPOSES with the (archetype-based) drum intro: there is NO drumIntroActive
// boolean in this engine, so the caller passes a cheap drumLedIntro signal
// derived from the picked intro archetype name; when drum-led, the teaser is
// forced INSTRUMENTAL and stated AFTER the drum bars (graceful coexistence,
// never two intro identities). Defers melodic unity to the Prince Method.
// ════════════════════════════════════════════════════════════════════════════
function _chorusIntroClauses(c) {
  const { genre, drumLedIntro, subHit, antiDropActive, princeActive } = c;
  // mode === 'on' forces past the genre/substyle gate (still respects off/freestyle/no-chorus).

  const introBars = (genre === 'kpop') ? '2–4' : '4–8';

  // Teaser mode — drum-led intro ALWAYS forces the instrumental statement after
  // the drum bars (the two intros coexist; drums lead, hook follows). R&B and
  // vocal-forward substyles otherwise get a short vocal title-line teaser.
  let teaserMode, teaserModeDetail;
  if (drumLedIntro) {
    teaserMode = 'an instrumental vamp of the hook stated AFTER the drum-led bars';
    teaserModeDetail = 'The intro opens on the groove (the drum/percussion intro owns the first bars); once the pocket is undeniable, a lead instrument states the chorus topline as the teaser. Do NOT compete with the drums for bar 1 — let the rhythm land first, then promise the hook.';
  } else if (genre === 'rnb' || subHit) {
    teaserMode = 'a short vocal teaser of the title line (then air/silence into the verse)';
    teaserModeDetail = 'Hum or half-sing the title phrase over a held chord or sparse pad, then pull the voice away before it resolves.';
  } else {
    teaserMode = 'an instrumental vamp of the hook';
    teaserModeDetail = 'Let a lead instrument (synth, piano, or guitar) play the chorus topline so the listener catches the shape without the words.';
  }

  const antiDropClause = antiDropActive
    ? ` If the anti-drop is active, the FIRST full chorus is the STRIPPED one — the maximal payoff the intro promised lands at the FINAL chorus.`
    : '';

  const unityClause = princeActive
    ? `\n4. UNITY GUARD — the intro hook and every chorus are the SAME tune at different sizes; the Prince Method note is active, so the intro teaser counts as ONE of the hook's recurrences toward the earworm-repetition target — do not write a separate intro melody.`
    : `\n4. UNITY GUARD — the intro hook and every chorus are the SAME tune at different sizes; do not write a separate intro melody, only a smaller statement of the chorus tune.`;
  return { introBars, teaserMode, teaserModeDetail, antiDropClause, unityClause };
}

function buildChorusIntroNote({ genre, structStr, substyle, freestyleMode,
  drumLedIntro = false, antiDropActive = false, princeActive = false, mode = 'auto' } = {}) {
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return '';

  const subHit = CHORUS_INTRO_SUBSTYLE_RE.test(String(substyle || ''));
  if (mode === 'auto') {
    if (!CHORUS_INTRO_GENRES.has(genre) && !subHit) return '';
  }
  const c = { genre, structStr, substyle, freestyleMode, drumLedIntro, antiDropActive, princeActive, mode, subHit };
  Object.assign(c, _chorusIntroClauses(c));
  const { introBars, teaserMode, teaserModeDetail, antiDropClause, unityClause } = c;
  return `\n\n🎟️ CHORUS-IN-INTRO — TEASER OPEN (hook-forward intro):
Open the song by PLAYING THE CHORUS'S BEST PART FIRST so the listener hears the catchiest moment inside the first 7 seconds — then pull it away and make them wait for the full payoff.
1. STATE THE HOOK UP FRONT — the first ${introBars} bars carry the CHORUS hook melody/contour, delivered as ${teaserMode}. ${teaserModeDetail}
2. DON'T RESOLVE IT — cut into Verse 1 BEFORE the hook fully lands. The intro is a promise, not the payoff. Do not sing the full chorus lyric here; tease the title phrase or hum/instrument the topline only.
3. THE FULL CHORUS PAYS OFF LATER — the FIRST real chorus arrives recognizable (same melody the intro promised) but BIGGER through arrangement; reserve the MAXIMAL chorus (stacked vocals / full production / the post-chorus) for chorus 2 or the final chorus. The intro made a small promise; each chorus over-delivers on it.${antiDropClause}${unityClause}
THE TEST: a first-time listener should recognize the chorus the instant it first lands because they already heard its shape in the intro — yet still feel it 'finally arrived.'`;
}

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5r — ONE-NOTE MELODY (static-pitch topline). Near-monotone (1-3 pitches)
// verse/pre-hook topline driven by RHYTHM, never the chorus (the chorus opens
// up for contrast). LYRIC/topline directive (rides next to princeMethodNote).
// Gate: pop/kpop/cpop/rnb/neosoul/ss + hiphop-sung-hook + bedroom/indie-pop
// substyle + country-talk substyle; HARD-EXCLUDE gospel/soul-runs/musical-
// theatre/big-range/riff genres. COMPOSES with the Prince Method — it locks
// verse PITCH to the rhythmic grid Prince already sanctions (the verse-intimate
// / chorus-full contrast budget), not a second tune.
// ════════════════════════════════════════════════════════════════════════════
function buildOneNoteMelodyNote({ genre, structStr, hookStyle, freestyleMode, substyle,
  princeActive = false, mode = 'auto' } = {}) {
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return '';

  const hs = String(hookStyle || '');
  const hiphopSungHook = genre === 'hiphop'
    && /Smooth Sung|Half-Sung|Melodic Auto-Tune|Octave Jump|Title Drop/i.test(hs);
  const sub = String(substyle || '');
  const bedroomIndie = ONE_NOTE_SUBSTYLE_RE.test(sub);
  const countryTalk = genre === 'country' && ONE_NOTE_COUNTRY_TALK_RE.test(sub);

  if (mode === 'auto') {
    if (!ONE_NOTE_MELODY_GENRES.has(genre) && !hiphopSungHook && !bedroomIndie && !countryTalk) return '';
  }
  // mode === 'on' forces past the genre gate (still respects off/freestyle/no-chorus).

  const modeLabel = (mode === 'on') ? 'forced' : 'auto-fit for this genre';
  const hasPreChorus = /\[Pre.?Chorus\]/i.test(sStr);
  const sections = hasPreChorus ? 'verse and pre-hook' : 'verse(s)';

  const princeClause = princeActive
    ? `\nPRINCE PARITY: the Prince Method is active and already locks the verse↔chorus syllable/stress GRID. This rule stacks coherently on top of it — keep that rhythmic grid, and additionally hold the verse PITCH flat against it. The flat verse → moving chorus is exactly the 'verse intimate / chorus full' contrast the Prince Method sanctions; this is the pitch/energy side of the same budget, NOT a second tune.`
    : '';

  return `\n\n🎙 ONE-NOTE MELODY — STATIC-PITCH TOPLINE (${modeLabel}):
Modern conversational pop/R&B lives on a NEAR-MONOTONE verse — the melody barely moves (1-3 pitches), and RHYTHM is the melody (Taylor Swift verses, Olivia Rodrigo pre-hooks, talky-confessional sections). Minimal pitch movement doesn't fight any listener's melodic conditioning, so the line lands as 'sticky' and universal. This engine emits LYRICS not notes — so encode 'one note' as STRUCTURE:
1. STATIC-PITCH SECTIONS — write the ${sections} (NOT the chorus) so the line is carried by RHYTHM and SYLLABLE PLACEMENT, not by a rising/falling tune. Keep words landing in a tight, repeated rhythmic cell on the SAME implied pitch; movement is held to a 1-3 note step at most, and only at phrase-ends.
2. RHYTHM IS THE MELODY — vary INTEREST through syllable count, internal rhyme, consonant attack, and pocket placement against the beat — never through pitch leaps. A flat pitch with a propulsive, conversational rhythm is the target; a 'sung-up' verse melody is the failure mode.
3. RESERVE MOTION FOR THE HOOK — the CHORUS is where the melody opens up: that is where range, leaps, and contour live. The contrast between the flat verse and the moving chorus IS the lift — do not spend melodic motion early or the chorus has nothing left to give. Any vocal runs/melisma are RESERVED for the hook and capped there — keep the verse flat.
4. CONVERSATIONAL DELIVERY — keep these sections in a spoken-pitch, close-mic, confessional register; the line should read like talk that happens to be in time.${princeClause}
THE TEST: speak the ${sections} aloud flat-toned — it should already sound right as rhythm alone. If it needs a tune to make sense, it is too melodic for a static-pitch section; flatten it and move the melody into the chorus.`;
}

// ════════════════════════════════════════════════════════════════════════════
// WAVE 5s — CAROLE KING INTERVAL-EMOTION MAP (melodic-direction directive).
// King's craft: map the emotional journey FIRST, then place the melodic INTERVAL
// that carries each feeling at the matching structural peak; pick 2-3 signature
// intervals and RECYCLE them as the song's melodic fingerprint. This engine emits
// LYRICS + a PROMPT (no MIDI) — so this is a TOPLINE-DIRECTION note the model
// honors when it composes the tune. COMPOSES WITH (does NOT duplicate):
//   • EMOTIONAL_ARCS / buildEmotionalVelocityNote — they define WHERE the
//     emotional peaks land; THIS note defines WHICH interval leaps there.
//   • Prince Method (buildPrinceMethodNote) — the unified verse=chorus tune uses
//     these intervals AT its peaks; the contour stays twinned, the leap is sited.
//   • Octave-Jump hookStyle — when active, the octave IS the peak interval (carve-out).
// Mirrors the proven pattern: gated build*Note → directive string, a genre Set,
// a 3-state 'auto'|'on'|'off' param (default 'auto' = on-where-it-fits / '' else),
// spliced near the melodic cluster, exported. HARD no-op on freestyle / no-chorus
// / rap-with-no-sung-hook. INTERVAL_EMOTION_MAP is music-theory-accurate.
// ════════════════════════════════════════════════════════════════════════════
const INTERVAL_EMOTION_MAP = {
  m2: { interval: 'minor 2nd',   semitones: 1,  feeling: 'tension / dread / anxiety',          useWhere: 'pre-chorus build, suspense moments, the wound before the turn' },
  M2: { interval: 'major 2nd',   semitones: 2,  feeling: 'gentle stepwise movement',           useWhere: 'conversational verse motion, calm narration' },
  m3: { interval: 'minor 3rd',   semitones: 3,  feeling: 'melancholy / introspection',         useWhere: 'reflective verses, the inward turn' },
  M3: { interval: 'major 3rd',   semitones: 4,  feeling: 'brightness / joy / openness',         useWhere: 'uplift moments, bright chorus openings' },
  P4: { interval: 'perfect 4th', semitones: 5,  feeling: 'stability / call-to-action / anthemic', useWhere: 'anthemic hook launches, declarations of intent' },
  TT: { interval: 'tritone',     semitones: 6,  feeling: 'unease / suspense / edge',            useWhere: 'pre-chorus edge, darkest-moment bridge, dread payload' },
  P5: { interval: 'perfect 5th', semitones: 7,  feeling: 'RESOLUTION / power / arrival',        useWhere: 'cadence resolutions, the landed answer, end of phrases' },
  m6: { interval: 'minor 6th',   semitones: 8,  feeling: 'yearning / bittersweet longing',      useWhere: 'longing peaks, the reach you cannot quite close' },
  M6: { interval: 'major 6th',   semitones: 9,  feeling: 'HOPE / soaring optimism',             useWhere: "the King 'Natural Woman' lift — the chorus that opens the chest" },
  m7: { interval: 'minor 7th',   semitones: 10, feeling: 'soulful unresolved warmth',           useWhere: 'soul/R&B color, warm hooks left hanging' },
  M7: { interval: 'major 7th',   semitones: 11, feeling: 'longing / dreamy ache',               useWhere: 'dreamy aching peaks, suspended emotional reaches' },
  P8: { interval: 'octave',      semitones: 12, feeling: 'triumph / peak / transcendence',      useWhere: 'the biggest hook lift, the octave-jump payoff, transcendent climax' },
};

// mood → 1-2 target emotions for THIS song. Each entry surfaces the interval keys
// from INTERVAL_EMOTION_MAP that carry that feeling. Regex-matched against the
// free-text mood string; first 1-2 matches win. Falls back to a HOPE+RESOLUTION
// default (King's home base) when nothing matches.
const INTERVAL_MOOD_MAP = [
  { re: /hope|uplift|optimis|soar|inspir|rising/i,                  targets: ['M6', 'P5'] },
  { re: /triumph|victorious|euphoric|anthemic|empower|unstopp/i,    targets: ['P8', 'P4'] },
  { re: /joy|happy|bright|celebrat|sunny|playful|glee/i,            targets: ['M3', 'M6'] },
  { re: /longing|yearn|pine|wistful|nostalg|\bmiss/i,               targets: ['m6', 'M7'] },
  { re: /heartbreak|grief|sorrow|\bsad|mourn|loss|devastat|\bcry/i, targets: ['m3', 'm6'] },
  { re: /tense|anxious|dread|fear|panic|nervous|unease|paranoi/i,   targets: ['m2', 'TT'] },
  { re: /dark|eerie|haunt|sinister|menac|ominous|edge|suspense/i,   targets: ['TT', 'm2'] },
  { re: /soul|warm|sultry|smooth|sensual|groove|tender/i,           targets: ['m7', 'M3'] },
  { re: /dream|ethereal|float|hazy|surreal/i,                       targets: ['M7', 'm6'] },
  { re: /melancho|introspect|reflect|pensive|lonely|isolat|quiet/i, targets: ['m3', 'M2'] },
  { re: /calm|gentle|peace|serene|soft|content|still/i,             targets: ['M2', 'M3'] },
  { re: /anger|rage|furious|defiant|fierce|aggress|\bwar\b/i,       targets: ['P4', 'TT'] },
];

function _pushUnique(list, keys) {
  for (const k of keys) if (!list.includes(k)) list.push(k);
}

function _intervalMoodTargets(mood) {
  const m = String(mood || '');
  const out = [];
  for (const row of INTERVAL_MOOD_MAP) {
    if (row.re.test(m)) _pushUnique(out, row.targets);
    if (out.length >= 2) break;
  }
  if (out.length === 0) return ['M6', 'P5']; // King home base: HOPE + RESOLUTION
  return out.slice(0, 2);
}

function _intervalMoodClauses(c) {
  const { mood, sStr, hs, arc } = c;

  // ── Surface the 1-2 target emotions+intervals for THIS song's mood ───────
  const targetKeys = _intervalMoodTargets(mood);
  const targetLines = targetKeys.map(k => {
    const e = INTERVAL_EMOTION_MAP[k];
    return `${e.feeling.toUpperCase().split(' / ')[0]} → leap a ${e.interval} (${e.semitones} semitones) — ${e.useWhere}`;
  });
  const moodTxt = String(mood || '').trim() || 'open';
  const moodLine = `\nFOR THIS SONG (mood "${moodTxt}"), the signature target interval${targetKeys.length > 1 ? 's are' : ' is'}:\n  • ${targetLines.join('\n  • ')}\nPick these (plus a perfect 5th for cadences) as the 2-3 intervals you RECYCLE across the song.`;

  // ── Structure-aware clauses ──────────────────────────────────────────────
  const hasPreChorus = /\[Pre.?Chorus\]/i.test(sStr);
  const preChorusClause = hasPreChorus
    ? `\nBUILD TENSION IN THE PRE-CHORUS: rise through minor-2nd or tritone steps so the chorus interval lands as RELEASE.`
    : `\nBUILD TENSION JUST BEFORE THE CHORUS: rise through a minor-2nd or tritone step in the last verse line so the chorus interval lands as RELEASE.`;

  // ── Octave-Jump carve-out (octave = the peak interval) ───────────────────
  const octaveJump = /Octave Jump/i.test(hs);
  const octaveCarveout = octaveJump
    ? `\nOCTAVE CARVE-OUT: this hook is an Octave Jump — the OCTAVE (12 semitones, triumph/transcendence) IS the peak interval. Site it on the hook's signature word; do not fight it with a competing smaller leap at that exact moment.`
    : '';

  // ── Composition note (coexist, do not duplicate) ─────────────────────────
  const arcActive = !!(arc && arc !== 'none');
  return { moodLine, preChorusClause, octaveCarveout, arcActive };
}

function _intervalComposition(c) {
  const { princeActive, arcActive } = c;
  const compositionClause = (princeActive || arcActive)
    ? `\nWORKS WITH: ${arcActive ? 'the EMOTIONAL ARC (it already says WHERE each feeling peaks — this rule only decides WHICH interval carries it there)' : ''}${(arcActive && princeActive) ? '; ' : ''}${princeActive ? 'the unified verse=chorus melody (keep that twinned contour — these intervals live AT its peaks, they do not rewrite the tune)' : ''}.`
    : '';
  return { compositionClause };
}

function buildIntervalMapNote({ genre, mood, structure, structStr, arc,
  princeActive = false, hookStyle, freestyleMode, mode = 'auto' } = {}) {
  // ── Hard gates → no-op ───────────────────────────────────────────────────
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return ''; // no sung peak → nothing to leap to

  // ── Genre eligibility (auto) — melodic/sung genres; hiphop only on sung hook ─
  const hs = String(hookStyle || '');
  const hiphopSungHook = genre === 'hiphop'
    && /Smooth Sung|Half-Sung|Melodic Auto-Tune|Octave Jump|Title Drop/i.test(hs);
  if (mode === 'auto') {
    if (!INTERVAL_MAP_GENRES.has(genre) && !hiphopSungHook) return '';
  }
  // mode === 'on' forces past the genre gate (still respects off/freestyle/no-chorus).
  // Even forced: a bare rap with no sung hook has no topline to direct.
  if (genre === 'hiphop' && !hiphopSungHook) return '';
  const c = { genre, mood, structure, structStr, arc, princeActive, hookStyle, freestyleMode, mode, sStr, hs };
  Object.assign(c, _intervalMoodClauses(c));
  Object.assign(c, _intervalComposition(c));
  const { moodLine, preChorusClause, octaveCarveout, compositionClause } = c;
  return `\n\n🎹 CAROLE KING INTERVAL-EMOTION MAP — melodic direction:
This engine emits LYRICS + a PROMPT (no notes) — so direct the TOPLINE's melodic LEAPS, not just words. Use Carole King's method: MAP THE EMOTION AT EACH SECTION FIRST, then LEAP THE MATCHING INTERVAL to deliver it. The interval IS the feeling, made audible.
THE FORMULA (place the interval that carries each emotion at the matching structural peak):
  HOPE = major 6th · TENSION = minor 2nd · RESOLUTION = perfect 5th · LONGING = minor 6th · TRIUMPH = octave · JOY = major 3rd · MELANCHOLY = minor 3rd · UNEASE = tritone · ANTHEMIC = perfect 4th · DREAMY ACHE = major 7th · SOULFUL WARMTH = minor 7th
1. PLACE THE MOOD-APPROPRIATE INTERVAL AT THE CHORUS PEAK — the chorus's highest, most-stressed syllable is where the signature leap lands. That leap is the emotional payload of the song.${moodLine}${preChorusClause}
2. RESOLVE CADENCES ON A PERFECT 5TH — phrase-ending lines and the final hook resolve on a perfect-5th move so the ear feels ARRIVAL.
3. PICK 2-3 SIGNATURE INTERVALS AND RECYCLE THEM — the same 2-3 leaps recurring across verse, pre-chorus, and chorus are the song's melodic FINGERPRINT. Do not introduce a new leap for every line; reuse the chosen intervals so the topline lodges as one identity.${octaveCarveout}${compositionClause}
THE TEST: name the feeling of each section, then check the leap that opens its key line matches the formula above. If a sad section soars on a major 6th, or a triumphant chorus sits flat, the interval is fighting the emotion — re-map it.`;
}

module.exports = { buildAntiDropNote, buildChorusIntroNote, buildOneNoteMelodyNote, INTERVAL_EMOTION_MAP, buildIntervalMapNote };
