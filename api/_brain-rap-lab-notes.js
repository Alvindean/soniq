// SONIQ Brain — Sample hook, producer template, featured guest and shared Rap Lab notes. (A part of _brain.js, which exports everything.)
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { MUSIC_THEORY_BIBLE } = require('./_brain-music-theory');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { sanitizeInput } = require('./_brain-brackets-utils');
const { SYLLABLE_DENSITY_RULES, _avoidHookNote, _dualPerspNote, _emotionalArcNote, _eraNotes, _invertCounterNote, _platformNote, _rhythmFeelNote, _seedLineNote, _syllableCapNote } = require('./_brain-song-helpers');
const { PRODUCER_TEMPLATES } = require('./_brain-producer-viral');

// ═════════════════════════════════════════════════════════════════════════════
// SAMPLE_HOOK_DIRECTIVE — auto-generated vocal-sample hook architecture.
//
// User-facing concept: "All the Smoke" energy — pick the most quotable phrase
// from the song's core idea, then BUILD THE ENTIRE BEAT around looping that
// phrase as a vocal-sample hook element. The phrase itself becomes the meme.
//
// Activates when params.sampleHookMode is true. Compounds cleanly with:
//   - viralMode (sample hooks are core to viral architecture)
//   - producerTemplate (especially Tay Keith, Murda Beatz, Hit-Boy — producers
//     known for sample-flip + chop-loop signatures)
//   - any substyle (sample hooks are genre-agnostic)
// ═════════════════════════════════════════════════════════════════════════════
const SAMPLE_HOOK_DIRECTIVE = `

🎚️ SAMPLE HOOK MODE — auto-extract vocal sample, build the song around it:

Engineering rule: identify the most quotable, repeatable, sticky phrase from the song's core concept (topic + mood), treat it AS a chopped vocal sample, and build the entire song architecture around looping that phrase. The Cardi B "WAP", Megan "Savage", Soulja Boy "Crank That", Outkast "Hey Ya", Kendrick "HUMBLE.", Lil Nas X "Industry Baby" template — the phrase BECOMES the song.

THE EXTRACTION LOGIC (model self-decides):
1. Read the song's TOPIC and MOOD. Extract the most quotable possible phrase from that concept — 2-6 syllables maximum, ideally ending on a HARD consonant or LONG vowel for sticky-end resonance.
   • Example: topic "rebuilding from zero" → sample phrase could be "starting over" (4 syllables, ends on "-er") or "back from the dead" (4 syllables, hard "-d" ending)
   • Example: topic "I want all the smoke" → sample phrase IS "all the smoke" — already perfectly sample-shaped
   • Example: topic "summer in Atlanta" → sample phrase "ATL summer" (4 syllables) or "summertime, ATL" (5 syllables)
2. Choose for SOUND, not just meaning. The phrase has to sound great LOOPED — repeat it 8-10 times in your head and check that it doesn't get annoying. If it does, pick again.
3. The phrase MUST be hummable, mimickable, and isolatable. Someone hearing only the sample (with no song context) should still find it sticky.

THE ARCHITECTURE (build the song AROUND the sample, not the other way):
1. The sample phrase appears 8-12+ times across the song. Use the [Sample Hook] tag every time it fires.
2. The CHORUS uses the sample phrase as the hook itself — repeat 4-6 times in a single chorus.
3. The verses build TOWARD and AWAY from the sample — the sample interrupts the verse, returns at the chorus, fades into the outro.
4. The pre-chorus often uses a SHORTENED version of the sample as a build (e.g. just the first 1-2 syllables looped).
5. The bridge can SUBVERT the sample — pitched up, slowed down, chopped to a single syllable, or flipped (Travis Scott "Sicko Mode" beat-switch territory).

VOCAL-SAMPLE TREATMENT VARIATIONS (use 2-4 across the song for variety):
• [Sample Hook | Original] — the full phrase, no manipulation, baseline reference
• [Sample Hook | Pitched-Up] — Alvin-Chipmunk-coded, pop-rap viral signature
• [Sample Hook | Pitched-Down] — Phonk / chopped-and-screwed coded, dark menace
• [Sample Hook | Chopped] — cut mid-phrase, half the syllables, used as drum-fill substitute
• [Sample Hook | Echoed/Doubled] — phrase + phrase delayed by a 1/4 note, ping-pong stereo
• [Sample Hook | Reversed] — backwards, used for transitions / pre-drop builds
• [Sample Hook | Filtered] — high-pass or low-pass during breakdown, full-spectrum on drop

REFERENCE TRACKS (study how each builds around its sample):
• Cardi B "WAP" — Frank Ski "Whores in this House" sample as the title-phrase hook
• Megan Thee Stallion "Savage" — "savage" repeated as the lyric-AND-vocal-sample
• Soulja Boy "Crank That" — "Soulja Boy off in this hoe" repeated 12+ times
• Outkast "Hey Ya" — "shake it like a Polaroid picture" repeated as the imitation-hook
• Kendrick Lamar "HUMBLE." — "be humble" sit-down chant repeated as the centerpiece
• Lil Nas X "Industry Baby" — trumpet + "I told you long ago on the road" anthem-loop
• Lil Nas X "Old Town Road" — banjo sample is the hook itself
• Travis Scott "Sicko Mode" — sample chops + beat switches around them
• Drake "In My Feelings" — "Kiki, do you love me" became the imitation/dance-meme
• 50 Cent "In Da Club" — "go shorty, it's your birthday" repeated as the centerpiece
• Future "Mask Off" — flute sample IS the hook
• Black Eyed Peas "I Gotta Feeling" — "tonight's gonna be a good night" repeated 8+ times
• OT Genasis "CoCo" — "I'm in love with the coco" repeated 12+ times
• Migos "Bad and Boujee" — "Raindrop, drop top" repeated as imitation-hook
• Beyoncé "Texas Hold 'Em" — "Texas hold 'em" repeated as the centerpiece

THE OUTPUT SHAPE — emit the sample phrase explicitly:

The [Sample Hook] tag MUST be emitted on its own line above each instance. Format:

[Sample Hook | Original]
"the phrase here"

[Sample Hook | Pitched-Up]
"the phrase pitched up"

[Sample Hook | Chopped]
"the chop"

The phrase in quotes IS the literal lyric. The [Sample Hook] tag tells Suno to treat that line as a chopped/looped sample element rather than a sung lyric line.

THINGS TO AVOID:
✗ Don't pick a phrase longer than 6 syllables — it stops being sample-shaped, becomes a lyric line.
✗ Don't pick an abstract phrase ("the universe within me") — sample hooks need CONCRETE, IMITABLE content.
✗ Don't use the sample only at the chorus — it must appear in verses too as drum-fill / transition / pre-chorus build.
✗ Don't manipulate the sample in 5+ ways — pick 2-4 treatments max for sonic coherence.

The whole song is now a vehicle for the looped phrase. The verses serve the sample. The chorus IS the sample. Repetition is the strategy.`;

