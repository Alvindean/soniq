// SONIQ Brain — buildSongPrompt input readers (one default per parameter, read in the original order). (A part of _brain.js, which exports everything.)

function _songCoreParams(params) {
  const {
    genre = 'pop',
    topic: rawTopic = '',
    mood: rawMood = 'Emotional',
    vocal: rawVocal = 'any',
    structure = 'standard',
    era = 'modern',
    length = 'medium',
    quality = 'high',
    theoryLevel = 'standard',
    mode = 'auto',
    substyle = '',
    hookStyle = 'auto'
  } = params;
  return { genre, rawTopic, rawMood, rawVocal, structure, era, length, quality, theoryLevel, mode, substyle, hookStyle };
}

function _songVoiceParams(params) {
  const {
    voice = {},
    albumTrack = null,
    blend = {},
    bracketMode = 'suno',
    ageGroup = '',
    emotionalArc = 'none',
    seedLine = '',
    syllableCap = 0,
    platform = 'suno',
    avoidPatterns = [],
    avoidHookPatterns = [],
    avoidPhrases = []
  } = params;
  return { voice, albumTrack, blend, bracketMode, ageGroup, emotionalArc, seedLine, syllableCap, platform, avoidPatterns, avoidHookPatterns, avoidPhrases };
}

function _songMelodyParams(params) {
  const {
    dualPerspective = false,
    platinum = false,
    freestyleMode = false,
    melodicUnity = 'auto',
    breakRule = false,
    eraUndertone = '',
    antiDrop = 'auto',
    tresillo = 'auto',   // Wave 5q — Anti-Drop (stripped chorus) + Tresillo (3-3-2)
    melodicCliche = 'auto',
    bassOstinato = 'auto', // Wave 5q — Melodic Cliche bank + Melodic Bassline ostinato
    chorusIntro = 'auto',
    oneNoteMelody = 'auto'
  } = params;
  return { dualPerspective, platinum, freestyleMode, melodicUnity, breakRule, eraUndertone, antiDrop, tresillo, melodicCliche, bassOstinato, chorusIntro, oneNoteMelody };
}

function _songModeParams(params) {
  const {
    popDrop = 'auto', // Wave 5r — Chorus-in-intro + One-note melody + Pop drop
    intervalMap = 'auto',          // Wave 5s — Carole King interval-emotion map (melodic direction)
    offTheTopMode = false,        // Wave 4d — Harry Mack improvisation overlay
    producerTemplate = '',         // Wave 4d — producer beat template
    viralMode = false,             // Wave 4e — Viral Producer Mode (genre-gated)
    sampleHookMode = false,        // Wave 4f — auto-extract sample phrase hook
    graftGenre = '',
    graftSection = 'chorus',
    invertCounter = false,
    featuredGuest = null,
    coachInstruction = '',
    originalLyrics = ''
  } = params;
  return { popDrop, intervalMap, offTheTopMode, producerTemplate, viralMode, sampleHookMode, graftGenre, graftSection, invertCounter, featuredGuest, coachInstruction, originalLyrics };
}

function _songCraftParams(params) {
  const {
    aggression = '',
    genreCraft = [],
    punchlineCraft = [],
    swing = 'genre_default',
    syllableDensity = 'auto',
    southpaw = false,
    leanBrief = false              // flow-song: emit only the 3 surfaced brief sections (Arrangement/Vocal/Sonic Refs), skip the heavy tail so the response fits Flow's tight token+time budget
  } = params;
  return { aggression, genreCraft, punchlineCraft, swing, syllableDensity, southpaw, leanBrief };
}

module.exports = { _songCoreParams, _songVoiceParams, _songMelodyParams, _songModeParams, _songCraftParams };
