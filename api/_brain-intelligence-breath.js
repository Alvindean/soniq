// SONIQ Brain — Prompt intelligence, production data and breath profiles. (A part of _brain.js, which exports everything.)
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { HOOK_STRUCTURE_NOTES } = require('./_brain-archetypes-hooks');
const { GENRE_FX_PROFILES, GENRE_PLUGIN_CHAINS, MASTERING_TARGETS, SUBSTYLE_FX_OVERRIDES } = require('./_brain-production-kb');
const { GENRE_SECTION_DNA } = require('./_brain-section-dna');

// ═══════════════════════════════════════════════════════════════════════════
// PROMPT INTELLIGENCE — Analyzes a generated song + score and returns
// specific, actionable suggestions to improve the NEXT generation.
// Baked into the server — returns structured advice the client can display.
// ═══════════════════════════════════════════════════════════════════════════

function _intelStage1(c) {
  const { params } = c;
  const {
    genre = 'pop',
    topic = '',
    mood = '',
    hookScore = 0,
    scoreBreakdown = {},
    title = '',
    verdict = '',
    structure = 'standard',
    lyrics = '',
  } = params || {};

  const genreLabel = GENRE_LABELS[genre] || genre;
  const gb = GENRE_BIBLE[genre] || GENRE_BIBLE.pop || {};
  const outliers = (gb.outliers || []);

  // Score dimension analysis
  // If no breakdown sent (client sends only hookScore), derive approximate dims
  // so suggestions are calibrated to quality rather than always firing all four.
  const hasDims = scoreBreakdown && (scoreBreakdown.lyricCraft || scoreBreakdown.hookStrength || scoreBreakdown.genreDNA || scoreBreakdown.structure);
  return { genre, topic, mood, hookScore, scoreBreakdown, genreLabel, gb, outliers, hasDims };
}

function _intelStage2(c) {
  const { hookScore, scoreBreakdown, hasDims } = c;
  let lyricCraft, structScore, genreDNA, hookStrength;
  if (hasDims) {
    ({ lyricCraft = 0, structure: structScore = 0, genreDNA = 0, hookStrength = 0 } = scoreBreakdown);
  } else {
    // Derive from overall hookScore (0-100 scale) with slight per-dimension jitter
    // so different tip types are suggested on different generations
    const base = Math.max(0, Math.min(100, hookScore));
    const jitter = () => (Math.random() - 0.5) * 20; // ±10 points of noise
    lyricCraft   = Math.round((base + jitter()) * 0.30); // max 30
    structScore  = Math.round((base + jitter()) * 0.25); // max 25
    genreDNA     = Math.round((base + jitter()) * 0.25); // max 25
    hookStrength = Math.round((base + jitter()) * 0.20); // max 20
  }
  const weakest = [
    { dim: 'Lyric Craft', score: lyricCraft, max: 30 },
    { dim: 'Structure', score: structScore, max: 25 },
    { dim: 'Genre DNA', score: genreDNA, max: 25 },
    { dim: 'Hook Strength', score: hookStrength, max: 20 },
  ].sort((a, b) => (a.score / a.max) - (b.score / b.max));

  const suggestions = [];
  return { lyricCraft, structScore, genreDNA, hookStrength, weakest, suggestions };
}

function _intelStage3(c) {
  const { genreLabel, lyricCraft, suggestions, hookStrength } = c;

  // --- LYRIC CRAFT suggestions ---
  if (lyricCraft < 22) {
    const lyricTips = [
      `Make the ${genreLabel} verse more specific — add a proper noun, a street address, a brand name, a clock time. Specificity creates universality.`,
      `Replace the weakest line in the chorus with an extended simile: "as [adjective] as [unexpected noun]" — the more surprising the comparison, the harder it lands.`,
      `Try writing verse 2 from the opposite point of view — the antagonist's perspective reveals what verse 1 couldn't say about the situation.`,
      `Use a callback structure: plant one specific image in verse 1, pay it off in the bridge with the same words but opposite meaning.`,
    ];
    suggestions.push({ type: 'lyric', priority: 1, tip: lyricTips[Math.floor(Math.random() * lyricTips.length)] });
  }

  // --- HOOK STRENGTH suggestions ---
  if (hookStrength < 16) {
    const hookStructKeys = Object.keys(HOOK_STRUCTURE_NOTES).filter(k => k !== 'auto');
    const randomHookStruct = hookStructKeys[Math.floor(Math.random() * hookStructKeys.length)];
    suggestions.push({
      type: 'hook',
      priority: hookStrength < 12 ? 1 : 2,
      tip: `Your hook needs more structural punch. Try the "${randomHookStruct}" approach: ${HOOK_STRUCTURE_NOTES[randomHookStruct]}`,
    });
  }
  return {};
}

