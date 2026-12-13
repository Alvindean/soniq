// Flow "flow-score": cheap one-shot coach score → { score: { hookScore, songScore, verdict } }.
const { flowCallAI } = require('./_gen-ai');
const { scoreGenreKey } = require('./_gen-genres');

const COACH_SYSTEM = 'You are SONIQ\'s song coach. Honest, terse, one-shot scoring. Output strict JSON only — no markdown, no preamble.';

function scorePrompt(brainGenre, topic, lyrics) {
  return `Genre: ${brainGenre}\nConcept: ${topic}\n\nLYRICS:\n${lyrics}\n\n` +
    `Score this song on two axes, 0-100 each (50=workable, 70=strong, 85=hit):\n` +
    `- hookScore: chorus/hook strength — memorability, payoff, sing-along potential.\n` +
    `- songScore: overall song quality — structure, lyric craft, concept execution, prompt-readiness.\n` +
    `Return ONLY one JSON line: {"hookScore":<int>,"songScore":<int>,"verdict":"<one sentence ≤140 chars: what works AND one specific thing to sharpen>"}`;
}

// The model's JSON (code fences removed), or null when it does not parse.
function parseScore(text) {
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  try { return JSON.parse(cleaned); } catch { return null; }
}

async function flowScore(req, res, ctx) {
  const lyrics = String(req.body.lyrics || '').slice(0, 6000);
  const genre  = String(req.body.genre || 'pop');
  const topic  = String(req.body.topic || '').slice(0, 400);
  if (!lyrics) return res.status(400).json({ error: 'lyrics required' });
  try {
    const text = await flowCallAI(ctx.body,
      [{ role: 'user', content: scorePrompt(scoreGenreKey(genre), topic, lyrics) }], COACH_SYSTEM, 240, 20000);
    const scoreData = parseScore(text);
    if (!scoreData || typeof scoreData.hookScore !== 'number') {
      return res.status(502).json({ error: 'Score parse failed' });
    }
    if (typeof scoreData.songScore !== 'number') scoreData.songScore = scoreData.hookScore;
    return res.status(200).json({ score: scoreData });
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Scoring failed' });
  }
}

module.exports = { flowScore };
