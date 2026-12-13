// SONIQ Brain — Production knowledge base (FX, plugins, mastering, intensity overlays). (A part of _brain.js, which exports everything.)
const { buildTresilloNote } = require('./_brain-groove-moves');

// ═══════════════════════════════════════════════════════════════════════════
// PRODUCTION KNOWLEDGE BASE
// Per-genre FX profiles, plugin chains, mastering targets, and production
// archetypes used to generate the PRODUCTION BRIEF output section.
// ═══════════════════════════════════════════════════════════════════════════

const GENRE_FX_PROFILES = {
  pop:       { reverb: 'Medium hall (1.5–2.2s) on vocals, short room (0.4s) on snare', delay: '1/8 note ping-pong on vocal tails, 1/4 dotted on guitar', compression: 'VCA bus glue (2–4 dB GR), optical on lead vocal', eq: 'Air shelf +2 dB @ 16 kHz, low-cut @ 80 Hz on all but kick+bass', width: 'Stereo widener on synth pads, mono centre for kick/bass/lead vocal', sidechain: 'Kick ducking bass 4–6 dB, subtle pump on pads' },
  hiphop:    { reverb: 'Dark plate (0.8–1.2s) on snare, short room on 808 tail, large verb on adlibs', delay: 'Triplet 1/8 slap on vocal doubles, subtle 1/4 on main vocal', compression: 'Hard limiting on 808 (Waves SSL), parallel NY compression on drums', eq: 'Heavy sub boost 50–80 Hz on 808, scooped mids on snare, air on vocal', width: 'Wide sample layer, mono 808 and kick', sidechain: 'Aggressive kick→808 sidechain for pump' },
  rnb:       { reverb: 'Lush chamber (2–3s) on vocals, spring on keys', delay: '1/4 dotted on vocal harmonies, analog tape slap on lead', compression: 'Vintage LA-2A on lead vocal, bus glue on mix', eq: 'Low-mid warmth 200–400 Hz on voice, rolled-off highs for analog warmth', width: 'Stereo choir spread, mono bass and kick', sidechain: 'Light kick→bass pump (2–3 dB)' },
  rock:      { reverb: 'Large ambience (2–4s) on snare, room mic blend on kit', delay: '1/4 ping-pong on guitar lead, slapback on vocals', compression: 'FET 1176 on snare/overheads, bus chain (SSL → limiting)', eq: 'HPF @ 100 Hz on guitars, presence boost 3–5 kHz on leads, air on overheads', width: 'Hard pan guitars L/R, mono kick/snare/bass', sidechain: 'Minimal — let the room breathe' },
  country:   { reverb: 'Bright hall on vocals (1.8s), spring reverb on guitar/pedal steel', delay: 'Tape echo (1/4 + 3/8) on guitar fills, slap on lead vocal', compression: 'Optical on vocal, VCA on bus', eq: 'Warmth at 200 Hz on acoustic, sparkle at 8 kHz, cut mud at 300 Hz', width: 'Banjo/fiddle wide, steel guitar center-right', sidechain: 'Very light kick ducking' },
  edm:       { reverb: 'Gated hall on snare, long pad verb (3–6s) on synths', delay: '1/8 ping-pong on arps, 1/4 dotted on leads, reverse reverb pre-hit', compression: 'Sidechain pumping (4/4 kick→pads 8–12 dB), peak limiting on master', eq: 'Deep bass scoop at 200–400 Hz, aggressive high-pass on pads, air at 14 kHz', width: 'Max stereo on synths/pads, mono kick/bass', sidechain: 'Heavy 4/4 sidechain pump is the signature effect' },
  altrock:   { reverb: 'Grungy plate on snare, room ambience on kit', delay: 'Feedback-rich 1/4 delay on guitar, modulated delay on solos', compression: 'Hard FET on drums, fuzz/saturation on guitar bus', eq: 'Mid-forward 800 Hz–2 kHz crunch, rolled highs for grit', width: 'Guitars wide, fuzz guitar center', sidechain: 'Occasional pump for effect only' },
  metal:     { reverb: 'Short room on snare (0.3s) for tightness, gated plate', delay: 'Very short slap (40ms) on rhythm guitars, lead 1/8 dotted', compression: 'Fast attack FET on kick/snare, parallel for punch, hard bus limiting', eq: 'Deep mid scoop on rhythm guitar (500 Hz), boost 3–4 kHz for presence, heavy HPF', width: 'Rhythm guitars hard-panned L/R (double-tracked)', sidechain: 'Kick→bass moderate pump' },
  punk:      { reverb: 'Minimal — tight room only (0.2s)', delay: 'Slapback only on lead vocal', compression: 'Fast, raw 1176 — let it clip slightly for attitude', eq: 'Bright, mid-forward, almost no sub — cut below 80 Hz on everything', width: 'Slightly narrow — warm room feel', sidechain: 'None — let it be raw' },
  folk:      { reverb: 'Small room (0.6–1s) or live hall (2s) on acoustic/vocal', delay: 'Tape echo on guitar fingerpicking, room echo on vocals', compression: 'Gentle optical on vocal (2–3 dB), minimal bus compression', eq: 'Natural — boost 200 Hz warmth, cut 400 Hz mud, slight air at 10 kHz', width: 'Centered vocal, slight width on strumming', sidechain: 'None' },
  jazz:      { reverb: 'Plate (1.5–2.5s) on brass/sax, room on piano', delay: 'Analog tape delay on trumpet/vocal', compression: 'Gentle RMS limiter — preserve dynamics', eq: 'Warm and full 200–400 Hz, bright at 8–10 kHz on piano', width: 'Traditional stereo mix — wide ensemble', sidechain: 'None' },
  blues:     { reverb: 'Spring reverb on guitar amp, room on vocal', delay: 'Tape slap on guitar and vocal', compression: 'Tube-style optical on vocal, light bus glue', eq: 'Gritty low-mid push 300–500 Hz on guitar, warmth on vocal', width: 'Mono-ish guitar, slight spread on rhythm section', sidechain: 'None' },
  latin:     { reverb: 'Bright hall (2s) on percussion, plate on vocal', delay: '1/8 dotted on guitar fills', compression: 'Optical on vocal, bus glue — keep it punchy', eq: 'Bright attack on percussion 6–8 kHz, warmth on guitar body', width: 'Percussion wide, bass and clave center', sidechain: 'Light kick→bass' },
  reggaeton: { reverb: 'Dark chamber (1s) on dembow, plate on vocal', delay: '1/4 on vocal doubles, triplet on hooks', compression: 'Hard bus compression for loudness, sidechain pump', eq: 'Heavy sub 50–80 Hz on 808/bass, air on vocal', width: 'Wide synths, mono bass and kick', sidechain: 'Moderate dembow→synth pump' },
  reggae:    { reverb: 'Large spring reverb on guitar (3s), plate on snare', delay: '1/4 dotted echoes everywhere — this is core to the sound', compression: 'Gentle optical on vocal, low bus compression for dynamics', eq: 'Bass-forward 80–120 Hz, scooped mids on guitar, warm on vocal', width: 'Rhythm guitar wide, roots bass center', sidechain: 'Light kick→bass' },
  afrobeats: { reverb: 'Short verb on snare, airy plate on vocal', delay: '1/8 ping-pong on synth/guitar, 1/4 dotted on vocal', compression: 'Heavy bus limiting for loudness and density', eq: 'Sub boost 50–80 Hz, mid-cut 400 Hz, air at 12 kHz on vocal', width: 'Max stereo on bells/guitar, mono kick/bass', sidechain: 'Kick→synth moderate pump' },
  kpop:      { reverb: 'Polished chamber (1.5s) on vocal, bright hall on synth', delay: '1/8 ping-pong on synth stabs, reverb tail delay on vocal', compression: 'Tight VCA on drums, optical on vocal, master limiting for loudness', eq: 'Air shelf at 14 kHz, cut 200–300 Hz mud, presence 4–5 kHz on vocal', width: 'Very wide synths and pads, mono kick/bass', sidechain: 'Kick→synth moderate pump' },
  neosoul:   { reverb: 'Warm plate on vocal (2s), room on real drums', delay: 'Analog echo on guitar/keys, subtle on vocal', compression: 'LA-2A optical on vocal, parallel compression on drums', eq: 'Warm 200–400 Hz on keys and vocal, air at 10 kHz', width: 'Real band stereo spread', sidechain: 'Very light' },
  gospel:    { reverb: 'Large hall (3–5s) on choir and lead vocal', delay: 'Long feedback echo on vocal runs', compression: 'Gentle optical on lead, dynamic choir mix', eq: 'Full and rich 100–400 Hz, presence on lead vocal 3–5 kHz', width: 'Wide choir, center lead vocal', sidechain: 'None' },
  ss:        { reverb: 'Small room or hall depending on feel (0.8–2.5s)', delay: 'Tape slap on vocal and guitar', compression: 'Gentle 2–3 dB on vocal, minimal bus', eq: 'Natural — subtle warmth and air only', width: 'Slightly narrow for intimacy', sidechain: 'None' },
  funk:      { reverb: 'Tight room (0.4s) on horns, plate on vocal', delay: '1/16 slap on guitar chicken-scratch, 1/8 dotted on horn fills', compression: 'Hard FET on bass, parallel on horn section, bus glue', eq: 'Mid-forward 1–3 kHz on horns, scoop 250 Hz to let bass breathe, bright snare', width: 'Horn section wide, rhythm section punchy-mono', sidechain: 'Tight kick→bass for pocket lock' },
  soul:      { reverb: 'Vintage plate (1.8s) on lead vocal, room on rhythm section', delay: 'Tape slap on lead vocal, subtle on background', compression: 'LA-2A on lead, vintage 1176 on horns, gentle bus', eq: 'Warm 200–300 Hz, presence 3–4 kHz, gentle 10 kHz air', width: 'Wide horn section, mono rhythm section', sidechain: 'None — preserve groove' },
  indie:     { reverb: 'Lo-fi plate or shoegaze hall (varies wildly)', delay: 'Modulated tape echo on guitar, washy reverbs on vocal', compression: 'Moderate, often saturated/clipped intentionally', eq: 'Mid-scoop or full-range — varies by sub-style', width: 'Wide guitars, sometimes intentionally narrow', sidechain: 'Rare' },
  tvmusical: { reverb: 'Theatrical hall (2.5–4s) on vocal, ensemble room on band', delay: 'Subtle 1/4 on belted lines, dramatic pre-chorus reverse', compression: 'Optical on lead vocal, light bus, dynamic for theatricality', eq: 'Bright vocal presence 4–5 kHz, full orchestral 100–500 Hz', width: 'Wide pit orchestra, center vocal', sidechain: 'None' },
  parody:    { reverb: 'Match the source genre being parodied EXACTLY — sincere mimicry', delay: 'Match source genre conventions', compression: 'Match source genre — production must be genuine, not winking', eq: 'Match source genre', width: 'Match source genre', sidechain: 'Match source genre — comedy lives ONLY in lyrics' },
  comedy:    { reverb: 'Match the source genre, exaggerated slightly for comedic emphasis', delay: 'Standard for source genre', compression: 'Polished, professional — undercuts the joke if production is bad', eq: 'Bright vocal clarity to land every punchline', width: 'Standard', sidechain: 'Light' },
  children:  { reverb: 'Bright small room (0.6s) on vocal, plate on hand-claps', delay: 'Minimal — clarity over effects', compression: 'Gentle optical on vocal, moderate bus', eq: 'Bright and present, full-range warmth, no harsh frequencies', width: 'Stereo for fun, center vocal', sidechain: 'None' },
  brazilian: { reverb: 'Warm chamber (1.5–2s) on vocal, room on percussion', delay: 'Subtle tape echo on guitar, plate on vocal', compression: 'Gentle optical on vocal, preserve dynamic finger-style guitar', eq: 'Warm 200–400 Hz on vocal, sparkle on cavaquinho/cuíca', width: 'Wide percussion (samba), intimate (bossa)', sidechain: 'None' },
  amapiano:  { reverb: 'Lush plate (2–3s) on vocal, deep hall on log drums', delay: '1/4 dotted on lead synth, swung delays on vocal', compression: 'Heavy bus glue, log drums hard-compressed for thump', eq: 'Sub focus 30–60 Hz on log drum, mid-bright lead synth', width: 'Wide pads, mono kick/log drum', sidechain: 'Heavy 4-on-floor pump on pads' },
  dancehall: { reverb: 'Plate (1.2s) on vocal, dub-style on hi-hats', delay: '1/4 + 3/8 ping-pong, dub feedback effects on transitions', compression: 'Hard bus limiting, vocal upfront and present', eq: 'Sub-heavy, scooped 400 Hz, bright vocal 5–8 kHz', width: 'Wide synth, mono riddim', sidechain: 'Riddim→synth pump' },
  bollywood: { reverb: 'Cinematic hall (2.5–3s) on vocal, lush strings', delay: 'Dotted 1/4 on vocal melismas, subtle on tabla', compression: 'Optical on lead vocal, dynamic orchestral mix, bus glue', eq: 'Bright vocal presence 4–6 kHz, full strings 100–600 Hz', width: 'Maximum string width, center lead vocal', sidechain: 'Light' },
  arabesque: { reverb: 'Long plate (3s) on vocal mawwāl passages, room on percussion', delay: 'Tape feedback on oud, atmospheric on ney', compression: 'Light optical on vocal, preserve quarter-tone microtonality', eq: 'Warm vocal 200–400 Hz, oud presence 2–3 kHz, scoop 800 Hz', width: 'Wide oud and ney, center vocal', sidechain: 'None' },
  mandopop:  { reverb: 'Polished chamber (1.8s) on vocal, bright hall on strings', delay: 'Subtle 1/8 on vocal tails, dotted on string lines', compression: 'Optical on lead vocal, bus glue, gentle limiting', eq: 'Air shelf 12 kHz, presence 3–4 kHz, warm 200 Hz', width: 'Wide strings and synths, center vocal', sidechain: 'Light' },
};

