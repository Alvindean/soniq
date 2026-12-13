// SONIQ Brain — Emotional velocity and the region bible. (A part of _brain.js, which exports everything.)

// ═══════════════════════════════════════════════════════════════════════════
// EMOTIONAL_VELOCITY — how fast the song's emotional state changes.
// Distinct from emotional ARC (the shape of the journey). Velocity is the RATE.
//
// Example: Adele "Hello" and Bo Burnham "Welcome to the Internet" have similar
// arcs (intro → revelation → climax) but radically different velocities —
// Adele takes 4:55 to climb one hill, Bo cycles through 12 emotional registers
// in 4:44.
//
// 5 levels:
//   slow_burn      — one emotional state per minute, single peak
//   standard_arc   — one shift per section (default radio pacing)
//   cycling        — emotion rotates every 4-8 bars within a section
//   whiplash       — multiple emotional states per verse (4-bar pivots)
//   plateau_drift  — almost no change; sonic textures evolve instead
//
// Cross-genre by design — universal pacing dial. Each level has natural
// genres where it sits comfortably, plus an "intentional contrast" mode
// when the user picks an unusual velocity for a genre.
// ═══════════════════════════════════════════════════════════════════════════
const EMOTIONAL_VELOCITY = {
  slow_burn: {
    label: 'Slow Burn',
    icon: '🕯️',
    description: 'One emotional state per minute. Cathartic single peak. Patience IS the payoff.',
    sectionBehavior: 'V1+V2 same emotional state; bridge is the only meaningful shift; final chorus pays off the build. Resist mid-section pivots. The listener should feel like they\'re sinking deeper, not turning corners.',
    rule: 'EMOTIONAL VELOCITY = SLOW BURN: do NOT change emotional state every section. Hold the same feeling for 1-2 minutes before any meaningful shift. The song earns its peak through restraint, not through cycling. Bridge is the ONLY mid-song emotional pivot.',
    anchors: ['Adele "Hello"', 'Frank Ocean "Pyramids"', 'Phoebe Bridgers "Funeral"', 'Bon Iver "Holocene"', 'James Blake "Retrograde"', 'Sufjan Stevens "John Wayne Gacy, Jr."'],
    avoid: 'Multiple emotional pivots per verse, tonal contrast between every section, quick cycling between joy and sadness',
    naturalGenres: new Set(['ss','folk','rnb','neosoul','gospel','jazz','blues','country','tvmusical'])
  },
  standard_arc: {
    label: 'Standard Arc',
    icon: '⛰️',
    description: 'One shift per section — verse↔chorus tonal contrast. Default radio pacing.',
    sectionBehavior: 'Verse establishes one feeling, chorus shifts to its complement, bridge inverts both. Each section has ONE clear emotional job. No mid-section pivots, no held emotions across sections.',
    rule: 'EMOTIONAL VELOCITY = STANDARD ARC: maintain ONE clear emotional shift per section boundary. Verse contrasts chorus, bridge inverts. Don\'t hold emotions across sections; don\'t pivot mid-section. This is the default radio-friendly pacing.',
    anchors: ['Taylor Swift "Anti-Hero"', 'The Weeknd "Blinding Lights"', 'Olivia Rodrigo "Drivers License"', 'Kendrick Lamar "HUMBLE."', 'Maggie Rogers "Light On"', 'Doja Cat "Paint The Town Red"'],
    avoid: 'Holding the same emotion across V→C→V→C, skipping the bridge inversion',
    naturalGenres: new Set(['pop','rock','altrock','kpop','mandopop','latin','reggaeton','afrobeats','rnb','metal','punk','edm','country','dancehall','amapiano','brazilian','bollywood'])
  },
  cycling: {
    label: 'Cycling',
    icon: '🌀',
    description: 'Emotion rotates every 4-8 bars. Each verse moves the camera; bridge inverts.',
    sectionBehavior: 'Within each section, emotional register shifts every 4-8 bars. V1 might cycle [hopeful → doubt → resolve]. V2 cycles a different triad. Chorus can hold a single emotion as contrast. Bridge breaks the cycle entirely.',
    rule: 'EMOTIONAL VELOCITY = CYCLING: shift emotional register every 4-8 bars within each section. Each cycle is a small turn of the camera. Use specific image-anchors at each pivot. The listener feels active engagement, not passive arrival.',
    anchors: ['Phoebe Bridgers "Punisher"', 'Sufjan Stevens "Casimir Pulaski Day"', 'Big Thief "Not"', 'Bon Iver "33 \\"GOD\\""', 'Mountain Goats "No Children"', 'Mitski "Nobody"'],
    avoid: 'Holding a single emotional state for >8 bars, generic verse-to-chorus arc with no internal shifts',
    naturalGenres: new Set(['ss','altrock','folk','rnb','neosoul','tvmusical','arabesque'])
  },
  whiplash: {
    label: 'Whiplash',
    icon: '⚡',
    description: 'Multiple emotional states per verse. 4-bar pivots. Rewards close listening.',
    sectionBehavior: 'Every 4-bar block is a different emotional register. A verse might travel: nostalgic → angry → confused → resolved. Demands listener attention; rewards close listening with density.',
    rule: 'EMOTIONAL VELOCITY = WHIPLASH: each 4-bar block must occupy a DIFFERENT emotional register. Maximum 4 bars on one feeling before pivoting. Use specific image-anchors to ground each pivot so it doesn\'t feel chaotic. The whiplash is the art — the listener shouldn\'t be able to predict the next emotional turn.',
    anchors: ['Eminem "Stan"', 'Kendrick Lamar "u"', 'Bo Burnham "Welcome to the Internet"', 'Childish Gambino "This Is America"', 'Drake "Marvins Room"', 'Tyler, the Creator "EARFQUAKE"'],
    avoid: 'Holding any one emotion for more than 4 bars, vague pivots without concrete image anchors, tonal whiplash without lyrical justification',
    naturalGenres: new Set(['hiphop','comedy','parody','tvmusical','altrock','metal','punk'])
  },
  plateau_drift: {
    label: 'Plateau Drift',
    icon: '🌊',
    description: 'Almost no emotional change. Atmosphere over story. Sonic textures evolve instead.',
    sectionBehavior: 'The song holds ONE emotional state from start to finish. Sonic textures (instrumentation, ambience, layer additions) evolve to maintain interest, but the emotional baseline doesn\'t move. Lyrics reinforce the held state from different angles.',
    rule: 'EMOTIONAL VELOCITY = PLATEAU DRIFT: hold a SINGLE emotional state across the entire song. NO emotional shifts. Variation comes from PRODUCTION (added layers, ambient texture changes, dynamic swells), not from lyric pivots. The chorus is the same emotion as the verse. The listener floats in the held state.',
    anchors: ['Sigur Rós "Hoppípolla"', 'Bon Iver "22 (OVER S∞∞N)"', 'Frank Ocean "White Ferrari"', 'Cocteau Twins "Cherry-Coloured Funk"', 'Slowdive "Sugar for the Pill"', 'Beach House "Space Song"'],
    avoid: 'Verse-to-chorus emotional contrast, bridge that "reveals" or shifts, narrative arc, story progression',
    naturalGenres: new Set(['edm','altrock','rnb','jazz','neosoul','reggae','folk'])
  }
};

