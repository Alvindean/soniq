// SONIQ Brain — buildSongPrompt stages: section archetypes, staging, craft layers, rhyme, key and melody moves. (A part of _brain.js, which exports everything.)
const { buildContinuityNote, buildStagingPair } = require('./_brain-staging');
const { assembleCraft, buildRetroCraftNotes, buildTransplantForPair } = require('./_brain-style-craft');
const { buildEraCraftNotes, buildFlowCraftNotes, buildSignatureCraftNotes, buildStyleCraftNotes } = require('./_brain-flow-craft');
const { GENRE_RHYME_PREF, RHYME_SCHEMES } = require('./_brain-archetypes-hooks');
const { _emotionalArcNote, _eraNotes, _invertCounterNote, _seedLineNote, _syllableCapNote } = require('./_brain-song-helpers');
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { MUSIC_THEORY_BIBLE } = require('./_brain-music-theory');
const { buildModulationNote } = require('./_brain-archetypes-sections');
const { sanitizeInput } = require('./_brain-brackets-utils');
const { GENRE_SYLLABLE_BUDGETS, MELODIC_UNITY_GENRES } = require('./_brain-genre-gates');
const { buildPrinceMethodNote } = require('./_brain-prince-method');
const { buildMelodicClicheNote } = require('./_brain-melodic-cliches');
const { buildProductionNote } = require('./_brain-production-kb');
const { buildAntiDropNote, buildChorusIntroNote, buildIntervalMapNote, buildOneNoteMelodyNote } = require('./_brain-melody-moves');
const { buildMelodicBassNote } = require('./_brain-groove-moves');

function _songIntroAndChorusNotes(c) {
  const { genreLabel, _pca, _poa, _ia } = c;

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
  return { preChorusNote, postChorusNote, introNote, _staging, openingImageNote };
}

function _songSettingAndCraft(c) {
  const { _staging, params, genre, blend, _intla, _hookStructNote } = c;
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
  return { settingNote, continuityNote, craftBlock, interludeNote, hookStructNote };
}

function _songRhymeAndEraNotes(c) {
  const { genre, era, eraUndertone, breakRule, genreLabel, genreOutliers } = c;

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
  return { rhymeNote, eraVocNote, eraUndertoneNote, breakRuleNote };
}

function _songGraftAndKey(c) {
  const { genre, graftGenre, graftSection, genreLabel, invertCounter } = c;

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
  return { graftNote, invertCounterNote, _keyPsych, _chosenKey };
}

function _songKeyArcAndSyllables(c) {
  const { _keyPsych, _chosenKey, params, genre, hookStyle, freestyleMode, mood, structStr, emotionalArc, seedLine, syllableCap } = c;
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
  return { keyPsychNote, modulationNote, emotionalArcNote, _cleanSeed, seedLineNote, _sylBudget, syllableNote };
}

function _songPrinceAndCliche(c) {
  const { params, genre, structure, freestyleMode, melodicUnity, mood, _noBridgeTier, structStr, resolvedHookStyle, _sylBudget } = c;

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
  return { princeMethodNote, melodicClicheNote };
}

function _songProductionAndBass(c) {
  const { params, genre, substyle, tresillo, aggression, mood, freestyleMode, antiDrop, structStr, resolvedHookStyle, structure, _sylBudget } = c;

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
  return { productionNote, antiDropNote, melodicBassNote };
}

function _songChorusIntro(c) {
  const { _ia, princeMethodNote, antiDropNote, melodicBassNote, melodicClicheNote, params, genre, substyle, freestyleMode, chorusIntro, structStr } = c;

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
  return { _princeActive, _antiDropActive, _melodicBassActive, _clicheActive, chorusIntroNote };
}

function _songMelodyShapeNotes(c) {
  const { params, genre, substyle, freestyleMode, oneNoteMelody, structStr, resolvedHookStyle, _princeActive, structure, emotionalArc, intervalMap, mood } = c;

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
  return { oneNoteMelodyNote, intervalMapNote };
}

module.exports = { _songIntroAndChorusNotes, _songSettingAndCraft, _songRhymeAndEraNotes, _songGraftAndKey, _songKeyArcAndSyllables, _songPrinceAndCliche, _songProductionAndBass, _songChorusIntro, _songMelodyShapeNotes };
