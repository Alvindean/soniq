// SONIQ Brain — Feedback coach and smart lyric editor prompts. (A part of _brain.js, which exports everything.)
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { MUSIC_THEORY_BIBLE } = require('./_brain-music-theory');
const { HIT_CRAFT_II_LABELS } = require('./_brain-hit-craft-core');
const { HIT_CRAFT_LABELS, buildHitCraftLensNote, buildLyricCraftNote, checkHitCraft } = require('./_brain-hit-craft-tuning');
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { sanitizeInput } = require('./_brain-brackets-utils');

// ═══════════════════════════════════════════════════════
// AI FEEDBACK COACH
// ═══════════════════════════════════════════════════════
const FEEDBACK_DIMENSIONS = {
  hook_strength:    { label: 'Hook Strength',    desc: 'Is the hook instantly memorable? Does it carry the emotional core? Would a stranger sing it back after one listen?' },
  emotional_arc:    { label: 'Emotional Arc',    desc: 'Does the song travel emotionally? Verse 1 → Verse 2 → Bridge should escalate, not repeat the same emotional level.' },
  specificity:      { label: 'Specificity',      desc: 'Are images concrete and specific (house number, dog name, exact feeling) or vague and generic? Specificity creates universality.' },
  rhyme_scheme:     { label: 'Rhyme & Flow',     desc: 'Are rhymes forced or natural? Do they land on stressed syllables? Are there internal rhymes adding density?' },
  structure:        { label: 'Structure',        desc: 'Does the section order serve the song? Is anything missing (pre-chorus tension, bridge reframe)? Does anything overstay its welcome?' },
  genre_authenticity: { label: 'Genre Authenticity', desc: 'Does it sound like it belongs in this genre? Does it use the genre\'s conventions or fight them?' },
  opening_line:     { label: 'Opening Line',     desc: 'The first line is the handshake. Is it strong enough to make someone stop scrolling? Does it establish world, character, or conflict immediately?' },
  bridge:           { label: 'Bridge / Turn',    desc: 'Does the bridge offer a new perspective, reframe the chorus, or take the song somewhere unexpected? Or does it just repeat?' },
  suno_readiness:   { label: 'Suno Readiness',   desc: 'Are section tags correct? Are any lines too long for natural delivery? Is the style prompt optimized for this genre?' }
};

function _feedbackGenreContext(c) {
  const { genre } = c;
  const genreData = GENRE_BIBLE[genre] || {};
  const genreDNA = genreData.dna || 'No genre-specific rules available.';
  const genreKeys = genreData.keys ? genreData.keys.join('\n- ') : 'None';
  const genreStructure = genreData.structure || 'Standard song structure.';
  const genreVocables = genreData.vocables ? `Vocable signature: ${genreData.vocables.sounds} — ${genreData.vocables.notes}` : '';
  const genreLabel = GENRE_LABELS[genre] || genre;

  const system = 'You are Soniq\'s AI Feedback Coach — a world-class music producer, songwriter, and A&R consultant. Give honest, specific, actionable feedback. Name actual lines. Be direct. Do not flatter. A songwriter must be able to act on every note.';
  return { genreDNA, genreKeys, genreStructure, genreVocables, genreLabel, system };
}

