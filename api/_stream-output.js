// Finishing a generation for /api/stream: the deterministic advisories
// (continuity, style/lyric contract, hit craft, cast) and the done event.
// Advisories are local and free; a checker bug never breaks a song that
// already succeeded.
const sseEvent = (obj) => `data: ${JSON.stringify(obj)}\n\n`;

function streamAdvisories(text) {
  if (!text) return {};
  try {
    const _b = require('./_brain.js');
    return {
      continuity: _b.checkContinuity(text),
      contract: typeof _b.checkStyleLyricContract === 'function' ? _b.checkStyleLyricContract(text) : null,
      hitcraft: typeof _b.checkHitCraft === 'function' ? _b.checkHitCraft(text) : null,
      cast: typeof _b.checkCast === 'function' ? _b.checkCast(text) : null,
    };
  } catch { return {}; }
}

// Advisories for a buffered song. Each one is kept if the ones after it fail.
function bufferedAdvisories(text) {
  const out = { continuity: null, contract: null, hitcraft: null };
  try {
    const _b = require('./_brain.js');
    out.continuity = _b.checkContinuity(text);
    out.contract = _b.checkStyleLyricContract(text);
    if (typeof _b.checkHitCraft === 'function') out.hitcraft = _b.checkHitCraft(text);
  } catch { /* non-fatal — ship the song without the advisories */ }
  return out;
}

// Stream pre-buffered text as 40-char SSE chunks, then the done event.
function streamBuffered(text, score, res) {
  const chunkSize = 40;
  for (let i = 0; i < text.length; i += chunkSize) {
    res.write(sseEvent({ text: text.slice(i, i + chunkSize) }));
  }
  const { continuity, contract, hitcraft } = bufferedAdvisories(text);
  res.write(sseEvent({ done: true, score, continuity, contract, hitcraft }));
  res.end();
}

module.exports = { sseEvent, streamAdvisories, streamBuffered };
