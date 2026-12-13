// SONIQ Brain — Per-genre metaphor palettes and cross-style borrows. (A part of _brain.js, which exports everything.)
const { _normalizeGenreKey } = require('./_brain-adlib-bible');

// ════════════════════════════════════════════════════════════════════════════
// METAPHOR PALETTE — expanding the metaphor surface area per genre (Wave 4l)
// ────────────────────────────────────────────────────────────────────────────
// Pairs with buildMetaphorBalanceNote (the limiter). Where balance prevents
// over-extension of one image, palette EXPANDS the set of images available
// so the model doesn't default to crown/throne/king (hip-hop) or whiskey/
// back-roads (country). Each family carries a SENTIMENT (the feeling) and
// a small set of seed images that all carry that feeling — so the model can
// pick ANY image and still land the same emotional truth.
//
// Sampling: 4 random families per call (out of 7 available per genre) so
// no two generations sample identically. Fresh angles always shown — they
// reframe the obvious-default reading of the genre.
//
// Cross-style borrows: when a fusion is in play, the borrow matrix shows
// images one genre legitimately pulls from another, paired with NOD PATTERNS
// — the rhetorical moves real artists use to acknowledge the cross-pollination
// (Lil Nas X "Old Town Road", Beyoncé "Daddy Lessons", FGL+Nelly "Cruise",
// Sam Hunt "Body Like a Back Road", Bubba Sparxxx "Deliverance", Yelawolf,
// Jelly Roll, Linkin Park, Post Malone). The directive teaches the model
// that signaling the borrow is the craft move; sneaking it reads as inauthentic.
//
// Base palette: hip-hop, country, pop, R&B, rock (highest-traffic genres).
// Add new genres / new families / new borrow pairs over time — the structure
// is expandable by design.
// ════════════════════════════════════════════════════════════════════════════

