#!/usr/bin/env node
// song-lint: self-test for Suno style+lyric sheets (BLINDSIDE checks, 2026-12-01).
// Usage: node scripts/song-lint.mjs <song.md> [--max-seconds 270]
// Sheet format: "## Style prompt" line, then "## Lyrics" with [Section] tags.
import fs from 'node:fs';

const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('Give a song .md file that exists.'); process.exit(2); }
const maxIdx = process.argv.indexOf('--max-seconds');
const MAX_S = maxIdx > 0 ? Number(process.argv[maxIdx + 1]) : 270;

const txt = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
const style = (txt.split('## Style prompt\n')[1] || '').split('\n').find(l => l.trim()) || '';
const lyrics = (txt.split('## Lyrics\n')[1] || '');
const lines = lyrics.split('\n').map(l => l.trim()).filter(Boolean);

// Split into sections
// Section header: plain "[Chorus]" or SONIQ brain format "[Chorus | Singer] [Male Vocal] [Sung]".
const SEC_RE = /^\[(Intro|Verse(?: \d)?|Pre-Chorus|Chorus|Final Chorus|Bridge(?: Part \d)?|Breakdown|Break|Interlude|Outro|End)(?:\s*\|[^\]]*)?\](?:\s*\[[^\]]*\])*$/i;
const sections = []; let cur = null;
for (const l of lines) {
  const m = l.match(SEC_RE);
  if (m) { cur = { name: m[1], header: l, body: [] }; sections.push(cur); continue; }
  if (cur) cur.body.push(l);
}
const isTag = l => /^\[.*\]$/.test(l);
const checks = [];
const check = (name, ok, why) => checks.push({ name, ok: !!ok, why });

check('style_len_le_1000', style.length > 0 && style.length <= 1000, `style is ${style.length} chars`);
check('style_no_duration_text', !/\d+\s*(minutes?|seconds?|mins?|secs?)\b|radio edit under/i.test(style), 'Suno ignores durations; wastes style weight');
check('style_no_negative_phrasing', !/\bno\s+(distorted|key|long|choir|drums|guitars?)\b/i.test(style), '"no X" makes Suno grab X');
check('style_no_deep_vs_fry_conflict', !(/\bdeep\b/i.test(style) && /vocal fry/i.test(style)), 'deep vs vocal fry average out');
check('style_vocal_first', /^[^.]*\b(growl|vocal|vox|voice|singer|rap)/i.test(style), 'vocal descriptor must lead the style');

const longTags = lines.filter(isTag).filter(l => !SEC_RE.test(l)).filter(t => t.slice(1, -1).split(/\s+/).length > 6);
check('tags_max_6_words', longTags.length === 0, longTags.slice(0, 3).join(' | ') || 'ok');

const pre = sections.filter(s => /pre-chorus/i.test(s.name));
check('prechorus_not_peak', pre.every(s => !s.body.some(l => /highest note/i.test(l))), 'peak belongs in the chorus');
check('prechorus_no_trailing_ellipsis', pre.every(s => !s.body.some(l => !isTag(l) && /\.\.\.$/.test(l))), '"..." makes lines fall');

