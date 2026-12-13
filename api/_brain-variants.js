// SONIQ Brain — Sync bible and the variant prompts. (A part of _brain.js, which exports everything.)
const { buildLyricCraftNote } = require('./_brain-hit-craft-tuning');
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { buildSpeedGearsNote } = require('./_brain-melodic-cliches');
const { buildLyricTierNote } = require('./_brain-lyric-tiers');
const { buildEmotionalVelocityNote, buildRegionNote } = require('./_brain-velocity-region');
const { buildAcademicFrameworkNote, buildEdgeNote } = require('./_brain-academia-edge');
const { sanitizeInput } = require('./_brain-brackets-utils');
const { V6_VARIANT_DIRECTIVES } = require('./_brain-suno-settings');
const { buildHitCraftFinalCheck } = require('./_brain-hit-craft-final');

// ═══════════════════════════════════════════════════════
// SYNC BIBLE — Sync licensing + cinematic placement intelligence
// ═══════════════════════════════════════════════════════
const SYNC_BIBLE = {
  what_is_sync: 'Sync licensing is placing music in film, TV, ads, trailers, games, or documentaries. A music supervisor pitches songs to directors/brands. The song must serve the visual — emotion first, lyrics second.',
  placement_types: {
    trailer: { tone:'Epic, building tension, emotional release at drop. Hybrid orchestral + electronic. No verses — pure arc from quiet to massive. Lyrics optional, often wordless or single repeated phrase.', suno:'"trailer music, hybrid orchestral, epic, tension build, Hans Zimmer influenced, percussion, 130 BPM"', structure:'Quiet intro (0:00-0:20) → build (0:20-0:50) → drop/peak (0:50-1:00) → resolve' },
    tv_drama: { tone:'Emotionally honest, understated, supports not competes with dialogue. Often singer-songwriter or indie pop. Lyrics must be universally relatable — no specific names/places.', suno:'"indie folk, sparse production, emotional, close-mic vocal, fingerpicked guitar"', structure:'Standard VCVC — placed under scene, often fades as dialogue resumes' },
    advertisement: { tone:'Upbeat, positive, brand-aligned emotion. 15-30-60 second versions. Hook in first 5 seconds. Product-neutral lyrics — joy, possibility, movement.', suno:'"upbeat pop, bright production, optimistic, commercial feel, memorable hook"', structure:'Hook-first, no intro, 30-60 seconds max' },
    documentary: { tone:'Contemplative, minimal, serves the story. Acoustic or ambient. Lyrics can be more poetic/abstract.', suno:'"ambient folk, minimal, contemplative, acoustic, warm, 70 BPM"', structure:'Through-composed or loop-friendly, no hard drop' },
    game_ost: { tone:'Loop-friendly, no obvious ending. Atmospheric, genre matches game world. Can be instrumental or vocal.', suno:'"game OST, atmospheric, loop-friendly, cinematic, [genre of game world]"', structure:'8 or 16 bar loop with natural join point — no obvious intro/outro' },
    indie_film: { tone:'Raw, authentic, emotionally specific. Indie rock, folk, or lo-fi. Lyrics can be more literary and complex.', suno:'"indie rock, lo-fi, authentic, emotional, intimate production"', structure:'Standard song structure, placed at emotional scene peaks' }
  },
  lyric_rules: [
    'No brand names, product names, or trademarks — supervisors cannot clear them',
    'No specific dates, years, or time references that will date the placement',
    'No character names or proper nouns unless the brief specifically calls for them',
    'No profanity for network TV, ads, or family films — keep a clean version always',
    'Universal emotional language — "you" not a specific person\'s name, "this city" not "New York"',
    'Ambiguity is an asset — a lyric that could mean 10 things fits 10 different scenes',
    'Avoid irony for ads and trailers — sincerity places better'
  ],
  emotional_cues: {
    tension:    { desc:'Unresolved, building dread or anticipation', suno:'"dissonant strings, low drones, minor key, building percussion"' },
    release:    { desc:'Resolution after tension, catharsis, relief', suno:'"major key shift, swelling strings, bright percussion hit"' },
    yearning:   { desc:'Longing, nostalgia, bittersweet', suno:'"fingerpicked guitar, soft piano, minor to major, gentle strings"' },
    triumph:    { desc:'Victory, achievement, earned joy', suno:'"full orchestra, snare march, brass, building to climax"' },
    melancholy: { desc:'Quiet sadness, reflection, loss', suno:'"sparse piano, minimal production, slow tempo, minor key"' },
    wonder:     { desc:'Awe, discovery, hope, expansiveness', suno:'"ambient pads, gentle piano, gradual orchestral build, major key"' },
    urgency:    { desc:'Action, chase, countdown, stakes', suno:'"driving rhythm, staccato strings, tempo 140+ BPM, no pause"' },
    intimacy:   { desc:'Connection, vulnerability, quiet truth', suno:'"close-mic vocal, single instrument, room sound, no reverb"' }
  },
  suno_cinematic_tags: [
    '[Orchestral]','[Cinematic]','[No drums]','[Strings only]',
    '[Trailer music]','[Emotional build]','[Score]','[Underscore]'
  ],
  strip_for_sync(lyrics) {
    // Guidance: rewrite these patterns out of lyrics before sync placement
    return [
      'Replace all proper nouns (people, places, brands) with universal equivalents',
      'Replace specific dates/years with "that night", "those days", "back then"',
      'Replace city/location names with "this city", "back home", "somewhere new"',
      'Replace any brand or product names with descriptive equivalents',
      'Review for profanity — offer clean alternative lines'
    ];
  }
};

