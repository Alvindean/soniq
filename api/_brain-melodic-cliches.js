// SONIQ Brain — Melodic cliche bank and speed gears. (A part of _brain.js, which exports everything.)
const { PRINCE_MOTIF_GENRES } = require('./_brain-prince-method');
const { MELODIC_CLICHE_GENRES } = require('./_brain-genre-gates');
const { _normalizeGenreKey } = require('./_brain-adlib-bible');

// ═══════════════════════════════════════════════════════════════════════════
// MELODIC CLICHE BANK (Wave 5q) — proven topline/melodic moves, each translated
// into a SINGABLE INSTRUCTION (syllable/stress/contour shape) since SONIQ emits
// LYRICS, not notes. Sibling of GENRE_METAPHOR_PALETTE: the palette diversifies
// the WORD surface; this bank gives the MELODY those words sit on a proven
// shape. Each record: { name, evoke, genres:[], sections:[], shape, lyricCue }.
// Surfaced 1–2 at a time by buildMelodicClicheNote with a touchstone-not-checklist
// discipline rule (mirrors buildMetaphorPaletteNote). Gated by MELODIC_CLICHE_GENRES.
// ═══════════════════════════════════════════════════════════════════════════
const MELODIC_CLICHE_BANK = {
  'sol-mi taunt': {
    name: 'sol-mi taunt', evoke: 'playground jeer / cocky dismissal',
    genres: ['pop', 'tvmusical', 'children', 'comedy', 'parody', 'country', 'reggaeton'],
    sections: ['hook', 'outro'],
    shape: 'two-note drop high→low (sol→mi) on a 2-syllable repeated cell',
    lyricCue: 'write a 2-syllable taunt that repeats ("na-na", "told-you", "so-what").',
  },
  '4-3-2-1 sad descent': {
    name: '4-3-2-1 sad descent', evoke: 'resignation / settling sorrow',
    genres: ['country', 'folk', 'ss', 'pop', 'rnb', 'blues'],
    sections: ['verse', 'pre-chorus'],
    shape: 'a stepwise 4-syllable line that walks DOWN to the tonic on the last word',
    lyricCue: 'end the line on the heaviest/lowest word (the conclusion), each prior word a step above.',
  },
  'pentatonic hook leap': {
    name: 'pentatonic hook leap', evoke: 'triumph / open-sky release',
    genres: ['pop', 'kpop', 'rock', 'altrock', 'gospel', 'afrobeats', 'metal'],
    sections: ['hook', 'final-chorus'],
    shape: 'title syllable JUMPS up a 4th/5th then the line spills back down',
    lyricCue: 'put the title word at the leap — stressed, open vowel, highest point of the line.',
  },
  'suspended-then-resolve': {
    name: 'suspended-then-resolve', evoke: 'yearning that finally lands',
    genres: ['pop', 'rnb', 'kpop', 'gospel', 'country'],
    sections: ['hook'],
    shape: 'hold a tension syllable a beat too long, then step to the resolving word',
    lyricCue: "split the hook 'almost…/…there' — delay the payoff word to the downbeat.",
  },
  'rising pre-chorus sequence': {
    name: 'rising pre-chorus sequence', evoke: 'building pressure / lift-off',
    genres: ['pop', 'kpop', 'rock', 'altrock', 'edm', 'gospel', 'tvmusical'],
    sections: ['pre-chorus'],
    shape: 'each 2-bar phrase starts a step HIGHER than the last, ending unresolved',
    lyricCue: 'stack 2–3 short escalating lines, last one cut off / open so the chorus releases it.',
  },
  'oh-oh-oh anthem chant': {
    name: 'oh-oh-oh anthem chant', evoke: 'communal singalong / festival catharsis',
    genres: ['pop', 'rock', 'altrock', 'punk', 'edm', 'afrobeats', 'kpop', 'gospel'],
    sections: ['hook', 'outro'],
    shape: '3 open-vowel syllables on a REPEATED or simply-stepping note, wordless',
    lyricCue: 'insert a wordless "oh-oh-oh"/"whoa-oh" rung as the chorus tag or post-chorus.',
  },
  'blue-note bend': {
    name: 'blue-note bend', evoke: 'ache / grit / sexual heat',
    genres: ['blues', 'rnb', 'neosoul', 'soul', 'rock', 'gospel'],
    sections: ['verse', 'bridge'],
    shape: 'a single syllable scooped/bent flat then up',
    lyricCue: 'land the emotion on ONE elongated word the singer can bend ("baaaby", "loooord").',
  },
  'call-and-response answer phrase': {
    name: 'call-and-response answer phrase', evoke: 'conversation / congregation / crew',
    genres: ['gospel', 'rnb', 'latin', 'reggae', 'reggaeton', 'afrobeats', 'dancehall', 'country', 'hiphop'],
    sections: ['hook', 'bridge'],
    shape: 'a lead phrase answered by a SHORT echo phrase a step lower',
    lyricCue: "write the line as a call + a 2–4 syllable answer (the 'coro'/echo).",
  },
  'Picardy lift': {
    name: 'Picardy lift (final-chorus key/major button)', evoke: 'redemption / hard-won hope',
    genres: ['gospel', 'country', 'tvmusical', 'pop', 'rnb', 'children'],
    sections: ['final-chorus', 'outro'],
    shape: 'the last chorus resolves BRIGHTER (up a step / to major) than every prior chorus',
    lyricCue: 'reserve the most hopeful line for the final chorus only — earlier choruses stay in the darker register.',
  },
  'descending hook resolution': {
    name: 'descending hook resolution', evoke: 'cool finality / mic-drop calm',
    genres: ['hiphop', 'rnb', 'reggaeton', 'latin', 'pop'],
    sections: ['hook'],
    shape: 'hook melody glides DOWN to settle on the tonic, no upward fight',
    lyricCue: 'end the hook on a low, certain, closed word.',
  },
};

