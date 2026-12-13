// SONIQ Brain — LYRIC_CRAFT_UNIVERSAL — the universal lyric technique toolkit (+ Craft Moves Lab). (A part of _brain.js, which exports everything.)
const { LYRIC_CRAFT_MORE } = require('./_brain-lyric-craft-more');
const { COMEDY_MODES } = require('./_brain-rap-adlibs-comedy');
const LYRIC_CRAFT_UNIVERSAL = {

  // ── FIGURATIVE LANGUAGE ────────────────────────────────────────────────────
  simile: {
    label: 'SIMILE',
    short: `"X is LIKE Y" or "X is AS [adj] AS Y" — the comparison must be EARNED and non-obvious. Weak: "beautiful like a rose." Strong: "quiet like a house with no furniture in it." The vehicle must reveal something NEW about the subject.`,
    genres: 'all'
  },

  punchlineSimile: {
    label: 'PUNCHLINE SIMILE',
    short: `Hip-hop dense-simile mode for boast / battle / confidence verses. Target ~1 simile per bar. Every simile from a DIFFERENT domain (basketball, illness, magic, war, drugs, religion, weather, geography, food, finance) so the listener never gets stuck in one image-world. Unified by SENTIMENT — dominance, threat, swagger — not by vocabulary. Each line states the same feeling with a new vehicle. Reference cadence: "stay number one like I'm in my prime / come through in the clutch, call it Kobe time / [...] I'm magic on this track with nothing up my sleeve / the illest player in the game, no HIV / Saran wrapping verses so that shit can't breathe." Same sentiment (I'm the best), seven different domains in eight bars. East Coast battle tradition — Big Pun, Jay-Z, Eminem freestyle era, Lloyd Banks punchline run, prime Cassidy. Pair with rhymePocket for the canonical effect.`,
    genres: ['hiphop']
  },

  rhymePocket: {
    label: 'RHYME POCKET',
    short: `Lock ONE end-rhyme vowel for exactly 4 bars (AAAA), then SWITCH to a new vowel for the next 4. The most common, most accessible rap-craft unit — Jay-Z, Big Pun, Biggie, Eminem signature. The lock creates momentum and audible payoff; the switch keeps the verse from going stale. Example sequence: bar 1 "prime" → bar 2 "time" → bar 3 "pine" → bar 4 "line" (long-i lock), then bar 5 "leave" → bar 6 "sleeve" → bar 7 "HIV" → bar 8 "breathe" (long-e lock), then short-i for 4, then long-oo for 4. Distinct from 'vowel-chain' (one vowel for 8-16 bars, Eminem signature — denser but harder for casual listeners). Distinct from 'multi-syllabic' (3+ syllable rhyme clusters — denser still, Big Pun signature). Pocket-4 is the audible-on-first-listen cousin. Best paired with punchlineSimile so each bar lands TWICE — once on the rhyme, once on the image.`,
    genres: ['hiphop']
  },

  phoneticMorph: {
    label: 'PHONETIC MORPH',
    short: `DELIBERATELY distort a word's pronunciation just enough that ONE small bend lands MULTIPLE craft layers at once — rhyme + simile + entendre + surface meaning, all from a single morphed syllable. Distinct from the HOMOPHONE STACK (which exploits EXISTING sound-twins like cents/sense or a loan/alone). Phonetic morph MANUFACTURES the homophone by bending pronunciation on the fly. Hip-hop: "skeeting on his beat like it was nuthin' to it" — "nothing → nuthin' → nuttin'" makes (1) -it rhyme land, (2) simile feel idiomatic, (3) sexual entendre activate, (4) surface meaning remain. "fastly" (non-word) bent to rhyme with "classy". "drawls" = drawers (Southern morph carrying rhyme + sexual + winter-image). Pop wordplay songs (Taylor Swift "Bad Blood" / Olivia Rodrigo) bend pronunciation for hook lock-in. Comedy/novelty songs (Weird Al, Lonely Island) phonetic-morph for joke timing. Country novelty ("She thinks my tractor's sexy"). Apex practitioners: Eminem (mom's spaghetti / vomit phonetic shadow), Jay-Z (I'm not a businessman, I'm a business, man — comma-placement morph), Lil Wayne, MF DOOM. The craft is choosing WHICH word to bend so the morph carries the maximum number of simultaneous payloads.`,
    genres: ['hiphop', 'pop', 'country']
  },

  idiomFlip: {
    label: 'IDIOM FLIP',
    short: `Take a dead cliché and either literalize it, weaponize it, or extend it past its normal scope. The audience hears the cliché coming, then the bar pivots so the LITERAL reading is also true. Hip-hop: "I'm a pit on the loose, off the chain, and off the name" (off-the-chain dead idiom + literal pit bull). "I'm the shit around here, no bathroom stall." "Big coat, no drawls." Country/folk: traditional sayings flipped — "the early bird gets the worm, but I'm a night owl who eats the early bird." Blues: proverbs inverted — Robert Johnson "crossroads" tradition. Pop: hooks that turn a phrase ("you're so vain, you probably think this song is about you"). Rock: anthemic cliché-as-threat ("you only get one shot"). The dead phrase wakes up because the literal reading is suddenly active. CRAFT TEST: if you can remove the literal-payload word and the bar still reads as cliché, the flip failed.`,
    genres: ['hiphop', 'country', 'blues', 'folk', 'pop', 'rock', 'rnb']
  },

  referenceCompression: {
    label: 'REFERENCE COMPRESSION',
    short: `Use a single brand / name / code / cultural object as compressed shorthand for a whole feeling, claim, or scene. The listener decompresses from cultural knowledge — the vehicle is a NAME, not an analogy. Distinct from simile ("like Superman") and metaphor ("I AM the storm") — the reference is dropped as a noun and lets the listener fill in the meaning. Hip-hop examples: "Hoover" (vacuum → oral skill), "Superman" (Clark Kent transformation), "5150" (psychiatric hold), "Christmas present" (tight), "Kobe in the 4th". Country: brand-heavy world-building — Wrangler, Chevy, Marlboro, Patrón, the Mississippi, the Ryman. R&B/pop: "Tiffany blue," "Lambo doors," "Hennessy nights." Folk: place-names as compression (Tom Waits' Frank's Wild Years, Springsteen's Mansion on the Hill). The craft is choosing a reference SHARED by the target audience and PRECISE in its compression. Generic ("legend," "the bar," "the truck") fails; specific ("Kobe in the 4th," "Yuengling at the Iron Horse") lands. References compound — a single line can stack a brand, a place, and a name, each carrying a paragraph of meaning.`,
    genres: ['hiphop', 'country', 'rnb', 'pop', 'folk', 'rock']
  },

  stackedPunchlines: {
    label: 'STACKED PUNCHLINES',
    short: `Pack multiple independent payloads into a single bar so the line lands two, three, or four times instead of once. Most writers fire one payload per bar; the apex move is three. Hip-hop: "I'm a pit on the loose, off the chain, and off the name" — persona + idiom-flip + brand-drop. "So much ice on the watch, I'm watching time freeze" — ice-as-jewelry + ice-as-cold + watch-as-noun + watch-as-verb + time-freeze. Country: "she got Friday on her lips, Sunday in her eyes, and Monday in the bills she can't pay" (day-of-week stack carrying lifestyle + emotion + finance). Pop/rock: hooks that stack micro-images (Tom Petty "she was an American girl, raised on promises"). Theatrical/musical: rhymed-couplet stacking (Sondheim's "Not Getting Married Today"). Stacking only works if each clause is independently strong — three weak payloads is worse than one strong one. CRAFT TEST: can each clause be quoted in isolation and still hit? If yes, the stack works. Pair with rhymePocket (hip-hop) or hook structure (pop) so the rhyme lands AT the last clause, leaving the listener on the strongest payload.`,
    genres: ['hiphop', 'pop', 'rock', 'country', 'tvmusical']
  },

  concessionFlip: {
    label: 'CONCESSION FLIP',
    short: `Voice the listener's likely objection or criticism IN THE BAR, then immediately neutralize or invert it. Rhetorical move — not phonetic, not imagistic — pure structural craft. Hip-hop apex: "I'm so cocky, I know, but you'd be cocky too if you was blessed with this flow." Jay-Z "I'm not a businessman, I'm a business, man." Drake "Started from the bottom now we're here." Folk/country (confessional tradition): "I know I'm a mess, but I'm YOUR mess." "I ain't proud of where I been, but it got me here." R&B: "Yeah I'm too much — but you knew that when you signed up." Country: "I drink too much, smoke too much, love too much — but I love you the same." Pop: anticipating the breakup line ("I'm sorry I'm not perfect" → followed by reasons why imperfection is the point). The move works because it disarms the listener — by saying the critique FIRST, the singer steals the listener's exit ramp. The listener has to either accept the reframe or concede the point. CRAFT TEST: would the bar still work without the concession? If yes, the concession was decoration; the flip should be load-bearing.`,
    genres: ['hiphop', 'folk', 'country', 'rnb', 'pop', 'blues']
  },

  themeCluster: {
    label: 'THEME CLUSTER',
    short: `LOCK one super-domain across an entire pocket and walk through its SUB-domains bar by bar — the opposite move from punchlineSimile (which jumps super-domains). Example: sports as super-domain → "Jumping off the ledge head first, no splash though / Judges say ten, easy win, perfect pass-flow / Head and shoulder stretch, game-winning catch / Boy, I'll be running this track like I'm Carmelita Jeter" — diving → Olympic judging → football → track, all sports. War → guns, knives, bombs, generals in sequence. Religion → priests, sins, prayers, hell. Food → cuisines or courses. The craft is exhaustive immersion: by bar 4 the listener is FULLY inside the super-domain and the punchlines hit harder because the lexicon is loaded. CRAFT TEST: can you remove any one bar and have the cluster still feel complete? If a bar is interchangeable, the cluster is shallow — pick MORE SPECIFIC sub-domains. Pairs with rhymePocket so the super-domain locks for exactly 4 bars before pivoting. Lloyd Banks, Cassidy, Big Pun "Twinz", Wu-Tang chess-as-life clusters, Kendrick "Alright" struggle-cluster.`,
    genres: ['hiphop']
  },

  personaDrop: {
    label: 'PERSONA DROP',
    short: `Name yourself in the bar — usually 3rd person — as a brand assertion or a way to voice your own critics/observers. The reference IS the rapper. Examples: "Black Ice will show up and shut down your show" (3rd-person brand drop). "They're like, whoa, slow down, Al, you're killing them" (1st-name as observer voicing). Jay-Z/Hov/Hova multi-name signature. Eminem/Slim Shady/Marshall — different name = different persona payload. MF DOOM/Viktor Vaughn/Metal Fingers/King Geedorah. Tyler/Wolf/Igor/Sir Baudelaire. Kendrick/K-Dot/Kung Fu Kenny. The craft has two flavors: (1) BRAND assertion — say your name like it's a force ("when Hov dropped Reasonable Doubt..."); (2) MULTIPLICITY — different name signals different mental mode in the song. Listeners track this — the name-drop is a structural marker. CRAFT TEST: would the bar work with "I" instead of the name? If yes, the persona drop wasn't earning its place. The name should carry meaning the pronoun can't.`,
    genres: ['hiphop']
  },

  metaReference: {
    label: 'META REFERENCE',
    short: `Bar acknowledges the song-as-recording, the freestyle-as-broadcast, the rapper-as-product, or the listener-as-audience IN the bar itself — fourth-wall break. Reference: "I'm an entrepreneur, so that tape's for sale" — subverts "gentleman won't tell" by monetizing the tell. Other apex moves: Jay-Z "I dumb down for my audience, double my dollars" (admits the artistic concession to the listener). MF DOOM "Just remember ALL CAPS when you spell the man name." OutKast "Y'all don't want to hear me, you just want to dance." Kendrick "DAMN." entire album commenting on its own reception. The craft is breaking the song's own frame to comment on it — the listener gets pulled out of the diegetic boast and into the meta-layer. Works because it disarms suspicion: by admitting the artifice, the rapper claims more authority. Pair sparingly — too many meta-references collapse the song into commentary. One per verse, maximum two per song.`,
    genres: ['hiphop', 'pop', 'rock', 'folk']
  },

  anaphora: {
    label: 'ANAPHORA',
    short: `Repeat the SAME syntactic frame at the start of consecutive lines, varying only the payload. The repetition compounds the meaning — each iteration raises the stakes or deepens the theme. Hip-hop: "So much ice on the watch, I'm watching time freeze / So much game in my DNA, I'm starting my own league / So much dick in your girl, we look like Siamese twins" — "So much X" carries three escalating boasts. Jay-Z "Big Pimpin'" anaphora-on-greed. Future "Mask Off" anaphora-on-substance. Kendrick "DNA" anaphora-on-identity. Gospel: "So much glory / so much grace / so much mercy" — anaphora compounds praise. Country list-songs: "There's a tear in my beer, there's a hole in my heart, there's a song on the jukebox no one's playing" — anaphora compounds loss. Folk: Springsteen "Born in the U.S.A." chorus anaphora. Blues: classic AAB structure IS anaphora at line level (line 1 = line 2, then turn). Rock: U2 "One love, one blood, one life." Pop: Taylor Swift "All Too Well" anaphora compounds memory. The craft is choosing the FRAME that's frictionless enough to repeat 3+ times but RICH enough that each repetition can carry a different payload. CRAFT TEST: if the frame feels mechanical by the third repetition, the frame was wrong. Pick a frame that gets STRONGER with repetition, not weaker.`,
    genres: 'all'
  },

  metaphor: {
    label: 'METAPHOR',
    short: `Direct substitution — no "like/as." "You ARE the storm." Must be earned — no generic imagery. Use the genre's home vocabulary (blues=crossroads/river, country=road/fire, gospel=light/shepherd, hip-hop=game/throne/block) OR introduce one fresh metaphor per song, never both.`,
    genres: 'all'
  },

  extendedMetaphor: {
    label: 'EXTENDED METAPHOR',
    short: `One metaphor sustained for the full verse or whole song. Commit completely — every line deepens the same image without drifting. A storm song stays in weather language start to finish. Abandoning the metaphor mid-verse signals a weak writer.`,
    genres: ['folk','country','blues','gospel','neosoul','altrock','rnb','pop','tvmusical','jazz']
  },

  // ── DOUBLE / TRIPLE ENTENDRE ───────────────────────────────────────────────
  doubleEntendre: {
    label: 'DOUBLE ENTENDRE',
    short: `One line, two complete simultaneous meanings — surface and deeper (suggestive, political, or subversive). Both readings must work perfectly from the SAME words. The listener who catches the second is rewarded; the listener who doesn't still enjoys the surface. Blues invented this. Apply freely to: country, R&B, reggae, pop.`,
    genres: ['hiphop','blues','rnb','reggae','country','pop','jazz','neosoul','rock','altrock']
  },

  tripleEntendre: {
    label: 'TRIPLE ENTENDRE',
    short: `Three simultaneous readings: (1) obvious surface, (2) deeper meaning, (3) self-referential or meta-political layer. Use once per song maximum at the most important line. Do not announce it — let the listener discover it.`,
    genres: ['hiphop','rnb','pop','blues','country']
  },

  // ── SONIC DEVICES ──────────────────────────────────────────────────────────
  alliteration: {
    label: 'ALLITERATION',
    short: `Same consonant SOUND on consecutive stressed syllables ("phone" and "find" alliterate). Max 2-3 pairs per verse — overuse kills momentum. Best placement: hook key phrase, verse opening line, punchline bar.`,
    genres: 'all'
  },

  assonance: {
    label: 'ASSONANCE',
    short: `Matching VOWEL sounds within or across lines — the invisible rhyme listeners feel but don't consciously identify. Holds lines together subliminally when end-rhyme would feel forced. Essential in folk, Americana, alternative, and any style prioritising natural speech.`,
    genres: 'all'
  },

  consonance: {
    label: 'CONSONANCE',
    short: `Matching CONSONANT sounds at any word position. Hard consonants (K,T,D,G,P,B) create punch and aggression; soft consonants (S,F,SH,L,M,N) create smoothness and intimacy. Match the sonic texture of words to the emotional texture of the meaning.`,
    genres: 'all'
  },

  // ── STRUCTURAL CRAFT ───────────────────────────────────────────────────────
  setupPunchline: {
    label: 'SETUP / PUNCHLINE',
    short: `Setup establishes an expectation; punchline fulfills it unexpectedly in ONE line. Blues: 2-line situation + 1-line twist. Hip-hop: bars 1-15 build the premise, bar 16 detonates it. Country: full verse builds toward a final line that recontextualises everything before it. Rule: inevitable in retrospect, surprising in the moment.`,
    genres: ['hiphop','blues','country','folk','comedy','parody','rnb','jazz','reggae','pop','rock','altrock']
  },

  misdirection: {
    label: 'MISDIRECTION / TWIST',
    short: `Lead the listener confidently down one interpretation; final word or line pivots completely. Setup language must support BOTH readings — the listener fills in the expected meaning, then the final word flips it. Unexpected reading must be supported by every prior word in retrospect.`,
    genres: ['country','folk','blues','comedy','parody','pop','hiphop','rnb','altrock','rock','jazz']
  },

  callback: {
    label: 'CALLBACK / BOOKEND',
    short: `Open with a specific image, phrase, or line. Return the IDENTICAL words at song's end — but accumulated experience transforms what they mean. The ending reframes the beginning. One of the most emotionally powerful tools in songwriting. Works in every genre.`,
    genres: 'all'
  },

  ruleOfThrees: {
    label: 'RULE OF THREES',
    short: `Two expected items, one unexpected. Brain anticipates the pattern completion — the subverted third delivers the surprise. "[Expected], [expected], [subversion]." First two must genuinely establish the pattern or the third won't land. Works in every genre.`,
    genres: 'all'
  },

  anaphora: {
    label: 'ANAPHORA',
    short: `Same word or phrase opens consecutive lines — cumulative rhetorical power. Each repeat adds weight; the final line must be the most powerful. Limit 3-5 repetitions. Use in gospel declarations, folk protest, hip-hop verse-builds, pop bridge climaxes, R&B vamps.`,
    genres: ['gospel','folk','hiphop','pop','country','rnb','neosoul','blues','rock','altrock']
  },

  epistrophe: {
    label: 'EPISTROPHE',
    short: `Same word or phrase ENDS consecutive lines — echo and accumulation. The repeated word must be the most emotionally loaded word in the argument. Inverse of anaphora: creates resolution rather than momentum. Powerful in gospel outros, rap hooks, folk refrains.`,
    genres: ['gospel','hiphop','folk','rnb','country','neosoul','pop','blues']
  },

  // ── QUOTABLE-LINE CRAFT (money bars / hook kernels / opening + closing gravity) ──
  moneyLine: {
    label: 'MONEY LINE (THE QUOTABLE BAR)',
    short: `Every great song has 1-3 lines people screenshot, quote, tattoo — NOT punchlines but compressed truth in specific imagery. Hip-hop: "I ain't passed the bar but I know a little bit" (Jay-Z, double meaning). Country: "She thinks my tractor's sexy" (title IS the money line). Rock: "I can't get no satisfaction" (thesis in 4 words). R&B: "I'd wait a million years, walk a million miles" (compression via repetition). Folk: "How many roads must a man walk down" (rhetorical that IS the argument). RULES: (1) Specificity — name, number, place, sensory image, not abstract. (2) Syntactic compression or inversion. (3) Double meaning OR universal truth uniquely expressed. (4) Place at bar 8 or 16 of a verse, OR the line immediately before the chorus breaks. Aim for 1-3 per song. The test: could this line stand alone as a tweet?`,
    genres: 'all'
  },

  hookKernel: {
    label: 'HOOK KERNEL (ONE TWEETABLE THESIS)',
    short: `Every great hook collapses to ONE quotable idea in 6-10 words — the song's entire thesis compressed to a phrase. "All you need is love" (Beatles). "Born in the USA" (Springsteen). "I will always love you" (Whitney). "Shake it off" (Swift). "Old Town Road" (Lil Nas X). The hook can have multiple lines, but ONE line inside it MUST be the extractable thesis that works standalone. RULES: (1) Declarative or imperative — never a question or qualification. (2) Under 11 words, ideally 6-8. (3) States the song's entire argument. (4) Works printed on a t-shirt. (5) The rest of the hook supports this one line; this line can carry the hook alone.`,
    genres: 'all'
  },

  openingLineGravity: {
    label: 'OPENING LINE GRAVITY',
    short: `First line earns attention or loses it. RULES: (1) SPECIFICITY over abstraction — "She called me up from behind her locked door" beats "I was sad when she left." (2) IMAGE or ACTION over state-of-being — "It was the heat of the summer" beats "I remember feeling young." (3) AVOID cliché openings: "I used to...", "Baby...", "Once upon a time", "Remember when...". (4) Name a place, person, object, OR specific moment inside the first 7-10 words. GREAT OPENINGS: "Hello darkness my old friend" (Simon), "I was born in a crossfire hurricane" (Stones), "It was a rainy night when he came into sight" (Johnny Cash), "I found a love for me" (Sheeran), "Yeah, I think about the end just way too much" (Swift "Anti-Hero"). The opening line is the single most-heard line in the entire song — engineer it last after the hook lands.`,
    genres: 'all'
  },

  closingLineWeight: {
    label: 'CLOSING LINE WEIGHT',
    short: `The final line of the song (before any outro vamp/fade) must land ONE of four moves: (1) REFRAME the opening — identical words, transformed meaning. (2) REVELATION — the truth the song has been building toward. (3) IMAGE THAT STAYS — a single sensory detail that outlasts the song. (4) ACCEPTANCE or RESOLUTION — what the narrator now knows or has accepted. EXAMPLES: "But still haven't found what I'm looking for" (U2 — acceptance). "You can check out any time you like but you can never leave" (Eagles — revelation). "And the only way to see her was to kill her" (country murder ballad — image). "I'm still here, and that's enough" (quiet resolution). RULE: never end on cliché or summary. End on a specific — a named image, a concrete action, a declarative truth.`,
    genres: 'all'
  },

  // ── STORYTELLING CRAFT (narrative songwriting, character-driven genres) ────
  characterEstablishment: {
    label: 'CHARACTER ESTABLISHMENT',
    short: `Name the character in 4-8 words with a defining trait — not just a description. "Small-town girl, big-city dreams" beats "she was a nice girl." Country masters this: "Jolene, Jolene, Jolene, Jolene — your beauty is beyond compare, with flaming locks of auburn hair" (Dolly — name + sensory detail + threat). Hip-hop: "Richie Rich from Oakland, caps on, suburban" (not "a friend of mine"). Folk: "Hazel Eyes she called herself though they were actually green." RULES: (1) At least one proper noun or signature detail. (2) Trait that implies a whole history. (3) Anchor them in place or era. (4) Never describe with abstract adjectives ("kind", "smart", "troubled") — always with specific objects, actions, or speech. Character-driven songs live or die on this.`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','gospel','tvmusical','jazz','indie']
  },

  sceneAnchor: {
    label: 'SCENE ANCHOR (WHERE + WHEN)',
    short: `Ground the song in a specific place AND time within the first 4 lines. "August heat wave, my Chevy on the side of 441" beats "It was summer." Country: "Route 19, sundown, radio on static, coffee cold." Hip-hop: "Second floor of the Marcy Projects, '94, Timbs wet from the rain." Folk: "The morning of my twenty-third year, the ice thawed late." Singer-songwriter: "Brooklyn January, the deli bag in my hand was splitting." RULES: (1) Name a location — street, city, landmark, interior room. (2) Name a time — hour, season, year, specific event. (3) Include at least one sensory detail — sound, smell, light quality, temperature. A story without a scene is just an opinion.`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','gospel','tvmusical','jazz','indie']
  },

  showNotTell: {
    label: 'SHOW NOT TELL',
    short: `Never STATE the emotion. Show it through action, object, or sensory detail. "Her hand shook as she poured the third glass" beats "She was sad." "I broke the frame because I couldn't look at him" beats "I was angry." "He left the porch light on for six months" beats "He was hopeful." This is the single hardest discipline in lyric writing AND the single biggest gap between amateur and pro. RULES: (1) In storytelling verses, NO abstract emotion words (sad, angry, lonely, scared, happy, hopeful) — replace each with an image. (2) The listener should be able to draw the scene from the words alone. (3) The emotion lives in the implication, not the statement. (4) Hooks can still state emotion directly — the show-not-tell discipline is for verses. (5) PURPOSEFUL AMBIGUITY — the listener's challenge: the strongest scene-images carry MORE THAN ONE emotional read. Keep the detail exact and concrete, but leave the FEELING it points to open enough that the listener decodes it WITH you — is the porch light hope, or refusal to let go? Are the shaking hands grief, or relief? The image is precise; the emotion is a question you hand the listener, not a label you stamp on them — they want to EXPERIENCE the feeling with you, not be told it. CAUTION — ambiguity is NOT vagueness: the scene must stay vivid and grounded (a real object, a real action, a real moment); ONLY the emotional meaning is left for the listener to complete. A blurry scene is just unclear writing. Use this on ONLY 1-2 key lines per verse — over-ambiguity reads as confusion — and never on the hook (the hook anchors the feeling; the verses invite the listener to find it).`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','pop','rnb','gospel','jazz','indie','neosoul','tvmusical']
  },

  narrativeReveal: {
    label: 'NARRATIVE REVEAL',
    short: `Hold back ONE key piece of information until verse 3 or the bridge. The audience thinks the song is about X; a single line reveals it's actually about Y, and verses 1-2 now read differently in retrospect. Taylor Swift "Dear John" — the age gap reveal. Kendrick "Sing About Me, I'm Dying of Thirst" — the narrator identity shifts. Country murder ballads — the victim identity. Bo Burnham "That Funny Feeling" — the "funny feeling" IS the dread. RULES: (1) The reveal line must be screenshot-worthy on its own. (2) Verses 1-2 must READ differently after you know the reveal. (3) Don't telegraph early — the reveal works because it's surprising in the moment, inevitable in retrospect. (4) Usually lives on the bridge or bar 1 of verse 3.`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','tvmusical','jazz','indie','pop']
  },

  dialogueAsLyric: {
    label: 'DIALOGUE AS LYRIC',
    short: `Use quoted speech as lyric instead of paraphrased attribution. "She said 'I can't do this anymore' and closed the door" beats "She told me she was leaving." Country masters this (Hank Williams "Your Cheatin' Heart", Miranda Lambert "The House That Built Me", Tyler Childers). Hip-hop's best storytelling tracks quote characters directly (Slick Rick "Children's Story", Nas "I Gave You Power"). RULES: (1) Quote full phrases, not paraphrased summary. (2) Use speech patterns — contractions, dialect, regionalism — that reveal the speaker's character. (3) Dialogue lines can break the song's dominant meter; treat that as a feature, not a bug. (4) Tag the speaker when needed: "she said", "Daddy told me", "the preacher asked". Three or more speakers in one song turns lyric into scene.`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','tvmusical','rnb','gospel']
  },

  timeCompression: {
    label: 'TIME COMPRESSION',
    short: `Compress months or years into 2-4 lines, usually on the bridge or between verses. "Then the leaves came down / Then the snow covered everything she owned / Then I didn't see her for a year" = a full year in three lines via seasonal imagery. Country: "One long summer, one hard winter, one morning she was gone." Folk: "Ten years later I was standing at the same door." RULES: (1) Use seasonal markers, life events (funerals, moves, graduations, births), or calendar events to jump. (2) Compression lines should be SHORTER than scene-setting lines — the rhythm of time passing. (3) Usually a bridge move to set up the final verse. (4) Don't skip all the middle — choose 2-3 specific markers that imply the rest.`,
    genres: ['country','folk','hiphop','blues','rock','altrock','ss','americana','tvmusical','indie','gospel','pop']
  },

  // ── COMEDY / PARODY CRAFT (Ian Edwards "running the game" framework) ───────
  // These 4 techniques activate on EITHER:
  //   • genre match (comedy / parody / tvmusical), OR
  //   • mood match (any word in COMEDY_MODES — word-boundary, case-insensitive)
  // Comedic craft isn't a genre, it's a mode. A rap song about an absurd
  // flex, a country novelty track, a pop tongue-in-cheek banger — all
  // benefit from this framework whenever the MOOD signals funny. Mood is
  // a short emotional label; topic is narrative content and is NOT used
  // for mode gating (would cause false-positives on serious songs whose
  // topic happens to use words like "funny story").
  runTheGame: {
    label: 'RUN THE GAME (5-STEP HEIGHTENING)',
    short: `The framework behind every great comedic song (Lonely Island "I'm On A Boat", Weird Al originals, Bo Burnham, Flight of the Conchords, hip-hop's best punchline tracks, country novelty hits). 5 steps, executed across the song: (1) NOTICE: pick one unusual anchor — a word, behavior, or belief — and react to it honestly in the hook. (2) POV: give your comedic opinion on why it's unusual. This is your point of view for the entire song — commit to it. (3) HEIGHTEN: "if this is true, what else is true?" Each verse imagines a funnier scenario where the anchor is even more real. (4) GATHER: introduce new characters, settings, or info in verse 2 — new setups your anchor can land on. (5) CONNECT: every new setup punchlines back to the original anchor word or behavior. Final hook collapses everything into the same joke. Rule: you are not making 4 different jokes — you are making ONE joke 4 different ways.`,
    genres: ['comedy','parody','tvmusical'],
    modes: COMEDY_MODES
  },

  heightenTheAnchor: {
    label: 'HEIGHTEN THE ANCHOR',
    short: `Pick ONE anchor word or behavior in the song (e.g. "peninsula", "boat", "kitchen"). Every verse stacks a more absurd scenario where the anchor is MORE true, more committed, more literal than before. Verse 1 is "I own a peninsula." Verse 2 is "I send girls pictures of my peninsula." Verse 3 is "the woman I'm marrying is a peninsula bride." Rule: scenarios must get WEIRDER and MORE SPECIFIC each time, not just repeat the premise. If verse 3 feels like verse 1, you haven't heightened.`,
    genres: ['comedy','parody','tvmusical'],
    modes: COMEDY_MODES
  },

  remixTheAnchor: {
    label: 'REMIX THE ANCHOR (TWO BECOMING ONE)',
    short: `Take your anchor word and fuse it with OTHER nouns in the song to create nonsense-phrases that commit 100% to the joke. Ian Edwards: instead of "I'll send pictures of my penis," it becomes "I'll send pictures of my PENINSULA." The remix should land in a place the listener didn't expect but can perfectly understand in retrospect. Works in hook lines (maximum impact) or as a recurring punchline through verses. The word you pick for the anchor must be phonetically rich enough to absorb other nouns plausibly.`,
    genres: ['comedy','parody','tvmusical'],
    modes: COMEDY_MODES
  },

  crowdWorkFeel: {
    label: 'CROWD-WORK FEEL (REACTIVE COMEDY)',
    short: `Write the song as if it's being discovered in real time — reactions, asides, observations to unseen "audience" responses built into the lyric. "So you live in San Fran? I kinda know what that means but I really don't" IS the first line. The comedic voice notices things and updates its theory mid-song. Use: (1) direct address to listener/character ("Don't have kids? That one's my niece."), (2) self-correction mid-verse ("Wait — it's a peninsula, not an island"), (3) interjections as bars ("Oh REALLY?"). Makes the song feel improvised, human, and alive — even though it's structured.`,
    genres: ['comedy','parody','tvmusical'],
    modes: COMEDY_MODES
  },
  ...LYRIC_CRAFT_MORE,
};

try { Object.assign(LYRIC_CRAFT_UNIVERSAL, require('./_craft_moves.js')); } catch (e) { console.warn('[brain] craft moves not loaded:', e && e.message); }

module.exports = { LYRIC_CRAFT_UNIVERSAL };