// Genre → recommended default velocity (used when params.emotionalVelocity is
// 'auto' — server picks the genre's natural pacing). Free-tier users always hit
// this path since they don't get the explicit dropdown.
const GENRE_DEFAULT_VELOCITY = {
  pop:'standard_arc', rock:'standard_arc', country:'standard_arc',
  hiphop:'whiplash', rap:'whiplash',
  rnb:'slow_burn', neosoul:'slow_burn', gospel:'slow_burn',
  edm:'plateau_drift', afrobeats:'standard_arc', amapiano:'plateau_drift',
  latin:'standard_arc', reggaeton:'standard_arc', dancehall:'standard_arc',
  folk:'cycling', ss:'cycling', jazz:'slow_burn', blues:'slow_burn',
  altrock:'cycling', punk:'standard_arc', metal:'standard_arc',
  reggae:'plateau_drift', kpop:'standard_arc', mandopop:'standard_arc',
  brazilian:'standard_arc', bollywood:'standard_arc', arabesque:'cycling',
  parody:'whiplash', comedy:'whiplash', children:'standard_arc', tvmusical:'cycling'
};

// Returns the velocity overlay block for the prompt. Resolves 'auto' to the
// genre's natural default, then emits the directive + anchor songs +
// natural-vs-contrast framing.
function buildEmotionalVelocityNote(genre, velocity) {
  // 'auto' resolves to genre default. Free-tier users always hit this path.
  let key = velocity;
  if (!key || key === 'auto') {
    key = GENRE_DEFAULT_VELOCITY[genre] || 'standard_arc';
  }
  const v = EMOTIONAL_VELOCITY[key];
  if (!v) return '';
  const isNatural = v.naturalGenres && v.naturalGenres.has(genre);
  const naturalNote = isNatural
    ? `This velocity is NATURAL for ${genre} — lean into the genre's normal pacing.`
    : `Note: ${v.label.toLowerCase()} is unusual for ${genre}. The contrast is intentional — keep the genre's instrumentation native while the emotional pacing breaks expectation.`;
  return `

⚡ EMOTIONAL VELOCITY: ${v.icon} ${v.label.toUpperCase()} — ${v.description}

SECTION BEHAVIOR: ${v.sectionBehavior}

${v.rule}

${naturalNote}

AVOID: ${v.avoid}.

ANCHOR SONGS at this velocity (use as PACING reference, not lyrical reference): ${v.anchors.slice(0, 5).join(', ')}.`;
}

