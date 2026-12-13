// Behaviour harness: runs a Vercel handler against a mocked world, logs every
// response call and every outbound fetch as JSON lines. Usage:
//   node harness.js <apiDir> <handlerFile> <casesFile> [filter]
const path = require('path');
const crypto = require('crypto');
const [,, apiDir, handlerFile, casesFile, filter] = process.argv;
const cases = require(path.resolve(casesFile));
const RealDate = Date;
const FIXED = RealDate.parse('2026-12-12T15:00:00Z');
let NOW = FIXED;
class FixedDate extends RealDate {
  constructor(...a) { if (a.length) super(...a); else super(NOW); }
  static now() { return NOW; }
}
function seedRandom(seed) {
  let a = seed >>> 0;
  Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const h = (s) => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 16);
function sse(events) { return events.map(e => `data: ${typeof e === 'string' ? e : JSON.stringify(e)}\n\n`).join(''); }
function anthropicSSE(text, extra = []) {
  const parts = []; for (let i = 0; i < text.length; i += 17) parts.push({type: 'content_block_delta', delta: {type: 'text_delta', text: text.slice(i, i + 17)}});
  return sse([{type: 'message_start'}, ...parts, ...extra, {type: 'message_stop'}]);
}
function orSSE(text, extra = []) {
  const parts = []; for (let i = 0; i < text.length; i += 13) parts.push({choices: [{delta: {content: text.slice(i, i + 13)}}]});
  return sse([...parts, ...extra, '[DONE]']);
}
function terminatedBody(first) {
  return new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(first)); c.error(new TypeError('terminated')); } });
}
function makeFetch(world, log) {
  let anthCalls = 0, scoreCalls = 0, orCalls = 0;
  return async function fetch(url, opts = {}) {
    url = String(url); const method = opts.method || 'GET';
    let body = opts.body; let bodyRec;
    try { const j = JSON.parse(body); bodyRec = summarize(j); } catch { bodyRec = body === undefined ? undefined : h(body); }
    log.push({fetch: url.replace(/^https?:\/\/[^/]+/, m => m), method, body: bodyRec});
    const json = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json'}});
    if (url.includes('/auth/v1/user')) {
      const tok = (opts.headers?.Authorization || opts.headers?.authorization || (opts.headers?.get && opts.headers.get('Authorization')) || '').replace('Bearer ', '');
      const u = world.users?.[tok]; return u ? json({id: u.id, email: u.email, aud: 'authenticated'}) : json({msg: 'bad jwt'}, 401);
    }
    if (url.includes('/rest/v1/')) return world.restHandler ? world.restHandler(url, opts, json) : json(world.profile || {plan: world.plan || null});
    if (world.upstash && url.startsWith(world.upstash)) {
      const p = url.slice(world.upstash.length);
      if (world.redisFail) throw new Error('redis down');
      if (p.startsWith('/get/')) return json({result: world.redis?.[decodeURIComponent(p.slice(5))] ?? null});
      if (p.startsWith('/lrange/')) return json({result: world.lrange ?? []});
      if (p.startsWith('/hgetall/')) { const k = decodeURIComponent(p.slice(9)); return json({result: world.hash?.[k] ?? []}); }
      return json({result: 'OK'});
    }
    if (url.includes('api.anthropic.com')) {
      const j = JSON.parse(body);
      NOW += world.aiMs || 0;
      if (!j.stream && world.plain !== undefined) {
        const mode = (world.anthModes || [world.anth || 'ok'])[anthCalls++] ?? (world.anth || 'ok');
        if (/^\d+$/.test(mode)) return new Response('{"error":{"message":"anth ' + mode + '"}}', {status: +mode});
        if (mode === 'throw') throw new Error('socket hang up');
        const t = Array.isArray(world.plain) ? world.plain[anthCalls - 1] ?? world.plain[0] : world.plain;
        return json({content: [{type: 'text', text: t}, {type: 'tool_use'}]});
      }
      if (!j.stream) { const s = (world.scores || [])[scoreCalls++] ?? 90; return s === 'bad' ? json({content: [{text: 'nope'}]}) : s === 'throw' ? (() => { throw new Error('score boom'); })() : json({content: [{text: `{"score":${s}}`}]}); }
      const mode = (world.anthModes || [world.anth || 'ok'])[anthCalls] ?? (world.anth || 'ok'); const text = (world.texts || [])[anthCalls] ?? world.text ?? DEFAULT_TEXT; anthCalls++;
      if (/^\d+$/.test(mode)) return new Response('{"error":{"message":"anth ' + mode + '"}}', {status: +mode});
      if (mode === 'terminated') return new Response(terminatedBody(anthropicSSE('[Verse 1]\npart')), {status: 200});
      if (mode === 'maxtok') return new Response(anthropicSSE(text, [{type: 'message_delta', delta: {stop_reason: 'max_tokens'}}]), {status: 200});
      if (mode === 'junk') return new Response(sse(['{not json', {type: 'ping'}]) + anthropicSSE(text), {status: 200});
      return new Response(anthropicSSE(text), {status: 200});
    }
    if (url.includes('openrouter.ai')) {
      const mode = (world.orModes || [world.or || 'ok'])[orCalls] ?? (world.or || 'ok'); orCalls++;
      const text = world.orText ?? DEFAULT_TEXT;
      NOW += world.aiMs || 0;
      const nonStream = !JSON.parse(body).stream;
      if (nonStream && !/^\d+$/.test(mode)) return mode === 'empty' ? json({choices: []}) : json({choices: [{message: {content: world.orPlain ?? text}}]});
      if (mode === '402') return new Response(world.or402 ?? 'This request requires more credits; you can only afford 1200 tokens', {status: 402});
      if (/^\d+$/.test(mode)) return new Response('upstream ' + mode, {status: +mode});
      if (mode === 'streamerr') return new Response(orSSE('abc', [{error: {message: 'provider overloaded'}}]), {status: 200});
      if (mode === 'length') return new Response(orSSE(text, [{choices: [{delta: {}, finish_reason: 'length'}]}]), {status: 200});
      if (mode === 'terminated') return new Response(terminatedBody(orSSE('xx')), {status: 200});
      return new Response(orSSE(text), {status: 200});
    }
    if (world.otherFetch) return world.otherFetch(url, opts, json);
    return json({unmocked: url}, 599);
  };
}
const DEFAULT_TEXT = 'Title: Neon Rain\n[Verse 1]\nWalking through the neon rain tonight alone\nEvery window glowing like a broken phone\n[Chorus]\nHold me in the neon rain until the morning comes\nHold me like the city holds the beating of the drums\nNever let the thunder take the color from the sky\nHold me in the neon rain and never say goodbye\n[Verse 2]\nMore lines here to fill the song with weight and sound\n[Bridge]\nQuiet now\nHook Isolation: hold me in the neon rain\nLYRICS: ' + 'la la love '.repeat(70) + '\nSONG PROMPT: synthpop';
function summarize(j) {
  // Keep every scalar; hash long strings so logs stay small but exact.
  if (typeof j === 'string') return j.length > 120 ? 'H:' + h(j) + ':' + j.length : j;
  if (Array.isArray(j)) return j.map(summarize);
  if (j && typeof j === 'object') { const o = {}; for (const k of Object.keys(j)) o[k] = summarize(j[k]); return o; }
  return j;
}
// Log args: objects as JSON (stack traces dropped: they hold file paths),
// strings cut at the first stack frame.
function fmt(x) {
  if (x instanceof Error) return 'Error:' + x.message;
  if (x && typeof x === 'object') return JSON.stringify(x, (k, v) => (k === 'stack' ? undefined : v));
  return String(x).split(/\n\s+at /)[0];
}
function makeRes(log, world = {}) {
  const listeners = {}; const headers = {}; let writes = 0;
  const res = {
    headersSent: false, statusCode: 200,
    setHeader(k, v) { headers[k.toLowerCase()] = v; log.push({setHeader: k, v: summarize(v)}); },
    getHeader(k) { return headers[String(k).toLowerCase()]; },
    status(c) { log.push({status: c}); res.statusCode = c; return res; },
    json(o) { res.headersSent = true; log.push({json: summarize(o)}); return res; },
    send(o) { res.headersSent = true; log.push({send: summarize(o)}); return res; },
    write(s) { res.headersSent = true; log.push({write: summarize(String(s))}); if (++writes === world.closeAfter) (listeners.close || []).forEach(f => f()); return true; },
    end(s) { res.headersSent = true; log.push({end: s === undefined ? null : summarize(String(s))}); return res; },
    on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); return res; },
    writeHead(c, hd) { log.push({writeHead: c, hd}); return res; },
    flushHeaders() {},
  };
  return res;
}
async function runCase(c, i) {
  const log = [];
  for (const k of Object.keys(process.env)) if (/^(UPSTASH|SUPABASE|ANTHROPIC|OPENROUTER|SONIQ|ADMIN|STRIPE|RESEND|CRON|SITE|PUBLIC)/.test(k)) delete process.env[k];
  Object.assign(process.env, c.env || {});
  for (const k of Object.keys(require.cache)) if (k.startsWith(path.resolve(apiDir))) delete require.cache[k];
  NOW = FIXED; global.Date = FixedDate; seedRandom(1000 + i);
  const world = c.world || {}; world.upstash = process.env.UPSTASH_REDIS_REST_URL;
  global.fetch = makeFetch(world, log);
  const origErr = console.error, origLog = console.log, origWarn = console.warn;
  console.error = (...a) => log.push({err: a.map(fmt).join(' ').slice(0, 400)});
  console.warn = (...a) => log.push({warn: a.map(fmt).join(' ').slice(0, 400)});
  console.log = (...a) => log.push({log: a.map(fmt).join(' ').slice(0, 400)});
  try {
    const mod = require(path.resolve(apiDir, handlerFile));
    const handler = typeof mod === 'function' ? mod : (mod.default || mod.handler);
    const req = {method: 'POST', headers: {}, query: {}, ...c.req};
    const ret = await handler(req, makeRes(log, world));
    log.push({returned: ret === undefined ? 'undef' : 'value'});
  } catch (e) { log.push({threw: String(e && e.message)}); }
  for (let k = 0; k < 5; k++) await new Promise(r => setImmediate(r));
  console.error = origErr; console.log = origLog; console.warn = origWarn; global.Date = RealDate;
  return log;
}
(async () => {
  for (let i = 0; i < cases.length; i++) {
    if (filter && !cases[i].name.includes(filter)) continue;
    const log = await runCase(cases[i], i);
    process.stdout.write(JSON.stringify({case: cases[i].name, log}) + '\n');
  }
})();