// ═══════════════════════════════════════════════════════
// SONG VARIANT PROMPT BUILDERS
// ═══════════════════════════════════════════════════════
const VARIANT_PROMPTS = {

  dj_remix: (song) => `You are a club producer reworking "${song.title}" for today's DJ sets.

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Club Remix:
1. PICK ONE CLUB LANE that fits the original's mood and name it with its tempo: afro house (120-124 BPM, rolling percussion), UK garage / 2-step (130-134, shuffled skip), jersey club (140, bed-squeak kick triplets), tech house (124-128, rolling bassline), amapiano (112-115, log drum), drum & bass (172-174, half-time vocal), or melodic house (122, emotional pads). Choose the lane the ORIGINAL would sound best in, not the generic default.
2. STRUCTURE: 16-bar DJ intro (drums only), verse 1 kept, the hook turned into a VOCAL-CHOP POST-HOOK built from the title (micro-repetition: "take me, take-take me"), an 8-bar breakdown where the hook's "you" line is sung alone over pads, then the drop, verse 2 cut to half, final drop, 16-bar DJ outro.
3. LYRICS: keep the verses and hook words. Only the chop, the breakdown and any cut lines change.
4. OUTPUT FORMAT:
   REMIX TITLE: [title] ([Lane] Remix)
   LANE: [lane + BPM + why it fits this song]
   SUNO STYLE: [the layered style prompt described below]
   STRUCTURE NOTE: [what changed]
   [Full lyrics with [Intro] [Build] [Drop] [Vocal Chop] [Breakdown] [Outro] tags]`,

  acoustic: (song) => `You are an arranger making a one-mic stripped version of "${song.title}".

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Stripped Version:
1. CHOOSE THE INSTRUMENT the song wants: fingerpicked acoustic guitar OR felt piano, plus at most one colour (cello, room harmony, soft pad). Say which and why.
2. FEEL: 5-10% slower, close-mic vocal with breaths left in, key can drop a step for intimacy. Dynamics come from the second instrument entering and leaving, not volume.
3. STRUCTURE: you may drop a repeated chorus. You may add ONE new quiet bridge (4 lines) that calls back a verse-1 image, if the stripped space invites it.
4. LYRICS: keep the original lines. The final chorus is sung half-spoken, so its one changed word lands.
5. OUTPUT FORMAT:
   STRIPPED TITLE: [title] (Stripped)
   SUNO STYLE: [the layered style prompt described below]
   ARRANGEMENT NOTE: [what was stripped, what was kept, the new bridge if any]
   [Full lyrics with stripped section tags]`,

  radio_edit: (song) => `You are a streaming-era radio editor cutting "${song.title}".

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Radio + Streaming Edit (target 2:30-3:00):
1. FIRST 30 SECONDS: intro 5 seconds or less, or cold-open straight on the hook. The title must be heard before 0:30. Skip rates spike after long intros.
2. CUTS: halve or cut verse 2, keep the bridge to 4 lines or less, no instrumental break longer than 4 bars. Mark cuts with [CUT].
3. CLEAN EDIT: replace any explicit word with a clean word that keeps the rhyme, the syllable count and the stress (prosody). Never leave a gap or a bleep.
4. The song must still feel complete: keep the final chorus with its one changed word and the last-line bookend.
5. OUTPUT FORMAT:
   RADIO TITLE: [title] (Radio Edit)
   RUNTIME NOTE: Estimated [X:XX]; title first heard at [0:XX]; cuts: [what was removed]
   CLEAN SWAPS: [original → clean, one per line, or "none"]
   [Full edited lyrics with structure tags and [CUT] annotations]`,

  lofi: (song) => `You are a lo-fi producer making a late-night version of "${song.title}".

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Lo-fi Version:
1. SOUND: 70-85 BPM, swung unquantized drums, tape wobble, soft vinyl, jazz 7th and 9th chords, vocal pulled back and doubled low.
2. SHAPE: 2:00-2:30. Keep verse 1, the hook and the bridge. It may end unresolved on purpose.
3. LYRICS: keep the lines, but rewrite the chorus's loudest line as a quieter confession with the same syllable count, so the hook becomes something said to one person at 2am.
4. OUTPUT FORMAT:
   LO-FI TITLE: [title] (Lo-fi)
   SUNO STYLE: [the layered style prompt described below]
   VIBE NOTE: [the emotional shift from the original]
   [Full lyrics adapted for lo-fi]`,

  slowed_reverb: (song) => `You are making a slowed + reverb edit of "${song.title}" for short-form and late-night playlists.

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Slowed + Reverb:
1. PRODUCTION: tempo down 15-20% with pitch following it, a long hall reverb, low-end kept warm, no hard limiting.
2. LYRICS: keep every line. Add [Echo] tags where the last word of a line should repeat into the reverb (2-4 places, on the heaviest lines).
3. CLIP MOMENT: mark the single 15-second stretch people will use under a video with [Clip Start] and [Clip End]. It must contain the hook's "you" line.
4. OUTPUT FORMAT:
   SLOWED TITLE: [title] (Slowed + Reverb)
   SUNO STYLE: [the layered style prompt described below]
   KEY LINES: [the 2-3 lines that hit hardest slowed down]
   [Full lyrics with [Echo] and [Clip Start]/[Clip End] annotations]`,

  sped_up: (song) => `You are making a sped-up edit of "${song.title}" for TikTok, Reels and Shorts.

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Sped Up:
1. PRODUCTION: tempo up 20-30%, pitch up 3-4 semitones, drums brighter, vocal airy.
2. SHAPE: 1:45-2:15. Cold-open on the hook (no intro), then verse 1, hook, a half verse, final hook.
3. LYRICS: keep the lines. Cut only whole sections.
4. CLIP MOMENT: mark the 15-second loop with [Clip Start] and [Clip End]. Its last word should flow back into its first so the clip loops cleanly.
5. OUTPUT FORMAT:
   SPED UP TITLE: [title] (Sped Up)
   SUNO STYLE: [the layered style prompt described below]
   [Full lyrics with structure tags and clip markers]`,

  live_version: (song) => `You are a live director staging "${song.title}" for a concert recording.

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Live Version:
1. INTRO: 2-4 spoken or hummed lines to the crowd that set up the song's open loop without answering it.
2. CROWD MOMENTS: [Band drops] for one verse-1 callback line sung nearly alone, a call-and-response on the hook ([Call] artist / [Response] crowd), and a final chorus where the CROWD sings the one changed word.
3. PERFORMANCE MARKS: [Full band in], [Guitar solo] or [Keys break], [Crowd sings], [Key change] if the song earns it.
4. LYRICS: keep the original. You may add 1-2 ad-lib lines that feel improvised.
5. OUTPUT FORMAT:
   LIVE TITLE: [title] (Live)
   VENUE NOTE: [the right room: club, theatre, festival, arena, and why]
   SUNO STYLE: [the layered style prompt described below]
   [Full lyrics with live annotations]`,

  trap_remix: (song) => `You are a rap producer and writer flipping "${song.title}" into a rap record.

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Rap Flip:
1. PICK THE LANE from the original's mood and name it: trap (140-150 half-time), drill (140-145, sliding 808s), boom bap (88-94, chopped sample), or melodic rap (120-130, sung-rap hook).
2. HOOK: flip the original chorus into a rap hook: the title chopped and repeated (micro-repetition), the "you" line kept intact.
3. NEW 16-BAR VERSE from the OTHER SIDE: the person the original song is about answers back. This is the woman in the room getting her say. Apply all Hit Craft techniques: dense bars vs a sparse hook, a perfect rhyme saved for bar 16, a callback to a verse-1 image, a new scene.
4. STRUCTURE: 8-bar intro, hook, original verse 1 (rapped or half-sung), hook, [Rap Verse] (the new 16), hook with one word changed, outro.
5. OUTPUT FORMAT:
   FLIP TITLE: [title] ([Lane] Flip)
   LANE: [lane + BPM]
   SUNO STYLE: [the layered style prompt described below]
   [Full lyrics; the new verse clearly marked [Rap Verse]]`,

  gospel_version: (song) => `You are a contemporary gospel and worship arranger reworking "${song.title}".

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Gospel / Worship Version:
1. REFRAME WITH PRONOUN AMBIGUITY: keep the emotional core, and let "you" hold two readings: the person in the song AND God. Change as few words as possible to open that second reading.
2. SOUND: live band, Hammond organ, pads, choir, handclaps; a modern worship build (quiet verse → full choir chorus).
3. STRUCTURE: call-and-response between lead and choir on the hook; a [Testimony] section (spoken or sung) in place of the bridge; a [Vamp] that repeats one hook line, climbs a key, and means more each time (boxes).
4. OUTPUT FORMAT:
   GOSPEL TITLE: [title] (Gospel Version)
   SUNO STYLE: [the layered style prompt described below]
   THEME NOTE: [how the second reading of "you" was opened]
   [Full lyrics with [Lead] [Choir] [Call] [Response] [Testimony] [Vamp] annotations]`,

  cinematic: (song) => `You are a composer and sync licensing specialist creating a cinematic, sync-ready version of "${song.title}" for film, TV and trailers.

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

SYNC LICENSING RULES YOU MUST FOLLOW:
${SYNC_BIBLE.lyric_rules.map((r,i) => `${i+1}. ${r}`).join('\n')}

YOUR TASK — Cinematic / Sync Version:
1. LYRIC AUDIT: find lines that break sync rules (proper nouns, brands, dates, explicit words) and rewrite them with universal equivalents that keep the rhyme, syllable count and stress.
2. ARRANGEMENT: strings, piano, low pulses, sparse percussion. Build in three editable stages so an editor can cut to picture: [Stage 1 — Intimate], [Stage 2 — Build], [Stage 3 — Full]. Offer a [Trailer Hit] moment (a braam or impact) before the final chorus.
3. EMOTIONAL CUE: name ONE primary cue (tension, release, yearning, triumph, melancholy, wonder, intimacy) and serve only that.
4. PLACEMENTS: suggest 2-3 placement types (trailer, TV drama, ad, documentary, sports montage) and why.
5. OUTPUT FORMAT:
   CINEMATIC TITLE: [title] (Cinematic)
   SUNO STYLE: [the layered style prompt described below]
   SYNC AUDIT: [each change and why]
   PLACEMENT FIT: [2-3 placements with a reason each]
   PRIMARY EMOTION: [the cue]
   [Full sync-safe lyrics with stage tags]`,

  duet: (song) => `You are a songwriter turning "${song.title}" into a duet: an answer song where the "you" finally sings back.

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Duet / Answer Song:
1. VOICE 2 is the person the original is sung to. Give them their own point of view and a different truth. This is the woman in the room answering.
2. STRUCTURE: [Voice 1] sings original verse 1 unchanged. [Voice 2] writes and sings a NEW verse 2 answering it from their side, set in a new scene. The chorus becomes a split: alternating lines, then both on the title line. A new bridge where their lines overlap and argue. Final chorus with one word changed so the meaning lands differently for each of them (boxes).
3. Apply all Hit Craft techniques to every new line, including a callback from Voice 2 to a verse-1 image.
4. OUTPUT FORMAT:
   DUET TITLE: [title] (feat. the other side)
   VOICES: [Voice 1 descriptor] / [Voice 2 descriptor]
   SUNO STYLE: [the layered style prompt described below, naming both voices]
   [Full lyrics with [Voice 1] [Voice 2] [Both] tags on their own lines]`,

  sample_flip: (song) => `You are a producer-writer flipping a sample from the writer's OWN song "${song.title}" into a brand-new record. Suno v6 can sample, isolate and loop parts of songs in the writer's own library, so this is legal and theirs to use.

ORIGINAL LYRICS:
${song.lyrics}

ORIGINAL GENRE: ${song.genre || 'pop'}

YOUR TASK — Sample Flip:
1. FIND 3 SAMPLEABLE MOMENTS in the original, ranked best first. Candidates: a 2-6 syllable vocal phrase (the title, a hook fragment, a quotable line), an ad-lib, a spoken bridge line, or the instrumental riff or loop the style implies. For each: what it is, where it lives (section and line, e.g. "first line of Chorus 1"), and why it loops well (a hard consonant or long vowel ending, a rhythmic shape, emotional weight).
2. FOR EACH MOMENT write one ready-to-paste v6 sampling request, in plain words: which part to sample, how to treat it (chop, pitch up or down, reverse, stutter, filter, slow), how long the loop is, and the new beat to build around it with genre and BPM. Tell the writer to note the timestamp of that line in their track and add it (e.g. "at 0:45").
3. WRITE THE NEW SONG around moment #1. The sample is the hook's engine (micro-repetition and displacement come free). The new lyrics ANSWER or REFRAME the sampled line: a new speaker, a new scene or a later time, so the sample means something different now (boxes). Choose a genre lane that contrasts the original (e.g. a drill line flipped into jersey club or soul, a ballad line flipped into drill). Mark the sample in the lyrics as [Sample: "the phrase"] on its own line wherever it plays.
4. OUTPUT FORMAT:
   FLIP TITLE: [new title]
   SAMPLE PICKS:
   1. [moment] — [where] — [why]
      V6 SAMPLE REQUEST: [ready-to-paste request]
   2. ...
   3. ...
   NEW LANE: [genre + BPM + why it contrasts]
   SUNO STYLE: [the layered style prompt described below, naming the sample treatment first]
   [Full new lyrics built around sample #1]`,

  short_cut: (song) => `You are cutting "${song.title}" into a short-form version for TikTok, Reels and Shorts.

ORIGINAL LYRICS:
${song.lyrics}

YOUR TASK — Short-Form Cut (30-45 seconds):
1. OPEN on the hook or the song's single most quotable line. No intro.
2. BODY: the best 4-8 lines of verse 1 (the lines that set the scene fastest), then the full hook.
3. LOOP: the last line must flow back into the first line so the cut loops without a seam. Mark [Loop Point].
4. Keep every kept line word-for-word. Choose; don't rewrite.
5. OUTPUT FORMAT:
   SHORT TITLE: [title] (Short Cut)
   LENGTH: [estimated seconds]
   CAPTION LINE: [the one lyric line to put on screen as text]
   SUNO STYLE: [the layered style prompt described below]
   [The cut lyrics with structure tags and [Loop Point]]`
};

