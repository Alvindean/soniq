// SONIQ Brain — Hit Craft system moves and homophone stacks. (A part of _brain.js, which exports everything.)
const { GENRE_LABELS } = require('./_brain-fusion-labels');

// Concrete, checkable moves in the SYSTEM message. The user-turn checklist
// alone was ignored on long prompts (identical final chorus, no bookend, no
// "you" line in a drill hook) — system placement carries more weight.
const HIT_CRAFT_SYSTEM_MOVES = `

NON-NEGOTIABLE HIT CRAFT MOVES (every lyric you write):
1. The FINAL chorus changes exactly ONE word in its key line versus the earlier choruses (incremental repetition). Identical final choruses are wrong.
2. The song's LAST lyric line echoes verse 1's FIRST line with the meaning turned (bookend).
3. Write the hook's "you" line FIRST, before anything else: one line sung straight to a specific "you" — the person in the room this song is aimed at (a lover only if it is a love song; otherwise the rival, doubter, child, crowd or whoever the story points at) — even in drill, metal or punk. It goes in the CHORUS text itself, not only in a verse. It must ADDRESS a person being spoken to: an accusation, confession, promise or question aimed at them, built from THIS song's own details (never reuse a line from these instructions). A generic "you/your" (as in "when your blood ain't around") does NOT count. Build the rest of the chorus around it.
4. Every lyric section repeats a word or short fragment INSIDE a lyric line ("gone, gone", "I know, I know"), and the CHORUS must contain one. Repeats inside ad-lib parentheses do not count.
5. The final hook displaces a phrase: start its title line on a pickup word or split it across a line break so it lands on a new beat.
6. Chorus lines are clearly shorter than verse lines.
11. EARN THE BIG DECLARATION: an "I love you", "I'd die for you" or "you're the one" must make sense in the story. Show WHY and HOW LONG (a year of watching, a history, a moment that changed it) before it lands, or have the singer admit it's too fast. Strangers don't love each other on line one.
10. Never put translations or explanations in parentheses: Suno SINGS everything in parentheses as a background vocal. Bilingual lines stand on their own, untranslated.
7. The title is the chorus's first or last line.
8. Verse and chorus use different rhyme schemes; perfect rhyme is saved for the hook and the punchline.
9. A verse-1 image returns in the bridge or final verse (callback), and verse 1 leaves one thing unresolved that the ending closes.`;

const HOMOPHONE_STACK = `

HOMOPHONE STACK (Eminem-lineage multi-reading wordplay; use in EVERY rap verse, one stack per verse):
One sound, several words. The listener hears the bar once, then catches a second and third meaning half a beat later. Build each stack from these moves:
1. SPELLED-LETTER TRIPLE: spell a word out letter by letter so the letters read THREE ways at once. Write the letters with hyphens so the vocalist spells them aloud. Shape: "they lost my pulse in the I-C-U" = I see you (I'm watching) + ICU (the hospital ward) + icy, you (cold). Every reading must be TRUE inside the song, not decoration.
2. RE-PARSE: a word that splits into two different words when spoken. "polarize" = polar ice. "alone" = a loan. "a nice cold" = an ice-cold. "decade" = decayed. "insight" = in sight. "forgiven" = for given. The split reading must stay inside the bar's theme.
3. PROPER-NOUN SOUND-ALIKE: a real place, river, brand or name that sounds like an everyday word in delivery. Seoul / soul. Rome / roam. Hungary / hungry. Wales / whales. Sioux / sue. Best when a real fact about the place adds a layer (a city famous for cold, a river that almost never freezes, a country known for hunger or plenty).
4. THEME LOCK (the chain): pick ONE domain (cold, money, water, fire, time, war) and make every homophone in the run land inside it across 3-6 consecutive bars, so the wordplay BUILDS instead of scattering. Money chain shape: "sense / cents" -> "change" (coins / growing up) -> "alone / a loan" -> "Cash" (money / the man in black). Cold chain shape: "I-C-U" (icy) -> "polarize" (polar ice) -> a frozen-river or cold-city proper noun.
5. DELIVERY CARRIES IT: spell the SURFACE reading in the lyric; let pronunciation carry the hidden one. Never explain it, never put the second reading in parentheses or quotes (the vocalist sings them).
RULES: one stack (a 3-6 bar run) per verse, landing in the back half of the verse or as the verse closer; the surface line must work alone for a listener who misses the pun; every reading must be real English or a real name; skip worn-out pairs (peace/piece, reign/rain, ice cream/I scream, whole/hole) unless you flip them a NEW way; a stack that needs a footnote failed.`;

