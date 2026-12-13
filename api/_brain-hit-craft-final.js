// SONIQ Brain — The Hit Craft final check appended to song and variant prompts. (A part of _brain.js, which exports everything.)
const { _hcGenre } = require('./_brain-hit-craft-tuning');
const { GENRE_SYLLABLE_BUDGETS } = require('./_brain-genre-gates');

// HIT CRAFT FINAL CHECK — appended to the END of every lyric-generating prompt.
// The Core + genre lens live mid-prompt inside ~100k chars of context; live
// tests (2026-09-25) showed density contrast and repetition types getting
// diluted. Recency placement + measurable targets fix that.
const HIT_CRAFT_FINAL_CHECK = `

━━ HIT CRAFT FINAL CHECK — verify silently before you output, revise any miss ━━
□ DENSITY CONTRAST: count syllables. Chorus lines average at most ~65% of the verse's syllables per line (or, under a twinned Prince-Method grid, fewer distinct words held on long vowels). A chorus as wordy as the verse FAILS.{{DENSITY_TARGET}}
□ REPETITION TYPES: at least THREE different kinds are on the page — exact hook, incremental (one word changed on a later hook), refrain tag ending each verse, call-and-response, or a bookend first/last line. DEFAULT MOVES unless the song has a better one: (a) the FINAL hook changes exactly ONE word of its key line (incremental); (b) the song's last lyric line echoes its first lyric line with the meaning turned (bookend). Ad-lib parentheses alone do not count as a type.
□ MICRO-REPETITION: every lyric section has a word or 2-3 word fragment repeated inside a line.
□ RHYTHMIC DISPLACEMENT: the final hook moves a key phrase to a different entry point (pickup, beat 2, after a stop) — show it in the line layout.
□ THE PERSON IN THE ROOM: the hook contains one line a specific listener (whoever this song is aimed at, not automatically a woman or a lover) would sing back or caption — translated to this genre's lens, even if the genre rarely does it.
□ SHADOW RHYTHM: a verse-1 line shares the hook's syllable count and stress pattern with different words.
□ BACK PHRASING + SYNCOPATION RATIO: verses carry more off-beat pickups than the chorus; at least one line enters late into the chorus.
□ SCENE SEQUENCING: verse 2 is a NEW shot: a later moment or a new angle in the same setting, OR a clearly signposted time/place jump ("a year later", "cut to").
□ DOPAMINE: every section has one withheld-then-paid-off word or a surprise turn.
□ JUICY LINES: every section, verse 1 included, has one line quotable on its own.
□ PROSODY: every stressed syllable sits on a strong beat; no forced stresses.
□ TITLE PLACEMENT: the title is the chorus's first or last line.
□ RHYME-SCHEME CONTRAST + LADDER: verse and chorus use different end-rhyme patterns; perfect rhymes are saved for the hook and the punchline.
□ STABLE vs UNSTABLE: verses end open or uneven; the chorus is even and closed.
□ LINE-LENGTH ASYMMETRY: every section has one clearly short line.
□ CALLBACK: a verse-1 image returns in the bridge or final verse.
□ OPEN LOOP + BOXES: verse 1 leaves something unresolved; each chorus means more than the last.
□ PRONOUN + TENSE: one "you" holds two readings; time moves across sections.
Do not print this checklist.`;

// Genre-aware version: turns the density rule into hard numbers from
// GENRE_SYLLABLE_BUDGETS (a vague "~65%" was ignored in live tests — every
// line came out the same length).
function buildHitCraftFinalCheck(genre) {
  const g = _hcGenre(genre);
  const bud = g && GENRE_SYLLABLE_BUDGETS[g];
  let target = '';
  if (bud && bud.verse && bud.chorus) {
    const vHi = parseInt(String(bud.verse).split(/[–-]/)[1], 10);
    const vLo = parseInt(String(bud.verse), 10);
    const cLo = parseInt(String(bud.chorus), 10);
    const cHi = parseInt(String(bud.chorus).split(/[–-]/)[1], 10) || cLo;
    const vAim = Math.round((vLo + vHi) / 2);
    const cMid = Math.round((cLo + cHi) / 2);
    target = ` HIT CRAFT TARGET: verse lines ${vAim}-${vHi} syllables; chorus lines ${cLo}-${cMid}; the title/hook line ${bud.hook || cLo}.`;
  }
  return HIT_CRAFT_FINAL_CHECK.replace('{{DENSITY_TARGET}}', target);
}

module.exports = { HIT_CRAFT_FINAL_CHECK, buildHitCraftFinalCheck };