function _intelStage4(c) {
  const { genre, genreLabel, structScore, suggestions } = c;

  // --- STRUCTURE suggestions ---
  if (structScore < 18) {
    const gsd = GENRE_SECTION_DNA[genre] || {};
    const preRef = (gsd.bridge?.preferred_prechorus || [])[0];
    const postRef = (gsd.bridge?.preferred_postchorus || [])[0];
    const structTips = [
      preRef && `Add a [Pre-Chorus] section using the "${preRef}" technique to build maximum tension before the hook drops.`,
      postRef && `Add a [Post-Chorus] "power part" using the "${postRef}" technique — this is where listeners replay the song.`,
      `Try the "${(gsd.bridge?.preferred_bridge || ['Confessional Drop'])[0]}" bridge archetype — it's the most resonant structural choice for ${genreLabel}.`,
      `Your verse 2 should use the "${(gsd.bridge?.preferred_verse2 || ['Deeper Specific'])[0]}" escalation strategy to avoid feeling like a copy of verse 1.`,
    ].filter(Boolean);
    if (structTips.length) suggestions.push({ type: 'structure', priority: structScore < 15 ? 1 : 2, tip: structTips[Math.floor(Math.random() * structTips.length)] });
  }
  return {};
}

function _intelStage5(c) {
  const { genreLabel, gb, outliers, genreDNA, suggestions, topic, mood, hookScore } = c;

  // --- GENRE DNA suggestions ---
  if (genreDNA < 18) {
    const genreKeys = gb.keys || [];
    const randomKey = genreKeys[Math.floor(Math.random() * genreKeys.length)];
    const outlierRef = outliers.length ? outliers[Math.floor(Math.random() * outliers.length)] : null;
    const dnaTips = [
      randomKey && `Apply this ${genreLabel} DNA rule: "${randomKey}"`,
      outlierRef && `Study how "${outlierRef.song}" broke the ${genreLabel} rule (${outlierRef.rule}) and got the result: ${outlierRef.result}. Consider a deliberate rule-break in your next version.`,
      `Your production prompt needs stronger ${genreLabel} genre signals. Add the genre-specific instruments, BPM range, and production texture that Suno needs to place this correctly.`,
    ].filter(Boolean);
    if (dnaTips.length) suggestions.push({ type: 'genre', priority: genreDNA < 15 ? 1 : 3, tip: dnaTips[Math.floor(Math.random() * dnaTips.length)] });
  }

  // --- TOPIC/MOOD suggestions based on score level ---
  if (hookScore < 70) {
    const topicSuggestions = [
      topic && `Narrow the topic further. Instead of "${topic}", try the most specific 5-minute moment within that experience — the phone call, the exact thing that was said, the last thing you saw before it changed.`,
      `Add a specific constraint to force creativity: write the song from inside a car, or set it at 3:47am, or limit the chorus to a single repeated metaphor.`,
      mood && `Push the mood to its extremes — if the mood is "${mood}", find the version that tips into its opposite in the bridge. Emotional complexity outperforms single-mood songs.`,
    ].filter(Boolean);
    if (topicSuggestions.length) suggestions.push({ type: 'topic', priority: 3, tip: topicSuggestions[Math.floor(Math.random() * topicSuggestions.length)] });
  }

  // Sort by priority, return top 3
  suggestions.sort((a, b) => a.priority - b.priority);
  return {};
}

function _intelStage6(c) {
  const { suggestions } = c;
  const top3 = suggestions.slice(0, 3);
  return { top3 };
}

