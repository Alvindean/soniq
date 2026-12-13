// SONIQ Brain — Banned cliche rhyme chains, anti-cliche note and the craft firewall. (A part of _brain.js, which exports everything.)

// ============ ANTI-CLICHE RHYME SYSTEM ============
// Banned cliche rhyme chains. The LLM must never chain two words from the same
// chain in the same song. Using ONE word from a chain is fine — it's the
// chaining (rhyming one against another from the same family) that marks the
// lyric as derivative. Each chain is the SURFACE PATTERN, not the concept —
// you can still write about love, fire, the spiritual, etc., just don't rhyme
// them with the obvious partner.
const CLICHE_RHYME_CHAINS = [
  ['lyrical', 'spiritual', 'miracle', 'biblical', 'physical'],
  ['fire', 'desire', 'higher', 'tire', 'wire', 'entire'],
  ['love', 'above', 'dove', 'of', 'shove'],
  ['heart', 'apart', 'start', 'part', 'smart', 'chart'],
  ['night', 'light', 'right', 'fight', 'sight', 'tight', 'bright', 'might'],
  ['pain', 'rain', 'brain', 'again', 'insane', 'chain', 'vein', 'main'],
  ['time', 'rhyme', 'climb', 'prime', 'mime', 'grime'],
  ['feel', 'real', 'steal', 'heal', 'deal', 'reveal'],
  ['play', 'day', 'way', 'say', 'stay', 'away', 'pray', 'today'],
  ['crown', 'down', 'town', 'frown', 'clown', 'around'],
  ['money', 'honey', 'funny', 'sunny', 'bunny'],
  ['streets', 'beats', 'sheets', 'heats', 'feet', 'repeat', 'seats'],
  ['grind', 'mind', 'find', 'behind', 'shine', 'nine', 'blind', 'kind'],
  ['sky', 'high', 'fly', 'cry', 'die', 'lie', 'eye', 'why', 'goodbye'],
  ['dream', 'scheme', 'team', 'scream', 'beam', 'gleam'],
  ['soul', 'goal', 'role', 'whole', 'control', 'roll'],
  ['game', 'fame', 'name', 'same', 'flame', 'shame'],
  ['young', 'tongue', 'lungs', 'hung', 'sung', 'rung'],
  ['world', 'girl', 'curl', 'pearl', 'swirl', 'twirl']
];

function _antiClicheChains() {
  const chains = CLICHE_RHYME_CHAINS.map(c => c.map(w => `"${w}"`).join('/')).join(' · ');
  return { chains };
}

function _antiClicheIntroText({ chains }) {
  return `

⚠️ ANTI-CLICHE SYSTEM (MANDATORY — THIS IS WHAT SEPARATES AMATEUR AI LYRICS FROM REAL SONGWRITING):

═══════════════════════════════════════════════════
PART A — FORBIDDEN RHYME CHAINS
═══════════════════════════════════════════════════
Do NOT chain any two words from the same cliche family inside the same song:
${chains}

WHY: Every AI lyric generator defaults to these chains. "Lyrical/spiritual/miracle", "fire/desire/higher", "heart/apart/start", "night/light/fight", "grind/mind/shine" — these appear in 10,000+ existing songs. Picking two partners from the same chain marks the song as derivative before the second bar lands.

EXAMPLES:
✗ WRONG: "my flow is lyrical / touched by the spiritual / every bar's a miracle"
✓ RIGHT: "my flow is lyrical / pen bleeds the literal / stanzas stay pivotal"
  (kept "lyrical", rhymed on -iteral/-ivotal — same meaning, fresh chain)

✗ WRONG: "this love is fire / burning with desire / taking me higher"
✓ RIGHT: "this love's a live wire / a want I can't retire / a charge nothing acquires"
  (kept the heat, fresh rhyme family)

✗ WRONG: "broken heart / torn apart / falling start"
✓ RIGHT: "broken compass / torn from honest / falling off the promise"
  (kept the wound image, slant rhyme beats cliche)

RHYME CHAIN RULES:
1. If the word appears in any chain above, NONE of the other chain members may rhyme with it in this song.
2. Prefer multisyllabic, internal, and consonance rhymes (see LYRIC CRAFT toolkit above).
3. Slant rhymes, vowel echoes, assonance beat a perfect rhyme used 10,000 times.
4. If the song's concept legitimately requires the word, put it in a non-rhyming line.
5. ONE chain word per verse max. NEVER two from the same chain in the same song.

═══════════════════════════════════════════════════
PART B — CLICHE PHRASES: FLIP OR HOMAGE-AND-SUBVERT
`;
}