const GENRE_METAPHOR_PALETTE = {
  hiphop: {
    families: [
      { name: 'Rise / come-up',     sentiment: "climbing into rooms you weren't invited to",      images: ['climbed out the basement', 'attic to penthouse', 'last seat to first row', "understudy turned lead"] },
      { name: 'Territory / turf',   sentiment: "where I'm from is part of who I am",              images: ['my block', 'this side of town', 'the corner that raised me', 'familiar concrete'] },
      { name: 'Witness / presence', sentiment: 'undeniable arrival — the room knows',             images: ['eyes on us', 'whole room turned', 'arrived without asking', 'the air shifted'] },
      { name: 'Craft / grind',      sentiment: 'I earned this in the dark',                        images: ['midnight pages', 'every notebook full', 'first one in last one out', "the years they didn't see"] },
      { name: 'Stakes / weight',    sentiment: 'one shot, real consequences',                      images: ['rent on the line', 'family eating off this', 'no rebound', "one shot I can't miss"] },
      { name: 'Architecture',       sentiment: 'I built this brick by brick',                      images: ['laid the foundation myself', 'blueprint in my head', 'stacked it slow', 'frame before furniture'] },
      { name: 'Time / patience',    sentiment: 'I waited longer than they thought I would',        images: ['planted seeds early', 'patient money', 'slow burn paid off', 'years counted backwards'] }
    ],
    fresh_angles: [
      'rise told sideways through small wins, not red carpets',
      'territory as inherited not conquered',
      'craft as carpentry, not warfare',
      'witness as quiet — the room knows without announcement'
    ]
  },
  country: {
    families: [
      { name: 'Place / home',          sentiment: 'this ground knows me',                       images: ['the porch I never sold', 'two-lane back', 'the road my dad drove', 'kitchen light still on'] },
      { name: 'Time / seasons',        sentiment: 'measured by harvest, not clock',             images: ['between the harvests', 'first light, last light', 'the quiet hour', 'before the frost'] },
      { name: 'Work / hands',          sentiment: 'my body is my receipts',                     images: ['blisters earned honest', 'fence I mended twice', 'calluses tell time', 'wrench and a rag'] },
      { name: 'Memory / lineage',      sentiment: 'I carry who came before',                    images: ['granddaddy used to say', "mama's kitchen song", 'the way we always done it', 'his hat still on the hook'] },
      { name: 'Open road / departure', sentiment: 'leaving without leaving for good',           images: ['gravel under tires', 'taillights getting smaller', 'one bag and a tank', 'horizon picked me'] },
      { name: 'Faith / weight',        sentiment: 'something bigger holds the wheel',           images: ['Sunday morning steady', 'a prayer I never finished', 'kneeling at the bedside', 'the cross above the door'] },
      { name: 'Heartbreak as wear',    sentiment: 'love left a mark like weather',              images: ['worn boots', 'faded jeans', "the truck that won't start cold", 'creak in the floor where she stood'] }
    ],
    fresh_angles: [
      'place as a verb — "I am from here" is a thing I do, not a thing I say',
      "time told through what's mended, not what's new",
      'memory carried in tools, not photos',
      'heartbreak measured in season changes'
    ]
  },
  pop: {
    families: [
      { name: 'Bright lights / spectacle', sentiment: 'this moment is luminous',              images: ['neon on the wet street', 'strobe in my eyes', 'glowing under the lamp', 'spotlight found us'] },
      { name: 'Sky / weather',             sentiment: 'the world matched the feeling',        images: ['summer rain on glass', 'golden hour skin', 'blue hour silhouette', 'sky cracked open'] },
      { name: 'Now / right here',          sentiment: 'this minute, no other',                images: ['save the clock', 'this exact breath', 'right here, right now', 'the second it landed'] },
      { name: 'Movement / dance',          sentiment: 'my body knew before my mouth',         images: ["can't stand still", 'hands up', 'the floor moved', 'hips before words'] },
      { name: 'Connection / chase',        sentiment: 'one face, one room, one decision',     images: ['caught your eyes across', 'walked through the song', 'all I see is you', 'the moment we knew'] },
      { name: 'Risk / leap',               sentiment: 'I chose the cliff',                    images: ['no parachute', 'eyes closed jump', 'all in or out', 'past the safe edge'] },
      { name: 'Aftermath / silence',       sentiment: "the room knows what the words don't",  images: ['half a bed', "the song that won't", 'still wearing your', 'the silence after'] }
    ],
    fresh_angles: [
      'bright lights as backdrop, not subject — the lights are watching, not us',
      'now as everything we have, nothing more',
      'movement before language — the body is the truth',
      'aftermath as the real song; the moment is just the prelude'
    ]
  },
  rnb: {
    families: [
      { name: 'Touch / skin',           sentiment: 'the body remembers what the mind forgets', images: ['fingers through', 'hand against', 'soft on the back of', 'the warm of you'] },
      { name: 'Night / candlelight',    sentiment: 'the hour belongs to us',                    images: ['lights low and lower', 'after midnight quiet', 'the hour where things get said', 'shadow on the wall'] },
      { name: 'Honey / sweetness',      sentiment: 'slow, easy, nothing rushed',                images: ['sweet on you', 'smooth as the pour', 'easy like the song', 'slow burn morning'] },
      { name: 'Heat / fever',           sentiment: "I can't cool down",                         images: ['burn between us', "fever I can't shake", 'temperature rising', 'the heat under skin'] },
      { name: 'Devotion / promise',     sentiment: 'lock and key, no others',                   images: ['only you on repeat', 'lock and key', 'every single time', 'all of me, all of it'] },
      { name: 'Memory / ghost',         sentiment: 'the room still has you in it',              images: ['your scent on the pillow', 'the bed remembers', 'where you stood last', 'the echo in the room'] },
      { name: 'Voice / call',           sentiment: 'I want to be heard by you',                 images: ['call my name', 'whisper on the line', 'speak it slow', 'your voice in my chest'] }
    ],
    fresh_angles: [
      'touch as language, not preamble',
      'night as the only honest hour',
      'devotion told through small loyalties, not grand gestures',
      'memory as physical residue — the room, not the photograph'
    ]
  },
  rock: {
    families: [
      { name: 'Highway / engine',     sentiment: 'forward motion is the cure',                                 images: ['eight cylinders running', 'gasoline in my veins', 'the engine knows the way', 'open road wide'] },
      { name: 'Storm / weather',      sentiment: 'I am the storm in the room',                                 images: ['thunder in my chest', 'lightning struck once', 'wildfire breath', 'storm front coming through'] },
      { name: 'Wreckage / ruin',      sentiment: "I survived something that should've killed me",              images: ['ash on my hands', 'the fire we lit', 'broken glass underfoot', 'standing in the ruins'] },
      { name: 'Chains / freedom',     sentiment: 'I refuse to be held',                                         images: ['off the leash', 'broke the chain', 'no walls hold me', 'untethered run'] },
      { name: 'War / battlefield',    sentiment: 'every day is a fight I chose',                                images: ['the line we hold', 'march through the front', 'the wound I named', 'battle by daylight'] },
      { name: 'Ghost / haunting',     sentiment: "I carry voices that aren't mine",                             images: ['voices in the dark', 'the ghost of who I was', 'follows me down stairs', "can't shake the room"] },
      { name: 'Anthem / unity',       sentiment: 'we are larger than us',                                       images: ['raise your hand', 'the choir behind me', 'we stand the line', 'a thousand voices one'] }
    ],
    fresh_angles: [
      'engine as autonomic — the body keeps moving when the mind quits',
      'wreckage as evidence of survival, not destruction',
      'haunting as honest company',
      'anthem as the room finishing your sentence'
    ]
  },
  // ── Wave 4m: tier-2 genres ──────────────────────────────────────────────
  jazz: {
    families: [
      { name: 'Smoke / haze',          sentiment: 'the air in the room is part of the song',     images: ['half-light at the bar', 'smoke curls slow', 'blue glow on glass', 'the room dim and breathing'] },
      { name: 'After-hours',           sentiment: 'the songs you write after closing time',      images: ['last set just for me', 'two-am still going', 'the kit running with the room empty', 'the night extending'] },
      { name: 'Conversation',          sentiment: 'every solo is asking and answering',          images: ['the horn asks back', 'bass walks the question', 'piano waits then answers', 'mid-sentence with each other'] },
      { name: 'Improvisation',         sentiment: 'I find the line as I walk it',                images: ['no chart tonight', 'lean into the unknown', "the next note isn't written", 'walking off the page'] },
      { name: 'Blue notes',            sentiment: 'the truth lives between two notes',           images: ['bent the third', 'sad without naming it', 'the gap that hurts', 'half a step shy of right'] },
      { name: 'Lineage / ancestors',   sentiment: 'my horn carries the dead',                    images: ['Coltrane on the wall', 'the standard I learned at fifteen', 'his solo I steal nightly', 'Mingus before words'] },
      { name: 'Cool / restraint',      sentiment: 'less is more, said better',                   images: ['the rest is the song', 'hold the silence', 'say less, mean more', 'leave the breath'] }
    ],
    fresh_angles: [
      'improvisation as honesty, not flourish',
      'silence as instrument',
      'lineage as living conversation, not museum',
      "cool told through what you don't play"
    ]
  },
  edm: {
    families: [
      { name: 'The build',             sentiment: 'tension as a held breath',                    images: ['the lift before flight', 'a rope pulled tight', 'the climb', 'breath drawing in'] },
      { name: 'The drop',              sentiment: 'gravity finally wins',                        images: ['the floor opens', 'the world lets go', 'gravity meets us', 'the sky drops in'] },
      { name: 'Lights / lasers',       sentiment: 'light makes the room bigger than it is',      images: ['a thousand suns', 'beams cutting dark', 'light made solid', 'the room turns into stars'] },
      { name: 'Pulse / sync',          sentiment: 'hearts running on the same code',             images: ['your heart in my chest', 'one beat owns the room', 'sync at 128', 'the kick is my pulse'] },
      { name: 'Crowd / oneness',       sentiment: 'the many become one body',                    images: ['ten thousand hands', 'we breathe as one', 'lost in the many', 'a single body the size of a stadium'] },
      { name: 'Dawn',                  sentiment: 'the night transforms instead of dying',       images: ['first light through smoke', 'the day arrives uninvited', 'sky going pink', 'the night becoming morning'] },
      { name: 'Loop / eternal',        sentiment: 'this moment will never quite end',            images: ['round again', 'no exit from this', 'time spirals', 'we live in this hour'] }
    ],
    fresh_angles: [
      'the drop as collapse-into-grace, not impact',
      'crowd as a single body, not a crowd',
      'repetition as devotion, not redundancy',
      'dawn as the song refusing to end'
    ]
  },
  latin: {
    families: [
      { name: 'Familia',               sentiment: 'blood is the architecture',                   images: ["abuela's hands", 'primos around the table', 'the way we always have', 'the names that come back'] },
      { name: 'Calle',                 sentiment: 'the street raised me',                        images: ['the corner where', 'el barrio', 'the noise that made me', 'the city in my walk'] },
      { name: 'Sabor',                 sentiment: 'nothing here is bland',                       images: ['salt and lime', 'spice in everything', "flavor that won't quit", 'the taste of home'] },
      { name: 'Fuego',                 sentiment: 'I am warm-blooded by inheritance',            images: ['burning in my chest', 'fire that built us', 'fuego adentro', 'never cold inside'] },
      { name: 'Ritmo',                 sentiment: 'my body knows before my mouth',               images: ['clave in my bones', 'hands clapping ahead of words', 'the body is the count', 'rhythm older than language'] },
      { name: 'Alma',                  sentiment: "I carry voices that aren't only mine",        images: ['the song my abuela sang', 'what I carry inside', 'soul speaks first', 'voices in my chest'] },
      { name: 'Baile',                 sentiment: 'dance is how we remember',                    images: ['feet that know the way', 'salsa on the floor', 'hips tell the story', 'the dance my parents did'] }
    ],
    fresh_angles: [
      'familia as the architecture of identity',
      'calle as a teacher, not a setting',
      'ritmo as language older than words',
      'baile as collective memory'
    ]
  },
  afrobeats: {
    families: [
      { name: 'Continent / land',      sentiment: 'the soil knew me first',                      images: ['red dirt', 'the soil that knew me', 'mother continent', 'land that calls back'] },
      { name: 'Ancestors',             sentiment: 'those before me are not behind me',           images: ['names in my blood', 'voices I inherited', 'walking beside me always', 'lineage at the shoulder'] },
      { name: 'Motion',                sentiment: 'stillness is a foreign concept',              images: ['body knows', 'never still', 'motion is life', 'always moving even at rest'] },
      { name: 'Sun / heat',            sentiment: 'heat shaped who we are',                      images: ['the sun on backs', 'gold heat', 'sun built us slow', 'heat in the marrow'] },
      { name: 'Ocean / coast',         sentiment: 'salt water in the family line',               images: ['Atlantic in my chest', 'salt water memory', 'the tide that returns', 'the coast in me'] },
      { name: 'Joy as resistance',     sentiment: 'laughter is the heaviest medicine',           images: ['laughing through', 'dance is defiance', 'joy that carries weight', 'we laugh because we must'] },
      { name: 'Pidgin / tongue',       sentiment: 'my language is its own architecture',         images: ['the way we talk', 'words only we know', 'slang as code', 'pidgin in my pocket'] }
    ],
    fresh_angles: [
      'ancestors as present tense, not past',
      'motion as identity, not transit',
      'joy as the heaviest medicine',
      'pidgin as private architecture'
    ]
  },
  kpop: {
    families: [
      { name: 'Group / chorus',        sentiment: 'we move as one body',                          images: ['eight hearts one beat', 'no one alone', 'we move as one', 'the group is the singer'] },
      { name: 'Concept / persona',     sentiment: 'the version of me you see is also true',       images: ['the role I built', 'this version of me', 'the era I am now', 'masks that are also faces'] },
      { name: 'Code-switching',        sentiment: 'my language is two languages',                 images: ['Korean to English mid-bar', 'the word between languages', 'half-light tongue', 'switching like switching rooms'] },
      { name: 'Neon future',           sentiment: 'tomorrow has already arrived',                 images: ['glass towers', 'neon brighter than morning', 'the city as spaceship', 'tomorrow is now'] },
      { name: 'Transformation',        sentiment: 'shedding is part of being',                    images: ['shedding skin', 'the new I', 'this version replaces the last', 'I am iterating'] },
      { name: 'Fan / connection',      sentiment: 'love can travel oceans',                       images: ['eyes from across the world', 'love at distance', 'the bridge of devotion', 'a stranger who knows me'] },
      { name: 'Discipline',            sentiment: 'the body is a long-term project',              images: ['the practice room', 'ten thousand hours', 'the body as instrument', 'discipline is devotion'] }
    ],
    fresh_angles: [
      'concept as honest performance, not mask',
      'code-switching as native, not bilingual',
      'transformation as iteration, not erasure',
      'fan-bond as the third voice in the song'
    ]
  },
  metal: {
    families: [
      { name: 'Forge / steel',         sentiment: 'I was made through heat',                      images: ['hammer on anvil', 'fire-hardened', 'tempered blade', 'the metal in me'] },
      { name: 'Rage / fury',           sentiment: 'anger as clarity',                             images: ['storm in my chest', 'blood boiling clean', 'the volcano coming', 'fury that sees'] },
      { name: 'Ancient / mythic',      sentiment: 'the old truths are still true',                images: ['old gods', 'the dark before light', 'runes carved deep', 'the world before words'] },
      { name: 'Forest / dark',         sentiment: 'the dark holds knowledge',                     images: ['pines that hide', 'the wood at midnight', 'the trees know', 'shadow that watches'] },
      { name: 'Blood / oath',          sentiment: 'I am sworn to this',                           images: ['sworn in blood', 'the wound that binds', 'my line and theirs', 'oath stronger than skin'] },
      { name: 'Chains / breaking',     sentiment: 'I am tearing what holds me',                   images: ['links breaking', 'iron giving way', 'the prison I tore', 'broke the cage'] },
      { name: 'Hubris / godhood',      sentiment: 'I refuse the limits set for me',               images: ['too close to the sun', 'the throne I claimed', 'defiance of heaven', 'I am my own god'] }
    ],
    fresh_angles: [
      'forge as creation through heat, not destruction',
      'ancient as the truth modernity forgot',
      'rage as clarity, not chaos',
      'godhood as the cost of honesty'
    ]
  }
};

