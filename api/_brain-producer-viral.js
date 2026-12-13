// SONIQ Brain — Off-the-top, producer templates and viral producer mode. (A part of _brain.js, which exports everything.)

// ═════════════════════════════════════════════════════════════════════════════
// OFF_THE_TOP_DIRECTIVE — improvisation-energy overlay for freestyleMode.
//
// freestyleMode strips structure (no hook/chorus/bridge). This directive adds
// the IMPROVISATION CHARACTER on top — the Harry Mack / Black Thought / Big L /
// Eminem (Wake Up Show) / Sway In The Morning / L.A. Leakers freestyle lineage.
//
// Used by buildRapLabPrompt + buildSongPrompt when freestyleMode AND
// offTheTopMode are both true.
// ═════════════════════════════════════════════════════════════════════════════
const OFF_THE_TOP_DIRECTIVE = `

🎤 OFF-THE-TOP IMPROVISATION ENERGY (overlay on top of FREESTYLE MODE structural strip):

This is freestyle as REAL-TIME IMPROVISATION — not freestyle as poetry. The Harry Mack / Black Thought (Funk Flex 10-min freestyle) / Big L (Stretch & Bobbito) / Eminem (Wake Up Show, 8 Mile) / Sway In The Morning / L.A. Leakers / Cole Bennett Lyrical Lemonade lineage. The lyric should READ like the rapper is making it up bar-by-bar in real time, not pre-writing a polished verse.

CRAFT MOVES (use 4-8 across the verse — don't overdo any one):

1. META-AWARENESS — reference the act of freestyling 2-4 times across the verse:
   "off the top", "right off the dome", "no pen no pad", "as I'm spittin'", "as you can hear", "I'm just gettin' started", "let me get on this beat", "watch this", "I ain't even thinkin'"

2. BEAT ACKNOWLEDGMENT — reference the beat itself 1-2 times:
   "this beat right here", "this knockin'", "what is this", "ayo turn it up", "that's the gas", "this beat is crazy"

3. WORD-ASSOCIATION CHAINS — let one bar's last word trigger the NEXT bar's topic. Free-association is welcomed; topic drift IS the technique. Example: bar mentions "Brooklyn" → next bar references "bridges" → next references "burning" → next references "fire". This proves the verse is real-time, not pre-planned.

4. RESTART-MOVES (use 1-2 max — sparingly): "scratch that", "let me say that again", "wait, hold up", "let me run that back". These signal authenticity but lose density if overused.

5. ENVIRONMENT CUES (when applicable): "right here, right now", "this room", "see this?", "y'all see what I'm doin'?". References to a real or imagined live moment.

6. CATCH-UP / FILLER BARS: It's OK — and AUTHENTIC — to have 1-2 placeholder-rhyme bars per verse where the rapper is "thinking" between punchlines. These CAN'T all be polished. The contrast makes the punchline-bars hit harder.

7. NUMBERED CALLBACKS (Harry Mack signature): If a name, word, or specific detail appears in bar 3, reference it again in bar 11 ("like I said earlier", "back to what I was sayin'", "remember when I said"). The callback proves the freestyle is real-time and tracking itself.

8. ENCOURAGEMENT LOOPS — self-talk between bars: "let's keep goin'", "I got more", "watch this", "yeah I see you", "yes sir". These signal the rapper is feeling themselves in the moment, not reciting from memory.

RHYME RELAXATION:
- Slant rhymes WELCOMED. The freestyle doesn't need perfect rhyme on every line.
- Multisyllabics OPTIONAL — when they happen, they should feel earned in the moment, not pre-planned. Single-syllable end-rhymes are fine and authentic.
- One occasional "near miss" (a rhyme that almost works but not quite) is fine — proves the freestyle is real.

WHAT TO AVOID:
- Polished poetry-density throughout (that's written-freestyle, not off-the-top).
- Perfect AABA / AABB metric consistency line-by-line (that signals pre-writing).
- Pre-planned "punchline at the end of every bar" (off-the-top has variable density).
- Over-precious imagery (off-the-top is conversational, not literary).

The whole verse should feel like the rapper turned the camera on and started rapping with no notes — virtuosic at moments, casual at others, but ALWAYS feeling like it's happening NOW.`;

