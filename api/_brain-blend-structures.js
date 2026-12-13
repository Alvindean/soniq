// SONIQ Brain — Secondary style blend bible and song structures. (A part of _brain.js, which exports everything.)
const { FUSION_DATA, GENRE_LABELS } = require('./_brain-fusion-labels');
const { _resolveFusionKey } = require('./_brain-prism-dials');

// ═══════════════════════════════════════════════════════════════════════════
// BLEND_STYLE_BIBLE — per-(writing-style) bible for the Secondary Style Blend
// system. Each entry gives the model anchor artists, signature techniques to
// reach for, an explicit "do not" list (anti-stereotype/cliché), and an
// integration rule that explains how the style overlays on a primary genre
// at any blend ratio.
//
// Replaces the old anemic blend instruction ("apply X as a secondary layer")
// which gave the model nothing concrete to anchor on. Mirrors the architecture
// of TIER_ANCHORS / LYRIC_TIERS so the blend overlay is just as specific.
// ═══════════════════════════════════════════════════════════════════════════
const BLEND_STYLE_BIBLE = {
  soul: {
    label: 'Soul',
    description: 'Classic warmth, raw emotion, Motown DNA',
    anchors:    ['Aretha Franklin', 'Otis Redding', 'Marvin Gaye (What\'s Going On)', 'Sam Cooke', 'Stevie Wonder (Talking Book)'],
    techniques: ['Vocal melisma on the emotional peak — bend the note before resolving', 'Call-and-response between lead and backing vocals', 'Horn stabs answering vocal phrases', 'Hammond B3 organ swells under the chorus'],
    doNot:      ['Don\'t mistake "soul" for "loud"; restraint is the genre — Otis whispered as often as he wailed', 'Avoid generic "I feel it deep inside" tropes — soul is specific feeling about specific people'],
    integration:'Soul flavors the VOCAL DELIVERY and LYRIC EMOTIONAL CORE. The primary genre keeps its production architecture; soul rewrites how the singer carries the words.'
  },
  funk: {
    label: 'Funk',
    description: 'Groove-first, syncopated, James Brown DNA',
    anchors:    ['James Brown', 'Sly & The Family Stone', 'Parliament-Funkadelic', 'Tower of Power', 'Prince (1999-era)'],
    techniques: ['One on the one — the downbeat is sacred', 'Slap bass as melodic instrument, not just rhythm', 'Horn punches landing OFF-beat against the groove', 'Vocal ad-libs that ride the pocket without overcrowding it'],
    doNot:      ['Don\'t over-arrange — funk is space + repetition, not density', 'Don\'t intellectualize — funk is body music, lyrics serve the groove'],
    integration:'Funk flavors the RHYTHM POCKET and INSTRUMENTAL ARRANGEMENT. The primary genre keeps its lyrical content; funk rewrites how the band locks into the groove.'
  },
  lofi: {
    label: 'Lo-Fi',
    description: 'Vinyl crackle, dusty, bedroom warmth',
    anchors:    ['J Dilla (Donuts)', 'Madlib', 'Nujabes', 'Mac DeMarco (Salad Days)', 'Clairo (Diary 001)'],
    techniques: ['Vinyl crackle and tape hiss as production texture', 'Drums slightly behind the beat — Dilla swing', 'Sampled vocal chops or warm Rhodes/Wurli pads', 'Single-mic recording aesthetic; preserve "imperfections"'],
    doNot:      ['Don\'t literally write "lofi" or "bedroom" into the lyrics', 'Avoid the "study beats with rain" meme cliché'],
    integration:'Lo-fi flavors the PRODUCTION TEXTURE and DRUM POCKET. The primary genre\'s structure stays intact; lo-fi softens the edges and warms the room.'
  },
  folkworld: {
    label: 'Folk World',
    description: 'Celtic, West African, Appalachian roots',
    anchors:    ['Lankum', 'Tinariwen', 'Carolina Chocolate Drops', 'Ry Cooder (Buena Vista era)', 'Gillian Welch'],
    techniques: ['Modal harmony (Mixolydian, Dorian) instead of major/minor', 'Drone bass — open strings or sustained pedal tones', 'Region-specific instruments (uilleann pipes, kora, banjo, oud)', 'Story-ballad lyric tradition — character-driven verses'],
    doNot:      ['NEVER invoke region stereotypes — no "leprechauns", no "mystic East", no "tribal" anything', 'Don\'t namedrop world-music tropes; let the harmonic and rhythmic DNA do the work'],
    integration:'Folk World flavors the HARMONIC LANGUAGE and INSTRUMENTAL PALETTE. Pick one regional tradition — don\'t muddle three at once.'
  },
  psychedelic: {
    label: 'Psychedelic',
    description: 'Cosmic layers, woozy, exploratory',
    anchors:    ['Tame Impala', 'Pink Floyd (Dark Side era)', 'The Flaming Lips', 'King Gizzard & The Lizard Wizard', 'MGMT'],
    techniques: ['Phaser, flanger, tape echo on vocals and guitars', 'Modal interchange — chords that should not work but do', 'Lyrics that float between literal and dream-logic without committing to either', 'Sectional shifts — tempo or key change mid-song'],
    doNot:      ['Don\'t confuse "psychedelic" with "vague" — the imagery is specific, just non-linear', 'Avoid 60s pastiche unless explicitly requested — modern psych has its own vocabulary'],
    integration:'Psychedelic flavors the PRODUCTION TEXTURE and LYRICAL POV. The primary genre\'s structure can stay; psych warps it through effects and dream logic.'
  },
  gospel: {
    label: 'Gospel / Spiritual',
    description: 'Testimony, transcendence, call-response',
    anchors:    ['Mahalia Jackson', 'Kirk Franklin', 'Andraé Crouch', 'Marvin Sapp', 'Sister Rosetta Tharpe'],
    techniques: ['Testimony lyric structure: I was → God moved → I am free', 'Vocal runs that climb in stepwise increments before landing', 'Call-and-response between lead and choir', 'Modulation up a half-step on the final chorus'],
    doNot:      ['Avoid generic "lift me up" filler — gospel is specific about what was broken', 'Don\'t use gospel form to deliver secular content unless the irony is the point (and even then, be careful)'],
    integration:'Gospel flavors the VOCAL ARRANGEMENT (call-response, choir stacks) and LYRIC EMOTIONAL ARC (testimony shape). Works powerfully on R&B, soul, country.'
  },
  spoken_word: {
    label: 'Spoken Word / Slam',
    description: 'Rhythm over melody',
    anchors:    ['Saul Williams', 'Gil Scott-Heron', 'The Last Poets', 'Patti Smith', 'Kae Tempest'],
    techniques: ['Cadence is the melody — meter does the work melody usually does', 'Long lines that breathe across multiple bars', 'Internal rhyme + assonance carrying the listener forward', 'Build to one devastating image rather than a sung hook'],
    doNot:      ['Don\'t default to slam-poetry "powerful! truth!" cliché tone — specificity over rhetoric', 'Avoid forced rhyme that breaks the cadence'],
    integration:'Spoken Word flavors the VERSE DELIVERY. The primary genre still gets a sung hook (unless it\'s rap); verses tilt toward declamation.'
  },
  cinematic: {
    label: 'Cinematic / Narrative',
    description: 'Scene-setting, story arc',
    anchors:    ['Florence + The Machine', 'Hozier', 'Lana Del Rey', 'Mitski', 'Springsteen (Nebraska)'],
    techniques: ['Open with a SHOT — visual, kinetic, specific (camera enters a room or a scene)', 'Each verse advances the story; nothing is decorative', 'Bridge zooms out or reveals — the moment that reframes everything', 'Strings or piano underscore the emotional climaxes'],
    doNot:      ['Don\'t over-narrate — show, don\'t tell. "She closed the door" beats "she felt rejected"', 'Avoid generic Hollywood-cliché images (rain on windows etc.) unless used ironically'],
    integration:'Cinematic flavors the LYRIC STRUCTURE (scene → conflict → reveal) and PRODUCTION DYNAMIC (build → climax). Pairs well with rock, pop, country, indie.'
  },
  confessional: {
    label: 'Confessional',
    description: 'First-person, diary-honest, exposed',
    anchors:    ['Phoebe Bridgers', 'Elliott Smith', 'Adrianne Lenker', 'Sufjan Stevens (Carrie & Lowell)', 'Lucy Dacus'],
    techniques: ['Specific real-world details — house numbers, names, dates, weather', 'Whispered or barely-projected vocal — listener leans in', 'No metaphor unless it earns its keep — most images are literal', 'Vulnerability admitted plainly: "I\'m not okay" is allowed if surrounded by specifics'],
    doNot:      ['Avoid performance-confessional ("look how raw I am!") — real confession is quiet', 'Don\'t blanket-swap "you" for any addressee — the specific person matters'],
    integration:'Confessional flavors the LYRIC POV and VOCAL DELIVERY. Production stays in the primary genre; the singer pulls the mic close.'
  },
  political: {
    label: 'Political / Protest',
    description: 'Social commentary, rallying',
    anchors:    ['Bob Dylan (early)', 'Public Enemy', 'Rage Against The Machine', 'Kendrick Lamar (To Pimp a Butterfly)', 'Run The Jewels'],
    techniques: ['Name the structure, not just the symptom — protest songs name banks, presidents, laws by name', 'Specific examples ground the rage — "they shut the plant on Tuesday" beats "the system is broken"', 'Hook is a chant: short, repeatable, crowd-ready', 'End on action or commitment, not despair'],
    doNot:      ['Avoid vague "wake up sheeple" tone — specificity is what separates protest from venting', 'Don\'t punch down — protest punches at power, not at fellow workers'],
    integration:'Political flavors the LYRIC CONTENT and HOOK SHAPE (chant-able). Production keeps the primary genre\'s sonic identity.'
  },
  street: {
    label: 'Street Narrative',
    description: 'Vivid realism, community voice',
    anchors:    ['Nas (Illmatic)', 'Tupac (Me Against the World)', 'Mobb Deep', 'Killer Mike', 'Kendrick Lamar (Section.80, GKMC)'],
    techniques: ['Block-level specificity — name street, name corner, name year', 'Community voice — neighbors, family, the scene as character', 'Action verbs over interpretation — "he counted twenties" not "he made money"', 'Refuse the easy moral — let the listener feel the weight'],
    doNot:      ['Don\'t stereotype — real street narrative is specific and humane, not cartoonish', 'Avoid romanticizing pain without naming the cost'],
    integration:'Street flavors the LYRIC CONTENT and IMAGERY DENSITY. Pairs strongly with hip-hop, R&B, soul, country, and folk.'
  },
  surreal: {
    label: 'Surreal / Abstract',
    description: 'Dream logic, image over meaning',
    anchors:    ['Björk', 'Kate Bush', 'Caroline Polachek', 'Sufjan Stevens (Age of Adz)', 'David Bowie (Berlin trilogy)'],
    techniques: ['Images that should not connect, do', 'The literal subject is hidden until the last bar (or never revealed)', 'Sensory crossings — sound becomes color, taste becomes sound', 'Specific concrete objects placed in impossible scenes'],
    doNot:      ['Don\'t mistake "surreal" for "vague" — surreal is hyper-specific about impossible things', 'Avoid clichéd dream-imagery (clocks melting, doors to nowhere) unless reframed entirely'],
    integration:'Surreal flavors the LYRIC IMAGERY. The model writes verses that operate on dream logic while the primary genre\'s structure holds the song together.'
  },
  romantic_classic: {
    label: 'Classic Romance',
    description: 'Timeless love, poetic, elegant',
    anchors:    ['Frank Sinatra', 'Nat King Cole', 'Adele (album cuts)', 'Norah Jones', 'Sade'],
    techniques: ['Whole-song commitment to one beloved (no audience, no third party)', 'Restraint — the song earns "I love you" by saying it once, not seven times', 'Imagery from the body and the senses, not abstract emotion', 'Resolved chord movement — the love arrives'],
    doNot:      ['Avoid Hallmark-card filler ("you complete me" etc.)', 'Don\'t age-mismatch the diction — classic romance speaks like an adult, not a teenager'],
    integration:'Classic Romance flavors the LYRIC EMOTIONAL POSTURE and CHORD CHOICES (movement toward resolution). Pairs strongly with jazz, R&B, ballad-mode pop.'
  },
  minimalist: {
    label: 'Minimalist',
    description: 'Fewer words, more space, restraint',
    anchors:    ['Billie Eilish (When We All Fall Asleep)', 'James Blake', 'Frank Ocean (channel ORANGE deep cuts)', 'Bon Iver (22, A Million)', 'The xx'],
    techniques: ['Short lines — 4-6 syllables max in many cases', 'Single image per stanza, repeated or refracted', 'Production almost-empty — the silences are the song', 'Trust the listener to fill in what you don\'t say'],
    doNot:      ['Don\'t use minimalism as cover for vagueness — every word still has to earn its place', 'Avoid the "trap of profundity" — short doesn\'t mean meaningful by default'],
    integration:'Minimalist flavors the LYRIC LINE LENGTH and PRODUCTION DENSITY. Forces the primary genre to breathe.'
  }
};