const CROSS_STYLE_METAPHOR_BORROWS = {
  'country<-hiphop': {
    images: ['the come-up', 'the grind', 'in my bag', 'the run', 'the trap', 'secured the bag'],
    nod_patterns: [
      'name the borrow: "they call it [hiphop term] in the city, I just call it [country reframe]"',
      'split the lineage: "country boy with a [hiphop term] heart"',
      'place the energy: "[hiphop term] energy on a [country setting]"'
    ],
    lineage: 'Lil Nas X "Old Town Road", Florida Georgia Line + Nelly "Cruise", Jelly Roll, Yelawolf, Bubba Sparxxx "Deliverance", Cowboy Troy'
  },
  'hiphop<-country': {
    images: ['back roads', 'front porch', "the dirt I'm from", 'tailgates', 'pickup truck', 'the creek bed'],
    nod_patterns: [
      'name the borrow: "I came up like Compton in a cornfield"',
      'split the lineage: "city heart, country bones"',
      'place the energy: "block-tested with [country setting] roots"'
    ],
    lineage: 'Bubba Sparxxx, Yelawolf, Big K.R.I.T., Nappy Roots (rural blue-collar hip-hop lineage)'
  },
  'pop<-hiphop': {
    images: ['in my bag', 'main character', 'secured', 'the energy', 'the vibe', 'the run'],
    nod_patterns: [
      'name the borrow: "borrowed the slang, kept the meaning"',
      'place the energy: "[hiphop term] energy at the dinner party"',
      'split the lineage: "pop song with [hiphop term] under the polish"'
    ],
    lineage: 'Post Malone (entire catalog), Olivia Rodrigo, Doja Cat, Lizzo, Lewis Capaldi (vocab pulls)'
  },
  'pop<-rnb': {
    images: ['lock and key', 'slow burn', 'the way you', 'all of me', 'honey-slow'],
    nod_patterns: [
      'name the borrow: "this is the slow part of the night"',
      'split the lineage: "pop melody with R&B in the verses"'
    ],
    lineage: 'Bruno Mars (entire approach), Justin Timberlake, The Weeknd (pop-side albums), Dua Lipa "Levitating"'
  },
  'rock<-hiphop': {
    images: ['the come-up', 'in my bag', 'the run', 'gang gang', 'real ones'],
    nod_patterns: [
      'name the borrow: "rock kid raised on [hiphop reference]"',
      'place the energy: "the come-up sounds different over a guitar"',
      'split the lineage: "amps and ad-libs, same hunger"'
    ],
    lineage: 'Linkin Park, Limp Bizkit, Rage Against the Machine; modern: Machine Gun Kelly, Yungblud, KennyHoopla'
  },
  'country<-rnb': {
    images: ['slow burn', 'the way you', 'lock and key', 'late night call', 'honey'],
    nod_patterns: [
      'split the lineage: "country song that moves like an R&B verse"',
      'place the energy: "honey on a back road"'
    ],
    lineage: 'Sam Hunt "Body Like a Back Road", Beyoncé "Daddy Lessons", Kane Brown, Mickey Guyton'
  },
  // ── Wave 4m: tier-2 cross-style pairs ─────────────────────────────────────
  'jazz<-hiphop': {
    images: ['the loop', 'the sample', 'the bar', 'in my bag', 'the run'],
    nod_patterns: [
      'name the borrow: "Coltrane meeting Madlib"',
      'place the energy: "[hiphop term] over a Rhodes"',
      'split the lineage: "blue notes with bars under them"'
    ],
    lineage: 'Robert Glasper Experiment, Madlib (Madvillainy fusion), BADBADNOTGOOD, Common "Like Water for Chocolate", Kendrick Lamar "To Pimp a Butterfly" (jazz-rap canon)'
  },
  'hiphop<-jazz': {
    images: ['blue notes', 'walking bass', 'the changes', 'modal', 'the standard'],
    nod_patterns: [
      'name the borrow: "this is the standard, my version"',
      'split the lineage: "Tribe before me, Coltrane before them"',
      'place the energy: "blue notes under bars"'
    ],
    lineage: 'A Tribe Called Quest, J Dilla, Madlib, Robert Glasper Experiment, Kendrick Lamar TPAB, Joey Bada$$, Digable Planets'
  },
  'latin<-hiphop': {
    images: ['the trap', 'in my bag', 'the run', 'the come-up', 'the energy', 'gang'],
    nod_patterns: [
      'name the borrow: "trap latino is just barrio plus 808s"',
      'split the lineage: "block in two languages"',
      'place the energy: "Spanish bars over trap drums"'
    ],
    lineage: 'Bad Bunny, Anuel AA, Ozuna, J Balvin, Cardi B (bilingual lineage), Daddy Yankee (foundational), Tego Calderón'
  },
  'kpop<-hiphop': {
    images: ['the bag', 'the come-up', 'the run', 'real ones', 'the bars', 'gang'],
    nod_patterns: [
      'name the borrow: "Korean to English to Korean, all in the same bar"',
      'place the energy: "[hiphop term] over a synth-pop drop"',
      'split the lineage: "Seoul rap-line trained on Brooklyn"'
    ],
    lineage: 'Suga / Agust D, RM, J-Hope, Stray Kids 3racha, Epik High, KARD rap-line, Lee Hi'
  },
  'afrobeats<-hiphop': {
    images: ['the drip', 'the run', 'in my bag', 'the energy', 'the wave'],
    nod_patterns: [
      'name the borrow: "lagos to London to Brooklyn, same energy"',
      'place the energy: "[hiphop term] over an afrobeats pocket"',
      'split the lineage: "amapiano percussion with trap cadence"'
    ],
    lineage: 'Burna Boy, Wizkid (vocab pulls), Rema, Tems, Asake, Nasty C; UK drill: Pop Smoke (Caribbean roots), Fivio Foreign'
  },
  'metal<-hiphop': {
    images: ['the bag', 'the come-up', 'real ones', 'gang', 'the run'],
    nod_patterns: [
      'name the borrow: "rap kid raised on metal, metal kid raised on rap"',
      'place the energy: "[hiphop term] over downtuned guitars"',
      'split the lineage: "amps and ad-libs, same hunger"'
    ],
    lineage: 'Limp Bizkit, Linkin Park (Mike Shinoda lineage), Korn, Rage Against the Machine, Body Count (Ice-T), Kid Rock; modern: Bring Me the Horizon, Bad Wolves, Code Orange'
  }
};