// ═══════════════════════════════════════════════════════════════════════════
// REGION_BIBLE — cross-cutting region overlay. Combines with any genre to
// produce a regional flavor (e.g. country × Australia = bush ballad, folk ×
// Ireland = Celtic trad, hiphop × Australia = Hilltop Hoods drill).
//
// Each region carries 8 fields, with the PEJORATIVE GUARD being the most
// critical — it's the stereotype-blocking firewall that keeps regional
// flavor authentic instead of cartoonish.
//
// Coverage in this initial drop: Ireland, UK, Australia, Japan, India-Punjab,
// France, Mexico, Jamaica. Additional regions added in follow-up PRs.
// ═══════════════════════════════════════════════════════════════════════════
const REGION_BIBLE = {
  ireland: {
    label: 'Ireland',
    flag: '🇮🇪',
    vocalMarkers: 'Distinctive vowel rounding (the Irish "you" stretches into "ye", "the" softens to "deh"), "th" sometimes flattens to "t" or "d" (think → tink), gentle melodic cadence, "yeah" lengthens to "yeh-eh". Glottal stops between vowels.',
    instruments: 'Uilleann pipes, tin whistle, fiddle, bodhrán (frame drum), bouzouki, button accordion, low whistle, harp. Modern Irish: layered with rock kit / synths but the trad instruments stay audible.',
    scalarTendency: 'Mixolydian and Dorian dominate (♭7 in major; ♭3 + natural 6 in minor). Drone bass pedal tones common. Rarely uses fully-resolved V-I cadences — modal vamps preferred.',
    themes: 'Emigration and exile, the sea, drink + community, faith and doubt, family across distance, the Troubles and political memory, weather (rain as character), tracks and roads, names of specific places (Cork, Donegal, Sligo, Belfast, Dublin\'s Liberties).',
    vernacularBank: 'craic (fun/scene/news), grand (fine/good), deadly (excellent), sound (kind/decent), "fair play to ye" (well done), eejit (fool, affectionate), feck (mild expletive, non-vulgar), savage (intense/great), gas (funny), arse (used freely), the pictures (cinema), messages (groceries), now (sentence-starter, non-temporal), "would ye ever" (mild rebuke), "go away" (expressing disbelief).',
    pejorativeGuard: 'NEVER invoke: leprechauns, pots of gold, four-leaf clovers, "top o\' the morning", thatched cottages with ivy, cartoon Dublin "Oirish" accent, drunken-Irish stereotype as the JOKE (drinking can appear; the joke can\'t be that they\'re Irish AND drinking), green everything, St. Patrick\'s Day kitsch, "luck of the Irish", banshees as decorative, "diddly-eye" mockery of trad music.',
    anchorsByGenre: {
      folk:     ['Lankum', 'Lisa Hannigan', 'Glen Hansard', 'Christy Moore', 'The Dubliners', 'Mary Black', 'Damien Rice'],
      ss:       ['Glen Hansard', 'Hozier', 'Damien Rice', 'Lisa Hannigan', 'Imelda May', 'Aoife O\'Donovan'],
      rock:     ['U2', 'The Pogues', 'Thin Lizzy', 'My Bloody Valentine', 'Fontaines D.C.', 'The Cranberries'],
      altrock:  ['Fontaines D.C.', 'The Murder Capital', 'Just Mustard', 'The Frames', 'My Bloody Valentine'],
      punk:     ['The Pogues', 'Stiff Little Fingers', 'The Undertones'],
      hiphop:   ['Kojaque', 'Versatile', 'Rejjie Snow', 'Denise Chaila'],
      pop:      ['Westlife', 'CMAT', 'Soak', 'Saint Sister', 'Niall Horan']
    },
    visualCues: 'Modern Dublin terrace pubs (NOT thatched cottages), Atlantic coastal weather (greys and sea-spray, not stage-Irish green), suburban estates, Cork city streetscape, Donegal hills in winter light, kitchen tables in real homes, GAA pitches, ferries to England, Belfast murals (treated soberly, not as decoration). AVOID: shamrocks, leprechaun statues, Riverdance posters.'
  },
  uk: {
    label: 'United Kingdom',
    flag: '🇬🇧',
    vocalMarkers: 'Regional varies enormously — Cockney/East-End ("nuffink", "innit"), Northern (Manchester/Liverpool stretched vowels), RP (clipped consonants, "T"s pronounced), Welsh lilt (rising-falling phrasing), Scottish (rolled R, glottal Ts: "wa\'er" for water). Singers often sing in their natural accent (Adele, Lily Allen, Arctic Monkeys) not American-stylized.',
    instruments: 'Genre-led, but UK-coded: New-wave synths, Britpop guitar tone (jangly, mid-forward, Marshall amps), Northern brass band, drum-machine post-punk, dubstep wobble bass (UK invention), garage 2-step shuffle, grime metallic sub.',
    scalarTendency: 'Pop modal interchange common (Beatles → Radiohead lineage). Britpop = major-key swagger. Post-punk = minor + chromaticism. Folk-leaning UK = modal (Mixolydian/Dorian), parallel to Irish.',
    themes: 'Class consciousness, weather, council estates, the high street, Sunday roasts, the pub, dole queues / working life, regional identity (North vs South vs Wales vs Scotland), nostalgia for specific decades (the 70s, the 90s), motorways (M1, M62), rain.',
    vernacularBank: 'innit, mate, lad, lass, gutted, knackered, brilliant, proper (intensifier — "proper good"), mental (crazy), chuffed (pleased), bevvy (drink — Northern), the lads, on the lash (drinking), kip (sleep), naff (bad), lush (excellent — Welsh/Northern), tea (the meal — Northern), bairn (child — Northeast/Scottish), pure (intensifier — Scottish "pure dead brilliant").',
    pejorativeGuard: 'NEVER invoke: bowler hats, Big Ben as the only image, Mary Poppins, the Queen as cartoon, "cheerio", "pip pip", "spot of tea" mocking, redcoats, "stiff upper lip" as the joke, fake Cockney ("guvnor", "blimey" used unironically), Scotland reduced to bagpipes/kilts/whisky/Loch Ness, Wales reduced to dragons/sheep/coal mines.',
    anchorsByGenre: {
      pop:      ['Adele', 'Dua Lipa', 'Harry Styles', 'Sam Smith', 'Charli XCX', 'Robbie Williams'],
      rock:     ['The Beatles', 'Oasis', 'Radiohead', 'Arctic Monkeys', 'Stone Roses', 'Blur', 'The Smiths'],
      altrock:  ['Radiohead', 'The Smiths', 'Bloc Party', 'Wolf Alice', 'Black Country New Road', 'IDLES'],
      punk:     ['The Clash', 'Sex Pistols', 'IDLES', 'Sleaford Mods'],
      hiphop:   ['Stormzy', 'Skepta', 'Dave', 'Little Simz', 'Slowthai', 'Loyle Carner', 'Headie One'],
      rnb:      ['Sade', 'Jorja Smith', 'FKA Twigs', 'Sampha', 'Cleo Sol', 'Mahalia'],
      edm:      ['The Prodigy', 'Massive Attack', 'Underworld', 'Burial', 'Disclosure', 'Four Tet'],
      folk:     ['Nick Drake', 'Fairport Convention', 'Pentangle', 'Laura Marling'],
      ss:       ['Ed Sheeran', 'Sam Fender', 'Lewis Capaldi', 'Laura Marling']
    },
    visualCues: 'Rainy bus stops, terraced housing (Coronation Street feel), the Tube, motorway service stations at night, Sunday market stalls, modern London skyline + East-End pubs, Manchester canal-side, Welsh valleys in real weather. AVOID: red phone boxes as the only icon, Tower Bridge postcard shots, Beefeaters.'
  },
  australia: {
    label: 'Australia',
    flag: '🇦🇺',
    vocalMarkers: 'Flattened diphthongs ("g\'day" stretches the "a"), high rising terminal (statements end like questions), nasal forward placement, casual final consonant drop ("nothin\'"). Singers tend to KEEP the accent (Tame Impala, Courtney Barnett, Hilltop Hoods) — Americanized vocal is a giveaway of inauthenticity.',
    instruments: 'Genre-led, but Aussie pub-rock has a specific guitar tone (overdriven, Marshall, mid-heavy à la AC/DC), psych-Aussie indie (Tame Impala) leans heavy phaser/flanger + tight snare. Aboriginal traditional context: didgeridoo, clapsticks (yidaki) — handle ONLY with clear cultural context, never decoratively.',
    scalarTendency: 'Pop-major dominance for radio. Indie/psych Aussie leans modal (Tame Impala = Mixolydian + Phrygian). Pub rock = blues-pentatonic anchored. Aboriginal music doesn\'t use Western scale framework — don\'t pretend it does.',
    themes: 'Suburban paradox (sun + boredom), beach + surf culture (real, not postcard), larrikin distance (laconic understatement), heat as character, road trips through inland, working-class pride, the bush vs the city tension, multicultural Melbourne / Sydney, the cost of distance from the world.',
    vernacularBank: 'mate, no worries, arvo (afternoon), reckon, heaps (a lot), bloody (intensifier — "bloody good"), too easy, fair dinkum (genuine — used sparingly), straya (Australia, slang), servo (gas station), bottle-o (liquor store), brekkie (breakfast), maccas (McDonald\'s), thongs (flip-flops), esky (cooler).',
    pejorativeGuard: 'NEVER invoke: Crocodile Dundee, kangaroos as the only image, "g\'day mate" as the joke, Steve Irwin caricature, dingoes-eat-babies references, Aboriginal culture as decorative or generic ("tribal", "didgeridoo for atmosphere"), outback as the only landscape (most Australians live in coastal cities), "throw another shrimp on the barbie" (Australians say "prawn"), "Sheila" as casual term for woman.',
    anchorsByGenre: {
      altrock:  ['Tame Impala', 'King Gizzard & The Lizard Wizard', 'Courtney Barnett', 'Pond', 'Stella Donnelly', 'Methyl Ethel'],
      rock:     ['AC/DC', 'Cold Chisel', 'Midnight Oil', 'INXS', 'Crowded House', 'You Am I'],
      hiphop:   ['Hilltop Hoods', 'OneFour', 'The Kid LAROI', 'Drapht', 'Briggs', 'Sampa the Great'],
      pop:      ['Kylie Minogue', 'Sia', 'Troye Sivan', 'The Kid LAROI', 'Empire of the Sun'],
      country:  ['Slim Dusty', 'Keith Urban', 'Lee Kernaghan', 'Kasey Chambers', 'Troy Cassar-Daley'],
      ss:       ['Paul Kelly', 'Missy Higgins', 'Pete Murray', 'Vance Joy', 'Lior'],
      edm:      ['Flume', 'Rüfüs Du Sol', 'Empire of the Sun', 'Pendulum'],
      punk:     ['The Saints', 'Radio Birdman', 'Amyl and the Sniffers'],
      folk:     ['Paul Kelly', 'The Waifs', 'John Butler Trio', 'Kasey Chambers']
    },
    visualCues: 'Suburban Melbourne streets (Brunswick / Fitzroy aesthetic), Sydney harbor at non-postcard angles, sun-bleached petrol stations on inland highways, beach culture as worked-in routine (not posed), multicultural cafés, terrace housing, eucalyptus trees, Brisbane heat haze, surf carparks. AVOID: outback red-rock as the only landscape, Sydney Opera House postcard shots, kangaroos as decoration.'
  },
  japan: {
    label: 'Japan',
    flag: '🇯🇵',
    vocalMarkers: 'Distinct phonetic shapes — final consonants soften, vowels are pure (no diphthongs), pitch accent rather than stress accent. Code-switching with English is common in J-Pop and city pop — and STYLISTIC, not awkward. Anime-OST vocal style: precise, slightly theatrical, emotionally uninhibited. Japanese language sung lyrics work — don\'t default to all-English.',
    instruments: 'Genre-led for J-Pop / J-Rock / city-pop. Traditional context: shamisen, koto, taiko, shakuhachi (handle with cultural respect, not as flavor sprinkles). Modern J-Rock = tight Marshall guitars, fast double-kick drums, soaring vocal melodies. City pop = jazz-funk fusion synths, fretless bass, glossy production.',
    scalarTendency: 'J-Pop heavy on key changes (final-chorus modulation up a half/whole step is near-mandatory in 90s/2000s J-Pop). Frequent borrowed chords from parallel minor in major-key songs. Anime-OST chord progressions often use ♭VI - ♭VII - I uplift cadence.',
    themes: 'Youth and ephemerality (mono no aware — "the pathos of things"), school-life specificity (uniforms, festivals, end-of-year rituals), seasons as emotional markers, Tokyo / Osaka as living cities (not exotic backdrops), small shrines in suburbs, bullet trains, vending-machine bedrooms, anime/manga reference culture.',
    vernacularBank: 'KEEP code-switching natural — sprinkling of Japanese phrases inside English-anchored lyrics is fine when the song genuinely sits in J-Pop tradition (e.g. yappari, wakaranai, arigatou, konban wa). DO NOT stuff random Japanese words for exotic flavor — mishandling is worse than not using them.',
    pejorativeGuard: 'NEVER invoke: cherry blossoms as the only image, geisha as decoration, samurai as decoration, "konnichiwa" as a punchline, anime-girl tropes used sexually or mockingly, "exotic Tokyo" frame (Tokyo is a working city like London or NYC, not a wonderland), Yakuza/martial-arts as cultural shorthand, "kawaii" as a sneer, samurai swords as decorative.',
    anchorsByGenre: {
      pop:      ['Utada Hikaru', 'Kenshi Yonezu', 'Aimer', 'King Gnu', 'YOASOBI', 'Mrs. GREEN APPLE'],
      rock:     ['B\'z', 'L\'Arc-en-Ciel', 'X Japan', 'ONE OK ROCK', 'Mr. Children', 'BUMP OF CHICKEN'],
      altrock:  ['Number Girl', 'toe', 'Fishmans', 'Cornelius', 'Boris', 'Mono'],
      hiphop:   ['Nujabes', 'KOHH', 'Awich', 'Daichi Yamamoto', 'JJJ', 'BIM'],
      rnb:      ['Crystal Kay', 'Toshi Kubota', 'Suchmos', 'Yogee New Waves'],
      jazz:     ['Hiromi Uehara', 'Sadao Watanabe', 'Yamashita Tatsuro (city-pop edge)'],
      edm:      ['Yellow Magic Orchestra', 'Cornelius', 'Susumu Hirasawa', 'Towa Tei'],
      ss:       ['Yumi Matsutoya', 'Akiko Yano', 'Chitose Hajime'],
      metal:    ['X Japan', 'Dir En Grey', 'Loudness', 'BABYMETAL']
    },
    visualCues: 'Tokyo at night (Shinjuku/Shibuya neon, but DAILY use, not tourist), suburban train stations at dusk, school festival corridors, Osaka covered shopping streets, vending machines glowing in summer, small neighborhood shrines, Hokkaido snow. AVOID: Mount Fuji + cherry blossom + geisha postcard combo, samurai decor, anime-girl maid-cafe stereotype.'
  },
  india_punjab: {
    label: 'India / Punjab',
    flag: '🇮🇳',
    vocalMarkers: 'Vocal melisma (alankar) and microtonal slides (gamak) are signatures. Punjabi-specific: forward-placed nasal resonance, rhythmic emphasis on stressed syllables, hard "K"s and "T"s. Bilingual code-switching between Punjabi/Hindi/English is natural in modern Punjabi pop.',
    instruments: 'Punjabi/Bhangra: dhol, tumbi, dholki, sarangi, harmonium. Bollywood: layered orchestral arrangement, tabla, bansuri, sitar — wide palette per song. Modern Punjabi pop blends 808s + dhol — that fusion is the genre.',
    scalarTendency: 'Indian classical raga system. Quarter-tones (microtones smaller than Western half-step) appear in vocal slides. Punjabi pop tends pentatonic-heavy with raga-influenced melodic decisions. Modern fusions stay diatonic-friendly while preserving signature melodic ornaments.',
    themes: 'Punjabi: the village (pind), prosperity and hard work, pride in family/heritage, weddings and dance, tractors and fields, diaspora longing. Bollywood: love (across class, distance, religion), family duty, dance as celebration, monsoon as romantic backdrop, modern urban India alongside rural roots.',
    vernacularBank: 'Punjabi: yaar (friend), oye (hey — affectionate), bhangra (dance), pindwale (village folk), saadi (our), tere (your). Hindi: pyaar (love), dil (heart), zindagi (life), yaadein (memories), sapne (dreams). Use sparingly and only where natural.',
    pejorativeGuard: 'NEVER invoke: snake charmers, exoticized "Bombay/Mumbai", Slumdog-Millionaire-style poverty tourism, generic "Bollywood dance number" played for laughs, "namaste" as punchline, accent-mockery (the "Apu" voice is a hate symbol), Punjabi farmers reduced to caricature, religious imagery (Sikh turbans, Hindu deities) as decoration, Taj Mahal as the only image, India reduced to spice/yoga/curry.',
    anchorsByGenre: {
      pop:      ['Diljit Dosanjh', 'AP Dhillon', 'Sidhu Moose Wala', 'Karan Aujla', 'Ritviz', 'Prateek Kuhad'],
      hiphop:   ['Divine', 'Naezy', 'Raftaar', 'Seedhe Maut', 'KR$NA'],
      bollywood:['A.R. Rahman', 'Pritam', 'Vishal-Shekhar', 'Amit Trivedi', 'Shankar-Ehsaan-Loy'],
      rnb:      ['Ritviz', 'Tejas'],
      folk:     ['Gurdas Maan', 'Surinder Kaur', 'Reshma'],
      edm:      ['Nucleya', 'Ritviz', 'Lost Stories', 'Anish Sood'],
      rock:     ['Indian Ocean', 'Parikrama', 'Pentagram (India)'],
      ss:       ['Prateek Kuhad', 'Anuv Jain', 'Tejas', 'Karsh Kale']
    },
    visualCues: 'Modern Mumbai high-rises, Punjab fields with tractors at golden hour (real working farms), Delhi metro, family-wedding celebrations, village roads in Punjab, suburban Delhi/Bangalore homes. AVOID: Taj Mahal as default backdrop, "magical India" mysticism, slum poverty tourism.'
  },
  france: {
    label: 'France',
    flag: '🇫🇷',
    vocalMarkers: 'Distinct French phonetics — nasalized vowels, soft "R"s rolled in throat, intonation rises at phrase ends. French chanson tradition: parlé-chanté (half-spoken, half-sung) is a real technique. Singers often sing in French (or French-accented English).',
    instruments: 'Chanson tradition: accordion, piano, double bass, brushed drums, sometimes string quartet. French house/Eurodance: filtered-disco loops, four-on-the-floor, vocoder. Yé-yé (60s French pop): jangly guitars + breathy vocals. Modern French pop is hybridized.',
    scalarTendency: 'Major-key chanson with frequent modal interchange. French jazz (Django, Reinhardt) + gypsy-jazz harmony available. French house = filtered disco extracts, often pentatonic / blues-derived loops.',
    themes: 'Cities (Paris specifically — but real Paris, not postcard), unrequited love, philosophical melancholy, café-table observation of street life, the nuit (the night), train stations, social class commentary (gilets jaunes, banlieue tension), the South (Marseille, Provence).',
    vernacularBank: 'Bilingual code-switching feels natural in modern French pop. Common: oui, non, mon amour, ma chérie, c\'est la vie, à plus. Use only where natural.',
    pejorativeGuard: 'NEVER invoke: berets + striped shirts + baguettes combo, "ooh la la" as punchline, Eiffel Tower as the only image, Pepé Le Pew style cartoon flirtation, "snooty waiter" cliché, banlieue caricature, "smelly cheese" jokes, the Pink Panther aesthetic, mime tropes.',
    anchorsByGenre: {
      pop:      ['Stromae', 'Indila', 'Christine and the Queens', 'Angèle', 'Louane', 'Aya Nakamura'],
      hiphop:   ['Booba', 'PNL', 'Orelsan', 'Damso', 'Jul', 'IAM', 'NTM'],
      rnb:      ['Aya Nakamura', 'Dadju', 'Christine and the Queens'],
      edm:      ['Daft Punk', 'Justice', 'Cassius', 'M83', 'Phoenix', 'Air'],
      rock:     ['Phoenix', 'Indochine', 'Téléphone', 'Noir Désir'],
      jazz:     ['Django Reinhardt', 'Stéphane Grappelli', 'Henri Texier'],
      ss:       ['Jacques Brel', 'Georges Brassens', 'Léo Ferré', 'Vianney', 'Pomme'],
      folk:     ['Pomme', 'Clara Luciani', 'Eddy de Pretto']
    },
    visualCues: 'Modern Paris (Belleville, the 19th, working-class quartiers), the métro, cafés as workplaces (not tourist scenes), banlieue tower blocks (treated soberly), the South of France in real working light, cigarette breaks in winter coats, Lyon old-town, Marseille port. AVOID: Eiffel Tower postcard frame, accordion-busker stereotype, "Amelie"-aesthetic kitsch.'
  },
  mexico: {
    label: 'Mexico',
    flag: '🇲🇽',
    vocalMarkers: 'Spanish (Mexican variant) — sharp consonants, rolled R, distinct Latin-American Spanish. Vocal melisma in ranchera/banda traditions. Norteño polka feel in vocal phrasing for working-class regional music.',
    instruments: 'Mariachi: violins (2+), trumpets (2), vihuela, guitarrón, guitar. Banda: tuba, clarinet, trumpet, tambora. Norteño: accordion, bajo sexto. Modern Mexican pop blends regional with electronic + trap. Corridos tumbados (Peso Pluma era) = trap drums + acoustic guitar + tuba bass.',
    scalarTendency: 'Major-key dominance for ranchera/mariachi. Triple meter (3/4) common — rancheras and waltzes. Boleros use jazz-influenced minor key with extended chords. Modern corridos blend trap minor-pentatonic with traditional melodic ornaments.',
    themes: 'Heartbreak (la pena), pride and dignity (orgullo), family across borders, geography (specific cities — Tijuana, Monterrey, CDMX, Sinaloa), the migrant experience, faith (Virgen de Guadalupe — handle with respect), working-class hustle, fiestas, the corrido tradition (narrative ballad about real events/people).',
    vernacularBank: 'Mexican Spanish: chido (cool), neta (truth, "for real"), órale (alright/wow), wey (dude — informal), no manches (no way), padre (cool — different meaning than "father"), chamba (work), cuate (close friend), ahorita (right now).',
    pejorativeGuard: 'NEVER invoke: sombreros + cactus + serape combo, "speedy gonzales" accent mockery, mariachi as comic decoration, drug-cartel tropes as default Mexican narrative (corridos can address it but with respect for real lives), "fiesta" as the joke, día de los muertos as Halloween costume, "border-crossing" as a joke, frijoles/tacos/tequila as the only references.',
    anchorsByGenre: {
      latin:    ['Vicente Fernández', 'Pedro Infante', 'Alejandro Fernández', 'Lila Downs', 'Café Tacvba'],
      reggaeton:['Becky G', 'Karol G (collab era)'],
      hiphop:   ['Cuco', 'Santa Fe Klan', 'Cartel de Santa', 'Akwid', 'Peso Pluma (corridos tumbados)'],
      pop:      ['Thalía', 'Paulina Rubio', 'Belinda', 'Sofía Reyes', 'Danna Paola'],
      rock:     ['Café Tacvba', 'Maná', 'Caifanes', 'Jaguares', 'Los Tigres del Norte'],
      country:  ['Norteño-pop crossovers — Los Tigres del Norte, Intocable'],
      folk:     ['Lila Downs', 'Eugenia León', 'Natalia Lafourcade'],
      ss:       ['Natalia Lafourcade', 'Carla Morrison', 'Julieta Venegas'],
      jazz:     ['Magos Herrera', 'Eugenio Toussaint']
    },
    visualCues: 'Mexico City rooftops at golden hour, Monterrey industrial skyline, Tijuana border traffic, Oaxaca markets (real, daily, not staged), suburban Guadalajara streets, family kitchens with real food, Sinaloa highways, beach towns out of season. AVOID: sombrero-cactus-serape postcard, day-of-the-dead costume kitsch.'
  },
  jamaica: {
    label: 'Jamaica',
    flag: '🇯🇲',
    vocalMarkers: 'Jamaican Patois — distinct vowel system (Jamaican "ah" vs English "a"), syllabic timing (every syllable carries equal weight), specific intonation patterns. Toasting (rhythmic spoken delivery) is its own technique — predates rap.',
    instruments: 'Reggae: bass + drums first (the "riddim"), one-drop drum pattern, skanking guitar (off-beat upstrokes), Hammond organ. Dancehall: digital riddims (synth bass, programmed drums), heavier 808s in modern. Roots reggae adds horns + percussion (nyabinghi drums for Rasta context).',
    scalarTendency: 'Major-key dominance with bluesy ♭3 in vocals. Reggae chord progressions tend simple (I-IV-V or I-V-IV) — the groove and bass do the heavy lifting. The rhythmic identity is the genre.',
    themes: 'Roots and ancestry (especially Africa as spiritual homeland in Rasta context), social justice and oppression, ganja (used reverently in Rasta context, not as the joke), love and "ones-ness", island life with real working-class detail, neighborhood rivalries, dance and body, music as community.',
    vernacularBank: 'Patois: irie (good/peaceful), bredda (brother), wagwan (what\'s going on), seen (understood), bless up (farewell/blessing), "one love" (NOT a joke phrase — a Rasta affirmation), big up (respect/shout-out), bredren and sistren (community terms).',
    pejorativeGuard: 'NEVER invoke: dreadlocks as decorative (they\'re Rasta sacred), ganja/weed as the punchline, "yeah mon" as casual joke, beach-paradise stereotype only (Jamaicans live working lives), Bob Marley as cartoon, "irie" as filler, fake patois (mockery), reducing Jamaica to ganja + reggae + beach. Rasta imagery (red-gold-green flags, lion of Judah) used decoratively without context — these are religious symbols.',
    anchorsByGenre: {
      reggae:   ['Bob Marley', 'Peter Tosh', 'Burning Spear', 'Toots and the Maytals', 'Damian Marley', 'Chronixx', 'Protoje'],
      dancehall:['Vybz Kartel', 'Popcaan', 'Sean Paul', 'Buju Banton', 'Beenie Man', 'Spice', 'Shenseea'],
      hiphop:   ['Damian Marley', 'Chronixx', 'Koffee'],
      pop:      ['Sean Paul', 'Shaggy', 'Koffee', 'Shenseea'],
      rnb:      ['Lila Iké', 'Jah9', 'Etana'],
      jazz:     ['Monty Alexander'],
      folk:     ['Mento tradition (Stanley Beckford, Jolly Boys)'],
      ss:       ['Koffee (acoustic-reggae crossover)', 'Lila Iké']
    },
    visualCues: 'Kingston neighborhoods (Trench Town treated with respect, not poverty tourism), modern Jamaica (Kingston skyline, not just beaches), recording studios (Tuff Gong, dub plate culture), ganja fields treated soberly when they appear, Jamaican family life. AVOID: postcard-beach-only frame, Bob Marley merch shots, dreadlock decoration without Rasta context.'
  }
};

