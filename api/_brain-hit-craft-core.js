// SONIQ Brain — Director's Pass and the Hit Craft core rules. (A part of _brain.js, which exports everything.)

// Returns a compact lyric craft instruction block for a given genre.
// Uses short-form instructions to stay within prompt size budget (~2000 chars max).
// Select lyric craft techniques by genre AND by mode (mood keyword).
// A technique activates if ANY of:
//   - genres === 'all'                                              (universal)
//   - genres array contains the current genre                       (genre-gated)
//   - modes array contains a word that appears in `mood` as a       (mode-gated)
//     whole token (word-boundary match, case-insensitive,
//     hyphens/underscores normalized to spaces so "tongue-in-cheek"
//     and "tongue in cheek" both match).
// Mode gating is intentionally against `mood` only (not `topic`). Topic is
// free-form narrative content — on a serious song the user might write
// "funny story my grandma told me" and that phrase must NOT trigger comedy
// craft injection. Mood is a short emotional label and a reliable signal.
// `topic` is accepted in the signature for future extensibility.
// THE DIRECTOR'S PASS — always-on reasoning scaffold prepended to every craft
// note, so it underpins every generation path (song, Rap Lab, Lucky, Edit).
// The premise: the greats don't decorate with technique, they THINK in levels
// and write the deepest one. This forces that thinking before a line exists,
// in service of story, music-interaction, and listener-feeling — every genre.
const DIRECTORS_PASS = `

THE DIRECTOR'S PASS — think in levels BEFORE you write (every song, every genre):
Great writing is thought, not decoration. Plan silently before the first line:
0. IDEA FIRST (the brain's main job) — every song is built from scratch for ITS idea and ITS feeling. Before choosing any sound, ask: what does THIS idea sound like, and what feeling must it leave? Pick tempo, groove, instruments, vocal character, production texture and the climax shape to serve that feeling, inside the genre the user chose. Never carry over the style, instrumentation, tempo, vocal delivery or arrangement of any earlier song, example, template or default ("same as last time" is a failure) unless the user explicitly asks to keep it. Two songs with different ideas must never come out sounding interchangeable. Where possible, make the production ACT OUT the idea (a song unsure if it is awake gets a woozy tape wobble that snaps into focus when the truth lands; a song about distance gets space that widens). Revisions of the SAME song keep its sound; a NEW idea always gets a new one.
1. ARC & DISTRIBUTION — map what the listener FEELS section to section, one moving feeling each. CRUCIAL — DO NOT WARM UP: verse 1 gets your BEST, sharpest, most surprising material, never safe throat-clearing. Writers who coast early and only get brave in the back half lose the listener before the payoff. Land a standout line in the FIRST verse, hold the intensity through the MIDDLE (the usual sag point), and still escalate at the end. Peak early, mid, AND late — never a slow climb out of boring.
2. THE MOVE & SELECTION — per section, choose the ONE craft move that earns that feeling. From the toolkit, SELECT the 3-5 devices that fit THIS song's arc and commit to them fully — a focused set honored completely beats the whole list applied halfway. Never cram every technique into one song.
3. LEVELS — for each key moment, separate what is SAID vs. SHOWN vs. what the listener RECONSTRUCTS. Write the DEEPEST level. If you would state the feeling outright, cut it and write the thing adjacent to it instead.
4. FOUR LAYERS IN TENSION — lyric, melody/beat, ad-libs, and space are four instruments. Decide where they PULL AGAINST each other, not merely align: an ad-lib that undercuts a line, music that contradicts the words, an arrangement that drops so a line lands alone.
5. THE TEST — every standout line: "quoted alone, does it still hit, and does it make them FEEL rather than merely understand?" If it only informs, rewrite until it lands. Apply this test to VERSE 1 exactly as hard as the final verse.
Do this reasoning silently. Output ONLY the finished song — never print the plan, the level labels, section reasoning, or any of this scaffold as lyric text. The thinking must be VISIBLE IN THE RESULT, invisible on the page.`;

