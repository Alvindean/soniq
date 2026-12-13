// SONIQ Brain — Bridge, outro, intro, interlude and modulation archetypes. (A part of _brain.js, which exports everything.)
const { GENRE_LABELS } = require('./_brain-fusion-labels');

// ═══════════════════════════════════════════════════════════════════════════
// BRIDGE ARCHETYPES — Randomised per generation to prevent the same
// 2-4 bar quiet/whisper bridge appearing by default every time.
// Each archetype specifies structure, energy, delivery and lyric approach.
// ═══════════════════════════════════════════════════════════════════════════

const BRIDGE_ARCHETYPES = [
  {
    name: 'Confessional Drop',
    energy: 'low → slow build',
    bars: '4–6',
    delivery: 'Almost spoken — conversational, not sung. No melody, just cadence. Like the artist stopped performing and started talking.',
    lyric: 'One hard truth the song has been circling around but never said. Single sentence per line. No rhyme required — the honesty IS the structure.',
    production: 'Pull everything back: just one instrument (piano, guitar, or sparse pad). Vocal dry with no reverb or delay. Space between lines.',
    rule: 'BRIDGE MUST be the moment the mask comes off. Unpolished. Real. Then the final chorus returns with the full weight of what was just admitted.',
  },
  {
    name: 'Escalation Climb',
    energy: 'mid → peak intensity',
    bars: '8',
    delivery: 'Starts at verse energy, builds line by line to the most intense vocal moment in the song. The bridge IS the climax, not the chorus.',
    lyric: 'Each line raises the stakes of the conflict or emotion. Last 2 lines hit hardest — these are the lines people screenshot. Stack imagery, not narrative.',
    production: 'Drums build every 2 bars. Instrumentation layers in. Final 2 bars: full band, pushed vocal, reverb tail. Explode into final chorus.',
    rule: 'BRIDGE MUST end louder and more urgent than it started. It earns the final chorus release.',
  },
  {
    name: 'Left-Turn Narrative',
    energy: 'different texture — sideways move',
    bars: '6–8',
    delivery: 'Different vocal register or approach than any other section. If verses were sung, bridge could be half-rapped or spoken. Change the instrument.',
    lyric: 'New POV, new timeline, or new character. The bridge is a cut to a scene from the past, a letter, a conversation, or a future projection. Not a continuation — a reframe.',
    production: 'Instrument swap or featured instrument solo takes the melodic lead. Drums might drop completely or switch to half-time. Unexpected key area.',
    rule: 'BRIDGE MUST feel like a different song that makes you understand the original song better when it ends.',
  },
  {
    name: 'Rhythmic Breakdown',
    energy: 'high — groove-locked',
    bars: '4–8',
    delivery: 'Rhythmic, chant-like, almost percussive. Words land on the beat like kicks and snares. Call-and-response optional. Could be a single repeated phrase evolving.',
    lyric: 'Short, punchy lines. 2-5 syllables each. Works on repetition and slight variation — same phrase with one word changed each time. The meaning shifts through the changes.',
    production: 'Drums and bass only, or a single hypnotic instrument loop. Everything else stripped. Let the groove breathe and build tension through rhythm alone.',
    rule: 'BRIDGE MUST be physically infectious — the listener\'s head should nod before their brain processes the words.',
  },
  {
    name: 'Emotional Reversal',
    energy: 'mirror opposite of the chorus',
    bars: '4–6',
    delivery: 'If chorus is soaring and anthemic, bridge is quiet and close. If chorus is dark, bridge finds a thread of hope. The contrast IS the point.',
    lyric: 'Reframe the central metaphor of the song from the opposite direction. If the song is about loss, find what was gained. If it\'s about love, acknowledge the cost. Dual truth.',
    production: 'Harmonic shift — bridge often borrows from the relative major/minor or lands on an unexpected chord that makes the return to chorus feel like resolution.',
    rule: 'BRIDGE MUST make the final chorus sound like it means something different than it did the first time.',
  },
  {
    name: 'Pre-Outro Vamp Build',
    energy: 'medium → cascading',
    bars: '6–8 with repeating tag',
    delivery: 'Last 2 bars of the bridge repeat 2-3 times with slight melodic variation each time. The repetition creates tension that the final chorus releases.',
    lyric: 'Write the bridge as a complete thought, then isolate the last line as the repeating tag. The tag should work both as a question and an answer depending on inflection.',
    production: 'Background vocals enter on repeating tag. Layered harmonies build. Slight BPM push (feels faster without changing tempo) through drum pattern tightening.',
    rule: 'BRIDGE MUST set up the final chorus as the only possible resolution to the tension it builds.',
  },
  {
    name: 'Lyric Callback / Recontextualise',
    energy: 'same energy as verse 1, but heavier',
    bars: '4–6',
    delivery: 'Callbacks land differently once context has built. Deliver familiar lines with new emotional weight — slower, or more fragile, or harder.',
    lyric: 'Take an image or line from verse 1 and return to it — but now the circumstances have changed. Same words, entirely different meaning. The listener should feel the shift.',
    production: 'Mirror the production of verse 1 but stripped down. The familiarity of the instrumentation makes the shifted meaning land harder.',
    rule: 'BRIDGE MUST prove the song was planning this moment from the first bar. Callback creates inevitability.',
  },
  {
    name: 'Spoken Interlude / Monologue',
    energy: 'ambient — static tension',
    bars: '4–8 (flexible)',
    delivery: 'Not sung at all. Spoken directly. Could be a voicemail, a memory, an argument, an internal monologue. Raw voice, minimal or no music under it.',
    lyric: 'Write as prose, not poetry. Irregular line lengths. Real speech rhythms — sentence fragments, self-corrections, trailing thoughts. The only rule: it must be true to the character.',
    production: 'Music fades to near-silence or single sustained note/pad. Possible: ambient sound texture under the voice (rain, static, room tone). Returns with full force on final chorus.',
    rule: 'BRIDGE MUST sound like it was captured, not composed. The listener should lean in.',
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// OUTRO ARCHETYPES — Prevents the default "fade out over repeating chorus"
// ═══════════════════════════════════════════════════════════════════════════

const OUTRO_ARCHETYPES = [
  { name: 'Cold Stop', rule: 'Song ends on a single word, note, or silence mid-phrase. Abrupt. The absence of resolution IS the ending. No fade — a hard cut that leaves the listener mid-breath.' },
  { name: 'Spiral Vamp', rule: 'Outro takes the hook and slowly deconstructs it — strip instruments one by one, change one word in the hook each repeat, until only voice and one note remain. The song unravels deliberately.' },
  { name: 'Callback Resolution', rule: 'Outro returns to the opening line or image from Verse 1, but now it lands completely differently. The song ends where it began — the journey changed the meaning. No new material.' },
  { name: 'Crowd Takeover', rule: 'Final section hands the song to the audience — melody simplified to its most singable core, lyrics pared to 4-6 words max, energy rises instead of fading. Song ends at its loudest.' },
  { name: 'Dialogue / Spoken Coda', rule: 'After the final chorus, a brief spoken moment (2-4 lines) that steps outside the song — a thought, a question, a confession. Music drops completely or holds one note under it.' },
  { name: 'Harmonic Drift', rule: 'Outro lands on an unresolved chord or half-cadence and holds. Music fades slowly without resolving. The tension is intentional — the story is unresolved and the listener knows it.' },
  { name: 'Counter-Melody Ascent', rule: 'Outro strips the lead vocal and lets the counter-melody (instrument or backing voice) carry the song to its end — it was there all along, now it leads. Main vocal drops to harmonies only.' },
];

// ═══════════════════════════════════════════════════════════════════════════
// GENRE_INTRO_INTERLUDE_PREFS (Wave 4j) — per-genre weighted preferences for
// the intro + interlude pickers. Each genre's `intro` array lists archetype
// names that fit the genre's tradition; the picker uses these 70% of the time
// (per pickWeightedArchetype's bias logic) and 30% fully random for surprise.
// Genres NOT in this map fall back to uniform random across the full archetype
// list (still works — pickWeightedArchetype handles undefined preferred lists).
// ═══════════════════════════════════════════════════════════════════════════
const GENRE_INTRO_INTERLUDE_PREFS = {
  pop:       { intro: ['Vamp Intro','Build-Up','A Cappella Drop','Sample Open'],         interlude: ['Production-Only Loop','Beat-Switch'] },
  hiphop:    { intro: ['Drop-In','Drum-Forward Intro','Sample Open','Producer-Tag','Counted-In'],             interlude: ['Phone-Call Skit','Beat-Switch','Sample Drop','Drum-Break'] },
  rnb:       { intro: ['Vamp Intro','A Cappella Drop','Sample Open'],                    interlude: ['Phone-Call Skit','Choir / Group-Vocal Drop','Production-Only Loop'] },
  neosoul:   { intro: ['Vamp Intro','A Cappella Drop','Sample Open','Field-Recording'],  interlude: ['Phone-Call Skit','Spoken Aside','Choir / Group-Vocal Drop'] },
  jazz:      { intro: ['Vamp Intro','A Cappella Drop','False-Start Tease'],              interlude: ['Instrumental Solo','Drum-Break'] },
  blues:     { intro: ['Riff-First','Vamp Intro','A Cappella Drop'],                     interlude: ['Instrumental Solo','Drum-Break'] },
  gospel:    { intro: ['A Cappella Drop','Vamp Intro'],                                  interlude: ['Choir / Group-Vocal Drop','Spoken Aside'] },
  country:   { intro: ['Riff-First','Vamp Intro','Counted-In'],                          interlude: ['Instrumental Solo','Spoken Aside'] },
  rock:      { intro: ['Riff-First','Drum-Forward Intro','Drop-In','Counted-In','Build-Up'],                  interlude: ['Instrumental Solo','Production-Only Loop','Drum-Break'] },
  altrock:   { intro: ['Riff-First','Build-Up','Drop-In','Field-Recording'],             interlude: ['Instrumental Solo','Beat-Switch'] },
  edm:       { intro: ['Build-Up','Drop-In','Drum-Forward Intro','Producer-Tag'],                             interlude: ['Beat-Switch','Production-Only Loop'] },
  metal:     { intro: ['Riff-First','Drop-In','Build-Up'],                               interlude: ['Instrumental Solo','Drum-Break','Sample Drop'] },
  punk:      { intro: ['Counted-In','Drop-In','Riff-First'],                             interlude: ['Drum-Break','Instrumental Solo'] },
  folk:      { intro: ['A Cappella Drop','Vamp Intro','Field-Recording'],                interlude: ['Instrumental Solo','Spoken Aside'] },
  ss:        { intro: ['A Cappella Drop','Vamp Intro','Field-Recording'],                interlude: ['Instrumental Solo','Spoken Aside'] },
  reggae:    { intro: ['Vamp Intro','Drop-In','Sample Open'],                            interlude: ['Instrumental Solo','Drum-Break','Production-Only Loop'] },
  reggaeton: { intro: ['Drop-In','Drum-Forward Intro','Producer-Tag','Sample Open'],                          interlude: ['Beat-Switch','Drum-Break'] },
  afrobeats: { intro: ['Drum-Forward Intro','Drop-In','Producer-Tag','Field-Recording'],                      interlude: ['Beat-Switch','Drum-Break','Choir / Group-Vocal Drop'] },
  latin:     { intro: ['Vamp Intro','Drum-Forward Intro','Counted-In','Drop-In'],                             interlude: ['Instrumental Solo','Drum-Break'] },
  kpop:      { intro: ['Build-Up','Drum-Forward Intro','Drop-In','Producer-Tag'],                             interlude: ['Beat-Switch','Production-Only Loop'] }
};

// ═══════════════════════════════════════════════════════════════════════════
// INTRO ARCHETYPES (Wave 4h) — the first 7 seconds. This is what stops the
// scroll on TikTok / Spotify / radio. Universal across all genres.
// Each archetype defines HOW the song opens.
// ═══════════════════════════════════════════════════════════════════════════
const INTRO_ARCHETYPES = [
  { name: 'Riff-First',          rule: 'Open with the iconic instrumental riff/melody — guitar, synth, or piano line that becomes the song\'s identifier. No vocals for 4-8 bars. The riff IS the song. Examples: "Smoke on the Water" / "Sweet Child O\' Mine" / "Seven Nation Army" / "Hey Ya" guitar riff / "Africa" Toto / "Smells Like Teen Spirit".' },
  { name: 'A Cappella Drop',     rule: 'Voice ALONE for the first 4-8 bars before any instrument enters. Maximum vulnerability. The bare voice carries the tune. Examples: Sam Smith "Stay With Me" / Adele "Hello" / Whitney "I Will Always Love You" (entire first verse) / "America the Beautiful" tradition. Critical: the melody must be strong enough to stand alone.' },
  { name: 'Drop-In',             rule: 'Beat drops IMMEDIATELY at full volume on bar 1 — no buildup, no fade-in. Modern hip-hop / trap signature. Examples: Kanye "Black Skinhead" / Travis Scott "SICKO MODE" intro / 21 Savage / Future. Energy = MAX from bar 1. Listener is dropped into the deep end.' },
  { name: 'Sample Open',         rule: 'Open with a sample — vocal phrase, dialogue, or instrumental loop sourced from another song or recording. The sample sets the mood and often becomes a recurring motif. Examples: Wu-Tang movie samples / Kanye soul samples / DJ Khaled phone-call intros / "Old Town Road" banjo sample / "WAP" Frank Ski sample.' },
  { name: 'Build-Up',            rule: 'Slow build of elements over 8-32 bars before the drop. Layer in: ambient pad → drum hit → bass → lead → full mix. EDM tradition but works in pop, indie, rock. Examples: Avicii "Levels" / Daft Punk "Get Lucky" / Florence "Dog Days Are Over" / Coldplay "Viva La Vida" string build / "Stairway to Heaven" classic build.' },
  { name: 'False-Start Tease',   rule: 'Appears to start with one vibe (slow, acoustic, intimate) for 4-8 bars, then RECONTEXTUALISES with a tempo/genre/key shift before the real verse 1. The fake-out is the hook. Examples: OutKast "Ms. Jackson" piano open then beat drop / Bohemian Rhapsody operatic to rock / Travis Scott "Sicko Mode" multi-section open / Drake "Nice for What" sample-then-beat.' },
  { name: 'Vamp Intro',          rule: '4-8 bars of the chorus chord progression as instrumental vamp before vocal enters. Establishes the harmonic landscape, lets the listener settle in. Pop/R&B/jazz classic. Examples: Beyoncé "Halo" piano vamp / Adele "Someone Like You" / classic Stevie Wonder catalog / Coldplay piano-vamp openers / Norah Jones "Don\'t Know Why".' },
  { name: 'Counted-In',          rule: 'Spoken count-in: "1, 2, 3, 4!" or "uh!" or "let\'s go!" before the band hits. Live-energy signature. Examples: Ramones "Blitzkrieg Bop" (Hey ho let\'s go) / Fall Out Boy "Sugar We\'re Goin Down" count-in / Rolling Stones / Beatles "I Saw Her Standing There" / James Brown "Get Up Off That Thing". Old-school but timeless.' },
  { name: 'Producer-Tag',        rule: 'A short verbal hype-tag opens the song before the beat lands (modern hip-hop / pop signature). The tag becomes part of the song\'s identity. Tag-then-beat structure. IMPORTANT: do NOT name any real producer or use any existing producer\'s canonical tag. Use a generic stylistic call-out — a confident hype phrase, a catchphrase tied to the song\'s topic, or a wordless shout (e.g. "(let\'s go!)", "(it\'s on!)", "(yeah!)", "(we up!)", or a 2-4 syllable phrase pulled from the song\'s own hook). The shape is the signature, not anyone\'s name.' },
  { name: 'Field-Recording',     rule: 'Open with ambient sound, found audio, or atmospheric texture — rain, traffic, birds, dialogue, news clip, phone ring, vinyl crackle. Sets a SCENE before the song begins. Examples: The Weeknd "House of Balloons" lighter flick / Frank Ocean "Pyramids" desert ambience / Pink Floyd "Money" cash register / Public Enemy news clips / Lana Del Rey vinyl crackle openings.' },
  { name: 'Drum-Forward Intro',  rule: 'Open on DRUMS/RHYTHM alone — kick, snare, hats, percussion, or a full groove locks the pocket for 2-8 bars before any melody or vocal enters. The beat IS the hook first; anticipation builds because the listener feels the pocket and waits for the song to "open up." Layer in tension: a single percussion element, then the full kit, then a bass note teasing the drop — vocal/melody arrives only after the groove is undeniable. Examples: funk/James Brown count-into-groove openings / disco four-on-the-floor + hi-hat builds / afrobeats log-drum + shaker intros / hip-hop boom-bap drum loops before the sample lands / rock tom-fill openers ("When the Levee Breaks") / dance-floor percussion ramps. Critical: the groove must be strong enough to hold attention with NO melody — if the beat is generic, use a melodic intro instead.' },
];

// ═══════════════════════════════════════════════════════════════════════════
// INTERLUDE ARCHETYPES (Wave 4h) — mid-song detours that reset attention.
// Used between verse 2 and bridge OR between bridge and final chorus. Optional
// per song (not every song needs an interlude). When present, picked by
// archetype. Universal across genres but strongest in hip-hop, R&B, prog,
// concept albums.
// ═══════════════════════════════════════════════════════════════════════════
const INTERLUDE_ARCHETYPES = [
  { name: 'Phone-Call Skit',     rule: 'Brief spoken phone-call moment between sections — voicemail, text-message-read-aloud, dialogue. Drake/Frank Ocean signature. Examples: Drake "Marvin\'s Room" voicemail integration / Frank Ocean "Forrest Gump" phone moments / Kanye skit tradition. 8-16 seconds. Music drops or holds one element under it.' },
  { name: 'Beat-Switch',         rule: 'Production CHANGES for 8-16 bars before the final chorus — different drums, different key, different vibe. The song appears to become a different song briefly, then snaps back. Examples: Travis Scott "Sicko Mode" multiple beat switches / Kendrick "DUCKWORTH." three-section structure / Drake "Money in the Grave" beat shift / Kanye "Runaway" outro switch.' },
  { name: 'Instrumental Solo',   rule: 'Featured instrumentalist takes 8-16 bars — guitar solo, sax solo, piano solo, synth solo. Rock/jazz tradition but works across genres. Examples: Pink Floyd "Comfortably Numb" Gilmour solo / Eagles "Hotel California" guitar duel / Stevie Wonder "Sir Duke" horn break / Whitney "I Will Always Love You" sax solo / DJ scratch breaks in hip-hop.' },
  { name: 'Production-Only Loop',rule: 'Instrumental section — no vocal — 8-16 bars where the production loops and breathes. Lets the listener internalise the groove. Examples: Disclosure "Latch" instrumental sections / Daft Punk "Get Lucky" guitar groove / Beyoncé "Crazy in Love" horn break / "Hotline Bling" piano loop. Often where the producer-tag or sample enters.' },
  { name: 'Spoken Aside',        rule: 'Brief spoken-word moment (4-8 lines) NOT a verse — the artist breaks the fourth wall to address the listener directly, share a confession, or comment on the song itself. Examples: Lauryn Hill catalog spoken sections / Erykah Badu spoken interludes / "Tyler, the Creator" album-tradition skits / Lana Del Rey spoken bridges. Music drops to ambient texture or holds one chord.' },
  { name: 'Sample Drop',         rule: 'A NEW sample (different from the one used in the rest of the song, if any) appears mid-song — old movie dialogue, news clip, vinyl break, gospel preacher voice. Recontextualises the song. Examples: Kanye "Through the Wire" Chaka Khan / J. Cole interludes / Travis Scott "STARGAZING" sample drop / Outkast "B.O.B." gospel break.' },
  { name: 'Drum-Break',          rule: 'Strip everything except drums for 4-8 bars — funk-tradition / hip-hop-sampling tradition / James Brown signature. Lets the rhythm section breathe and the listener feel the pocket. Examples: James Brown "Funky Drummer" / Outkast "Ms. Jackson" break / DJ Premier scratch-and-drum interludes / Tribe Called Quest catalog.' },
  { name: 'Choir / Group-Vocal Drop', rule: 'Lead vocalist drops out; choir, gang-vocals, or group-backing-vocals take over for 8-16 bars. Gospel tradition / Kanye "Through the Wire" / Chance the Rapper "Sunday Candy" / Beyoncé "Hold Up" group section / Stevie "Higher Ground". Often pre-bridge build.' },
];

// ═══════════════════════════════════════════════════════════════════════════
// MODULATION ARCHETYPES (Wave 6) — organic key-change opportunities, scored for
// TENSION (recolor/darken, usually the bridge) vs MOMENTUM (lift into the final
// chorus). Cross-genre: a genre-weighted pool + a per-genre fire probability
// keeps the move authentic — gospel / K-pop / theatre lean in hard, drill /
// punk rarely modulate. Each archetype names WHERE the pivot lands and emits an
// explicit [Modulation ...] tag the AI platform can act on. `needs` gates the
// archetype against the song's actual structure (a bridge move is dropped when
// the song has no bridge). Picked by buildModulationNote(); ONE move per song.
// ═══════════════════════════════════════════════════════════════════════════
const MODULATION_ARCHETYPES = [
  { name:'Relative Shift',        job:'both',     needs:'bridge',      move:'Re-center onto the relative key (vi in a major song, ♭III in a minor song) — same key signature, new tonal home', where:'the bridge, resolving home for the final chorus', rule:'The most organic modulation there is: keep the SAME key signature but re-center onto the relative minor/major. The bridge suddenly feels like a different emotional room with no jarring gear-shift, because not a single accidental changes. Resolve back to the home key as the final chorus lands so the return feels like coming home.', tag:'[Modulation → Relative Key]' },
  { name:'Pivot-Chord Lift',      job:'momentum', needs:'finalchorus', move:'Common-chord pivot up a whole step into the final chorus', where:'the last bar before the final chorus', rule:'Land a chord shared by both keys (a pivot/common chord) on the last bar before the final chorus, then drop the final chorus a whole step up. Because the pivot belongs to BOTH keys, the lift feels prepared and smooth — momentum, not whiplash. The most musical way to do the "big final chorus".', tag:'[Modulation Up +2 — pivot]' },
  { name:'Modal Interchange Lift',job:'tension',  needs:'prechorus',   move:'Borrow ♭VI–♭VII from the parallel minor to lift the pre-chorus — no full key change', where:'the pre-chorus (or the 2 bars before the chorus)', rule:'Without leaving the key, borrow ♭VI and ♭VII from the parallel minor for the "aspirational uplift" cadence (♭VI–♭VII–I) into the chorus. It manufactures reach and tension while keeping the chorus as home base — the lift you feel in countless anthemic pre-choruses.', tag:'[Borrowed ♭VI–♭VII lift]' },
  { name:'Step-Up Truck-Driver',  job:'momentum', needs:'finalchorus', move:'Modulate UP a half- or whole-step for the FINAL chorus only', where:'the final chorus', rule:'The classic ascension: ONLY the last chorus jumps up a semitone or whole tone; earlier choruses stay home so the lift hits specifically at the climax. Keep the melodic contour identical and transpose — the leap IS the lift, not a new tune. Familiar, so use it when the song earns an unabashed final peak.', tag:'[Modulation Up +1]' },
  { name:'Parallel-Mode Flip',    job:'tension',  needs:'bridge',      move:'Flip to the parallel minor/major on the SAME tonic for the bridge', where:'the bridge', rule:'Keep the same tonic note but flip the mode (C major → C minor, or the reverse) for the bridge. The root stays put, so it feels like the SAME world turning dark — or suddenly bright — at the song\'s turning point. Flip back for the final chorus. A dramatic emotional inversion without leaving home.', tag:'[Modulation → Parallel Mode]' },
  { name:'Down-Modulation',       job:'tension',  needs:'bridge',      move:'Drop a whole step (or fall to the relative minor) to darken the bridge', where:'the bridge', rule:'Almost nobody modulates DOWN — that is the opportunity. Drop a whole step or fall to the relative minor at the bridge to sink the emotional floor, so the return to the home key for the final chorus feels like climbing back into the light. Use when the lyric has a real descent before its resolution.', tag:'[Modulation Down −2]' },
  { name:'Secondary-Dominant Drive',job:'tension',needs:'verse',      move:'Tonicize IV or V with its secondary dominant to push momentum mid-section', where:'inside the verse or pre-chorus', rule:'Insert a secondary dominant (V/V or V/IV) to briefly tonicize the next chord — a "double drive" with far more forward pull than a plain cadence. Not a key change; a momentary lean toward a new center that snaps back, keeping the verse from sitting still. The jazz/gospel/soul momentum engine.', tag:'[Secondary Dominant drive]' },
  { name:'Direct Gear-Shift',     job:'momentum', needs:'finalchorus', move:'Abrupt direct modulation at a beat-switch', where:'a beat-switch before the final section', rule:'A bold, unprepared jump to a new key at a production beat-switch — no pivot chord, the whole track gear-shifts at once. Jarring on purpose; it signals "new movement." Reserve for songs that already use a beat-switch or a dramatic structural reset.', tag:'[Beat Switch → new key]' },
];

// Per-genre modulation tuning. `fire` = probability the engine proposes a key
// move at all (auto mode); `pool` = ordered archetype preference, most canonical
// first. Genres where modulation is largely inauthentic (drill, punk, reggaeton,
// afrobeats) get a low fire and a short pool; theatre / K-pop / gospel lean in.
const GENRE_MODULATION_PREFS = {
  pop:       { fire:0.50, pool:['Step-Up Truck-Driver','Pivot-Chord Lift','Modal Interchange Lift','Relative Shift'] },
  kpop:      { fire:0.78, pool:['Step-Up Truck-Driver','Pivot-Chord Lift','Direct Gear-Shift','Modal Interchange Lift'] },
  rnb:       { fire:0.45, pool:['Relative Shift','Pivot-Chord Lift','Secondary-Dominant Drive','Step-Up Truck-Driver'] },
  neosoul:   { fire:0.50, pool:['Secondary-Dominant Drive','Relative Shift','Modal Interchange Lift','Parallel-Mode Flip'] },
  gospel:    { fire:0.72, pool:['Step-Up Truck-Driver','Secondary-Dominant Drive','Pivot-Chord Lift','Relative Shift'] },
  jazz:      { fire:0.55, pool:['Secondary-Dominant Drive','Relative Shift','Pivot-Chord Lift','Parallel-Mode Flip'] },
  blues:     { fire:0.30, pool:['Secondary-Dominant Drive','Step-Up Truck-Driver','Relative Shift'] },
  country:   { fire:0.35, pool:['Step-Up Truck-Driver','Relative Shift','Pivot-Chord Lift'] },
  rock:      { fire:0.40, pool:['Relative Shift','Parallel-Mode Flip','Step-Up Truck-Driver','Direct Gear-Shift'] },
  altrock:   { fire:0.38, pool:['Parallel-Mode Flip','Relative Shift','Modal Interchange Lift','Down-Modulation'] },
  metal:     { fire:0.35, pool:['Parallel-Mode Flip','Down-Modulation','Direct Gear-Shift','Relative Shift'] },
  punk:      { fire:0.10, pool:['Step-Up Truck-Driver','Direct Gear-Shift'] },
  folk:      { fire:0.25, pool:['Relative Shift','Modal Interchange Lift','Parallel-Mode Flip'] },
  ss:        { fire:0.25, pool:['Relative Shift','Modal Interchange Lift','Down-Modulation'] },
  edm:       { fire:0.28, pool:['Direct Gear-Shift','Step-Up Truck-Driver','Pivot-Chord Lift'] },
  latin:     { fire:0.30, pool:['Step-Up Truck-Driver','Secondary-Dominant Drive','Relative Shift'] },
  reggaeton: { fire:0.10, pool:['Direct Gear-Shift','Step-Up Truck-Driver'] },
  reggae:    { fire:0.15, pool:['Relative Shift','Step-Up Truck-Driver'] },
  afrobeats: { fire:0.15, pool:['Relative Shift','Direct Gear-Shift'] },
  hiphop:    { fire:0.12, pool:['Direct Gear-Shift','Relative Shift'] },
  tvmusical: { fire:0.82, pool:['Step-Up Truck-Driver','Parallel-Mode Flip','Pivot-Chord Lift','Direct Gear-Shift'] },
  children:  { fire:0.30, pool:['Step-Up Truck-Driver','Pivot-Chord Lift'] },
};

// ── MODULATION ENGINE (Wave 6) — proposes ONE organic key move per song,
//    matched to genre and tagged tension vs momentum. Returns '' when the song
//    should stay in one key: genre fire miss, no bridge/chorus to pivot around,
//    freestyle bars, or a key-moving hookStyle already owns the lift.
function _modulationStage1(c) {
  const { prefs, hasBridge, mood } = c;
                        // nothing to pivot around

  // Genre-locked candidate set — no cross-genre surprise (a gospel song must
  // never roll a down-modulation). Drop bridge moves when the song has no
  // bridge. Then MOOD biases the pick: dark/tense moods lean toward TENSION
  // archetypes, bright/triumphant moods toward MOMENTUM — so the key move
  // serves the song's emotional arc, not just its genre.
  let cand = prefs.pool
    .map(n => MODULATION_ARCHETYPES.find(a => a.name === n))
    .filter(Boolean)
    .filter(a => !(a.needs === 'bridge' && !hasBridge));
  if (!cand.length) cand = [MODULATION_ARCHETYPES.find(a => a.name === 'Step-Up Truck-Driver')];

  const moodStr = String(mood || '').toLowerCase();
  const tensionMood  = /dark|sad|melanch|grief|heartbreak|angr|rage|tense|anx|brood|somber|mourn|lonely|desperat|bitter|haunt|cold|ache/.test(moodStr);
  const momentumMood = /triumph|joy|uplift|hope|euphor|celebrat|anthem|energ|confiden|victor|soar|bright|exult|empower|defiant|fierce/.test(moodStr);
  const weights = cand.map((a, i) => {
    let w = Math.max(4 - i, 1);                               // canonical-first bias from the genre pool order
    if (tensionMood)  { if (a.job === 'tension')  w += 3; else if (a.job === 'momentum') w = Math.max(1, w - 2); }
    if (momentumMood) { if (a.job === 'momentum') w += 3; else if (a.job === 'tension')  w = Math.max(1, w - 2); }
    return w;
  });
  const _wtot = weights.reduce((x, y) => x + y, 0);
  let _r = Math.random() * _wtot, _ma = cand[cand.length - 1];
  for (let i = 0; i < cand.length; i++) { _r -= weights[i]; if (_r <= 0) { _ma = cand[i]; break; } }

  const jobLabel = _ma.job === 'both' ? 'TENSION + MOMENTUM' : _ma.job.toUpperCase();
  return { _ma, jobLabel };
}

function _modulationStage2(c) {
  const { key } = c;
  const keyLine = key ? ` Home key for this song: ${key} — work the move relative to it.` : '';
  return { keyLine };
}

function buildModulationNote({ genre, mood, structStr, key, hookStyle, freestyleMode, mode = 'auto' } = {}) {
  if (freestyleMode) return '';                                  // bars-only, no choruses to lift
  const hs = String(hookStyle || '');
  if (/Final-Chorus Key Change|Octave Jump/i.test(hs)) return ''; // hook already owns the key move — don't double-stack

  const m = String(mode || 'auto');
  if (m === 'off') return '';
  const prefs = GENRE_MODULATION_PREFS[genre] || { fire:0.20, pool:['Relative Shift','Step-Up Truck-Driver','Pivot-Chord Lift'] };
  if (m !== 'on' && Math.random() > prefs.fire) return '';        // auto: respect genre frequency

  const ss = String(structStr || '');
  const hasBridge = /bridge/i.test(ss);
  const hasChorus = /chorus|hook|refrain/i.test(ss);
  if (!hasBridge && !hasChorus) return '';
  const c = { genre, mood, structStr, key, hookStyle, freestyleMode, mode, prefs, hasBridge };
  Object.assign(c, _modulationStage1(c));
  Object.assign(c, _modulationStage2(c));
  const { _ma, jobLabel, keyLine } = c;
  return `\n\n🎚️ MODULATION OPPORTUNITY — "${_ma.name}" (${jobLabel}) [${GENRE_LABELS[genre] || genre}]:
${_ma.move}.
WHERE: ${_ma.where}.
WHY: ${_ma.rule}${keyLine}
Mark it in the lyrics with a ${_ma.tag} tag at the EXACT section where the key moves, and describe the modulation (from-key → to-key, where it lands, and whether its job is tension or momentum) in BOTH the ARRANGEMENT BLUEPRINT and the SONG PROMPT. ONE key move per song — the lift only lands if the rest of the song stays put. If a key change would feel forced on THIS lyric, you may keep one key — but if you modulate, use this approach.`;
}

module.exports = { BRIDGE_ARCHETYPES, OUTRO_ARCHETYPES, GENRE_INTRO_INTERLUDE_PREFS, INTRO_ARCHETYPES, INTERLUDE_ARCHETYPES, MODULATION_ARCHETYPES, GENRE_MODULATION_PREFS, buildModulationNote };
