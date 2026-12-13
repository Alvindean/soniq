// SONIQ Brain — buildSongPrompt stages: structure, genre bible, theory, substyle, voice, age and genre rules. (A part of _brain.js, which exports everything.)
const { AGE_GROUPS, sanitizeInput } = require('./_brain-brackets-utils');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { LENGTH_BUDGETS } = require('./_brain-adlib-notes');
const { STRUCTURES, buildBlendNote } = require('./_brain-blend-structures');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { MUSIC_THEORY_BIBLE } = require('./_brain-music-theory');
const { SUBSTYLE_NOTES } = require('./_brain-substyle-notes');
const { SUBSTYLE_SUNO } = require('./_brain-substyle-suno');
const { HOOK_STYLE_NOTES, buildGenreAgentSystem } = require('./_brain-agents-lucky');
const { GENRE_SECTION_DNA } = require('./_brain-section-dna');
const { pickWeightedArchetype } = require('./_brain-song-helpers');
const { BRIDGE_ARCHETYPES, GENRE_INTRO_INTERLUDE_PREFS, INTERLUDE_ARCHETYPES, INTRO_ARCHETYPES, OUTRO_ARCHETYPES } = require('./_brain-archetypes-sections');
const { VERSE2_ARCHETYPES } = require('./_brain-staging');
const { HOOK_STRUCTURE_NOTES, POST_CHORUS_ARCHETYPES, PRE_CHORUS_ARCHETYPES } = require('./_brain-archetypes-hooks');
const { _songCoreParams, _songVoiceParams, _songMelodyParams, _songModeParams, _songCraftParams } = require('./_brain-song-params');

function _songInputs(c) {
  const { params } = c;
  const { genre, rawTopic, rawMood, rawVocal, structure, era, length, quality, theoryLevel, mode, substyle, hookStyle, voice, albumTrack, blend, bracketMode, ageGroup, emotionalArc, seedLine, syllableCap, platform, avoidPatterns, avoidHookPatterns, avoidPhrases, dualPerspective, platinum, freestyleMode, melodicUnity, breakRule, eraUndertone, antiDrop, tresillo, chorusIntro, oneNoteMelody, popDrop, intervalMap, offTheTopMode, producerTemplate, viralMode, sampleHookMode, graftGenre, graftSection, invertCounter, featuredGuest, coachInstruction, originalLyrics, aggression, genreCraft, punchlineCraft, swing, syllableDensity, southpaw, leanBrief } = { ..._songCoreParams(params), ..._songVoiceParams(params), ..._songMelodyParams(params), ..._songModeParams(params), ..._songCraftParams(params) };

  const topic = sanitizeInput(rawTopic);
  return { genre, rawMood, rawVocal, structure, era, length, quality, theoryLevel, mode, substyle, hookStyle, voice, albumTrack, blend, bracketMode, ageGroup, emotionalArc, seedLine, syllableCap, platform, avoidPatterns, avoidHookPatterns, avoidPhrases, dualPerspective, platinum, freestyleMode, melodicUnity, breakRule, eraUndertone, antiDrop, tresillo, chorusIntro, oneNoteMelody, popDrop, intervalMap, offTheTopMode, producerTemplate, viralMode, sampleHookMode, graftGenre, graftSection, invertCounter, featuredGuest, coachInstruction, originalLyrics, aggression, genreCraft, punchlineCraft, swing, syllableDensity, southpaw, leanBrief, topic };
}

function _songMoodVocalStructure(c) {
  const { rawMood, rawVocal, genre, length, structure, freestyleMode } = c;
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
  return { mood, vocal, genreLabel, _noBridgeTier, structStr };
}

function _songBibleAndOutliers(c) {
  const { freestyleMode, genre, genreLabel, mode } = c;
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
  return { freestyleSongLock, bibleNote, counterNote, genreOutliers, outlierSongsNote, modeDef, genreScales };
}

// Music theory context: scale palette, mode, harmony level and outlier chords.
function _songTheoryNote(c) {
  const { genre, theoryLevel, genreLabel, modeDef, genreScales } = c;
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
  return { theoryNote };
}

// Substyle writing + Suno production lock, and the artist voice profile.
function _songSubstyleAndVoice(c) {
  const { substyle, voice, genre } = c;
  const substyleDetail = substyle && SUBSTYLE_NOTES[substyle] ? `\n${SUBSTYLE_NOTES[substyle]}` : '';
  const substyleNote = substyle ? `\nSub-style: ${substyle} — write flow, density, and aesthetic accordingly.${substyleDetail}` : '';
  const substyleSunoTag = substyle && SUBSTYLE_SUNO[substyle] ? SUBSTYLE_SUNO[substyle] : null;
  const substyleSunoLock = substyleSunoTag ? `\n\n⚠️ PRODUCTION LOCK — ${substyle}: The SONG PROMPT Full prompt MUST contain these exact production tags: "${substyleSunoTag}" — do NOT substitute generic ${genre} production tags.` : '';

  // Voice profile
  const voiceNote = (voice.name || voice.influences || voice.forbidden)
    ? `\n\nARTIST VOICE: ${voice.name ? `Write as ${voice.name}.` : ''} ${voice.influences ? `Lyric influences: ${voice.influences}.` : ''} ${voice.forbidden ? `NEVER use these phrases: ${voice.forbidden}.` : ''}`
    : '';
  return { substyleNote, substyleSunoLock, voiceNote };
}

function _songAlbumNote(c) {
  const { albumTrack } = c;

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
  return { albumNote };
}

function _songAgeAndGenreNotes(c) {
  const { ageGroup, genre } = c;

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
  return { ageNote, genreSpecificNote };
}

function _songHookAndBlend(c) {
  const { hookStyle, genre, blend, graftGenre, graftSection } = c;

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
  return { resolvedHookStyle, hookNote, blendNote, eraMap, lengthMap };
}

function _songSystemAndArchetypes(c) {
  const { genre, params } = c;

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
  return { system, _gsd, _ba, _oa, _v2a, _pca, _poa, _ia, _intla };
}

function _songSectionNotes(c) {
  const { _gsd, genreLabel, _noBridgeTier, _ba, _oa, _v2a } = c;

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
  return { _hookStructNote, bridgeNote, outroNote, verse2Note };
}

module.exports = { _songInputs, _songMoodVocalStructure, _songBibleAndOutliers, _songTheoryNote, _songSubstyleAndVoice, _songAlbumNote, _songAgeAndGenreNotes, _songHookAndBlend, _songSystemAndArchetypes, _songSectionNotes };