function _feedbackRubricText({ genreLabel, topic, genre, genreDNA, genreStructure, genreKeys, genreVocables, lyrics }) {
  return `You are analyzing ${genreLabel} song lyrics${topic ? ` about "${topic}"` : ''}. Use your full knowledge of this genre's rules to give expert feedback.

You are Soniq's AI Feedback Coach — a world-class music producer, songwriter, and A&R consultant who has worked across every genre. You give honest, specific, actionable feedback. You do not flatter. You identify what is working, what is not, and exactly how to fix it.

GENRE: ${genre || 'unknown'}
TOPIC/CONCEPT: ${topic || 'not specified'}

GENRE RULES FOR ${(genre || '').toUpperCase()}:
DNA: ${genreDNA}
Structure: ${genreStructure}
Key rules:
- ${genreKeys}
${genreVocables}

LYRICS TO ANALYZE:
${lyrics}

YOUR TASK — Analyze these lyrics across 9 dimensions. For each dimension give:
1. A score: ⭐⭐⭐⭐⭐ (5 = exceptional) — be honest, most songs score 2-3 on most dimensions
2. One sentence on what is working
3. One concrete, specific fix if score is under 4 — not vague advice, an actual rewrite suggestion or specific technique

DIMENSIONS TO COVER:
${Object.entries(FEEDBACK_DIMENSIONS).map(([k,v]) => `**${v.label}**: ${v.desc}`).join('\n')}

HIT CRAFT SCORECARD (after the dimensions): grade EACH of the twenty-two Hit Craft techniques (Core I and Core II) as ✅ present / ⚠️ weak / ❌ missing, quote the line that shows it (or where it should go), and give a one-line fix written the way this genre plays it:
${Object.values(HIT_CRAFT_LABELS).concat(Object.values(HIT_CRAFT_II_LABELS)).join(' · ')}
${buildHitCraftLensNote(genre, '', '')}
Automatic text check (advisory, count-based — confirm by reading): ${(() => { try { const h = checkHitCraft(lyrics); return h.issues.length ? h.issues.join('; ') : 'density, micro-repetition, repetition types and scene movement all pass'; } catch (_) { return 'n/a'; } })()}

OVERALL VERDICT:
After the 9 dimensions, give:
- STRONGEST MOMENT: The single best line or section in the song, and why it works
- WEAKEST MOMENT: The single weakest line or section, with a specific rewrite
`;
}

function _feedbackScorecardText({ genre }) {
  return `- ONE PRIORITY FIX: If the writer could only fix one thing before recording this song, what is it?
- GENRE VERDICT: Does this song belong in ${genre || 'its genre'}? What one production note would make it land harder?
- SUNO V6 SECTION EDITS: 1-3 fixes the writer can apply to the EXISTING track with Suno v6's section edit instead of regenerating (a changed word or line, a delivery change, an instrument or energy change, a voice that drifted in a duet). Write each as one ready-to-paste line in exactly this form: "In the [Section], [change]. Leave every other section exactly as it is."

FORMAT: Use the exact dimension labels above as headers. Be direct. Be specific. Name the actual lines. A songwriter should be able to act on every note you give.`;
}

function _feedbackPrompt(c) {
  const { lyrics, genre, topic, genreDNA, genreKeys, genreStructure, genreVocables, genreLabel } = c;

  const prompt = (_feedbackRubricText({ genreLabel, topic, genre, genreDNA, genreStructure, genreKeys, genreVocables, lyrics }) + _feedbackScorecardText({ genre }));
  return { prompt };
}

function buildFeedbackPrompt(lyrics, genre, topic) {
  lyrics = sanitizeInput(lyrics || '', 8000);
  genre = sanitizeInput(genre || '', 50);
  topic = sanitizeInput(topic || '', 300);
  const c = { lyrics, genre, topic };
  Object.assign(c, _feedbackGenreContext(c));
  Object.assign(c, _feedbackPrompt(c));
  const { system, prompt } = c;
  return { prompt, system };
}

// ── Editor Prompt Builder ─────────────────────────────────────────────────────
// Builds a context-rich edit prompt using GENRE_BIBLE DNA + full song metadata.
// Called by stream.js action='edit' — gives the editor access to the full bible.
function _editGenreContext(c) {
  const { p } = c;
  const genre  = p.genre  || 'pop';
  const gb     = GENRE_BIBLE[genre] || GENRE_BIBLE.pop || {};
  const mtb    = MUSIC_THEORY_BIBLE || {};

  // Genre-specific scales
  const scales = (mtb.genreScales || {})[genre] || [];

  // Genre-relevant progressions
  const allProgs = mtb.progressions || {};
  const genreProgs = Object.entries(allProgs)
    .filter(([, v]) => (v.genres || []).includes(genre))
    .map(([name, v]) => `${name}: ${v.prog} — ${v.feel}`)
    .join('\n  ');

  // Genre keys / rules
  const genreKeys = (gb.keys || []).map(k => `• ${k}`).join('\n');

  // Outliers — songs that broke the rules in this genre
  const outliers = (gb.outliers || [])
    .map(o => `• ${o.song}: ${o.rule} → ${o.result}`)
    .join('\n');
  return { genre, gb, scales, genreProgs, genreKeys, outliers };
}

