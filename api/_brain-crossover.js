// SONIQ Brain — Genre substyle lists, crossover taxonomy and Suno tag artist scrub. (A part of _brain.js, which exports everything.)
const { _normalizeGenreKey } = require('./_brain-adlib-bible');

// ═════════════════════════════════════════════════════════════════════════════
// GENRE_SUBSTYLE_LISTS — server mirror of public/index.html SUBSTYLES dict.
// Used by buildLuckyPrompt to auto-pick a genre-appropriate substyle when the
// fusion's primary or secondary genre has substyle coverage. Keys are the
// normalised genre IDs (lowercase, matching _FUSION_KEY_MAP output).
// Only includes genres with SUBSTYLE_NOTES coverage so the auto-pick lands
// in a directive the LLM can act on.
// ═════════════════════════════════════════════════════════════════════════════
const GENRE_SUBSTYLE_LISTS = {
  hiphop:    ['Trap','Boom Bap','Lyrical/Conscious','Drill','Ambient Drill','Melodic Rap','Old School','G-Funk','Bay Area','Down South','Crunk','Chopped & Screwed','East Coast','Midwest','Cloud Rap','Phonk','Pop-Rap Crossover','Pop-Rap Rock'],
  metal:     ['Classic Metal','Nu-Metal','Metalcore','Thrash','Death Metal','Black Metal','Doom Metal','Power Metal','Symphonic Metal','Progressive Metal','Djent','Melodic Death Metal','Screamo','Avant-Garde Metal','Lo-Fi Metal'],
  altrock:   ['Shoegaze','Post-Punk','Grunge','Indie Rock','Lo-Fi','Art Rock','Emo','Math Rock','Post-Grunge','Adult Alt-Rock','Reggae-Rock'],
  punk:      ['Classic Punk','Pop-Punk','Post-Punk','Hardcore','Ska-Punk','Anti-Folk'],
  blues:     ['Chicago Blues','Delta Blues','Texas Blues','Jump Blues','Soul Blues'],
  reggae:    ['Roots Reggae','Dancehall','Ska','Rocksteady','Dub','Lovers Rock'],
  jazz:      ['Bebop','Cool Jazz','Hard Bop','Modal Jazz','Free Jazz','Jazz Fusion','Smooth Jazz','Vocal Jazz','Big Band / Swing','Gypsy Jazz','Soul Jazz / Acid Jazz','Nu-Jazz'],
  rnb:       ['Motown Soul','Stax / Memphis Soul','Philadelphia Soul','Quiet Storm','New Jack Swing','Contemporary R&B','Alt R&B / PBR&B','Trap-Soul','Classic Funk','P-Funk','Minneapolis Funk','Funk Rock','Boogie / Post-Disco','Modern Funk','Afro-Funk'],
  pop:       ['Synth-Pop','Teen-Pop','Dance-Pop','Indie-Pop','Bedroom Pop','Hyper-Pop','Pop Ballad','Pop-Rap Crossover','Pop Rock','Disco-Pop Revival'],
  edm:       ['House','Deep House','Tech House','Techno','Trance','Drum & Bass','Dubstep','Future Bass','EDM Festival / Big Room','Garage / 2-Step','Hardstyle','Ambient / IDM','Liminal Ambient'],
  folk:      ['Traditional Folk','Folk Revival','Contemporary Folk','Indie Folk','Folk Rock','Anti-Folk','Celtic / Irish Folk','Bluegrass Folk','Murder Ballad / Dark Folk','Folk Punk','Goblincore Folk'],
  country:   ['Outlaw Country','Bakersfield','Nashville Pop','Americana','Bluegrass','Bro-Country','Alt-Country','Texas / Red Dirt','Classic Honky-Tonk','Country Gospel','Country Rap','Country Blues','Synthwave Country','Lo-Fi Country','Cowpunk','Trap-Soul Country','Phonk Country'],
  kpop:      ['Girl Group','Boy Group','K-Pop Ballad','Dance Pop','Dark Concept','Bubblegum','Hip-Hop K-Pop','R&B K-Pop'],
  latin:     ['Salsa','Bachata','Cumbia','Bossa Nova','Latin Pop','Latin Jazz','Mariachi','Vapor Cumbia','Cumbia Phonk','Slowed Sertanejo'],
  reggaeton: ['Perreo Clásico','Trap Latino','Reggaeton Romántico','Urbano Latino','Dembow Puro','Reggaeton Pop'],
  neosoul:   ['Classic Neo-Soul','Hip-Hop Neo-Soul','Neo-Soul Ballad','Afro-Soul','Jazz-Soul','Lo-Fi Soul','Psychedelic Soul','Gospel Soul']
};

