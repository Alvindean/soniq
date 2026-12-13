// SONIQ Brain — LYRIC_CRAFT_UNIVERSAL, second half of the techniques (spread into the toolkit in _brain-lyric-craft.js). (A part of _brain.js, which exports everything.)
const LYRIC_CRAFT_MORE = {
  // ── HIP-HOP / RAP CRAFT ────────────────────────────────────────────────────
  // Phonetic-decomposition craft (Eminem / MF DOOM / Big Pun level technique —
  // treating words as a sequence of rhymeable phonemes instead of indivisible
  // rhyme units). This is the layer above surface multi-rhyme schemes.
  syllableDecomposition: {
    label: 'SYLLABLE DECOMPOSITION (WORD-AS-RHYME-ATOMS)',
    short: `Break a keyword into its phonetic atoms — each atom becomes a SEPARATE rhyme anchor for a subsequent bar. "California" → "CAL" (matches: gal, pal, shall) + "FORN" (matches: warn, torn, storm) + "NIA" (matches: hear-ya, steer-ya). Now you have THREE rhyme threads running through the next 6-12 bars instead of one end-rhyme. Plant each atom at varied positions (not always bar-end) through bars 2-12. Eminem, MF DOOM, Big Pun build entire verses this way. RULES: (1) Atoms must be real phonetic units — consult the word's actual syllable boundaries (vowel + following consonant), not arbitrary letter splits. (2) Each atom's rhymes must be real words doing syntactic work — never filler. (3) All 3 atom-threads can run simultaneously through one verse; each listener discovers a different one on repeat plays.`,
    genres: ['hiphop']
  },

  internalRhymeChain: {
    label: 'INTERNAL RHYME CHAIN (RHYMES INSIDE BARS, NOT JUST AT ENDS)',
    short: `Rhymes live INSIDE the bar, not only at the end. Every 2-4 syllables within a bar contains a hit on the scheme — listener gets a dopamine reward 3-6 times per bar instead of once at the line-break. Eminem "Till I Collapse" runs the "at" sound every 2 syllables through whole verses. Big Pun "Twinz" runs internal chains so dense the rhyme count doubles the syllable count. RULES: (1) Pick ONE phonetic target (a vowel + following consonant). (2) Plant the target at syllables 2, 4, 6, 8 of each bar — not just at bar-end. (3) Each planted hit must be a real word doing syntactic work — never filler to complete the scheme. (4) The end-rhyme can also hit the target, but it's one of five hits, not the only one. The density IS the craft.`,
    genres: ['hiphop']
  },

  prefixSuffixRhyme: {
    label: 'PREFIX / SUFFIX RHYME (PARTIAL-WORD ANCHORS)',
    short: `Rhyme on word BEGINNINGS (prefix) or ENDINGS (suffix) instead of whole-word rhymes. Prefix: "UNDERwater / UNDERfire / UNDERpressure" — the "UNDER-" IS the scheme anchor; the word-tails vary. Suffix: "agGRESSION / deDRESSION / proGRESSION" — the "-ESSION" is the anchor. The ear hears recurrence before the syntactic word completes, giving a locked-in percussive feel. Best placement: 3-5 consecutive bars using the same prefix or suffix. RULE: the scheme anchor must carry the stressed syllable — unstressed prefix/suffix rhymes don't land.`,
    genres: ['hiphop','pop']
  },

  vowelChain: {
    label: 'VOWEL CHAIN (LONG-FORM ASSONANCE THREAD)',
    short: `Pick ONE specific vowel phoneme (not a general vowel category — the exact sound: long A as in "cake", short I as in "bit", schwa "uh", long E as in "beat") and run it through 8-16 bars as a through-line. The vowel must appear at every 2-4 syllables, planted in words chosen for that exact sound. Eminem "Sing for the Moment" threads the "ay" sound (say, way, day, make, break, fate, hate) through verse 1. MF DOOM "One Beer" threads "ee" through the whole verse. RULES: (1) Pick one exact vowel — don't drift to neighboring sounds. (2) Minimum density: one hit per bar, usually 2-4. (3) Can stack with end-rhyme scheme. (4) Vowel choice matches emotional register — bright vowels (ee, ay) for triumph, dark vowels (oh, oo, uh) for menace or loss. This is different from generic assonance: assonance is occasional vowel repetition; vowel chain is a structural through-line.`,
    genres: ['hiphop']
  },

  phoneticTargeting: {
    label: 'PHONETIC TARGETING (RHYME AS PHONEME, NOT WORD)',
    short: `Meta-technique underneath all the above. When building a rhyme scheme, DO NOT think "I need a word that rhymes with X." Think "I need the phoneme /ɛkʃən/" (or whatever the exact vowel+consonant target is). Then search for that phoneme at ANY syllable position of ANY word — first syllable, middle, end. "Reflection" + "section" + "necklace" all hit /ɛk/ — at bar-end, mid-word, first-syllable respectively. Searching at the phoneme level expands vocabulary 10× over word-level. RULES: (1) Isolate the exact phoneme sequence the scheme runs on (consonant + vowel + consonant, usually 3 phonemes). (2) Never sacrifice meaning for phoneme match — if no meaning-respecting match exists, pick a different target. (3) Between a perfect word-level end-rhyme vs a phoneme hit planted mid-word elsewhere, pick the phoneme hit — it sounds more sophisticated and less "Hallmark card." (4) This is the technique behind the sensation of "wait, how did that rhyme?" that elite rappers create.`,
    genres: ['hiphop']
  },

  // ── DOUBLE MEANING CRAFT — surface + depth at bar / line / theme levels ────
  thematicDoubleMeaning: {
    label: 'THEMATIC DOUBLE MEANING (SURFACE + DEPTH / WHOLE-SONG HIDDEN READING)',
    short: `Write a song that has a SURFACE meaning AND a DEEPER hidden meaning — both complete, both believable on their own. Most listeners hear the surface; attentive listeners discover the second reading on repeat plays. This is song-level double entendre (the whole song), distinct from bar-level or line-level double entendre. Legendary examples where listeners thought the song meant one thing but it really meant another:

  • "Every Breath You Take" (The Police) — SURFACE: love song played at weddings. REAL: a stalker's confession. Sting has publicly regretted how often it's played at weddings.
  • "Hotel California" (Eagles) — SURFACE: strange hotel experience. REAL: music industry trap / addiction / spiritual crisis.
  • "Pumped Up Kicks" (Foster the People) — SURFACE: upbeat indie pop. REAL: school shooting from the shooter's POV.
  • "Semi-Charmed Life" (Third Eye Blind) — SURFACE: summer radio hit. REAL: methamphetamine addiction cycle — the "doo doo doos" replacing edited-out drug references.
  • "Slide" (Goo Goo Dolls) — SURFACE: sweet romance. REAL: Catholic teenager considering abortion.
  • "Born in the USA" (Springsteen) — SURFACE: patriotic anthem (often misused politically). REAL: Vietnam veteran abandonment by the country.
  • "The One I Love" (R.E.M.) — SURFACE: wedding-ready love song. REAL: "a simple prop to occupy my time" — using someone.
  • "99 Luftballons" (Nena) — SURFACE: colorful pop novelty. REAL: 99 balloons trigger accidental nuclear war.
  • "Closing Time" (Semisonic) — SURFACE: last call at a bar. REAL: childbirth metaphor — "you don't have to go home but you can't stay here" = being born out of the womb.
  • "Waterfalls" (TLC) — SURFACE: upbeat pop. REAL: cautionary tale about AIDS and drug dealing.
  • "Kids" (MGMT) — SURFACE: bright synth-pop. REAL: melancholy on loss of childhood innocence.
  • "99 Problems" (Jay-Z, verse 2) — SURFACE: bragging rap. REAL: a forensic account of racial profiling at a traffic stop.
  • "Pompeii" (Bastille) — SURFACE: anthemic shout-along. REAL: volcanic-destruction metaphor for personal paralysis.
  • "Tears of a Clown" (Smokey Robinson) — SURFACE: circus imagery. REAL: depression masked by public performance.
  • "Hey Ya!" (OutKast) — SURFACE: dance hit. REAL: the narrator begs for honesty in a failing relationship — "separate for a while."

RULES:
(1) The SURFACE reading must be COMPLETE — a casual listener could enjoy the song end-to-end without discovering the deeper meaning. No lines that only make sense through the hidden reading.
(2) The DEEP reading must be ACCESSIBLE — there must be at least 2-3 specific lyrical details that unlock it on attentive listen. These are the breadcrumbs.
(3) Don't telegraph. Never explicitly announce "this is actually about X." Let the listener catch it.
(4) Let the title be the camouflage. "Every Breath You Take" sounds romantic. "Born in the USA" sounds patriotic. The title sells the surface.
(5) The deeper reading should enhance, not betray — when the listener discovers it, they feel smart, not tricked.`,
    genres: 'all'
  },

  falseFriendHook: {
    label: 'FALSE-FRIEND HOOK (CATCHY-BUT-DARK)',
    short: `The hook sounds positive, anthemic, or celebratory — but in context reveals something dark, ironic, or tragic. Listener sings along happily for 2-3 plays, then "wait — what does this actually say?" This is a specific flavor of thematic double meaning focused on the hook itself. Examples:
  • "Pumped Up Kicks" — catchy hook, school-shooter lyric.
  • "Semi-Charmed Life" — bouncy "doo doo doos" over meth addiction.
  • "Hey Ya!" — dance hit, literally "separate for a while."
  • "Last Friday Night" (Katy Perry) — party anthem listing a full alcoholic blackout.
  • "Chop Suey!" (System of a Down) — mosh-pit hook quotes Jesus on the cross ("Father, into your hands I commend my spirit").
  • "Foster the People" and "Imagine Dragons" routinely deploy this.
RULES: (1) Hook passes a casual listen as positive/neutral. (2) At least one word or phrase in the hook contains the dark reading in plain sight. (3) Verses tilt the listener toward the dark reading on closer listen. (4) Never explicitly explain the trick — the unguarded hook is the point.`,
    genres: ['pop','rock','altrock','indie','hiphop','rnb','country','neosoul']
  },

  sarcasm: {
    label: 'SARCASM (INVERSE MEANING WITH BITE)',
    short: `Say the OPPOSITE of what you mean, and the listener knows it. Distinct from tongue-in-cheek (gentle wink) and from double entendre (both meanings true). Sarcasm is UNILATERAL inverse — "Oh, that's GREAT" when it obviously isn't. The gap between what's said and what's meant IS the content.

Examples:
  • Alanis Morissette "You Oughta Know" — "I hope you feel it" (meaning: I hope it destroys you)
  • Pink "So What" — "I'm still a rock star, I got my rock moves" (sung with mocking bravado to cover heartbreak)
  • Lily Allen "F*** You" — saccharine melody over vicious content; sweet delivery IS the knife
  • Randy Newman "Short People" — performs bigotry straight-faced to expose its stupidity
  • Country: Brad Paisley "Alcohol" — the song's narrator IS alcohol personified, arguing for its own virtue
  • Eminem "My Name Is" — mocks tabloid attention BY taking it further than tabloids ever would
  • Fiona Apple "Limp" — "You fondle my trigger" (romantic diction deployed as accusation)

RULES:
(1) The listener MUST catch the inversion — if the listener thinks the narrator is sincere, the sarcasm failed. Plant an unmissable tell (a lyric detail, a tonal shift, a too-perfect cliché).
(2) Delivery tone does half the work — sarcasm SUNG sincerely over content that's obviously wrong is the purest form.
(3) Sarcasm should land BOTH as a joke AND as a wound — funny first, then "oh, this is actually bitter."
(4) NOT the same as tongue-in-cheek: sarcasm has a target. Tongue-in-cheek has a shared smirk.
(5) Best placed on the chorus (the inversion becomes the earworm) or on a single pivot line mid-verse.`,
    genres: ['pop','rock','altrock','indie','hiphop','country','rnb','comedy','parody','neosoul']
  },

  perspectiveRotation: {
    label: 'PERSPECTIVE ROTATION (SAME SUBJECT, DIFFERENT LOOKS)',
    short: `Take ONE subject (event, relationship, place, feeling) and rotate through multiple angles or POVs across the song. Each verse is a different look at the same thing. The song accumulates into a prismatic portrait instead of a linear narrative.

Patterns:
  • MULTIPLE CHARACTERS, SAME EVENT: "Eleanor Rigby" (3 lonely people), "The Chain" Fleetwood Mac (verses from different band members on the shared breakup), "Jackie and Wilson" Hozier
  • SAME PERSON, DIFFERENT TIMES: Taylor Swift "The Story of Us" (early / middle / present of one relationship), Jason Isbell "Elephant" (same event across time)
  • SAME SCENE, DIFFERENT EYES: Joni Mitchell "Both Sides Now" (clouds from above vs below, love from inside vs outside, life young vs old), Kendrick "Sing About Me" (3 voices speaking about the same street)
  • SAME TRUTH, DIFFERENT GENRES: Dolly Parton "I Will Always Love You" (country original → R&B cover by Whitney) — same lyric, two whole meanings
  • NARRATOR VS. SUBJECT: Jay-Z "4:44" (narrator addresses wife / son / himself / industry — all about one act)

RULES:
(1) Commit to ONE subject. If each verse is about a different thing, you lost the technique.
(2) Each verse's LOOK must be genuinely different — not just different words describing the same thing, but a different ANGLE (different eyes, different time, different role, different scale).
(3) Chorus binds the rotation — the chorus is the invariant truth all the different looks circle.
(4) Final verse or bridge often reconciles — shows how the different looks add up.
(5) Pairs naturally with narrativeReveal (a reveal that recontextualizes all prior perspectives).`,
    genres: ['pop','rock','altrock','indie','country','folk','ss','americana','hiphop','rnb','neosoul','jazz','gospel','tvmusical']
  },

  unreliableNarrator: {
    label: 'UNRELIABLE NARRATOR (NARRATOR\'S STORY ≠ THE TRUTH)',
    short: `The narrator tells one version of events — specific details in the lyric reveal they're lying, self-deceiving, or missing the obvious truth. Listener assembles the REAL story from the gap between what the narrator says and what the song shows.

Examples:
  • "You're So Vain" (Carly Simon) — narrator insists the ex is vain; the whole song is about the ex, proving she's still thinking about him (point-blank target of the accusation lands on the narrator too).
  • "Every Breath You Take" (Police) — narrator presents himself as a devoted lover; every verb reveals he's a stalker.
  • "Delilah" (Tom Jones) — narrator confesses violence he calls love; the listener sees a murderer convincing himself.
  • "Stan" verse 4 (Eminem) — Stan writes from a position of calm composure while the details show he's driving drunk with his pregnant girlfriend in the trunk.
  • "Suzanne" (Leonard Cohen) — narrator frames Suzanne as a mystic savior; the specifics reveal it's his projection onto a tea-serving woman.
  • "Luka" (Suzanne Vega) — the narrator-as-victim denies the abuse the lyric clearly depicts ("I think it's because I'm clumsy").

RULES:
(1) The narrator's SELF-IMAGE must be clear from line one. They're presenting themselves as X.
(2) At least 3 details in the song must contradict the self-image if the listener is paying attention.
(3) Never the narrator's voice admit the gap — the lyric maintains the cover to the end. The listener discovers.
(4) Works best in first-person storytelling songs (country, folk, R&B, hip-hop narrative tracks).
(5) Different from narrativeReveal (which is a plot twist); this is a CHARACTER twist — the narrator is less truthful than they know.`,
    genres: ['country','folk','ss','americana','rock','altrock','indie','hiphop','rnb','pop','neosoul','tvmusical']
  },

  covertNarrative: {
    label: 'COVERT NARRATIVE (HIDDEN STORY UNDER APPARENT STORY)',
    short: `A second, complete narrative runs underneath the apparent one — different characters, different events, different stakes — and only reveals through specific verses or bridge. Different from thematic double meaning (which is meaning-level): this is a full second STORY. Examples:
  • "Stan" (Eminem) — apparent narrative: letters from a fan. Covert: Stan's escalating instability → murder-suicide → Eminem's belated reply.
  • "The Devil Went Down to Georgia" (Charlie Daniels) — apparent: fiddle contest. Covert: the devil loses because pride blinds him.
  • "American Pie" (Don McLean) — apparent: nostalgia. Covert: full history of rock music with coded references for each era.
  • "Fast Car" (Tracy Chapman) — apparent: a hopeful escape. Covert: every hopeful line is contradicted later, revealing the cycle never breaks.
  • "Luka" (Suzanne Vega) — apparent: cheerful acoustic song. Covert: child abuse from the victim's POV, denying it to the listener.
RULES: (1) Both narratives must be internally consistent. (2) Specific details are shared between the narratives but mean different things in each. (3) The covert narrative usually reveals on the bridge or final verse. (4) A listener must be able to re-read the whole song and see the covert story was there from line 1.`,
    genres: ['country','folk','ss','hiphop','rock','altrock','indie','pop','rnb','americana','tvmusical']
  },

  multisyllabicScheme: {
    label: 'MULTISYLLABIC (MULTI) SCHEME',
    short: `Chain 3-5 syllable rhyming clusters across 4-8 bars — not "day/way" but "breaking away / taking the stage / making them pay." Pick a 3-syllable sound cluster; every line's LAST 3 syllables must match it. Must feel natural — filler words to complete the rhyme destroy credibility instantly.`,
    genres: ['hiphop','reggaeton','kpop','pop']
  },

  schemeExtension: {
    label: 'SCHEME EXTENSION',
    short: `Extend an established rhyme scheme 2-4 bars past where the listener expects it to end. Feels like bonus craft — unexpected technical generosity. The extension must maintain scheme quality; a weak extension is worse than ending on time.`,
    genres: ['hiphop','reggaeton','kpop']
  },

  nameFlip: {
    label: 'NAME FLIP / WORD FLIP',
    short: `Use a word (name, brand, place, phrase) where its literal meaning AND a secondary meaning are simultaneously active. The secondary meaning must be genuinely in the language — not invented for the rhyme. The listener's silent "oh — I see it" is the payoff.`,
    genres: ['hiphop','blues','country','comedy','parody','pop','rnb']
  },

  wordplayTaxonomy: {
    label: 'WORDPLAY FORMS',
    short: `Four types: (1) HOMOPHONE — same sound, different word ("reign/rain/rein"); (2) HOMONYM — same word, two meanings ("bat"); (3) PORTMANTEAU — two words fused into one; (4) ACRONYM FLIP — word also reads as meaningful acronym; (5) SPELLED-LETTER TRIPLE — letters spelled out (I-C-U) read as a phrase, an acronym AND a word (I see you / ICU / icy, you); (6) RE-PARSE — one word splits into two in delivery (polarize / polar ice, alone / a loan); (7) PROPER-NOUN SOUND-ALIKE — a real place or name heard as an everyday word (Seoul / soul, Hungary / hungry). Strongest when several of these chain inside ONE theme across consecutive bars (see HOMOPHONE STACK). Rule: must reward the listener without requiring explanation. If it needs a footnote, it failed.`,
    genres: ['hiphop','pop','comedy','parody','country','blues','rnb','altrock']
  },

  // ── CINEMATIC & INTER-LAYER CRAFT ────────────────────────────────────────────
  // Universal "think in levels" toolkit. Distilled from the Biggie / Jay-Z
  // craft breakdown — the moves that make writing FELT instead of stated.
  // All genres: these serve story, music-interaction, and listener-feeling
  // across every style, not just rap.
  reactionShot: {
    label: 'REACTION SHOT / OBLIQUE AFTERMATH',
    short: `Never state the emotional peak — cut AWAY from it and show a peripheral detail, figure, or reaction, and let the listener reconstruct the event. Biggie conveys a shooting's severity through "the paramedics breathing soft on him" — you infer everything from how gently strangers handle the body; he never films the bullet. Breakup: not "I'm devastated" but "your coffee cup's still by the sink." Joy: not "I was happy" but "my mother finally unclenched her hands." RULE: name the peak moment to yourself, then write the thing ADJACENT to it, never the moment. The listener assembling it is the payoff.`,
    genres: 'all'
  },

  understatedWeight: {
    label: 'UNDERSTATEMENT / RESTRAINT',
    short: `The smaller and more specific the detail, the bigger the feeling — escalating to the obvious ("I'll kill you," "I love you so much") deflates it; a minor precise detail delivered flat detonates. Biggie's "shoot your daughter in the calf muscle" — a minor, non-lethal body part, offhand — reads scarier than any threat because it signals control. Love: "you left a toothbrush" outweighs "I miss you." RULE: pick the smallest true detail and deliver it casually. Restraint is the amplifier; never say the big word.`,
    genres: 'all'
  },

  misdirectionPlant: {
    label: 'MISDIRECTION / STAGING',
    short: `The narrator ACTS to shape how others — or the listener — will read the scene; the cover story reveals the real intent underneath. Biggie's "sprinkle coke on the floor, make it drug-related" stages the crime scene two moves ahead, and the staging tells you he's calculated, not wild. Universal: the character performing "I'm fine," the too-bright smile, the alibi, the cleaned-up room. RULE: show the constructed surface and let the seam reveal the truth beneath. What someone stages tells you what they fear being seen.`,
    genres: 'all'
  },

  adlibCounterVoice: {
    label: 'AD-LIB AS COUNTER-VOICE',
    short: `Ad-libs are a SECOND character in the room, not decoration — they undercut, answer, heckle, confirm, or contradict the main line, so tension lives between the two voices. Biggie's "(What?!)" answers the bar. Gospel call-response, country asides, and pop backing hooks all do this. RULE: every ad-lib COMMENTS on the line it sits under — never just echoes the last word. Ask: what does this second voice KNOW that the lead voice is hiding?`,
    genres: 'all'
  },

  adlibRhymeButton: {
    label: 'AD-LIB AS RHYME / PUNCHLINE BUTTON',
    short: `Make the ad-lib LOAD-BEARING — the main bar sets up and leaves a gap, and the ad-lib SNAPS it shut: it lands the rhyme word, completes the punchline, or hits like a drummer's rimshot after a joke. The lead voice throws, the ad-lib catches. Three shapes: (1) RHYME COMPLETION — the bar's rhyme is delivered BY the ad-lib in the pocket, so the line feels unfinished without it ("Said she'd be right back, gave me her word — / (that was March)"); (2) PUNCHLINE BUTTON — the setup runs on the bar, the ad-lib is the payoff word/sound that makes it land ("Told her I'm a catch — / (gone fishin')"); (3) RIMSHOT — a percussive ad-lib (brr / skrrt / what / ha / uh) that buttons the bar like ba-dum-tss, the hype or comedic punctuation. Migos, DMX, Waka, Carti, 50 Cent, and comedy-rap all live here; country and pop use the button/rimshot too. RULES: (1) the setup must LEAVE ROOM — write the bar so the ad-lib is the RESOLUTION, not a redundant echo of the last word; (2) the ad-lib carries the stress/rhyme, so place it on the beat the rhyme wants; (3) vary it — not every bar gets a button or it becomes a tic; save it for the lines that most want the snap. Pairs with adlibCounterVoice — that one COMMENTS on the bar, this one COMPLETES it.`,
    genres: 'all'
  },

  vocalChopAnchor: {
    label: 'WORD AS INSTRUMENT / VOCAL-CHOP ANCHOR',
    short: `PRODUCER + WRITER move in one: take ONE word or short phrase and make it the beat's melodic-rhythmic SPINE — a chopped, re-pitched, looped vocal fragment that repeats as the ENGINE of the track, and build the lyric, flow, and ad-libs to ORBIT it. Cam'ron "Oh Boy" (Just Blaze chops "ohh boy" into the hook), Kanye/Dipset chipmunk-soul, RZA vocal chops, house and gospel one-word vamps. The anchor word does three jobs at once: PERCUSSION (it lands on a fixed beat every bar/phrase), MELODY (its pitch is itself a hook), and THEME (its meaning is the song's center). Example construct — the word "breathe" dropped every four counts: "one into the two, two into the three, three into the four... (breathe)" — and the verse rhymes AROUND that fixed anchor, always returning to it. RULES: (1) pick a word that carries the whole theme in one or two syllables — it repeats dozens of times, so it must be load-bearing, never filler; (2) FIX its rhythmic slot (e.g. the last beat of every two bars) and bend the flow to land rhymes into and around it; (3) let the chop or an ad-lib deliver it so the lead voice can rhyme PAST it; (4) BUILD IT INTO THE STYLE / BEAT CONSTRUCTION, not just a note — the Suno style tags must construct the beat AROUND the chop, described by SOUND in a few words only (e.g. "chopped re-pitched vocal-sample hook, stutter-edited, looped" + a short counter-melody tag). Keep the tags TIGHT — do NOT bloat the character count, and NEVER put producer or artist names in the tags: Suno rejects them, so "[producer]-style" breaks the render. The lineage names in this directive are teaching reference for YOU only — describe the sound, never name the maker. Simple songs ride one anchor start to finish; complex ones swap the anchor at the bridge. Pairs with negativeSpace (the chop fills the gap the beat leaves) and adlibRhymeButton (the anchor can BE the button).`,
    genres: 'all'
  },

  negativeSpace: {
    label: 'NEGATIVE SPACE',
    short: `Leave the music OPEN so a line can land — silence and drop-outs are punctuation. The most important line often hits hardest with the beat stripped beneath it (the anti-drop cousin). RULE: mark 1-2 moments per song where the arrangement should THIN or DROP so the lyric carries alone, and note it in the structure/production tags. What you don't play frames what you do.`,
    genres: 'all'
  },

  lyricMusicFriction: {
    label: 'LYRIC–MUSIC FRICTION',
    short: `Deliberate contrast between what is SAID and what is PLAYED — dark words over a pretty loop, tenderness over menace, a bright major-key melody carrying a devastating lyric ("Pumped Up Kicks" / "Hey Ya" / "Semi-Charmed Life"). Use it as a deliberate SPIKE on 1-2 moments, NOT a blanket rule — most of the song can let music and lyric agree; friction is a tool you reach for, not a mandate that overrides the song's mood. When you do deploy it, commit fully — the gap between bright music and heavy words is what the listener remembers.`,
    genres: 'all'
  },

  mosaicCompoundRhyme: {
    label: 'MOSAIC / COMPOUND RHYME',
    short: `Rhyme a multi-word PHRASE against another phrase across word boundaries — the rhyme is assembled from parts, not carried by one word. "calf MUSCLE" ≈ "fuck a TUSSLE"; "REST for" ≈ "BREAST-plate"; "BIGGER than" ≈ "FIGURE, man." The ear stitches it together a beat late, so it feels sly and offhand instead of hammered. Biggie signature; works in any wordy genre. RULE: at least one side spans 2+ words; both phrases must do real syntactic work (never filler); deliver conversationally so the seam hides. Distinct from multi-syllabic (one long word-cluster).`,
    genres: 'all'
  },

  vernacularRhyme: {
    label: 'VERNACULAR / DIALECT CHOP',
    short: `Write to how the VOICE actually SAYS a word, not how the dictionary spells it — clip, slide, or bend the pronunciation so it does DOUBLE work: (1) unlock a rhyme the spelling would never allow, and (2) tell the listener WHO is speaking, from WHERE, in what state. The spelling is not the sound. "asking→axin'" opens "relaxin'/faxin'" and places the speaker; a g-drop ("running→runnin'") swaps the whole rhyme family (now rhymes "somethin'/comin'", not "cunning"); "here→hurr" (St. Louis), "more→mo' / for→fo' / sure→sho'" (South), "about→'bout", "them→'em/dem", "isn't it→innit" (UK), "you all→y'all / fixing to→finna" (country/South). Emotional state bends too — a grieving or drunk voice slurs and swallows consonants ("I'm→'m", "don't→'on't"). The bend is double-payload like a reaction shot: it earns the rhyme AND characterizes in one move — never say "he's a rural old-timer," write his "reckon" and "cain't." RULES: (1) the vernacular must be AUTHENTIC and CONSISTENT to the song's voice / region / genre — wrong or tourist dialect is worse than none, and caricature is a hard no; (2) don't drown the page in apostrophes — eye-dialect overload reads as mockery and kills singability; bend only where it earns a rhyme or reveals character, leave the rest clean; (3) the meaning must survive the bend. Distinct from phoneticMorph (which manufactures a homophone/pun); this is the SPEAKING VOICE as rhyme-engine and characterization at once. Country, blues, soul, reggae/dancehall, hip-hop, and folk all live on this.`,
    genres: 'all'
  },

  battleRapCraft: {
    label: 'BATTLE RAP CRAFT',
    short: `Every bar must damage a target. Six laws: (1) PERSONAL — specific and true, not generic insults; (2) REBUTTAL — flip the opponent's own words against them; (3) SCHEME CHAIN — commit to a multi for 4-8 bars, never break it mid-round; (4) THE ANGLE — one conceptual lane per round, stay in it; (5) CROWD MOMENT — one "oh shit" bar engineered per round; (6) CONSISTENCY — every bar supports the angle, no off-topic bars.`,
    genres: ['hiphop']
  }
};

module.exports = { LYRIC_CRAFT_MORE };