// Per-genre NATIVE moves for the PRINCE_MOTIF_GENRES relax-to-native lane.
const _MELODIC_CLICHE_NATIVE = {
  blues: ['blue-note bend'],
  metal: ['pentatonic hook leap'],
};

// The eligible melodic-cliche records for this genre / hook / mode, after the
// Prince carve-out and the soft mood filter. [] = the note does not fire.
function _melodicClicheCandidates(norm, hs, mode, princeOctaveOrKeyMove, mood) {
  const hiphopSungHook = norm === 'hiphop' && /Smooth Sung|Half-Sung|Melodic Auto-Tune|Octave Jump|Title Drop/i.test(hs);
  let candidates = Object.values(MELODIC_CLICHE_BANK).filter(r => r.genres.includes(norm));

  if (mode === 'auto') {
    // hiphop: only on a sung hook, and only hook/outro-placed moves (chant / answer).
    if (norm === 'hiphop') {
      if (!hiphopSungHook) return [];
      candidates = candidates.filter(r => r.sections.includes('hook') || r.sections.includes('outro'));
    } else if (PRINCE_MOTIF_GENRES.has(norm)) {
      // motif genres prize invention — restrict to the genre's NATIVE move(s) only.
      const native = _MELODIC_CLICHE_NATIVE[norm] || [];
      candidates = candidates.filter(r => native.includes(r.name) || native.includes(Object.keys(MELODIC_CLICHE_BANK).find(k => MELODIC_CLICHE_BANK[k] === r)));
      if (!candidates.length) return [];
    } else if (!MELODIC_CLICHE_GENRES.has(norm)) {
      return [];
    }
  } else if (mode === 'on') {
    // forced past the genre gate, but still no records → no-op
    if (norm === 'hiphop') {
      candidates = candidates.filter(r => r.sections.includes('hook') || r.sections.includes('outro'));
    }
  }
  if (!candidates.length) return [];

  // Drop a suspended/lift record that would collide with a Prince octave/key carve-out.
  if (princeOctaveOrKeyMove) {
    candidates = candidates.filter(r => r.name !== 'suspended-then-resolve' && !/Picardy/i.test(r.name));
    if (!candidates.length) return [];
  }

  // Optional mood filter is soft — only narrows when it leaves ≥1 record.
  const moodStr = String(mood || '').toLowerCase();
  if (moodStr) {
    const moodFiltered = candidates.filter(r => !r.mood || r.mood.some(m => moodStr.includes(String(m).toLowerCase())));
    if (moodFiltered.length) candidates = moodFiltered;
  }

  return candidates;
}