const HOMOPHONE_STACK_LITE = `

HOMOPHONE MOMENT (optional craft, 1-2 per song maximum): one line where a single sound carries two true meanings. Use a re-parse ("alone" = a loan, "decade" = decayed, "insight" = in sight), a proper-noun sound-alike (Seoul / soul, Rome / roam), or a spelled-letter flip (I-C-U = I see you / ICU / icy). Best placed in the title line, the hook's last line, or the final chorus twist where it reframes the song. Keep both readings inside the song's theme, spell the surface reading, never explain it or put the second reading in parentheses. If it reads forced, leave it out.`;

const _HOMOPHONE_FULL_GENRES = new Set(['hiphop']);
const _HOMOPHONE_LITE_GENRES = new Set(['pop','rnb','neosoul','country','comedy','parody','rock','altrock','punk','metal','reggae','dancehall','afrobeats','folk','ss','blues','gospel','jazz','tvmusical','kpop','latin','reggaeton']);
// Lucky uses its own short names ("Hip-Hop", "R&B"), not GENRE_LABELS.
const _HOMOPHONE_ALIASES = { 'hip-hop': 'hiphop', 'hip hop': 'hiphop', 'rap': 'hiphop', 'r&b': 'rnb' };
function _homophoneGenreKey(g) {
  const raw = String((g && typeof g === 'object' ? g.primary : g) || '').trim();
  const k = raw.toLowerCase();
  if (_HOMOPHONE_FULL_GENRES.has(k) || _HOMOPHONE_LITE_GENRES.has(k)) return k;
  if (_HOMOPHONE_ALIASES[k]) return _HOMOPHONE_ALIASES[k];
  // Some callers pass display labels (GENRE_LABELS values), not keys.
  for (const [key, label] of Object.entries(GENRE_LABELS)) if (label.toLowerCase() === k) return key;
  return k;
}
// Platinum switch raises the wordplay bar on top of the base stack / moment.
const HOMOPHONE_STACK_PLATINUM = `

PLATINUM WORDPLAY UPGRADE (Platinum mode is ON; this raises the Homophone Stack):
1. COVERAGE: a stack in EVERY verse, plus one homophone moment in the hook or the final chorus.
2. TRIPLE MINIMUM: every stack contains at least one bar with THREE true readings (a spelled-letter triple, or a re-parse that is also a sound-alike name). In Platinum this overrides the usual once-per-song triple entendre limit.
3. LONGER CHAIN: the theme lock runs 4 or more consecutive bars; each homophone upgrades the one before it, and the last bar of the chain is the verse's money line.
4. DOUBLE DUTY: at least one homophone per verse is ALSO the multisyllabic rhyme, so the sound-twin carries the rhyme scheme.
5. CALLBACK FLIP: the last verse re-uses one homophone from verse 1 and makes it mean something new.
6. SILENT CHECK before output: for each stack, list every reading to yourself; if any reading is not true in the song, or the surface line fails alone, rewrite that bar.`;

const HOMOPHONE_STACK_LITE_PLATINUM = `

PLATINUM WORDPLAY UPGRADE (Platinum mode is ON): make ONE homophone or re-parse the TITLE TURN. The title line means one thing in verse 1 and a second true thing by the final chorus (alone / a loan, decade / decayed, Seoul / soul). Add one more homophone moment in verse 2 inside the same theme. Silently check both readings are true before output; if the turn reads forced, keep only the strongest one.`;

function _homophonePlatinumNote(g) {
  const k = _homophoneGenreKey(g);
  if (_HOMOPHONE_FULL_GENRES.has(k)) return HOMOPHONE_STACK_PLATINUM;
  if (_HOMOPHONE_LITE_GENRES.has(k)) return HOMOPHONE_STACK_LITE_PLATINUM;
  return '';
}

function _homophoneNote(g) {
  const k = _homophoneGenreKey(g);
  if (_HOMOPHONE_FULL_GENRES.has(k)) return HOMOPHONE_STACK;
  if (_HOMOPHONE_LITE_GENRES.has(k)) return HOMOPHONE_STACK_LITE;
  return '';
}
// Wordplay note for features that build their own system prompt (Blend,
// Variants, Alternate Take). Full stack if ANY genre is rap, else lite.
// Free text (e.g. "Atlanta trap x gospel") is matched by keyword.
const _RAP_WORDS_RE = /\b(hip[- ]?hop|rap|trap|drill|grime|boom[- ]?bap|phonk|freestyle|bars)\b/i;

module.exports = { HIT_CRAFT_SYSTEM_MOVES, HOMOPHONE_STACK, HOMOPHONE_STACK_LITE, _HOMOPHONE_FULL_GENRES, _HOMOPHONE_LITE_GENRES, _homophoneGenreKey, HOMOPHONE_STACK_PLATINUM, HOMOPHONE_STACK_LITE_PLATINUM, _homophonePlatinumNote, _homophoneNote, _RAP_WORDS_RE };
