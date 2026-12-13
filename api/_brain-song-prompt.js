// SONIQ Brain — buildSongPrompt, the main song prompt: runs its stages (_brain-song-*.js) in order and fills the final prompt text. (A part of _brain.js, which exports everything.)
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { STRUCTURE_OPENING_HINTS } = require('./_brain-blend-structures');
const { buildLengthBudgetNote } = require('./_brain-adlib-notes');
const { SAMPLE_HOOK_DIRECTIVE, buildFeaturedGuestNote, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { _rhythmFeelNote } = require('./_brain-song-helpers');
const { OFF_THE_TOP_DIRECTIVE, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { buildGenreCraftNote } = require('./_brain-rap-styles');
const { buildPunchlineCraftNote } = require('./_brain-punchline-craft');
const { bracketInstructionServer } = require('./_brain-brackets-utils');
const { _songInputs, _songMoodVocalStructure, _songBibleAndOutliers, _songTheoryNote, _songSubstyleAndVoice, _songAlbumNote, _songAgeAndGenreNotes, _songHookAndBlend, _songSystemAndArchetypes, _songSectionNotes } = require('./_brain-song-stages-a');
const { _songIntroAndChorusNotes, _songSettingAndCraft, _songRhymeAndEraNotes, _songGraftAndKey, _songKeyArcAndSyllables, _songPrinceAndCliche, _songProductionAndBass, _songChorusIntro, _songMelodyShapeNotes } = require('./_brain-song-stages-b');
const { _songPopDropAndAvoids, _songPlatformAndSpecificity, _songLyricCraftNotes, _songVocalAndLoopAnchor, _songSurpriseNote, _songBriefTail, _songAggressionAndCoach } = require('./_brain-song-stages-c');

function _songBriefText({ genreLabel, coachRewriteNote, genre, topic, mood, vocal, structStr, structure, quality, eraMap, era, lengthMap, length, substyleNote, substyleSunoLock, bibleNote, counterNote, outlierSongsNote, theoryNote, blendNote, albumNote, ageNote, genreSpecificNote, hookNote, hookStructNote, voiceNote, emotionalArcNote, seedLineNote, openingImageNote, settingNote, continuityNote, craftBlock, syllableNote, princeMethodNote, oneNoteMelodyNote, intervalMapNote, melodicClicheNote, rhymeNote, eraVocNote, eraUndertoneNote, breakRuleNote, graftNote, featuredGuest, invertCounterNote, swing, syllableDensity, southpaw, keyPsychNote, modulationNote, dualPerspNote, avoidNote, avoidHookNote, avoidPhrasesNote, specificityNote, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, aggressionNote, introNote, chorusIntroNote, preChorusNote, bridgeNote, verse2Note, postChorusNote, popDropNote, interludeNote, outroNote, platinumNote, adlibNote, melodicBassNote, productionNote, antiDropNote, vocalDescriptorNote, freestyleSongLock, freestyleMode, offTheTopMode, producerTemplate, viralMode, sampleHookMode, bracketMode, substyle, platformNote, genreCraft, params, punchlineCraft }) {
  return `Write a complete, production-ready ${genreLabel} song at the highest possible level of craft.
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

`;
}

function _songCraftText({ _cleanSeed }) {
  return `HOOK ISOLATION:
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
`;
}

function _songCloseText({ _sunoSpec, _heavyBriefTail }) {
  return `• Every EAR CANDY element must be tagged where it lands — at minimum on its first appearance. A foghorn in the style prompt means [Foghorn] in the intro.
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
}

function _songPromptBody(c) {
  const { params, genre, structure, era, length, quality, substyle, bracketMode, freestyleMode, offTheTopMode, producerTemplate, viralMode, sampleHookMode, featuredGuest, genreCraft, punchlineCraft, swing, syllableDensity, southpaw, topic, mood, vocal, genreLabel, structStr, freestyleSongLock, bibleNote, counterNote, outlierSongsNote, theoryNote, substyleNote, substyleSunoLock, voiceNote, albumNote, ageNote, genreSpecificNote, hookNote, blendNote, eraMap, lengthMap, bridgeNote, outroNote, verse2Note, preChorusNote, postChorusNote, introNote, openingImageNote, settingNote, continuityNote, craftBlock, interludeNote, hookStructNote, rhymeNote, eraVocNote, eraUndertoneNote, breakRuleNote, graftNote, invertCounterNote, keyPsychNote, modulationNote, emotionalArcNote, _cleanSeed, seedLineNote, syllableNote, princeMethodNote, melodicClicheNote, productionNote, antiDropNote, melodicBassNote, chorusIntroNote, oneNoteMelodyNote, intervalMapNote, popDropNote, dualPerspNote, avoidNote, avoidHookNote, avoidPhrasesNote, platformNote, _sunoSpec, specificityNote, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, platinumNote, adlibNote, vocalDescriptorNote, _heavyBriefTail, aggressionNote, coachRewriteNote } = c;

  const prompt = (_songBriefText({ genreLabel, coachRewriteNote, genre, topic, mood, vocal, structStr, structure, quality, eraMap, era, lengthMap, length, substyleNote, substyleSunoLock, bibleNote, counterNote, outlierSongsNote, theoryNote, blendNote, albumNote, ageNote, genreSpecificNote, hookNote, hookStructNote, voiceNote, emotionalArcNote, seedLineNote, openingImageNote, settingNote, continuityNote, craftBlock, syllableNote, princeMethodNote, oneNoteMelodyNote, intervalMapNote, melodicClicheNote, rhymeNote, eraVocNote, eraUndertoneNote, breakRuleNote, graftNote, featuredGuest, invertCounterNote, swing, syllableDensity, southpaw, keyPsychNote, modulationNote, dualPerspNote, avoidNote, avoidHookNote, avoidPhrasesNote, specificityNote, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, aggressionNote, introNote, chorusIntroNote, preChorusNote, bridgeNote, verse2Note, postChorusNote, popDropNote, interludeNote, outroNote, platinumNote, adlibNote, melodicBassNote, productionNote, antiDropNote, vocalDescriptorNote, freestyleSongLock, freestyleMode, offTheTopMode, producerTemplate, viralMode, sampleHookMode, bracketMode, substyle, platformNote, genreCraft, params, punchlineCraft }) + _songCraftText({ _cleanSeed }) + _songCloseText({ _sunoSpec, _heavyBriefTail }));
  return { prompt };
}

function buildSongPrompt(params) {
  const c = { params };
  Object.assign(c, _songInputs(c));
  Object.assign(c, _songMoodVocalStructure(c));
  Object.assign(c, _songBibleAndOutliers(c));
  Object.assign(c, _songTheoryNote(c));
  Object.assign(c, _songSubstyleAndVoice(c));
  Object.assign(c, _songAlbumNote(c));
  Object.assign(c, _songAgeAndGenreNotes(c));
  Object.assign(c, _songHookAndBlend(c));
  Object.assign(c, _songSystemAndArchetypes(c));
  Object.assign(c, _songSectionNotes(c));
  Object.assign(c, _songIntroAndChorusNotes(c));
  Object.assign(c, _songSettingAndCraft(c));
  Object.assign(c, _songRhymeAndEraNotes(c));
  Object.assign(c, _songGraftAndKey(c));
  Object.assign(c, _songKeyArcAndSyllables(c));
  Object.assign(c, _songPrinceAndCliche(c));
  Object.assign(c, _songProductionAndBass(c));
  Object.assign(c, _songChorusIntro(c));
  Object.assign(c, _songMelodyShapeNotes(c));
  Object.assign(c, _songPopDropAndAvoids(c));
  Object.assign(c, _songPlatformAndSpecificity(c));
  Object.assign(c, _songLyricCraftNotes(c));
  Object.assign(c, _songVocalAndLoopAnchor(c));
  Object.assign(c, _songSurpriseNote(c));
  Object.assign(c, _songBriefTail(c));
  Object.assign(c, _songAggressionAndCoach(c));
  Object.assign(c, _songPromptBody(c));
  const { system, prompt } = c;
  return { system, prompt };
}

module.exports = { buildSongPrompt };