function _antiClicheChainsText() {
  return `═══════════════════════════════════════════════════
Beyond rhyme chains, common lyrical cliches include whole phrases and images:
"heart on my sleeve", "dancing in the rain", "shooting star", "ride or die",
"through thick and thin", "the one that got away", "against all odds",
"like a moth to a flame", "butterflies in my stomach", "head over heels",
"written in the stars", "time stood still", "take my breath away",
"fell to my knees", "burn it to the ground", "rise from the ashes",
"out of the blue", "walk the line", "end of the line", "edge of the world",
"tears like rain", "cold as ice", "heart of stone", "fire in my veins",
"chasing a dream", "living on a prayer", "king of the world", "only human",
"broken wings", "borrowed time", "second chance", "no strings attached".

RULE: Never use one of these cliches at face value. You have TWO legal options:

OPTION 1 — FLIP THE CLICHE
Take the cliche and invert its meaning, image, or conclusion. Keep enough of the
original so the listener catches the reference, then twist the finish.

✗ CLICHE: "I wear my heart on my sleeve"
✓ FLIP:   "I wear my heart on my sleeve / but the sleeve is kevlar"
✓ FLIP:   "keep my heart off my sleeve / she can't read what I don't print"

✗ CLICHE: "dancing in the rain"
✓ FLIP:   "dancing in the rain ain't romance, it's hypothermia"
✓ FLIP:   "I stopped dancing in the rain when I got a roof"

✗ CLICHE: "time heals all wounds"
✓ FLIP:   "time doesn't heal, it just buries"
✓ FLIP:   "time heals all wounds, but leaves every scar"

✗ CLICHE: "against all odds"
✓ FLIP:   "the odds weren't against me, I just bet them down to nothing"

OPTION 2 — HOMAGE-AND-SUBVERT (call out the cliche, then break it)
`;
}

function _antiClicheRulesText() {
  return `Name the cliche out loud inside the lyric — signal to the listener that YOU
know it's a cliche — then immediately subvert it. This works because the
listener feels included in the joke instead of patronized by it.

✗ CLICHE (used straight): "she took my breath away"
✓ HOMAGE-AND-SUBVERT: "they say she took my breath away / nah — she gave me asthma, and the bill"
✓ HOMAGE-AND-SUBVERT: "'took my breath away' — that's what the poets say / I'd say she punched me in the diaphragm / same thing, less ceremony"

✗ CLICHE (used straight): "living on a prayer"
✓ HOMAGE-AND-SUBVERT: "Bon Jovi said we're livin' on a prayer / I'm out here livin' on a billing cycle"

✗ CLICHE (used straight): "love is a battlefield"
✓ HOMAGE-AND-SUBVERT: "Pat Benatar called it a battlefield / I call it an HR complaint with better lighting"

✗ CLICHE (used straight): "broken wings, learn to fly"
✓ HOMAGE-AND-SUBVERT: "everybody wanna talk about broken wings / nobody talk about the bird that walked / and made it further"

THE RULES (PART B):
1. Scan your draft line-by-line. If a line could appear in 100 other songs as-is, it's a cliche — flip it or homage-and-subvert it.
2. The flip has to make the line MORE specific, not less. A flip that stays generic just swaps one cliche for another.
3. Homage works best when the original cliche is famous enough that the listener recognizes it on first pass. Obscure cliches should just be flipped, not named.
4. Never explain the subversion. The listener catches it or they don't — if you explain it, you killed it.
5. ONE homage-and-subvert per song max (it's a spotlight move, not a pattern). Flips can appear anywhere.

THE TEST: After writing a line, ask "could this line appear unchanged in any other song in this genre written in the last 20 years?" If yes, flip it or cut it.`;
}

function buildAntiClicheNote() {
  const { chains } = _antiClicheChains();
  return (_antiClicheIntroText({ chains }) + _antiClicheChainsText() + _antiClicheRulesText());
}

// ============ CRAFT VOCABULARY FIREWALL ============
// Prevents technique names used in the prompt from bleeding into the actual
// lyrics. This is a single source of truth wired into all 5 prompt builders
// (song, lucky, rap lab, variant, edit). Expand the BANNED_WORDS list any
// time a new dimension or pill is added.
function _firewallBannedList() {
  const BANNED = [
    // Rhyme architecture
    '"internal"','"multi-syllabic"','"multisyllabic"','"end-only"','"end rhyme"','"chain rhyme"','"mosaic rhyme"','"slant rhyme"','"rhyme scheme"','"rhyme architecture"',
    // Flow / cadence
    '"triplet"','"triplet flow"','"syncopated"','"on-beat"','"off-beat"','"double-time"','"double time"','"conversational"','"behind-beat"','"behind the beat"','"flow pattern"','"cadence"',
    // Speed gears system
    '"gear"','"gear up"','"gear down"','"gear shift"','"cascade"','"breakdown"','"breath reset"','"patter"','"speed-rap"','"speed rap"','"chopper flow"','"talking blues"',
    // Density
    '"sparse"','"medium density"','"dense"','"ultra-dense"','"syllable density"',
    // Vocab registers (all 13 pill labels)
    '"street-coded"','"street coded"','"conscious-literary"','"abstract-surreal"','"minimal-phonetic"','"academic"','"braggadocio"','"confessional"','"sardonic"','"finance-hustle"','"mythic-biblical"','"cinematic-storyteller"','"chess-strategy"','"sports-combat"','"vocab register"','"vocabulary register"',
    // Persona
    '"first-person-raw"','"second-person"','"third-person"','"omniscient"','"character-voice"','"collective-we"','"persona"',
    // Structure / section names used as lyric content (allowed as [brackets] only)
    '"internal rhyme scheme"','"rhyme pattern"','"bar structure"','"16-bar"','"8-bar"','"bar count"',
    // Craft concepts from lyric craft toolkit
    '"money line"','"hook kernel"','"opening gravity"','"closing gravity"','"homage and subvert"','"cliche flip"','"rule break"','"era anchor"','"counter-melody"','"undertone"','"primary"','"secondary"','"blend"','"graft"','"invert"','"freestyle"',
    // Anti-cliche system itself
    '"anti-cliche"','"cliche rhyme"','"rhyme chain"','"flip the cliche"'
  ];
  return { BANNED };
}