// HIT CRAFT CORE — the owner's contest-winning rhythm/psychology set. Unlike the
// optional toolkit (where the Director's Pass selects 3-5 devices), these eleven
// are ALWAYS applied, every song, every genre. Expressed through syllable
// counts, line placement, and word choice so they survive a lyrics-only brief.
const HIT_CRAFT_CORE = `

HIT CRAFT CORE — MANDATORY, every song (these are NOT part of the 3-5 selection; all eleven apply):
1. SYNCOPATION RATIO — decide how many stressed syllables land OFF the beat per section. Verses run higher (~40-60% off-beat: pickups, words landing on the "and"); the chorus drops to ~20-30% so the hook anchors ON the beat and is easy to sing. Never 0% (stiff) or all-off (no anchor). The CHANGE in ratio between sections is the point.
2. DENSITY CONTRAST — syllables-per-line must shift hard between sections. Dense verse → sparse chorus (cut the syllable count by roughly half, open long vowels), or the reverse for a whisper-verse/explosive-chorus song. Two adjacent sections at the same density is a failure.
3. SHADOW RHYTHMS — once a line sets a rhythmic template (syllable count + stress pattern), later lines repeat that EXACT rhythm with NEW words, so the ear hears the pattern underneath. Plant the chorus's rhythm as a shadow in verse 1 so the hook feels familiar before it arrives.
4. DOPAMINE TRIGGERING — build anticipation, then delay it, then pay it off. Set up an expected rhyme or phrase and hold it a beat (or a line) longer than expected before landing it. Give every section at least one prediction error: a turn, a withheld word, a surprise rhyme.
5. RHYTHMIC DISPLACEMENT — repeat a key phrase but start it on a DIFFERENT beat (first time on the one, next time on the pickup or beat 2). Same words, shifted position, so the repeat sounds new. Use it on the hook's last repeat at minimum.
6. THE WOMAN IN THE ROOM (the person in the room) — write as if one specific listener is in the room and the song is aimed at them: whoever THIS song's story points at (a lover, an ex, a rival, a doubter, a parent, a child, a crowd, a younger self). It is a romantic partner ONLY when the song is about love. The hook must work as something they would sing back, caption a post with, or send to someone. Put intimacy, a direct "you," and emotional truth in the hook; keep the chest-beating in the verses.
7. BACK PHRASING — start some lines AFTER the downbeat (leave beat 1 empty, enter late) and let them spill into the next bar, especially going into the chorus. The late entry creates lean-in tension that the on-beat chorus releases.
8. MICRO-REPETITION — repeat a single word or 2-3 word fragment INSIDE a line ("gone, gone, gone", "I know, I know"). Small stutters create stickiness without repeating whole lines. At least one per section, never the same fragment twice across sections unless it's the hook.
9. SCENE SEQUENCING — each section is ONE camera shot: a specific place, time, and image. Scenes move forward in time or space (bedroom → car → her porch), never re-describe the same shot. Verse 2 must be a NEW scene, not verse 1 reworded.
10. REPETITION PHRASE TYPES — use at least THREE different kinds of repetition: exact repeat (the hook), incremental repeat (same line with one word changed each time), a refrain tag ending each verse, call-and-response, or a bookend (the first line returns as the last, with its meaning changed).
11. JUICY LINES — every section carries at least one line so specific, sensory, and sonically rich (internal consonance/assonance, one unexpected word) that it gets quoted alone. Verse 1 included. A section with no juicy line gets rewritten.
GENRE LENS: the genre-specific block below says HOW each technique sounds in this idiom and its numbers override the defaults above. Where a technique is unusual for the genre (e.g. the woman in the room inside drill), TRANSLATE it — never skip it.
MELODIC-UNITY TRUCE: if a Prince Method / melodic-unity note is active, keep its twinned verse/chorus grid and create density contrast INSIDE it — fewer distinct words held on the same strong beats, long vowels, melisma — or put the density shift in its sanctioned departure (pre-chorus / bridge). Never break a twinned tune to hit a syllable number.
Apply all eleven silently. Never print these labels, ratios, or notes in the lyrics.`;

