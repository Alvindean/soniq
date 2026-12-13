/**
 * SONIQ Brain — Server-side songwriting intelligence
 * Contains all proprietary IP: genre data, music theory, prompt templates
 * NEVER expose this file or its contents to the client.
 *
 * The brain lives in the _brain-*.js parts, one job each (a data table or a
 * prompt builder). This facade loads every part in the original file order,
 * so every load-time patch runs, and keeps the public export list unchanged.
 */

const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { MUSIC_THEORY_BIBLE } = require('./_brain-music-theory');
require('./_brain-substyle-notes');
require('./_brain-substyle-suno');
require('./_brain-rap-adlibs-comedy');
require('./_brain-lyric-craft');
const { HIT_CRAFT_CORE_II, HIT_CRAFT_II_GENRE_LENS, HIT_CRAFT_II_LABELS } = require('./_brain-hit-craft-core');
const { HIT_CRAFT_GENRE_LENS } = require('./_brain-hit-craft-lens');
const { HIT_CRAFT_SUBSTYLE_TUNING, buildHitCraftLensNote, checkHitCraft } = require('./_brain-hit-craft-tuning');
require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote, buildPrinceMethodNote } = require('./_brain-prince-method');
const { INTERVAL_EMOTION_MAP, buildAntiDropNote, buildChorusIntroNote, buildIntervalMapNote, buildOneNoteMelodyNote } = require('./_brain-melody-moves');
const { buildMelodicBassNote, buildPopDropNote, buildTresilloNote } = require('./_brain-groove-moves');
const { CROSS_STYLE_METAPHOR_BORROWS, GENRE_METAPHOR_PALETTE, buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { MELODIC_CLICHE_BANK, buildMelodicClicheNote } = require('./_brain-melodic-cliches');
const { LYRIC_TIERS, TIER_ANCHORS, buildLyricTierNote } = require('./_brain-lyric-tiers');
const { EMOTIONAL_VELOCITY, GENRE_DEFAULT_VELOCITY, REGION_BIBLE, buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { EDGE_GENRE_PROFANITY_DEFAULTS, GENRE_ACADEMIA_MAP, MUSIC_ACADEMIA, buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { BLEND_STYLE_BIBLE, buildBlendNote } = require('./_brain-blend-structures');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { HOOK_STYLE_NOTES } = require('./_brain-agents-lucky');
require('./_brain-brackets-utils');
const { BRIDGE_ARCHETYPES, GENRE_INTRO_INTERLUDE_PREFS, GENRE_MODULATION_PREFS, INTERLUDE_ARCHETYPES, INTRO_ARCHETYPES, MODULATION_ARCHETYPES, OUTRO_ARCHETYPES, buildModulationNote } = require('./_brain-archetypes-sections');
const { CONTINUITY_PATTERNS, ENTRY_POINT_LENSES, ENTRY_SETTING_CONFLICTS, SETTING_LENSES, VERSE2_ARCHETYPES, buildContinuityNote, buildStagingPair, checkContinuity } = require('./_brain-staging');
require('./_brain-flow-craft');
require('./_brain-style-craft');
const { ERA_VOCABULARY, GENRE_RHYME_PREF, POST_CHORUS_ARCHETYPES, PRE_CHORUS_ARCHETYPES, RHYME_SCHEMES } = require('./_brain-archetypes-hooks');
const { ANTI_DROP_GENRES, CHORUS_INTRO_GENRES, EMOTIONAL_ARCS, GENRE_BASS_PROFILES, GENRE_SYLLABLE_BUDGETS, INTERVAL_MAP_GENRES, MELODIC_BASS_GENRES, MELODIC_CLICHE_GENRES, MELODIC_UNITY_GENRES, ONE_NOTE_MELODY_GENRES, POP_DROP_GENRES, POP_DROP_LEAD, TRESILLO_GENRES } = require('./_brain-genre-gates');
const { GENRE_FX_PROFILES, GENRE_PLUGIN_CHAINS, MASTERING_TARGETS, SUBSTYLE_FX_OVERRIDES } = require('./_brain-production-kb');
const { ADLIB_BIBLE, VOCAL_STACK_PROFILES } = require('./_brain-adlib-bible');
const { buildAdlibNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { GENRE_HIT_REFERENCES, PRODUCTION_ARCHETYPES, buildTopTierNote } = require('./_brain-hit-references');
require('./_brain-section-dna');
require('./_brain-song-helpers');
const { buildSongPrompt } = require('./_brain-song-prompt');
const { CROSSOVER_TAXONOMY, GENRE_SUBSTYLE_LISTS, buildCrossoverNote } = require('./_brain-crossover');
const { buildLuckyPrompt } = require('./_brain-lucky-prompt');
require('./_brain-punchline-craft');
require('./_brain-genre-craft-toolkits');
require('./_brain-rap-styles');
const { OFF_THE_TOP_DIRECTIVE, PRODUCER_TEMPLATES, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { SAMPLE_HOOK_DIRECTIVE, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { buildRapLabPrompt } = require('./_brain-rap-lab-prompt');
const { SYNC_BIBLE, VARIANT_PROMPTS, buildVariantPrompt } = require('./_brain-variants');
const { FEEDBACK_DIMENSIONS, buildEditPrompt, buildFeedbackPrompt } = require('./_brain-feedback-edit');
const { buildSongBlendPrompt } = require('./_brain-song-blend');
const { BREATH_PROFILES, BREATH_TECHNIQUES_10, buildProductionData, buildPromptIntelligence, buildSingerNotesInstruction } = require('./_brain-intelligence-breath');
const { MOOD_SUNO_MODIFIERS, SUNO_GEN_SETTINGS_BASE, SUNO_VARIETY_LOCK, SUNO_VARIETY_REASON, V6_VARIANT_DIRECTIVES, buildSunoSettings, buildV6EditDirective } = require('./_brain-suno-settings');
const { PHRASE_BANK, SINGLE_GENRE_WEIGHTS, SUBJECT_SEED, pickWeighted, rollFlipDial, rollGenreDial, rollSubjectDial } = require('./_brain-prism-dials');
const { buildMetaphorBank, rollMetaphorDial } = require('./_brain-prism-metaphor');
const { PHRASE_FLIP_STRATEGIES, buildPrismConcept, rollPhraseDial } = require('./_brain-prism-phrases');
const { _scorePrism } = require('./_brain-prism-score');
const { buildPrismSongPrompt } = require('./_brain-prism-song-prompt');
const { CAST_PRESETS, CONTRACT_MOVES, buildCastNote, checkCast, checkStyleLyricContract } = require('./_brain-contract-cast');
require('./_brain-homophones');
const { MOMENTUM_GENRE_LENS, buildCraftNotes, buildVariantWordplayNote, buildWordplayNote } = require('./_brain-craft-notes');
const { _withHitCraftClose } = require('./_brain-hit-craft-close');
const { PITCH_WRITER_SYSTEM, buildIdeaBriefs, buildPitchWriterPrompt, parsePitches, pitchToWrite } = require('./_brain-pitch-writer');
const { HIT_CRAFT_FINAL_CHECK, buildHitCraftFinalCheck } = require('./_brain-hit-craft-final');

module.exports = { buildIdeaBriefs, buildPitchWriterPrompt, parsePitches, pitchToWrite, PITCH_WRITER_SYSTEM, buildWordplayNote, buildVariantWordplayNote, buildCraftNotes, MOMENTUM_GENRE_LENS, buildSongPrompt: _withHitCraftClose(buildSongPrompt, a => a[0] && a[0].genre, { guest: true }), buildLuckyPrompt: _withHitCraftClose(buildLuckyPrompt, (a, r) => r.meta && r.meta.g1), buildRapLabPrompt: _withHitCraftClose(buildRapLabPrompt, () => 'hiphop'), buildHitCraftFinalCheck, buildEditPrompt, buildPromptIntelligence, GENRE_LABELS, GENRE_BIBLE, MUSIC_THEORY_BIBLE, SYNC_BIBLE, VARIANT_PROMPTS, buildVariantPrompt, FEEDBACK_DIMENSIONS, buildFeedbackPrompt, RHYME_SCHEMES, GENRE_RHYME_PREF, ERA_VOCABULARY, EMOTIONAL_ARCS, GENRE_SYLLABLE_BUDGETS, GENRE_FX_PROFILES, GENRE_PLUGIN_CHAINS, MASTERING_TARGETS, SUBSTYLE_FX_OVERRIDES, PRODUCTION_ARCHETYPES, buildProductionData, GENRE_HIT_REFERENCES, buildTopTierNote, ADLIB_BIBLE, VOCAL_STACK_PROFILES, buildAdlibNote, buildVocalStackNote , BREATH_TECHNIQUES_10, BREATH_PROFILES, buildSingerNotesInstruction, buildStagingPair, buildContinuityNote, checkContinuity, CONTINUITY_PATTERNS, checkStyleLyricContract, CONTRACT_MOVES, checkHitCraft, checkCast, buildCastNote, CAST_PRESETS, buildHitCraftLensNote, HIT_CRAFT_CORE_II, HIT_CRAFT_II_GENRE_LENS, HIT_CRAFT_II_LABELS, HIT_CRAFT_FINAL_CHECK, HIT_CRAFT_GENRE_LENS, HIT_CRAFT_SUBSTYLE_TUNING, ENTRY_SETTING_CONFLICTS, SETTING_LENSES, ENTRY_POINT_LENSES, buildSunoSettings, SUNO_GEN_SETTINGS_BASE, SUNO_VARIETY_LOCK, SUNO_VARIETY_REASON, buildV6EditDirective, V6_VARIANT_DIRECTIVES, MOOD_SUNO_MODIFIERS, LYRIC_TIERS, TIER_ANCHORS, buildLyricTierNote, MUSIC_ACADEMIA, GENRE_ACADEMIA_MAP, buildAcademicFrameworkNote, buildEdgeNote, REGION_BIBLE, buildRegionNote, BLEND_STYLE_BIBLE, buildBlendNote, EMOTIONAL_VELOCITY, GENRE_DEFAULT_VELOCITY, buildEmotionalVelocityNote,
  // Wave 4d / 4e / 4f / 4g / 4h / 4j additions (test/admin/inspection access)
  OFF_THE_TOP_DIRECTIVE, VIRAL_PRODUCER_DIRECTIVE, SAMPLE_HOOK_DIRECTIVE,
  PRODUCER_TEMPLATES, INTRO_ARCHETYPES, INTERLUDE_ARCHETYPES,
  CROSSOVER_TAXONOMY, buildCrossoverNote, buildProducerTemplateNote,
  VIRAL_GENRE_WHITELIST, EDGE_GENRE_PROFANITY_DEFAULTS, GENRE_SUBSTYLE_LISTS,
  GENRE_INTRO_INTERLUDE_PREFS, HOOK_STYLE_NOTES, BRIDGE_ARCHETYPES,
  OUTRO_ARCHETYPES, VERSE2_ARCHETYPES, PRE_CHORUS_ARCHETYPES, POST_CHORUS_ARCHETYPES,
  // Wave 4k addition
  buildMetaphorBalanceNote,
  // Wave 5p — Prince Method (melodic unity)
  buildPrinceMethodNote, MELODIC_UNITY_GENRES,
  // Wave 5q — Anti-Drop (stripped chorus)
  buildAntiDropNote, ANTI_DROP_GENRES,
  // Wave 5q — Melodic Cliche bank
  buildMelodicClicheNote, MELODIC_CLICHE_BANK, MELODIC_CLICHE_GENRES,
  // Wave 5q — Tresillo (3-3-2 rhythmic cell)
  buildTresilloNote, TRESILLO_GENRES,
  // Wave 5q — Melodic Bassline / Ostinato (Billie Jean Method)
  buildMelodicBassNote, MELODIC_BASS_GENRES, GENRE_BASS_PROFILES,
  // Wave 5r — Chorus-in-Intro (teaser open)
  buildChorusIntroNote, CHORUS_INTRO_GENRES,
  // Wave 5r — One-Note Melody (static-pitch topline)
  buildOneNoteMelodyNote, ONE_NOTE_MELODY_GENRES,
  // Wave 5r — Pop Drop (instrumental lead-melody post-chorus)
  buildPopDropNote, POP_DROP_GENRES, POP_DROP_LEAD,
  // Wave 5s — Carole King Interval-Emotion Map (melodic direction)
  buildIntervalMapNote, INTERVAL_EMOTION_MAP, INTERVAL_MAP_GENRES,
  // Wave 6 — cross-genre Modulation Engine (organic key changes: tension vs momentum)
  buildModulationNote, MODULATION_ARCHETYPES, GENRE_MODULATION_PREFS,
  // Wave 4l additions
  GENRE_METAPHOR_PALETTE, CROSS_STYLE_METAPHOR_BORROWS, buildMetaphorPaletteNote,
  // Wave 5 addition — two-song blend
  buildSongBlendPrompt: _withHitCraftClose(buildSongBlendPrompt, a => a[0] && a[0].songA && a[0].songA.genre),
  // Lever #7 — vocal character descriptors (re-exported for tests / debug)
  selectVocalDescriptors, buildVocalDescriptorNote,
  // Lever #8 — surprise / creativity engine
  selectSurpriseMoves, buildSurpriseNote,
  // PRISM — concept-first engine (inverse of Lucky). docs/PRISM-ENGINE-SPEC.md
  buildPrismConcept, buildPrismSongPrompt: _withHitCraftClose(buildPrismSongPrompt, a => a[0] && a[0].genre && a[0].genre.primary), rollGenreDial, rollSubjectDial, rollFlipDial,
  rollMetaphorDial, buildMetaphorBank, rollPhraseDial, PHRASE_BANK, PHRASE_FLIP_STRATEGIES,
  _scorePrism, pickWeighted, SUBJECT_SEED, SINGLE_GENRE_WEIGHTS };
