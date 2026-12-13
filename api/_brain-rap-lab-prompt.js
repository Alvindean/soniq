// SONIQ Brain — buildRapLabPrompt — the Rap Lab prompt. (A part of _brain.js, which exports everything.)
const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { SUBSTYLE_SUNO } = require('./_brain-substyle-suno');
const { RAP_STYLE_ADLIBS } = require('./_brain-rap-adlibs-comedy');
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { STRUCTURES, STRUCTURE_OPENING_HINTS } = require('./_brain-blend-structures');
const { GENRE_SUNO_BRACKETS, HOOK_STYLE_NOTES } = require('./_brain-agents-lucky');
const { bracketInstructionServer, sanitizeInput } = require('./_brain-brackets-utils');
const { buildContinuityNote, buildStagingPair } = require('./_brain-staging');
const { buildEraCraftNotes, buildFlowCraftNotes, buildSignatureCraftNotes, buildStyleCraftNotes } = require('./_brain-flow-craft');
const { assembleCraft, buildRetroCraftNotes } = require('./_brain-style-craft');
const { buildProductionNote } = require('./_brain-production-kb');
const { buildAdlibNote, buildLengthBudgetNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { buildTopTierNote } = require('./_brain-hit-references');
const { _coachRewriteNote, _wantsAutotune, _wantsSungHook } = require('./_brain-song-helpers');
const { buildPunchlineCraftNote } = require('./_brain-punchline-craft');
const { DENSITY_NOTES, FLOW_NOTES, PERSONA_NOTES, RAP_STYLES, RHYME_NOTES, VOCAB_NOTES } = require('./_brain-rap-styles');
const { OFF_THE_TOP_DIRECTIVE, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { SAMPLE_HOOK_DIRECTIVE, _rapLabSharedSettingsNote, buildFeaturedGuestNote, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { buildSingerNotesInstruction } = require('./_brain-intelligence-breath');

function _rapLabStage1(c) {
  const { params } = c;
  const {
    genre = 'hiphop',
    topic: rawTopic = 'the streets',
    mood: rawMood = 'Defiant',
    vocal: rawVocal = 'Auto-Tune / Melodic trap',
    structure = 'standard',
    quality = 'radio-ready',
    era = 'current',
    rapStyle = 'trap',
    rapDimensions = {},
    hookStyle = 'auto',
    freestyleMode = false,
    offTheTopMode = false,        // Wave 4d — Harry Mack improvisation overlay
    producerTemplate = '',         // Wave 4d — Swizz Beatz / Hit-Boy / etc. beat template
    viralMode = false,             // Wave 4e — Viral Producer Mode (TikTok-ready hook architecture)
    sampleHookMode = false,        // Wave 4f — auto-extract sample phrase hook
    barSwitch = 0,
    breakRule = false,
    length = 'medium',
    punchlineCraft = [],
    featuredGuest = null
  } = params || {};

  const topic = sanitizeInput(rawTopic);
  const mood = sanitizeInput(rawMood);
  const vocal = sanitizeInput(rawVocal);
  return { structure, quality, rapStyle, rapDimensions, hookStyle, freestyleMode, offTheTopMode, producerTemplate, viralMode, sampleHookMode, barSwitch, breakRule, length, punchlineCraft, featuredGuest, topic, mood, vocal };
}

function _rapLabStage2(c) {
  const { rapStyle } = c;

  // Frontend sends underscore keys (g_funk, boom_bap); backend uses hyphen keys (g-funk, boom-bap).
  const RAP_STYLE_MAP = {
    'lyrical-conscious': 'conscious',
    'melodic-rap':       'mumble',
    'old-school':        'boom-bap',
    'midwest':           'midwest-soul',
    'drill-uk':          'drill',
    'afro-rap':          'afro-trap',
    'post-algorithm':    'cyber-rap',
    'neo-phonetic':      'mumble',
    'climate-rap':       'conscious',
    'ai-native':         'cyber-rap',
    'mosaic-flow':       'alt-rap',
    'golden-era-2':      'neo-boom-bap',
    'analog-melodic':    'trap-soul',
    'conscious-trap':    'conscious-trap',
    'afro-boom-bap':     'neo-boom-bap',
    'jazz-rap-revival':  'jazz-rap',
    'phonk':             'phonk-rap',
    'anthem-rap':        'anthem-rap',
    'hustle-grind':      'hustle-grind-rap',
    'hyphy-rap':         'hyphy',
    'latin-rap':         'latin-urbano'
  };
  const normalizedId = (rapStyle || 'trap').replace(/_/g, '-');
  return { RAP_STYLE_MAP, normalizedId };
}

function _rapLabStage3(c) {
  const { RAP_STYLE_MAP, normalizedId, rapDimensions } = c;
  const backendId    = RAP_STYLE_MAP[normalizedId] || normalizedId;
  const style = RAP_STYLES[backendId] || RAP_STYLES.trap;
  const flowArr = Array.isArray(rapDimensions.flow)
    ? rapDimensions.flow
    : [rapDimensions.flow || style.defaults.flow];
  const rhymeArr = Array.isArray(rapDimensions.rhymeArch)
    ? rapDimensions.rhymeArch
    : [rapDimensions.rhymeArch || style.defaults.rhymeArch];
  const dims = {
    flow:          flowArr,
    rhymeArch:     rhymeArr,
    density:       Array.isArray(rapDimensions.density)
                     ? rapDimensions.density.filter(Boolean)
                     : [rapDimensions.density || style.defaults.density],
    vocabRegister: Array.isArray(rapDimensions.vocabRegister)
                     ? rapDimensions.vocabRegister.filter(Boolean)
                     : [rapDimensions.vocabRegister || style.defaults.vocabRegister],
    persona:       Array.isArray(rapDimensions.persona)
                     ? rapDimensions.persona.filter(Boolean)
                     : [rapDimensions.persona || style.defaults.persona]
  };
  // Guarantee at least one entry per dimension (fallback to style default)
  if (!dims.density.length)       dims.density       = [style.defaults.density];
  if (!dims.vocabRegister.length) dims.vocabRegister = [style.defaults.vocabRegister];
  if (!dims.persona.length)       dims.persona       = [style.defaults.persona];
  return { backendId, style, dims };
}

function _rapLabStage4(c) {
  const { structure, freestyleMode, hookStyle, style } = c;

  // FREESTYLE MODE — hard structural override: no hook, no chorus, just bars.
  // Replaces the genre/STRUCTURES default with a verses-only spine and forces
  // the bracket instruction to a stripped set later in the prompt.
  const structStr = freestyleMode
    ? '[Intro | 4-8 bars beat] → [Verse 1 | continuous bars, no hook] → [Verse 2 | continuous bars, no hook] → [Verse 3 | continuous bars, no hook] → [Outro | bars trail off]'
    : (STRUCTURES[structure] || STRUCTURES.standard);
  // Defensive filter: leading-underscore keys are reserved for internal meta-entries
  const _safeHookStyle = (hookStyle && !String(hookStyle).startsWith('_')) ? hookStyle : null;
  const hookNote = freestyleMode ? '' : (_safeHookStyle && HOOK_STYLE_NOTES[_safeHookStyle] || '');
  const brackets = GENRE_SUNO_BRACKETS.hiphop;
  const rapSubSunoTag = SUBSTYLE_SUNO[style.label] || null;
  const rapSubSunoLock = rapSubSunoTag ? `\n\n⚠️ PRODUCTION LOCK — ${style.label}: SONG PROMPT MUST contain: "${rapSubSunoTag}" — do NOT use generic trap production tags.` : '';
  const rapAdlibs = RAP_STYLE_ADLIBS[style.label] || null;
  // Ad-lib density rotates per generation so alternate takes diverge and no
  // song comes out wall-to-wall vernacular. Homage, not costume — see below.
  const _adr = Math.random();
  const _adlibMode = _adr < 0.30
    ? { label: 'BARE', rule: 'Use NONE, or at most ONE ad-lib in the entire song. Let the bars stand naked. Silence is a confident choice — a strong verse needs no decoration.' }
    : _adr < 0.75
    ? { label: 'LIGHT', rule: 'Use ad-libs SPARINGLY — 0 to 2 across a whole verse, and only where one genuinely lands in the pocket. Most lines carry none. Never every line, never every section.' }
    : { label: 'SEASONED', rule: 'Use ad-libs as light texture — up to 2 or 3 per verse where they punctuate naturally, with bare lines between them. Seasoning, not a coating.' };
  const rapAdlibLock = rapAdlibs ? `\n\n🎤 AD-LIB PALETTE — ${style.label} (regional/era vernacular you MAY draw from — a menu, never a checklist):\n  ${rapAdlibs.join('  ·  ')}\n\nAD-LIB PHILOSOPHY — homage, not costume:\n- DENSITY THIS TAKE (${_adlibMode.label}): ${_adlibMode.rule}\n- The vernacular is a NOD to the lineage, not a reconstruction of it. One well-placed regional word beats five stacked signatures.\n- NEVER turn an artist's signature into a recurring tag. A Memphis / Phonk track does NOT need "triple six" or "three six" chants to sound Memphis, and NO style needs "you dig" (or any single filler) on repeat. If a phrase has landed once, do not lean on it again.\n- Taste outranks the menu: a fitting ad-lib that is NOT on the list is welcome when it is authentic to the voice. Just don't fall back on generic AI filler ("yeah", "uh", "hey") as a crutch.\n- Make THIS take distinct — do not drop the same ad-libs in the same spots a default version would, so alternate takes actually differ.` : '';
  return { structStr, hookNote, rapSubSunoTag, rapSubSunoLock, rapAdlibLock };
}

function _rapLabStage5(c) {
  const { breakRule, style, barSwitch, freestyleMode } = c;
  // Break One Rule for Rap Lab (uses hip-hop outliers)
  let breakRuleLock = '';
  if (breakRule && GENRE_BIBLE && GENRE_BIBLE.hiphop && GENRE_BIBLE.hiphop.outliers && GENRE_BIBLE.hiphop.outliers.length) {
    const _outliers = GENRE_BIBLE.hiphop.outliers;
    const _pick = _outliers[Math.floor(Math.random() * _outliers.length)];
    breakRuleLock = `\n\n🎲 BREAK ONE RULE — explicit permission granted:\n${_pick.song} broke "${_pick.rule}" → ${_pick.result}\nFind YOUR song's equivalent rule-break inside ${style.label}. Pick one convention of this style and deliberately violate it for the same kind of payoff. Must be intentional, audible, and central to why this song lands.`;
  }
  const _barN = [2,4,8].includes(barSwitch) ? barSwitch : 0;
  const barSwitchLock = _barN ? `

🔀 BAR SWITCH — every ${_barN} bars (${_barN === 2 ? 'AGGRESSIVE' : _barN === 4 ? 'frequent' : 'moderate'}):
- Force a perceptible delivery switch every ${_barN} bars across all VERSE sections (not in the hook).
- Each switch must change AT LEAST ONE of: flow pattern, syllable density, rhyme scheme density, or vocal energy/cadence.
- Switches must feel intentional and audible — not random. Mark the bar where the switch happens with a clear pivot (a punchline, a question, an ad-lib, a held syllable, or a silence beat).
- Do NOT switch the topic mid-bar. Switches are DELIVERY moves, not subject matter changes.${_barN === 2 ? '\n- At 2-bar intervals this is high-difficulty: every other bar must feel new. Use this to create chaos-controlled energy where the listener never settles.' : ''}` : '';
  const freestyleLock = freestyleMode ? `

🎤 FREESTYLE MODE — HARD STRUCTURAL OVERRIDE (non-negotiable):
- This is a freestyle. NO hook. NO chorus. NO pre-chorus. NO bridge. NO post-chorus. NO refrain.
- Output is sequential VERSES only — continuous bars from start to finish.
- Allowed section markers: [Intro] (optional, beat only), [Verse 1], [Verse 2], [Verse 3], [Verse 4] (if length permits), [Outro] (optional, bars trail off).
- DO NOT emit [Hook], [Chorus], [Pre-Chorus], [Bridge], [Post-Chorus], [Refrain], [Drop] — under any circumstances.
- Each verse should feel like an unbroken stream of consciousness — bars rolling into bars without resolution into a sung hook.
- The energy arc is built through DENSITY and RHYME ESCALATION across verses, not through the verse↔chorus dynamic.
- No melodic sung sections. Spoken-rapped delivery throughout.
- Verses can vary in length (12-24 bars each) — let the thought drive the bar count, not a template.` : '';
  return { breakRuleLock, barSwitchLock, freestyleLock };
}

function _rapLabStage6(c) {
  const { freestyleMode, offTheTopMode, producerTemplate, viralMode, sampleHookMode, style } = c;

  // Wave 4d — off-the-top improvisation overlay (only when freestyleMode AND
  // offTheTopMode are both true). Adds Harry Mack-style meta-awareness, beat
  // acknowledgment, restart-moves, word-association chains, rhyme relaxation
  // on top of the structural strip from freestyleLock.
  const offTheTopLock = (freestyleMode && offTheTopMode) ? OFF_THE_TOP_DIRECTIVE : '';

  // Wave 4d — producer beat template (Swizz Beatz, Hit-Boy, etc.). Injects
  // producer-specific drum pattern + instrumentation + Suno production lock.
  const producerTemplateNote = buildProducerTemplateNote(producerTemplate);

  // Wave 4e — Viral Producer Mode. Locked to viral-native genres only.
  // Hip-hop is always in the whitelist so Rap Lab fires this when toggled.
  const viralLock = (viralMode && VIRAL_GENRE_WHITELIST.has('hiphop')) ? VIRAL_PRODUCER_DIRECTIVE : '';

  // Wave 4f — Sample Hook Mode. Auto-extracts sticky phrase from topic and
  // builds the song around looping it. Genre-agnostic — fires whenever toggled.
  const sampleHookLock = sampleHookMode ? SAMPLE_HOOK_DIRECTIVE : '';

  const system = `${style.agent}

RAP LAB ACTIVE: You are operating in precision rap construction mode. Every dimension below is a hard constraint — not a suggestion. Your craft must honor the specific combination of dimensions requested.`;

  // Wave 4r — same gap as Lucky: no entry lens, no banned-openings list.
  const _rapStaging = buildStagingPair();
  const rapOpeningNote = _rapStaging.openingNote;
  return { offTheTopLock, producerTemplateNote, viralLock, sampleHookLock, system, _rapStaging, rapOpeningNote };
}

function _rapLabStage7(c) {
  const { _rapStaging } = c;
  const rapSettingNote = _rapStaging.settingNote;
  const rapContinuityNote = buildContinuityNote();
  return { rapSettingNote, rapContinuityNote };
}

function _rapLabText8_1({ params, style, topic, mood, vocal, structStr, structure, quality, dims, hookNote, rapSubSunoLock, rapAdlibLock, rapDimensions, freestyleLock, offTheTopLock, producerTemplateNote, viralLock, sampleHookLock, barSwitchLock, breakRuleLock, featuredGuest, freestyleMode, rapOpeningNote, rapSettingNote, rapContinuityNote }) {
  return `${_coachRewriteNote(params.coachInstruction, params.originalLyrics)}Write a complete, production-ready Rap / Hip-Hop song in the ${style.label} style at the highest possible level of craft.

Style: ${style.label} (${style.era})
Topic: ${topic}
Mood: ${mood}
Vocal style: ${vocal}
Structure: ${structStr}${STRUCTURE_OPENING_HINTS[structure] ? '\n\n⚠ ' + STRUCTURE_OPENING_HINTS[structure] : ''}
Quality target: ${quality}

${buildCraftFirewallNote()}${buildMetaphorBalanceNote()}${buildMetaphorPaletteNote('hiphop')}

RAP LAB DIMENSIONS — HARD CONSTRAINTS:
${(dims.flow.length>1 || dims.rhymeArch.length>1 || dims.density.length>1 || dims.vocabRegister.length>1 || dims.persona.length>1) ? `
📐 SECTION ASSIGNMENT GRID (execute this EXACTLY — no deviation):
  [Verse 1] + [Hook/Chorus]  →  use PRIMARY value of every dimension
  [Verse 2] + [Bridge]        →  use UNDERTONE (secondary) value of every dimension that has one
  [Outro]                     →  return to PRIMARY (resolves the song back home)
This means when the listener hits [Verse 2], they should AUDIBLY notice the shift: different flow, different rhyme density, different syllable pacing, different vocabulary register, different persona — depending on which dimensions have an undertone set. The ENTIRE V2/Bridge pocket changes together; dimensions don't switch independently of each other. If the finished song sounds the same from start to finish, you have failed this rule.
` : ''}
• FLOW STYLE: ${dims.flow.join(' + ')} — ${dims.flow.map(f => FLOW_NOTES[f]).filter(Boolean).join(' / ')}${dims.flow.length > 1 ? `\n  ↳ FLOW BLEND: Primary [${dims.flow[0]}] → Verse 1 + Hook. Undertone [${dims.flow.slice(1).join(' + ')}] → Verse 2 + Bridge. Do NOT alternate bar-by-bar — switch ONLY at the Verse 2 boundary and again at the Bridge.` : ''}
• RHYME ARCHITECTURE: ${dims.rhymeArch.join(' + ')} — ${dims.rhymeArch.map(r => RHYME_NOTES[r]).filter(Boolean).join(' / ')}${dims.rhymeArch.length > 1 ? `\n  ↳ RHYME BLEND: Primary [${dims.rhymeArch[0]}] → Verse 1 + Hook. Undertone [${dims.rhymeArch.slice(1).join(' + ')}] → Verse 2 + Bridge. Both schemes must be clearly recognizable in their assigned sections.` : ''}
• SYLLABIC DENSITY: ${dims.density.join(' + ')} — ${dims.density.map(d => DENSITY_NOTES[d]).filter(Boolean).join(' / ')}${dims.density.length > 1 ? `\n  ↳ DENSITY BLEND: Primary [${dims.density[0]}] → Verse 1 + Hook. Undertone [${dims.density.slice(1).join(' + ')}] → Verse 2 + Bridge. A listener should be able to count the syllable difference between V1 and V2.` : ''}
• VOCABULARY REGISTER: ${dims.vocabRegister.join(' + ')} — ${dims.vocabRegister.map(v => VOCAB_NOTES[v]).filter(Boolean).join(' / ')}${dims.vocabRegister.length > 1 ? `\n  ↳ VOCAB BLEND: Primary [${dims.vocabRegister[0]}] → Verse 1 + Hook. Undertone [${dims.vocabRegister.slice(1).join(' + ')}] → Verse 2 + Bridge. Diction must visibly shift — different word pool, different references, different rhetorical posture.` : ''}
• PERSONA: ${dims.persona.join(' + ')} — ${dims.persona.map(p => PERSONA_NOTES[p]).filter(Boolean).join(' / ')}${dims.persona.length > 1 ? `\n  ↳ PERSONA BLEND: Primary [${dims.persona[0]}] → Verse 1 + Hook (whose voice the listener meets first). Undertone [${dims.persona.slice(1).join(' + ')}] → Verse 2 + Bridge (the perspective shift). Signpost the switch with a pivot line — do NOT flip mid-bar.` : ''}
${(dims.flow.length>1 || dims.rhymeArch.length>1 || dims.density.length>1 || dims.vocabRegister.length>1 || dims.persona.length>1) ? `
✅ SELF-VERIFICATION — before you return the song, check:
  - Can I point at a specific bar in Verse 2 where the flow/rhyme/density visibly changed from Verse 1? If no → rewrite V2.
  - Does the Bridge feel tonally/structurally different from the Hook? If no → rewrite the Bridge.
  - If someone transcribed V1 and V2 without section labels, could they tell which is which from the craft alone? If no → the blend failed; rewrite.` : ''}
${hookNote ? '\n' + hookNote : ''}${rapSubSunoLock}${rapAdlibLock}${assembleCraft([buildFlowCraftNotes('hiphop', { flow: rapDimensions.flow, density: rapDimensions.density }), buildSignatureCraftNotes('hiphop', ''), buildEraCraftNotes('hiphop'), buildStyleCraftNotes('hiphop'), buildRetroCraftNotes('hiphop')], { budget: 4 })}${freestyleLock}${offTheTopLock}${producerTemplateNote}${viralLock}${sampleHookLock}${barSwitchLock}${breakRuleLock}${buildFeaturedGuestNote(featuredGuest)}

BRACKET REQUIREMENTS:
${freestyleMode
  ? 'Use ONLY: [Intro] (optional), [Verse 1], [Verse 2], [Verse 3], [Verse 4] (optional), [Outro] (optional). Inline ad-libs in (parentheses) on the same line as bars are allowed. NO hook/chorus/bridge/pre-chorus brackets of any kind.'
  : bracketInstructionServer('hiphop', params.bracketMode || 'suno', style.label)}${rapOpeningNote}${rapSettingNote}${rapContinuityNote}
`;
}

function _rapLabText8_2({ length, mood, style, params, topic, rapStyle, rapDimensions, punchlineCraft }) {
  return `
SONGWRITING RULES:
- Every bar must earn its space — no filler lines
- Flow patterns must be intentional, matching the specified FLOW dimension
- Internal rhyme schemes preferred over simple end rhymes (unless 'end-only' specified)
- Metaphors must be specific — no generic imagery
- Hook within 30 seconds
- Last chorus must feel bigger than the first
- Every Hook/Chorus MUST contain ≥1 inline TYPE 3 production tag (e.g. [808 Bass], [Beat Switch], [Drop]) inside the lyric body. No production tag in a hook = rewrite it.
- NO EM DASHES: Never use em dashes (—) in lyrics. Use commas or ellipsis instead.${buildLengthBudgetNote(length)}${buildAdlibNote('hiphop', mood, style && style.label)}${buildProductionNote('hiphop', mood, params && params.aggression, params && params.lyricTier)}

${buildLyricCraftNote('hiphop', mood, topic, rapStyle)}
${buildSpeedGearsNote('hiphop', mood, topic, Array.isArray(rapDimensions.flow) ? rapDimensions.flow.includes('speed-rap') : rapDimensions.flow === 'speed-rap')}
${buildLyricTierNote('hiphop', params.lyricTier)}
${buildAcademicFrameworkNote('hiphop', params.era)}
${buildEdgeNote(params.edgeMode, params.lyricTier, 'hiphop')}
${buildRegionNote('hiphop', params.region)}
${buildEmotionalVelocityNote('hiphop', params.emotionalVelocity)}
${buildPunchlineCraftNote(punchlineCraft, mood, params.lyricTier, { explicit: true })}${params.platinum ? buildTopTierNote('hiphop') : ''}${_rapLabSharedSettingsNote(params, style)}

Respond with EXACTLY this format:

TITLE: [song title — if the title is in any language other than English, append an English translation in parentheses, e.g. "Calle Vacía (Empty Street)" or "夜の海 (Night Ocean)". English-only titles need no parenthetical.]

VERDICT: [one sentence on why this song will connect]

LYRICS:
[Complete song lyrics. Bracket system:
TYPE 1 STRUCTURE (own line): [16-bar Verse | Rap Verse] · [8-bar Hook] · [Bridge] · [Outro]
TYPE 2 DELIVERY (own line before lyric): [Whispered] · [Spoken] · [Ad-libs]
TYPE 3 PRODUCTION DNA (inline, ≥1 per Hook/Chorus): [808 Bass] · [Trap Hi-Hat] · [Beat Switch] · [Drop]
PARENTHESES () = ad-libs and background vocals only. No annotations in lyrics.]

SONG PROMPT:
`;
}

function _rapLabText8_3({ rapSubSunoTag, style, dims, backendId, mood, params, topic }) {
  return `⚠️ SUNO COMPLIANCE — MANDATORY: ZERO artist names, rapper names, or "[Name] style" references anywhere in the SONG PROMPT. Suno rejects prompts naming artists. If the PRODUCTION LOCK above contains any artist names (e.g. "E-40", "Jay-Z", "Kendrick Lamar"), STRIP THEM and replace with region/era/technique descriptors. Also: never write bare "live" for real instruments (Suno hears a LIVE AUDIENCE + arena reverb) — use "real/organic/acoustic/session" (e.g. real drums); reserve "crowd/live audience/crowd chant" for intentional crowd sound.
  BAD: "E-40 Mac Dre vocabulary, Keak da Sneak energy"
  GOOD: "Bay Area hyphy slang, Oakland scraper-bass vocabulary, hella-energy ad-libs"
[${rapSubSunoTag ? `MUST lead with the PRODUCTION LOCK string above, BUT with any artist names stripped out and replaced by descriptive equivalents. ` : ''}${style.label} style descriptors throughout. Required layers, in this order: genre + sub-genre, BPM, SONIC SIGNATURE (the one defining sound — sample/riff/loop and how it is treated), rhythm section with drums AND bass each CHARACTERISED (never bare nouns), 2-3 further instruments with their character, production texture, vocal + flow character, HOOK ARRANGEMENT (what makes the chorus sonically different from the verses), 1-2 SECTION MOVES tied to where they happen (stripped bridge, beat switch before the final hook), 2-3 recurring ear-candy motifs, counter-melody device, and 3-4 closing mood adjectives. Characterise every element — "punchy crisp drums with hard kick and snappy snare", never "drums". Aim for 500-800 characters; that length carries the arrangement and is the point. Reuse the same production vocabulary as the inline TYPE 3 tags.]

PRODUCTION BRIEF:
CORE PROMPT:
[Exact copy of SONG PROMPT]

TEMPO & KEY:
[BPM · Key · Time sig · Feel]

FLOW BREAKDOWN:
[3-5 lines: bar-by-bar flow pattern guide for the main verse. Where accents land, syllable density, rhythmic signature.]

RAP LAB SETTINGS USED:
Style: ${style.label} | Flow: ${dims.flow.join('+')} | Rhyme: ${dims.rhymeArch.join('+')} | Density: ${dims.density.join('+')} | Vocab: ${dims.vocabRegister.join('+')} | Persona: ${dims.persona.join('+')}

DIRECTOR NOTES:
1. [Production decision specific to THIS song and style]
2. [Mixing note for this specific style]
3. [Vocal direction note]
4. [Suno/AI platform specific tip]
5. [What makes this combination of dimensions unique]${buildVocalStackNote('hiphop')}${buildVocalDescriptorNote(selectVocalDescriptors({
  genre: 'hiphop',
  substyle: backendId,
  mood,
  sungHook: _wantsSungHook(params), allowAutotune: _wantsAutotune(params),
  lyrics: topic || '',
  overrides: (params.vocalDescriptors && typeof params.vocalDescriptors === 'object') ? params.vocalDescriptors : {},
  autoMode: !params.vocalDescriptors || params.vocalDescriptors.autoMode === true,
}))}${buildSurpriseNote(selectSurpriseMoves({
  genre: 'hiphop', mood, lyrics: topic || '',
  intensity:    (params.surprise && params.surprise.intensity)    || 'medium',
  userPicks:    (params.surprise && params.surprise.userPicks)    || [],
  userExcludes: (params.surprise && params.surprise.userExcludes) || [],
  autoMode:     !params.surprise || params.surprise.autoMode !== false,
}))}${buildSingerNotesInstruction('hiphop', true)}`;
}

function _rapLabStage8(c) {
  const { params, structure, quality, rapStyle, rapDimensions, freestyleMode, length, punchlineCraft, featuredGuest, topic, mood, vocal, backendId, style, dims, structStr, hookNote, rapSubSunoTag, rapSubSunoLock, rapAdlibLock, breakRuleLock, barSwitchLock, freestyleLock, offTheTopLock, producerTemplateNote, viralLock, sampleHookLock, rapOpeningNote, rapSettingNote, rapContinuityNote } = c;

  const prompt = (_rapLabText8_1({ params, style, topic, mood, vocal, structStr, structure, quality, dims, hookNote, rapSubSunoLock, rapAdlibLock, rapDimensions, freestyleLock, offTheTopLock, producerTemplateNote, viralLock, sampleHookLock, barSwitchLock, breakRuleLock, featuredGuest, freestyleMode, rapOpeningNote, rapSettingNote, rapContinuityNote }) + _rapLabText8_2({ length, mood, style, params, topic, rapStyle, rapDimensions, punchlineCraft }) + _rapLabText8_3({ rapSubSunoTag, style, dims, backendId, mood, params, topic }));
  return { prompt };
}

function buildRapLabPrompt(params) {
  const c = { params };
  Object.assign(c, _rapLabStage1(c));
  Object.assign(c, _rapLabStage2(c));
  Object.assign(c, _rapLabStage3(c));
  Object.assign(c, _rapLabStage4(c));
  Object.assign(c, _rapLabStage5(c));
  Object.assign(c, _rapLabStage6(c));
  Object.assign(c, _rapLabStage7(c));
  Object.assign(c, _rapLabStage8(c));
  const { system, prompt } = c;
  return { system, prompt };
}

module.exports = { buildRapLabPrompt };