const GENRE_PLUGIN_CHAINS = {
  pop:       { free: ['TDR Nova (EQ)', 'Valhalla Supermassive (reverb)', 'TAL-Reverb-4', 'OTT (multiband comp)'], paid: ['FabFilter Pro-Q 3', 'Waves SSL E-Channel', 'UAD 1176 LN', 'Soundtoys EchoBoy', 'Valhalla Room'] },
  hiphop:    { free: ['Izotope Ozone Imager (width)', 'Valhalla Supermassive', 'OTT', 'Camel Crusher'], paid: ['Waves SSL G-Bus', 'FabFilter Pro-L 2', 'Slate VCC', 'Soundtoys Devil-Loc', 'UAD Neve 1073'] },
  rnb:       { free: ['Analog Obsession LALA (optical)', 'Valhalla Supermassive', 'TAL-Chorus-LX'], paid: ['UAD LA-2A', 'FabFilter Pro-Q 3', 'Waves J37 Tape', 'Soundtoys Radiator', 'iZotope Nectar'] },
  rock:      { free: ['GVST GClip (saturation)', 'Valhalla Supermassive', 'TDR Nova'], paid: ['UAD 1176 AE', 'Waves SSL G-Bus', 'FabFilter Saturn 2', 'Soundtoys Decapitator', 'Empirical Labs Distressor'] },
  country:   { free: ['Valhalla Supermassive', 'TAL-Reverb-4', 'CHOW Tape'], paid: ['UAD Ocean Way Studios', 'Waves H-Delay', 'Soundtoys EchoBoy', 'FabFilter Pro-Q 3'] },
  edm:       { free: ['Valhalla Supermassive', 'OTT', 'LFO Tool (sidechain)'], paid: ['FabFilter Pro-Q 3', 'Xfer LFO Tool', 'Waves SSL G-Bus', 'FabFilter Pro-L 2', 'iZotope Insight 2'] },
  altrock:   { free: ['GVST GClip', 'Valhalla Supermassive', 'TDR Nova'], paid: ['UAD Marshall Plexi', 'FabFilter Saturn 2', 'Soundtoys Decapitator', 'Waves SSL 4000'] },
  metal:     { free: ['GVST GClip', 'TDR Nova', 'Limiter No6'], paid: ['FabFilter Pro-Q 3', 'Waves SSL G-Bus', 'UAD Neve 1073', 'FabFilter Pro-L 2', 'Soundtoys Decapitator'] },
  punk:      { free: ['GVST GClip', 'TDR Nova', 'Valhalla Supermassive (minimal use)'], paid: ['Waves SSL Channel', 'UAD 1176 LN', 'FabFilter Pro-L 2'] },
  folk:      { free: ['Valhalla Supermassive', 'CHOW Tape', 'TDR Nova'], paid: ['UAD Studer A800', 'Soundtoys EchoBoy', 'Waves Renaissance Compressor'] },
  jazz:      { free: ['Valhalla Supermassive', 'CHOW Tape', 'TDR Nova'], paid: ['UAD Fairchild 670', 'Waves Kramer Master Tape', 'Soundtoys EchoBoy'] },
  blues:     { free: ['CHOW Tape', 'GVST GClip', 'Valhalla Supermassive'], paid: ['UAD Ampex ATR-102', 'Waves J37 Tape', 'Soundtoys Radiator'] },
  latin:     { free: ['Valhalla Supermassive', 'TDR Nova', 'OTT'], paid: ['UAD Neve 1073', 'Waves CLA-76', 'Soundtoys EchoBoy', 'FabFilter Pro-Q 3'] },
  reggaeton: { free: ['OTT', 'Valhalla Supermassive', 'LFO Tool'], paid: ['FabFilter Pro-L 2', 'Waves SSL G-Bus', 'Xfer LFO Tool'] },
  reggae:    { free: ['Valhalla Supermassive (heavy)', 'CHOW Tape', 'TDR Nova'], paid: ['UAD Roland RE-201 Space Echo', 'Soundtoys EchoBoy', 'Waves H-Delay'] },
  afrobeats: { free: ['OTT', 'Valhalla Supermassive', 'TDR Nova'], paid: ['FabFilter Pro-L 2', 'Waves SSL G-Bus', 'iZotope Ozone 10'] },
  kpop:      { free: ['OTT', 'Valhalla Supermassive', 'TDR Nova'], paid: ['FabFilter Pro-Q 3', 'Waves SSL G-Bus', 'FabFilter Pro-L 2', 'iZotope Nectar 3'] },
  neosoul:   { free: ['Valhalla Supermassive', 'CHOW Tape', 'TDR Nova'], paid: ['UAD LA-2A', 'Waves J37 Tape', 'Soundtoys EchoBoy', 'FabFilter Pro-Q 3'] },
  gospel:    { free: ['Valhalla Supermassive', 'TAL-Reverb-4', 'TDR Nova'], paid: ['UAD Ocean Way Studios', 'Waves SSL G-Bus', 'FabFilter Pro-Q 3'] },
  ss:        { free: ['Valhalla Supermassive', 'CHOW Tape', 'TDR Nova'], paid: ['UAD Studer A800', 'Waves Renaissance Compressor', 'Soundtoys EchoBoy'] },
  funk:      { free: ['CHOW Tape', 'TDR Nova', 'Valhalla Supermassive'], paid: ['UAD 1176 LN', 'Waves CLA-2A', 'Soundtoys Decapitator', 'FabFilter Pro-Q 3'] },
  soul:      { free: ['CHOW Tape', 'Analog Obsession LALA', 'Valhalla Supermassive'], paid: ['UAD LA-2A', 'Waves J37 Tape', 'Soundtoys Radiator', 'FabFilter Pro-Q 3'] },
  indie:     { free: ['CHOW Tape', 'Valhalla Supermassive', 'GVST GClip'], paid: ['Soundtoys Crystallizer', 'FabFilter Saturn 2', 'UAD EMT 140 Plate'] },
  tvmusical: { free: ['Valhalla Supermassive', 'TAL-Reverb-4', 'TDR Nova'], paid: ['UAD Ocean Way Studios', 'Waves Abbey Road TG12345', 'FabFilter Pro-Q 3'] },
  parody:    { free: ['Match source genre — see relevant entry'], paid: ['Match source genre — see relevant entry'] },
  comedy:    { free: ['TDR Nova', 'Valhalla Supermassive'], paid: ['FabFilter Pro-Q 3', 'Waves CLA Vocals', 'iZotope Nectar 3'] },
  children:  { free: ['Valhalla Supermassive', 'TDR Nova', 'TAL-Reverb-4'], paid: ['Waves Renaissance Compressor', 'FabFilter Pro-Q 3'] },
  brazilian: { free: ['CHOW Tape', 'Valhalla Supermassive', 'TDR Nova'], paid: ['UAD Studer A800', 'Waves J37 Tape', 'Soundtoys EchoBoy'] },
  amapiano:  { free: ['OTT', 'Valhalla Supermassive', 'LFO Tool'], paid: ['FabFilter Pro-L 2', 'Waves SSL G-Bus', 'Xfer LFO Tool', 'iZotope Ozone 10'] },
  dancehall: { free: ['Valhalla Supermassive (heavy)', 'OTT', 'CHOW Tape'], paid: ['UAD Roland RE-201', 'FabFilter Pro-L 2', 'Soundtoys EchoBoy'] },
  bollywood: { free: ['Valhalla Supermassive', 'TAL-Reverb-4', 'TDR Nova'], paid: ['UAD Ocean Way Studios', 'FabFilter Pro-Q 3', 'Waves SSL G-Bus'] },
  arabesque: { free: ['Valhalla Supermassive', 'CHOW Tape', 'TDR Nova'], paid: ['UAD EMT 140 Plate', 'Waves Renaissance Compressor', 'FabFilter Pro-Q 3'] },
  mandopop:  { free: ['OTT', 'Valhalla Supermassive', 'TDR Nova'], paid: ['FabFilter Pro-Q 3', 'FabFilter Pro-L 2', 'Waves SSL G-Bus', 'iZotope Nectar 3'] },
};