// Fisher-Yates sample of 1–2 records (mirrors the metaphor-palette loop).
function _sampleTwoCliches(candidates) {
  const pool = candidates.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const sampled = pool.slice(0, Math.min(2, pool.length));
  return sampled;
}

function _melodicClicheText(sampled, hasPreChorus) {
  const surfacedPreChorus = sampled.some(r => r.sections.includes('pre-chorus'));

  const lines = sampled.map(function (r) {
    return '• ' + r.name.toUpperCase() + ' — evokes: "' + r.evoke + '" → PLACE IN: ' +
      r.sections.join(' / ') + '. SHAPE: ' + r.shape + '. ' + r.lyricCue;
  }).join('\n');

  const preChorusClause = (hasPreChorus && surfacedPreChorus)
    ? ' The rising pre-chorus sequence is your sanctioned lift INTO the chorus — let it end unresolved so the hook lands as release.'
    : '';

  return '\n\n🎶 MELODIC SHAPE TOUCHSTONES (proven topline moves — singable contours, NOT new vocabulary):\n' +
    'This engine writes LYRICS, not notes — so each move below is encoded as a SINGABLE SHAPE (syllables + which beats rise/fall/hold). Build the melody implied by the lyric so a singer naturally lands these contours. Use ONE as the signature shape; you MAY add a SECOND only if it lives in a DIFFERENT section. Do NOT stack three — a topline with three competing hooks has none.\n\n' +
    lines +
    '\n\nDISCIPLINE: These are touchstones, not a checklist. Pick the move whose FEELING matches the song\'s emotion, place it where it belongs, and let the rest of the topline breathe around it. A cliche works because it\'s familiar — earn it once, in the right spot, then move on.' +
    preChorusClause;
}