// Variants that write new lyric lines get the full end-of-prompt Hit Craft
// checklist; the keep-the-lines variants only get the craft rule for any line
// they add or change.
const VARIANT_REWRITES = new Set(['trap_remix', 'gospel_version', 'duet', 'cinematic', 'sample_flip']);

// Hoisted out of buildSongPrompt so Variants share the Suno v6 style spec.
function buildSunoStyleSpec(platform) {
  const cap = platform === 'udio' ? 300 : 800;
  // Udio's box is far smaller, so it gets a ceiling, not a floor-and-ceiling.
  const target = platform === 'udio' ? 'under 300' : '500-800';
  if (platform === 'udio') {
    // Udio prefers genre/emotion descriptors over instrument detail and has a
    // much tighter box — keep the original lean field set for it.
    return { cap, target, fields: `Genre: [core genre + sub-genre, no artist names]
Instruments: [4-5 key instruments, comma-separated]
BPM: [range, e.g. 95-100]
Vocal: [vocal descriptor — no artist names]
Texture: [production texture in 5-8 words — no artist names]
Counter-melody: [counter-melody device]`, assembly: `Full prompt: [assemble the fields above into ONE ready-to-paste string, comma-separated, leading with genre and mood descriptors — Udio weights those over instrument detail. Keep it under 300 characters. ABSOLUTELY NO artist names, band names, or "[Name] style" references.]` };
  }
  return { cap, target, fields: `Genre: [core genre + sub-genre + era feel, no artist names — e.g. "modern soulful boom bap"]
BPM: [a SINGLE number when the groove is specific, e.g. "88 BPM"; a tight range only when it genuinely floats]
Sonic Signature: [the ONE defining sound this track is built on, described in full — the sample and how it is treated, the riff, the synth, the loop. e.g. "warm chopped soul vocal sample loop, pitched vintage vocal chops". This is the most important line here — it is what makes the track sound like ITSELF rather than like its genre.]
Rhythm Section: [drums AND bass, each CHARACTERISED — never bare nouns. e.g. "punchy crisp drums with hard kick and snappy snare, deep round bass" NOT "drums, bass"]
Instruments: [2-3 further instruments, each with its character — e.g. "dusty upright piano", "muted horn stabs". Same rule: adjective + instrument, never a bare list.]
Texture: [production texture in 3-6 words, ideally with a tension in it — e.g. "polished but gritty", "warm but claustrophobic"]
Vocal: [who + delivery + flow character in one phrase — e.g. "male rapper with a mature reflective storytelling flow" — no artist names]
Hook Arrangement: [what makes the CHORUS sonically different from the verses — the single most under-used lever in AI music. e.g. "hook is a crew chant with stomps and claps over the soul loop". If the hook is only "the chorus", say what changes: who sings it, what enters, what drops out.]
Section Moves: [1-2 specific structural events, each tied to WHERE it happens — e.g. "stripped bridge with lone voice over the sample, dramatic beat switch before the final hook into a new chopped sample". Pull these from the ARRANGEMENT BLUEPRINT below so the two agree.]
Ear Candy: [2-3 signature sounds or motifs that recur and make the track memorable — e.g. "foghorn and ship bell hits, harbor ambience intro". Draw them from the song's own world, not a generic FX shelf.]
Counter-melody: [counter-melody device]
Emotional Close: [3-4 adjectives naming the FEELING to land on — e.g. "warm, wise, heartfelt, triumphant". These go last in the full prompt; Suno reads them as the emotional target.]`, assembly: `Full prompt: [assemble the fields above into ONE ready-to-paste string, comma-separated, in EXACTLY this order: genre → BPM → sonic signature → rhythm section → instruments → texture → vocal → hook arrangement → section moves → ear candy → emotional close. Suno weights the FRONT of the string hardest, so the defining sound goes early and the mood adjectives go last. Aim for ${target} characters — that length is the POINT, it is what carries the arrangement. Do not compress it back into a bare noun list. HARD CEILING: ${cap} characters. Count before you finish. Anything past the ceiling gets cut off the END, which is where the vocal and emotional close live. If you are over, shorten each field to its core phrase (drop repeated adjectives, don't describe the 808 twice, merge rhythm section into one phrase) until it fits. Never drop the vocal field or the emotional close. ABSOLUTELY NO artist names, band names, or "[Name] style" references.

GOLD STANDARD — this is the level to hit (note that every instrument is characterised, the hook has its own arrangement, and two section-level events are named):
"Modern soulful boom bap, 88 BPM, warm chopped soul vocal sample loop, pitched vintage vocal chops, punchy crisp drums with hard kick and snappy snare, deep round bass, polished but gritty, male rapper with a mature reflective storytelling flow, hook is a sea shanty crew chant with stomps and claps over the soul loop, foghorn and ship bell hits, harbor ambience intro, stripped bridge with lone voice over the sample, dramatic beat switch before final hook into a new chopped sample, warm, wise, heartfelt, triumphant"
Match that DEPTH with THIS song's own world — never reuse its nautical imagery unless this song is actually about the sea.]` };
}

