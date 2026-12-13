// SONIQ Brain — buildSongPrompt — the main song prompt. (A part of _brain.js, which exports everything.)
const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildLoopAnchorNote, selectAnchorTransform } = require('./_loop_anchor');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { MUSIC_THEORY_BIBLE } = require('./_brain-vocables-theory');
const { SUBSTYLE_NOTES } = require('./_brain-substyle-notes');
const { SUBSTYLE_SUNO } = require('./_brain-substyle-suno');
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote, buildPrinceMethodNote } = require('./_brain-prince-method');
const { buildAntiDropNote, buildChorusIntroNote, buildIntervalMapNote, buildOneNoteMelodyNote } = require('./_brain-melody-moves');
const { buildMelodicBassNote, buildPopDropNote } = require('./_brain-groove-moves');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { buildMelodicClicheNote, buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { STRUCTURES, STRUCTURE_OPENING_HINTS, buildBlendNote } = require('./_brain-blend-structures');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { HOOK_STYLE_NOTES, buildGenreAgentSystem } = require('./_brain-agents-lucky');
const { AGE_GROUPS, bracketInstructionServer, sanitizeInput } = require('./_brain-brackets-utils');
const { BRIDGE_ARCHETYPES, GENRE_INTRO_INTERLUDE_PREFS, INTERLUDE_ARCHETYPES, INTRO_ARCHETYPES, OUTRO_ARCHETYPES, buildModulationNote } = require('./_brain-archetypes-sections');
const { VERSE2_ARCHETYPES, buildContinuityNote, buildStagingPair } = require('./_brain-staging');
const { buildEraCraftNotes, buildFlowCraftNotes, buildSignatureCraftNotes, buildStyleCraftNotes } = require('./_brain-flow-craft');
const { assembleCraft, buildRetroCraftNotes, buildTransplantForPair } = require('./_brain-style-craft');
const { GENRE_RHYME_PREF, HOOK_STRUCTURE_NOTES, POST_CHORUS_ARCHETYPES, PRE_CHORUS_ARCHETYPES, RHYME_SCHEMES } = require('./_brain-archetypes-hooks');
const { GENRE_SYLLABLE_BUDGETS, MELODIC_UNITY_GENRES } = require('./_brain-genre-gates');
const { buildProductionNote } = require('./_brain-production-kb');
const { LENGTH_BUDGETS, buildAdlibNote, buildLengthBudgetNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { buildTopTierNote } = require('./_brain-hit-references');
const { GENRE_SECTION_DNA } = require('./_brain-section-dna');
const { _avoidHookNote, _coachRewriteNote, _dualPerspNote, _emotionalArcNote, _eraNotes, _invertCounterNote, _platformNote, _rhythmFeelNote, _seedLineNote, _syllableCapNote, _wantsAutotune, _wantsSungHook, pickWeightedArchetype } = require('./_brain-song-helpers');
const { buildPunchlineCraftNote } = require('./_brain-punchline-craft');
const { buildGenreCraftNote } = require('./_brain-rap-styles');
const { OFF_THE_TOP_DIRECTIVE, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { SAMPLE_HOOK_DIRECTIVE, buildFeaturedGuestNote, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { buildSunoStyleSpec } = require('./_brain-variants');
const { buildSingerNotesInstruction } = require('./_brain-intelligence-breath');

function buildSongPrompt(params) {
  const {
    genre = 'pop', topic: rawTopic = '', mood: rawMood = 'Emotional', vocal: rawVocal = 'any',
    structure = 'standard', era = 'modern', length = 'medium',
    quality = 'high', theoryLevel = 'standard', mode = 'auto',
    substyle = '', hookStyle = 'auto', voice = {}, albumTrack = null,
    blend = {}, bracketMode = 'suno', ageGroup = '',
    emotionalArc = 'none', seedLine = '', syllableCap = 0,
    platform = 'suno', avoidPatterns = [], avoidHookPatterns = [], avoidPhrases = [], dualPerspective = false, platinum = false,
    freestyleMode = false, melodicUnity = 'auto', breakRule = false, eraUndertone = '',
    antiDrop = 'auto', tresillo = 'auto',   // Wave 5q — Anti-Drop (stripped chorus) + Tresillo (3-3-2)
    melodicCliche = 'auto', bassOstinato = 'auto', // Wave 5q — Melodic Cliche bank + Melodic Bassline ostinato
    chorusIntro = 'auto', oneNoteMelody = 'auto', popDrop = 'auto', // Wave 5r — Chorus-in-intro + One-note melody + Pop drop
    intervalMap = 'auto',          // Wave 5s — Carole King interval-emotion map (melodic direction)
    offTheTopMode = false,        // Wave 4d — Harry Mack improvisation overlay
    producerTemplate = '',         // Wave 4d — producer beat template
    viralMode = false,             // Wave 4e — Viral Producer Mode (genre-gated)
    sampleHookMode = false,        // Wave 4f — auto-extract sample phrase hook
    graftGenre = '', graftSection = 'chorus', invertCounter = false, featuredGuest = null,
    coachInstruction = '', originalLyrics = '', aggression = '',
    genreCraft = [],
    punchlineCraft = [],
    swing = 'genre_default', syllableDensity = 'auto', southpaw = false,
    leanBrief = false              // flow-song: emit only the 3 surfaced brief sections (Arrangement/Vocal/Sonic Refs), skip the heavy tail so the response fits Flow's tight token+time budget
  } = params;

  const topic = sanitizeInput(rawTopic);
  const mood = sanitizeInput(rawMood);
  const vocal = sanitizeInput(rawVocal);

  const genreLabel = GENRE_LABELS[genre] || genre;
  // Freestyle = bars-only override regardless of genre
  // The length tier's section blueprint is the authority on song scale — the
  // SHORT tier mandates NO bridge. When it does, strip any [Bridge] section
  // from the displayed structure so the "Structure:" line and the LENGTH
  // blueprint stop contradicting each other (flow-song pairs structure
  // 'standard' — which names a [Bridge] — with length 'short').
  const _noBridgeTier = /\bNO bridge\b/i.test((LENGTH_BUDGETS[length] || {}).blueprint || '');
  let structStr = freestyleMode
    ? '[Intro | optional, beat only] → [Verse 1 | continuous bars, no hook] → [Verse 2 | continuous bars, no hook] → [Verse 3 | continuous bars, no hook] → [Outro | bars trail off]'
    : (STRUCTURES[structure] || STRUCTURES.standard);
  if (_noBridgeTier && !freestyleMode && /\[Bridge/i.test(structStr)) {
    structStr = structStr
      .replace(/\s*(?:→|->)\s*\[Bridge[^\]]*\]/gi, '')
      .replace(/^\s*\[Bridge[^\]]*\]\s*(?:→|->)\s*/i, '')
      .trim();
  }
  const freestyleSongLock = freestyleMode ? `

🎤 FREESTYLE MODE — HARD STRUCTURAL OVERRIDE (non-negotiable, supersedes the genre's default structure):
- This is a freestyle. NO hook. NO chorus. NO pre-chorus. NO bridge. NO post-chorus. NO refrain. NO sung melodic hook of any kind.
- Output is sequential VERSES only — continuous bars / lines from start to finish.
- Allowed section markers: [Intro] (optional), [Verse 1], [Verse 2], [Verse 3], [Verse 4] (if length permits), [Outro] (optional). NOTHING ELSE.
- DO NOT emit [Hook], [Chorus], [Pre-Chorus], [Bridge], [Post-Chorus], [Refrain], [Drop] under any circumstances — even if the genre normally requires them.
- Energy and arc come from line-by-line escalation across verses, not from a verse↔chorus dynamic.
- Each verse: 12-24 lines of unbroken thought. Let the idea drive length, not a template.` : '';

  // Bible notes
  const bibleNote = GENRE_BIBLE[genre] ? `\nGenre DNA: ${GENRE_BIBLE[genre].dna}` : '';
  const counterNote = GENRE_BIBLE[genre]?.counter
    ? `\nCounter-melody device for this genre: ${GENRE_BIBLE[genre].counter.device} — ${GENRE_BIBLE[genre].counter.does} Include this in the COUNTERMELODY section and embed it in the SONG PROMPT.`
    : '';

  // Outlier songs
  const genreOutliers = GENRE_BIBLE[genre]?.outliers;
  const outlierSongsNote = genreOutliers?.length
    ? `\n\nRULE-BREAKING PERMISSION — Famous ${genreLabel} songs that broke the rules and still hit:\n${genreOutliers.map(o => `• ${o.song}: broke "${o.rule}" → ${o.result}`).join('\n')}\nThese prove: genre rules are starting points, not ceilings. If the emotional truth demands it, break a rule.`
    : '';

  // Music theory
  const modeDef = mode !== 'auto' ? MUSIC_THEORY_BIBLE.modes[mode] : null;
  const genreScales = MUSIC_THEORY_BIBLE.genreScales[genre] || [];
  const eligibleOutliers = Object.values(MUSIC_THEORY_BIBLE.outlierChords)
    .filter(o => o.genres.includes(genre))
    .sort((a, b) => b.tension - a.tension);
  const outlierCount = theoryLevel === 'avantgarde' ? 2 : theoryLevel === 'adventurous' ? 1 : 0;
  const chosenOutliers = eligibleOutliers.slice(0, outlierCount);
  const theoryNote = `
MUSIC THEORY CONTEXT (apply to CHORD PROGRESSION and THEORY ANALYSIS sections):
- Scale palette for ${genreLabel}: ${genreScales.join(', ') || 'Major / Minor diatonic'}
${modeDef ? `- Specified mode override: ${modeDef.name} — ${modeDef.feel}` : '- Mode: Use genre-appropriate default'}
- Harmony level: ${MUSIC_THEORY_BIBLE.theoryLevels[theoryLevel]?.label || 'Standard'} — ${MUSIC_THEORY_BIBLE.theoryLevels[theoryLevel]?.desc || 'Diatonic harmony'}
${chosenOutliers.length ? `- Include these harmonic outliers:\n${chosenOutliers.map(o => `  • ${o.name} (${o.short}): ${o.feel} — HOW: ${o.howto}`).join('\n')}` : '- Use standard diatonic harmony — no outlier chords required'}
- THEORY ANALYSIS section is REQUIRED: identify the scale/mode used, flag any outlier chords with explanation, describe the most interesting voice-leading move, and rate overall harmonic tension (1-10).`;

  // Substyle
  const substyleDetail = substyle && SUBSTYLE_NOTES[substyle] ? `\n${SUBSTYLE_NOTES[substyle]}` : '';
  const substyleNote = substyle ? `\nSub-style: ${substyle} — write flow, density, and aesthetic accordingly.${substyleDetail}` : '';
  const substyleSunoTag = substyle && SUBSTYLE_SUNO[substyle] ? SUBSTYLE_SUNO[substyle] : null;
  const substyleSunoLock = substyleSunoTag ? `\n\n⚠️ PRODUCTION LOCK — ${substyle}: The SONG PROMPT Full prompt MUST contain these exact production tags: "${substyleSunoTag}" — do NOT substitute generic ${genre} production tags.` : '';

  // Voice profile
  const voiceNote = (voice.name || voice.influences || voice.forbidden)
    ? `\n\nARTIST VOICE: ${voice.name ? `Write as ${voice.name}.` : ''} ${voice.influences ? `Lyric influences: ${voice.influences}.` : ''} ${voice.forbidden ? `NEVER use these phrases: ${voice.forbidden}.` : ''}`
    : '';

  // Album context — carries the per-track spec so each track diverges from
  // its siblings. A bare "fits cohesively" note made every track converge on
  // the shared theme; this adds the track's own job, sonic spec and an
  // explicit do-not-reuse list of sibling tracks.
  const albumNote = albumTrack
    ? `\n\nALBUM CONTEXT: This is the "${albumTrack.type}" track on the album "${albumTrack.album}". Role on the album: ${albumTrack.role}. The album's emotional arc: ${albumTrack.arc}.`
      + (albumTrack.craft ? `\nTHIS TRACK'S JOB: ${albumTrack.craft}` : '')
      + ((albumTrack.bpm || albumTrack.key || albumTrack.energy)
          ? `\nSONIC SPEC — make this track audibly distinct from its siblings:${albumTrack.bpm ? ' tempo ~' + albumTrack.bpm + ' BPM;' : ''}${albumTrack.key ? ' key ' + albumTrack.key + ';' : ''}${albumTrack.energy ? ' energy ' + albumTrack.energy + '/10.' : ''}`
          : '')
      + (albumTrack.siblings ? `\nALREADY ON THIS ALBUM — do NOT reuse these titles, their hook phrases, or their central images:\n${albumTrack.siblings}` : '')
      + `\nFit the album's shared world, but this track must stand on its own — a DIFFERENT story, image, tempo feel and emotional register from its sibling tracks. Cohesion is shared texture, NOT a repeated subject.`
    : '';

  // Age group note
  let ageNote = '';
  if (ageGroup && AGE_GROUPS[ageGroup]) {
    const ag = AGE_GROUPS[ageGroup];
    // If toddler/kids, override to children's rules regardless of genre selected
    const isChildAudience = (ageGroup === 'toddler' || ageGroup === 'kids');
    ageNote = `\n\nAGE TARGET — Writing for ${ag.label}:
- Vocabulary: ${ag.vocab}
- Themes: ${ag.themes}
- Structure: ${ag.structure}
- Rules: ${ag.rules}${isChildAudience ? `\n- Production style: ${ag.sunoHint}` : ''}
IMPORTANT: Tailor ALL lyrics, vocabulary, themes, and emotional content to be age-appropriate for ${ag.label}. Override any adult themes from the topic with age-appropriate equivalents.`;
  }

  // Genre-specific notes
  let genreSpecificNote = '';
  if (genre === 'hiphop') genreSpecificNote = `\n\nHIP-HOP VERSE RULES (non-negotiable):\n- 1 bar = 1 line. Write EXACTLY the bar count in the structure.\n- 4-bar internal structure per verse: bars 1-4 establish scene, bars 5-8 develop, bars 9-12 complicate, bar 16 = punchline/payoff.\n- Ad-libs in parentheses on the same line.\n- [Triplet Flow] = rapid 3-syllable groups. [Double Time] = twice the syllables per bar.\n- Internal rhymes every 2-3 syllables add density on top of end rhymes.`;
  else if (genre === 'parody') genreSpecificNote = `\n\nPARODY RULES (non-negotiable):\n- Music must be 100% sincere. Comedy lives ENTIRELY in lyrics.\n- Establish absurd premise in first 4 lines of verse 1.\n- Rule of threes: setup, setup, subvert.\n- Specificity is the engine: proper nouns, numbers, brand names.\n- Chorus must be funniest part AND most singable.`;
  else if (genre === 'comedy') genreSpecificNote = `\n\nCOMEDY RULES (non-negotiable):\n- Three-act joke arc: V1=premise, V2=escalation, Bridge=most unhinged, Final Chorus=payoff.\n- Final line of entire song is THE punchline.\n- Escalation: each verse funnier than the last.\n- Genre plays completely straight — comedy is lyrical only.`;
  else if (genre === 'neosoul') genreSpecificNote = `\n\nNEO-SOUL RULES:\n- Groove arrives BEFORE the vocal — 8-bar intro feel.\n- Leave space: rests between phrases ARE the music.\n- Ad-libs carry equal emotional weight. Mark with (ad-lib).\n- Outro vamp MUST escalate — minimum 4 cycling lines.`;
  else if (genre === 'gospel') genreSpecificNote = `\n\nGOSPEL RULES:\n- Call-and-response: write Lead and Response. Format: "Lead line — (Response)".\n- Testimony arc: I WAS → God MOVED → NOW I AM.\n- Bridge is CLIMAX, not chorus. Write 4-8 vamp lines.\n- Outro vamp is 80% of emotional impact — never cut short.`;
  else if (genre === 'children') genreSpecificNote = `\n\nCHILDREN'S RULES:\n- Singability above all: max 8 words in hook, melody under 1 octave.\n- Repetition is a feature — chorus 3-4x minimum.\n- Embed motion cues: clap, stomp, jump, spin.\n- Never condescend — write UP to imagination.`;
  else if (genre === 'tvmusical') genreSpecificNote = `\n\nTV/MUSICAL RULES:\n- Every song has a DRAMATIC FUNCTION.\n- Characters sing because dialogue is insufficient.\n- "I want" structure in verse 1/chorus 1.\n- Reprise principle: same melody, changed lyrics = devastating.`;

  // Hook style
  // Defensive filter: leading-underscore keys are reserved for internal meta-
  // entries (e.g. _stacking_meta from a previous wave). They must never be
  // injected as a user-facing hook directive even if a client passes one.
  const resolvedHookStyle = (hookStyle && hookStyle !== 'auto' && !String(hookStyle).startsWith('_')) ? hookStyle : null;
  const hookNote = resolvedHookStyle && HOOK_STYLE_NOTES[resolvedHookStyle] ? `\n\n${HOOK_STYLE_NOTES[resolvedHookStyle]}` : '';

  // Blend — secondary genre + writing style influence (rewritten to inject the
  // BLEND_STYLE_BIBLE for writing styles + concrete sonic guidance).
  const blendNote = buildBlendNote(genre, blend, { graftGenre, graftSection, hookStyle });

  // Era map
  const eraMap = {
    classic: 'Classic (pre-1980) — analog warmth, real band, raw delivery',
    vintage: 'Vintage (1980–1999) — synth pads, drum machines, MTV-era hooks',
    modern: 'Modern (2000–2015) — polished, digital sheen, chart-ready',
    contemporary: 'Contemporary (2016–2022) — lo-fi textures, trap hi-hats, streaming dynamics',
    current: 'Current (2023–Now) — hyperpop edges, AI-era production, ultra-compressed'
  };
  const lengthMap = {
    short: 'Short (~2 min, ~2 verses + chorus)',
    medium: 'Medium (~3 min, standard structure)',
    long: 'Long (~4 min, full structure with bridge)',
    extended: 'Extended (~5+ min, full epic structure)'
  };

  const system = buildGenreAgentSystem(genre);

  // Section archetypes — genre-weighted + randomised every generation.
  // Each uses the genre's preferred list 70% of the time (biased toward most
  // canonical choice); 30% fully random for surprise / rule-breaking.
  const _gsd = GENRE_SECTION_DNA[genre] || {};
  const _ba  = pickWeightedArchetype(BRIDGE_ARCHETYPES,     _gsd.bridge?.preferred_bridge);
  const _oa  = pickWeightedArchetype(OUTRO_ARCHETYPES,      _gsd.bridge?.preferred_outro);
  const _v2a = pickWeightedArchetype(VERSE2_ARCHETYPES,     _gsd.bridge?.preferred_verse2);
  const _pca = pickWeightedArchetype(PRE_CHORUS_ARCHETYPES, _gsd.bridge?.preferred_prechorus);
  const _poa = pickWeightedArchetype(POST_CHORUS_ARCHETYPES,_gsd.bridge?.preferred_postchorus);
  // Wave 4h — intro + (optional) interlude archetypes. Intro fires every song.
  // Interlude fires probabilistically (~35% of songs) plus mandatory at
  // archival/conscious tiers — not every song needs an interlude, and forcing
  // one onto short-form / radio-tier songs degrades the listener experience.
  // Wave 4j — preferred lists now sourced from GENRE_INTRO_INTERLUDE_PREFS
  // (separate const so we don't have to edit 30+ GENRE_SECTION_DNA entries).
  const _giip = GENRE_INTRO_INTERLUDE_PREFS[genre] || {};
  const _ia  = pickWeightedArchetype(INTRO_ARCHETYPES,      _giip.intro);
  // Point-of-entry lens — rotates WHERE line 1 drops the listener in, to break
  // the domestic-default opening (kitchen / sink / window). Fires every song.
  // Staging pair — setting rolled first, entry lens drawn from what can coexist
  const _ltier = params.lyricTier;
  const _shouldInterlude = (_ltier === 'archival' || _ltier === 'conscious' || Math.random() < 0.35);
  const _intla = _shouldInterlude ? pickWeightedArchetype(INTERLUDE_ARCHETYPES, _giip.interlude) : null;

  // Hook structural variation (separate from delivery style — picked randomly)
  const _hookStructKeys = Object.keys(HOOK_STRUCTURE_NOTES).filter(k => k !== 'auto');
  const _hookStructKey  = _hookStructKeys[Math.floor(Math.random() * _hookStructKeys.length)];
  const _hookStructNote = HOOK_STRUCTURE_NOTES[_hookStructKey] || '';

  const _harmonicLine  = _gsd.bridge?.harmonic  ? `\nHarmonic approach: ${_gsd.bridge.harmonic}`  : '';
  const _counterLine   = _gsd.bridge?.counter   ? `\nCounter-melody role: ${_gsd.bridge.counter}` : '';
  const _examplesLine  = _gsd.bridge?.examples  ? `\nReal-world models: ${_gsd.bridge.examples}`  : '';

  const bridgeNote = _noBridgeTier ? '' : `\n\nBRIDGE ARCHITECTURE — "${_ba.name}" [${genreLabel}]:${_harmonicLine}${_counterLine}
Energy arc: ${_ba.energy} · Bars: ${_ba.bars}
Delivery: ${_ba.delivery}
Lyric approach: ${_ba.lyric}
Production: ${_ba.production}
Rule: ${_ba.rule}${_examplesLine}`;

  const outroNote = `\n\nOUTRO APPROACH — "${_oa.name}":
${_oa.rule}`;

  const verse2Note = `\n\nVERSE 2 STRATEGY — "${_v2a.name}":
${_v2a.rule}`;

  const preChorusNote = `\n\nPRE-CHORUS ARCHITECTURE — "${_pca.name}" [${genreLabel}]:
Energy arc: ${_pca.energy} · Bars: ${_pca.bars}
Delivery: ${_pca.delivery}
Lyric approach: ${_pca.lyric}
Production: ${_pca.production}
Rule: ${_pca.rule}`;

  const postChorusNote = `\n\nPOST-CHORUS / POWER PART — "${_poa.name}" [${genreLabel}]:
Energy arc: ${_poa.energy} · Bars: ${_poa.bars}
Delivery: ${_poa.delivery}
Lyric approach: ${_poa.lyric}
Production: ${_poa.production}
Rule: ${_poa.rule}`;

  // Wave 4h — INTRO + INTERLUDE directive notes
  const introNote = `\n\nINTRO APPROACH — "${_ia.name}":
${_ia.rule}
This sets the song's first 7 seconds — the make-or-break TikTok / Spotify / radio attention window.`;

  // Wave 4k — lyrical POINT OF ENTRY. Sits alongside the always-on FIRST LINE
  // RULE and pushes the opening off the domestic-establishing-shot default.
  const _staging = buildStagingPair();
  const openingImageNote = _staging.openingNote;
  // Wave 4r — staging dial. Fixes hour/place/season for the whole song so the
  // model cannot fall back to small-hours default staging on heavy topics.
  const settingNote = _staging.settingNote;
  const continuityNote = buildContinuityNote();

  // Wave 4l-4q — craft-directive layers. Each helper now returns a TAGGED
  // DIRECTIVE ARRAY; assembleCraft merges them through the guardrails
  // (dedupe / production-spine owner / mutex groups / budget) and returns the
  // concatenated block. Budget 4 for a solo song. The transplant (folk-hop or
  // reverse melodic-trap) fires deterministically when primary + blend genre
  // form a donor×host pair; direction depends on which genre is primary.
  const craftBlock = assembleCraft([
    buildFlowCraftNotes(genre),
    buildSignatureCraftNotes(genre, params.lyricTier),
    buildEraCraftNotes(genre),
    buildStyleCraftNotes(genre),
    buildRetroCraftNotes(genre),
    buildTransplantForPair(genre, blend && blend.genre2),
  ], { budget: 4 });

  const interludeNote = _intla ? `\n\nINTERLUDE — "${_intla.name}" (optional 8-16 bar mid-song detour, between verse 2 and bridge OR between bridge and final chorus):
${_intla.rule}
The interlude RESETS attention before the final chorus delivery. If unnatural for this song, omit it — don't force one in.` : '';

  const hookStructNote = _hookStructNote ? `\n\n${_hookStructNote}` : '';

  // ── Rhyme scheme injection ──────────────────────────────────────────────
  const _rhymePref = GENRE_RHYME_PREF[genre] || ['AABB','ABAB','Slant'];
  const _rhemeKey  = Math.random() < 0.7
    ? _rhymePref[Math.floor(Math.random() * _rhymePref.length)]
    : Object.keys(RHYME_SCHEMES)[Math.floor(Math.random() * Object.keys(RHYME_SCHEMES).length)];
  const rhymeNote  = `\n\nRHYME SCHEME: ${_rhemeKey}\n${RHYME_SCHEMES[_rhemeKey] || ''}`;

  const { eraVocNote, eraUndertoneNote } = _eraNotes(era, eraUndertone);

  // ── BREAK ONE RULE — pick a random outlier from this genre and grant
  //    explicit permission to commit to the same rule-break ────────────────
  let breakRuleNote = '';
  if (breakRule && genreOutliers && genreOutliers.length) {
    const _pick = genreOutliers[Math.floor(Math.random() * genreOutliers.length)];
    breakRuleNote = `\n\n🎲 BREAK ONE RULE — explicit permission granted:\n${_pick.song} broke "${_pick.rule}" → ${_pick.result}\nFind YOUR song's equivalent rule-break. Pick one ${genreLabel} convention and deliberately violate it for the same kind of payoff. The rule-break must be intentional, audible, and central to why this song lands. Do NOT just decorate — commit.`;
  }

  // ── CROSS-GENRE SECTION GRAFT — lift DNA + counter-melody from a
  //    secondary genre and apply it to ONE section only ────────────────────
  let graftNote = '';
  if (graftGenre && graftGenre !== genre && GENRE_BIBLE[graftGenre]) {
    const _g = GENRE_BIBLE[graftGenre];
    const _sec = ['verse','chorus','bridge'].includes(graftSection) ? graftSection : 'chorus';
    const _counter = _g.counter
      ? `Counter-melody for the grafted section: ${_g.counter.device} — ${_g.counter.does}`
      : '';
    const _keys = Array.isArray(_g.keys) && _g.keys.length
      ? `Keys to honor in the grafted ${_sec}: ${_g.keys.slice(0,2).join(' / ')}`
      : '';
    graftNote = `\n\n🧬 SECTION GRAFT — ${_sec.toUpperCase()} tinted with ${GENRE_LABELS[graftGenre]||graftGenre}:
The ${_sec} should carry ${GENRE_LABELS[graftGenre]||graftGenre} DNA: ${_g.dna || 'genre conventions apply'}
${_counter}
${_keys}
The rest of the song stays in ${genreLabel}. The graft is structural — the listener should feel a shift when the ${_sec} arrives. Do NOT just borrow a word or a tag; bend the melodic shape, cadence, and instrumentation cues of the ${_sec} toward the grafted genre.`;
  }

  const invertCounterNote = _invertCounterNote(genre, genreLabel, invertCounter);

  // ── Key psychology injection ────────────────────────────────────────────
  const _keyPsych = MUSIC_THEORY_BIBLE.keyPsychology;
  const _keyPool  = Object.keys(_keyPsych);
  const _chosenKey = _keyPool[Math.floor(Math.random() * _keyPool.length)];
  const _kp = _keyPsych[_chosenKey];
  const keyPsychNote = `\n\nSUGGESTED KEY PSYCHOLOGY: ${_chosenKey} — ${_kp.feel} Tension: ${_kp.tension}, Brightness: ${_kp.bright}/10. Use this key's emotional character to shape the production brief.`;

  // ── Modulation engine (Wave 6) — one organic key move per song, genre-tuned,
  //    tagged tension vs momentum. Auto-fires by genre frequency; defers when a
  //    key-moving hookStyle already owns the lift. Uses the suggested key above.
  const modulationNote = buildModulationNote({
    genre, mood, structStr, key: _chosenKey, hookStyle,
    freestyleMode, mode: (params.modulation || 'auto'),
  });

  const emotionalArcNote = _emotionalArcNote(emotionalArc);

  // ── Seed line injection ─────────────────────────────────────────────────
  const _cleanSeed = seedLine ? sanitizeInput(seedLine, 120) : '';
  const seedLineNote = _seedLineNote(_cleanSeed);

  // ── Syllable budget ─────────────────────────────────────────────────────
  const _sylBudget  = GENRE_SYLLABLE_BUDGETS[genre] || { verse:'8–13', chorus:'6–10', hook:'4–7', bridge:'6–10', prechorus:'6–9' };
  const _capNote    = _syllableCapNote(syllableCap);
  const syllableNote = `\n\nSYLLABLE BUDGET:\n- Hook (title/refrain line): ${_sylBudget.hook || '4–7'} syllables — keep it singable and memorable\n- Verse lines: ${_sylBudget.verse} syllables\n- Chorus lines: ${_sylBudget.chorus} syllables\n- Pre-chorus lines: ${_sylBudget.prechorus} syllables\n- Bridge lines: ${_sylBudget.bridge} syllables${_capNote}`;

  // ── Prince Method (melodic unity) ───────────────────────────────────────
  // AUTO-by-genre earworm lock — welds to the syllable budget above (defers
  // the chorus≤10 / verse 8-13 lines to {target} via the directive, additive).
  const princeMethodNote = buildPrinceMethodNote({
    genre, mood, structure, structStr, sylBudget: _sylBudget,
    hookStyle: resolvedHookStyle, freestyleMode, noBridgeTier: _noBridgeTier,
    mode: (params.melodicUnity || melodicUnity || 'auto'),
  });

  // ── Melodic Cliche bank (Wave 5q) — proven topline shapes for that tune ──
  // Independent 3-state lever (NOT chained to melodicUnity), but reads the same
  // gate signals so the two notes never contradict. LYRIC/topline directive.
  const melodicClicheNote = buildMelodicClicheNote(genre, mood, {
    structStr, hookStyle: resolvedHookStyle, freestyleMode,
    hasPreChorus: /\[Pre.?Chorus\]/i.test(String(structStr || '')),
    princeOctaveOrKeyMove: /Octave Jump|Final-Chorus Key Change/i.test(String(resolvedHookStyle || '')),
    mode: (params.melodicCliche || 'auto'),
  });

  // ── Production DNA — genre FX + mood overlay + aggression overlay + tier overlay ─
  // opts threads substyle + Tresillo (3-3-2) params so the groove cell travels
  // with PRODUCTION DNA (emitted from inside buildProductionNote).
  const productionNote = buildProductionNote(genre, mood, aggression, params.lyricTier, {
    substyle, bpm: params.bpm, tropicalPop: params.tropicalPop,
    tresillo: (params.tresillo || tresillo || 'auto'),
    tresilloVocal: (params.tresilloVocal || 'auto'),
  });

  // ── Anti-Drop (Wave 5q) — stripped-chorus ARRANGEMENT directive. Rides next
  // to productionNote (arrangement DNA), NOT the lyric/syllable rules. ────────
  const antiDropNote = buildAntiDropNote({
    genre, substyle, mood, structStr, hookStyle: resolvedHookStyle,
    princeActive: (MELODIC_UNITY_GENRES.has(genre) /* || relaxed */),
    freestyleMode, mode: (params.antiDrop || antiDrop || 'auto'),
  });

  // ── Melodic Bassline / Ostinato (Wave 5q) — "Billie Jean" arrangement
  // directive with a topline rider. Production cluster, NOT the lyric rules. ──
  const melodicBassNote = buildMelodicBassNote({
    genre, mood, structure, structStr, sylBudget: _sylBudget,
    hookStyle: resolvedHookStyle, bassOstinato: (params.bassOstinato || 'auto'),
  });

  // ── Wave 5r gate-result signals (derived from the notes computed above, since
  // those builders return '' when they no-op). There is NO drumIntroActive
  // boolean in this engine — the intro is archetype-based — so we cheaply detect
  // a drum-led intro from the picked INTRO archetype name (_ia) and let the
  // chorus-in-intro teaser COEXIST (drums lead, instrumental hook follows). ──
  const _drumLedIntro = /Drum-?Forward|Drop-?In|Counted-?In/i.test(String(_ia?.name || ''));
  const _princeActive    = princeMethodNote !== '';
  const _antiDropActive  = antiDropNote !== '';
  const _melodicBassActive = melodicBassNote !== '';
  const _clicheActive    = melodicClicheNote !== '';

  // ── Chorus-in-Intro (Wave 5r) — hook-forward teaser open. INTRO placement;
  // rides next to introNote. Composes with the archetype drum intro via
  // _drumLedIntro (forces instrumental teaser after the drum bars). ──
  const chorusIntroNote = buildChorusIntroNote({
    genre, structStr, substyle, freestyleMode,
    drumLedIntro: _drumLedIntro, antiDropActive: _antiDropActive,
    princeActive: _princeActive, mode: (params.chorusIntro || chorusIntro || 'auto'),
  });

  // ── One-Note Melody (Wave 5r) — static-pitch verse/pre-hook topline. LYRIC/
  // topline directive; rides next to princeMethodNote (stacks coherently). ──
  const oneNoteMelodyNote = buildOneNoteMelodyNote({
    genre, structStr, hookStyle: resolvedHookStyle, freestyleMode, substyle,
    princeActive: _princeActive, mode: (params.oneNoteMelody || oneNoteMelody || 'auto'),
  });

  // ── Carole King Interval-Emotion Map (Wave 5s) — melodic-DIRECTION directive.
  // LYRIC/topline cluster; rides next to princeMethodNote/oneNoteMelodyNote.
  // COMPOSES (does not duplicate): emotionalArcNote/EMOTIONAL_ARCS say WHERE the
  // peaks are; this says WHICH interval leaps there. Prince Method's twinned tune
  // uses these intervals AT its peaks. Octave-Jump hookStyle → octave = the peak. ──
  const intervalMapNote = buildIntervalMapNote({
    genre, mood, structure, structStr, arc: emotionalArc,
    princeActive: _princeActive, hookStyle: resolvedHookStyle, freestyleMode,
    mode: (params.intervalMap || intervalMap || 'auto'),
  });

  // ── Pop Drop (Wave 5r) — instrumental lead-melody post-chorus. STRUCTURE/
  // production directive; rides next to postChorusNote. Hard no-op when the
  // post-chorus archetype is already 'Hook Echo' (no double-emission). ──
  const popDropNote = buildPopDropNote({
    genre, structStr, hookStyle: resolvedHookStyle, substyle,
    postChorusName: _poa?.name, freestyleMode,
    princeActive: _princeActive, melodicBassActive: _melodicBassActive,
    clicheActive: _clicheActive, antiDropActive: _antiDropActive,
    mode: (params.popDrop || popDrop || 'auto'),
  });

  const dualPerspNote = _dualPerspNote(dualPerspective);

  // ── Pattern avoidance ───────────────────────────────────────────────────
  const avoidNote = avoidPatterns && avoidPatterns.length > 0
    ? `\n\nPATTERN AVOIDANCE: These opening lines were used recently — do NOT start any verse with similar phrasing or imagery: ${avoidPatterns.map(p => `"${p}"`).join(', ')}. Find a completely fresh entry point.`
    : '';
  // ── Hook-opener avoidance — mirrors verse-1 opener tracking but for hooks.
  // Stops the model from defaulting to the same chorus opening across the user's catalog.
  const avoidHookNote = _avoidHookNote(avoidHookPatterns);
  // ── Lyric phrase fingerprint — server-side history of distinctive lines from
  // this user's last ~30 generated lines. Stops cross-song verbatim/paraphrase repetition.
  const avoidPhrasesNote = avoidPhrases && avoidPhrases.length > 0
    ? `\n\nLYRIC FINGERPRINT (cross-song uniqueness — non-negotiable): These lines have appeared in this user's recent songs. Do NOT reuse them verbatim, do NOT paraphrase them with synonyms, do NOT rebuild the same image with different words. Treat them as exhausted territory — go somewhere new:\n${avoidPhrases.map((p, i) => `${i+1}. "${p}"`).join('\n')}\nThe entire reason a writer has a catalog is that each song stakes out fresh ground. If a topic genuinely demands one of these images, find a new angle on it (different POV, different time of day, different sensory detail) — never recycle the line itself.`
    : '';

// ── SUNO STYLE-PROMPT LAYER SPEC ───────────────────────────────────────
// Suno weights the FRONT of the style string most heavily, so the ORDER below
// is load-bearing, not cosmetic.
//
// The failure mode this replaces: a style prompt written as a spec sheet —
// "boom bap, drums, bass, piano, 88 BPM, male vocal, warm" — names the parts
// but describes none of them, and says nothing about what the song DOES.
// The model has to invent the arrangement. A style prompt that CHARACTERISES
// each element ("punchy crisp drums with hard kick and snappy snare" rather
// than "drums") and names section-level events ("stripped bridge with lone
// voice over the sample", "beat switch before the final hook") hands the model
// a blueprint instead.
//
// SONIQ already derives all of this — it was going into the ARRANGEMENT
// BLUEPRINT, which only the human reads. These layers route it into the string
// Suno actually receives. 800 chars is the ask against a 1,000-char box: the
// headroom exists to carry arrangement, not more adjectives.

  // ── Platform-specific instructions ─────────────────────────────────────
  const platformNote = _platformNote(platform);
  const _sunoSpec = buildSunoStyleSpec(platform);

  // ── Specificity self-check instruction ─────────────────────────────────
  const specificityNote = `\n\nSPECIFICITY MANDATE: After writing the lyrics, review every abstract or vague word. Replace "feel," "love," "pain," "heart," "tears" with concrete sensory images. "My heart aches" → "I'm pressing your old sweater to my face." "I feel lost" → "I've been driving the same block for an hour." Abstract words are placeholders — replace every one.`;

  const lyricCraftNote = buildLyricCraftNote(genre, mood, topic, substyle, blend && blend.genre2 ? String(blend.genre2).toLowerCase() : '');
  // Speed-gears auto-triggers when the user picks the gear-shift structure
  // or the mood signals escalation; hip-hop always gets the framework.
  const speedGearsExplicit = structure === 'gear_shift_escalation';
  const speedGearsNote = buildSpeedGearsNote(genre, mood, topic, speedGearsExplicit);
  const lyricTierNote = buildLyricTierNote(genre, params.lyricTier);
  const academicNote = buildAcademicFrameworkNote(genre, era);
  const edgeNote = buildEdgeNote(params.edgeMode, params.lyricTier, genre);
  const regionNote = buildRegionNote(genre, params.region);
  const velocityNote = buildEmotionalVelocityNote(genre, params.emotionalVelocity);

  const platinumNote = platinum ? buildTopTierNote(genre) : '';
  // Mood-gated ad-libs — applies to every genre. Sad songs lose hype tags
  // (skrrt/woo/let's go), party songs lose subdued tags (mmm/sigh), etc.
  const adlibNote = buildAdlibNote(genre, mood, substyle);
  const vocalStackNote = buildVocalStackNote(genre);
  // Lever #7 — vocal character descriptors (texture / character / performance / accent / era / postural / processing).
  // Picks the WHO of the voice and locks it into the Suno style prompt prefix + negative tag block.
  // params.vocalDescriptors shape: { texture, character, performance, accent, era, postural, processing, autoMode, negativeAdd }
  const _vocalDescStack = selectVocalDescriptors({
    genre, substyle, mood,
    sungHook: _wantsSungHook(params), allowAutotune: _wantsAutotune(params),
    lyrics: (topic || '') + ' ' + (params.seedLine || ''),
    overrides: (params.vocalDescriptors && typeof params.vocalDescriptors === 'object') ? params.vocalDescriptors : {},
    autoMode: !params.vocalDescriptors || params.vocalDescriptors.autoMode === true,
  });
  const vocalDescriptorNote = buildVocalDescriptorNote(_vocalDescStack);
  // Lever #9 — loop-anchor system. Locks an exact 5-9 syllable phrase into the
  // chorus so Suno's lyric parser hooks onto it. The brain owns transform
  // selection (genre/substyle/mood → loop style + Suno style prefix + placement
  // recipe). Caller passes only { phrase: string }; we validate + select here.
  // When phrase is absent/invalid, buildLoopAnchorNote returns '' so the
  // injection is a zero-op and the brain behaves identically to today.
  const _loopAnchorActive = !!(params.loopAnchor && params.loopAnchor.phrase);
  const loopAnchorNote = _loopAnchorActive
    ? buildLoopAnchorNote({ phrase: params.loopAnchor.phrase, genre, substyle, mood })
    : '';
  const _loopAnchorTransform = _loopAnchorActive
    ? selectAnchorTransform({ genre, substyle, mood })
    : null;
  // Lever #8 — surprise engine. Picks 1-4 human-attractor moves (drops, builds,
  // pauses, phone-call interjections, off-mic chatter, found-sound samples,
  // beat switches, key changes, vocal flips) that the LLM must embed in the
  // lyrics body. Auto mode picks from genre+mood+lyric-content; manual mode
  // honors params.surprise.userPicks.
  const _surpriseResult = selectSurpriseMoves({
    genre, mood, lyrics: (topic || '') + ' ' + (params.seedLine || ''),
    intensity:    (params.surprise && params.surprise.intensity)    || 'medium',
    userPicks:    (params.surprise && params.surprise.userPicks)    || [],
    userExcludes: (params.surprise && params.surprise.userExcludes) || [],
    autoMode:     !params.surprise || params.surprise.autoMode !== false,
  });
  const surpriseNote = buildSurpriseNote(_surpriseResult);

  // flow-song passes leanBrief:true → drop the heavy production-brief tail
  // (platform tips, structure/dopamine maps, theory, director notes,
  // countermelody, visual/video prompts). The 3 sections Flow surfaces
  // (Arrangement Blueprint, Vocal Direction, Sonic References) come BEFORE
  // this tail, so removing it lets them complete inside Flow's token budget
  // instead of being truncated. Write/Lucky leave leanBrief false → full tail.
  const _heavyBriefTail = leanBrief ? '' : `

PLATFORM TIPS:
[3 specific actionable tips for ${platform === 'udio' ? 'Udio' : platform === 'stable' ? 'Stable Audio' : 'Suno'}]

STRUCTURE MAP:
[Each section: bar count · energy level 1-10 · emotional job]

DOPAMINE MAP:
1. [Moment · What happens · Why the brain rewards it]
2. [Second peak]
3. [Third peak]

CHORD PROGRESSION:
BPM: [exact BPM]
Key: [e.g. A minor — reason in 5 words]
Time Signature: [e.g. 4/4]
[Each section: Section name → Roman numerals (letter names) · rhythm feel]

THEORY ANALYSIS:
SCALE: [specific scale or mode used]
KEY FEEL: [2 sentences on emotional intention]
OUTLIER CHORDS: [any non-diatonic chords and function]
VOICE LEADING: [most interesting voice-leading move]
TENSION RATING: [X/10 with description]
PROGRESSION ARCHETYPE: [which archetype and why]

DIRECTOR NOTES:
1. [Production decision specific to THIS song]
2. [tip 2]
3. [tip 3]
4. [tip 4]
5. [tip 5]${vocalStackNote}${loopAnchorNote}${surpriseNote}

COUNTERMELODY:
DEVICE: [specific counter-melodic instrument/voice]
WHAT IT DOES: [one sentence]
HOW TO PROMPT: [exact Suno/Udio phrase, under 60 chars]
SECTION MAP: [which sections and how it evolves]

VISUAL PROMPT:
[Write a single ready-to-paste image prompt for Midjourney, DALL-E or Firefly. ONE sentence: visual mood, setting, 2-3 key colors, art style. Under 200 chars. No faces, no text in image.]

VIDEO PROMPT:
[Write a single ready-to-paste video concept for Sora, Runway or Kling. ONE sentence: setting, visual action, camera movement, color grade, mood. Under 200 chars.]${buildSingerNotesInstruction(genre, genre==='hiphop')}`;

  // NOTE: describe the ENERGY, never name artists. Artist names here can bleed
  // into the generated SONG PROMPT and trip Suno's no-artist-name policy.
  const _aggrMap = {
    mellow: 'Mellow — laid-back, conversational, introspective energy throughout. No raised voices, no confrontation. Deliver emotion through restraint and precision. Intimate confessional register, close-mic and understated, reflective.',
    heat:   'Heat — elevated intensity, confrontational urgency in every bar. The verse should feel like it is building toward something that could explode. Menacing momentum, unapologetic swagger, every line has a point to prove.',
    rage:   'Rage — maximum aggression throughout. Every line hits like a threat or a demand. No softness, no hesitation — pure unfiltered force. Barked cadence, cold menace, uncontained fury.'
  };
  const aggressionNote = genre === 'hiphop' && _aggrMap[aggression] ? `\n\nAGGRESSION LEVEL — ${_aggrMap[aggression]}` : '';

  // Coach-driven rewrite directive — injected at the TOP of the prompt so the
  // model treats this as a fix-and-improve job, not a fresh-page generation.
  // The original lyrics + coach feedback are passed in; the model is told to
  // address every weakness identified, while preserving topic + intent.
  const coachRewriteNote = _coachRewriteNote(coachInstruction, originalLyrics);

  const prompt = `Write a complete, production-ready ${genreLabel} song at the highest possible level of craft.
${coachRewriteNote}${buildCraftFirewallNote()}${buildMetaphorBalanceNote()}${buildMetaphorPaletteNote(genre)}

Genre: ${genreLabel}
Topic: ${topic}
Mood: ${mood}
Vocal style: ${vocal}
Structure: ${structStr}${STRUCTURE_OPENING_HINTS[structure] ? '\n\n⚠ ' + STRUCTURE_OPENING_HINTS[structure] : ''}
Quality target: ${quality}
Era: ${eraMap[era] || eraMap.modern}
Song length: ${lengthMap[length] || lengthMap.medium}${substyleNote}${substyleSunoLock}${bibleNote}${counterNote}${outlierSongsNote}${theoryNote}${blendNote}${albumNote}${ageNote}${genreSpecificNote}${hookNote}${hookStructNote}${voiceNote}${emotionalArcNote}${seedLineNote}${openingImageNote}${settingNote}${continuityNote}${craftBlock}

SONGWRITING RULES:
- FIRST LINE RULE: The very first line of Verse 1 must drop immediately into a specific sensory image, action, or confession. No scene-setting, no "I remember when", no establishing shots. Earn attention in line 1. And avoid the domestic-default opening — do NOT start the song in a kitchen, by a sink, at a kitchen table, waking up in bed, on a couch, staring out a window, or looking in a mirror. If the story truly lives in a house, enter through a different room, a small action, a sound, or a body sensation — not the reflex establishing shot. Follow the OPENING IMAGE / POINT OF ENTRY lens above.
- Hook must arrive within 30 seconds
- Chorus lines: maximum 10 syllables each for singability
- Verse lines: 8-13 syllables, consistent within each verse
- Every line must be specific — no vague emotions, no clichés
- Use the Zeigarnik effect: leave one phrase slightly open-ended per chorus
- Dynamic contrast: verse energy should be noticeably lower than chorus
- The last chorus must feel bigger than the first
- GENRE PURITY: Every chorus MUST include at least one TYPE 3 production tag inline (e.g. [Build], [Drop], [Trap Hi-Hat], [Steel Guitar], [Choir], [808 Bass]) — these are NOT section headers, they are sonic DNA signals placed inside the lyric body to guide the AI platform's production. The SONG PROMPT Full prompt must use the same production vocabulary as these tags.
- NO EM DASHES: Never use em dashes (—) anywhere in the lyrics. End lines with a word, not a dash. For pauses use a comma or ellipsis (...). For connective phrasing use a comma. Em dashes break Suno's text parsing.${buildLengthBudgetNote(length)}${syllableNote}${princeMethodNote}${oneNoteMelodyNote}${intervalMapNote}${melodicClicheNote}${rhymeNote}${eraVocNote}${eraUndertoneNote}${breakRuleNote}${graftNote}${buildFeaturedGuestNote(featuredGuest)}${invertCounterNote}${_rhythmFeelNote(genre, swing, syllableDensity, southpaw)}${keyPsychNote}${modulationNote}${dualPerspNote}${avoidNote}${avoidHookNote}${avoidPhrasesNote}${specificityNote}${lyricCraftNote}${speedGearsNote}${lyricTierNote}${academicNote}${edgeNote}${regionNote}${velocityNote}${aggressionNote}${introNote}${chorusIntroNote}${preChorusNote}${bridgeNote}${verse2Note}${postChorusNote}${popDropNote}${interludeNote}${outroNote}${platinumNote}${adlibNote}${melodicBassNote}${productionNote}${antiDropNote}${vocalDescriptorNote}${freestyleSongLock}${(freestyleMode && offTheTopMode) ? OFF_THE_TOP_DIRECTIVE : ''}${buildProducerTemplateNote(producerTemplate)}${(viralMode && VIRAL_GENRE_WHITELIST.has(genre)) ? VIRAL_PRODUCER_DIRECTIVE : ''}${sampleHookMode ? SAMPLE_HOOK_DIRECTIVE : ''}${(() => { const n = buildGenreCraftNote(genre, genreCraft, mood, params.lyricTier); return n ? '\n\n' + n : ''; })()}${(() => { const n = buildPunchlineCraftNote(punchlineCraft, mood, params.lyricTier, { explicit: true }); return n ? '\n\n' + n : ''; })()}
- ${bracketInstructionServer(genre, bracketMode, substyle)}
- ${platformNote}

HOOK SELF-CHECK: After writing the chorus, verify: (1) Is the title or central phrase present? (2) Could a stranger hum this after one listen? (3) Does it say something specific, not generic? If any answer is no — rewrite the chorus before proceeding.

Respond with EXACTLY this format — use these exact headers, nothing else:

TITLE: [song title — if the title is in any language other than English, append an English translation in parentheses, e.g. "Calle Vacía (Empty Street)" or "夜の海 (Night Ocean)". English-only titles need no parenthetical.]

VERDICT: [one sentence on why this song will connect with listeners]

HOOK ISOLATION:
[Copy the chorus lyrics here ONLY — nothing else. This is the hook in isolation for quick review.]

LYRICS:
${_cleanSeed ? '\n(Instruction, never print this line: the seed line must appear verbatim, word-for-word, as the opening or closing line of your chorus: ' + _cleanSeed + ')\n' : ''}[Write the complete song lyrics using this exact bracket system — three types, each with a distinct job:

TYPE 1 — STRUCTURE (own line, opens every section — required):
[Intro] · [Verse 1] · [Pre-Chorus] · [Chorus] · [Bridge] · [Hook] · [Breakdown] · [Outro]

TYPE 2 — DELIVERY (own line immediately BEFORE the specific lyric line it affects):
[Whispered] · [Spoken] · [Falsetto] · [Screamed] · [Harmony] · [Ad-libs]

TYPE 3 — PRODUCTION DNA (placed inline inside the section body, ≥1 required per Chorus).
These are the lyric sheet's half of the style prompt — pick the ones this song actually uses:
  Instrument entries — [808 Bass] · [Trap Hi-Hat] · [Steel Guitar] · [Choir] · [Organ] · [Strings] · [Horns] · [Rhodes] · [Acoustic Guitar]
  Energy moves — [Build] · [Drop] · [Breakdown] · [Beat Switch] · [Half-Time] · [Double-Time] · [Modulation Up +1]
  Subtraction (the most under-used lever) — [Stripped] · [Drums Out] · [A Cappella] · [Solo Voice] · [Sparse]
  Sample / loop — [Sample Chop] · [Vocal Chop] · [New Sample] · [Filtered Loop] · [Loop Drops Out]
  Crowd & percussion — [Stomps] · [Claps] · [Crowd Chant] · [Group Shout] · [Finger Snaps]
  Ear candy / FX — [SFX] · [Riser] · [Impact Hit] · [Tape Stop] · [Reverse] · [Ambience]
A tag not on this list is fine if it names a real sound plainly — [Foghorn], [Ship Bell], [Rain] all read correctly.

PARENTHESES () = ad-libs and background vocal layers ONLY — never use () for structural or delivery purposes.
  Same line as a lyric = rhythmic pocket filler. Standalone line = spotlight ad-lib moment.

HIT CRAFT SHAPE — write it this way on the page: the LAST [Chorus] changes ONE word in its key line versus the earlier choruses; the hook holds one line sung straight to a specific "you" (write that line first, inside the chorus); the title is the chorus's first or last line; a verse-1 image returns in the bridge; the final lyric line echoes Verse 1's first line with the meaning turned.

Every word must earn its place. No bracket tag = that section does not exist.]

STYLE/LYRIC CONTRACT — the two halves of this output must describe the SAME record.
The SONG PROMPT below and the lyric sheet above are read by the same engine at the same time, and the generator runs with Variety pinned to 0 — meaning the style string is taken literally rather than reinterpreted. A promise made in one half and missing from the other is a direct contradiction, and it is the single most common reason a take comes back not sounding like the brief.

So, in both directions:
• Every SECTION MOVE named in the SONG PROMPT must appear as a bracket tag at the exact spot it happens in the lyrics. "Beat switch before the final hook" means a literal [Beat Switch] on its own line immediately before the final [Chorus]. "Stripped bridge with lone voice" means [Stripped] or [Solo Voice] inside [Bridge].
• Every EAR CANDY element must be tagged where it lands — at minimum on its first appearance. A foghorn in the style prompt means [Foghorn] in the intro.
• The HOOK ARRANGEMENT must be visible in the chorus body. If the hook is a crew chant with stomps and claps, the chorus carries [Crowd Chant], [Stomps], [Claps] — not just the word "chant" in the style string.
• Conversely: no bracket tag in the lyrics may describe a sound the SONG PROMPT never mentions. If the lyrics say [Organ], the style prompt names an organ.
• Use the SAME WORDS in both halves. "Chopped soul loop" in the style prompt pairs with [Sample Chop], not [Loop Edit]. Synonyms read as two different instructions.

SONG PROMPT:
⚠️ SUNO COMPLIANCE — MANDATORY: Every field below AND the Full prompt must contain ZERO artist names, band names, or "[Name] style" references. Suno's policy rejects prompts that name specific artists as potential impersonation. If the PRODUCTION LOCK above contains any artist name, STRIP IT OUT and replace with an equivalent descriptive phrase (era, region, production technique, vocal quality, genre lineage). Examples:
  BAD: "Drake style, Taylor Swift melodic vocal"
  GOOD: "intimate melodic pop vocal, auto-tuned conversational delivery"
  BAD: "Kendrick Lamar conscious trap, J Cole philosophical"
  GOOD: "philosophical trap, 808s under literary bars, dark minor-key piano"
  BAD: "E-40 Mac Dre Keak da Sneak vocabulary"
  GOOD: "Bay Area hyphy slang, Oakland scraper-bass vocabulary, hella-energy ad-libs"
⚠️ "LIVE" TRAP — NEVER use the bare word "live" to mean real/played instruments. Suno reads "live" as a LIVE AUDIENCE and adds crowd noise + echoey arena/outdoor reverb. For human-played instruments say "real", "organic", "acoustic", "human-played", "session", or "played not programmed" (e.g. "real drums", "organic drum kit", "session band"). ONLY use "live audience", "crowd", "crowd chant", "stadium crowd", or "concert crowd" when you ACTUALLY want audience/crowd sound behind the track. Same rule applies to bracket tags in the lyrics: [Real Drums] not [Live Drums]; reserve [Crowd Chant]/[Crowd Sings] for intentional crowd moments.
${_sunoSpec.fields}
${_sunoSpec.assembly}

PRODUCTION BRIEF:
CORE PROMPT:
[Exact copy of the Full prompt line above — ready to paste]

TEMPO & KEY:
[BPM range · Suggested key · Time signature · Feel]

ARRANGEMENT BLUEPRINT:
[Section by section: what instruments enter/drop, energy shifts]

VOCAL DIRECTION:
[Delivery style per section]

SONIC REFERENCES:
[3 production reference points — no artist names, describe the sonic feel]${_heavyBriefTail}`;

  return { system, prompt };
}

module.exports = { buildSongPrompt };
