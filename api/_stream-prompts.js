// Server-side prompt building for /api/stream (keeps the brain's IP on the
// server). Each action returns either
//   { prompt: { messages, system, max_tokens }, meta? }  → go generate, or
//   { reply(res) }                                        → answer right away.
const {
  stampPlan, genreGate, prepareSongParams, prepareLuckyParams, preparePrismParams, prismConceptInput
} = require('./_stream-params');
const { redisIncrExpire } = require('./_lib-redis');
const { getThisMonth } = require('./_lib-usage');
const { PAID_PLANS, TOP_PLANS } = require('./_stream-plans');

const SONIQ_SYSTEM = 'You are Soniq, an expert AI music producer and songwriter. Follow all instructions carefully and output only the requested song content.';
const VARIANT_SYSTEM = 'You are Soniq, an expert music producer and songwriter. Follow the instructions exactly and output only the requested content.';
const REGEN_LINE_OVERRIDE = '\n\n=== OUTPUT OVERRIDE (this request only) ===\n'
  + 'Disregard the "complete revised lyrics" instruction above. You are rewriting exactly ONE line. '
  + 'Return ONLY that single rewritten line as plain text — no [Section] tags, no quotes, '
  + 'no surrounding lines, no markdown, no commentary. One line. Nothing else.';

const brainModule = () => require('./_brain');
const replyJson = (status, payload) => ({ reply: (res) => res.status(status).json(payload) });
const fromBuilt = (built, max_tokens, system = built.system) =>
  ({ prompt: { messages: [{ role: 'user', content: built.prompt }], system, max_tokens } });

// Runs a builder; any throw becomes a 500 with the given label.
function guarded(logLabel, errLabel, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`${logLabel}:`, err.message);
    return replyJson(500, { error: `${errLabel}: ${err.message}` });
  }
}

function variantPrompt(body) {
  const { buildVariantPrompt } = brainModule();
  const song = {
    title: body.title || 'Untitled', lyrics: body.lyrics || '', genre: body.genre || '',
    genre2: body.genre2 || '', topic: body.topic || ''
  };
  try {
    const content = buildVariantPrompt(body.variant, song);
    // 4096: variants rewrite full songs + the v6 style prompt (2048 cut off).
    return { prompt: { messages: [{ role: 'user', content }], system: VARIANT_SYSTEM, max_tokens: 4096 } };
  } catch {
    return { reply: (res) => { res.status(400).end('Unknown variant: ' + body.variant); } };
  }
}

// Prompt intelligence — sync suggestions, no streaming.
function suggestReply(body) {
  return guarded('Prompt intelligence error', 'Suggest error', () => {
    const result = brainModule().buildPromptIntelligence(body.params || {});
    return { reply: (res) => { res.setHeader('Content-Type', 'application/json'); return res.status(200).json(result); } };
  });
}

// AI Feedback Coach — 9 dimensions + 22 Hit Craft techniques need 8192.
function feedbackPrompt(body) {
  return guarded('Feedback prompt build failed', 'Feedback prompt error', () => {
    const p = body.params || {};
    if (!p.lyrics) return replyJson(400, { error: 'lyrics required' });
    return fromBuilt(brainModule().buildFeedbackPrompt(p.lyrics, p.genre, p.topic), 8192);
  });
}

function editBuilt(p, ctx) {
  if (!p.lyrics)      return { missing: replyJson(400, { error: 'lyrics required' }) };
  if (!p.instruction) return { missing: replyJson(400, { error: 'instruction required' }) };
  stampPlan(p, ctx);
  return { built: brainModule().buildEditPrompt(p) };
}

// Smart lyric editor — full GENRE_BIBLE + song context.
function editPrompt(body, ctx) {
  return guarded('Edit prompt build failed', 'Edit prompt error', () => {
    const { missing, built } = editBuilt(body.params || {}, ctx);
    return missing || fromBuilt(built, 8192);
  });
}

// Single-line regeneration: the edit prompt, forced to return ONE line.
function regenLinePrompt(body, ctx) {
  return guarded('Regen-line prompt build failed', 'Regen-line prompt error', () => {
    const { missing, built } = editBuilt(body.params || {}, ctx);
    return missing || fromBuilt(built, 256, built.system + REGEN_LINE_OVERRIDE);
  });
}

function blendInputError(p) {
  if (!p.songA || !p.songA.title) return replyJson(400, { error: 'songA required' });
  if (!p.songB || !p.songB.title) return replyJson(400, { error: 'songB required' });
  // Real clients send ~10kb DNA blobs; bigger is a bug or abuse. Reject before any LLM call.
  if ((p.songA.analysis || '').length > 50000 || (p.songB.analysis || '').length > 50000) {
    return replyJson(413, { error: 'analysis_too_large', message: 'Each song analysis must be under 50KB.' });
  }
  return null;
}

