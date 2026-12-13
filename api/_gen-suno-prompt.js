// Flow's Suno style prompt: built deterministically from the genre
// classification so the user always has a "Song Prompt" with no extra AI
// call, then scrubbed of artist references (Suno rejects them).
const { selectAnchorTransform } = require('./_loop_anchor');

const SUNO_MAX = 300;

// Loop Anchor's Suno style prefix for this genre/mood, or null.
function anchorTransform(anchorPhrase, opts) {
  if (!anchorPhrase) return null;
  try {
    return selectAnchorTransform(opts);
  } catch { return null; } // non-fatal if the module misbehaves
}

// Instruments from the genre lock, minus ones the anchor prefix already names.
function lockInstruments(lockDirective, transform) {
  const instMatch = lockDirective.match(/instruments?:\s*([^;]+)/i);
  if (!instMatch) return '';
  let inst = instMatch[1].trim();
  if (transform && transform.sunoStylePrefix) {
    const seen = transform.sunoStylePrefix.toLowerCase();
    inst = inst.split(',').map(s => s.trim())
      .filter(tok => tok && !seen.includes(tok.toLowerCase().split(/\s+/)[0]))
      .join(', ');
  }
  return inst;
}

// Tempo and key: the spec wins, else the genre lock's own BPM / key.
function tempoAndKey(spec, lockDirective) {
  const lockBpm = (lockDirective.match(/(\d+\s*-\s*\d+|\d+)\s*BPM/i) || [])[1];
  const lockKey = (lockDirective.match(/\b([A-G][#b]?\s*(?:minor|major|modal|Dorian|Mixolydian|Lydian))\b/i) || [])[1];
  const out = [];
  if (spec.tempo) out.push(spec.tempo + ' BPM');
  else if (lockBpm) out.push(lockBpm.replace(/\s+/g, '') + ' BPM');
  if (spec.key) out.push(spec.key);
  else if (lockKey) out.push(lockKey.trim());
  return out;
}

// Split into comma tokens (bracket tags and the anchor line stay whole),
// drop case-insensitive repeats.
function dedupeTokens(parts) {
  const seen = new Set();
  return parts
    .filter(Boolean)
    .flatMap(p => (p.startsWith('[') || p.startsWith('vocal phrase')) ? [p] : p.split(',').map(s => s.trim()))
    .filter(tok => { const k = tok.toLowerCase(); if (!tok || seen.has(k)) return false; seen.add(k); return true; })
    .join(', ');
}

// Suno's style box holds ~300 chars: cut at a token boundary.
function fitSunoLimit(prompt) {
  if (prompt.length <= SUNO_MAX) return prompt;
  let out = '';
  for (const t of prompt.split(', ')) {
    const next = out ? out + ', ' + t : t;
    if (next.length > SUNO_MAX) break;
    out = next;
  }
  return out || prompt.slice(0, SUNO_MAX);
}

// f = { brainGenre, substyle (spec's), brainMood, genreLabel, fusionLabel,
//       lockDirective, anchorPhrase, spec }
function buildSunoPrompt(f) {
  const parts = [];
  const transform = anchorTransform(f.anchorPhrase, { genre: f.brainGenre, substyle: f.substyle, mood: f.brainMood });
  if (transform && transform.sunoStylePrefix) parts.push(transform.sunoStylePrefix);
  parts.push(f.genreLabel.toLowerCase());
  if (f.fusionLabel) parts.push('blended with ' + f.fusionLabel.toLowerCase());
  parts.push(...tempoAndKey(f.spec, f.lockDirective));
  const inst = lockInstruments(f.lockDirective, transform);
  if (inst) parts.push(inst);
  if (f.spec.vocal) parts.push(f.spec.vocal);
  parts.push(f.brainMood.toLowerCase());
  if (f.anchorPhrase) parts.push('vocal phrase "' + f.anchorPhrase + '" loops as the central motif');
  return fitSunoLimit(dedupeTokens(parts));
}

// Strip artist name-drops, compliance chatter and stray punctuation.
function scrubArtistRefs(s) {
  return String(s || '')
    .replace(/^[ \t]*⚠️[^\n]*\n?/gm, '')
    .replace(/^[ \t]*(?:SUNO COMPLIANCE|COMPLIANCE CHECK|COMPLIANCE|RULES|DO NOT|REMEMBER|NOTE TO MODEL)[^\n]*\n?/gmi, '')
    .replace(/\b(?:like|à la|a la|in the style of|reminiscent of|à la|feat\.?|featuring|inspired by)\s+[A-Z][A-Za-z0-9.'’&\- ]{1,40}/g, '')
    .replace(/\b[A-Z][A-Za-z0-9.'’\-]+(?:\s+[A-Z][A-Za-z0-9.'’\-]+){0,2}\s+(?:vibes?|sound|feel|energy|era)\b/g, (m) => m.replace(/^[A-Z][A-Za-z0-9.'’\-]+(?:\s+[A-Z][A-Za-z0-9.'’\-]+){0,2}\s+/, ''))
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\s+,/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

// Scrub the CORE / SONG PROMPT block inside the returned lyrics.
function scrubLyricsPrompt(lyrics) {
  return lyrics.replace(/((?:CORE|SONG) PROMPT:\s*\n?)([^\n]+(?:\n[^\nA-Z][^\n]*)*)/i, (full, header, body) => header + scrubArtistRefs(body));
}

module.exports = { buildSunoPrompt, scrubArtistRefs, scrubLyricsPrompt };