const MASTERING_TARGETS = {
  pop:       { lufs: '-14 LUFS (streaming)', dynamicRange: 'DR 7–9', brightness: 'Bright (8–14 kHz shelf +1.5 dB)', stereoWidth: 'Wide (>0.85)', notes: 'Max loudness within streaming normalization. Punchy, clean, competitive.' },
  hiphop:    { lufs: '-9 to -12 LUFS', dynamicRange: 'DR 5–7', brightness: 'Warm-bright (air at 12 kHz)', stereoWidth: 'Moderate-wide', notes: '808 sub must translate on laptop speakers — check mono. Heavy limiting expected.' },
  rnb:       { lufs: '-12 to -14 LUFS', dynamicRange: 'DR 8–10', brightness: 'Warm (subtle air only)', stereoWidth: 'Moderate', notes: 'Preserve vocal dynamics. Warmth and intimacy over loudness.' },
  rock:      { lufs: '-11 to -13 LUFS', dynamicRange: 'DR 8–11', brightness: 'Bright with mid presence', stereoWidth: 'Wide guitars', notes: 'Energy and punch. Allow more dynamics than pop.' },
  country:   { lufs: '-13 to -14 LUFS', dynamicRange: 'DR 9–11', brightness: 'Bright and clear', stereoWidth: 'Natural', notes: 'Preserve acoustic guitar transients. Warm but clear.' },
  edm:       { lufs: '-7 to -9 LUFS (club)', dynamicRange: 'DR 4–6', brightness: 'Air heavy (14 kHz +2 dB)', stereoWidth: 'Maximum', notes: 'Loudest genre. Club systems expect extreme loudness. Check mono compatibility.' },
  altrock:   { lufs: '-11 to -13 LUFS', dynamicRange: 'DR 8–10', brightness: 'Mid-forward', stereoWidth: 'Wide', notes: 'Grit and energy. Allow some clipping for character.' },
  metal:     { lufs: '-9 to -11 LUFS', dynamicRange: 'DR 6–8', brightness: 'Bright high-mid (4–6 kHz)', stereoWidth: 'Wide (guitars)', notes: 'Tight and crushing. Kick and guitar must cut without muddiness.' },
  punk:      { lufs: '-12 to -14 LUFS', dynamicRange: 'DR 7–9', brightness: 'Mid-bright', stereoWidth: 'Narrow-moderate', notes: 'Raw energy over polish. Slight edge/distortion acceptable.' },
  folk:      { lufs: '-14 to -16 LUFS', dynamicRange: 'DR 11–14', brightness: 'Natural', stereoWidth: 'Moderate', notes: 'Most dynamic genre. Preserve performance nuance. No heavy limiting.' },
  jazz:      { lufs: '-16 to -18 LUFS', dynamicRange: 'DR 12–16', brightness: 'Warm-natural', stereoWidth: 'Wide ensemble', notes: 'Preserve full dynamic range. No brickwall limiting.' },
  blues:     { lufs: '-14 to -16 LUFS', dynamicRange: 'DR 10–13', brightness: 'Warm', stereoWidth: 'Moderate', notes: 'Analog warmth. Tape saturation before limiting.' },
  latin:     { lufs: '-13 to -14 LUFS', dynamicRange: 'DR 8–10', brightness: 'Bright and punchy', stereoWidth: 'Wide percussion', notes: 'Percussive transients must punch through. Bright and energetic.' },
  reggaeton: { lufs: '-9 to -11 LUFS', dynamicRange: 'DR 5–7', brightness: 'Bright (vocal clarity)', stereoWidth: 'Wide', notes: 'Loud and punchy. Dembow kick+snare must drive through everything.' },
  reggae:    { lufs: '-13 to -15 LUFS', dynamicRange: 'DR 9–12', brightness: 'Warm-dark', stereoWidth: 'Moderate', notes: 'Preserve bass weight. Echo tails need headroom.' },
  afrobeats: { lufs: '-10 to -12 LUFS', dynamicRange: 'DR 6–8', brightness: 'Bright and airy', stereoWidth: 'Wide', notes: 'Competitive loudness. Percussion and vocal must pop.' },
  kpop:      { lufs: '-8 to -10 LUFS', dynamicRange: 'DR 5–7', brightness: 'Very bright (K-pop signature)', stereoWidth: 'Maximum', notes: 'Extremely loud and polished. Every element must sparkle.' },
  neosoul:   { lufs: '-13 to -15 LUFS', dynamicRange: 'DR 9–12', brightness: 'Warm with air', stereoWidth: 'Moderate', notes: 'Groove and warmth. Preserve dynamics and musical feel.' },
  gospel:    { lufs: '-12 to -14 LUFS', dynamicRange: 'DR 9–12', brightness: 'Full and rich', stereoWidth: 'Wide choir', notes: 'Room to breathe. Choir dynamics and lead vocal must coexist.' },
  ss:        { lufs: '-14 to -16 LUFS', dynamicRange: 'DR 11–14', brightness: 'Natural', stereoWidth: 'Intimate', notes: 'Preserve performance vulnerability. No over-compression.' },
  funk:      { lufs: '-12 to -14 LUFS', dynamicRange: 'DR 9–11', brightness: 'Mid-bright', stereoWidth: 'Wide horns', notes: 'Pocket and groove over loudness. Horns must cut, bass must thump.' },
  soul:      { lufs: '-13 to -15 LUFS', dynamicRange: 'DR 10–12', brightness: 'Warm-bright', stereoWidth: 'Moderate-wide', notes: 'Vintage warmth. Dynamics for emotional swells. Avoid brick-walling.' },
  indie:     { lufs: '-13 to -16 LUFS', dynamicRange: 'DR 9–14', brightness: 'Varies (lo-fi → bright)', stereoWidth: 'Varies', notes: 'Aesthetic-first. Sometimes intentionally lo-fi or saturated. No formula.' },
  tvmusical: { lufs: '-13 to -16 LUFS', dynamicRange: 'DR 10–14', brightness: 'Theatrical-bright', stereoWidth: 'Wide pit orchestra', notes: 'Theatrical dynamics — quiet to belted. No brickwall. Vocal must sit forward.' },
  parody:    { lufs: 'Match source genre EXACTLY', dynamicRange: 'Match source genre', brightness: 'Match source genre', stereoWidth: 'Match source genre', notes: 'Production must be sincere. Bad production kills the joke.' },
  comedy:    { lufs: '-12 to -14 LUFS', dynamicRange: 'DR 8–10', brightness: 'Bright vocal clarity', stereoWidth: 'Standard', notes: 'Clarity is everything — every punchline must land. Production never the joke.' },
  children:  { lufs: '-13 to -15 LUFS', dynamicRange: 'DR 9–12', brightness: 'Bright and present', stereoWidth: 'Stereo fun', notes: 'Playful and clear. Vocal upfront. Avoid harsh frequencies (kid ears).' },
  brazilian: { lufs: '-14 to -16 LUFS', dynamicRange: 'DR 11–14', brightness: 'Warm-natural', stereoWidth: 'Moderate-wide', notes: 'Preserve performance — bossa especially needs dynamics and breath.' },
  amapiano:  { lufs: '-10 to -12 LUFS', dynamicRange: 'DR 6–8', brightness: 'Sub-heavy with air', stereoWidth: 'Wide pads', notes: 'Log drum sub must thump. Vocal upfront. Modern competitive loudness.' },
  dancehall: { lufs: '-9 to -11 LUFS', dynamicRange: 'DR 5–7', brightness: 'Bright vocal', stereoWidth: 'Wide', notes: 'Loud and punchy like reggaeton. Riddim drives, vocal cuts through.' },
  bollywood: { lufs: '-11 to -13 LUFS', dynamicRange: 'DR 8–11', brightness: 'Cinematic-bright', stereoWidth: 'Maximum strings', notes: 'Cinematic dynamics — quiet verses to belted antara peaks. Lead vocal forward.' },
  arabesque: { lufs: '-13 to -15 LUFS', dynamicRange: 'DR 10–13', brightness: 'Warm-natural', stereoWidth: 'Wide oud/ney', notes: 'Preserve microtonal nuance. No aggressive limiting that crushes quarter-tones.' },
  mandopop:  { lufs: '-10 to -12 LUFS', dynamicRange: 'DR 6–8', brightness: 'Polished bright', stereoWidth: 'Maximum', notes: 'Modern polished loudness. Every element sparkles. Vocal pristine.' },
};