function _metaPaletteSample(c) {
  const { palette } = c;

  // Sample 4 random families (Fisher-Yates) so each generation differs.
  const families = palette.families.slice();
  for (let i = families.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = families[i]; families[i] = families[j]; families[j] = tmp;
  }
  const sampled = families.slice(0, Math.min(4, families.length));
  return { sampled };
}

function _metaPaletteBorrows(c) {
  const { fusionGenre, norm } = c;

  // Cross-style borrow section. Lucky-style fusions arrive with a fixed key
  // order (e.g. FUSION_DATA stores "Hip-Hop+Metal", not "Metal+Hip-Hop"), so
  // we try BOTH directions — `genre<-fusion` first (preferred direction), then
  // `fusion<-genre` as fallback. The cross-pollination story is the same
  // either way for most pairs; only the heading flips to match what we found.
  let borrowSection = '';
  if (fusionGenre) {
    const fusionNorm = _normalizeGenreKey(fusionGenre);
    if (fusionNorm && fusionNorm !== norm) {
      const fwdKey = norm + '<-' + fusionNorm;
      const revKey = fusionNorm + '<-' + norm;
      const borrow = CROSS_STYLE_METAPHOR_BORROWS[fwdKey] || CROSS_STYLE_METAPHOR_BORROWS[revKey];
      if (borrow) {
        const matchedFwd = !!CROSS_STYLE_METAPHOR_BORROWS[fwdKey];
        const headFrom = matchedFwd ? norm : fusionNorm;
        const headTo   = matchedFwd ? fusionNorm : norm;
        borrowSection = '\n\nCROSS-STYLE BORROW (' + headFrom + ' pulling from ' + headTo + '):\n' +
          'Borrowable images: ' + borrow.images.join(' · ') + '\n' +
          'Lineage: ' + borrow.lineage + '\n' +
          'NOD PATTERNS — when you use a borrowed image, NAME the borrow. Don\'t sneak it. Real artists who cross lanes signal the cross — that\'s the craft move:\n' +
          borrow.nod_patterns.map(function (p) { return '  • ' + p; }).join('\n');
      }
    }
  }
  return { borrowSection };
}

