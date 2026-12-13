// SONIQ Brain — Flow, signature and era craft layers. (A part of _brain.js, which exports everything.)
const { pickRandom } = require('./_brain-brackets-utils');

// ═══════════════════════════════════════════════════════════════════════════
// FLOW-CRAFT LAYER — three cross-genre devices the engine was missing:
//   (1) FLOW POCKET  — WHERE the voice sits against the beat (placement, not
//       speed/density). The single biggest driver of "feel." Applies to any
//       vocal genre — a country vocal behind the beat is Willie; ahead is punk.
//   (2) ENJAMBMENT   — running sentences past the bar/phrase line so grammar
//       and the rhyme grid fall out of sync. Rap (Eminem/Black Thought) AND
//       sung genres (Joni Mitchell run-on lines, folk/country narrative).
//   (3) SUSTAINED DOUBLE-TIME — hold a double-time section WITH clarity as the
//       flex (Logic), plus its cross-genre cousins (Dylan speed-folk, Garth
//       "Ain't Going Down", G&S/Hamilton patter, Billy Joel inventory-cascade).
// One helper serves buildSongPrompt (all genres) and buildRapLabPrompt (rap).
// ═══════════════════════════════════════════════════════════════════════════

const FLOW_POCKET_LENSES = [
  { name: 'On the Beat', rule: 'Lock stressed syllables squarely onto the kick and snare — every accent lands ON the grid. Punchy, certain, declarative. The pocket is tight (Migos-hard rap; four-on-the-floor pop; marching country).' },
  { name: 'Behind the Beat', rule: 'Lay the vocal slightly BEHIND the beat — drag the phrasing a hair late so it feels relaxed, cool, conversational, in-control. The delay IS the swagger (Snoop; cool-jazz croon; Willie Nelson; laid-back soul).' },
  { name: 'Pushed / Ahead', rule: 'Phrase slightly AHEAD of the beat — lean in so the delivery feels urgent, breathless, driving. The forward pull manufactures momentum and tension (punk; hype rap; anxious indie).' },
  { name: 'Off-Grid / Syncopated', rule: 'Place accents BETWEEN the beats — start phrases on off-beats and stagger stresses across the bar so the flow rides against the grid instead of on it. Conversational, unpredictable, technically alive (Eminem; Black Thought; André 3000; D\'Angelo behind-and-around).' },
];

// Genre relevance — raw genre keys as used elsewhere in this file.
const POCKET_GENRES     = new Set(['hiphop','rnb','pop','country','ss','folk','jazz','reggae','blues','gospel','latin','afrobeats','rock','altrock']);
const ENJAMB_GENRES     = new Set(['hiphop','ss','folk','country','pop','rnb','rock','altrock','gospel','blues','jazz','tvmusical']);
const DOUBLETIME_GENRES = new Set(['hiphop','tvmusical','folk','country','pop']);