// ═══════════════════════════════════════════════════════════════════════════
// SUBSTYLE_FX_OVERRIDES — substyles that architecturally diverge from their
// genre's default FX profile. Each entry is a PARTIAL override — only the
// fields that diverge are listed; everything else inherits the genre default.
//
// Used by buildProductionData(genre, substyle) to merge override on top of
// GENRE_FX_PROFILES[genre]. So a Doom Metal song gets metal as base + doom-
// specific reverb/delay/eq overrides, not generic metal tight-room FX.
//
// Coverage criteria: only substyles whose production aesthetic is notably
// different from their genre default. Most substyles inherit cleanly.
// ═══════════════════════════════════════════════════════════════════════════
const SUBSTYLE_FX_OVERRIDES = {
  // ── Pop divergence ─────────────────────────────────────────────────────
  'Bedroom Pop':         { reverb: 'Long ambient bath (2.5–4s) + cassette tape pre-delay 80ms + slight wow/flutter', delay: 'Ping-pong with high-cut filter (rolled off above 4 kHz) — lo-fi character', compression: 'No bus glue — preserve uneven dynamics. Slight tape saturation on master', eq: 'High-cut at 12 kHz (no air shelf), low boost 80–150 Hz for bedroom warmth, gentle mud-cut at 350 Hz', width: 'Centered intimate — slight stereo widener on backing harmony only', sidechain: 'None — bedroom-pop is anti-pump aesthetic' },
  'Hyper-Pop':           { reverb: 'Hard plate (0.6s) on glitched drums + ultra-short on vocal (no decay tail) + occasional gated reverb', delay: 'Pitched delay (octave up + down) + bit-crushed slap + glitch-cut feedback', compression: 'Multi-band brick-wall limiting — let the master clip intentionally for distortion', eq: 'Maximum air at 16 kHz + extreme sub at 30–50 Hz + scoop everything else (V-shaped EQ)', width: 'Maximum stereo on saw-wave synths — saturate the field', sidechain: 'Heavy 1/16-note sidechain pump on pads (8–12 dB) — glitch-pumped' },
  'Pop Ballad':          { reverb: 'Lush concert hall (2.5–4s) on lead vocal + medium plate on piano + long string verb', delay: 'Long quarter-note tails on vocal harmonies (no slapback)', compression: 'Optical LA-2A on lead vocal preserving dynamics — gentle bus glue (1–2 dB GR max)', eq: 'Warm 200–400 Hz on piano, air shelf at 12 kHz on vocal, conservative low-end (no sub boost)', width: 'Centered piano + vocal, wide string section', sidechain: 'NONE — ballads are anti-pump. Let the dynamics breathe' },
  'Pop-Rap Rock':        { reverb: 'Warm room ambience (1.5s) on drum kit + medium plate on rapped vocal + long hall on featured-vocalist chorus', delay: 'Slapback on rapped verse + 1/4 ping-pong on power-chord guitar fills', compression: 'Parallel NY compression on real drums + 1176 on rapped vocal + LA-2A on featured-vocalist chorus', eq: 'Mid-forward 800 Hz on power chords + presence 4 kHz on rapped vocal + air on featured chorus', width: 'Hard-pan power chords L/R, mono kick/bass/rap-vocal, wide featured-chorus stack', sidechain: 'Light kick→bass pump only — live-band feel over heavy production' },
  // ── Metal divergence ───────────────────────────────────────────────────
  'Doom Metal':          { reverb: 'Massive cathedral (5–8s) on EVERYTHING — guitar, bass, vocal, drums all drowning', delay: 'Long quarter-note feedback delays on guitar (2 sec+), no fast slapback', compression: 'Minimal — preserve the slow dynamic crawl. Maybe gentle bus glue (1–2 dB)', eq: 'MASSIVE low end — boost 50–100 Hz heavily, cut 800 Hz for sludge, smooth high roll-off above 8 kHz', width: 'Wide guitar + bass — let the drone fill the field', sidechain: 'NONE — doom is anti-pump, the drone IS the song' },
  'Avant-Garde Metal':   { reverb: 'VARIES PER SECTION — gated metal verb on heavy parts, hall on operatic, dry on clown-voice spoken — vocal character switching IS the FX strategy', delay: 'Per-section delay matched to vocal character (pitched on operatic, slap on aggressive, none on whispered)', compression: 'Variable per section — heavy on rhythm guitar, gentle on operatic vocal, dynamic on theatrical sections', eq: 'Eclectic — apply genre-appropriate EQ per section (folk-modal sections get warm acoustic EQ, metal sections get scooped mids)', width: 'Maximum width on orchestral pivots, narrowed for intimate spoken sections', sidechain: 'None — preserves the textural variety' },
  'Black Metal':         { reverb: 'Long atmospheric hall (4–6s) on EVERYTHING — INTENTIONALLY OVERPROCESSED, treble-heavy', delay: 'Long feedback delay on tremolo guitar, no slapback', compression: 'Minimal compression — let the tremolo wall be raw and unmastered. Hard limit at the END only', eq: 'TREBLE-HEAVY MIX — boost 8–12 kHz aggressively, scoop 200–500 Hz for thinness, cut sub heavily (this is the genre signature lo-fi aesthetic, NOT a flaw)', width: 'Maximum stereo wall — guitars + tremolo doubles fill the field completely', sidechain: 'None — anti-modern-mix aesthetic' },
  // ── Jazz divergence ────────────────────────────────────────────────────
  'Free Jazz':           { reverb: 'Live-room natural (1.5s) — capture the cacophony as-recorded', delay: 'NONE — preserve the chaos as-played', compression: 'NO COMPRESSION on the master — the dynamics ARE the music. Gentle peak limiting only at extreme moments', eq: 'Natural full-range — preserve the screaming sax multiphonics as captured', width: 'Wide ensemble capture — let the players occupy the field naturally', sidechain: 'None — anti-mix aesthetic' },
  'Vocal Jazz':          { reverb: 'Intimate vintage chamber (1.8s) on vocal + plate on piano + brushed-snare room ambience', delay: 'Vintage tape echo (1/8 + 1/4 dotted) on lead vocal — light slapback character', compression: 'Vintage tube optical (Fairchild-style) on lead vocal — color over control. Gentle bus glue', eq: 'Warm 300–500 Hz on lead vocal, air at 8 kHz, smooth high-end (no harshness)', width: 'Centered intimate vocal, traditional stereo ensemble', sidechain: 'None — preserve dynamics' },
  'Smooth Jazz':         { reverb: 'Polished long plate (2.5s) on soprano sax + chamber on vocal — the genre signature glassy reverb', delay: 'Subtle 1/4 dotted on lead', compression: 'Polished bus glue (3–4 dB GR) — the smooth-jazz signature compressed-loudness', eq: 'Bright air at 14 kHz on sax, warm 200–400 Hz on Rhodes, scoop 700 Hz for polish', width: 'Wide synth pads + sax doubled, mono bass and kick', sidechain: 'Light kick→bass — polished R&B-influenced FX' },
  // ── R&B / Funk divergence ──────────────────────────────────────────────
  'Quiet Storm':         { reverb: 'LUSH long chamber (3–4s) on whispered vocal — the genre signature atmospheric verb', delay: 'Long quarter-note tails on vocal — no slapback (Quiet Storm is anti-slap)', compression: 'Vintage tube optical on vocal preserving the whispered intimacy — minimal bus comp', eq: 'Smooth warm — boost 200 Hz, gentle air at 10 kHz, high-cut at 14 kHz for analog-era warmth', width: 'Centered intimate vocal, wide synth pad bath', sidechain: 'None — preserve the slow-burn feel' },
  // ── EDM divergence ─────────────────────────────────────────────────────
  'Trance':              { reverb: 'Long euphoric pad reverb (4–8s) on supersaw lead + medium hall on snare', delay: 'Massive 1/4 dotted ping-pong with high feedback (genre signature) + reverse-reverb sweep pre-drop', compression: 'Sidechain pump on pads (10–14 dB — heavier than generic edm), heavy bus limiting for euphoric loudness', eq: 'Maximum air at 16 kHz on supersaw lead, deep mid-scoop for clarity, 50 Hz sub boost', width: 'Maximum stereo width on supersaw — fill the field completely', sidechain: 'HEAVY 4/4 sidechain pump (genre signature) — pads breathe with the kick' },
  'Drum & Bass':         { reverb: 'Short room on snare + medium plate on amen break + atmospheric pad verb', delay: '1/8 ping-pong on vocal + glitched stutter on drum fills', compression: 'Multi-band aggressive on reese bass — sidechain bass to kick AGGRESSIVELY for clarity', eq: 'Reese bass deep sub 30–60 Hz + scooped mids 400 Hz + amen break bright 4 kHz', width: 'Mono reese bass + wide stereo amen break + wide pads', sidechain: 'AGGRESSIVE kick→bass sidechain (8–10 dB) — the reese bass needs to duck for kick clarity' },
  'Dubstep':             { reverb: 'Short snare verb (0.4s) + atmospheric pad verb on breakdown — wobble bass DRY', delay: 'Stuttered 1/16 delay on synth tease, no delay on the wobble drop', compression: 'Heavy multi-band on the wobble bass — squashed for power. Hard bus limiting', eq: 'EXTREME low end — boost 30–60 Hz on wobble + scoop 200–400 Hz + boost 3–5 kHz for snare attack', width: 'Mono wobble bass + wide stereo synth tease + wide reverb tail', sidechain: 'Heavy kick→wobble pump for clarity' },
  'Ambient / IDM':       { reverb: 'Massive evolving reverb (10s+) — Ambient is reverb-AS-instrument', delay: 'Long polyrhythmic delays + glitched stutter on IDM beats', compression: 'NO bus compression — preserve evolving dynamics. Gentle peak limiting only', eq: 'Full-spectrum natural — preserve field-recording textures, gentle high-cut to taste', width: 'MAXIMUM stereo field — Ambient lives in the spatial dimension', sidechain: 'None — anti-pump aesthetic, except IDM glitches may have stutter-pumps' },
  'Techno':              { reverb: 'Short industrial room (0.8s) — keep it tight and loop-friendly', delay: 'Short slap on hi-hats only — Techno avoids long delay tails', compression: 'Hard bus compression for industrial loudness, sidechain pump on synth loops', eq: 'Industrial mid-forward — boost 800 Hz–2 kHz on synth loops + deep sub on kick + scoop air', width: 'Centered hypnotic loop, slight width on synth atmospheres', sidechain: 'Moderate kick→synth pump for industrial drive' },
  // ── Hip-Hop divergence ─────────────────────────────────────────────────
  'Phonk':               'inherit-genre-but-add: Tape saturation + vinyl crackle + lo-fi pitch-down on Memphis vocal samples + heavy distortion on 808 (the Phonk genre signature) + spring reverb on snare. Mix is intentionally ROUGH and lo-fi — opposite of polished hiphop.',
  // ── Reggae-Rock divergence ─────────────────────────────────────────────
  'Reggae-Rock':         { reverb: 'Spring reverb (3s) on guitar + dub plate on snare + huge hall on bridge sections — borrows reggae FX over altrock defaults', delay: '1/4 dotted echoes on EVERYTHING (the reggae signature) + dub-style feedback on bridge', compression: 'Gentle optical on vocal, low bus comp for live-band dynamics', eq: 'Bass-forward 80–120 Hz, scooped mids on guitar, warm vocal — borrows reggae FX', width: 'Rhythm guitar wide, walking bass center', sidechain: 'Light kick→bass — closer to reggae than altrock' },
  // ── Folk divergence ────────────────────────────────────────────────────
  'Murder Ballad / Dark Folk': { reverb: 'Long sparse hall (4s) on vocal + drone-bed reverb sustaining + sparse instrumentation', delay: 'Long quarter-note tails on vocal — atmospheric, doom-leaning', compression: 'Minimal — preserve the slow dynamic build. Vintage tube color on vocal', eq: 'Warm low-mid 200–400 Hz on acoustic, smooth high roll-off, sustained drone bed', width: 'Centered intimate vocal, sparse stereo drone', sidechain: 'None — anti-pump aesthetic' },
  'Bluegrass Folk':      { reverb: 'Live-room close-mic (0.8s) — bluegrass is acoustic-only, mic the room with players in a circle', delay: 'NONE — bluegrass is dry-acoustic by tradition', compression: 'Vintage tube optical on lead vocal preserving high-lonesome dynamics — gentle ensemble bus comp', eq: 'Bright on banjo (8–10 kHz), warm on upright bass (200 Hz), natural acoustic full-range', width: 'Traditional stereo — fiddle/mandolin/banjo each in their own pan position', sidechain: 'None — preserve acoustic dynamics' },
  'Celtic / Irish Folk': { reverb: 'Pub-room ambience (2s) on group vocal + bright hall on fiddle + bodhrán close-mic — captures the live-pub feel', delay: 'Subtle slapback on lead vocal — vintage analog character', compression: 'Light optical on vocal, dynamic group ensemble', eq: 'Bright fiddle 6 kHz, warm acoustic 200–400 Hz, presence on tin whistle', width: 'Wide group vocal, fiddle and whistle stereo-distributed', sidechain: 'None — preserve pub-room feel' }
};