function _firewallIntroText({ BANNED }) {
  return `

🚫 CRAFT VOCABULARY FIREWALL — ABSOLUTE RULE (ENFORCE ON EVERY LINE):

The words below are INSTRUCTION VOCABULARY — the labels we use to TELL YOU how to write. They are NOT song vocabulary and MUST NEVER appear inside the lyrics you generate:

${BANNED.join(', ')}

THREE USES FORBIDDEN:
1. As a RHYME WORD — never rhyme on "internal", "triplet", "cascade", "braggadocio", "cinematic", etc.
2. As LYRIC CONTENT — never write a bar like "my flow is triplet", "my rhyme scheme is internal", "now I gear up", "this is that braggadocio mode", "watch me cascade".
3. SNEAKED MID-BAR — don't hide them inside otherwise-normal lines either ("I'm in my confessional bag" is forbidden).

BRACKET TAGS ARE EXEMPT. Delivery/section tags like [Verse 1], [Chorus], [Triplet Flow], [Gear Up], [Cascade], [Breakdown] belong OUTSIDE the lyric line — on their own line before the affected bars. Those are the stage directions. The bars themselves never name the directions.

THE TEST: After writing each line, scan it for any of the banned words above. If the line uses one, rewrite that line with DIFFERENT words that demonstrate the same technique.

NATURAL-SPEECH EXCEPTION: If a banned word is also a common English word used in natural speech ("chain", "bridge", "verse", "pattern", "break", "fire", "cold"), it MAY appear in a bar when used for its everyday meaning — but NEVER as a technique self-reference. "Chain on my neck" = fine. "My rhyme chain's tight" = forbidden.

META-RAP EXCEPTION: Some rap lineages (Eminem, J. Cole, Lupe Fiasco) genuinely reference their own craft in-bar. If and only if the topic is EXPLICITLY about rapping or writing, a SINGLE meta-reference per song is allowed — but still never using the exact pill labels from the UI. Write "I bend syllables", not "I use multi-syllabic rhyme".

DEMONSTRATE the technique. NEVER NAME it. If the listener could hear the verse and identify the technique without you labeling it, you executed it correctly. If you had to SAY the label, you failed to execute.

🚫 ARTIST-SIGNATURE PHRASE FIREWALL — ABSOLUTE RULE (separate from craft vocab):

The following phrases are TRADEMARKED to specific artists and carry their cultural identity. They MUST NOT appear verbatim in lyric output unless the song's TOPIC explicitly invokes that artist (tribute, homage, named reference). Even if these phrases appear in directive examples or ad-lib reference lists, treat them as descriptions of LINEAGE, not as material to copy.

FORBIDDEN VERBATIM (unless song is explicitly about this artist):
• "the marathon" / "marathon continues" / "TMC" — Nipsey Hussle's brand and foundation
• "started from the bottom" — Drake-canonical
• "no flex zone" — Rae Sremmurd
• "shmoney" / "shmoney dance" — Bobby Shmurda
• "esketit" / "ooh esketit" — Lil Pump
• "issa knife" / "issa" — 21 Savage
`;
}

function _firewallRulesText() {
  return `• "we the best" / "another one" — DJ Khaled
• "young moolah baby" — Lil Wayne / YMCMB
• "rich gang" — Birdman / Cash Money
• "okurr" / "okurrr" — Cardi B
• "y'all gon' make me lose my mind" — DMX-canonical hook
• "real recognize real" — Plies-canonical
• "sit down, be humble" — Kendrick "HUMBLE." hook (the chant itself, not the concept of humility)

WHY: These phrases function as artists' LIVING TRADEMARKS — using them in an unrelated song is the lyric equivalent of citing a competitor's brand name. Reference them in PROSE describing a genre's lineage (e.g. ad-lib reference lists, vocab register descriptions) — but NEVER copy them into lyric output of an unrelated song.

THE TEST: After writing each line, ask "is this phrase associated with one specific artist's brand?" If yes and the song isn't about that artist, rewrite with original phrasing that captures the same energy.`;
}

function buildCraftFirewallNote() {
  const { BANNED } = _firewallBannedList();
  return (_firewallIntroText({ BANNED }) + _firewallRulesText());
}

module.exports = { buildAntiClicheNote, buildCraftFirewallNote };