// HIT CRAFT CORE II — the structural/sound set added 2026-09-25 after a gap
// audit of the brain (prosody, callbacks and rhyme-scheme contrast had no rule
// at all; the rest were one-mode mentions). Mandatory alongside Core I.
const HIT_CRAFT_CORE_II = `

HIT CRAFT CORE II — STRUCTURE & SOUND (MANDATORY, every song; also exempt from the 3-5 selection):
12. PROSODY — stressed syllables land on strong beats; never force a weak syllable onto the downbeat ("be-CAUSE", never "BE-cause"). The line's shape matches its meaning: rising lines for hope or questions, falling lines for defeat or resolution, short choppy lines for panic, long flowing lines for calm.
13. RHYME-TYPE LADDER — perfect rhyme means resolution, so save it for the hook landing and the punchline. Verses use family, additive/subtractive, assonance and consonance rhymes for tension. Climb toward the hook: slant → closer → perfect on the payoff.
14. STABLE vs UNSTABLE SECTIONS — verses and pre-chorus are UNSTABLE (odd line counts or uneven lengths, slant or open rhymes, ending on a question or an unfinished thought); the chorus is STABLE (even line count, matched lengths, closed perfect rhymes). The chorus must feel like arriving home.
15. LINE-LENGTH ASYMMETRY — mix long and short lines inside a section. A short line after two or three long ones is a punch. Every section has at least one line clearly shorter than its neighbours.
16. CALLBACKS — an image, object or phrase from verse 1 returns in the bridge or final verse with new weight (the payphone in verse 1 is where he calls from in verse 3).
17. RHYME-SCHEME CONTRAST — each section type uses a different end-rhyme pattern (e.g. AABB verse, ABAB pre-chorus, AAAA chorus; in rap, chained multis in verses and one locked perfect rhyme in the hook).
18. TITLE PLACEMENT — the title sits in the chorus's FIRST or LAST line (ideally both), on its most stressed beat. Verse 1 never states the full title.
19. OPEN LOOPS — verse 1 raises a question, withholds a fact, or starts an action it doesn't finish. The bridge or the final line closes it.
20. BOXES — the same chorus words mean something new each time because each verse changes their context (chorus 1 hope, chorus 2 doubt, final chorus the truth). Works with the final-chorus one-word change.
21. PRONOUN AMBIGUITY — at least one "you" in the song can be heard two ways (lover, parent, God, a younger self). Don't explain who "you" is everywhere; let one line hold both readings.
22. TENSE & TIME TRAVEL — move time on purpose (verse 1 past, chorus present, bridge future or "if"). Mark each shift with a time word: then, now, someday.
Apply these silently. Never print these labels in the lyrics.`;

const HIT_CRAFT_II_LABELS = {
  prosody: 'PROSODY', ladder: 'RHYME-TYPE LADDER', stable: 'STABLE vs UNSTABLE SECTIONS',
  asym: 'LINE-LENGTH ASYMMETRY', callback: 'CALLBACKS', schemes: 'RHYME-SCHEME CONTRAST',
  title: 'TITLE PLACEMENT', loops: 'OPEN LOOPS', boxes: 'BOXES',
  pronoun: 'PRONOUN AMBIGUITY', tense: 'TENSE & TIME TRAVEL'
};