function buildMetaphorPaletteNote(genre, fusionGenre) {
  const norm = _normalizeGenreKey(genre);
  const palette = GENRE_METAPHOR_PALETTE[norm];
  if (!palette) return '';
  const c = { genre, fusionGenre, norm, palette };
  Object.assign(c, _metaPaletteSample(c));
  Object.assign(c, _metaPaletteBorrows(c));
  const { sampled, borrowSection } = c;
  return '\n\n🎨 METAPHOR PALETTE — expand the surface area beyond obvious defaults:\n\n' +
    'Each family carries a SENTIMENT (the feeling). ANY image from a family lands the same emotional truth — so VARY the surface across the verse instead of mining one image. These are seeds, not requirements; expand them with your own images that share the sentiment.\n\n' +
    sampled.map(function (f) {
      return '• **' + f.name + '** — feels like: "' + f.sentiment + '"\n  Seeds: ' + f.images.join(' · ');
    }).join('\n\n') +
    '\n\nFRESH ANGLES (reframe the obvious-default reading of this genre — pick at least one to lean into):\n' +
    palette.fresh_angles.map(function (a) { return '• ' + a; }).join('\n') +
    borrowSection;
}

module.exports = { GENRE_METAPHOR_PALETTE, CROSS_STYLE_METAPHOR_BORROWS, buildMetaphorPaletteNote };