const ch = sections.filter(s => /chorus/i.test(s.name) && !/pre/i.test(s.name));
// Round 2: caps everywhere = smeared shout + no peak. Allow at most 1 all-caps line per chorus (BREATHE excluded).
const capsLine = l => { const t = l.replace(/\([^)]*\)/g, '').replace(/BREATHE!?/g, ''); return /[A-Z]{3}/.test(t) && !/[a-z]/.test(t); };
const shoutyChorus = ch.filter(s => s.body.filter(l => !isTag(l) && capsLine(l)).length > 1);
check('chorus_not_all_caps', shoutyChorus.length === 0, `${shoutyChorus.length} chorus(es) mostly caps`);
const allTags = lines.filter(isTag).join(' ');
check('no_higher_wording', !/\b(higher|climb\w*|rising|ascending)\b/i.test(style + ' ' + allTags), '"higher/rising" invites a key change');
check('two_vocalists_declared', !(/rap/i.test(style) && /growl/i.test(style)) || /two (male )?vocalists|two voices|duet/i.test(style), 'rapper + growl singer never set up as two voices');
check('no_whispered_growl', !/whispered growl/i.test(lyrics), 'whisper vs growl averages out');
check('no_harmonies_choir_risk', !/harmon/i.test(style + ' ' + allTags), '"harmonies" + cinematic tends to summon a choir');
const splitBreathe = lines.some((l, i) => /when i\.\.\.$/i.test(l) && /^breathe/i.test(lines[i + 2] || lines[i + 1] || ''));
check('breathe_on_same_line', !splitBreathe, 'tag between "when I..." and BREATHE may make a breath sound, not the word');
// Round 3 checks
check('no_bare_break_section', !/^\[Break\]$/im.test(lyrics), '[Break] reads as instrumental; vocals get dropped');
check('no_biggest_wording', !/\bbiggest\b/i.test(allTags), '"biggest" on the final chorus invites a key lift');
check('no_fill_inside_sparse_tag', !lines.some(l => isTag(l) && /fill/i.test(l) && /sparse/i.test(l)), 'fill + sparse in one tag cancels out');
const trade = sections.filter(s => s.body.some(l => isTag(l) && /trade/i.test(l)));
check('trade_lines_voice_tagged', trade.length === 0, 'a "trade" with no per-line [Growl]/[Rapper] tags = one voice sings it all');
const fc = sections.find(s => /final chorus/i.test(s.name));
check('final_chorus_same_key_tag', !fc || fc.body.some(l => isTag(l) && /same key/i.test(l)), 'final chorus needs a same-key anchor');
const isSection = l => SEC_RE.test(l);
// SONIQ brain checks (free, deterministic): voices labelled per section, continuity.
try {
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const _w = console.warn; console.warn = () => {};
  const B = require('../api/_brain.js'); console.warn = _w;
  const cast = B.checkCast(lyrics);
  check('brain_cast_labelled', cast.ok, `performers ${cast.performers.join('+') || 'none'}, ${cast.labelled}/${cast.sections} headers labelled`);
  const cont = B.checkContinuity(lyrics);
  check('brain_continuity', cont.ok !== false, (cont.findings || []).slice(0, 2).map(f => f.message || f).join(' | '));
  if (/rap/i.test(style) && /(growl|sing)/i.test(style)) check('brain_two_voices_found', cast.performers.length >= 2, `brain sees: ${cast.performers.join(', ') || 'none'}`);
} catch (e) { check('brain_loaded', false, 'could not load api/_brain.js: ' + e.message); }
let run = 0, maxRun = 0; for (const l of lines) { if (isSection(l)) continue; run = isTag(l) ? run + 1 : 0; maxRun = Math.max(maxRun, run); }
check('max_2_tags_stacked', maxRun <= 2, `${maxRun} tags stacked`);

const order = sections.map(s => s.name.toLowerCase());
const bi = order.indexOf('bridge'), bdi = order.indexOf('breakdown');
check('bridge_before_breakdown', bi === -1 || bdi === -1 || bi < bdi, 'bridge after breakdown = two energy drops in a row');
check('no_nonstandard_drop_tag', !/\[Low End Drop\]/i.test(lyrics), 'EDM-style "drop" tag');
check('ends_with_end_tag', /\[End\]\s*$/.test(lyrics.trim() + '\n'), 'needs [End]');

// Duration estimate (same method as the auditor): rapped line 1 bar, sung line 2 bars (1 if <4 words),
// fill/hit/roll/stop tags 1 bar, intro/outro +4 bars instrumental.
const bpm = Number((style.match(/(\d{2,3})\s*BPM/i) || [])[1] || 100);
let bars = 0;
for (const s of sections) {
  const rap = /verse/i.test(s.name);
  if (/intro|outro/i.test(s.name)) bars += 4;
  for (const l of s.body) {
    if (isTag(l)) { if (/fill|hit|roll|stops/i.test(l)) bars += 1; continue; }
    const words = l.split(/\s+/).length;
    bars += rap ? 1 : (words < 4 ? 1 : 2);
  }
}
const secs = Math.round(bars * 4 * 60 / bpm);
check('estimated_length_under_max', secs <= MAX_S, `${bars} bars @ ${bpm} BPM = ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} (max ${MAX_S}s)`);

const pass = checks.filter(c => c.ok).length;
for (const c of checks) console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.name}  ${c.ok ? '' : '- ' + c.why}`);
console.log(`\n${pass}/${checks.length} checks passed. Est length: ${checks.at(-1).why}`);
process.exit(pass === checks.length ? 0 : 1);
