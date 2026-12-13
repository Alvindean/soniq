// Song quality checks for /api/stream.
const { anthropicRequest } = require('./_stream-providers');
const { SCORE_MODEL } = require('./_lib-models');

const HOOK_CHECKS = [
  [/\[chorus\]/i, 30],          // has a chorus section
  [/hook isolation:/i, 20],     // hook isolation section (new format)
  [/^title:/im, 10],            // title present
];

// Lightweight hook score without AI (chorus, hook isolation, sections, length).
// The free plan uses it for one retry when the hook is clearly weak.
function serverHookScore(text) {
  if (!text) return 0;
  let score = 0;
  for (const [re, pts] of HOOK_CHECKS) if (re.test(text)) score += pts;
  const sections = (text.match(/\[[\w\s]+\]/g) || []).length;
  if (sections >= 3) score += 15;
  if (sections >= 5) score += 10;
  // Lyrics long enough to not be truncated
  const lyricMatch = text.match(/LYRICS:\s*([\s\S]*?)(?=SONG PROMPT:|$)/i);
  const lyricLen = lyricMatch ? lyricMatch[1].trim().length : 0;
  if (lyricLen > 300) score += 10;
  if (lyricLen > 600) score += 5;
  return Math.min(score, 100);
}

function scorePrompt(text, genre) {
  return `Score this ${genre || 'pop'} song 0-100 using these criteria:
- Lyric Craft (0-30): rhyme scheme, imagery, line rhythm
- Structure (0-25): correct verse/hook/bridge for genre
- Genre DNA (0-25): authentic genre markers and style
- Hook Strength (0-20): memorability and emotional payoff

Song:
${text.slice(0, 2500)}

Reply ONLY with JSON: {"score":<0-100>}`;
}

// Score a song 0-100 with Claude Haiku (cheap, fast). Fails open at 100.
async function scoreSong(text, genre, anthropicKey) {
  if (!anthropicKey || !text) return 100;
  try {
    const r = await anthropicRequest(anthropicKey,
      { model: SCORE_MODEL, max_tokens: 60, messages: [{ role: 'user', content: scorePrompt(text, genre) }] });
    const d = await r.json();
    const raw = d.content?.[0]?.text || '';
    const m = raw.match(/\{[\s\S]*?\}/);
    if (m) return JSON.parse(m[0]).score || 0;
  } catch (e) { console.error('Score error:', e.message); }
  return 100; // fail open
}

module.exports = { serverHookScore, scoreSong };