// Builds the blend overlay block. Handles the 3 cases:
//   1. Genre-only blend (no writing style): describe genre fusion
//   2. Style-only blend: inject BLEND_STYLE_BIBLE entry
//   3. Both: layered overlay with explicit primary/secondary ratios
function _blendRatioBlocks(c) {
  const { blend } = c;
  const ratio = Math.max(10, Math.min(90, parseInt(blend.ratio || 70, 10)));
  const secondaryPct = 100 - ratio;
  const blocks = [];
  return { ratio, secondaryPct, blocks };
}

function _blendNoteBodyText({ g2Label, secondaryPct, fd, ratio, structClaim }) {
  return `SECONDARY GENRE: ${g2Label} (${secondaryPct}% influence)${fd && fd.name ? ' — ' + fd.name : ''}
- Borrow ${g2Label}'s rhythmic feel, instrument palette, and production texture${fd && fd.tip ? '\n- FUSION PLAYBOOK: ' + fd.tip : ''}${fd && fd.artists ? '\n- Lineage (study the SOUND, never name an artist in the lyrics): ' + fd.artists : ''}
- The primary (${ratio}%) owns section ORDER, COUNT and the hook; ${g2Label} OWNS one construction moment: ${structClaim}
- Where the two conflict (e.g. tempo) the primary wins; where they layer (instrumentation, vocal delivery, that one section) let ${g2Label} genuinely take over — the seam must be AUDIBLE, not buried`;
}