// Build a producer-template directive for prompt injection. Returns the
// formatted block listing drum pattern, instrumentation, energy, reference
// tracks, Suno production tag, producer-tag opening. Returns '' if unknown.
function buildProducerTemplateNote(producerKey) {
  if (!producerKey) return '';
  const p = PRODUCER_TEMPLATES[producerKey];
  if (!p) return '';
  // Output describes the STYLE only — never name the producer in the prompt.
  // The producer key is internal taxonomy; the LLM and downstream Suno
  // prompt see only the sonic-DNA fields (drums / instrumentation / energy /
  // BPM / suno tag / opener archetype). Keeps us out of right-of-publicity
  // territory and prevents Suno style filters from flagging real names.
  return `

🎛️ BEAT TEMPLATE (${p.era}, ${p.bpm} BPM):
• DRUMS: ${p.drumPattern}
• INSTRUMENTATION: ${p.instrumentation}
• ENERGY: ${p.energy}
• REFERENCE TRACKS: ${p.referenceTracks}
• SUNO PRODUCTION LOCK: ${p.suno}
• OPENER ARCHETYPE: ${p.openerArchetype}
• PAIRS BEST WITH: ${p.bestFor}

The beat MUST feel like this exact sonic-DNA — every drum, instrumentation, and energy field above is a hard constraint. Use the opener archetype if appropriate to the song's intro. Do NOT name any specific producer or artist in the lyrics, ad-libs, or SONG PROMPT — describe the SOUND, never the person.`;
}

