// SONIQ Brain — Helpers for buildSongPrompt (archetype picks, rhythm feel, era notes). (A part of _brain.js, which exports everything.)
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { pickRandom } = require('./_brain-brackets-utils');
const { ERA_VOCABULARY } = require('./_brain-archetypes-hooks');
const { EMOTIONAL_ARCS } = require('./_brain-genre-gates');

// Weighted archetype picker:
// 70% → one of the genre's preferred list (slight bias toward first = most canonical)
// 30% → fully random from entire pool (surprise / rule-break)
// Weighted pick toward earlier preferred names: index 0 gets weight 4, index 1 → 3, etc.
function _pickPreferredArchetype(fullPool, preferredNames) {
  const weights = preferredNames.map((_, i) => Math.max(4 - i, 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < preferredNames.length; i++) {
    r -= weights[i];
    if (r > 0) continue;
    const found = fullPool.find(a => a.name === preferredNames[i]);
    if (found) return found;
  }
  return pickRandom(fullPool.filter(a => preferredNames.includes(a.name)) || fullPool);
}

function pickWeightedArchetype(fullPool, preferredNames) {
  if (!preferredNames || !preferredNames.length) return pickRandom(fullPool);
  const usePref = Math.random() < 0.70;
  if (usePref) return _pickPreferredArchetype(fullPool, preferredNames);
  return pickRandom(fullPool);
}

// ═══════════════════════════════════════════════════════════════════════════
// SWING DNA / SYLLABLE DENSITY / SOUTHPAW — restored (originally 9ce21fc,
// lost in a later brain rewrite while the UI kept sending the params).
// Opt-in: only an explicit pick adds a note.
// ═══════════════════════════════════════════════════════════════════════════
const SWING_LEVELS = {
  straight: {
    label:   'Straight',
    ratio:   '50/50',
    feel:    'Dead straight — every note lands exactly on the grid. Machine precision.',
    suno_tag:'quantized, tight grid, straight rhythm, on the beat',
    production: 'All instruments quantized to grid. Kick on beat 1, snare on beat 3. Hi-hats perfectly even. Tight, locked, clinical.',
    lyric_rules: 'Dense syllables — pack every beat. Lines are even and precise. Internal rhymes hit every 2-3 syllables. Consonants are sharp. 8-14 syllables per bar.',
    syllable_range: '8–14 per bar',
  },
  shuffle: {
    label:   'Shuffle',
    ratio:   '58/42',
    feel:    'Slight shuffle — a loose, breathing human feel. The groove leans without fully swinging.',
    suno_tag:'shuffle groove, slightly swung, loose feel, human timing',
    production: 'Hi-hats swung at 58/42. Snare lands slightly behind beat 2 and 4. Bass note elongated on the downbeat. Gives warmth without full jazz swing.',
    lyric_rules: 'Medium density — some lines breathe, some pack tight. Allow vowels to stretch on emotional words. 6–9 syllables per bar. Mix lines that push against the beat with ones that lean back.',
    syllable_range: '6–9 per bar',
  },
  swing: {
    label:   'Heavy Swing',
    ratio:   '67/33',
    feel:    'Full triplet swing — notes arrive in groups of three. The groove breathes and drags.',
    suno_tag:'heavy swing, triplet feel, behind the beat',
    production: 'Full triplet subdivision. Hi-hats and snare swing at 67/33. Drums land slightly late. Bass slides into pitch. The groove breathes — never fill every 16th note. Space IS the music.',
    lyric_rules: 'Sparse and spacious — triplet phrasing with natural rests between clusters. Write in 3-syllable groups. Choose words with open vowels (love, soul, gold, home). 3–6 syllables per bar.',
    syllable_range: '3–6 per bar',
  },
};

const SYLLABLE_DENSITY_RULES = {
  dense:  'SYLLABLE DENSITY — Dense: Pack syllables tightly. 10–16 syllables per bar. Internal rhymes every 2-3 syllables. Lines should feel rapid and full — every slot filled.',
  normal: 'SYLLABLE DENSITY — Normal: Standard phrasing for the genre. 6–10 syllables per bar. Balance density with space. Natural, conversational rhythm.',
  sparse: 'SYLLABLE DENSITY — Sparse: Minimal words, maximum space. 3–6 syllables per bar. Choose each word as if it costs something — what you don\'t say matters as much as what you do.',
};

const SOUTHPAW_NOTE = `

SOUTHPAW RHYME SCHEME — Deferred/Scattered (The Freeway Principle):
RULE: Do NOT resolve rhymes where expected. Plant a rhyme in line 2 — pay it off in line 5 or 6. The listener's ear holds an unresolved tension until the payoff arrives late.
TECHNIQUE 1 — Deferred rhyme: Set up A in bar 1, B in bar 2, then A returns in bar 5 and B in bar 7. Cross-stitch rhymes across 4-6 bars instead of adjacent lines.
TECHNIQUE 2 — Cross-bar phrasing: Lines can START slightly before or AFTER the bar line — they "sit against" the grid rather than landing on the beat. The phrase carries across the barline.
TECHNIQUE 3 — Scattered internal rhymes: Not every bar needs to rhyme with the adjacent bar. Let a word in bar 3 echo a word from bar 1 that nobody expected.
TECHNIQUE 4 — Unresolved tension: Leave ONE rhyme per verse deliberately unpaid. The ear waits for it. Sometimes the silence IS the payoff.
APPLICATION IN ALL GENRES:
- In rap: flow phrases across the barline, plant rhymes 3-4 bars early
- In country/folk: conversational lines that rhyme irregularly, like speech
- In gospel: unexpected rhyme arrival creates revelation effect — the "turn" lands late
- In pop: hook can delay its rhyme by one full bar, creating a "lean-in" moment
- In jazz/neosoul: lyric phrasing mirrors the bebop concept of delayed resolution
The goal: make the listener ACTIVE. They're tracking the rhyme thread. When it arrives late, the reward is bigger.`;

function _rhythmFeelNote(genre, swing, syllableDensity, southpaw) {
  let out = '';
  const sw = SWING_LEVELS[swing];
  const dens = syllableDensity && syllableDensity !== 'auto' ? SYLLABLE_DENSITY_RULES[syllableDensity] : '';
  if (sw) {
    out += `\n\nRHYTHM DNA — Swing: ${sw.label} (${sw.ratio} subdivision):\nFeel: ${sw.feel}\nProduction: ${sw.production}\nLyric writing: ${dens || sw.lyric_rules}\nVerse lines: target ${sw.syllable_range}.\nInclude this in the SONG PROMPT: "${sw.suno_tag}"`;
  } else if (dens) {
    out += `\n\n${dens}`;
  }
  if (southpaw === true) out += SOUTHPAW_NOTE;
  return out;
}

function _eraNotes(era, eraUndertone) {
  // ── Era vocabulary injection ────────────────────────────────────────────
  const _eraVoc = ERA_VOCABULARY[era];
  const eraVocNote = _eraVoc
    ? `\n\nERA ANCHORS (${_eraVoc.label}): Weave 2-3 of these into the lyrics to lock the song in its era: ${_eraVoc.anchors.slice(0,8).join(', ')}. Forbidden anachronisms: ${_eraVoc.forbidden.slice(0,5).join(', ')}.`
    : '';

  // ── Era UNDERTONE — secondary era tint for V2 / bridge ──────────────────
  const _undEra = (eraUndertone && eraUndertone !== era) ? ERA_VOCABULARY[eraUndertone] : null;
  const eraUndertoneNote = _undEra
    ? `\n\nERA UNDERTONE (${_undEra.label}): Verse 2 and the bridge should tint with vocabulary from this era — pull 1-2 anchors from: ${_undEra.anchors.slice(0,6).join(', ')}. This is a TEXTURE layer; do not let it overpower the primary era. The contrast between the two eras IS the craft move.`
    : '';
  return { eraVocNote, eraUndertoneNote };
}

function _invertCounterNote(genre, genreLabel, invertCounter) {
  // ── INVERT COUNTER-MELODY — flip where the genre's counter-melody lives
  let invertCounterNote = '';
  if (invertCounter && GENRE_BIBLE[genre] && GENRE_BIBLE[genre].counter) {
    const _c = GENRE_BIBLE[genre].counter;
    invertCounterNote = `\n\n🔄 COUNTER-MELODY INVERSION:
In ${genreLabel}, the counter-melody normally lives here: ${_c.map || 'standard section placement'}.
INVERT IT. Put the counter-melody where it does NOT normally belong (e.g. move a chorus-level counter into the verses, or move a verse-level counter into the chorus, or pull the bridge counter out and let the bridge run naked). Leave the sections that normally carry the counter deliberately sparse — the missing voice should feel felt.
This is a structural rule-break, not a cosmetic one. Describe the inversion explicitly in the COUNTERMELODY and SONG PROMPT sections.`;
  }
  return invertCounterNote;
}

function _emotionalArcNote(emotionalArc) {
  // ── Emotional arc injection ─────────────────────────────────────────────
  const _arcData = EMOTIONAL_ARCS[emotionalArc];
  const emotionalArcNote = _arcData
    ? `\n\nEMOTIONAL ARC — "${_arcData.name}":\n${_arcData.arc}`
    : '';
  return emotionalArcNote;
}

function _seedLineNote(_cleanSeed) {
  const seedLineNote = _cleanSeed
    ? `\n\nSEED LINE (build the entire song around this line): "${_cleanSeed}" — This is the anchor. Every chorus, every verse must orbit this line. It MUST appear verbatim, word-for-word, unedited, as the opening or closing line of the chorus. This is non-negotiable. Do not paraphrase, do not alter a single word.`
    : '';
  return seedLineNote;
}

function _syllableCapNote(syllableCap) {
  const _capNote    = syllableCap > 0 ? ` HARD CAP: no line may exceed ${syllableCap} syllables — enforce strictly.` : '';
  return _capNote;
}

function _dualPerspNote(dualPerspective) {
  // ── Dual perspective (antagonist POV in Verse 2) ────────────────────────
  const dualPerspNote = dualPerspective
    ? `\n\nDUAL PERSPECTIVE RULE: Verse 2 MUST be written from the antagonist's or opposite perspective. If Verse 1 is the protagonist's longing, Verse 2 is the other person's detachment. If Verse 1 is anger, Verse 2 is the accused person's justification. This creates dramatic tension and forces the listener to hold two truths simultaneously.`
    : '';
  return dualPerspNote;
}

function _avoidHookNote(avoidHookPatterns) {
  const avoidHookNote = avoidHookPatterns && avoidHookPatterns.length > 0
    ? `\n\nHOOK PATTERN AVOIDANCE: These hook/chorus opening lines were used in this user's recent songs — do NOT open any [Hook] or [Chorus] section with similar phrasing, structure, or imagery: ${avoidHookPatterns.map(p => `"${p}"`).join(', ')}. The hook is the song's signature — find a fresh first line every time.`
    : '';
  return avoidHookNote;
}

function _platformNote(platform) {
  const platformNotes = {
    suno:   'PLATFORM: Suno — Use bracket tags precisely: [Verse 1], [Chorus], [Bridge], [Pre-Chorus], [Outro]. Keep SONG PROMPT under 800 characters for best results. Use [Instrumental] for gaps. Suno reads bracket tags as structural cues.',
    udio:   'PLATFORM: Udio — Section tags work differently: Udio responds well to emotional descriptors in brackets, e.g. [Verse - melancholic], [Chorus - anthemic]. Keep SONG PROMPT under 300 characters. Udio prefers genre descriptors over instrument lists.',
    stable: 'PLATFORM: Stable Audio — Optimise the SONG PROMPT as a single dense style description (no brackets needed in lyrics for Stable Audio). Focus the style prompt on texture, mood, and instrumentation — it processes audio descriptions, not musical structure tags.',
  };
  const platformNote = platformNotes[platform] || platformNotes.suno;
  return platformNote;
}

function _coachRewriteNote(coachInstruction, originalLyrics) {
  const _coachI = (coachInstruction && typeof coachInstruction === 'string') ? coachInstruction.trim().slice(0, 4000) : '';
  const _origL  = (originalLyrics && typeof originalLyrics === 'string') ? originalLyrics.trim().slice(0, 6000) : '';
  const coachRewriteNote = (_coachI && _origL) ? `

🎓 COACH-DRIVEN REWRITE — this is NOT a fresh-page generation. You are rewriting an existing song to address specific weaknesses identified by an AI feedback coach. Preserve the topic + emotional intent; transform craft.

ORIGINAL LYRICS (the version that was analyzed):
${_origL}

COACH FEEDBACK (every weakness identified MUST be addressed in your rewrite):
${_coachI}

REWRITE RULES:
- Address EVERY weakness the coach identified — do not cherry-pick.
- Preserve the topic, emotional arc, and any imagery anchors that worked.
- The rewrite should feel like the SAME song made better, not a different song. A listener who knew the original should recognize the bones and feel the upgrade.
- If the coach identified a weak hook, rewrite the hook. If the coach said V2 = V1 in synonyms, rewrite V2 along a new axis. If the coach said the opening was weak, replace it.
- The full Soniq craft system below ALSO applies — lyric tier, region, edge, academic frameworks, craft mechanics. Apply them on top of the coach fixes.
- Do NOT include the coach feedback or the original lyrics in your output. Only emit the rewritten song in the standard format.

` : '';
  return coachRewriteNote;
}

// A request wants a SUNG hook when the hook style, vocal text, a grafted
// chorus, a sung blend partner or a sung featured guest says so.
const _SUNG_HOOK_STYLES = new Set(['Smooth Sung', 'Melodic Auto-Tune', 'Vocal Run / Melisma Hook', 'Gospel Vamp', 'Half-Sung', 'Octave Jump', 'Final-Chorus Key Change', 'Wordless Singalong', 'Whisper-to-Shout']);
const _SUNG_GENRES = new Set(['pop', 'rnb', 'neosoul', 'gospel', 'country', 'kpop', 'cpop', 'latin', 'reggaeton', 'afrobeats', 'folk', 'ss', 'jazz', 'rock', 'altrock', 'reggae', 'tvmusical', 'bossa', 'bollywood']);
function _wantsSungHook(p) {
  p = p || {};
  if (_SUNG_HOOK_STYLES.has(p.hookStyle)) return true;
  if (/\b(sung|sing|singer|singing|melodic|croon|harmon)/i.test(String(p.vocal || ''))) return true;
  if (p.graftGenre && (p.graftSection || 'chorus') === 'chorus' && _SUNG_GENRES.has(p.graftGenre)) return true;
  if (p.blend && _SUNG_GENRES.has(p.blend.genre2)) return true;
  if (p.featuredGuest && p.featuredGuest.on && /sung|sing/i.test(String(p.featuredGuest.delivery || ''))) return true;
  return false;
}
function _wantsAutotune(p) {
  p = p || {};
  return p.hookStyle === 'Melodic Auto-Tune' || /auto-?tune/i.test(String(p.vocal || ''));
}

module.exports = { pickWeightedArchetype, SYLLABLE_DENSITY_RULES, _rhythmFeelNote, _eraNotes, _invertCounterNote, _emotionalArcNote, _seedLineNote, _syllableCapNote, _dualPerspNote, _avoidHookNote, _platformNote, _coachRewriteNote, _wantsSungHook, _wantsAutotune };