// ═══════════════════════════════════════════════════════════════════════════
// PRODUCTION INTENSITY LAYER
// Aggression / mood / tier modulate the genre's baseline production texture.
// Mood overlay applies to all genres (sad pop ≠ angry pop in production terms).
// Aggression overlay is rap-specific (mellow/heat/rage from the UI dial).
// Tier overlay is universal (radio = max polished, archival = audiophile DR).
// ═══════════════════════════════════════════════════════════════════════════
const MOOD_PRODUCTION_OVERLAYS = {
  sad:          { reverb: 'longer, wetter plate or hall (2.5s+)', dynamics: 'preserve quietness, no over-limiting', notes: 'space and air carry the emotion' },
  melancholic:  { reverb: 'long washy plate', dynamics: 'preserve dynamics', notes: 'distance and reverb tails over brightness' },
  angry:        { compression: 'parallel bus comp 6-8 dB GR + fast-attack FET on drums', distortion: 'tape/transistor drive on drum+bass bus, +3 dB harmonic grit', dynamics: 'crushed to a wall, DR 5-6', notes: 'abrasive, in-your-face, transients clipped' },
  defiant:      { compression: 'VCA bus 4-5 dB GR, mid-forward', distortion: 'light saturation on snare and vocal around 2 kHz', dynamics: 'tight, controlled punch', notes: 'forward and hard but not crushed' },
  romantic:     { reverb: 'warm chamber', dynamics: 'preserve breath', notes: 'intimate, close, warm' },
  hopeful:      { reverb: 'bright hall 1.8-2.2s, +2 dB air shelf at 14 kHz on tails', dynamics: 'open, transient-preserved', eq: 'lifted high end, clean low-mids around 300 Hz', notes: 'expansive, rising brightness' },
  dark:         { reverb: 'long dark plate, low-pass tails', dynamics: 'compressed', notes: 'low-mid focus, scoop highs, smoke' },
  'dark brooding':{ reverb: 'long dark plate, low-pass tails', dynamics: 'compressed', notes: 'low-mid focus, scoop highs, smoke' },
  euphoric:     { reverb: 'wide hall, long tails', dynamics: 'pumped', notes: 'maximum stereo, heavy sidechain pump' },
  energetic:    { compression: 'punchy', dynamics: 'tight transient-forward', notes: 'transients must hit hard' },
  triumphant:   { reverb: 'cathedral hall', dynamics: 'expansive', notes: 'big, open, victorious — choir tails' },
  nostalgic:    { saturation: 'tape/vinyl simulation', eq: 'rolled-off high end (-3 dB at 12 kHz)', notes: 'lo-fi vintage character, gentle wow & flutter' },
  intimate:     { reverb: 'short room (0.4s)', dynamics: 'preserve breath', notes: 'close-mic, dry, vulnerable' },
  reflective:   { reverb: 'medium plate, sustained tails', dynamics: 'gentle', notes: 'breathing room between phrases' },
  peaceful:     { reverb: 'soft chamber, long tails', dynamics: 'preserved', notes: 'gentle, no harsh transients' },
  longing:      { reverb: 'distant hall', dynamics: 'preserved', notes: 'reverb tails reach toward something' },
  bittersweet: { reverb: 'medium plate', dynamics: 'gentle', saturation: 'light tape', notes: 'warmth + sadness coexist' },
  transcendent:{ reverb: 'cathedral, infinite tails', dynamics: 'breathing', notes: 'huge stereo space, light shimmer' },
  emotional:    { reverb: 'medium-long plate', dynamics: 'preserved', notes: 'space for the vocal to break' },
  anxious:      { reverb: 'tight room, slight tremolo', dynamics: 'compressed', notes: 'claustrophobic, tightening' },
  devastated:   { reverb: 'long distant hall', dynamics: 'preserved with sudden swells', notes: 'space + sudden rises' },
  rebellious:   { compression: 'harder bus, FET on drums', distortion: 'saturation on guitars/bass', dynamics: 'tight', notes: 'edge and attitude — slight grit' },
  tender:       { reverb: 'soft warm chamber', dynamics: 'preserve breath, micro-dynamics audible', notes: 'intimate, close-mic, gentle handling' },
  playful:      { compression: 'punchy on transients', dynamics: 'bouncy', notes: 'bright, airy, lighthearted attack' },
  cinematic:    { reverb: 'scoring-stage hall 3-4s, pre-delay 40ms', dynamics: 'wide DR 12+, no limiting', eq: 'sub bed at 30-50 Hz, lush highs at 8 kHz', notes: 'trailer-scale dynamics, quiet-to-huge swells' },
  dreamy:       { reverb: 'shimmer/ambient bath 4-6s + reverse pre-verb', delay: 'modulated 1/4 note, high-cut at 4 kHz', eq: 'soft high roll-off, no harsh transients', notes: 'washed, smeared, anti-punch' },
  aggressive:   { compression: 'parallel + bus limiting maxed', distortion: 'clip/saturate drums and lead', dynamics: 'crushed, DR 5', notes: 'wall-of-sound, hard transients' },
  anthemic:     { reverb: 'arena hall 2.5s on vocal + gang-vocal room', dynamics: 'big but punchy', eq: 'presence at 3-4 kHz, wide stereo', notes: 'crowd-scale, hands-up lift' },
  ethereal:     { reverb: 'cathedral + shimmer, near-infinite tails', dynamics: 'breathing, micro-dynamics audible', eq: 'airy top, scooped low-mids', notes: 'weightless, floating, vast space' },
  epic:         { reverb: 'huge scoring hall 3s, choir tails', dynamics: 'expansive with big swells', eq: 'sub power + bright brass top', notes: 'monumental, orchestral scale' },
  hype:         { compression: 'punchy transient-forward bus', distortion: 'light drum saturation', dynamics: 'bouncy and loud', notes: 'high-energy, club-loud, forward momentum' },
  chaotic:      { compression: 'aggressive, pumping', distortion: 'bitcrush + clip on multiple buses', dynamics: 'jagged, unpredictable swells', notes: 'unstable, glitchy, maximal' },
};

