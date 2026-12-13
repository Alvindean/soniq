// SONIQ Brain — buildLuckyPrompt — the I'm-Feeling-Lucky roll. (A part of _brain.js, which exports everything.)
const { buildVocalDescriptorNote, selectVocalDescriptors } = require('./_vocal-descriptors');
const { buildLoopAnchorNote } = require('./_loop_anchor');
const { buildSurpriseNote, selectSurpriseMoves } = require('./_surprise-engine');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { SUBSTYLE_NOTES } = require('./_brain-substyle-notes');
const { SUBSTYLE_SUNO } = require('./_brain-substyle-suno');
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { STRUCTURES } = require('./_brain-blend-structures');
const { FUSION_DATA, GENRE_LABELS } = require('./_brain-fusion-labels');
const { GENRE_AGENTS, LUCKY_MOODS, LUCKY_STRUCTURES, LUCKY_TOPICS, LUCKY_VOCALS, buildGenreAgentSystem } = require('./_brain-agents-lucky');
const { pickRandom, sanitizeInput } = require('./_brain-brackets-utils');
const { buildContinuityNote, buildStagingPair } = require('./_brain-staging');
const { buildEraCraftNotes, buildFlowCraftNotes, buildSignatureCraftNotes, buildStyleCraftNotes } = require('./_brain-flow-craft');
const { assembleCraft, buildRetroCraftNotes, buildTransplantForPair } = require('./_brain-style-craft');
const { GENRE_FX_PROFILES, buildProductionNote } = require('./_brain-production-kb');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');
const { buildAdlibNote, buildLengthBudgetNote, buildVocalStackNote } = require('./_brain-adlib-notes');
const { _wantsAutotune, _wantsSungHook } = require('./_brain-song-helpers');
const { GENRE_SUBSTYLE_LISTS, _scrubSunoTagArtists, buildCrossoverNote } = require('./_brain-crossover');
const { buildPunchlineCraftNote } = require('./_brain-punchline-craft');
const { PRODUCER_TEMPLATES, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE } = require('./_brain-producer-viral');
const { SAMPLE_HOOK_DIRECTIVE, buildProducerTemplateNote } = require('./_brain-rap-lab-notes');
const { SUBJECT_SEED } = require('./_brain-prism-dials');
const { _luckyBriefText, _luckyCraftText, _luckyCloseText } = require('./_brain-lucky-text');

function _luckyInputs(c) {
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

function _luckyLengthAndBlendNotes(c) {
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

function _luckyLyricCraftNotes(c) {
  const { params, g1, mood, topic, g2, structure } = c;
  // Lever #9 — loop-anchor system for Lucky (mirrors Writer integration).
  // Same gating: empty/invalid phrase → empty note → zero-op injection.
  // Uses g1 (primary fusion genre) so transform selection lands in a genre
  // the loop-anchor module recognises.
  const _luckyLoopAnchorActive = !!(params.loopAnchor && params.loopAnchor.phrase);
  const luckyLoopAnchorNote = _luckyLoopAnchorActive
    ? buildLoopAnchorNote({ phrase: params.loopAnchor.phrase, genre: g1, substyle: params.substyle || '', mood })
    : '';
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

function _luckyEdgeAndPunchlineNotes(c) {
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

function _luckySubstylePick(c) {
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

function _luckySubstyleAndViralFlags(c) {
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

function _luckyViralAndProducerLocks(c) {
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

function _luckySystemAndProduction(c) {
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

function _luckyStagingNotes(c) {

  // Wave 4r — Lucky previously received neither the point-of-entry lens nor the
  // banned-openings list (both were song-path-only), leaving the small-hours
  // cliché entirely unguarded on this path. Staging dial added alongside.
  const _luckyStaging = buildStagingPair();
  const luckyOpeningNote = _luckyStaging.openingNote;
  const luckySettingNote = _luckyStaging.settingNote;
  const luckyContinuityNote = buildContinuityNote();
  return { luckyOpeningNote, luckySettingNote, luckyContinuityNote };
}
function _luckyPromptBody(c) {
  const { g1, g2, fd, topic, mood, structure, vocal, platinum, structStr, lengthBudgetNote, adlibNote, blendCraftNote, vocalStackNote, luckyVocalDescriptorNote, luckyLoopAnchorNote, luckySurpriseNote, lyricCraftNote, speedGearsNote, lyricTierNote, velocityNote, academicNote, edgeNote, regionNote, punchlineCraftNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyViralLock, luckySampleHookLock, luckyProducerNote, outlierNote, luckyProductionNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote } = c;

  const prompt = (_luckyBriefText({ g1, g2, fd, topic, mood, vocal, structStr, structure, outlierNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyProducerNote, luckyViralLock, luckySampleHookLock, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, punchlineCraftNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote, lengthBudgetNote, platinum, adlibNote, blendCraftNote, luckyProductionNote }) + _luckyCraftText() + _luckyCloseText({ vocalStackNote, luckyLoopAnchorNote, luckyVocalDescriptorNote, luckySurpriseNote, g1 }));
  return { prompt };
}

function buildLuckyPrompt(params) {
  const c = { params };
  Object.assign(c, _luckyInputs(c));
  Object.assign(c, _luckyLengthAndBlendNotes(c));
  Object.assign(c, _luckyLyricCraftNotes(c));
  Object.assign(c, _luckyEdgeAndPunchlineNotes(c));
  Object.assign(c, _luckySubstylePick(c));
  Object.assign(c, _luckySubstyleAndViralFlags(c));
  Object.assign(c, _luckyViralAndProducerLocks(c));
  Object.assign(c, _luckySystemAndProduction(c));
  Object.assign(c, _luckyStagingNotes(c));
  Object.assign(c, _luckyPromptBody(c));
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
