// SONIQ Brain — Idea briefs and the pitch writer. (A part of _brain.js, which exports everything.)
const { sanitizeInput } = require('./_brain-brackets-utils');
const { buildPrismConcept } = require('./_brain-prism-phrases');

// ═══════════════════════════════════════════════════════════════════════════
// IDEA ENGINE — 5 song pitches from Prism's dials (2026-10-17)
// buildIdeaBriefs rolls N distinct Prism concepts (different genres, subjects);
// buildPitchWriterPrompt asks a model to turn each into a pitch (title, hook
// line, one-line story, angle, why); parsePitches validates it; pitchToWrite
// maps a pitch onto Write Song params. Server: handlers/ideas.js.
// ═══════════════════════════════════════════════════════════════════════════
// True when this brief repeats a genre or subject already in the set (unless locked).
function _repeatsBrief(ctx, b, liveSubject, sparkTurn, guard) {
  const { count, locks, usedGenres, usedSubjects } = ctx;
  const gk = b.genre.primary + '|' + (b.genre.secondary || '');
  const sk = b.subject.surface.toLowerCase();
  if (count > 1 && !locks.g1 && usedGenres.has(gk) && guard < count * 6) return true;
  if (count > 1 && !locks.subject && !liveSubject && !sparkTurn && usedSubjects.has(sk) && guard < count * 6) return true;
  return false;
}

// Where the brief's subject came from, for the "Live" badge: live / spark / seed.
function _briefSource(pool, sk, spark, b) {
  const live = pool.find(p => p && typeof p === 'object' && String(p.surface || '').toLowerCase() === sk && p.source === 'live');
  return live ? 'live' : (spark && sk === spark.toLowerCase() ? 'spark' : (b.subject.source || 'seed'));
}

function buildIdeaBriefs(opts) {
  opts = opts || {};
  const count = Math.max(1, Math.min(parseInt(opts.count, 10) || 5, 6));
  const locks = opts.locks || {};
  const spark = opts.spark ? sanitizeInput(String(opts.spark), 120) : '';
  const pool = Array.isArray(opts.subjectPool) ? opts.subjectPool : [];
  // liveOnly ("Live today"): every pitch is built on a different live spark.
  const liveList = opts.liveOnly
    ? pool.filter(p => p && p.source === 'live' && p.surface).sort(() => Math.random() - 0.5)
    : [];
  const briefs = [];
  const usedGenres = new Set(), usedSubjects = new Set();
  let guard = 0;
  while (briefs.length < count && guard++ < count * 8) {
    const liveSubject = liveList.length ? liveList[briefs.length % liveList.length].surface : undefined;
    const sparkTurn = spark && briefs.length < Math.ceil(count / 2);
    const b = buildPrismConcept({
      g1: locks.g1, g2: locks.g2,
      subject: locks.subject || liveSubject || (sparkTurn ? spark : undefined),
      metaphor: locks.metaphor,
      subjectPool: pool,
      phraseMode: locks.phrase ? true : 'auto',
      phrase: locks.phrase,
      spice: !!opts.spice,
      allowedGenres: opts.allowedGenres,
      candidates: 5,
    });
    const gk = b.genre.primary + '|' + (b.genre.secondary || '');
    const sk = b.subject.surface.toLowerCase();
    // Distinct genres AND subjects across the set, unless the caller locked them.
    if (_repeatsBrief({ count, locks, usedGenres, usedSubjects }, b, liveSubject, sparkTurn, guard)) continue;
    usedGenres.add(gk); usedSubjects.add(sk);
    b.source = _briefSource(pool, sk, spark, b);
    briefs.push(b);
  }
  return briefs;
}