// ── Featured Guest ─────────────────────────────────────────────────────────
// A DIFFERENT vocalist takes ONE section in a contrasting delivery (sung↔rapped)
// and optionally a different genre/style. The Eminem×Dido / Jay-Z×Alicia Keys /
// Nate Dogg-hook architecture, generalised to any section + any style. Distinct
// from graft (which only tints a section's genre DNA in the SAME lead voice).
// Which section the guest takes: { sec, secLabel, secTag }.
function _guestSection(section) {
  const secRaw = String(section || 'Hook');
  const sec = /bridge/i.test(secRaw) ? 'bridge' : /verse/i.test(secRaw) ? 'verse' : 'chorus';
  const secLabel = sec === 'chorus' ? 'hook/chorus' : sec;
  const secTag = sec === 'chorus' ? 'Chorus' : sec === 'bridge' ? 'Bridge' : 'Verse';
  return { sec, secLabel, secTag };
}

// The guest's style as a GENRE_BIBLE key when it names one: { styleKey, styleLabel }.
function _guestStyle(style) {
  const styleRaw = String(style || '').trim().slice(0, 60);
  let styleKey = '';
  if (styleRaw) {
    const lc = styleRaw.toLowerCase();
    styleKey = Object.keys(GENRE_BIBLE).find(k => k.toLowerCase() === lc || String(GENRE_LABELS[k] || '').toLowerCase() === lc) || '';
  }
  const styleLabel = styleKey ? (GENRE_LABELS[styleKey] || styleKey) : styleRaw;
  return { styleKey, styleLabel };
}

function buildFeaturedGuestNote(featuredGuest) {
  if (!featuredGuest || !featuredGuest.on) return '';
  const { secLabel, secTag } = _guestSection(featuredGuest.section);
  const delivery = /rap/i.test(featuredGuest.delivery) ? 'rapped' : 'sung';
  const oppDelivery = delivery === 'sung' ? 'rapped/spoken' : 'sung';
  const vRaw = String(featuredGuest.voice || '').toLowerCase();
  const voice = vRaw === 'male' ? 'male' : vRaw === 'female' ? 'female' : '';
  const { styleKey, styleLabel } = _guestStyle(featuredGuest.style);
  const dnaLine = (styleKey && GENRE_BIBLE[styleKey] && GENRE_BIBLE[styleKey].dna)
    ? `\nThat section carries ${styleLabel} DNA: ${GENRE_BIBLE[styleKey].dna}`
    : (styleLabel ? `\nPerform that section in a ${styleLabel} style.` : '');
  const voiceLine = voice
    ? ` The guest is a ${voice} vocalist (clearly a different person from the lead).`
    : ' The guest is clearly a different voice from the lead.';
  const tag = `[${secTag} | Featured Vocalist${styleLabel ? ' | ' + styleLabel : ''} | ${delivery === 'rapped' ? 'Rapped' : 'Sung'}${voice ? ' | ' + (voice === 'female' ? 'Female' : 'Male') : ''}]`;
  const sunoHint = `${styleLabel ? styleLabel.toLowerCase() + ' ' : ''}${delivery} ${voice ? voice + ' ' : ''}guest vocalist on the ${secLabel}`;
  return `\n\n🎤 FEATURED GUEST — ${secLabel.toUpperCase()} handed to a different performer:
A SEPARATE featured vocalist performs the ${secLabel}, contrasting the lead. Their delivery is ${delivery.toUpperCase()} while the lead's ${oppDelivery} sections stay as they are.${dnaLine}${voiceLine}
Tag that section in the lyric output EXACTLY as: ${tag}
This is the Eminem×Dido / Jay-Z×Alicia Keys / Nate Dogg-hook move — the listener must feel a different person took over for the ${secLabel}. Write it as the guest's OWN moment (their cadence, register, phrasing), not the lead imitating a style. Reflect the guest in the Suno style prompt too, e.g. "${sunoHint}".`;
}