// Returns a concatenated directive string (may be '') for the given genre key.
// Pocket fires every eligible song; enjambment ~55%; double-time ~28% — so the
// devices vary take-to-take instead of firing as a rigid checklist every time.
// Rap Lab passes its FLOW dimension so the pocket can't contradict it
// (behind-beat flow + an "On the Beat" pocket told the model both).
const _FLOW_TO_POCKET = { 'behind-beat': 'Behind the Beat', 'on-beat': 'On the Beat', 'syncopated': 'Off-Grid / Syncopated', 'triplet': 'Off-Grid / Syncopated', 'speed-rap': 'Pushed / Ahead', 'double-time': 'Pushed / Ahead', 'conversational': 'Behind the Beat' };
function buildFlowCraftNotes(genreKey, opts) {
  const g = String(genreKey || '').toLowerCase();
  const out = [];
  const _flow = opts && opts.flow ? (Array.isArray(opts.flow) ? opts.flow : [opts.flow]) : [];
  const _pocketName = _flow.map(f => _FLOW_TO_POCKET[f]).find(Boolean);
  const _sparse = opts && opts.density && [].concat(opts.density).some(d => d === 'sparse');
  if (POCKET_GENRES.has(g)) {
    const p = (_pocketName && FLOW_POCKET_LENSES.find(l => l.name === _pocketName)) || pickRandom(FLOW_POCKET_LENSES);
    out.push({ id: 'flow-pocket', priority: 90, group: 'pocket', spine: null,
      text: `\n\nFLOW POCKET — "${p.name}" (WHERE the voice sits against the beat — placement, not speed or rhyme density):\n${p.rule}\nThis is RHYTHMIC PLACEMENT: a simple line hits hard when the pocket is right. Hold this feel as the section default; you may break it once for a specific moment, then return to it.` });
  }
  if (ENJAMB_GENRES.has(g) && Math.random() < 0.55) {
    const unit = (g === 'hiphop') ? 'bar line' : 'line / phrase break';
    const models = (g === 'hiphop') ? 'wrap the sentence over the bar (Eminem, Black Thought, Kendrick)'
      : 'let a lyric run through the natural phrase break instead of pausing on every line (Joni Mitchell, Dylan, narrative country/folk)';
    out.push({ id: 'enjambment', priority: 70, group: null, spine: null,
      text: `\n\nPHRASING — ENJAMBMENT (run SOME lines past the ${unit}):\nDo NOT end-stop every line. Let a few sentences spill across the ${unit} so the grammar and the rhyme grid deliberately fall out of sync — the thought finishes mid-next-line while the rhyme still lands where it should. This creates momentum and a conversational, un-sing-song feel: ${models}. Balance it — a lyric that is ALL enjambment loses its landing points; alternate end-stopped lines with run-on ones so the run-ons have contrast to work against.` });
  }
  if (DOUBLETIME_GENRES.has(g) && Math.random() < 0.28 && !_sparse) {
    const models = (g === 'hiphop') ? 'Logic, Eminem "Rap God", Twista, Tech N9ne'
      : (g === 'tvmusical') ? 'Gilbert & Sullivan patter, Hamilton "Guns and Ships"'
      : (g === 'folk') ? 'Dylan "Subterranean Homesick Blues"'
      : (g === 'country') ? 'Garth Brooks "Ain\'t Going Down (\'Til the Sun Comes Up)"'
      : 'Billy Joel "We Didn\'t Start the Fire", R.E.M. "It\'s the End of the World"';
    out.push({ id: 'sustained-double-time', priority: 60, group: null, spine: null,
      text: `\n\nSUSTAINED DOUBLE-TIME (one section, HELD — not a one-bar burst):\nTake ONE section (a verse or the bridge) and double the syllable rate, held for the whole section, with enunciation kept crystal-clear the entire time. The flex is sustained speed WITH clarity, never a chaotic blur (${models}). Every word must stay intelligible — if a listener couldn't catch it, slow down. Return to the normal pocket after the section so the double-time reads as a deliberate gear, not the default.` });
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════════
// SIGNATURE-CRAFT LAYER — five MC signatures we were missing, generalized to
// every genre they fit. All probabilistic so they vary take-to-take, never a
// checklist. Lexical-density (abstract) and detail-cascade (concrete) are
// OPPOSITE registers and are made mutually exclusive.
//   1. Cadence Fluidity        — André 3000 / Lauryn Hill: refuse a locked cadence
//   2. Character-Mask Narrator — MF DOOM: run the whole song through a persona
//   3. Lexical-Density Imagism — Aesop Rock: rare-word abstract painting (opt-in)
//   4. Harmonized Flow         — Bone Thugs: the flow itself sung in harmony
//   5. Associative Detail Cascade — Ghostface: hyper-specific concrete-noun rush
// ═══════════════════════════════════════════════════════════════════════════

const CADENCE_FLUID_GENRES   = new Set(['hiphop','rnb','ss','pop','gospel','jazz','afrobeats','reggae']);
const CHARACTER_MASK_GENRES  = new Set(['hiphop','tvmusical','ss','pop','rock','altrock','folk','country','metal']);
const LEXICAL_GENRES         = new Set(['hiphop','ss','folk','altrock','pop']);
const HARMONIZED_FLOW_GENRES = new Set(['hiphop','rnb','gospel']);
const DETAIL_CASCADE_GENRES  = new Set(['hiphop','country','folk','ss','rnb','rock','altrock','blues']);

function buildSignatureCraftNotes(genreKey, lyricTier) {
  const g = String(genreKey || '').toLowerCase();
  const tier = String(lyricTier || '').toLowerCase();
  const out = [];
  // 1. CADENCE FLUIDITY (André 3000) — ~30%
  if (CADENCE_FLUID_GENRES.has(g) && Math.random() < 0.30) {
    out.push({ id: 'cadence-fluidity', priority: 50, group: 'persona', spine: null,
      text: `\n\nCADENCE FLUIDITY — refuse a locked cadence (André 3000 / Lauryn Hill / Cee-Lo):\nDo NOT lock every line to the same syllable count and delivery. Let the cadence BREATHE — a long crammed line, then a short bare one; a rapped phrase that melts into a half-sung one, then a near-spoken aside. Within a single verse you may shift between rapped, sung, and spoken delivery where the emotion pulls, marking each shift with the inline tag ([Spoken], [Sung], [Half-Sung]) so the platform hears it. RULE: controlled variation, not chaos — the through-line is the FEELING; only the shapes change under it.` });
  }
  // 2. CHARACTER-MASK NARRATOR (MF DOOM) — ~22%
  if (CHARACTER_MASK_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'character-mask', priority: 50, group: 'persona', spine: null,
      text: `\n\nCHARACTER-MASK NARRATOR (MF DOOM / Ghostface's "Tony Starks" / Bowie's Ziggy / Nicki's alter-egos):\nWrite the WHOLE song in the voice of a constructed character, not a straight autobiographical "I." Give the mask a clear identity — a villain, a trickster, an unreliable narrator, a persona with its own logic — and stay inside it start to finish: its diction, its blind spots, its agenda. The listener should sense a character, not the songwriter. Let the mask say a truth the plain "I" couldn't. Do NOT break character to explain — trust the listener to read between the lines.` });
  }
  // 3. LEXICAL-DENSITY / RARE-WORD IMAGISM (Aesop Rock) — opt-in via deep tiers, else rare
  const _lexOn = LEXICAL_GENRES.has(g) &&
    ((tier === 'archival' || tier === 'conscious') ? Math.random() < 0.45 : Math.random() < 0.10);
  if (_lexOn) {
    out.push({ id: 'lexical-density', priority: 50, group: 'register', spine: null,
      text: `\n\nLEXICAL-DENSITY / RARE-WORD IMAGISM (Aesop Rock / Joanna Newsom / early Joni Mitchell):\nReach past the common word for the exact, unexpected one — favor precise, rarely-used vocabulary and abstract image-collage over plain literal narrative. Build meaning through layered, associative imagery rather than a clean storyline; the song becomes a dense verbal painting decoded over repeat plays. RULES: (1) every rare word must be the RIGHT word — precision, never thesaurus-flexing; (2) keep it singable — sound and rhythm still rule; (3) at least one concrete anchor per section so the abstraction has ground to stand on. Use this register deliberately — the "difficult, rewarding" lane, not the radio lane.` });
  }
  // 4. HARMONIZED FLOW (Bone Thugs) — ~25%
  if (HARMONIZED_FLOW_GENRES.has(g) && Math.random() < 0.25) {
    out.push({ id: 'harmonized-flow', priority: 45, group: null, spine: null,
      text: `\n\nHARMONIZED FLOW (Bone Thugs-N-Harmony / Anderson .Paak / gospel-rap):\nDeliver the rapid/rhythmic flow ITSELF as sung, stacked harmony — not a rapped verse with a separate sung hook, but the flow lines harmonized in thirds/fifths as they rap-sing. Mark harmonized passages with [Harmony] / [Layered Vocal] tags and put "harmonized rap flow, stacked vocal thirds" in the production. Best on triplet-chained or melodic sections; keep the words intelligible under the harmony. Reserve it for a section or two (a hook or a signature verse), not the whole song.` });
  }
  // 5. ASSOCIATIVE DETAIL CASCADE (Ghostface) — ~35%, exclusive with the abstract register
  if (!_lexOn && DETAIL_CASCADE_GENRES.has(g) && Math.random() < 0.35) {
    out.push({ id: 'detail-cascade', priority: 45, group: null, spine: null,
      text: `\n\nASSOCIATIVE DETAIL CASCADE (Ghostface Killah / Springsteen / Jason Isbell object-lists):\nIn at least one section, drop a rush of oddly SPECIFIC concrete details — brand names, exact objects, colors, foods, small physical facts — in an associative stream that hits like sensory overload and lands emotionally WITHOUT a tidy plot. The specificity IS the feeling: "the Wallabees, the bathrobe, the cold takeout on the counter" beats "I was going through it." RULES: (1) real, textured nouns only, no generic filler; (2) let the details IMPLY the story instead of explaining it; (3) 3-6 hyper-specific hits, then breathe. Precision over abstraction — the opposite lane from the rare-word register.` });
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════════
// ERA-CRAFT LAYER (2005–2010 signatures). SONIC devices carry a PRODUCTION LOCK
// so the signature lands in the SONG PROMPT "Full prompt" (Suno style) string —
// not just the lyric — so it also renders correctly inside a fusion/blend.
//   1. Auto-Tune Melancholy      — Kanye "808s": sung-through-autotune vulnerability
//   2. Vocalise / Hum Hook       — Kid Cudi: a wordless melodic hum as the hook
//   3. Multi-Voice / Accent Switch — Nicki: rapid voice/accent switches mid-verse
//   4. Associative Punchline Drift — Lil Wayne: non-sequitur flex chain, vibe-glued
//   5. Coded Parallel Lexicon    — Clipse: a sustained double-language across a verse
// ═══════════════════════════════════════════════════════════════════════════

const AUTOTUNE_MELANCHOLY_GENRES = new Set(['hiphop','rnb','pop','altrock']);
const VOCALISE_HOOK_GENRES       = new Set(['hiphop','pop','rnb','altrock','edm','rock']);
const MULTIVOICE_GENRES          = new Set(['hiphop','pop','tvmusical']);
const CODED_LEXICON_GENRES       = new Set(['hiphop','country','folk','gospel','blues']);

function buildEraCraftNotes(genreKey) {
  const g = String(genreKey || '').toLowerCase();
  const out = [];
  // 1. AUTO-TUNE MELANCHOLY (Kanye 808s) — ~20%
  if (AUTOTUNE_MELANCHOLY_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'era-autotune', priority: 80, group: null, spine: 'trap-808',
      text: `\n\nAUTO-TUNE MELANCHOLY (Kanye "808s & Heartbreak" lineage → Drake / The Weeknd / Juice WRLD):\nThe vocal is SUNG through Auto-Tune for raw VULNERABILITY, not flex — numb, heartbroken, robotic-sad. Melody carries the ache; the pitch-correction makes it sound emotionally frozen. Keep the lyric bare and confessional with lots of space. Mark sung passages [Auto-Tune] / [Melodic] inline.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "auto-tuned melodic vocal, melancholic, sparse booming 808 drums, cavernous reverb, emotional minimalism".` });
  }
  // 2. VOCALISE / HUM HOOK (Kid Cudi) — ~18%
  if (VOCALISE_HOOK_GENRES.has(g) && Math.random() < 0.18) {
    out.push({ id: 'era-vocalise', priority: 40, group: null, spine: null,
      text: `\n\nVOCALISE / HUM HOOK (Kid Cudi "Man on the Moon" → the wordless-melody hook):\nMake the hook (or one whole section) a WORDLESS melodic hum or moan — "hmm-hmm-hmmm", "na-na-naaa", a sustained "ooohh" — pure cathartic melody, no lyrics. It should be the most hummable moment in the song. Pair it with interior, lonely, searching verse lyrics. Mark it [Hum] / [Vocalise] / [Wordless Melody].\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "wordless hummed melodic hook, vocalise, reverb-soaked atmosphere".` });
  }
  // 3. MULTI-VOICE / ACCENT SWITCHING (Nicki) — ~18%
  if (MULTIVOICE_GENRES.has(g) && Math.random() < 0.18) {
    out.push({ id: 'era-multivoice', priority: 50, group: 'persona', spine: null,
      text: `\n\nMULTI-VOICE / ACCENT SWITCHING (Nicki Minaj "Roman" / "Monster" → theatrical vocal shifts):\nSwitch VOICE mid-verse — a low growl for menace, a high cartoonish squeak for mockery, a put-on accent (British, Valley-girl, cartoon-villain) for a character beat, then snap back. Each switch voices a different attitude within the same verse. Mark every shift with an inline delivery tag, e.g. [Growl], [High Cartoon Voice], [British Accent], [Whispered], so the platform performs the change. Distinct from the character-MASK device (one persona held all song) — this is RAPID switching between several. Keep it purposeful: 2-3 switches that land, not a costume change every line.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST reference — "multiple vocal characters, sudden register and accent switches, theatrical delivery".` });
  }
  // 4. ASSOCIATIVE PUNCHLINE DRIFT (Lil Wayne) — hiphop only, ~24%
  if (g === 'hiphop' && Math.random() < 0.24) {
    out.push({ id: 'era-punchline-drift', priority: 40, group: null, spine: null,
      text: `\n\nASSOCIATIVE PUNCHLINE DRIFT (Lil Wayne mixtape run — "Da Drought 3" / "Carter III"):\nRun a chain of punchlines where each line is its OWN standalone flex or joke and the glue between lines is VIBE, not subject — the topic drifts freely (weapon → weather → wordplay → wealth), held together only by attitude and the rhyme. Every line must be quotable alone. Let one word trigger the next line's image by sound or double-meaning, then jump. Do NOT force a narrative — the drift IS the style.\nPRODUCTION: optionally add "raspy, textured lead vocal" to the SONG PROMPT if a rougher vocal grain fits the mood.` });
  }
  // 5. CODED PARALLEL LEXICON (Clipse / Pusha T) — ~20%
  if (CODED_LEXICON_GENRES.has(g) && Math.random() < 0.20) {
    const models = (g === 'hiphop') ? 'Clipse "Hell Hath No Fury" / Pusha T coded coke-rap'
      : 'the coded protest / gospel / murder-ballad tradition — sing one thing, mean another';
    out.push({ id: 'era-coded-lexicon', priority: 40, group: null, spine: null,
      text: `\n\nCODED PARALLEL LEXICON (${models}):\nBuild the verse on a SUSTAINED double meaning — a surface vocabulary (luxury, cooking, weather, farming, church) where nearly every image also decodes to a hidden second subject. Not one double-entendre bar — a whole PARALLEL LANGUAGE held across the section, so an attentive listener realizes the entire verse has been saying two things at once. RULES: (1) the surface reading must fully cohere on its own; (2) the coded reading must be consistent, not random; (3) never explain the code — the discovery is the reward. Pick ONE surface domain and stay disciplined inside it.` });
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════════
// STYLE-CRAFT LAYER — Battle Rap (3) + Country (3) + R&B (4), each generalized
// to the genres it fits. Sonic R&B devices carry PRODUCTION LOCKs so the vocal
// signature reaches the SONG PROMPT string (and renders inside a fusion/blend).
// ═══════════════════════════════════════════════════════════════════════════

// NOTE: hiphop is intentionally EXCLUDED from the three battle devices — the
// existing `battleRapCraft` lyric-craft device already owns rap battle (its six
// laws cover angle/rebuttal/scheme). These extend battle TECHNIQUE cross-genre.
const ANGLE_GENRES       = new Set(['pop','rock','altrock','rnb','country']);
const SCHEME_GENRES      = new Set(['pop','rock']);
const REBUTTAL_GENRES    = new Set(['pop','rock','altrock','rnb','country']);
const TITLE_TURN_GENRES  = new Set(['country','pop','folk','ss','rock']);
const TWIST_END_GENRES   = new Set(['country','folk','ss','pop','rnb']);
const PLAINSPOKEN_GENRES = new Set(['country','folk','ss','rock','gospel','blues']);
const MELISMA_GENRES     = new Set(['rnb','gospel','pop']);
const HARMONY_WALL_GENRES= new Set(['rnb','gospel','pop','rock']);
const SPOKEN_INTIMACY_GENRES = new Set(['rnb','pop','hiphop','gospel']);
const QUIET_STORM_GENRES = new Set(['rnb','jazz']);

function _styleCraftStage1(c) {
  const { genreKey } = c;
  const g = String(genreKey || '').toLowerCase();
  const out = [];
  // ── BATTLE RAP (3) ──
  if (ANGLE_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'style-angle', priority: 40, group: null, spine: null,
      text: `\n\nTHE ANGLE — direct-address takedown (battle-rap core → diss tracks, kiss-off breakups, protest, roast):\nAim the WHOLE verse at a specific "you" and dismantle them with concrete, personal specifics — never vague insults. Name real details (habits, contradictions, failures) so it feels aimed, not generic. Second person throughout. A small precise detail cuts deeper than a big vague one. Cross-genre: point it at an ex (kiss-off song), a public figure (protest), a rival, or a past version of yourself. RULE: specific-and-personal beats loud-and-general.` });
  }
  if (SCHEME_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'style-scheme', priority: 40, group: null, spine: null,
      text: `\n\nTHE SCHEME — a wordplay run built to a haymaker (Loaded Lux / Rum Nitty / battle-rap lineage):\nLock ONE domain (guns, chess, medicine, cards, weather) for 4-8 bars and make EVERY line a double-meaning inside it that ALSO lands a shot — the vocabulary is weaponized, each bar tightening, until a final HAYMAKER bar pays the whole scheme off. Distinct from theme-cluster (imagery only): here each image carries a covert attack. RULE: the payoff bar must recontextualize the run — if the listener doesn't go "ohhh" on the last bar, the scheme didn't land.` });
  }
  if (REBUTTAL_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'style-rebuttal', priority: 40, group: null, spine: null,
      text: `\n\nTHE REBUTTAL / FLIP — preempt and reverse (battle defense → argument songs, confidence anthems):\nVoice the shot coming AT you — the obvious criticism, the likely comeback, your own apparent weakness — then flip it into a strength or turn it back in the same breath. Anticipation is the flex: proving you already know what they'd say and it still doesn't touch you. Cross-genre: own the insecurity then flip it (anthem), concede a point then reverse it (argument song). RULE: state their strongest shot fairly, or the flip feels cheap.` });
  }
  // ── COUNTRY (3) ──
  if (TITLE_TURN_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'style-title-turn', priority: 40, group: null, spine: null,
      text: `\n\nTITLE-TURN HOOK — the idiom-flip that IS the song (country signature → pop, folk, novelty):\nBuild the hook on a turned phrase, pun, or idiom that reframes the whole song in one line — the title doing double duty (literal + emotional). The verses set up the ordinary meaning; the hook reveals the second. RULE: the turn must feel DISCOVERED, not forced — a real idiom bent naturally, never a groan-pun.` });
  }
  if (TWIST_END_GENRES.has(g) && Math.random() < 0.18) {
    out.push({ id: 'style-twist-end', priority: 40, group: null, spine: null,
      text: `\n\nTWIST-ENDING STORY — the final-verse reveal (country story-song → folk, singer-songwriter, narrative pop):\nStructure the song so the LAST verse recontextualizes everything before it — a death, a secret, a time-jump, a reveal that reframes the earlier verses in a heavier light. Plant the clues early and innocent; pay them off at the end. The chorus can mean one thing in verse 1 and something devastating by the last chorus. RULE: the twist must be EARNED by details already present — a cheat reveal (info withheld unfairly) breaks the contract.` });
  }
  return { g, out };
}