// ═════════════════════════════════════════════════════════════════════════════
// CROSSOVER_TAXONOMY — the universal vocabulary of [] brackets, () ad-libs,
// rhyme schemes, and fusion-DNA shared across all genres in the system.
//
// Used by buildCrossoverNote() to surface the natural meeting points between
// any two genres in a fusion. When Lucky pairs Nu-Metal × Adult Alt-Rock, both
// share [Clean Belted] chorus + opposing vocal registers — the LLM gets that
// shared anchor explicitly instead of having to infer it.
//
// Each map's values are normalised genre IDs OR substyle IDs. A genre's
// substyle membership is implicit via SUBSTYLE_NOTES — this taxonomy abstracts
// the WHERE-IT-FIRES question without requiring per-substyle lookups at every
// site that asks "what do these two genres share?".
// ═════════════════════════════════════════════════════════════════════════════
const CROSSOVER_TAXONOMY = {
  // [] brackets: tag → genres where it fires (universal vocal-direction tags
  // appear in many genres; specialised tags like [Wobble Bass] are narrow)
  brackets: {
    // VOCAL DIRECTION (most universal)
    '[Clean Belted]':       ['pop','rock','metal','rnb','gospel','country','folk','jazz','altrock','kpop','punk'],
    '[Whispered]':          ['rnb','altrock','folk','jazz','pop','metal','hiphop','neosoul'],
    '[Falsetto]':           ['rnb','pop','altrock','folk','soul','rock','metal','funk','neosoul'],
    '[Spoken]':             ['hiphop','rnb','altrock','folk','jazz','country','metal','funk'],
    '[Operatic]':           ['metal','jazz','classical','symphonic'],
    '[Half-Rapped]':        ['hiphop','altrock','metal','rnb','pop','reggaeton','reggae'],
    '[Rapped]':             ['hiphop','metal-numetal','altrock','reggae','funk-rock','rnb-newjackswing'],
    '[Mid Scream]':         ['metal','punk','altrock','metalcore'],
    '[Fry Scream]':         ['metal-screamo','metal-metalcore','metal-deathmetal'],
    '[Low Growl]':          ['metal-deathmetal','metal-melodicdeath','metal-doom-deathdoom'],
    '[High Scream]':        ['metal-blackmetal','metal-screamo'],
    '[Vocal Character Switch]': ['metal-avantgarde'],
    '[Pig Squeal]':         ['metal-deathmetal'],

    // TEXTURE / STRUCTURE
    '[Build]':              ['edm','pop-dance','rock','metalcore','dubstep','trance'],
    '[Drop]':               ['edm','dubstep','future-bass','dance-pop','hardstyle','drum-and-bass'],
    '[Half-Time]':          ['hiphop-trap','metal-numetal','rnb','pop-rap','dubstep','drum-and-bass'],
    '[Breakdown]':          ['metal','metalcore','screamo','funk','dubstep','hardcore'],
    '[Modulation Up +1]':   ['pop','rnb','gospel','jazz-vocaljazz','teen-pop','country','pop-ballad'],
    '[A Cappella]':         ['gospel','rnb','folk','jazz','soul','indie','altrock'],
    '[Beat Switch]':        ['hiphop','pop-rap','rnb','indie-pop','nu-jazz'],
    '[Modal Vamp]':         ['modal-jazz','funk','afro-funk','rock-prog','psychedelic'],
    '[Walking Bass]':       ['jazz','blues','swing','folk-bluegrass','rockabilly','country'],
    '[4-on-the-Floor]':     ['edm','disco-pop','dance-pop','house','techno','boogie-postdisco'],
    '[Reese Bass]':         ['drum-and-bass','dubstep'],
    '[Wobble Bass]':        ['dubstep'],
    '[La Pompe]':           ['gypsy-jazz'],
    '[Slap Bass]':          ['funk','funk-rock','disco','jazz-fusion','minneapolis-funk','modern-funk'],

    // INSTRUMENT SIGNATURES
    '[Mute Trumpet]':       ['cool-jazz','vocal-jazz','smooth-jazz'],
    '[Tremolo Picking]':    ['metal-deathmetal','metal-blackmetal','metal-melodicdeath'],
    '[7-string Chug]':      ['metal-metalcore','metal-djent','metal-numetal'],
    '[Hammond Organ]':      ['rnb','jazz-hardbop','jazz-soulacid','blues','rock','funk','gospel'],
    '[Talking Drum]':       ['afro-funk','afrobeats'],
    '[Bodhrán]':            ['celtic-folk'],
    '[Fiddle Solo]':        ['bluegrass','celtic-folk','country','folk','folk-rock'],
    '[Banjo Roll]':         ['bluegrass','traditional-folk','country','folk-revival'],
    '[Pedal Steel]':        ['country','altcountry','folk-leaning','adult-alt-rock'],
    '[String Sweep]':       ['motown','philadelphia-soul','disco-pop','pop-ballad','adult-alt-rock','symphonic-metal'],
    '[Talk-Box]':           ['p-funk','minneapolis-funk','rap-g-funk'],
    '[DJ Scratch]':         ['hiphop','metal-numetal','funk-rock','new-jack-swing','pop-rap-rock'],
    '[Vocoder]':            ['p-funk','jazz-fusion','disco-pop','synth-pop','hyper-pop','boogie'],

    // COLLABORATION & SAMPLE SIGNATURES (Wave 4a)
    // [Featured Vocalist] — the canonical "different singer takes the chorus"
    // architecture. Eminem×Dido (Stan), Jay-Z×Alicia Keys (Empire State of
    // Mind), T.I.×Rihanna (Live Your Life), Linkin Park×Jay-Z (Numb/Encore),
    // Gym Class Heroes×Patrick Stump (Cupid's Chokehold), GCH×Adam Levine
    // (Stereo Hearts), GCH×Ryan Tedder (The Fighter), Travis Scott×guest hooks.
    '[Featured Vocalist]':  ['hiphop','pop-rap','metal-numetal','rnb','pop','pop-rap-rock','gospel','reggaeton','jazz-fusion','funk-rock'],
    // [Sample Hook] — the "chorus melody is a famous sample" architecture.
    // Cupid's Chokehold (Supertramp Breakfast in America), Kanye whole catalog,
    // J. Cole Work Out (Paula Abdul), Saweetie Best Friend, Daft Punk One More
    // Time (samples), most pop-rap, Wu-Tang sample-flips, modern-funk sample
    // revival.
    '[Sample Hook]':        ['hiphop','pop-rap','pop-rap-rock','nu-jazz','p-funk','modern-funk','soul-jazz-acid-jazz','house']
  },

  // () ad-libs: vocab → where it fires + cultural source. Universal ad-libs
  // ("yeah", "uh") work everywhere; signature ad-libs are genre-tagged.
  adlibs: {
    '(yeah)':                'UNIVERSAL — energy filler in every genre',
    '(uh)':                  'hiphop, rap-rock, nu-metal, modern-funk, contemporary-rnb',
    '(woo!)':                'hiphop-trap (Travis Scott), pop, rock, hardstyle, festival-edm',
    '(skrt)':                'hiphop-trap signature',
    '(c\'mon)':              'soul, funk, rock, hiphop, gospel',
    '(let\'s go)':           'hiphop, edm, rock, pop-punk, hardcore',
    '(WHOA-OH-OH)':          'classic-metal, power-metal, pop-punk, folk-punk, festival-edm',
    '(BLEGH)':               'metalcore, screamo, deathcore signature',
    '(yodel-AY-EE)':         'bluegrass, country (mountain holler)',
    '(too-ra-loo-ra)':       'celtic-irish-folk pub-singalong',
    '(amen)':                'gospel, hard-bop, soul-jazz, blues',
    '(hit me!)':             'classic-funk James Brown signature',
    '(make my funk the P-Funk)': 'p-funk Clinton signature',
    '(eh-eh-eh)':            'afro-funk Yoruba sustained',
    '(¡eso!)':               'reggae-rock Spanish, salsa, latin-jazz, latin',
    '(la-la-la)':            'pop, folk, indie, adult-alt outro singalong',
    '(na-na-na)':            'pop-punk MCR Black Parade, indie-pop',
    '(scat: doo-be-doo)':    'jazz vocal-jazz, big-band, bebop',
    '(MC tag)':              'edm-garage, edm-dnb, hiphop, drum-and-bass',
    '(rewind!)':             'reggae, drum-and-bass, garage',
    '(mercy!)':              'stax-memphis-soul, hard-bop, gospel, blues',
    '(SHUT UP!)':            'metal-numetal breakdown',
    '(WAKE UP!)':            'metal-avantgarde SOAD signature',
    '(ooh-wah-ah-ah)':       'metal-numetal Disturbed signature',
    '(have mercy)':          'stax-memphis-soul, gospel',
    '(turn off the lights)': 'philadelphia-soul Teddy Pendergrass',
    '(dearly beloved)':      'minneapolis-funk Prince spoken-tag',
    '(blow!)':               'jazz, hard-bop, soul-jazz, big-band trade-call',
    '(swing it!)':           'big-band, swing-era',
    '(B3!)':                 'soul-jazz, hard-bop, hammond-organ-funk',
    '(get down)':            'funk, disco, boogie-postdisco',
    '(festival!)':           'edm-bigroom, festival-edm',
    '(BASS!)':               'dubstep, dnb',
    '(make it bounce)':      'edm-garage, edm-tech-house',
    '(I.T.T.)':              'afro-funk Fela political-chant signature',
    '(suffering and smiling)':'afro-funk Fela political-chant signature',

    // CONCERT-CALL / FESTIVAL-ANTHEM AD-LIBS (Wave 4a)
    // Universal crowd-participation calls — bridge pop-rap, pop-punk, rock-anthem,
    // festival-edm, hardstyle, gospel-call. Use sparingly (1-2 per song max for
    // the anthem moment, not per-bar filler).
    '(let me hear you!)':    'pop-rap-rock (GCH guest-hook signature), gospel call-and-response, festival-edm, anthem rock — concert call-and-response',
    '(hands up!)':           'pop-rap, pop-rap-rock, pop-punk, festival-edm, hardstyle — universal anthem crowd-call',
    '(stand up!)':           'gospel, anthem rock, hardcore, pop-rap-rock, hip-hop — anthem-call (often pre-final-chorus)',
    '(everybody!)':          'UNIVERSAL anthem crowd-call — pop, hiphop, rock, edm, gospel, festival',
    '(make some noise!)':    'house, festival-edm, pop-rap, pop-rap-rock, hiphop concert-call — pre-drop or pre-final-chorus build',

    // OFF-THE-TOP FREESTYLE AD-LIBS (Wave 4d)
    // Meta-aware ad-libs that signal real-time improvisation. Used by
    // OFF_THE_TOP_DIRECTIVE — a Harry Mack / Black Thought (Funk Flex) /
    // Big L (Stretch & Bobbito) / Eminem (Wake Up Show) freestyle move.
    // Use 1-3 across a verse — they prove the freestyle is real-time, not
    // pre-written.
    '(off the top)':         'off-the-top freestyle meta-tag — Harry Mack / Funk Flex / Stretch & Bobbito lineage. Use once per verse to signal improvisation',
    '(no pen no pad)':       'off-the-top freestyle meta-tag — affirms the rapper is freestyling without notes. Black Thought / Joe Budden / Big L tradition',
    '(right off the dome)':  'off-the-top freestyle meta-tag — same family as off-the-top. Sway In The Morning / L.A. Leakers register',
    '(as I\'m spittin\')':    'off-the-top freestyle meta-tag — present-tense self-reference, signals real-time delivery. Harry Mack signature',
    '(scratch that)':        'off-the-top restart-move — the rapper corrects mid-bar, signals authenticity by leaving the imperfection in. Use once max per verse'
  },

  // RHYME-SCHEME cross-genre map: scheme → genres-or-substyles where it lives
  rhymeSchemes: {
    'AABB-anaphoric':           ['pop-punk','hardcore','classic-funk','traditional-folk','blues'],
    'AABB-anthemic':            ['classic-metal','power-metal','pop-rock','country','folk-rock'],
    'AABB-rapped':              ['hiphop','nu-metal-verses','pop-rap','funk-rock-verses','reggae-rock-verses'],
    'AABB-radio-singalong':     ['post-grunge','dance-pop','teen-pop','synth-pop','pop-rock'],
    'ABAB-melodic':             ['pop','indie-pop','contemporary-folk','adult-alt-rock','motown','contemporary-rnb','alt-rb'],
    'ABAB-ornate':              ['philadelphia-soul','pop-ballad','vocal-jazz','adult-alt-rock','symphonic-metal'],
    'AABA-standard':            ['vocal-jazz','big-band','gypsy-jazz','bebop-vocal','swing-era','tin-pan-alley'],
    '12-bar-blues':             ['blues','hard-bop','soul-jazz','rockabilly'],
    'abandoned-rhyme':          ['free-jazz','black-metal','ambient-idm','modal-jazz-instrumental','avant-garde-metal','progressive-metal-tool-style'],
    'mantra-repetition':        ['house','mantra-hooks','gospel-vamp','p-funk','techno-fragment'],
    'opposition-pair-rhyme':    ['nu-metal-verses (alone/phone, real/steal — conflict-in-the-rhyme)'],
    'multisyllabic-dense':      ['lyrical-conscious-rap','jazz-rap','indie-pop (Lorde/Olivia)','pop-rap','contemporary-folk (Damien Rice/Hozier)'],
    'doom-couplets':            ['doom-metal','murder-ballad-dark-folk'],
    'call-response':            ['gospel','classic-funk','hard-bop','afro-funk','motown','blues','metalcore-breakdowns'],
    'modal-non-rhymed':         ['modal-jazz','black-metal','indie-folk-leaning','progressive-metal'],
    'narrative-ballad':         ['traditional-folk','folk-revival','bluegrass','murder-ballad','celtic-folk','country-storytelling']
  },

  // FUSION-DNA: shared architectural moves across genres — what cross-genre
  // pairings have natural meeting points. Used to surface "where these two
  // genres MESH" guidance for Lucky and any cross-genre fusion path.
  fusionDNA: {
    'rapped-verse + sung-chorus':  ['metal-numetal','pop-rap','reggae-rock','funk-rock','new-jack-swing','jazz-fusion','contemporary-rnb','drum-and-bass'],
    'quiet-loud-quiet-arc':        ['adult-alt-rock','post-grunge','indie-folk','pop-ballad','contemporary-folk','grunge','emo','contemporary-rnb'],
    'breakdown-anaphora':          ['metal-numetal','metalcore','screamo','funk-rock','hardcore'],
    'modulation-up-final-chorus':  ['pop','teen-pop','rnb','gospel','vocal-jazz','contemporary-folk','pop-ballad'],
    '4-on-the-floor':              ['house','techno','disco-pop','dance-pop','boogie-postdisco','garage'],
    'walking-bass-foundation':     ['jazz','blues','rockabilly','swing','bluegrass','folk','gypsy-jazz'],
    'modal-single-chord-vamp':     ['modal-jazz','funk','afro-funk','prog-rock','psychedelic-rock','classic-funk'],
    'group-chant-chorus':          ['classic-funk','pop-punk','folk-punk','metal-thrash','celtic-irish','gospel','hardstyle','metalcore-breakdowns'],
    'group-call-and-response':     ['gospel','classic-funk','afro-funk','hard-bop','blues','motown','soul','metalcore-breakdowns'],
    'half-time-feel':              ['hiphop-trap','metal-numetal','dubstep','drum-and-bass','contemporary-rnb','future-bass','metalcore'],
    'string-pad-build':            ['adult-alt-rock','pop-ballad','indie-folk','contemporary-folk','symphonic-metal','disco-pop'],
    'open-strum-acoustic-bed':     ['adult-alt-rock','contemporary-folk','indie-folk','folk-revival','pop-rock','country-storytelling'],
    'breakdown-screamed-clean-pivot': ['metal-numetal','metalcore','screamo','funk-rock'],
    'swing-triplet-feel':          ['jazz','big-band','swing-era','hard-bop','rockabilly','western-swing'],
    'distorted-bass-led':          ['funk-rock','metal','dubstep','drum-and-bass','hardstyle','industrial']
  }
};

