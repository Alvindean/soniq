// SONIQ Brain — Style/lyric contract check and cast presets. (A part of _brain.js, which exports everything.)
const { sanitizeInput } = require('./_brain-brackets-utils');

// ── STYLE/LYRIC CONTRACT CHECK ─────────────────────────────────────────
// Deterministic and local, so it costs nothing to run on every generation.
// The style prompt and the lyric sheet are two descriptions of one record,
// and Suno v6 runs with Variety pinned to 0 — it takes the style string
// literally instead of reinterpreting it. When the style prompt promises a
// beat switch the lyrics never mark, the engine gets two different briefs and
// the take comes back not sounding like either. This flags that before the
// user spends a generation finding out.
const CONTRACT_MOVES = [
  { key: 'beat switch',   phrases: [/\bbeat switch\b/i, /\bbeat change\b/i],                 tags: [/\bbeat switch\b/i] },
  { key: 'stripped',      phrases: [/\bstripped\b/i, /\blone voice\b/i, /\bsolo voice\b/i],  tags: [/\bstripped\b/i, /\bsolo voice\b/i, /\ba cappella\b/i, /\bdrums out\b/i, /\bsparse\b/i] },
  { key: 'key change',    phrases: [/\bkey change\b/i, /\bmodulat/i],                        tags: [/\bmodulation\b/i, /\bkey change\b/i] },
  { key: 'breakdown',     phrases: [/\bbreakdown\b/i],                                       tags: [/\bbreakdown\b/i] },
  { key: 'drop',          phrases: [/\bthe drop\b/i, /\bbass drops?\b/i],                    tags: [/\bdrop\b/i] },
  { key: 'half-time',     phrases: [/\bhalf[- ]time\b/i],                                    tags: [/\bhalf[- ]time\b/i] },
  { key: 'crowd chant',   phrases: [/\bcrew chant\b/i, /\bcrowd chant\b/i, /\bgang vocal/i, /\bgroup shout\b/i, /\bsingalong\b/i], tags: [/\bcrowd chant\b/i, /\bgroup shout\b/i, /\bcrowd sings\b/i, /\bgang vocal/i] },
  { key: 'stomps/claps',  phrases: [/\bstomps?\b/i, /\bclaps?\b/i, /\bhand ?claps?\b/i],      tags: [/\bstomps?\b/i, /\bclaps?\b/i] },
  { key: 'choir',         phrases: [/\bchoir\b/i],                                           tags: [/\bchoir\b/i] },
  { key: 'sample chop',   phrases: [/\bchopped\b/i, /\bsample chop\b/i, /\bvocal chops?\b/i], tags: [/\bsample chop\b/i, /\bvocal chop\b/i, /\bnew sample\b/i, /\bfiltered loop\b/i] },
  { key: 'tape stop',     phrases: [/\btape stop\b/i],                                       tags: [/\btape stop\b/i] },
  { key: 'riser',         phrases: [/\briser\b/i],                                           tags: [/\briser\b/i, /\bbuild\b/i] },
];

function _contractSections(text) {
  const t = String(text || '');
  const lyrStart = t.search(/^LYRICS:/mi);
  const promptStart = t.search(/^SONG PROMPT:/mi);
  if (lyrStart < 0 || promptStart < 0 || promptStart < lyrStart) return null;
  const briefStart = t.search(/^PRODUCTION BRIEF:/mi);
  return {
    lyrics: t.slice(lyrStart, promptStart),
    style: t.slice(promptStart, briefStart > promptStart ? briefStart : undefined),
  };
}

function checkStyleLyricContract(text) {
  const parts = _contractSections(text);
  if (!parts) return { ok: true, findings: [], checked: false };

  // Only the TAGS from the lyric sheet — a word in a lyric line is not a cue.
  const tagBlob = (parts.lyrics.match(/\[[^\]\n]{1,40}\]/g) || []).join(' ');
  const style = parts.style;
  const findings = [];

  for (const move of CONTRACT_MOVES) {
    const promised = move.phrases.some(re => re.test(style));
    if (!promised) continue;
    const marked = move.tags.some(re => re.test(tagBlob));
    if (!marked) {
      findings.push({
        type: 'unmarked_move',
        severity: 'advisory',
        detail: 'The style prompt calls for a ' + move.key + ', but no matching bracket tag marks where it happens in the lyrics.',
        evidence: [move.key],
      });
    }
  }

  return { ok: findings.length === 0, findings, checked: true };
}