// Song Blend (Wave 5). Influence mode demands 11 output sections → 8192.
function blendPrompt(body, ctx) {
  return guarded('Blend prompt build failed', 'Blend prompt error', () => {
    const p = body.params || {};
    const bad = blendInputError(p);
    if (bad) return bad;
    stampPlan(p, ctx);
    return fromBuilt(brainModule().buildSongBlendPrompt(p), p.mode === 'influence' ? 8192 : 6144);
  });
}

async function buildGenerate(brain, body, ctx) {
  const p = body.params || {};
  const gate = genreGate(p, ctx);
  if (gate) return replyJson(403, gate);
  await prepareSongParams(p, ctx);
  return { built: (p.genre === 'hiphop' && p.rapLabActive) ? brain.buildRapLabPrompt(p) : brain.buildSongPrompt(p) };
}

async function buildLucky(brain, body, ctx) {
  const lp = body.params || {};
  await prepareLuckyParams(lp, ctx);
  return { built: brain.buildLuckyPrompt(lp) };
}

// PRISM — concept-first roll (SUBJECT × METAPHOR × PERSPECTIVE × GENRE).
// Studio + Founding only; everyone else gets a 403 upsell, not a song.
function buildPrism(brain, body, ctx) {
  const pp = body.params || {};
  if (!ctx.isAdmin && !TOP_PLANS.has(ctx.plan)) {
    return replyJson(403, { error: 'Prism is a Studio-tier feature. Upgrade to unlock concept rolls.', code: 'plan_required' });
  }
  preparePrismParams(pp, ctx);
  const brief = brain.buildPrismConcept(prismConceptInput(pp));
  const built = brain.buildPrismSongPrompt(brief, {
    mood: pp.mood, vocal: pp.vocal, lyricTier: pp.lyricTier || 'street',
    length: pp.length, plan: ctx.plan, isAdmin: ctx.isAdmin
  });
  // Monthly Prism usage counter, fire-and-forget (never touches the topics ZSET).
  redisIncrExpire('soniq:analytics:prism:' + getThisMonth(), 32 * 24 * 3600);
  return { built };
}

const SONG_BUILDERS = { generate: buildGenerate, lucky: buildLucky, prism: buildPrism };

// Production data + Suno settings + lucky meta, sent base64 in X-Soniq-Meta.
function songMeta(brain, body, built) {
  const sp = body.params || {};
  const metaGenre = sp.genre || (built.meta?.g1) || 'pop';
  // Substyle lets SUBSTYLE_FX_OVERRIDES correct genre FX for divergent substyles.
  const prodData = brain.buildProductionData(metaGenre, sp.substyle || built.meta?.substyle || '');
  const sunoSettings = brain.buildSunoSettings({
    genre: sp.genre || metaGenre, substyle: sp.substyle, mood: sp.mood, structure: sp.structure,
    rapStyle: sp.rapStyle, aggression: sp.aggression, lyricTier: sp.lyricTier, userLearning: sp.sunoLearning,
    userExcludes: (sp.vocalDescriptors && sp.vocalDescriptors.negativeAdd) || sp.exclude,
    length: sp.length // v6 Max Mode recommendation keys off the target length.
  });
  return Buffer.from(JSON.stringify({ ...(built.meta || {}), prodData, sunoSettings, lyricTier: sp.lyricTier || 'street' })).toString('base64');
}

async function songPrompt(body, ctx) {
  try {
    const brain = brainModule();
    const step = await SONG_BUILDERS[body.action](brain, body, ctx);
    if (step.reply) return step;
    // 6144: 4096 truncated the closing theory notes on full songs.
    return { ...fromBuilt(step.built, 6144), meta: songMeta(brain, body, step.built) };
  } catch (err) {
    console.error('Brain prompt build failed:', err.message);
    return replyJson(500, { error: 'Prompt build error: ' + err.message });
  }
}

// Legacy raw-message path (visual prompts, theory, titles…): paid plans only,
// with max_tokens clamped so a client can never blow through credit limits.
function legacyPrompt(body, ctx) {
  if (!ctx.isAdmin && !PAID_PLANS.has(ctx.plan)) {
    return replyJson(403, { error: 'plan_required', message: 'This feature requires a paid plan. Upgrade to unlock.' });
  }
  return { prompt: { messages: body.messages, system: SONIQ_SYSTEM, max_tokens: Math.min(Math.max(parseInt(body.max_tokens) || 2048, 256), 8192) } };
}

const ACTIONS = {
  suggest: suggestReply, feedback: feedbackPrompt, edit: editPrompt, 'regen-line': regenLinePrompt,
  blend: blendPrompt, generate: songPrompt, lucky: songPrompt, prism: songPrompt,
};

async function buildRequestPrompt(body, ctx) {
  if (body.variant) return variantPrompt(body);
  const builder = Object.prototype.hasOwnProperty.call(ACTIONS, body.action) ? ACTIONS[body.action] : legacyPrompt;
  return builder(body, ctx);
}

module.exports = { buildRequestPrompt, SONIQ_SYSTEM };