// ═════════════════════════════════════════════════════════════════════════════
// PRODUCER_TEMPLATES — beat-signature DNA per producer. Selectable alongside
// any rap substyle to give the song a producer-specific beat character.
//
// Each entry provides BPM, drum pattern, instrumentation signature, energy,
// reference tracks, Suno production tag string, producer-tag opening, and
// "best for" guidance (which substyles / contexts pair best).
// ═════════════════════════════════════════════════════════════════════════════
const PRODUCER_TEMPLATES = {
  'Swizz Beatz': {
    label: 'Swizz Beatz',
    era: '1998-present',
    bpm: '85-95',
    drumPattern: 'Pounding kick on 1 and 3, snare DOUBLED with hand claps on 2 and 4, sticked drums (NO triplet hi-hats — this is pre-trap).',
    instrumentation: 'Childlike Casio-style synth lead (the Swizz signature — playground melody on top of pounding drums), 808 sub-bass for impact, occasional horn stabs, sometimes soul samples, hand-claps featured prominently.',
    energy: 'Explosive but spacious — lots of room for the rapper. Each hit is impactful. Energy is "showtime" / "stadium-anthem" / Bronx-block-party.',
    referenceTracks: 'DMX "Ruff Ryders Anthem", Eve "What Y\'all Want", Ja Rule "Holla Holla", Beyoncé "Ring The Alarm", Cassidy "I\'m a Hustla", Jay-Z "On to the Next One", Busta Rhymes "Pass The Courvoisier"',
    suno: 'pounding kick on 1 and 3, hand claps + snare on 2 and 4, childlike Casio-style synth lead, 808 sub-bass, horn stabs, 90 BPM, Bronx block-party stadium-anthem energy, no triplet hi-hats',
    openerArchetype: 'stadium-shout opener — short hype phrase ("SHOWTIME!" / "Let\'s go!" energy) over the first kick. NO real producer name. Generic crowd-rallying call-out.',
    bestFor: 'anthem rap, posse cuts, hype tracks, showtime moments, off-the-top freestyles (the pound + space pairs PERFECTLY with improv — leaves room for the rapper to breathe and react)'
  },
  'Hit-Boy': {
    label: 'Hit-Boy',
    era: '2009-present',
    bpm: '70-95',
    drumPattern: 'Clean knocking kicks (modern 808 tuning), snappy layered snare programming, hi-hat rolls (modern trap influence but cleaner than Atlanta trap), sometimes orchestral percussion under.',
    instrumentation: 'Melodic synth leads (anthem-quality, sometimes orchestral string overlays), bass-as-melody (the bass plays a melodic line, not just sub-rumble), occasional gospel/soul samples (Nas King\'s Disease era), modern polished mix.',
    energy: 'Anthem-energy / victorious / confident. Production feels "trophy-room" — clean, mature, modern-classic. Works equally well for triumphant rap and reflective rap.',
    referenceTracks: 'Nas "Ultra Black" (King\'s Disease), Big Sean "Bounce Back", Jay-Z + Kanye "Niggas in Paris" (co-prod), Travis Scott "Goosebumps" (co-prod), Beyoncé "Drunk In Love" (co-prod), Big Sean "Detroit 2" album, Nipsey Hussle "Last Time That I Checc\'d", Nas + Hit-Boy "King\'s Disease II"',
    suno: 'clean knocking 808 kick, snappy layered snare, hi-hat rolls, melodic synth lead, bass-as-melody hook, 85 BPM, modern polished anthem-energy, victory-lap rap',
    openerArchetype: 'sotto-voce signature opener — quiet single-word imprint over the first kick (NO producer name); set the tone with restraint, then let the beat earn the volume.',
    bestFor: 'lyrical conscious rap, victory-lap tracks, mature reflective rap, modern anthem rap, off-the-top freestyles (the bass-melody-hook gives rappers a melodic line to ride)'
  },
  'Metro Boomin': {
    label: 'Metro Boomin',
    era: '2013-present',
    bpm: '130-150 (half-time feel = 70 BPM perceived)',
    drumPattern: 'Hard-hitting 808 kicks (Atlanta trap signature), rolling triplet hi-hats, sub-rumble bass, snare on 2 and 4, clap layered with snare.',
    instrumentation: 'Ambient pad textures (the Metro signature — atmospheric pads under the trap drums), dark melodic synth leads (often minor key), orchestral strings sometimes, bell-tone melodies, deep sub-bass.',
    energy: 'Dark, atmospheric, cinematic. Trap with depth. Maximum sub-bass — these beats are MEANT to shake. Modern-mafioso atmosphere.',
    referenceTracks: 'Future "Mask Off", Drake "Jumpman", Migos "Bad and Boujee", 21 Savage "Bank Account", Travis Scott "Goosebumps" (co-prod), Future + Drake "Life Is Good", The Weeknd "Heartless", 21 Savage + Metro "Without Warning"',
    suno: 'hard 808 trap kick, rolling triplet hi-hats, ambient pad textures, dark minor-key synth lead, atmospheric strings, 140 BPM half-time feel, Atlanta trap signature, deep sub-bass',
    openerArchetype: 'dark cinematic intro — atmospheric pad swell, then 808 drop. NO real producer name in any tag. Optional brief whispered phrase as mood-setter, generic only.',
    bestFor: 'modern trap, drill-adjacent, atmospheric rap, dark cinematic, anthemic trap, mafioso modern'
  },
  'Pharrell Williams (Neptunes era)': {
    label: 'Pharrell Williams (Neptunes era)',
    era: '2001-2010 (peak Neptunes)',
    bpm: '90-110',
    drumPattern: 'Minimal-but-pounding kick on 1, hand claps + snare on 2 and 4 (very dry — not reverbed), no hi-hat rolls — this is pre-trap.',
    instrumentation: 'Synth-bass-as-melody (the Neptunes signature — bass plays a hooky melodic figure), ARP arpeggio synth lines, falsetto-friendly mix (lots of high-end space for high vocal), minimal layering — every element earns its place.',
    energy: 'Bouncy, futurist, club-meets-art-school. Production feels weightless on top of tight rhythm. Famous for letting the SPACE between elements be a feature.',
    referenceTracks: 'Snoop Dogg "Drop It Like It\'s Hot", Clipse "Grindin\'", Kelis "Milkshake", Justin Timberlake "Like I Love You", Jay-Z "I Just Wanna Love U", Britney Spears "I\'m a Slave 4 U", Nelly + Kelly "Dilemma", Pusha T "Diet Coke"',
    suno: 'minimal pounding kick, dry hand claps + snare on 2-4, synth-bass-as-melody hooky bass figure, ARP arpeggio synth, falsetto-friendly mix, bouncy futurist art-school R&B-rap, 100 BPM, early-2000s minimalist-funk signature, no hi-hat rolls',
    openerArchetype: 'minimal-funk count-in or single ARP-synth hit before the kick lands. NO real producer name. Lean on the SPACE between elements as the entry signature.',
    bestFor: 'art-school rap, futurist hip-hop, club-meets-thoughtful, falsetto-rap pairings, skater-rap, R&B-rap crossover'
  },
  'J Dilla': {
    label: 'J Dilla',
    era: '1995-2006',
    bpm: '85-100',
    drumPattern: 'Off-grid drum programming (the genre signature — Dilla deliberately sequenced drums OFF the metronome grid for a humanized swing), kick + snare with brushed feel, head-nod groove, light triplet hi-hat.',
    instrumentation: 'Soul samples (rare grooves chopped — the SP-1200 / MPC sample-flip aesthetic), warm dusty-vinyl texture, sometimes Rhodes piano or live keys, walking bass occasionally, NO synth leads (sample-driven only).',
    energy: 'Head-nod / cigarette-smoke / late-night-studio. The groove is the entire point — the drums sit BEHIND the beat, the listener leans in.',
    referenceTracks: 'Common "The Light", D\'Angelo "Send It On", The Pharcyde "Drop", Slum Village "Players", Erykah Badu "Didn\'t Cha Know", Q-Tip "Won\'t Trade", J Dilla "Donuts" album (entire), De La Soul "Stakes Is High"',
    suno: 'off-grid drum programming (drums sit deliberately behind the metronome grid), kick + snare brushed feel, head-nod groove, soul sample chopped (rare groove), warm dusty-vinyl texture, 90 BPM, 1990s-2000s sample-flip aesthetic, behind-the-beat',
    openerArchetype: 'sample-led intro — let the chopped soul loop play 2-4 bars solo before the drums enter. NO real producer name. The sample IS the signature.',
    bestFor: 'lyrical conscious rap, jazz-rap, neo-soul-rap crossover, late-night reflective rap, mature lyrical rap, head-nod-driven freestyles'
  },
  'The Alchemist': {
    label: 'The Alchemist',
    era: '2000-present',
    bpm: '85-100',
    drumPattern: 'Boom-bap kick + snare (90s East Coast tradition), warm vinyl drums, NO triplet hi-hat (this is anti-trap), sometimes subtle swing.',
    instrumentation: 'Soul / jazz / world-music sample loops (Alchemist is famous for OBSCURE sample sources — Italian library music, Greek folk, Turkish funk), atmospheric layered ambient samples, sometimes vinyl crackle deliberate, no synth leads.',
    energy: 'Cinematic, mafioso, cigarette-smoke-and-bourbon. Beats feel like film scores chopped into rap beats. Spacious — lots of room for dense rhyming.',
    referenceTracks: 'Mobb Deep "Hurt Niggas", Action Bronson "Easy Rider", Mach-Hommy "Pray for Haiti" (Alchemist co-prod), Boldy James "The Price of Tea in China" (Alchemist prod), Conway the Machine + Roc Marciano work, Freddie Gibbs + Alchemist "Alfredo" (full album)',
    suno: 'boom-bap kick + snare, warm vinyl drums, obscure soul jazz world-music sample loop, atmospheric ambient layer, 90 BPM, 1990s East Coast revival cinematic mafioso aesthetic, no trap hats',
    openerArchetype: 'sample-led cinematic intro — obscure dialogue clip, vinyl crackle, or solo sample loop for 2-4 bars before drums. NO real producer name.',
    bestFor: 'lyrical conscious rap, archival-tier rap, cinematic-storytelling rap, modern-mafioso, Griselda-adjacent'
  },
  // ─── VIRAL-LEANING PRODUCERS (Wave 4e — pair with Viral Mode) ──────────────
  'Tay Keith': {
    label: 'Tay Keith',
    era: '2017-present',
    bpm: '120-140 (perceived half-time = 60-70 BPM)',
    drumPattern: 'Memphis trap drum signature — booming 808 kicks, sliding 808 bass-glides between notes, snappy snare on 2 and 4, rolling triplet hi-hats with occasional double-time bursts, hand-claps layered.',
    instrumentation: 'Dark melodic synth leads (often minor-key bell tones or pluck synths), sub-rumble bass, atmospheric pads sparse, occasional Memphis horror sample (the Three 6 Mafia lineage). Production is BUILT for body-movement on TikTok.',
    energy: 'Booming dance-floor menace. Built for instant-reaction movement. The "Tay Keith fuck these niggas up" producer-tag itself became a meme — the TAG IS the hook entry.',
    referenceTracks: 'BlocBoy JB + Drake "Look Alive", Drake "Nonstop", Megan Thee Stallion "Big Ole Freak", Eminem "Greatest", Pop Smoke "Welcome to the Party"',
    suno: 'booming 808 kick + sliding 808 bass-glides, snappy snare on 2 and 4, rolling triplet hi-hats, dark minor-key synth lead, Memphis trap dance-floor menace, 130 BPM',
    openerArchetype: 'meme-style hype-shout opener — short hard-consonant phrase over the first kick (NO real producer name; use a generic dance-floor call-out or the song\'s own catchphrase).',
    bestFor: 'viral-mode hip-hop, modern trap, dance-floor rap, TikTok-bait songs, posse cuts. Pairs with Viral Mode for instant-hit architecture.'
  },
  'Jack Antonoff': {
    label: 'Jack Antonoff',
    era: '2014-present',
    bpm: '95-120',
    drumPattern: 'Crisp pop drum kit — tight kick on 1 and 3, clap + snare on 2 and 4, programmed hi-hat (no triplet rolls, this is anti-trap), sometimes 80s-coded gated reverb on snare.',
    instrumentation: '80s synthesizer pads (the Antonoff signature — the "Bleachers" / Lana / Lorde production palette), warm Wurlitzer or Rhodes piano, occasional saxophone (Lana / Sabrina), driving electric bass line, bell-tone synth accents. Modern-pop polished mix that still sounds intimate.',
    energy: 'Anthem-pop with intimacy. The Antonoff signature is making MASSIVE pop hooks feel personal — the chorus belts but the verse breathes. Anti-bombastic — the production never overwhelms the vocal.',
    referenceTracks: 'Taylor Swift "Cruel Summer" / "Anti-Hero", Sabrina Carpenter "Espresso" / "Please Please Please", Lana Del Rey "The Greatest", Lorde "Solar Power", Olivia Rodrigo "deja vu", Bleachers entire catalog',
    suno: 'crisp pop drum kit, 80s synthesizer pads, warm Wurlitzer piano, driving electric bass line, bell-tone synth accents, modern polished pop mix with intimacy, anthem chorus + intimate verse architecture, 105 BPM',
    openerArchetype: 'instrumental intro only — no vocal tag. 4-8 bars of the chorus chord progression as a Wurlitzer-and-synth-pad vamp before the first vocal enters.',
    bestFor: 'viral-mode pop, modern pop ballad, indie-pop with anthem hooks, Sabrina-style retro-pop, Taylor-style narrative-pop. Pairs with Viral Mode for the "Espresso" / "Anti-Hero" hook architecture.'
  },
  'Murda Beatz': {
    label: 'Murda Beatz',
    era: '2014-present',
    bpm: '125-145 (half-time feel)',
    drumPattern: 'Modern Atlanta trap signature — punchy 808 kicks, snappy snare on 2 and 4 with hand-clap layer, rolling triplet hi-hats, occasional double-time hi-hat bursts in the lead-up to the chorus.',
    instrumentation: 'Sparse melodic synth leads (often single-note plucks or bell tones), deep sub-bass, sometimes orchestral string stabs, atmospheric pad textures sparse — Murda\'s production has SPACE that lets the rapper carry the song. Built for melodic rap.',
    energy: 'Modern trap with crossover-hit potential. Murda Beatz produces for rappers AND singers — his beats are MELODIC enough for sung hooks, hard enough for dense raps. The "Migos / Drake / Travis pop-trap" sweet spot.',
    referenceTracks: 'Migos "MotorSport", Drake "Nice for What", Travis Scott "Butterfly Effect", Cardi B "Money Bag", 6ix9ine "FEFE", Doja Cat "Tia Tamera", DaBaby "Suge"',
    suno: 'punchy 808 trap kick, snappy snare + clap on 2 and 4, rolling triplet hi-hats, sparse melodic synth lead, deep sub-bass, atmospheric pads, modern Atlanta trap melodic-rap crossover, 135 BPM half-time',
    openerArchetype: 'melodic-trap hook entry — sparse synth-pluck motif for 2 bars, then drop the 808s with a single hype phrase (NO real producer name; generic call-out only).',
    bestFor: 'viral-mode hip-hop, melodic trap, pop-rap crossover, modern trap with sung hooks, posse cuts. Pairs with Viral Mode for "Nice for What" / "MotorSport" hit architecture.'
  }
};