// ── VOCAL CAST — multi-performer songs (duets, rap duos, rapper + singers) ──
// Suno has no per-voice tracks: voices switch through section tags plus a
// style prompt that describes every voice. It holds best when (1) every
// section header names its performer, (2) switches happen at section or
// half-section boundaries, and (3) same-gender voices differ in register,
// texture, flow speed and ad-lib signature (otherwise they blend). Male/female
// contrast is the most reliable. Suno's Voices / Replace Section can lock a
// saved voice onto one section afterwards if a switch drifts.
const CAST_PRESETS = {
  rap_duo: {
    label: 'Two rappers',
    members: [
      { id: 'Rapper A', role: 'rap', gender: 'Male', voice: 'deep gravelly baritone, slow laid-back pocket, low growled ad-libs' },
      { id: 'Rapper B', role: 'rap', gender: 'Male', voice: 'higher nasal tenor, fast triplet flow, sharp yelped ad-libs' }
    ],
    plan: 'Verse 1 = Rapper A. Verse 2 = Rapper B. Hook: Rapper A lines 1-2, Rapper B lines 3-4, [Both] on the title line. Bridge or Verse 3 = a 4-bar trade (A, B, A, B), each finishing the other\'s thought. Final hook = [Both].'
  },
  rap_singer: {
    label: 'Rapper + singer',
    members: [
      { id: 'Rapper', role: 'rap', gender: 'Male', voice: 'confident male rapper, mid-low register, conversational pocket' },
      { id: 'Singer', role: 'sing', gender: 'Female', voice: 'soulful female R&B singer, airy highs, warm runs' }
    ],
    plan: 'Singer owns the hook, the intro hum and the bridge. Rapper owns every verse. Final hook = Singer lead with Rapper ad-libs answering. The Singer is the woman in the room: her hook answers what the verses admit.'
  },
  rap_two_singers: {
    label: 'Rapper + two singers',
    members: [
      { id: 'Rapper', role: 'rap', gender: 'Male', voice: 'male rapper, gritty mid register, steady pocket' },
      { id: 'Singer 1', role: 'sing', gender: 'Female', voice: 'female lead singer, bright powerful belt' },
      { id: 'Singer 2', role: 'sing', gender: 'Male', voice: 'male R&B singer, smooth falsetto harmonies' }
    ],
    plan: 'Rapper owns the verses. Singer 1 leads the hook; Singer 2 answers her lines and harmonizes the title. Singer 2 owns the bridge (or pre-chorus). Final hook = [All], Singer 1 on top.'
  },
  two_rappers_singer: {
    label: 'Two rappers + singer',
    members: [
      { id: 'Rapper A', role: 'rap', gender: 'Male', voice: 'deep gravelly baritone rapper, slow menacing pocket' },
      { id: 'Rapper B', role: 'rap', gender: 'Female', voice: 'sharp female rapper, fast precise double-time' },
      { id: 'Singer', role: 'sing', gender: 'Male', voice: 'male melodic singer, smooth auto-tuned tenor' }
    ],
    plan: 'Verse 1 = Rapper A. Verse 2 = Rapper B. Singer owns the hook and the bridge. If there is a Verse 3, Rapper A and Rapper B trade every 4 bars. Final hook = Singer with both rappers\' ad-libs.'
  },
  sung_duet: {
    label: 'Sung duet',
    members: [
      { id: 'Voice 1', role: 'sing', gender: 'Male', voice: 'male lead, warm mid baritone' },
      { id: 'Voice 2', role: 'sing', gender: 'Female', voice: 'female lead, clear bright soprano' }
    ],
    plan: 'Verse 1 = Voice 1. Verse 2 = Voice 2, answering from her side. Chorus alternates lines, then [Both] in harmony on the title. Bridge = overlapping lines that argue, resolving to [Both].'
  }
};