const AGGRESSION_PRODUCTION_OVERLAYS = {
  mellow: { compression: '1 step softer', reverb: '1 step wetter', distortion: 'none', loudness: '−2 dB vs genre baseline', notes: 'preserve breath, dynamic range, intimate close-mic feel' },
  mid:    { compression: 'genre baseline', reverb: 'baseline', distortion: 'none', loudness: 'genre baseline', notes: 'genre-default intensity' },
  heat:   { compression: '1 step harder', reverb: 'baseline', distortion: 'subtle saturation on drums', loudness: '+1 dB vs baseline', notes: 'present and forward, harder transients' },
  rage:   { compression: 'parallel + bus limiting maxed', reverb: 'drier (1 step less)', distortion: 'aggressive saturation/clipping on drums and lead', loudness: '+3 dB vs baseline', notes: 'in-your-face, distorted, compressed to a wall' },
};

const TIER_PRODUCTION_OVERLAYS = {
  radio:     { ceiling: 'maximum loudness within streaming normalization', dynamics: 'compressed for laptop / earbud translation', polish: 'pristine, no rough edges' },
  street:    { ceiling: 'standard genre loudness', dynamics: 'genre default', polish: 'genre default' },
  conscious: { ceiling: 'preserve dynamics for craft', dynamics: 'allow more DR than radio', polish: 'natural, instrument character preserved' },
  archival:  { ceiling: 'audiophile master, preserve full DR', dynamics: 'no brickwalling — DR 11+', polish: 'transparent — every fingertip and breath audible' },
};