function _styleCraftStage2(c) {
  const { g, out } = c;
  if (PLAINSPOKEN_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'style-plainspoken', priority: 50, group: 'register', spine: null,
      text: `\n\nPLAINSPOKEN ADDRESS — the front-porch register (country / Americana → folk, roots, singer-songwriter):\nWrite in plain, direct, unpretentious diction — talking TO the listener like a neighbor on the porch, not performing at them. No ornate vocabulary, no forced cleverness; the power is honest, concrete, conversational language and one true detail. The OPPOSITE of the rare-word register — accessibility as craft. RULE: every line should sound like something a real person would actually say out loud.` });
  }
  // ── R&B (4) ──
  if (MELISMA_GENRES.has(g) && Math.random() < 0.25) {
    out.push({ id: 'style-melisma', priority: 40, group: null, spine: null,
      text: `\n\nMELISMATIC RUN — the R&B vocal run/riff (Whitney / Mariah / Brandy / Beyoncé → gospel, pop):\nOn key emotional words, bend a single syllable across multiple notes (the melisma), and build to a riff-and-run climax in the final chorus or outro where the vocalist improvises melodic runs over the hook. Reserve the biggest runs for the peak so they read as release, not decoration. Mark them [Melisma] / [Vocal Run] / [Riff].\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "melismatic vocal runs, riff-and-run ad-libs, powerhouse vocal climax".` });
  }
  if (HARMONY_WALL_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'style-harmony-wall', priority: 40, group: null, spine: null,
      text: `\n\nSTACKED HARMONY WALL — layered background vocals (Boyz II Men / Brandy "vocal bible" / Jodeci → gospel, soul, pop):\nArrange lush stacked background harmonies (thirds and fifths, plus the occasional close cluster) that answer the lead and swell on the hook — a wall of the singer's own layered voice. The backgrounds are an instrument: they respond, build, drop out for a solo line, then flood back. Mark [Harmony] / [Background Vocals] / [Vocal Stack].\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "lush stacked background harmonies, layered vocal wall, call-and-response backing vocals".` });
  }
  if (SPOKEN_INTIMACY_GENRES.has(g) && Math.random() < 0.16) {
    out.push({ id: 'style-spoken-intimacy', priority: 40, group: null, spine: null,
      text: `\n\nSPOKEN INTIMACY INTERLUDE — "the talk" (Barry White / late-night R&B → soul, pop, hip-hop skits):\nDrop a short spoken-word passage — intimate, conversational, close-mic — where the singer stops singing and just TALKS to the person: a confession, a seduction, a plea, a promise. It breaks the fourth wall of melody and lands as raw honesty. Keep it real and specific, never cheesy. Mark it [Spoken]. Cross-genre: a confessional aside in pop, a preacher-aside in gospel, a skit in hip-hop.` });
  }
  if (QUIET_STORM_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'style-quiet-storm', priority: 50, group: 'register', spine: null,
      text: `\n\nQUIET-STORM REGISTER — slow-jam intimacy (Sade / Maxwell / D'Angelo → soul, alt-R&B, jazz):\nWrite in a hushed, sensual, restrained register — close-mic, lots of space, the lyric breathing between phrases, nothing oversung. Sensuality through UNDERSTATEMENT: warmth, patience, one held image instead of ten. The vocal sits low and intimate, more felt than performed.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "quiet storm, intimate close-mic vocal, sparse warm arrangement, slow-jam, understated".` });
  }
  return {};
}

function buildStyleCraftNotes(genreKey) {
  const c = { genreKey };
  Object.assign(c, _styleCraftStage1(c));
  _styleCraftStage2(c);
  const { out } = c;
  return out;
}

module.exports = { buildFlowCraftNotes, buildSignatureCraftNotes, buildEraCraftNotes, buildStyleCraftNotes };