function _blendNoteDirectives(c) {
  const { primaryGenre, blend, graft, ratio, secondaryPct, blocks } = c;

  if (blend.genre2) {
    const g2Label = (typeof GENRE_LABELS !== 'undefined' && GENRE_LABELS[blend.genre2]) || blend.genre2;
    // Pull the curated fusion entry (Rap-Rock, Blues-Rock, Arena Pop, …) so the
    // blend carries REAL construction guidance, not a generic "color the mix"
    // nudge. _resolveFusionKey is order/case tolerant.
    let fd = null;
    try { const fk = _resolveFusionKey(primaryGenre, blend.genre2); fd = fk ? FUSION_DATA[fk] : null; } catch (_) {}
    // A Section Graft or an explicit hook style decides who raps or sings that
    // section, so drop any playbook sentence that forbids it (e.g. Pop-Rap
    // "Never rap the chorus" vs a rap-chorus graft or the "Rapped Hook" style).
    const _rappedHook = graft && graft.hookStyle === 'Rapped Hook';
    if (fd && fd.tip && graft && (graft.graftGenre || _rappedHook)) {
      const sec = graft.graftGenre ? (['verse', 'chorus', 'bridge'].includes(graft.graftSection) ? graft.graftSection : 'chorus') : 'chorus';
      const owner = graft.graftGenre ? 'SECTION GRAFT' : 'chosen HOOK STYLE';
      const forbids = graft.graftGenre
        ? new RegExp('\\b(never|don\'t|do not)\\b[^.]*\\b' + sec, 'i')
        : /\b(never|don't|do not)\b[^.]*\brap\b[^.]*\b(chorus|hook)/i;
      const tip = fd.tip.split(/(?<=\.)\s+/).filter(t => !forbids.test(t)).join(' ');
      if (tip !== fd.tip) fd = Object.assign({}, fd, { tip: tip ? tip + ` (The ${sec} follows the ${owner}.)` : `The ${sec} follows the ${owner}.` });
    }
    // One structural moment the secondary genre is allowed to OWN, so the fusion
    // shapes the song's construction — not just its lyric texture.
    const g2 = String(blend.genre2).toLowerCase();
    const structClaim =
      /rock|metal|punk|blues/.test(g2)            ? 'a guitar-solo / instrumental-break section, and a louder, heavier final chorus' :
      /edm|house|electronic|techno|trance/.test(g2)? 'a build-and-drop that replaces or launches one chorus' :
      /jazz/.test(g2)                              ? 'an improvised instrumental solo section' :
      /gospel|soul/.test(g2)                       ? 'a call-and-response vamp-out section' :
      /latin|reggae|afro|amapiano|dancehall/.test(g2)? 'a percussion-break / instrumental-groove section' :
      /country|folk/.test(g2)                      ? 'an acoustic, storyteller bridge' :
                                                     'one signature instrumental or arrangement moment';
    blocks.push((_blendNoteBodyText({ g2Label, secondaryPct, fd, ratio, structClaim })));
  }
  return {};
}

function _blendNoteClose(c) {
  const { blend, secondaryPct, blocks } = c;

  if (blend.style2) {
    const bible = BLEND_STYLE_BIBLE[blend.style2];
    if (bible) {
      const anchors = bible.anchors.slice(0, 5).join(', ');
      const techs   = bible.techniques.map(t => '  • ' + t).join('\n');
      const donts   = bible.doNot.map(d => '  ✗ ' + d).join('\n');
      blocks.push(`WRITING STYLE INFLUENCE: ${bible.label} (${secondaryPct}% influence) — ${bible.description}
ANCHOR ARTISTS (style targets, do not imitate verbatim): ${anchors}
SIGNATURE MOVES TO REACH FOR:
${techs}
DO NOT:
${donts}
INTEGRATION: ${bible.integration}`);
    } else {
      // Unknown style key — fall back to a thin label-only blend
      blocks.push(`WRITING STYLE INFLUENCE: ${blend.style2} (${secondaryPct}% influence) — apply as secondary layer over the primary genre.`);
    }
  }
  return {};
}

function buildBlendNote(primaryGenre, blend, graft) {
  if (!blend || (!blend.genre2 && !blend.style2)) return '';
  const c = { primaryGenre, blend, graft };
  Object.assign(c, _blendRatioBlocks(c));
  _blendNoteDirectives(c);
  _blendNoteClose(c);
  const { ratio, secondaryPct, blocks } = c;
  return `\n\n🎨 SECONDARY STYLE BLEND — primary ${ratio}% / secondary ${secondaryPct}%:\n\n${blocks.join('\n\n')}\n\nThe ratio is approximate: the primary genre anchors section order, length and the hook; the secondary genre claims its ONE construction moment plus vocal/texture/production color — so the fusion is heard in the song's build, not just implied in the words.`;
}

const STRUCTURES={
  // ── General ──────────────────────────────────────────────────────────────
  standard:     '[Verse 1] → [Pre-Chorus] → [Chorus] → [Verse 2] → [Pre-Chorus] → [Chorus] → [Bridge] → [Chorus] → [Outro]',
  hookfirst:    '[Chorus] → [Verse 1] → [Chorus] → [Verse 2] → [Bridge] → [Chorus] → [Outro]',
  chorusfirst:  '[Chorus] → [Verse 1] → [Pre-Chorus] → [Chorus] → [Verse 2] → [Pre-Chorus] → [Chorus] → [Bridge] → [Final Chorus]',
  storytelling: '[Intro] → [Verse 1] → [Chorus] → [Verse 2] → [Chorus] → [Verse 3] → [Chorus] → [Outro]',
  // ── Extended narrative architectures (character-driven story songs) ──
  story_classic_3act:    '[Verse 1 — Setup: establish character, place, time] → [Chorus] → [Verse 2 — Conflict: something changes or breaks] → [Chorus] → [Verse 3 — Resolution or consequence] → [Final Chorus]',
  story_in_medias_res:   '[Verse 1 — START MID-ACTION: listener drops into the middle of the scene] → [Chorus] → [Verse 2 — BACKSTORY: how we got here] → [Chorus] → [Verse 3 — Continue from where V1 ended] → [Final Chorus]',
  story_flashback:       '[Verse 1 — Present day scene] → [Chorus] → [Verse 2 — Present day, escalating] → [Bridge — FLASHBACK: backstory reveal that reframes V1-V2] → [Verse 3 — Return to present, transformed by the reveal] → [Final Chorus]',
  story_reveal_twist:    '[Verse 1 — Narrator POV, apparent story] → [Chorus] → [Verse 2 — Same POV, more detail, building trust] → [Bridge — THE REVEAL: one line that reframes everything] → [Final Chorus — same words as opening chorus, now with new meaning]',
  story_murder_ballad:   '[Verse 1 — Innocent-seeming scene with quiet menace] → [Chorus — warning disguised as refrain] → [Verse 2 — Tension rises, characters interact] → [Chorus] → [Verse 3 — The act happens] → [Bridge — Aftermath / reveal of who died or who did it] → [Outro — The image that stays]',
  story_origin:          '[Verse 1 — Formative moment in the past, age/era specific] → [Chorus] → [Verse 2 — Growth, leaving, threshold crossing] → [Chorus] → [Verse 3 — Present-day consequence or return to origin place] → [Final Chorus]',
  story_revenge:         '[Verse 1 — The wound: what happened to narrator] → [Pre-Chorus — marking the moment] → [Chorus — declaration of intent] → [Verse 2 — The plotting, the waiting] → [Chorus] → [Bridge — The act / the confrontation] → [Final Chorus — aftermath, what the narrator has become]',
  story_conversation:    '[Verse 1 — Speaker A voice] → [Chorus — shared truth both voices reach for] → [Verse 2 — Speaker B responds, different POV on same events] → [Chorus] → [Verse 3 — Both voices together OR unresolved exchange] → [Outro]',
  story_diary:           '[Verse 1 — Dated entry #1: early in timeline] → [Chorus] → [Verse 2 — Dated entry #2: weeks or months later, same situation evolved] → [Chorus] → [Verse 3 — Final entry, present-day or closure] → [Outro]',
  story_reverse_chrono:  '[Verse 1 — The ending of the story] → [Chorus] → [Verse 2 — The middle: how it unravelled] → [Chorus] → [Verse 3 — The beginning: how it started] → [Final Chorus — returns to V1 imagery in new light]',
  gear_shift_escalation: '[Verse 1 — Gear 1 baseline conversational cadence, establish scene] → [Pre-Chorus — [Gear Up] to Gear 2, stakes tighten] → [Chorus — Gear 1 hook lands wide] → [Verse 2 — Gear 2 pocket, density rising] → [Pre-Chorus — [Cascade] through Gears 2→3→4 as timeline compresses or panic builds] → [Chorus — [Breakdown] to Gear 0, the line lands naked] → [Bridge — Gear 4 spotlight cascade max 4 bars, then [Breath Reset]] → [Final Chorus — Gear 1 resolution, the air comes back]',
  hiphop_storytelling_24: '[8-bar Intro | Spoken Word OR beat only] → [24-bar Verse 1 | Scene establishment, characters, place, time] → [24-bar Verse 2 | Conflict, escalation, stakes rising] → [24-bar Verse 3 | Climax, reveal, or consequence] → [8-bar Outro | Image that stays]',
  minimal:      '[Intro] → [Verse] → [Chorus] → [Verse] → [Chorus] → [Chorus] → [Outro]',
  epic:         '[Intro] → [Verse 1] → [Pre-Chorus] → [Chorus] → [Verse 2] → [Pre-Chorus] → [Chorus] → [Bridge] → [Break] → [Chorus] → [Outro]',
  doublechorus: '[Verse 1] → [Pre-Chorus] → [Chorus] → [Chorus] → [Verse 2] → [Pre-Chorus] → [Chorus] → [Chorus] → [Bridge] → [Final Chorus] → [Final Chorus]',
  verseonly:    '[Intro] → [Verse 1] → [Verse 2] → [Verse 3] → [Verse 4] → [Outro]',
  aaba:         '[A Section] → [A Section] → [B Bridge] → [A Section]',
  ballad:       '[Intro] → [Verse 1] → [Chorus] → [Verse 2] → [Chorus] → [Breakdown] → [Key Change] → [Final Chorus]',
  edm:          '[Intro] → [Build] → [Drop] → [Breakdown] → [Build] → [Drop] → [Outro]',
  viral:        '[Chorus (0:00)] → [Verse] → [Pre-Chorus] → [Chorus] → [Bridge] → [Final Chorus]',
  // ── Genre-specific ───────────────────────────────────────────────────────
  hiphop_classic:      '[4-bar Intro | Beat Only] → [16-bar Verse 1 | Rap Verse] → [8-bar Hook] → [16-bar Verse 2 | Rap Verse] → [8-bar Hook] → [16-bar Verse 3 | Rap Verse] → [8-bar Hook] → [4-bar Outro]',
  hiphop_trap:         '[4-bar Intro | Beat Only] → [8-bar Hook] → [12-bar Verse 1 | Rap Verse] → [8-bar Hook] → [12-bar Verse 2 | Rap Verse] → [8-bar Hook] → [8-bar Hook] → [4-bar Outro | Ad-libs]',
  hiphop_beatswitch:   '[4-bar Intro | Beat Only] → [8-bar Hook] → [16-bar Verse 1 | Rap Verse] → [8-bar Hook] → [16-bar Verse 2 | Rap Verse] → [Beat Switch] → [16-bar Verse 3 | Triplet Flow] → [8-bar Final Hook] → [Outro | Fade-Out]',
  hiphop_storytelling: '[8-bar Intro | Spoken Word] → [24-bar Verse 1 | Rap Verse] → [24-bar Verse 2 | Rap Verse] → [24-bar Verse 3 | Rap Verse] → [8-bar Outro]',
  hiphop_melodic:      '[4-bar Intro] → [8-bar Hook | Melodic | Sung] → [16-bar Verse 1 | Rap Verse] → [8-bar Hook | Sung] → [16-bar Verse 2 | Rap Verse] → [8-bar Bridge | Sung] → [8-bar Final Hook | Sung | stacked harmonies] → [Outro | Fade-Out]',
  riddim:       '[Intro] → [Verse 1] → [Hook] → [Verse 2] → [Hook] → [Dub Break] → [Verse 3] → [Hook] → [Outro Vamp]',
  afrobeats:    '[Intro] → [Verse 1] → [Hook] → [Verse 2] → [Hook] → [Ad-lib Break] → [Hook] → [Outro Vamp]',
  gospel:       '[Verse 1] → [Chorus] → [Verse 2] → [Chorus] → [Bridge] → [Vamp] → [Outro Ad-lib]',
  kpop:         '[Intro] → [Verse 1] → [Pre-Chorus] → [Chorus] → [Verse 2] → [Pre-Chorus] → [Chorus] → [Rap Break] → [Bridge] → [Key Change +1] → [Final Chorus] → [Outro]',
};

// Structure-opening hints — when a non-standard structure is picked, give the
// model an EXPLICIT directive about which section opens the song. Without this,
// the model's training prior pulls it back to verse-first standard order even
// when the structure map clearly says "[Chorus] first". The directive overrides
// the prior. Keys that aren't here use the default (model infers from the map).
const STRUCTURE_OPENING_HINTS = {
  hookfirst:           'OPENING SECTION: this song starts with the [Chorus] at 0:00. NO intro, NO verse first. The hook lands immediately — the listener should be inside the chorus before they decide whether to keep listening. Modern streaming / TikTok strategy.',
  chorusfirst:         'OPENING SECTION: this song opens with the [Chorus]. The verse comes second. Pop-radio formula: lead with the catchy refrain, earn the verse with momentum already established.',
  viral:               'OPENING SECTION: this song starts with the [Chorus] at the 0:00 mark — designed for the first 5-7 seconds to be hookable on TikTok / Reels / Shorts. Hook lands instantly, no preamble.',
  story_in_medias_res: 'OPENING SECTION: drop the listener into the MIDDLE of the action in line 1 of [Verse 1]. No scene-setting, no establishing context — they should feel like the song is already 30 seconds into a movie when it starts. Backstory comes in V2.',
  story_reverse_chrono:'OPENING SECTION: [Verse 1] is the END of the story (the resolution / aftermath / final image). The song moves BACKWARD chronologically. Final chorus returns to V1 imagery in new light.',
  story_murder_ballad: 'OPENING SECTION: [Verse 1] is innocent-seeming with quiet menace. Do NOT telegraph the act. The listener should feel something is wrong without knowing why.',
  hiphop_storytelling: 'OPENING SECTION: skip the hook. Open with [Verse 1] — 24-32 bars of pure narrative, no chorus interruption. Slick Rick / Nas / Kendrick storytelling tradition.',
  hiphop_storytelling_24: 'OPENING SECTION: 8-bar [Intro] (spoken word OR beat only), then 24-bar [Verse 1] establishing scene/characters/place/time. Hook does NOT appear in this song.',
  verseonly:           'OPENING SECTION: [Intro] then verses only — NO chorus, NO hook, NO bridge. Folk / SS storytelling form. Each verse develops the same emotional thread.',
  edm:                 'OPENING SECTION: instrumental [Intro] builds into the [Build] section, then [Drop] is the song\'s peak moment. Lyrics may be sparse — the production carries the emotional arc.',
  aaba:                'OPENING SECTION: [A Section] is the main theme — verse + chorus combined into a single 8-bar unit. Repeats. The [B Bridge] is the only contrast.'
};

module.exports = { BLEND_STYLE_BIBLE, buildBlendNote, STRUCTURES, STRUCTURE_OPENING_HINTS };
