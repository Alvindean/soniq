// SONIQ Brain — Punchline craft tools. (A part of _brain.js, which exports everything.)

// ═══════════════════════════════════════════════════════════════════════════
// PUNCHLINE CRAFT TOOLKIT — orthogonal layer for Rap Lab
// Techniques abstracted from the Bad Boy / DJ Clue mixtape / Detroit punchline
// lineage (Mase / Fabolous / Cassidy / Sean / Pusha / Cam'ron / Drake / Cole).
// These are TOOLS the model can apply — not artist clones (Suno strips artist
// names anyway). Stack 1-3 per song; each adds a directive to the prompt.
//
// V1 ships 3 tools. Roadmap: 6 more (Triple Entendre, Setup-Misdirection,
// Mid-Bar Switch-Up, Quote-and-Flip, Tone-Content Contradiction, Hashtag Stack).
// ═══════════════════════════════════════════════════════════════════════════
const PUNCHLINE_CRAFT_TOOLS = {
  setup_pause_punchline: {
    label: 'Setup-Pause-Punchline',
    short: 'Comedian-timing punchlines: setup line, deliberate dead-air gap, then payoff.',
    directive: `SETUP-PAUSE-PUNCHLINE TIMING (apply to 2-4 lines per verse, never every bar):
Construct the line as setup → gap → payoff. The setup runs the front of the bar; the payoff lands AFTER a deliberate breath. Mark the gap with an ellipsis (...) or a line break inside the bar. The pause is the technique — without it, the punchline is just a regular bar.
Example shape: "Said I'd never make it out the city... still here." The "...still here" hits because the listener anticipated something different.
Use sparingly — overuse turns the verse into a list of jokes. Reserve for the verse's most quotable lines.`,
    when: { tier: ['street','conscious','archival'] },
    examples: '"Bounce Back" (rapper sets up a fall, lands the rebound). "I Don\'t Fuck With You" (the spaced delivery of the title hook IS the technique). "Mercy" guest verse (the "I\'m bigger than the city" cluster uses 3 setup-pause-punchline pairs back-to-back).',
  },
  hashtag_flow: {
    label: 'Hashtag Flow',
    short: 'End the line with a one-word coda that recontextualises everything before it.',
    directive: `HASHTAG FLOW (apply to 3-6 lines across the song, NOT every bar):
End specific lines with a single-word coda that recontextualises the line you just heard. The coda lands AFTER a breath, often a noun or unexpected adjective. The pause before the coda is non-negotiable.
Mark the breath with an ellipsis (...) or a comma — NEVER an em dash (the global lyric rules ban em dashes in the output).
Example shapes: "I'm doing it big... fat." / "She drove me crazy, uber." / "Got the swag picking up... steeze." The setup must be a complete thought; the coda flips its meaning sideways.
Critical rules: (1) the coda is one or two words MAX, (2) there must be visible whitespace or punctuation before the coda in the lyric, (3) it works because of the cognitive lag — the listener catches the second meaning a half-beat after delivery.`,
    when: { tier: ['radio','street','conscious','archival'] },
    examples: '"Don\'t Tell \'Em" hooks. "All Me" verse codas. "Marvin Gaye and Chardonnay" — the title itself follows hashtag-flow structure (setup phrase + coda). The technique was popularised by a Detroit rapper around 2010 and adopted by Toronto and Compton schools shortly after.',
  },
  brag_vulnerability_pivot: {
    label: 'Brag-Vulnerability Pivot',
    short: 'Alternate flex bars and confession bars within the same verse — whiplash IS the technique.',
    directive: `BRAG-VULNERABILITY PIVOT (apply across the WHOLE verse, not as a single moment):
Alternate aspirational/flex bars with emotional-confession bars within the same verse. Bar 1: an external achievement. Bar 2: an internal admission. Bar 3: another flex. Bar 4: another vulnerability. The whiplash between registers IS the technique — listeners feel access in a genre that often guards against it.
Concrete pattern: "Just got the deposit cleared / my dad still hasn't called me back. / Bought a house in the hills / felt empty by Tuesday." Each pair: external win → emotional cost.
Critical rules: (1) the flex must be SPECIFIC (dollar amount, brand, milestone), (2) the vulnerability must be EQUALLY SPECIFIC (named person, specific feeling, specific Tuesday), (3) DO NOT resolve them — leave the contradiction open. The unresolved tension is what makes the verse stick.
Use this when the topic is achievement-adjacent (success, fame, money, status). Don't use it on pure hype tracks or pure ballads — it needs the achievement context to land.`,
    when: { tier: ['street','conscious','archival'] },
    examples: '"Marvin\'s Room" (the whole song operates this way). "Blessings" guest verse (every brag is shadowed by a confession). "Started From the Bottom" (the achievement is real, but the loneliness is named explicitly). The technique pairs especially well with second verses where the artist has already established external credentials in verse 1.',
  },
  observation_deduction: {
    label: 'Observation → Deduction',
    short: 'Sherlock / Batman bar architecture: name a small specific detail, then deduce the larger truth from it.',
    directive: `OBSERVATION → DEDUCTION (apply to 2-4 bar pairs across the verse):
Build the bar in two halves. Half one names a tiny, specific, observed detail (a gesture, a glance, a missing item, a piece of clothing, a phone-screen tell, an order at the bar). Half two delivers the conclusion the detail betrays. The bar lands because the listener catches up to your conclusion a half-beat after the detail is named — the same cognitive lag a Sherlock Holmes deduction creates.
Concrete shapes: "He kept checking the door, never the menu, knew that meeting wasn't his idea." / "Her ring still on, but the tan line told the truth." / "Heard him brag about the deal three times in one call, deals that close don't need narrating."
Critical rules: (1) the detail must be SPECIFIC and visual or behavioral — never abstract ("she seemed sad" fails, "she stopped mid-laugh and stared at the napkin" works); (2) the deduction must FOLLOW from the detail, not just sit next to it; (3) never explain the deduction — let the listener fill the gap. If you have to say "which means," the bar already failed.
Pair this with vocab register: chess-strategy / cinematic-storyteller / sardonic. Don't apply on hype tracks — the technique requires the listener to slow down.`,
    when: { tier: ['street','conscious','archival'] },
    examples: 'Pusha T entire catalog (every bar is observed). Nas "One Love" / "Memory Lane" — the detail IS the storytelling. Ka — every line on "Grief Pedigree" / "Honor Killed the Samurai" is an observation that implies more than it states. Mach-Hommy "Pray for Haiti" — allusive deduction as the song architecture. The Wire writers\' room studied this technique directly; David Simon has cited Holmesian deduction as the model.',
  },
  five_moves_ahead: {
    label: 'Five Moves Ahead',
    short: 'Name the opponent\'s next move before they make it — collapse their timeline into yours.',
    directive: `FIVE MOVES AHEAD (apply to 2-3 bars per verse, often the verse-closer):
Predict the opponent\'s response before they\'ve made it. Construct the bar so the listener understands you\'ve already simulated their reaction and the simulation is unfavorable to them. The frame is positional: not "I\'ll beat you" but "by the time you read this, I\'m already gone, and the move you\'re about to make is the one I planned for last year."
Concrete shapes: "Y\'all still typing the response, I already booked the flight." / "Knew you\'d need a year to copy what I did in a night." / "By the time you find the leak, the next album\'s mastered and the rollout\'s leaked itself." / "Pawn looks free, take it, that\'s the gambit, not the gift."
Critical rules: (1) the future state must be SPECIFIC and dated (months, years, named milestones — not vague); (2) the opponent\'s response must be PREDICTABLE — you\'re proving you know them better than they know themselves; (3) never gloat — the calm of the calculation is the flex. Confidence here reads as math, not bravado.
Pair with personas: first-person-raw or omniscient. Pair with: chess-strategy / finance-hustle vocab register. Avoid on confessional tracks — this technique requires positional distance.`,
    when: { tier: ['street','conscious','archival'] },
    examples: 'GZA "Liquid Swords" (every bar is positional foresight). Jay-Z "Public Service Announcement" / "Blueprint 2" / Decoded interviews on chess-CEO calculus. Pusha T verse-spanning predictions ("If You Know You Know"). Andre 3000 "Da Art of Storytellin\'" — the listener arrives at the conclusion three bars after Andre already moved past it. Kendrick "Mortal Man" — the future-tense inevitability of the verse.',
  },
  patience_as_weapon: {
    label: 'Patience as Weapon',
    short: 'Sun Tzu — never interrupt your enemy when they\'re making a mistake. The bar that lands by NOT acting.',
    directive: `PATIENCE AS WEAPON (apply to 1-2 bars per verse — over-using kills the contrast):
Construct a bar that names an opportunity to strike, names the deliberate decision NOT to strike, then names the second-order benefit of waiting. The technique inverts the genre default — instead of escalating, the bar escalates by REFUSING to escalate. Sun Tzu\'s "the supreme art of war is to subdue the enemy without fighting" rendered as a single bar.
Concrete shapes: "Could\'ve dropped the response in March, but the silence was the trap." / "Heard the diss, didn\'t flinch, watched him lose three quarters of his audience trying to bait me." / "Played dead for a year, came back to find the throne empty and dust on it." / "Their move was loud — mine was the doorway they didn\'t notice I never walked through."
Critical rules: (1) name the SPECIFIC opportunity declined (a date, a moment, a provocation); (2) name the SPECIFIC consequence of waiting (what the opponent did next, how the position changed); (3) the tone must be calm — anger leaks the strategy. (4) Never use the word "patience" inside the bar — the technique IS patience; saying it is redundant.
Pair with: chess-strategy / sardonic / mythic-biblical vocab register. Pair with first-person-raw or omniscient persona.`,
    when: { tier: ['conscious','archival'] },
    examples: 'Andre 3000 strategic absence as power move (entire 10-year recording silence is the bar). Kendrick "Mortal Man" — the patience inside the verse. Jay-Z "The Takeover" — the deliberateness of the timeline. Ka — the slow-walk delivery IS the patience-as-weapon technique. Nas vs. Jay-Z arc (the "Ether" wait, the "Takeover" wait — both sides demonstrate the principle). Sun Tzu / Marcus Aurelius reference points.',
  },
  art_of_war_inversion: {
    label: 'Art-of-War Inversion',
    short: 'Take what they think is your weakness and reveal it was the design. Sun Tzu / Machiavelli / GZA.',
    directive: `ART-OF-WAR INVERSION (apply once or twice per song — typically late verse 2 or bridge):
Construct a bar in three parts: (1) name what the opponent thinks you\'re doing (assumed weakness, retreat, distraction, mistake), (2) reveal you\'re doing the OPPOSITE, (3) name the second-order consequence — the move they made because they fell for the misdirection now costs them. Sun Tzu: "All warfare is based on deception." Machiavelli: "Never attempt to win by force what can be won by deception." This is the chess gambit rendered as bar architecture — the offered piece that wins the game.
Concrete shapes: "They thought I was distracted, that was the gambit, look down — your queen\'s gone." / "Read the silence as defeat, never noticed I was loading." / "The retreat wasn\'t a retreat, it was the terrain — and you walked into it." / "Looked broke for two summers, every dollar was buying time on the back end."
Critical rules: (1) the assumed weakness must be SPECIFIC and recognizable (the audience needs to remember "yeah, that\'s what I thought too"); (2) the reveal must FLIP the same detail — not introduce a new one; (3) the consequence must be PROVEN, not threatened (the opponent has already lost something concrete). Three discrete moves per bar pair — compress them.
Pair with: chess-strategy / mythic-biblical / cinematic-storyteller register. Strongest in verse 2 after verse 1 has set up the assumed-weakness detail.`,
    when: { tier: ['street','conscious','archival'] },
    examples: 'GZA "Cold World" / "Duel of the Iron Mic" — the chess-as-misdirection bar architecture. RZA "Triumph" verse — every Wu-Tang member contributes a different inversion. Jay-Z "Takeover" — the inversion is the entire song. Killer Mike "Reagan" — political-strategy inversion. André 3000 (every Outkast verse builds an inversion). The whole "Liquid Swords" album is a clinic in this technique. Sun Tzu / Musashi\'s Book of Five Rings as canonical references.',
  },
  triple_entendre: {
    label: 'Triple Entendre / Homophone Stack',
    short: 'One sound, three meanings: spelled-letter triples, re-parsed words and sound-alike names chained inside one theme.',
    directive: `TRIPLE ENTENDRE / HOMOPHONE STACK (apply as 1-2 runs of 3-6 bars across the song, never every bar):
Build bars where ONE sound carries THREE true readings, then chain them inside one theme so each bar raises the one before it.
Moves: (1) spelled-letter triple, letters written with hyphens so they are spelled aloud ("I-C-U" = I see you / ICU / icy, you); (2) re-parse, one word heard as two ("polarize" = polar ice, "alone" = a loan, "decade" = decayed); (3) proper-noun sound-alike, a real place or name heard as an everyday word (Seoul / soul, Hungary / hungry), strongest when a real fact about the place adds the third layer.
Concrete chain shape (cold theme): bar 1 spells I-C-U (watching you / the ward / icy), bar 2 says the bars "polarize" (divide people / polar ice), bar 3 names a cold real place in a way that also sounds like a weather word.
Critical rules: (1) every reading must be TRUE in the song, not decoration; (2) the surface line must work for a listener who misses the pun; (3) never explain it or put the hidden reading in parentheses; (4) skip worn-out pairs (peace/piece, reign/rain) unless flipped a new way.`,
    when: { tier: ['street','conscious','archival'] },
    examples: 'Eminem (spelled-letter triples and theme-locked cold chains), Lupe Fiasco (layered entendre stacks), Lil Wayne (sound-alike punchlines), MF DOOM (re-parsed compound words), Big L (homophone punchline closers).'
  },
  long_con_callback: {
    label: 'Long-Con Callback',
    short: 'Plant a seemingly trivial detail in verse 1 that pays off catastrophically in verse 2 or the bridge.',
    directive: `LONG-CON CALLBACK (requires at least 2 verses — plan the structure before writing bar 1):
This is a song-spanning technique, not a bar technique. In verse 1, plant a detail that seems incidental — a name, an object, a time of day, a piece of dialogue, a setting. The listener should not flag it as load-bearing. In verse 2 or the bridge, return to that exact detail and reveal it as the lever the entire scene was built around. The genre lineage is heist film (Ocean\'s 11 reveal) and mafia long-game (Goodfellas opening as Vegas payoff).
Concrete pattern (across verses): VERSE 1: "Took the meeting, smiled, ordered tea, no sugar. / Made the deal in twenty minutes, signed and left." [tea-no-sugar feels like color] VERSE 2: "...by spring I owned the building. / The contract was the napkin under the teacup. / Every clause I wanted, hidden in the note for the waiter." [the seemingly incidental detail was the entire move]
Critical rules: (1) the planted detail must be CONCRETE (object, name, line of dialogue) — abstractions don\'t pay off; (2) the verse-1 placement must be UNREMARKABLE — if the listener notices the setup as a setup, the payoff is dead; (3) the verse-2 reveal must REUSE the exact phrase or noun from verse 1 — that\'s the callback hook; (4) the reveal should be quiet, not announced. The listener should feel the click themselves.
Pair with: cinematic-storyteller / chess-strategy register, omniscient or first-person-raw persona, dense or medium density. NOT for radio-tier — the listener has to follow the song closely enough to catch the callback.`,
    when: { tier: ['conscious','archival'] },
    examples: 'Slick Rick "Children\'s Story" — every detail in verse 1 returns. Pusha T "If You Know You Know" — the dates and names plant in verse 1, detonate in verse 2. Nas "I Gave You Power" — the personification is the long con; the reveal is "this gun is the narrator." Ghostface Killah "Shakey Dog" — the dialogue planted early is the lever. Kendrick "Sing About Me" — the three voices return reframed. Aesop Rock\'s entire "Labor Days" album operates on song-level long-con structure.',
  },
};