// Build a fusion-pollination note — surfaces the natural meeting points
// between two genres in the form of shared brackets, rhyme schemes, and
// fusion-DNA architectures. Returns '' if no cross-pollination is found
// (e.g. very thin genre coverage). Used in buildLuckyPrompt.
function _crossoverLines(c) {
  const { k1, k2, sharedBrackets, sharedRhymes, sharedFusionDNA } = c;

  const lines = [`\n\n🧬 FUSION CROSSOVER — where ${k1} and ${k2} MESH naturally:`];
  if (sharedBrackets.length) {
    lines.push(`• Shared bracket tags (use these in BOTH the verse and the chorus to anchor the fusion): ${sharedBrackets.slice(0, 6).join(' · ')}`);
  }
  if (sharedRhymes.length) {
    lines.push(`• Shared rhyme schemes (the fusion's lyric backbone): ${sharedRhymes.slice(0, 3).join(' · ')}`);
  }
  if (sharedFusionDNA.length) {
    lines.push(`• Shared architectural moves (the fusion's structural anchors): ${sharedFusionDNA.slice(0, 4).join(' · ')}`);
  }
  lines.push(`The fusion lands when these shared anchors are EXPLICIT in the song. Don't just stylistically blend — let one shared move from each list above carry across the whole song.`);
  return { lines };
}