// How Core II plays per genre — one dense line each (the Core I lens has the
// per-technique rows; these are the genre-specific twists that matter most).
const HIT_CRAFT_II_GENRE_LENS = {
  hiphop: "Prosody = stresses ride the snare on 2 and 4. Rhyme ladder = slant multis through the verse, one perfect rhyme on the bar-16 punch. Scheme contrast = chained multis in verses vs a locked AAAA hook. Callback = a verse-1 bar returns flipped in verse 3. Title in hook line 1.",
  pop: "Title in the chorus's first AND last line. Verses unstable (3 or 5 lines), chorus stable (4 lines, perfect rhymes). Boxes are the pop engine: the chorus means something new each time. Leave one 'you' open so any listener can claim it.",
  rnb: "Prosody through melisma: the stress lands on the long note. Slant rhymes in verses, perfect on the hook. 'You' can be the lover or the one who left. Tense: memory verse → present chorus.",
  country: "Boxes and the title twist are core Nashville craft: the chorus means something new each time. Call back the verse-1 object in verse 3. Title in the chorus's last line. Past → present → future across verses.",
  edm: "Title = the drop chop, placed first. Stable 4-line topline chorus. Open loop in the breakdown lyric: a question the drop answers. Prosody on the kick.",
  rock: "Title in the chorus's first line, shouted on the one. Slant rhymes in verses, perfect in the chorus. Asymmetry: a 2-word line after long verse lines.",
  altrock: "The rhyme ladder leans slant throughout; save the only perfect rhyme for the last line. Pronoun ambiguity is native. Open loops may stay half-open on purpose.",
  metal: "Prosody: harsh syllables on the chug accents. Title as the clean chorus's first line. Call back a verse-1 image in the breakdown.",
  punk: "Title = the slogan, first line of the chorus. AABB verses vs AAAA chorus. Asymmetry for the shout line.",
  folk: "Callbacks and boxes are traditional: the refrain changes meaning each verse. Time travels across verses (seasons, years). Perfect rhymes only in the refrain.",
  ss: "Pronoun ambiguity and time travel carry the song. The verse-1 open loop is answered in the bridge. Line lengths are uneven, like speech.",
  jazz: "AABA: title in the first or last line of each A. The bridge is the unstable section. Witty perfect rhymes are the payoff.",
  blues: "AAB is built-in stable/unstable: the AA lines hang, the B line resolves. Title in the B line. Call back the verse-1 image in the last 12 bars.",
  neosoul: "Prosody through behind-the-beat stress. Slant and assonance everywhere, one perfect rhyme in the mantra. 'You' as the lover or a higher self.",
  gospel: "Pronoun ambiguity is sacred: 'you' as lover AND God. Boxes through the vamp: the same line means more on each repeat. Tense: past struggle → present praise.",
  reggae: "Title as the chant's first line. Stable mantra chorus. Callbacks to the verse-1 place.",
  dancehall: "Title = the chant's first line. Heavy rhyme chains in the toasting vs one chant rhyme. Asymmetry through short shouted tags.",
  afrobeats: "Title in the hook's first and last line. Pidgin rhyme play in verses. 'You' as the dancer and the lover at once.",
  amapiano: "Title = the chant. Stable repeating chant vs loose verses. Open loop resolved when the log drum returns.",
  latin: "The coro holds the title. Verses unstable, coro stable. Boxes through the montuno repeats.",
  reggaeton: "Title in the hook's first line. Locked AAAA hook rhymes on the dembow vs slant verses. Call back a verse-1 line in the bridge.",
  bossa: "Gentle prosody: Portuguese stress falls on the long notes. Title in the last line. Tense: the memory of her walking by.",
  kpop: "Title = the killing-part hook's first line. Rhyme-scheme contrast between the rap and vocal parts. The English title line anchors the chorus.",
  cpop: "Title in the chorus's last line. Seasonal time travel. Perfect rhymes on chorus line endings.",
  bollywood: "Title in the mukhda's first line. Antara verses unstable, mukhda stable. Callbacks between antaras.",
  tvmusical: "The reprise is boxes: the same lyric means something new later in the story. Title first or last line. Tense marks plot time.",
  children: "Title in the first and last line. Perfect rhymes everywhere (stable). Callback: the same animal returns at the end.",
  parody: "Keep the original title's placement for the swap. Use the rhyme ladder for joke timing: the perfect rhyme is the punchline.",
  comedy: "Punchline = a perfect rhyme after slant setups. Callback jokes to verse 1 are mandatory. The open loop is the setup the last line pays off."
};

module.exports = { DIRECTORS_PASS, HIT_CRAFT_CORE, HIT_CRAFT_CORE_II, HIT_CRAFT_II_LABELS, HIT_CRAFT_II_GENRE_LENS };