function buildPromptIntelligence(params) {
  const c = { params };
  Object.assign(c, _intelStage1(c));
  Object.assign(c, _intelStage2(c));
  _intelStage3(c);
  _intelStage4(c);
  _intelStage5(c);
  Object.assign(c, _intelStage6(c));
  const { hookScore, genreLabel, weakest, top3 } = c;
  return {
    score: hookScore,
    weakestDimension: weakest[0]?.dim || null,
    suggestions: top3.map(s => ({ type: s.type, tip: s.tip })),
    genreLabel,
  };
}

function _prodDataStage1(c) {
  const { genre, substyle } = c;
  const baseFx = GENRE_FX_PROFILES[genre]  || {};
  // Merge substyle-specific FX overrides on top of genre default. The override
  // is a partial — only listed fields override; everything else inherits.
  // Two override formats supported:
  //   - object: standard partial override (merge)
  //   - string starting with "inherit-genre-but-add:": append-only (genre stays
  //     intact, substyle adds a note after — used when substyle keeps genre FX
  //     but layers ADDITIONAL character on top, e.g. Phonk).
  const ov = substyle && SUBSTYLE_FX_OVERRIDES[substyle];
  let fx = baseFx;
  let inheritNote = '';
  if (ov) {
    if (typeof ov === 'string' && ov.startsWith('inherit-genre-but-add:')) {
      inheritNote = ov.slice('inherit-genre-but-add:'.length).trim();
    } else if (typeof ov === 'object') {
      fx = Object.assign({}, baseFx, ov); // override fields where present
    }
  }
  const pl  = GENRE_PLUGIN_CHAINS[genre] || {};
  const mst = MASTERING_TARGETS[genre]  || {};
  return { fx, inheritNote, pl, mst };
}

function _prodDataStageResult(c) {
  const { substyle, fx, inheritNote, pl, mst } = c;
  return {
    fxChain: Object.keys(fx).length ? [
      fx.reverb        ? `REVERB: ${fx.reverb}`             : '',
      fx.delay         ? `DELAY: ${fx.delay}`               : '',
      fx.compression   ? `COMPRESSION: ${fx.compression}`   : '',
      fx.eq            ? `EQ: ${fx.eq}`                     : '',
      fx.sidechain     ? `SIDECHAIN: ${fx.sidechain}`       : '',
      fx.width         ? `SIGNATURE EFFECT: ${fx.width}`    : '',
      inheritNote      ? `SUBSTYLE OVERLAY (${substyle}): ${inheritNote}` : '',
    ].filter(Boolean).join('\n') : '',
    pluginToolkit: (pl.free || pl.paid) ? [
      pl.free ? `FREE: ${pl.free.join(', ')}` : '',
      pl.paid ? `PAID: ${pl.paid.join(', ')}` : '',
      `DAW TIP: Use the free alternatives first — master your signal chain before adding paid color.`,
    ].filter(Boolean).join('\n') : '',
    mixBlueprint: fx.width ? [
      `STEREO FIELD: ${fx.width}`,
      fx.sidechain ? `LEVEL HIERARCHY: Kick and bass centered and dominant; ${fx.sidechain}` : '',
      `BUS STRUCTURE: Drums bus → Vocal bus → Instrument bus → Master bus with gentle glue compression`,
      `SPECIAL TECHNIQUE: ${fx.compression || 'Standard VCA bus glue at 2-4 dB GR'}`,
    ].filter(Boolean).join('\n') : '',
    masteringTarget: mst.lufs ? [
      `LUFS: ${mst.lufs}`,
      `DYNAMIC RANGE: ${mst.dynamicRange || 'DR 8-10'}`,
      `BRIGHTNESS: ${mst.brightness || 'Natural'}`,
      `STEREO WIDTH: ${mst.stereoWidth || 'Moderate'}`,
      `NOTES: ${mst.notes || ''}`,
    ].filter(Boolean).join('\n') : '',
  };
}

function buildProductionData(genre, substyle) {
  const c = { genre, substyle };
  Object.assign(c, _prodDataStage1(c));
  return _prodDataStageResult(c);
}