// Compose the punchline-craft prompt block. Accepts an array of tool keys
// (the UI sends checkbox selections). Returns '' if nothing selected.
// Note: hasOwnProperty check is required — bare `PUNCHLINE_CRAFT_TOOLS[k]` would
// resolve prototype keys like 'toString' to truthy function refs and crash later
// when accessing .label/.directive on them.
function buildPunchlineCraftNote(toolKeys, mood, lyricTier, opts) {
  if (!Array.isArray(toolKeys) || toolKeys.length === 0) return '';
  const tierKey = String(lyricTier || 'street').toLowerCase();
  const explicit = !!(opts && opts.explicit);
  const selected = toolKeys
    .filter(k => Object.prototype.hasOwnProperty.call(PUNCHLINE_CRAFT_TOOLS, k))
    .map(k => PUNCHLINE_CRAFT_TOOLS[k])
    // Tier gate — only for auto-picked tools. A tool the user clicked always
    // applies; silently dropping it made two pills do nothing on Street tier.
    .filter(t => explicit || !t.when || !t.when.tier || t.when.tier.includes(tierKey))
    .slice(0, 3); // hard cap — 3+ tools dilute each other
  if (!selected.length) return '';

  const blocks = selected.map(t =>
    `▸ ${t.label.toUpperCase()}\n${t.directive}\n  Examples in this lineage: ${t.examples}`
  );

  // No leading \n\n — sibling note builders rely on the surrounding template's
  // line breaks, and adding leading newlines here produces a triple-blank-line
  // gap before this block that's inconsistent with the rest of the prompt.
  return `🎯 PUNCHLINE CRAFT TOOLS — apply these techniques to the verses (not the hook unless specified). Each tool is a discrete craft technique, not a vibe. Read the directive carefully — these are about WHERE in the bar a payoff lands and HOW the cognitive timing works.

${blocks.join('\n\n')}

PUNCHLINE CRAFT META-RULES:
• Don't apply a technique to every bar — saturation kills the effect. Pick the bars that earn it.
• Punchline tools work BEST on Verse 2 and the Bridge — verses where the listener is already locked in. Verse 1 should establish topic; punchline tools refine it.
• If the song is melodic / sung-hook driven, the punchline tools belong in the rapped sections only.`;
}

module.exports = { buildPunchlineCraftNote };
