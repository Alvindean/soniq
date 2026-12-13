// SONIQ Brain — buildLuckyPrompt — the I'm-Feeling-Lucky roll. (A part of _brain.js, which exports everything.)
const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildLoopAnchorNote, selectAnchorTransform } = require('./_loop_anchor');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { SUBSTYLE_NOTES } = require('./_brain-substyle-notes');
const { SUBSTYLE_SUNO } = require('./_brain-substyle-suno');
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { STRUCTURES, STRUCTURE_OPENING_HINTS } = require('./_brain-blend-structures');
const { FUSION_DATA, GENRE_LABELS } = require('./_brain-fusion-labels');
const { GENRE_AGENTS, LUCKY_MOODS, LUCKY_STRUCTURES, LUCKY_TOPICS, LUCKY_VOCALS, buildGenreAgentSystem } = require('./_brain-agents-lucky');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { buildContinuityNote, buildStagingPair } = require('./_brain-staging');
const { buildEraCraftNotes, buildFlowCraftNotes, buildSignatureCraftNotes, buildStyleCraftNotes } = require('./_brain-flow-craft');
const { assembleCraft, buildRetroCraftNotes, buildTransplantForPair } = require('./_brain-style-craft');
const { GENRE_FX_PROFILES, buildProductionNote } = require('./_brain-production-kb');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');
const { buildAdlibNote, buildLengthBudgetNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { buildTopTierNote } = require('./_brain-hit-references');
const { _wantsAutotune, _wantsSungHook } = require('./_brain-song-helpers');
const { GENRE_SUBSTYLE_LISTS, _scrubSunoTagArtists, buildCrossoverNote } = require('./_brain-crossover');
const { buildPunchlineCraftNote } = require('./_brain-punchline-craft');
const { PRODUCER_TEMPLATES, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { SAMPLE_HOOK_DIRECTIVE, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { buildSingerNotesInstruction } = require('./_brain-intelligence-breath');
const { SUBJECT_SEED } = require('./_brain-prism-dials');

function _luckyStage1(c) {
  const { params } = c;
  const keys = Object.keys(FUSION_DATA);
  const rawG1 = params && params.g1 ? sanitizeInput(params.g1, 50) : null;
  const rawG2 = params && params.g2 ? sanitizeInput(params.g2, 50) : null;
  // Try exact key first, then reverse order (handles either direction client may send)
  let key = null;
  if (rawG1 && rawG2) {
    const fwd = rawG1 + '+' + rawG2;
    const rev = rawG2 + '+' + rawG1;
    key = FUSION_DATA[fwd] ? fwd : FUSION_DATA[rev] ? rev : fwd; // fwd fallback still uses those genres
  }
  if (!key) key = pickRandom(keys);
  const [g1, g2] = key.split('+');
  const fd = FUSION_DATA[key];
  // Honour client-picked values so reveal UI matches generated song exactly
  // Lucky draws from live sparks (passed by the server) about half the time,
  // otherwise from the full evergreen pool (LUCKY_TOPICS + SUBJECT_SEED).
  const _luckyLive = Array.isArray(params && params.topicPool) ? params.topicPool.filter(t => typeof t === 'string' && t.trim().length >= 6) : [];
  const topic     = (params && params.topic)     ? sanitizeInput(params.topic, 100)
    : (_luckyLive.length && Math.random() < 0.5) ? sanitizeInput(pickRandom(_luckyLive), 100)
    : pickRandom(LUCKY_TOPICS.concat(SUBJECT_SEED));
  const mood      = (params && params.mood)      ? sanitizeInput(params.mood, 100)      : pickRandom(LUCKY_MOODS);
  const structure = (params && params.structure) ? sanitizeInput(params.structure, 50)  : pickRandom(LUCKY_STRUCTURES);
  const vocal     = (params && params.vocal)     ? sanitizeInput(params.vocal, 100)     : pickRandom(LUCKY_VOCALS);
  const platinum  = !!(params && params.platinum);
  const length    = (params && params.length) ? sanitizeInput(params.length, 20) : 'medium';
  const structStr = STRUCTURES[structure] || STRUCTURES.standard;
  return { g1, g2, fd, topic, mood, structure, vocal, platinum, length, structStr };
}

function _luckyStage2(c) {
  const { length, params, g1, mood, g2, topic } = c;
  const lengthBudgetNote = buildLengthBudgetNote(length);
  const adlibNote = buildAdlibNote(g1, mood, params.substyle);
  // Fusion craft: primary genre (g1) gets the full flow+signature+era treatment;
  // the second genre (g2) contributes its SONIC era-signatures + production locks
  // so a blend (e.g. rap × pop) renders both sides correctly in the SONG PROMPT.
  const _g2diff = g2 && String(g2).toLowerCase() !== String(g1).toLowerCase();
  const blendCraftNote = assembleCraft([
    buildFlowCraftNotes(g1),
    buildSignatureCraftNotes(g1, params && params.lyricTier),
    buildEraCraftNotes(g1),
    buildStyleCraftNotes(g1),
    buildRetroCraftNotes(g1),
    buildTransplantForPair(g1, g2),
    ...(_g2diff ? [buildEraCraftNotes(g2), buildStyleCraftNotes(g2), buildRetroCraftNotes(g2)] : []),
  ], { budget: 6 });
  const vocalStackNote = buildVocalStackNote(g1);
  // Lever #7 — vocal character descriptors for Lucky (genre + mood derived; user
  // overrides flow through params.vocalDescriptors when supplied)
  const _luckyVocalDescStack = selectVocalDescriptors({
    genre: g1, substyle: params.substyle || '', mood,
    sungHook: _wantsSungHook(params), allowAutotune: _wantsAutotune(params),
    lyrics: (topic || ''),
    overrides: (params.vocalDescriptors && typeof params.vocalDescriptors === 'object') ? params.vocalDescriptors : {},
    autoMode: !params.vocalDescriptors || params.vocalDescriptors.autoMode === true,
  });
  const luckyVocalDescriptorNote = buildVocalDescriptorNote(_luckyVocalDescStack);
  return { lengthBudgetNote, adlibNote, blendCraftNote, vocalStackNote, luckyVocalDescriptorNote };
}

function _luckyStage3(c) {
  const { params, g1, mood, topic, g2, structure } = c;
  // Lever #9 — loop-anchor system for Lucky (mirrors Writer integration).
  // Same gating: empty/invalid phrase → empty note → zero-op injection.
  // Uses g1 (primary fusion genre) so transform selection lands in a genre
  // the loop-anchor module recognises.
  const _luckyLoopAnchorActive = !!(params.loopAnchor && params.loopAnchor.phrase);
  const luckyLoopAnchorNote = _luckyLoopAnchorActive
    ? buildLoopAnchorNote({ phrase: params.loopAnchor.phrase, genre: g1, substyle: params.substyle || '', mood })
    : '';
  const _luckyLoopAnchorTransform = _luckyLoopAnchorActive
    ? selectAnchorTransform({ genre: g1, substyle: params.substyle || '', mood })
    : null;
  // Lever #8 — surprise engine for Lucky (mirrors Writer behaviour)
  const _luckySurpriseResult = selectSurpriseMoves({
    genre: g1, mood, lyrics: topic || '',
    intensity:    (params.surprise && params.surprise.intensity)    || 'medium',
    userPicks:    (params.surprise && params.surprise.userPicks)    || [],
    userExcludes: (params.surprise && params.surprise.userExcludes) || [],
    autoMode:     !params.surprise || params.surprise.autoMode !== false,
  });
  const luckySurpriseNote = buildSurpriseNote(_luckySurpriseResult);
  // Lucky gets the full lyric craft toolkit — money lines, hook kernels, opening/
  // closing gravity, storytelling craft, comedy craft (mood-gated). Same builder
  // used by Writer and Rap Lab so Lucky songs match their craft ceiling.
  const lyricCraftNote = buildLyricCraftNote(g1, mood, topic, params.substyle || '', g2 || '');
  const speedGearsNote = buildSpeedGearsNote(g1, mood, topic, structure === 'gear_shift_escalation');
  const lyricTierNote = buildLyricTierNote(g1, params.lyricTier);
  return { luckyLoopAnchorNote, luckySurpriseNote, lyricCraftNote, speedGearsNote, lyricTierNote };
}

function _luckyStage4(c) {
  const { params, g1, g2, mood } = c;
  const velocityNote = buildEmotionalVelocityNote(g1, params.emotionalVelocity);
  const academicNote = buildAcademicFrameworkNote(g1, params.era);
  // Lucky uses primary genre's profanity ceiling (g1 is the lead in fusion)
  const edgeNote = buildEdgeNote(params.edgeMode, params.lyricTier, _normalizeGenreKey(g1));
  const regionNote = buildRegionNote(g1, params.region);

  // ── Punchline / strategic-mind craft tools for Lucky ───────────────────
  // When the fusion includes a "thinking-artist" genre (lyric-dense traditions
  // where strategic bars land — hip-hop, metal, alt-rock, rock, punk, jazz,
  // singer-songwriter, folk), auto-pick 2 craft tools so Lucky songs in those
  // genres get the same craft ceiling as Rap Lab. Honour client-supplied
  // tools when present (advanced UI lets the user prompt for specific tools).
  // g1/g2 arrive title-case from FUSION_DATA keys ("Metal", "Hip-Hop", "Alt-Rock"),
  // so normalise via _normalizeGenreKey before the lowercase-keyed lookup.
  const THINKING_GENRES = new Set(['hiphop','metal','altrock','rock','punk','jazz','ss','folk']);
  const _g1Think = _normalizeGenreKey(g1);
  const _g2Think = _normalizeGenreKey(g2);
  const luckyAutoCraftPool = ['observation_deduction','five_moves_ahead','patience_as_weapon','art_of_war_inversion','long_con_callback','setup_pause_punchline','hashtag_flow','brag_vulnerability_pivot'];
  const _userPunchlineCraft = Array.isArray(params && params.punchlineCraft) ? params.punchlineCraft : [];
  const _luckyShouldAutoCraft = _userPunchlineCraft.length === 0 && (THINKING_GENRES.has(_g1Think) || THINKING_GENRES.has(_g2Think));
  const luckyPunchlineCraft = _userPunchlineCraft.length > 0
    ? _userPunchlineCraft
    : (_luckyShouldAutoCraft ? [pickRandom(luckyAutoCraftPool), pickRandom(luckyAutoCraftPool)].filter((v,i,a)=>a.indexOf(v)===i) : []);
  const punchlineCraftNote = buildPunchlineCraftNote(luckyPunchlineCraft, mood, params && params.lyricTier, { explicit: _userPunchlineCraft.length > 0 });
  return { velocityNote, academicNote, edgeNote, regionNote, _g1Think, _g2Think, punchlineCraftNote };
}

function _luckyStage5(c) {
  const { params, g1, g2, _g1Think, _g2Think } = c;

  // ── Substyle auto-pick for Lucky ───────────────────────────────────────
  // When the primary or secondary genre has SUBSTYLE coverage, pick one
  // randomly so Lucky songs in those genres inherit the substyle's full
  // DNA (rhyme scheme, vocal architecture, ad-libs, themes, production
  // tags). Honour client-supplied substyle via params.substyle if present.
  const _userSubstyle = params && params.substyle ? sanitizeInput(params.substyle, 60) : '';
  let luckySubstyle = _userSubstyle;
  let luckySubstyleSource = _userSubstyle ? g1 : null;
  if (!luckySubstyle) {
    // Try primary genre first, fall back to secondary. Filter to substyles
    // with SUBSTYLE_NOTES coverage so the lock paragraph isn't silently empty
    // when the picker lands on a substyle that only has SUNO + BRACKETS.
    const subList1 = (GENRE_SUBSTYLE_LISTS[_g1Think] || []).filter(s => SUBSTYLE_NOTES[s]);
    const subList2 = (GENRE_SUBSTYLE_LISTS[_g2Think] || []).filter(s => SUBSTYLE_NOTES[s]);
    if (subList1.length) {
      luckySubstyle = pickRandom(subList1);
      luckySubstyleSource = g1;
    } else if (subList2.length) {
      luckySubstyle = pickRandom(subList2);
      luckySubstyleSource = g2;
    }
  }
  return { luckySubstyle, luckySubstyleSource };
}

function _luckyStage6(c) {
  const { luckySubstyle, luckySubstyleSource, g1, g2, params, _g1Think, _g2Think } = c;
  // Resolve substyle-specific DNA + production tag if the pick is registered
  const luckySubstyleNote = luckySubstyle && SUBSTYLE_NOTES[luckySubstyle]
    ? `\n\nSUBSTYLE LOCK — ${luckySubstyle} (from ${luckySubstyleSource}):\n${SUBSTYLE_NOTES[luckySubstyle]}`
    : '';
  const luckySubstyleSunoTag = luckySubstyle && SUBSTYLE_SUNO[luckySubstyle] ? _scrubSunoTagArtists(SUBSTYLE_SUNO[luckySubstyle]) : null;
  const luckySubstyleSunoLock = luckySubstyleSunoTag
    ? `\n\n⚠️ PRODUCTION LOCK — ${luckySubstyle}: The SONG PROMPT must contain these exact production tags: "${luckySubstyleSunoTag}" — do NOT substitute generic ${luckySubstyleSource} production tags.`
    : '';

  // ── Crossover / mesh note for the fusion ───────────────────────────────
  // Surfaces the universal taxonomy intersection between g1 and g2 — shared
  // bracket tags, rhyme schemes, and fusion-DNA architectures — so the LLM
  // gets explicit "where these genres MESH naturally" guidance instead of
  // having to infer the meeting point.
  const crossoverNote = buildCrossoverNote(g1, g2);

  // ── Viral Producer Mode for Lucky (Wave 4e + Wave 4j gate fix) ──────────
  // User-supplied OR auto-enabled when BOTH fusion genres are viral-native
  // AND the lyric tier is radio/street (not conscious/archival — the latter
  // are explicitly anti-viral). Viral architecture inherently rejects density.
  // Wave 4j: even user-supplied viralMode is now whitelist-gated (matches the
  // song path's behavior in buildSongPrompt — silent no-op outside whitelist).
  // At least ONE fusion genre must be viral-native for the directive to fire.
  const _userViralMode = !!(params && params.viralMode);
  const _bothViralGenres = VIRAL_GENRE_WHITELIST.has(_g1Think) && VIRAL_GENRE_WHITELIST.has(_g2Think);
  const _eitherViralGenre = VIRAL_GENRE_WHITELIST.has(_g1Think) || VIRAL_GENRE_WHITELIST.has(_g2Think);
  return { luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, _userViralMode, _bothViralGenres, _eitherViralGenre };
}

function _luckyStage7(c) {
  const { params, _userViralMode, _eitherViralGenre, _bothViralGenres } = c;
  const _viralTierOk = !params.lyricTier || params.lyricTier === 'radio' || params.lyricTier === 'street';
  const _userViralEligible = _userViralMode && _eitherViralGenre;
  const _autoViralEligible = _bothViralGenres && _viralTierOk && Math.random() < 0.25;
  const luckyViralMode = _userViralEligible || _autoViralEligible;
  // Auto-enable triggers ~25% of the time on viral-eligible Lucky fusions —
  // adds variety without overwhelming non-viral aesthetics. User-supplied
  // viralMode requires at least one fusion genre in the whitelist (else
  // silently no-ops, matching buildSongPrompt's gate).
  const luckyViralLock = luckyViralMode ? VIRAL_PRODUCER_DIRECTIVE : '';

  // ── Sample Hook Mode for Lucky (Wave 4f) ──────────────────────────────
  // User-supplied OR auto-enabled when viralMode is on (sample hooks are core
  // to viral architecture). Genre-agnostic — works in any fusion.
  const _userSampleHook = !!(params && params.sampleHookMode);
  const luckySampleHookMode = _userSampleHook || (luckyViralMode && Math.random() < 0.5);
  // 50% co-fire with viralMode — half of viral lucky songs get the sample-hook treatment
  const luckySampleHookLock = luckySampleHookMode ? SAMPLE_HOOK_DIRECTIVE : '';

  // ── Producer template for Lucky ────────────────────────────────────────
  // Honour client-supplied producer template only. Auto-pick was considered
  // but not implemented — Lucky's fusion-DNA already varies enough, and
  // producer selection stays user-controlled to keep artist intent clear.
  const _userProducer = params && params.producerTemplate ? sanitizeInput(params.producerTemplate, 60) : '';
  const luckyProducerTemplate = _userProducer && PRODUCER_TEMPLATES[_userProducer] ? _userProducer : '';
  const luckyProducerNote = buildProducerTemplateNote(luckyProducerTemplate);
  return { luckyViralLock, luckySampleHookLock, luckyProducerNote };
}

function _luckyStage8(c) {
  const { g1, g2, params, mood } = c;

  // Outlier injection
  const o1 = GENRE_BIBLE[g1]?.outliers;
  const o2 = GENRE_BIBLE[g2]?.outliers;
  const outlierNote = [
    o1?.length ? `Rule-breakers in ${g1}: ${o1.map(o => `${o.song} (${o.rule})`).join(' | ')}` : null,
    o2?.length ? `Rule-breakers in ${g2}: ${o2.map(o => `${o.song} (${o.rule})`).join(' | ')}` : null
  ].filter(Boolean).join('\n');

  // For fusion, use the primary genre's agent as base if available, else fallback
  const system = GENRE_AGENTS[g1]
    ? buildGenreAgentSystem(g1).replace(
        /^You are a world-class .+ songwriter/,
        `You are a world-class ${(GENRE_LABELS[g1]||g1)} × ${(GENRE_LABELS[g2]||g2)} fusion songwriter`
      )
    : 'You are an expert songwriter, neuroscientist of music, and AI music production specialist. Write complete, emotionally authentic, production-ready songs. Respond with the exact format requested. No extra commentary.';

  // ── Production brief data for Lucky (primary genre) ────────────────────
  // Lucky uses the primary genre's production DNA — falls back to secondary if
  // primary lacks data. FUSION_DATA keys are Title-Case display names ("Pop",
  // "Hip-Hop") so we MUST normalize via _normalizeGenreKey before the lookup.
  const _g1Norm = _normalizeGenreKey(g1);
  const _g2Norm = _normalizeGenreKey(g2);
  const _luckyProdGenre = GENRE_FX_PROFILES[_g1Norm] ? _g1Norm : (GENRE_FX_PROFILES[_g2Norm] ? _g2Norm : _g1Norm);
  const luckyProductionNote = buildProductionNote(_luckyProdGenre, mood, params && params.aggression, params && params.lyricTier);
  return { outlierNote, system, luckyProductionNote };
}

function _luckyStage9(c) {

  // Wave 4r — Lucky previously received neither the point-of-entry lens nor the
  // banned-openings list (both were song-path-only), leaving the small-hours
  // cliché entirely unguarded on this path. Staging dial added alongside.
  const _luckyStaging = buildStagingPair();
  const luckyOpeningNote = _luckyStaging.openingNote;
  const luckySettingNote = _luckyStaging.settingNote;
  const luckyContinuityNote = buildContinuityNote();
  return { luckyOpeningNote, luckySettingNote, luckyContinuityNote };
}

function _luckyText10_1({ g1, g2, fd, topic, mood, vocal, structStr, structure, outlierNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyProducerNote, luckyViralLock, luckySampleHookLock, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, punchlineCraftNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote, lengthBudgetNote, platinum, adlibNote, blendCraftNote, luckyProductionNote }) {
  return `Write a complete ${g1} × ${g2} fusion song at the highest possible level of craft.
${buildCraftFirewallNote()}${buildMetaphorBalanceNote()}${buildMetaphorPaletteNote(g1, g2)}

Fusion style: ${fd?.name || g1 + ' × ' + g2}. Blend both genres authentically.
Topic: ${topic}
Mood: ${mood}
Vocal style: ${vocal}
Structure: ${structStr}${STRUCTURE_OPENING_HINTS[structure] ? '\n\n⚠ ' + STRUCTURE_OPENING_HINTS[structure] : ''}${outlierNote ? `\n\nRULE-BREAKING INSPIRATION:\n${outlierNote}\nUse these as permission: if the emotional truth demands it, break a rule.` : ''}${luckySubstyleNote}${luckySubstyleSunoLock}${crossoverNote}${luckyProducerNote}${luckyViralLock}${luckySampleHookLock}${lyricCraftNote}${speedGearsNote}${lyricTierNote}${academicNote}${edgeNote}${regionNote}${velocityNote}${punchlineCraftNote ? '\n\n' + punchlineCraftNote : ''}${luckyOpeningNote}${luckySettingNote}${luckyContinuityNote}

SONGWRITING RULES:
- Hook within 30 seconds · Chorus max 10 syllables · Verse 8-13 syllables
- Specific imagery only — no clichés · Zeigarnik effect in chorus
- Dynamic contrast: verse lower energy than chorus
- Bridge must be a new perspective · Last chorus bigger than first
- Every section MUST start with its bracket tag on its own line.
- GENRE PURITY: every Chorus MUST contain ≥1 inline TYPE 3 production tag (e.g. [Drop], [808 Bass], [Build], [Swell]) placed INSIDE the lyric body, not as a section header. No production tag in a chorus = rewrite it.
- NO EM DASHES: Never use em dashes (—) in lyrics. Use commas or ellipsis instead.${lengthBudgetNote}${platinum ? buildTopTierNote(g1, g2) : ''}${adlibNote}${blendCraftNote}${luckyProductionNote}

Respond with EXACTLY this format:

TITLE: [song title — if the title is in any language other than English, append an English translation in parentheses, e.g. "Calle Vacía (Empty Street)" or "夜の海 (Night Ocean)". English-only titles need no parenthetical.]

VERDICT: [one sentence on why this song will connect]

HOOK ISOLATION:
[Copy the chorus lyrics here ONLY — nothing else. This is the hook in isolation for quick review.]

LYRICS:
[Write the complete song lyrics using this exact bracket system:

TYPE 1 — STRUCTURE (own line, opens every section): [Verse 1] · [Chorus] · [Bridge] · [Outro]
TYPE 2 — DELIVERY (own line before affected lyric): [Whispered] · [Spoken] · [Falsetto] · [Screamed]
TYPE 3 — PRODUCTION DNA (inline inside sections, ≥1 per Chorus): [Build] · [Drop] · [Swell] · [Choir] · [808 Bass] · [Steel Guitar]
PARENTHESES () = ad-libs only — never structural. Every word must earn its place.
`;
}

function _luckyText10_2() {
  return `HIT CRAFT SHAPE: the LAST [Chorus] changes ONE word in its key line; the chorus holds one line sung straight to a specific "you" (write it first); the title is the chorus's first or last line; a verse-1 image returns in the bridge; the final lyric line echoes Verse 1's first line, turned.]

SONG PROMPT:
⚠️ SUNO COMPLIANCE — MANDATORY: ZERO artist names, band names, or "[Name] style" references. Suno rejects prompts that name artists. If a PRODUCTION LOCK above contains any artist name, STRIP IT and replace with era/region/technique/vocal-quality descriptors. Also: never write bare "live" for real instruments (Suno hears a LIVE AUDIENCE + arena reverb) — use "real/organic/acoustic/session" (e.g. real drums); reserve "crowd/live audience/crowd chant" for intentional crowd sound.
  BAD: "Drake style, Taylor Swift vocal", "E-40 energy", "Kirk Franklin choir"
  GOOD: "auto-tuned intimate pop vocal", "Bay Area hyphy slang", "celebratory hip-hop gospel choir"
[First strip any artist name from the PRODUCTION LOCK. (Udio: compress to 300 chars and drop the section-level layers — it prefers genre descriptors over detail.) Required layers, in this order: genre + sub-genre, BPM, SONIC SIGNATURE (the one defining sound — sample/riff/loop and how it is treated), rhythm section with drums AND bass each CHARACTERISED (never bare nouns), 2-3 further instruments with their character, production texture, vocal + flow character, HOOK ARRANGEMENT (what makes the chorus sonically different from the verses), 1-2 SECTION MOVES tied to where they happen (stripped bridge, beat switch before the final hook), 2-3 recurring ear-candy motifs, counter-melody device, and 3-4 closing mood adjectives. Characterise every element — "punchy crisp drums with hard kick and snappy snare", never "drums". Aim for 500-800 characters; that length carries the arrangement and is the point. MUST use the same production vocabulary as the TYPE 3 bracket tags in the lyrics.]

PRODUCTION BRIEF:
CORE PROMPT:
[Exact copy of SONG PROMPT]

TEMPO & KEY:
[BPM range · Key · Time sig · Feel]

ARRANGEMENT BLUEPRINT:
[Section by section instrument/energy breakdown]

VOCAL DIRECTION:
[Delivery style per section]

SONIC REFERENCES:
[3 sonic reference points — no artist names]

PLATFORM TIPS:
[3 actionable tips for AI music platforms]

STRUCTURE MAP:
[Each section: bar count · energy 1-10 · emotional job]

DOPAMINE MAP:
1. [First peak · what happens · why it works]
2. [Second peak]
3. [Third peak]
`;
}

function _luckyText10_3({ vocalStackNote, luckyLoopAnchorNote, luckyVocalDescriptorNote, luckySurpriseNote, g1 }) {
  return `
DIRECTOR NOTES:
1. [Production decision specific to THIS song]
2. [tip 2]
3. [tip 3]
4. [tip 4]
5. [tip 5]${vocalStackNote}${luckyLoopAnchorNote}${luckyVocalDescriptorNote}${luckySurpriseNote}

COUNTERMELODY:
DEVICE: [specific counter-melodic instrument/voice]
WHAT IT DOES: [one sentence]
HOW TO PROMPT: [exact Suno/Udio phrase, under 60 chars]
SECTION MAP: [which sections and how it evolves]

VISUAL PROMPT:
[Write a single ready-to-paste image prompt for Midjourney, DALL-E or Firefly. ONE sentence: visual mood, setting, 2-3 key colors, art style. Under 200 chars. No faces, no text in image.]

VIDEO PROMPT:
[Write a single ready-to-paste video concept for Sora, Runway or Kling. ONE sentence: setting, visual action, camera movement, color grade, mood. Under 200 chars.]${buildSingerNotesInstruction(g1, g1==='hiphop')}`;
}

function _luckyStage10(c) {
  const { g1, g2, fd, topic, mood, structure, vocal, platinum, structStr, lengthBudgetNote, adlibNote, blendCraftNote, vocalStackNote, luckyVocalDescriptorNote, luckyLoopAnchorNote, luckySurpriseNote, lyricCraftNote, speedGearsNote, lyricTierNote, velocityNote, academicNote, edgeNote, regionNote, punchlineCraftNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyViralLock, luckySampleHookLock, luckyProducerNote, outlierNote, luckyProductionNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote } = c;

  const prompt = (_luckyText10_1({ g1, g2, fd, topic, mood, vocal, structStr, structure, outlierNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyProducerNote, luckyViralLock, luckySampleHookLock, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, punchlineCraftNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote, lengthBudgetNote, platinum, adlibNote, blendCraftNote, luckyProductionNote }) + _luckyText10_2() + _luckyText10_3({ vocalStackNote, luckyLoopAnchorNote, luckyVocalDescriptorNote, luckySurpriseNote, g1 }));
  return { prompt };
}

function buildLuckyPrompt(params) {
  const c = { params };
  Object.assign(c, _luckyStage1(c));
  Object.assign(c, _luckyStage2(c));
  Object.assign(c, _luckyStage3(c));
  Object.assign(c, _luckyStage4(c));
  Object.assign(c, _luckyStage5(c));
  Object.assign(c, _luckyStage6(c));
  Object.assign(c, _luckyStage7(c));
  Object.assign(c, _luckyStage8(c));
  Object.assign(c, _luckyStage9(c));
  Object.assign(c, _luckyStage10(c));
  const { g1, g2, fd, topic, mood, structure, vocal, luckySubstyle, system, prompt } = c;
  return {
    system,
    prompt,
    // Surface the auto-picked substyle in meta so downstream callers
    // (stream.js → buildProductionData) can apply the SUBSTYLE_FX_OVERRIDES
    // for substyles that architecturally diverge from genre default FX.
    meta: { g1, g2, topic, mood, vocal, structure, fd, fusionName: fd?.name || g1 + ' × ' + g2, substyle: luckySubstyle || '' }
  };
}

module.exports = { buildLuckyPrompt };