const BREATH_TECHNIQUES_10 = [
  {id:'diaphragmatic',name:'Diaphragmatic Breath',cue:'Belly rises on inhale, chest stays still',when:'Before any phrase'},
  {id:'support',name:'Breath Support',cue:'Engage belly outward as you sing or rap',when:'Long notes, power phrases, big chorus lines'},
  {id:'quick_inhale',name:'Quick Catch Breath',cue:'Silent fast inhale through open throat',when:'Short gaps between lyric lines'},
  {id:'phrase_plan',name:'Phrase Planning',cue:'Mark breath spots before recording, never inhale mid-word',when:'Before every take'},
  {id:'release',name:'Controlled Release',cue:'Exhale slow and steady, do not dump air on first word',when:'Opening lines of every verse'},
  {id:'vowel_open',name:'Open Vowel Shaping',cue:'Drop jaw on A E O I U, let the vowel carry the note',when:'Hook phrases, long held notes'},
  {id:'rap_pocket',name:'Rap Pocket Breath',cue:'Inhale every 4th bar end, silent through open mouth',when:'Bars 4 8 12 are your windows in a 16-bar verse'},
  {id:'compression',name:'Compression Technique',cue:'Squeeze core gently during delivery',when:'Gospel shout, metal scream, belted chorus'},
  {id:'recovery',name:'Recovery Breath',cue:'Full slow inhale 4 counts after long or intense phrase',when:'Between takes and between intense sections'},
  {id:'resonance',name:'Resonance Placement',cue:'Feel vibration in chest or face, not your throat',when:'Every phrase, throat vibration means tension'},
];
const BREATH_PROFILES = {
  pop:       {priority:['phrase_plan','support','vowel_open','quick_inhale'],note:'Pop hooks demand breath efficiency. Mark inhales before every chorus line. Open vowels make hooks soar.'},
  hiphop:    {priority:['rap_pocket','quick_inhale','support','recovery'],note:'Rap pocket breathing: inhale every 4 bars. Bars 4, 8, 12, 16 are your windows. Missed breath = rushed delivery.'},
  rnb:       {priority:['support','vowel_open','diaphragmatic','resonance'],note:"R&B runs require full breath support. Never start a melisma on a half-breath, it will crack."},
  neosoul:   {priority:['diaphragmatic','support','recovery','resonance'],note:'Neo-soul breathes with the groove. Inhale off the beat, never on it.'},
  gospel:    {priority:['compression','support','quick_inhale','recovery'],note:'Gospel shouting demands core compression. Recovery breath after every bridge vamp, 4 counts in 4 out.'},
  rock:      {priority:['support','compression','quick_inhale','diaphragmatic'],note:'Rock delivery is physically demanding. Belly support prevents vocal strain.'},
  country:   {priority:['phrase_plan','support','vowel_open','diaphragmatic'],note:'Country storytelling lives in the long vowels. Open vowels, steady support.'},
  metal:     {priority:['compression','support','recovery','diaphragmatic'],note:'Metal screaming without core compression causes vocal damage. Recovery breath is mandatory.'},
  jazz:      {priority:['phrase_plan','diaphragmatic','resonance','release'],note:'Jazz phrasing breathes like conversation. Breath marks are as musical as the notes.'},
  blues:     {priority:['diaphragmatic','support','phrase_plan','resonance'],note:'Blues leaves space. The space after a phrase is a breath invitation, do not rush.'},
  folk:      {priority:['diaphragmatic','phrase_plan','release','resonance'],note:'Folk intimacy requires a relaxed open throat. Breathe from the belly and let go.'},
  ss:        {priority:['diaphragmatic','phrase_plan','resonance','release'],note:'Singer-songwriter delivery lives in the breath. Make it intentional, not desperate.'},
  reggae:    {priority:['diaphragmatic','support','quick_inhale','recovery'],note:'Reggae phrasing is laid-back, breath follows the one-drop, never fights it.'},
  afrobeats: {priority:['quick_inhale','rap_pocket','support','diaphragmatic'],note:'Call-and-response requires quick catch breaths in the response gaps.'},
  reggaeton: {priority:['rap_pocket','quick_inhale','support','release'],note:'Dembow flow requires rapid catch breaths. Breathe in the syncopated gaps.'},
  edm:       {priority:['phrase_plan','quick_inhale','support','release'],note:'EDM hooks are short and punchy. Full support on every drop line.'},
  latin:     {priority:['diaphragmatic','vowel_open','support','quick_inhale'],note:'Latin open vowels demand jaw freedom. Drop the jaw on every A and O.'},
  altrock:   {priority:['support','compression','quick_inhale','recovery'],note:'Alt-rock quiet-loud dynamic means breath must shift with the energy.'},
  punk:      {priority:['compression','support','quick_inhale','recovery'],note:'Punk is fast and aggressive. Core compression protects the voice.'},
  kpop:      {priority:['phrase_plan','support','vowel_open','recovery'],note:'K-pop precision requires pre-planned breath marks for every choreography line.'},
  parody:    {priority:['phrase_plan','support','quick_inhale','release'],note:'Comedy delivery needs steady breath. Breathe before the punchline, not during.'},
  comedy:    {priority:['phrase_plan','support','quick_inhale','release'],note:'Comic timing is breath timing. The pause before the punchline is a breath mark.'},
  children:  {priority:['diaphragmatic','vowel_open','support','release'],note:"Children's singing feels effortless when you breathe from the belly."},
  tvmusical: {priority:['support','compression','vowel_open','phrase_plan'],note:'Theatrical delivery demands full breath support. Mark breaths like an actor marks pauses.'},
  dancehall: {priority:['rap_pocket','quick_inhale','support','recovery'],note:'Dancehall toasting rides the riddim; catch breaths in the offbeat gaps, never on the one.'},
  amapiano:  {priority:['diaphragmatic','phrase_plan','support','quick_inhale'],note:'Amapiano breathes with the log-drum bounce; inhale off the beat and keep it relaxed.'},
  brazilian: {priority:['diaphragmatic','phrase_plan','resonance','release'],note:'Bossa/samba phrasing is conversational and soft; breathe like speaking and let phrases trail.'},
  bollywood: {priority:['support','diaphragmatic','vowel_open','resonance'],note:'Bollywood melisma demands full support; never start an antara run on a half-breath.'},
  arabesque: {priority:['support','diaphragmatic','resonance','phrase_plan'],note:'Arabesque mawwal cries are free-meter; plan the breath before each long quarter-tone bend.'},
  mandopop:  {priority:['phrase_plan','support','vowel_open','recovery'],note:'Mandopop precision wants pre-planned breath marks; keep the tone clean and unstrained.'},
};
function buildSingerNotesInstruction(genre, isRap) {
  const profile = BREATH_PROFILES[genre] || BREATH_PROFILES.pop;
  const gl = GENRE_LABELS[genre] || genre || 'this genre';
  const tt = BREATH_TECHNIQUES_10.filter(t => profile.priority.includes(t.id)).slice(0, 4);
  const lines = tt.map(t => '  * ' + t.name + ': ' + t.cue + ' -- ' + t.when).join('\\n');
  const r5 = isRap
    ? 'Rap rule: bars 4, 8, 12, 16 are your breath windows -- use all of them'
    : 'Studio rule: full belly breath before every new take -- reset the instrument';
  return "\\n\\nSINGER'S NOTES -- Breathwork for " + gl + ":\\n" +
    profile.note + "\\n\\nTOP TECHNIQUES FOR THIS SONG:\\n" + lines +
    "\\n\\nQUICK RULES:\\n" +
    "1. Never inhale mid-word -- always at phrase boundaries\\n" +
    "2. Mark breath spots before recording (breath) in the margins\\n" +
    "3. Recovery breath after any long or intense section: 4 counts in, 4 counts out\\n" +
    "4. Throat tension = wrong placement, redirect to chest or head resonance\\n" +
    "5. " + r5;
}

module.exports = { buildPromptIntelligence, buildProductionData, BREATH_TECHNIQUES_10, BREATH_PROFILES, buildSingerNotesInstruction };