// Returns the region overlay block for the prompt. Combines with any genre.
// CRITICAL: includes the pejorativeGuard list — these are stereotype tropes
// the model must avoid. Without this, regional overlays slide into caricature.
function buildRegionNote(genre, region) {
  if (!region || region === 'auto' || region === 'none') return '';
  const r = REGION_BIBLE[region];
  if (!r) return '';
  const anchorList = (r.anchorsByGenre && r.anchorsByGenre[genre])
                  || (r.anchorsByGenre && r.anchorsByGenre.pop)
                  || [];
  const anchorLine = anchorList.length
    ? `\nANCHOR ARTISTS (${r.label} × ${genre}): ${anchorList.slice(0, 5).join(', ')}`
    : '';
  return `

🌍 REGIONAL OVERLAY: ${r.flag} ${r.label} — write this song authentically rooted in ${r.label}'s sound, themes, and vernacular.

VOCAL MARKERS: ${r.vocalMarkers}
INSTRUMENTS: ${r.instruments}
HARMONIC/SCALE TENDENCY: ${r.scalarTendency}
THEMES (${r.label}): ${r.themes}
VERNACULAR (use sparingly, only where natural): ${r.vernacularBank}${anchorLine}

⚠️ PEJORATIVE GUARD — DO NOT WRITE STEREOTYPES.
${r.pejorativeGuard}

This regional overlay does not override the primary genre — it FLAVORS it. A "${r.label} × ${genre}" song still follows the genre's structural rules; the region adds vocabulary, instruments, themes, and authentic voice.`;
}

module.exports = { EMOTIONAL_VELOCITY, GENRE_DEFAULT_VELOCITY, buildEmotionalVelocityNote, REGION_BIBLE, buildRegionNote };