// Aggression and tier also nudge the Suno engine knobs (weirdness / styleInfluence).
// Heavier aggression = more genre-locked (tighter to the rap genre's production codex).
// Higher tier = less generic = +weirdness; radio tier = more locked = +styleInfluence.
const AGGRESSION_SUNO_MODIFIERS = {
  mellow: { weirdness: -5, styleInfluence: 0   },
  mid:    { weirdness: 0,  styleInfluence: 0   },
  heat:   { weirdness: +5, styleInfluence: +5  },
  rage:   { weirdness: +10, styleInfluence: +10 },
};

const LYRIC_TIER_SUNO_MODIFIERS = {
  radio:     { weirdness: -10, styleInfluence: +10 },
  street:    { weirdness: 0,   styleInfluence: 0   },
  conscious: { weirdness: +5,  styleInfluence: -5  },
  archival:  { weirdness: +10, styleInfluence: -10 },
};

// Compose the production note injected into the LLM prompt. Genre-authentic,
// mood-overlaid, aggression-overlaid (hip-hop), tier-overlaid. Returns '' if
// no FX/mastering data exists for the genre (defensive fallback).
function _prodNoteOverlays(c) {
  const { mood, aggression, genre, lyricTier } = c;

  // Word-boundary match — handles multi-select moods like "Emotional + Hopeful"
  // and case variants. Pick first match to keep the overlay block focused.
  // Two-word keys (e.g. "dark brooding") are checked BEFORE single-word keys so
  // they don't get pre-empted by their constituent words.
  const moodNorm = ' ' + String(mood || '').toLowerCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  let moodKey = '';
  let moodOverlay = null;
  const moodKeys = Object.keys(MOOD_PRODUCTION_OVERLAYS).sort((a, b) => b.length - a.length);
  for (const k of moodKeys) {
    if (moodNorm.includes(' ' + k + ' ')) {
      moodKey = k;
      moodOverlay = MOOD_PRODUCTION_OVERLAYS[k];
      break;
    }
  }

  const aggrKey = String(aggression || '').trim().toLowerCase();
  // Aggression dial applies to all intensity-bearing genres, not just hip-hop.
  // The overlay text is genre-neutral; the UI passes aggression for hip-hop today,
  // so widening the gate is safe and forward-compatible for other genres.
  const AGGR_OVERLAY_GENRES = new Set(['hiphop','rock','metal','punk','edm','reggaeton','altrock','dancehall','afrobeats']);
  const aggrOverlay = (AGGR_OVERLAY_GENRES.has(genre) && AGGRESSION_PRODUCTION_OVERLAYS[aggrKey]) ? AGGRESSION_PRODUCTION_OVERLAYS[aggrKey] : null;

  const tierKey = String(lyricTier || '').trim().toLowerCase();
  const tierOverlay = TIER_PRODUCTION_OVERLAYS[tierKey];
  return { moodKey, moodOverlay, aggrKey, aggrOverlay, tierKey, tierOverlay };
}