function _crossoverGate({ g1, g2 }) {
  if (!g1 || !g2) return { done: true, value: ('') };
  const k1 = String(_normalizeGenreKey(g1)).toLowerCase();
  const k2 = String(_normalizeGenreKey(g2)).toLowerCase();
  if (k1 === k2) return { done: true, value: ('') }; // Same genre — no cross-pollination to surface

  // Match helper — case-insensitive, accepts exact-match OR g.startsWith(k+'-')
  // OR g.startsWith(k) for prefix-style sub-genre tags (e.g. metal-numetal,
  // hiphop-trap, jazz-modal). Note: bare g.startsWith(k) covers both.
  const matches = (genres, k) => genres.some(g => {
    const lg = String(g).toLowerCase();
    return lg === k || lg.startsWith(k + '-') || lg.startsWith(k);
  });

  // Find shared brackets — tags that fire in BOTH genres
  const sharedBrackets = [];
  for (const [tag, genres] of Object.entries(CROSSOVER_TAXONOMY.brackets)) {
    if (matches(genres, k1) && matches(genres, k2)) sharedBrackets.push(tag);
  }

  // Find shared rhyme schemes (g.includes for rhyme schemes since the values
  // are descriptive strings like "nu-metal-verses (alone/phone, real/steal)")
  const sharedRhymes = [];
  for (const [scheme, genres] of Object.entries(CROSSOVER_TAXONOMY.rhymeSchemes)) {
    const inG1 = genres.some(g => String(g).toLowerCase().includes(k1));
    const inG2 = genres.some(g => String(g).toLowerCase().includes(k2));
    if (inG1 && inG2) sharedRhymes.push(scheme);
  }

  // Find shared fusion-DNA architectures
  const sharedFusionDNA = [];
  for (const [arch, genres] of Object.entries(CROSSOVER_TAXONOMY.fusionDNA)) {
    const inG1 = genres.some(g => String(g).toLowerCase().includes(k1));
    const inG2 = genres.some(g => String(g).toLowerCase().includes(k2));
    if (inG1 && inG2) sharedFusionDNA.push(arch);
  }

  if (!sharedBrackets.length && !sharedRhymes.length && !sharedFusionDNA.length) return { done: true, value: ('') };
  return { done: false, k1, k2, sharedBrackets, sharedRhymes, sharedFusionDNA };
}

