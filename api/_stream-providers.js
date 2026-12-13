// Model calls for /api/stream: Anthropic (buffered or streamed) and the
// OpenRouter fallback. Streamed text is forwarded to the client as SSE
// events: data: {"text":"..."}
const { OPENROUTER_MODEL } = require('./_provider');
const { ANTHROPIC_URL, ANTHROPIC_VERSION, OPENROUTER_URL, SONG_MODEL } = require('./_lib-models');

function anthropicRequest(apiKey, payload) {
  return fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': ANTHROPIC_VERSION },
    body: JSON.stringify(payload)
  });
}

function songPayload(messages, system, max_tokens) {
  const payload = { model: SONG_MODEL, max_tokens, stream: true, messages };
  if (system) payload.system = system;
  return payload;
}

const anthropicDelta = (ev) => (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta' ? ev.delta.text : null);
const openRouterDelta = (ev) => ev.choices?.[0]?.delta?.content || null;

// Reads an SSE stream and hands each complete "data: " payload to onData.
// shouldStop() is checked before every read.
async function eachSSEData(reader, onData, shouldStop = () => false) {
  const decoder = new TextDecoder();
  let buf = '';
  while (!shouldStop()) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop();
    for (const line of lines) {
      if (line.startsWith('data: ')) onData(line.slice(6));
    }
  }
}

// Full text from a streamed Anthropic reply, without forwarding it.
async function generateBuffered(anthropicKey, messages, system, max_tokens) {
  const r = await anthropicRequest(anthropicKey, songPayload(messages, system, max_tokens));
  if (!r.ok) throw new Error('Anthropic ' + r.status);
  let result = '';
  await eachSSEData(r.body.getReader(), (raw) => {
    try {
      const text = anthropicDelta(JSON.parse(raw));
      if (text) result += text;
    } catch { /* malformed chunk — skip it */ }
  });
  return result;
}

class StreamError extends Error {}

// One parsed upstream event: surface inline provider errors, flag a length
// stop, forward any text. Returns the text it forwarded ('' for none).
function relayParsed(ev, res, extractText) {
  if (ev.error) {
    const msg = ev.error?.message || JSON.stringify(ev.error);
    throw new StreamError('Stream error: ' + msg.slice(0, 200));
  }
  // A length stop means the reply was cut off — the done event says so.
  if (ev.choices?.[0]?.finish_reason === 'length' || ev.delta?.stop_reason === 'max_tokens') {
    res._soniqTruncated = true;
    console.error('[stream] reply hit max_tokens — truncated');
  }
  const text = extractText(ev);
  if (!text) return '';
  res.write(`data: ${JSON.stringify({ text })}\n\n`);
  return text;
}

// Malformed chunks are skipped; only provider errors escape.
function relayEvent(raw, res, extractText) {
  const data = raw.trim();
  if (data === '[DONE]') return '';
  try {
    return relayParsed(JSON.parse(data), res, extractText);
  } catch (err) {
    if (err instanceof StreamError) throw err;
    return '';
  }
}

// Forwards an upstream SSE stream to the client; returns the full text.
// If the client disconnects, the upstream read is cancelled quietly.
async function pipeSSE(r, res, extractText) {
  const reader = r.body.getReader();
  let full = '';
  let cancelled = false;
  res.on('close', () => { cancelled = true; reader.cancel().catch(() => {}); });
  try {
    await eachSSEData(reader, (raw) => { full += relayEvent(raw, res, extractText); }, () => cancelled);
  } catch (err) {
    if (!cancelled) throw err;
  }
  return full;
}

async function streamAnthropic(apiKey, messages, system, max_tokens, res) {
  const r = await anthropicRequest(apiKey, songPayload(messages, system, max_tokens));
  if (!r.ok) {
    const t = await r.text();
    throw new Error('Anthropic ' + r.status + ': ' + t.slice(0, 200));
  }
  await pipeSSE(r, res, anthropicDelta);
}

function orFetch(apiKey, orMsgs, max_tokens) {
  return fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey,
      'HTTP-Referer': 'https://www.mysoniq.com',
      'X-Title': 'SONIQ'
    },
    body: JSON.stringify({ model: OPENROUTER_MODEL, max_tokens, stream: true, messages: orMsgs })
  });
}

// On 402, retry once with the token count the balance can afford.
async function retryAffordable(r, apiKey, orMsgs) {
  const t = await r.text();
  const match = t.match(/can only afford (\d+)/);
  const affordable = match ? parseInt(match[1]) - 50 : 0;
  if (affordable < 300) throw new Error('CREDITS_LOW');
  return orFetch(apiKey, orMsgs, affordable);
}

async function streamOpenRouter(apiKey, messages, system, max_tokens, res) {
  const orMsgs = system ? [{ role: 'system', content: system }, ...messages] : messages;
  let r = await orFetch(apiKey, orMsgs, max_tokens);
  if (r.status === 402) r = await retryAffordable(r, apiKey, orMsgs);
  if (!r.ok) {
    const t = await r.text();
    throw new Error('OpenRouter ' + r.status + ': ' + t.slice(0, 200));
  }
  return pipeSSE(r, res, openRouterDelta);
}

module.exports = { anthropicRequest, generateBuffered, streamAnthropic, streamOpenRouter, pipeSSE };