// Write-screen settings that stay visible while Rap Lab is active. Reuses the
// same note builders as buildSongPrompt. Era only applies when explicitly
// picked (each rap style carries its own era), and the Rap Lab density
// dimension owns syllable counts.
function _rapLabSharedSettingsNote(params, style) {
  const p = params || {};
  const parts = [];
  if (p.era && p.era !== 'current') parts.push(_eraNotes(p.era, p.eraUndertone).eraVocNote);
  if (p.eraUndertone) parts.push(_eraNotes(p.era || 'current', p.eraUndertone).eraUndertoneNote);
  parts.push(_rapLabHarmonyNote(p));
  parts.push(_seedLineNote(p.seedLine ? sanitizeInput(p.seedLine, 120) : ''));
  if (Number(p.syllableCap) > 0) parts.push(`\n\nSYLLABLE CAP:${_syllableCapNote(Number(p.syllableCap))}`);
  parts.push(_dualPerspNote(p.dualPerspective));
  parts.push(_emotionalArcNote(p.emotionalArc));
  parts.push(_invertCounterNote('hiphop', (style && style.label) || 'Rap / Hip-Hop', p.invertCounter));
  parts.push(_avoidHookNote(p.avoidHookPatterns));
  if (p.platform && p.platform !== 'suno') parts.push('\n\n' + _platformNote(p.platform));
  parts.push(_rapLabRhythmNote(p));
  return parts.filter(Boolean).join('');
}

// Mode / harmony-level picks for the beat ('' when neither was picked).
function _rapLabHarmonyNote(p) {
  const modeDef = p.mode && p.mode !== 'auto' ? MUSIC_THEORY_BIBLE.modes[p.mode] : null;
  const tl = p.theoryLevel && p.theoryLevel !== 'standard' ? MUSIC_THEORY_BIBLE.theoryLevels[p.theoryLevel] : null;
  if (modeDef || tl) {
    return (`\n\nHARMONY FOR THE BEAT:${modeDef ? `\n- Mode: ${modeDef.name} — ${modeDef.feel}` : ''}${tl ? `\n- Harmony level: ${tl.label} — ${tl.desc}` : ''}\nReflect it in the CHORD PROGRESSION / THEORY ANALYSIS and the sample or melody choice.`);
  }
  return '';
}

// Swing / syllable / southpaw rhythm feel; Rap Lab DENSITY owns syllable counts unless one was picked.
function _rapLabRhythmNote(p) {
  // An explicit Write-screen Syllable pick sets the per-bar syllable COUNT;
  // the Rap Lab DENSITY dimension still shapes how tightly rhymes are packed.
  const explicitSyl = p.syllableDensity && p.syllableDensity !== 'auto' && SYLLABLE_DENSITY_RULES[p.syllableDensity];
  const rhythm = _rhythmFeelNote('hiphop', p.swing, explicitSyl ? p.syllableDensity : '', p.southpaw);
  if (!rhythm) return '';
  return (rhythm + (explicitSyl
      ? '\n(This syllable count was chosen explicitly and sets the per-bar syllable range. The Rap Lab DENSITY dimension above still shapes how tightly the rhymes and internal echoes are packed inside that range.)'
      : '\n(The Rap Lab DENSITY dimension above owns syllable counts; use the rhythm note for feel and pocket.)'));
}

module.exports = { SAMPLE_HOOK_DIRECTIVE, buildProducerTemplateNote, buildFeaturedGuestNote, _rapLabSharedSettingsNote };
