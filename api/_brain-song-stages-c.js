// SONIQ Brain — buildSongPrompt stages: vocal, ad-lib, production and the production-brief tail text. (A part of _brain.js, which exports everything.)
const { buildPopDropNote } = require('./_brain-groove-moves');
const { _avoidHookNote, _coachRewriteNote, _dualPerspNote, _platformNote, _wantsAutotune, _wantsSungHook } = require('./_brain-song-helpers');
const { buildSunoStyleSpec } = require('./_brain-variants');
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildTopTierNote } = require('./_brain-hit-references');
const { buildAdlibNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildLoopAnchorNote, selectAnchorTransform } = require('./_loop_anchor');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { buildSingerNotesInstruction } = require('./_brain-intelligence-breath');

function _songStage19(c) {
  const { params, genre, substyle, freestyleMode, popDrop, structStr, resolvedHookStyle, _poa, _princeActive, _antiDropActive, _melodicBassActive, _clicheActive, dualPerspective, avoidPatterns, avoidHookPatterns, avoidPhrases } = c;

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
  return { popDropNote, dualPerspNote, avoidNote, avoidHookNote, avoidPhrasesNote };
}

function _songStage20(c) {
  const { platform } = c;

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
  return { platformNote, _sunoSpec, specificityNote };
}

function _songStage21(c) {
  const { genre, substyle, blend, topic, mood, structure, params, era, platinum } = c;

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
  return { lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, platinumNote, adlibNote, vocalStackNote };
}

function _songStage22(c) {
  const { params, genre, substyle, topic, mood } = c;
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
  return { vocalDescriptorNote, loopAnchorNote };
}

function _songStage23(c) {
  const { params, genre, topic, mood } = c;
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
  return { surpriseNote };
}

function _briefTailText1({ platform, vocalStackNote, loopAnchorNote, surpriseNote }) {
  return `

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

`;
}

function _briefTailText2({ genre }) {
  return `COUNTERMELODY:
DEVICE: [specific counter-melodic instrument/voice]
WHAT IT DOES: [one sentence]
HOW TO PROMPT: [exact Suno/Udio phrase, under 60 chars]
SECTION MAP: [which sections and how it evolves]

VISUAL PROMPT:
[Write a single ready-to-paste image prompt for Midjourney, DALL-E or Firefly. ONE sentence: visual mood, setting, 2-3 key colors, art style. Under 200 chars. No faces, no text in image.]

VIDEO PROMPT:
[Write a single ready-to-paste video concept for Sora, Runway or Kling. ONE sentence: setting, visual action, camera movement, color grade, mood. Under 200 chars.]${buildSingerNotesInstruction(genre, genre==='hiphop')}`;
}

function _songStage24(c) {
  const { genre, platform, leanBrief, vocalStackNote, loopAnchorNote, surpriseNote } = c;

  // flow-song passes leanBrief:true → drop the heavy production-brief tail
  // (platform tips, structure/dopamine maps, theory, director notes,
  // countermelody, visual/video prompts). The 3 sections Flow surfaces
  // (Arrangement Blueprint, Vocal Direction, Sonic References) come BEFORE
  // this tail, so removing it lets them complete inside Flow's token budget
  // instead of being truncated. Write/Lucky leave leanBrief false → full tail.
  const _heavyBriefTail = leanBrief ? '' : (_briefTailText1({ platform, vocalStackNote, loopAnchorNote, surpriseNote }) + _briefTailText2({ genre }));
  return { _heavyBriefTail };
}

function _songStage25(c) {
  const { genre, aggression, coachInstruction, originalLyrics } = c;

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
  return { aggressionNote, coachRewriteNote };
}

module.exports = { _songStage19, _songStage20, _songStage21, _songStage22, _songStage23, _songStage24, _songStage25 };