function buildMelodicClicheNote(genre, mood, { structStr, hookStyle, freestyleMode,
  hasPreChorus, princeOctaveOrKeyMove, mode = 'auto' } = {}) {
  // ── Hard gates → no-op ───────────────────────────────────
  if (mode === 'off') return '';
  if (freestyleMode) return '';
  const sStr = String(structStr || '');
  if (!/\[(?:Chorus|Hook|Final Chorus)/i.test(sStr)) return '';
  const candidates = _melodicClicheCandidates(_normalizeGenreKey(genre), String(hookStyle || ''), mode, princeOctaveOrKeyMove, mood);
  if (!candidates.length) return '';
  return _melodicClicheText(_sampleTwoCliches(candidates), hasPreChorus);
}


// ============ SPEED GEARS SYSTEM ============
// Cadence modulation as a cross-genre storytelling device. Speed is a lever
// the narrator pulls — acceleration = escalation/panic/list-cascade, pullback
// = weight/reveal/reflection. The contrast between gears is where the impact
// lives. This is NOT rap-exclusive — country (Garth Brooks "Ain't Going Down"),
// folk (Dylan "Subterranean Homesick Blues"), broadway (Hamilton "Guns & Ships",
// Gilbert & Sullivan patter songs), rock (R.E.M. "End of the World"), punk,
// gospel-rap-preach all have their own speed-cadence traditions.

const SPEED_GEARS_LINEAGE = {
  hiphop:    'Twista (Midwest hyperspeed, Adrenaline Rush), Busta Rhymes (multisyllabic barrage, "Break Ya Neck"), Eminem ("Rap God" sixteenth-note cascade, "Godzilla" outro), Royce da 5\'9" (internal-rhyme density, technical precision), Tech N9ne (chopper flow, "Midwest Choppers"), Tonedeff, Crooked I, Bone Thugs-N-Harmony (melodic triplet chaining), Kendrick Lamar ("Rigamortis" sixteenth-note stretches, "HiiiPoWeR"), Chino XL, R.A. the Rugged Man, Big Pun (breath-control legend).',
  country:   'Garth Brooks "Ain\'t Going Down (\'Til the Sun Comes Up)" — the prototype: rapid-fire couplets timeline-marching through Friday night→Saturday night→Sunday morning. "Copperhead Road" (Steve Earle) — speed-narrative through 3 generations. Tim McGraw "Where the Green Grass Grows" bridge sections. Chris LeDoux fast-narrative tradition. Brad Paisley "Online" verse gallop. Country-rap crossover: Colt Ford, Big & Rich "Save a Horse" bridge. Bluegrass lineage: "Rocky Top" cascades, Alison Krauss speed-picking patter.',
  pop:       'Billy Joel "We Didn\'t Start the Fire" (rapid-inventory cascade), R.E.M. "It\'s the End of the World as We Know It" (the pop patter ceiling), Fall Out Boy "Sugar, We\'re Goin Down" bridge, Panic! at the Disco fast-patter choruses ("I Write Sins Not Tragedies"), Lin-Manuel-era pop-rap crossover.',
  rock:      'R.E.M. "End of the World" verse gallop, Rage Against the Machine verse cascades ("Killing in the Name", "Bulls on Parade"), System of a Down rapid-switch ("Chop Suey", "B.Y.O.B."), Bad Religion double-time punk-patter, Muse "Knights of Cydonia" verse drive, Queen "Bohemian Rhapsody" operatic section, Meat Loaf "Paradise by the Dashboard Light" narrative cascades.',
  altrock:   'Modest Mouse "Float On" verse cadence, Cake "The Distance" speak-sung cascade, Cage the Elephant patter verses, Arctic Monkeys ("I Bet You Look Good on the Dancefloor" rapid-syllable verse), The Killers "Jenny Was a Friend of Mine" story-gallop, Fall Out Boy lineage.',
  punk:      'Minor Threat (straight-edge cascade), Bad Brains (sixteenth-note hardcore-reggae hybrid), Dead Kennedys ("Holiday in Cambodia" accelerating delivery), NOFX speed-patter, Descendents "Suburban Home", The Clash "Police on My Back" gallop, Green Day "Basket Case" verse compression.',
  folk:      'Bob Dylan "Subterranean Homesick Blues" — the prototype speed-folk, 20 syllables per bar with image-inventory cascade. Arlo Guthrie "Alice\'s Restaurant" (talking-blues long-form narrative). Woody Guthrie talking-blues lineage ("Talking Dust Bowl Blues"). Dave Van Ronk. Loudon Wainwright III talking narrative tradition. Modern: The Decemberists "Mariner\'s Revenge Song" story-cascade, Mumford "The Cave" verse gallop.',
  blues:     'Talking blues tradition (Woody Guthrie → Bob Dylan lineage): speak-sung rapid delivery over shuffle groove. Chris Thomas King modern speed-blues. Gary Clark Jr. verse-gallop sections. "Subterranean Homesick Blues" is officially blues-cadence on folk instrumentation.',
  reggae:    'Toasting tradition: U-Roy, Big Youth, I-Roy — dancehall DJ speed-chat. Modern: Sean Paul rapid-fire patois, Shaggy verse cadences, Busy Signal. Ragga/dancehall speed-toasting is the reggae-family version of rap cascades.',
  rnb:       'Missy Elliott rap-sung verse cascades, Mary J. Blige emotional double-time bridges, Usher "Yeah!" verse gallop with Lil Jon, modern trap-R&B triplet-riding (Bryson Tiller, Summer Walker).',
  neosoul:   'Lauryn Hill "Doo Wop (That Thing)" verse-rap cascades, Erykah Badu "Tyrone" speak-sung fast sections, Anderson .Paak rapid verse-hybrid, D\'Angelo fast conversational passages.',
  latin:     'Celia Cruz "La Vida Es Un Carnaval" verse patter, Rubén Blades narrative-salsa speed-sections, Juan Luis Guerra bachata-merengue speed-verses, Marc Anthony salsa cascades.',
  reggaeton: 'Daddy Yankee "Gasolina" verse velocity, Tego Calderón rapid Spanish-rap cascades, Don Omar verse drives, Bad Bunny fast-section builds, Anuel AA/Ozuna trap-latino triplet runs.',
  kpop:      'BTS rap-line cascades (Suga "Agust D" sixteenth-note runs, RM technical speed, J-Hope verse-gallop), Stray Kids 3racha speed sections, Epik High verse cadences, KARD rap-line bursts. K-pop rap-line is systematically trained on speed-rap technique.',
  afrobeats: 'Burna Boy verse-pidgin cascades, Wizkid rapid afrobeats-riding, Rema verse drives, Davido fast-section builds. Afrobeats speed lives in the pocket between reggae toasting and hip-hop cadence.',
  gospel:    'Kirk Franklin rap-preach break-ins ("Stomp", "Revolution"), Fred Hammond rapid call-and-response, gospel-rap lineage (Lecrae, Andy Mineo). Black preacher tradition: Rev. Jasper Williams, T.D. Jakes rhythmic crescendo-speed sections.',
  tvmusical: 'Hamilton "Guns and Ships" (Lafayette\'s verse is literal speed-rap on Broadway — 19 words per 3 seconds), "The Reynolds Pamphlet", "Non-Stop" finale, "Satisfied" reverse-chronology. Gilbert & Sullivan patter songs: "Modern Major-General", "Nightmare Song", "Matter Matter Matter". Sondheim: "Getting Married Today" (Company) — still a record-holding speed-patter. "Not Getting Married". Meredith Willson "Trouble" (The Music Man).',
  country_comedy: 'Ray Stevens fast-patter novelty songs ("The Streak", "Harry the Hairy Ape"), Roger Miller rapid-delivery verse humor. Hee Haw cornpone speed-sections.',
  parody:    'Weird Al fast-patter parodies ("Hardware Store" pure cascade, "Jurassic Park" rapid-bridge, "White & Nerdy" rap-parody speed ceiling). Flight of the Conchords rapid-switch.',
  comedy:    'Bo Burnham rapid-list comedy songs, Stephen Lynch fast-patter, Tim Minchin cascade-verses. The comedy tradition uses speed for density of jokes per bar — each line must land a beat.',
  children:  'Schoolhouse Rock! rapid-education cadences ("Just a Bill", "Conjunction Junction"), VeggieTales "Lord of the Beans" rapid-patter, The Wiggles speed-sections. Kids songs use speed to hold attention.',
  indie:     'Kate Nash rapid-verse narrative, The Streets (Mike Skinner) — British speak-sung speed-narrative, Arctic Monkeys speed-verses, Car Seat Headrest cascades.',
  edm:       'Drum & bass MC tradition (Stevie Hyper D, Skibadee — UK DnB speed-chat 200+ BPM), jungle toasting, dubstep rap-breaks (Skrillex "Bangarang" vocal chops, modern DnB vocal cascades).'
};

const SPEED_GEARS_FRAMEWORK = `SPEED GEARS SYSTEM — cadence modulation as a storytelling device.

Speed is a lever the narrator pulls — it is not a stunt or a flex. The CONTRAST between gears is where the impact lives. Every gear shift must serve the story: acceleration = escalation / panic / list-cascade / timeline-marching / physiological rush (drunk, wired, in love, being chased). Deceleration = reveal / weight / reflection / consequence landing. Never stay at max speed for a whole verse — that flattens the dynamic. Always enter and exit gears.

THE FIVE GEARS (syllables per beat):
• Gear 0 — Quarter-note (≈1 syl/beat). Weighted, declarative, anthemic. The line lands like a hammer. Use for reveals, final choruses, the breath-after-a-cascade.
• Gear 1 — Eighth-note (≈2 syl/beat). Conversational baseline. Most of a song lives here. Natural speech cadence.
• Gear 2 — Triplet (≈3 syl/beat). Rolling, hypnotic, rapping-while-dancing feel. Bone Thugs, modern trap, country-song hook-leads.
• Gear 3 — Sixteenth-note (≈4 syl/beat = "double-time"). Tight, technical, overdrive. The ceiling for most pop-adjacent styles.
• Gear 4 — Thirty-second / quintuplet / speed-rap (6–8+ syl/beat). Twista / Busta / Eminem "Rap God" / Royce / Hamilton "Guns & Ships" / Dylan "Subterranean Homesick Blues" zone. Breath-control territory.

GEAR-SHIFT BRACKET TAGS (place on own line BEFORE the affected lyric, like any delivery tag):
[Gear Up]        → shift one level faster starting here
[Gear Down]      → shift one level slower starting here
[Breakdown]      → drop to Gear 0. Full pullback — the lyric lands naked.
[Cascade]        → climb through gears in sequence (e.g. 1→2→3→4 over 4 bars)
[Double Time]    → explicit jump to Gear 3
[Triplet Flow]   → explicit jump to Gear 2
[Speed-Rap]      → explicit jump to Gear 4 (rap-family genres only)
[Breath Reset]   → one-bar pullback to Gear 1 after a cascade, then resume
[Patter]         → sustained Gear 3-4 rapid delivery (broadway / pop-patter term for the same move)
[Talking Blues]  → folk/blues rapid-speak-sung over baseline groove (Dylan/Woody lineage)

THE SEVEN USAGE RULES:
1. Gear shifts must have a NARRATIVE REASON. Before writing a shift, name the reason: escalation / reveal / list-cascade / chase-panic / physiological rush / time-compression / emotional overwhelm. If you can't name a reason, don't shift.
2. Shift at narrative joints — end of a line, beat change, section boundary. NEVER shift mid-word.
3. Maximum gear distance in one jump: 2 gears. Going 0→4 is a stunt; 1→3 is a shift. Use [Cascade] for multi-step climbs.
4. Maximum consecutive bars at Gear 4 (speed-rap / patter): 4 bars. Longer = breath-dead, listener exhausted, story lost in technique. Exception: Hamilton-style patter songs and Gilbert & Sullivan can sustain 8 bars because the genre is built for it.
5. Always exit the shift. A [Gear Up] without a matching [Gear Down] or [Breath Reset] is a one-way trip — the section won't feel like a gear, it'll feel like a new mode.
6. Gear shifts are a CROSS-GENRE tool. This is not rap-exclusive. Every genre has its own speed-cadence tradition — see GENRE LINEAGE below.
7. Speed density goes with rhyme-scheme density. Gear 3-4 verses should use internal rhymes, multisyllabic landings, consonance chains. Speed without rhyme-architecture is just rushing.`;

function buildSpeedGearsNote(genre, mood, topic, explicit) {
  // Mood-based auto-inject when the song signals escalation/urgency/cascade.
  const ESCALATION_MOODS = ['urgent','frantic','chaotic','racing','panicked','hype','celebratory','adrenaline','wired','energetic','manic','frenetic','escalating','rushed','pressured','hyped','amped','electric','breathless'];
  const moodNorm = ' ' + (mood || '').toLowerCase().replace(/[-_]/g,' ').replace(/\s+/g,' ').trim() + ' ';
  const moodSignal = ESCALATION_MOODS.some(m => moodNorm.includes(' ' + m + ' '));
  const isHipHop = genre === 'hiphop';
  // Rap genres always get the framework (they live in gears 2-3 baseline and
  // should know the full vocabulary). Other genres get it only when the user
  // explicitly picks a gear-shift structure or the mood signals escalation.
  if (!explicit && !moodSignal && !isHipHop) return '';
  const lineage = SPEED_GEARS_LINEAGE[genre] || SPEED_GEARS_LINEAGE.pop;
  const directive = explicit
    ? 'SPEED GEARS: ENABLED EXPLICITLY — this song MUST use gear-shifting. Build at least one multi-bar cascade (use [Cascade] or sequential [Gear Up] → [Gear Down] tags), then resolve back to baseline. The gear shift carries story weight — pick the moment carefully.'
    : (isHipHop
        ? 'SPEED GEARS: RAP BASELINE — you may shift freely between Gears 1-3 inside verses. Use Gear 4 ([Speed-Rap]) as a spotlight cascade max 4 bars, then [Breath Reset] or [Gear Down] back to baseline.'
        : 'SPEED GEARS: MOOD-TRIGGERED — the mood signals escalation. Consider ONE gear-shift cascade at the dramatic peak (pre-chorus lift, bridge climax, or outro build), then exit back to the genre baseline. Do not sustain max gear across the whole song.');
  return `\n\n${SPEED_GEARS_FRAMEWORK}\n\nGENRE LINEAGE FOR ${genre.toUpperCase()}:\n${lineage}\n\nAPPLICATION: ${directive}`;
}

module.exports = { MELODIC_CLICHE_BANK, buildMelodicClicheNote, buildSpeedGearsNote };