function _prodNoteOverlayText(c) {
  const { moodKey, moodOverlay, aggrKey, aggrOverlay, tierKey, tierOverlay, genre, mood, opts } = c;

  const fmtOverlay = (label, obj) =>
    `${label}: ${Object.entries(obj).map(([k, v]) => `${k} = ${v}`).join(' · ')}`;

  const overlays = [];
  if (moodOverlay) overlays.push(fmtOverlay(`MOOD OVERLAY (${moodKey})`, moodOverlay));
  if (aggrOverlay) overlays.push(fmtOverlay(`AGGRESSION OVERLAY (${aggrKey})`, aggrOverlay));
  if (tierOverlay && tierKey !== 'street') overlays.push(fmtOverlay(`TIER OVERLAY (${tierKey})`, tierOverlay));

  // Wave 5q — Tresillo (3-3-2) groove directive, emitted from inside the
  // production note so it travels with PRODUCTION DNA to every call site.
  const tresilloNote = buildTresilloNote({
    genre, mood, substyle: opts.substyle, bpm: opts.bpm, tropicalPop: opts.tropicalPop,
    mode: (opts.tresillo || 'auto'), vocalRide: (opts.tresilloVocal || 'auto'),
  });
  return { overlays, tresilloNote };
}

function buildProductionNote(genre, mood, aggression, lyricTier, opts = {}) {
  const fx = GENRE_FX_PROFILES[genre] || {};
  const mst = MASTERING_TARGETS[genre] || {};
  if (!fx.reverb && !mst.lufs) return '';
  const c = { genre, mood, aggression, lyricTier, opts, fx, mst };
  Object.assign(c, _prodNoteOverlays(c));
  Object.assign(c, _prodNoteOverlayText(c));
  const { overlays, tresilloNote } = c;
  return `\n\n🎛️ PRODUCTION DNA — fold this concrete vocabulary into the SONG PROMPT "Texture" line and the PRODUCTION BRIEF blocks. Generic descriptors ("warm production") are not enough — Suno needs specific FX choices to produce the right sound:
• REVERB: ${fx.reverb || 'medium hall'}
• DELAY: ${fx.delay || '1/4 note'}
• COMPRESSION: ${fx.compression || 'standard VCA bus'}
• EQ: ${fx.eq || 'high-pass + air shelf'}
• STEREO: ${fx.width || 'standard stereo'}
• SIDECHAIN: ${fx.sidechain || 'light kick ducking'}
• MASTERING: ${mst.lufs || '-14 LUFS'} · ${mst.dynamicRange || 'DR 8–10'} · ${mst.brightness || 'natural'}${mst.notes ? ' · ' + mst.notes : ''}${overlays.length ? '\n\nOVERLAYS (apply on top of baseline above):\n• ' + overlays.join('\n• ') : ''}

The SONG PROMPT must reference at least 2 of these specifics in the "Texture" or "Full prompt" line. The PRODUCTION BRIEF "ARRANGEMENT BLUEPRINT" and "SONIC REFERENCES" must also draw from this vocabulary. No artist names — describe the SOUND.${tresilloNote}`;
}

module.exports = { GENRE_FX_PROFILES, GENRE_PLUGIN_CHAINS, MASTERING_TARGETS, SUBSTYLE_FX_OVERRIDES, AGGRESSION_SUNO_MODIFIERS, LYRIC_TIER_SUNO_MODIFIERS, buildProductionNote };