const PITCH_WRITER_SYSTEM = `You are SONIQ's A&R writer. You turn song concepts into PITCHES a songwriter would fight to write.
For each concept, write:
- title: 1 to 4 words. Concrete, singable, ideally with a double meaning (like "Picture This": imagine it / take a photo / a movie). No generic titles ("Unbreakable", "Rise Up", "Fire", "Heart of Gold").
- hook: the hook's key line, 4 to 10 words, the line people sing back. Original, never a known lyric or slogan.
- story: ONE sentence (max 25 words), the specific situation: who, where, what happened. Concrete details, not themes.
- angle: 6 to 14 words: the flip or wordplay that makes it fresh.
- why: 6 to 14 words: why a listener will feel it.
Rules: never name real people, brands, teams or real events; no tragedy for shock value; stay inside each concept's genre, subject and angle; every pitch must feel different from the others.
Return ONLY JSON: {"pitches":[{"id":1,"title":"...","hook":"...","story":"...","angle":"...","why":"..."}]} with one entry per concept, same ids.`;

function buildPitchWriterPrompt(briefs) {
  const lines = briefs.map((b, i) => {
    const phrase = b.phrase ? ` Saying to flip: "${b.phrase.phrase}" (${b.phrase.strategyLabel}).` : '';
    return `${i + 1}. Genre: ${b.displayGenreLabel}. Subject: ${b.subject.surface}. Angle: told from ${b.flip.flippedPOV}. Touchstone image: "${b.metaphor.token}".${phrase}`;
  });
  return { system: PITCH_WRITER_SYSTEM, user: `Concepts:\n${lines.join('\n')}\n\nWrite ${briefs.length} pitches.` };
}

const _PITCH_BAD = /\b(unbreakable|rise up|heart of gold|stronger|fireflies|we are the champions)\b/i;
function parsePitches(text, briefs) {
  let arr = [];
  const m = String(text || '').match(/\{[\s\S]*\}/);
  if (m) { try { arr = JSON.parse(m[0]).pitches || []; } catch (_) { arr = []; } }
  const clean = (s, n) => String(s || '').replace(/\s+/g, ' ').replace(/[<>]/g, '').trim().slice(0, n);
  return briefs.map((b, i) => {
    const p = arr.find(x => Number(x && x.id) === i + 1) || arr[i] || {};
    let title = clean(p.title, 48), hook = clean(p.hook, 90);
    if (!title || title.split(' ').length > 6 || _PITCH_BAD.test(title)) title = '';
    // Fallback when the model skipped or broke a pitch: derive from the brief.
    const fallbackTitle = b.phrase ? b.phrase.phrase.split(' ').slice(0, 4).join(' ') : b.metaphor.token.split(' ').slice(-3).join(' ');
    return {
      id: i + 1,
      title: title || fallbackTitle.replace(/^\w/, c => c.toUpperCase()),
      hook: hook || (b.phrase ? b.phrase.phrase : ''),
      story: clean(p.story, 200) || b.conceptLine.slice(0, 200),
      angle: clean(p.angle, 120) || ('Told from ' + b.flip.flippedPOV),
      why: clean(p.why, 120),
      genre: b.displayGenreLabel,
      source: b.source || 'seed',
      fallback: !p.title,
    };
  });
}

// Map a chosen pitch + its brief onto Write Song params (the client fills the form).
function pitchToWrite(brief, pitch) {
  const g = brief.genre || {};
  return {
    title: pitch.title,
    topic: sanitizeInput(`${pitch.title}: ${pitch.story} Angle: ${pitch.angle}`, 300),
    genre: g.primary || 'pop',
    blend: g.mode === 'fusion' && g.secondary ? { genre2: g.secondary, ratio: (g.blend && g.blend.ratio) || 65 } : null,
    seedLine: pitch.hook || '',
    dualPerspective: !!(brief.flip && brief.flip.generatorParams && brief.flip.generatorParams.dualPerspective),
    structure: (brief.flip && brief.flip.generatorParams && brief.flip.generatorParams.structure) || 'standard',
    // Locks let the client re-roll ONE dial and keep the rest.
    locks: { subject: brief.subject.surface, metaphor: brief.metaphor.token, g1: g.primary, g2: g.secondary || undefined, phrase: brief.phrase ? brief.phrase.phrase : undefined },
  };
}

module.exports = { buildIdeaBriefs, PITCH_WRITER_SYSTEM, buildPitchWriterPrompt, parsePitches, pitchToWrite };