// ═════════════════════════════════════════════════════════════════════════════
// VIRAL_PRODUCER_DIRECTIVE — single toggle that engineers TikTok-ready,
// instant-reaction body-movement songs across the viral-native genres.
//
// Activates when params.viralMode is true. Compounds with any producerTemplate
// (e.g. viralMode + Hit-Boy = "Hit-Boy in viral mode" — same Hit-Boy DNA but
// constrained to viral architecture rules). Compounds with offTheTopMode for
// "Harry Mack viral freestyle" combinations.
//
// VIRAL_GENRE_WHITELIST locks the directive to genres where viral hits
// genuinely happen. Anti-viral genres (free jazz, doom metal, dark folk,
// black metal, ambient, modal jazz) deliberately reject this directive.
// ═════════════════════════════════════════════════════════════════════════════
const VIRAL_GENRE_WHITELIST = new Set(['hiphop','pop','country','rnb','latin','reggaeton','afrobeats','punk','edm','kpop','altrock']);

const VIRAL_PRODUCER_DIRECTIVE = `

🔥 VIRAL PRODUCER MODE — instant-reaction body-movement engineering:

This song is engineered for VIRAL SHARING. The goal is body-movement, instant-reaction, repeat-listen, and a 7-15 second clip that holds up out of context (TikTok / Reels / Shorts ready). NOT album-cut craft. The metric is HOOK-STICKINESS and DANCE-FLOOR LOCK — not lyrical density or thematic depth.

VIRAL CRAFT MOVES (apply ALL — these are non-negotiable viral mechanics):

1. 7-SECOND HOOK RULE: The chorus / hook / signature phrase MUST land within the first 7-15 seconds. No long verse intros. Go to the hook fast. Reference: "Old Town Road" hook at 0:05, "Stay" hook at 0:08, "Espresso" hook at 0:14, "Flowers" hook at 0:09.

2. EARWORM REPETITION RULE: The signature hook phrase repeats 6-8+ times across the song. Repetition is GOOD here — anti-radio-songwriter-instinct. The same phrase, looped, IS the technique. Reference: "Roxanne" / "Old Town Road" / "Savage" / "Money Trees" / "WAP".

3. MODULAR-HOOK STRUCTURE: One 8-15 second section of the song MUST stand alone — taken out of context, it should still WORK as a self-contained moment. This is the TikTok clip. Build the song so this section is OBVIOUS and ISOLATABLE — typically the post-pre-chorus into chorus, or the bridge into the dance-break.

4. DISTINCTIVE SONIC SIGNATURE: ONE production element must be UNMISTAKABLE — when the listener hears just that element in isolation, they know what song it's from. Examples: "Old Town Road" banjo, "Industry Baby" trumpets, "Say So" disco-bass figure, "WAP" sample, "About Damn Time" disco-strut bass, "Flowers" descending guitar, "Espresso" disco-pop riff, "Texas Hold 'Em" banjo.

5. DANCE-FLOOR BPM LOCK: BPM MUST be in the 95-130 range. This is the body-movement sweet spot. Slower (under 90 BPM) = sad-girl / faster (over 140 BPM) = workout — neither goes maximally viral. Stay in this band. Specifically:
   • 95-105 BPM = laid-back rap-pop pocket (Drake, Doja, Sabrina)
   • 105-115 BPM = mid-tempo dance pocket (most TikTok hits sit here)
   • 115-130 BPM = euphoric dance pocket (festival pop, modern disco-revival)

6. VOCAL QUIRK / IMITATION HOOK: Include ONE distinctive vocal moment people will imitate. The phrase, the syllable, the breath, the shout — something memorable that listeners can recreate. Examples: Megan's "ahh!" on "Savage", Cardi's "okurr", Doja's purrs, Drake's emotive whispers, Bieber's sustained "ohhh", Sabrina's "espresso" pronunciation, Kid Laroi's strained falsetto.

7. AD-LIB DENSITY: Viral songs have THICK ad-lib presence. 8-15 ad-libs across the song minimum — ad-libs ARE the personality on a hooky track. Use the genre's signature ad-libs aggressively: "(yeah)", "(uh)", "(ooh)", "(skrt)", "(woo!)", "(whoa-oh)", "(let's go!)", "(hey!)".

8. ANTI-DENSITY RULE: Lyrical density is the ENEMY of viral. Keep verses simple, conversational, repeatable. Use 4-6 syllable phrases. NO 12-syllable multisyllabic raps unless the entire verse is built around showing off ONE such bar (Busta Rhymes "Look At Me Now" verse style — one virtuosic moment, not constant density). Otherwise, simple > clever.

9. DANCE-LOCK DRUMS: Drums must be CLEARLY pulsed — kick on 1 and 3 OR 4-on-the-floor, snare/clap on 2 and 4, NO syncopated drumming that confuses the body. The listener's body should know EXACTLY where to move. The drum pattern is the dance instruction.

10. BIG BACKING-VOCAL MOMENT: At least one section needs a backing-vocal layer the listener can sing along to. Group "(woah-oh-oh)" or "(la-la-la)" or sustained "(ohhh)" — give the audience a SINGABLE moment that doesn't require lyric memorization.

VIRAL ARTIST REFERENCE POINTS (study the modern viral architecture):
• Hip-hop:    Lil Nas X, Megan Thee Stallion, Doja Cat, Drake (commercial era), Travis Scott (commercial era), Ice Spice, Tommy Richman, Sexyy Red, GloRilla, Latto, BlocBoy JB
• Pop:        Sabrina Carpenter, Tate McRae, Olivia Rodrigo, Harry Styles, Miley Cyrus (Flowers era), Charli XCX (BRAT), Chappell Roan, Dua Lipa
• Country:    Beyoncé (Cowboy Carter), Shaboozey, Morgan Wallen, Zach Bryan, Megan Moroney, Jelly Roll, Lainey Wilson, Bailey Zimmerman
• R&B:        Tommy Richman, Bryson Tiller, SZA, Brent Faiyaz, Snoh Aalegra, Kehlani, Summer Walker
• Latin:      Bad Bunny, Karol G, Peso Pluma, Rauw Alejandro, Anitta, Becky G, Ozuna, J Balvin
• Afrobeats:  Burna Boy, Tems, Asake, Ayra Starr, Rema, CKay, Wizkid, Davido
• EDM:        Fred again.., Kx5, ODESZA, John Summit, Dom Dolla, Disclosure (modern)
• K-Pop:      BTS, BLACKPINK, NewJeans, LE SSERAFIM, IVE, Stray Kids, TWICE
• Pop-Punk:   Olivia Rodrigo (rock-leaning), Machine Gun Kelly (Tickets to My Downfall), Yungblud, WILLOW

VIRAL BEAT-DNA REFERENCES (study the production architecture behind these viral hits — describe the SOUND, never name a producer):
• Memphis-trap meme architecture — booming 808 + sliding bass-glides + rolling triplet hats; signature production tag became the hook entry ("Nonstop", "Look Alive", "Big Ole Freak")
• Melodic-trap crossover — punchy 808s + sparse synth plucks + atmospheric pads; built for sung hooks over hard drums ("MotorSport", "Nice for What", "Butterfly Effect")
• Plugg / pluggnb signature — bell-tone melody loops, tuned 808s, sparse hi-hats, dreamy reverb wash ("XO TOUR Llif3", Carti-era plugg)
• Atlanta-trap dark cinematic — deep sub-bass, ambient pad swells, minor-key synth leads, trap drum kit ("Mask Off", "Way 2 Sexy")
• Beat-switch maximalism — multi-section production with hard mid-song key/tempo flips ("SICKO MODE" architecture)
• Sample-flip viral hook — chopped vocal sample as the song's spine, drums built around it ("WAP", "Industry Baby")
• Modern Antonoff-coded indie-pop — 80s synth pads, Wurlitzer piano, driving electric bass, intimate-verse-into-anthem-chorus ("Anti-Hero", "Espresso", "deja vu")
• Universal-hook pop architecture — Max Martin-school chord-and-melody math: I-V-vi-IV with built-in singalong intervals (mainstream radio backbone)
• Pop-punk revival production — distorted guitars, programmed pop drums, layered "woah-oh" group vocals ("good 4 u" era)
• Genre-bender breakout — single-beat-as-genre-collision (banjo + trap drums on "Old Town Road" template)
• Latin viral architecture — dembow-coded percussion, melodic Spanish hooks, mid-tempo crossover sweet spot ("MIA", Karol G crossover catalog)
• Trap-soul melodic — sung-rap crossover with R&B chord motion under trap drums ("Behind Barz", "WAIT FOR U")
• Visual-virality ecosystem — production engineered for short-clip visual content (TikTok / Reels / Shorts ready)

ANTI-PATTERNS — what kills virality (avoid all of these):
✗ Long verse intros (over 20 seconds before hook lands)
✗ Dense conscious-rap multisyllabics (save for album cuts, not viral)
✗ BPM under 90 or over 140 (outside body-movement sweet spot)
✗ Complex chord progressions (viral songs use 3-4 chords MAX — usually I-V-vi-IV or i-VI-III-VII)
✗ Lyrical references that need decoding (TikTok audiences don't decode — they imitate)
✗ Long bridges that delay the final hook (kill the energy on a 4-minute viral attempt)
✗ Production complexity (too many elements competing — viral is SIMPLE-but-MEMORABLE, not SIMPLE-and-FORGETTABLE)
✗ Sad-bastard tempo + emotional density (sad-viral exists but it's narrow — "Stay" works, "Heather" works, but the architecture is still hook-first)

The whole song must feel like it was BUILT for the 15-second clip — not as an album cut that happens to have a hook. The hook IS the song; the verses serve the hook. Repetition is the strategy.`;

module.exports = { OFF_THE_TOP_DIRECTIVE, PRODUCER_TEMPLATES, VIRAL_GENRE_WHITELIST, VIRAL_PRODUCER_DIRECTIVE };