function _editContextBlock(c) {
  const { p, genre } = c;

  // Song context block
  const ctx = [
    p.title          && `Title: "${p.title}"`,
    `Genre: ${genre}`,
    p.topic          && `Topic: ${p.topic}`,
    p.mood           && `Mood: ${p.mood}`,
    p.style          && `Production Style: ${p.style}`,
    p.brief          && `Song Brief: ${p.brief}`,
    p.chords         && `Chord Progression: ${p.chords}`,
    p.theoryAnalysis && `Theory Notes: ${p.theoryAnalysis}`,
    p.verdict        && `Current Quality Assessment: ${p.verdict}`,
  ].filter(Boolean).join('\n');
  return { ctx };
}

function _editSystem(c) {
  const { genre, gb, scales, genreProgs, genreKeys, outliers } = c;

  const system = `You are SONIQ's master lyric editor — a world-class songwriter, music producer, and A&R consultant.

═══ GENRE DNA: ${genre.toUpperCase()} ═══
${gb.dna || ''}

STRUCTURE GUIDE:
${gb.structure || ''}

GENRE RULES:
${genreKeys}

SCALES FOR THIS GENRE: ${scales.join(', ')}

CHORD PROGRESSIONS THAT WORK:
  ${genreProgs || 'Standard I-IV-V-I'}

NORM-BREAKERS (songs that broke the rules and won):
${outliers || 'None documented'}

YOUR JOB: Apply ONLY the requested edit. Honor the genre DNA above. Preserve the song's voice, theme, and emotional arc. Return ONLY the complete revised lyrics with [Section] tags — no commentary, no explanation.`;
  return { system };
}

function _editPrompt(c) {
  const { p, genre, ctx } = c;

  // Lyric craft toolkit — applies to revise/edit flow too. If the edit
  // instruction is a craft-level rewrite (make hook punchier, deeper verse,
  // new bridge), the editor benefits from the same money-line / storytelling
  // / comedy-mode rules as the original generate.
  const craftNote = buildLyricCraftNote(genre, p.mood, p.topic, p.substyle || '', p.genre2 || '');
  const speedGearsNote = buildSpeedGearsNote(genre, p.mood, p.topic, p.structure === 'gear_shift_escalation');
  const lyricTierNote = buildLyricTierNote(genre, p.lyricTier);
  const velocityNote = buildEmotionalVelocityNote(genre, p.emotionalVelocity);
  const academicNote = buildAcademicFrameworkNote(genre, p.era);
  const edgeNote = buildEdgeNote(p.edgeMode, p.lyricTier, genre);
  const regionNote = buildRegionNote(genre, p.region);

  const prompt = `SONG CONTEXT:
${ctx}

EDIT INSTRUCTION: "${p.instruction}"

CURRENT LYRICS:
${p.lyrics}${craftNote}${speedGearsNote}${lyricTierNote}${academicNote}${edgeNote}${regionNote}${velocityNote}${buildCraftFirewallNote()}${buildMetaphorBalanceNote()}${buildMetaphorPaletteNote(genre)}`;
  return { prompt };
}

function buildEditPrompt(p) {
  const c = { p };
  Object.assign(c, _editGenreContext(c));
  Object.assign(c, _editContextBlock(c));
  Object.assign(c, _editSystem(c));
  Object.assign(c, _editPrompt(c));
  const { system, prompt } = c;
  return { prompt, system };
}

module.exports = { FEEDBACK_DIMENSIONS, buildFeedbackPrompt, buildEditPrompt };