function _variantCommon(variant) {
  let fields = '';
  try { fields = buildSunoStyleSpec('suno').fields; } catch (_) {}
  return `

STYLE PROMPT (Suno v6): the SUNO STYLE field is NOT a short genre list. Write it as these layered fields in this order, then assemble one 500-800 character string with no artist names:
${fields}

${V6_VARIANT_DIRECTIVES[variant] ? `SUNO V6 SHORTCUT: make the VERY FIRST line of your output exactly:
SUNO V6 SHORTCUT (apply to your existing track with v6 edit instead of generating a new one): ${V6_VARIANT_DIRECTIVES[variant]}
` : ''}
FORMAT: plain text only. No markdown: no **bold**, no # headers, no --- rules. Section and delivery tags are plain [Tag] lines, because this text is pasted straight into Suno.

CRAFT: lines you keep stay exactly as written. Every line you ADD or REWRITE follows both Hit Craft cores and this genre's lens below. If you rewrite a chorus, keep the title in its first or last line and change one word in the final chorus.`;
}

// Main variant prompt assembler
function buildVariantPrompt(variant, song) {
  const builder = VARIANT_PROMPTS[variant];
  if (!builder) throw new Error(`Unknown variant: ${variant}`);
  const safeSong = {
    title: sanitizeInput(song.title || 'Untitled', 200),
    lyrics: sanitizeInput(song.lyrics || '', 8000),
    genre: sanitizeInput(song.genre || '', 50),
    genre2: sanitizeInput(song.genre2 || '', 50),
    topic: sanitizeInput(song.topic || '', 300)
  };
  // Variants generate new lyrics (acoustic rewrite, radio cut, cinematic
  // sync rewrite, etc.) so they need the same craft toolkit as Writer/Lucky/
  // Rap Lab — money lines, hook kernels, opening/closing gravity,
  // storytelling craft, comedy craft if the original was comedic.
  const craftNote = buildLyricCraftNote(safeSong.genre, '', safeSong.topic, sanitizeInput(song.substyle || '', 60), safeSong.genre2);
  // Variants inherit speed-gears for rap genres (baseline applies) but can't
  // tell if the original used gear-shifting — safe default: no explicit flag.
  const speedGearsNote = buildSpeedGearsNote(safeSong.genre, '', safeSong.topic, false);
  const lyricTierNote = buildLyricTierNote(safeSong.genre, song.lyricTier);
  const velocityNote = buildEmotionalVelocityNote(safeSong.genre, song.emotionalVelocity);
  const academicNote = buildAcademicFrameworkNote(safeSong.genre, song.era);
  const edgeNote = buildEdgeNote(song.edgeMode, song.lyricTier, safeSong.genre);
  const regionNote = buildRegionNote(safeSong.genre, song.region);
  return builder(safeSong) + _variantCommon(variant) + craftNote + speedGearsNote + lyricTierNote + velocityNote + academicNote + edgeNote + regionNote + buildCraftFirewallNote() + buildMetaphorBalanceNote() + buildMetaphorPaletteNote(safeSong.genre) + (VARIANT_REWRITES.has(variant) ? buildHitCraftFinalCheck(safeSong.genre) : '');
}

module.exports = { SYNC_BIBLE, VARIANT_PROMPTS, VARIANT_REWRITES, buildSunoStyleSpec, buildVariantPrompt };