// cast = { preset: 'rap_duo' | ..., notes: 'optional free text voice notes' }
function buildCastNote(cast, genre) {
  if (!cast) return '';
  const key = typeof cast === 'string' ? cast : cast.preset;
  const p = CAST_PRESETS[key];
  if (!p) return '';
  const notes = typeof cast === 'object' && cast.notes ? sanitizeInput(String(cast.notes), 300) : '';
  const tag = (m) => `[${m.gender} Vocal] [${m.role === 'rap' ? 'Rap' : 'Sung'}]`;
  const roster = p.members.map(m => `• ${m.id}: ${m.gender.toLowerCase()} ${m.role === 'rap' ? 'rapper' : 'singer'}, ${m.voice}. Header tags: [Section | ${m.id}] ${tag(m)}`).join('\n');
  const sameGender = p.members.filter(m => m.role === 'rap').length > 1 && new Set(p.members.filter(m => m.role === 'rap').map(m => m.gender)).size === 1;
  return `

🎙️ VOCAL CAST — ${p.label.toUpperCase()} (${p.members.length} performers). This is NOT a solo song.
${roster}${notes ? `\nUSER VOICE NOTES (override the defaults above where they conflict): ${notes}` : ''}
SECTION PLAN: ${p.plan}
HOW TO WRITE IT SO SUNO SWITCHES VOICES:
0. Give every line to the performer whose point of view it is. A line addressed to "girl" or "baby" belongs to the one singing TO her, never to her. Give each performer their OWN version of a shared idea (he sings "I love you, girl"; she answers with her own phrase, never his words turned around).
0a. SWITCH TAGS SUNO FOLLOWS: at every voice change put a gender tag ALONE on its own line right before the lines: [Male Vocal], [Female Vocal], or [Male and Female Vocals] for shared lines. Never put the speaker tag inline in front of a lyric (Suno may sing it or ignore it). Switch no faster than every 2 lines; line-by-line ping-pong makes the voices drift.
0b. SHARED LINES must be true in BOTH mouths (a bilingual tag both can mean works best), and there must be at least one shared line per chorus so both voices are actually heard together.
0c. THE HANDOFF: the last line before the hook is a setup from one performer (a dare, a question, a demand) that the OTHER performer's first hook line answers. That collision is the punch into the hook.
1. EVERY section header names its performer, e.g. [Verse 1 | ${p.members[0].id}] ${tag(p.members[0])}. A switch inside a section goes on its own line: [${p.members[1].id}]. Shared lines use [Both] or [All].
2. Switch only at section or half-section boundaries. Never switch mid-line.
3. Each performer writes in their OWN voice: their own details, slang, cadence and ad-lib signature. Swapping two performers' lines should feel wrong.${sameGender ? `
4. SAME-GENDER RAPPERS BLEND unless you separate them: contrast register (low vs high), texture (gravel vs clean), speed (laid-back vs triplet/double-time) and ad-libs. Make the contrast audible in the lines themselves (different syllable density and rhythm).` : ''}
STYLE PROMPT: the Vocal field must name EVERY performer with these contrasting descriptors and the trade pattern (e.g. "${p.members.map(m => `${m.gender.toLowerCase()} ${m.role === 'rap' ? 'rapper' : 'singer'} (${m.voice.split(',')[0]})`).join(' trading with ')}"). Keep it inside the character limit.
HIT CRAFT: the cast is a repetition type (call-and-response between performers) and a boxes device (the same hook means something different in each mouth). The woman in the room can be one of the performers.`;
}

// Advisory: are the performers labelled section by section?
function checkCast(text) {
  const heads = String(text || '').split(/\r?\n/).map(l => l.trim().replace(/^\*\*(\[[^\]]+\])\*\*/, '$1'))
    .filter(l => /^\[[^\]]*\b(verse|chorus|hook|pre|bridge|outro|intro|refrain)\b[^\]]*\]/i.test(l));
  const performerRe = /\b(rapper(?:\s+[a-z])?|singer(?:\s+\d)?|voice\s+\d|both|all)\b/i;
  const performers = new Set();
  let labelled = 0;
  for (const h of heads) { const m = h.match(performerRe); if (m) { labelled++; performers.add(m[1].toLowerCase()); } }
  String(text || '').split(/\r?\n/).forEach(l => { const m = l.trim().match(/^\[(rapper(?:\s+[a-z])?|singer(?:\s+\d)?|voice\s+\d)\]$/i); if (m) performers.add(m[1].toLowerCase()); });
  performers.delete('both'); performers.delete('all');
  return { performers: [...performers], sections: heads.length, labelled, ok: performers.size < 2 || labelled >= Math.ceil(heads.length * 0.8) };
}

module.exports = { CONTRACT_MOVES, checkStyleLyricContract, CAST_PRESETS, buildCastNote, checkCast };