function buildCrossoverNote(g1, g2) {
  const _gate = _crossoverGate({ g1, g2 });
  if (_gate.done) return _gate.value;
  const { k1, k2, sharedBrackets, sharedRhymes, sharedFusionDNA } = _gate;
  const c = { g1, g2, k1, k2, sharedBrackets, sharedRhymes, sharedFusionDNA };
  Object.assign(c, _crossoverLines(c));
  const { lines } = c;
  return lines.join('\n');
}

// Build-time artist-name scrub for Suno production tags. SUBSTYLE_SUNO tags
// occasionally carry an artist reference via the "<Name> style" idiom (e.g.
// "Jonathan Coulton style"). The PRODUCTION LOCK below orders the model to
// reproduce these tags VERBATIM, which collides with the SUNO COMPLIANCE rule
// forbidding artist names — so strip those segments at build time instead of
// trusting the model to resolve the contradiction.
function _scrubSunoTagArtists(tag) {
  return String(tag || '')
    .split(',')
    .map(s => s.trim())
    .filter(s => s && !/^[A-Z][\w.'-]*(?:\s+[\w.'-]+){0,3}\s+style$/.test(s))
    .join(', ');
}

module.exports = { GENRE_SUBSTYLE_LISTS, CROSSOVER_TAXONOMY, buildCrossoverNote, _scrubSunoTagArtists };
