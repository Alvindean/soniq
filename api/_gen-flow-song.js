// Flow "flow-song": ONE AI call, concept → SONIQ brain → finished song.
// Returns { title, lyrics, sunoPrompt, excludeStyles, genre, fusion }.
// Metered by the same plan/limit gate as normal generate.
const { validatePhrase } = require('./_loop_anchor');
const { withPlan, limitReached, recordUsage } = require('./_gen-gate');
const { flowCallAI } = require('./_gen-ai');
const { BARE_PARENTS, classifyGenre, moodToBrainMood, randomSubstyle } = require('./_gen-genres');
const { GENRE_LOCK } = require('./_gen-genre-lock');
const { buildSunoPrompt, scrubArtistRefs, scrubLyricsPrompt } = require('./_gen-suno-prompt');

// Loop Anchor is Pro+: free, founding_t2 and legacy starter are locked out.
const LOOP_ANCHOR_PLANS = new Set(['pro', 'pro_annual', 'studio', 'studio_annual', 'founding', 'founding_t1', 'founding_t1_annual']);
const PLATINUM_PLANS = new Set(['studio', 'studio_annual', 'founding', 'founding_t1', 'founding_t1_annual', 'founding_t2', 'founding_t2_annual', 'pro', 'pro_annual']);
const PROMPT_INJECTION_RE = /(>>>|<<<|\bsystem\s*:|\bassistant\s*:|\buser\s*:|\bignore\s+previous\s+instructions\b|\boverride\s*:|```)/i;
// ~1500 tokens for a 3-minute song + ~350 for the lean brief tail.
const SONG_MAX_TOKENS = 2200;
// Leaves ~8s of Vercel's 60s for parsing, settings, usage and a slow Supabase.
const SONG_BUDGET_MS = 52000;

// Excludes/avoid styles (body.exclude as array or comma/newline string, or the
// VD picker's negativeAdd): ASCII, 40 chars, 10 max, deduped, "no " stripped
// (the engine adds it back).
function parseExcludes(src) {
  if (!src) return [];
  const arr = Array.isArray(src) ? src : (typeof src === 'string' ? src.split(/[,\n]/) : []);
  const safe = /^[a-z0-9 _\-()'/]{1,40}$/;
  return arr
    .map(s => String(s || '').trim().toLowerCase().replace(/^no\s+/, ''))
    .filter(s => s && safe.test(s))
    .filter((s, i, a) => a.indexOf(s) === i)
    .slice(0, 10);
}

// Loop-anchor phrase: printable ASCII, 2–80 chars, no prompt injection, and
// it must pass the syllable/quality check the UI advertises.
function parseAnchor(src) {
  if (!src || typeof src !== 'string') return null;
  const phrase = src.trim().slice(0, 80);
  if (!phrase || phrase.length < 2) return null;
  if (!/^[\x20-\x7E]+$/.test(phrase)) return null;
  if (PROMPT_INJECTION_RE.test(phrase)) return null;
  const result = validatePhrase(phrase);
  if (!result || !result.ok) return null;
  return result.normalized || phrase;
}

function anchorPhrase(body, ctx) {
  if (!(ctx.isAdmin || LOOP_ANCHOR_PLANS.has(ctx.plan))) return null; // stripped silently
  return parseAnchor(body.loopAnchorPhrase || (body.loopAnchor && body.loopAnchor.phrase) || '');
}

// Genre from the concept; if the concept names none, from spec.genre.
// A bare parent label gets a random subtype for variety unless the spec
// names a substyle.
function flowGenre(concept, spec) {
  const fromConcept = classifyGenre(concept);
  const cls = fromConcept.score > 0 ? fromConcept : classifyGenre(spec.genre || concept);
  let label = cls.label;
  let substyle = (spec && spec.substyle) || '';
  if (!substyle) substyle = BARE_PARENTS.has(label) ? randomSubstyle(cls.brainKey, label) : label;
  if (substyle && BARE_PARENTS.has(label)) label = substyle;
  return { cls, brainGenre: cls.brainKey, label, substyle, fusionLabel: cls.fusion ? cls.fusion.label : null };
}

function brainPrompt(f, ctx) {
  const brain = require('./_brain.js');
  const built = brain.buildSongPrompt({
    genre: f.brainGenre,
    substyle: f.substyle,
    blend: f.cls.fusion ? { genre2: f.cls.fusion.brainKey, ratio: 65 } : {},
    topic: f.concept,
    mood: f.brainMood,
    vocal: f.spec.vocal || 'any',
    structure: 'standard',
    era: 'current',
    length: 'short',
    leanBrief: true,
    quality: f.platinum ? 'viral' : 'high',
    bracketMode: 'suno',
    platform: 'suno',
    platinum: f.platinum,
    lyricTier: f.platinum ? 'street' : 'radio',
    isAdmin: ctx.isAdmin,
    plan: ctx.plan,
    emotionalVelocity: 'auto',
    surprise: { intensity: 'medium', autoMode: true },
    vocalDescriptors: f.exclude.length ? { autoMode: true, negativeAdd: f.exclude } : { autoMode: true },
    loopAnchor: f.anchorPhrase ? { phrase: f.anchorPhrase } : undefined,
  });
  if (!built || !built.system || !built.prompt) throw new Error('Brain returned empty prompt');
  return built;
}

// Lean prompt used when the brain cannot build one.
function fallbackPrompt(f) {
  const avoidLine = f.exclude.length
    ? `\n\nSTRICTLY AVOID these styles/sounds/techniques anywhere in the lyrics, production hints, or section tags: ${f.exclude.join(', ')}.`
    : '';
  const anchorLine = f.anchorPhrase
    ? `\n\nThe phrase "${f.anchorPhrase}" MUST appear in the chorus verbatim and loop in the outro.`
    : '';
  return {
    system: 'You are a world-class songwriter. Write ONE complete, performance-ready 3-minute song.',
    prompt: `Write a complete 3-minute ${f.genreLabel} song about: ${f.concept}\n\nFirst line MUST be [Verse 1]. Tag every section. Lyrics only.${avoidLine}${anchorLine}`
  };
}

function songPrompt(f, ctx) {
  try {
    return brainPrompt(f, ctx);
  } catch (brainErr) {
    console.error('[flow-song] brain.buildSongPrompt failed, falling back to lean prompt:', brainErr && brainErr.message);
    return fallbackPrompt(f);
  }
}

// Everything the song is built from, in the order Flow decides it.
function flowPlan(body, concept, ctx) {
  const spec = body.spec || {};
  const exclude = parseExcludes(body.exclude || (body.vocalDescriptors && body.vocalDescriptors.negativeAdd));
  const phrase = anchorPhrase(body, ctx);
  const g = flowGenre(concept, spec);
  const brainMood = moodToBrainMood(spec.mood || (spec.moodArc && spec.moodArc.end) || concept);
  const f = {
    concept, spec, exclude, anchorPhrase: phrase, cls: g.cls, brainGenre: g.brainGenre, genreLabel: g.label,
    substyle: g.substyle, fusionLabel: g.fusionLabel, brainMood, platinum: ctx.isAdmin || PLATINUM_PLANS.has(ctx.plan),
  };
  f.sunoPrompt = buildSunoPrompt({
    brainGenre: f.brainGenre, substyle: spec && spec.substyle, brainMood, genreLabel: f.genreLabel,
    fusionLabel: f.fusionLabel, lockDirective: GENRE_LOCK[f.genreLabel] || '', anchorPhrase: phrase, spec,
  });
  return f;
}

async function writeLyrics(f, built, ctx, res) {
  const t0 = Date.now();
  console.log('[flow-song] start', {
    userId: ctx.user && ctx.user.id, plan: ctx.plan, platinum: f.platinum, genre: f.brainGenre,
    promptChars: built.prompt.length,
    hasAnthropic: !!(process.env.ANTHROPIC_API_KEY || process.env.Claude || process.env.CLAUDE),
    hasOpenRouter: !!process.env.OPENROUTER_API_KEY,
  });
  try {
    const lyrics = await flowCallAI(ctx.body, [{ role: 'user', content: built.prompt }], built.system, SONG_MAX_TOKENS, SONG_BUDGET_MS);
    console.log('[flow-song] ai-ok', { ms: Date.now() - t0, lyricChars: lyrics.length });
    return lyrics;
  } catch (e) {
    console.error('[flow-song] ai-fail', {
      ms: Date.now() - t0, msg: e && e.message,
      stack: e && e.stack && e.stack.split('\n').slice(0, 3).join(' | '),
    });
    res.status(500).json({
      error: (e && e.message) || 'Lyric generation failed', notCharged: true,
      message: 'No song generated — you were not charged. Try again.',
    });
    return null;
  }
}

function excludeStyles(f) {
  try {
    return require('./_brain.js').buildSunoSettings({
      genre: f.brainGenre, mood: f.brainMood, substyle: f.substyle, userExcludes: f.exclude,
    }).excludeStyles || [];
  } catch { return []; } // non-fatal — omit the excludes if the brain is unavailable
}

const songTitle = (spec, concept) => spec.title || (concept.split(/[.,—–\-]/)[0] || 'Untitled').trim().slice(0, 60);

async function flowSong(req, res, session) {
  const concept = (req.body.concept || '').trim();
  if (!concept) return res.status(400).json({ error: 'concept is required' });
  if (concept.length > 1000) return res.status(400).json({ error: 'concept must be 1000 chars or fewer' });
  const ctx = await withPlan(session);
  if (await limitReached(ctx, res)) return;

  const f = flowPlan(req.body, concept, ctx);
  const built = songPrompt(f, ctx);
  const lyrics = await writeLyrics(f, built, ctx, res);
  if (lyrics === null) return;
  const sunoPrompt = scrubArtistRefs(f.spec.sunoPrompt || f.sunoPrompt || '');
  const cleanLyrics = scrubLyricsPrompt(lyrics);
  recordUsage(ctx);
  return res.status(200).json({
    title: songTitle(f.spec, concept),
    lyrics: cleanLyrics.trim(),
    sunoPrompt,
    excludeStyles: excludeStyles(f),
    genre: f.genreLabel,
    fusion: f.fusionLabel || null,
  });
}

module.exports = { flowSong };
