// SONIQ Brain — Momentum lenses and the per-genre craft notes assembler. (A part of _brain.js, which exports everything.)
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { VARIANT_REWRITES } = require('./_brain-variants');
const { HOMOPHONE_STACK, HOMOPHONE_STACK_LITE, HOMOPHONE_STACK_LITE_PLATINUM, HOMOPHONE_STACK_PLATINUM, _HOMOPHONE_FULL_GENRES, _HOMOPHONE_LITE_GENRES, _RAP_WORDS_RE, _homophoneGenreKey, _homophoneNote, _homophonePlatinumNote } = require('./_brain-homophones');
function buildWordplayNote(genres) {
  const list = (Array.isArray(genres) ? genres : [genres]).filter(Boolean).map(x => (x && typeof x === 'object') ? x.primary : x);
  if (list.some(x => _HOMOPHONE_FULL_GENRES.has(_homophoneGenreKey(x)) || _RAP_WORDS_RE.test(String(x)))) return HOMOPHONE_STACK;
  if (list.some(x => _HOMOPHONE_LITE_GENRES.has(_homophoneGenreKey(x)))) return HOMOPHONE_STACK_LITE;
  // Free text: map it to a genre first so EDM / techno lenses stay wordplay-free.
  const keys = list.map(x => _genreKeyFromText(x)).filter(Boolean);
  if (keys.length) return keys.some(k => _HOMOPHONE_LITE_GENRES.has(k)) ? HOMOPHONE_STACK_LITE : '';
  return list.length ? HOMOPHONE_STACK_LITE : '';
}
// Variants that rewrite lyrics get the note; audio-only variants don't.
function buildVariantWordplayNote(variantKey, genre) {
  if (!VARIANT_REWRITES.has(variantKey)) return '';
  return buildCraftNotes(variantKey === 'trap_remix' ? ['hiphop', genre] : [genre]);
}

// ═══════════════════════════════════════════════════════════════════════════
// MOMENTUM MAP — build, breakdown, air, relaunch. Every genre, every song.
// Lives in the system prompt (never trimmed). Per-genre lens says HOW this
// genre builds / breaks / breathes; Platinum adds a stricter upgrade.
// ═══════════════════════════════════════════════════════════════════════════
const MOMENTUM_CORE = `

MOMENTUM MAP (every song, every genre): energy is a line you draw, not a constant level.
1. ENERGY LEVELS: give every section an energy number from 1 to 10 in your head. No two neighbouring sections sit at the same level. The final chorus is the peak. After the first chorus there is at least one valley at 4 or below.
2. THE BUILD: rise into every chorus with at least two of these: shorter lines, faster or denser syllables, a phrase that repeats and climbs, a rising melody, an added layer tag such as [Build], [Riser] or [Drums Enter].
3. THE BREAKDOWN: once per song (after chorus 2, or as the bridge) pull the floor out: strip to one or two elements with a tag such as [Breakdown], [Half-Time], [Stripped] or [Drums + Vocal Only]. The words get fewer, the space gets bigger, and the most honest line of the song lives here.
4. THE AIR: at least two pockets of space. Options: a breath bar or one-word line right before the final chorus, the beat dropping out under the hook's key word ([Beat Drops Out]), a line left unfinished that the music finishes. Space right before a peak is what makes the peak hit.
5. THE RELAUNCH: after the breakdown, come back BIGGER than before, never the same chorus at the same size: a key lift, gang vocals, double-time, ad-lib counter-lines, or a new last line.
6. WORDS MATCH ENERGY: high-energy sections use short punchy lines and more repetition; low-energy sections use longer, quieter, more detailed lines. Write the words to the energy, not against it.
Show the shape with inline TYPE 3 tags so the platform hears it, and keep the STRUCTURE MAP and DOPAMINE MAP consistent with it. If a Slow Burn velocity or an intimate ballad is requested, keep the valleys subtle (dynamics and density, not new sections) but still shape the line.`;

const MOMENTUM_GENRE_LENS = {
  hiphop:    'Build with a flow switch into double-time and rising ad-lib density. Break with a beat switch, half-time, or the beat cutting out for an a cappella bar. Air: drop the beat one beat before the money word so the punchline lands in silence.',
  pop:       'Build through the pre-chorus lift, then a half-bar pull-back right before the chorus. Use a post-chorus to keep the high. Break the bridge down to piano or a single synth and voice. Final chorus: key lift or gang vocals.',
  rnb:       'Slow-burn build through harmony stacks and runs. Break down to bass, keys and voice. Air lives in held notes, whispered lines and the gap after a run. Final chorus carries ad-lib runs over the hook.',
  neosoul:   'Momentum comes from groove and harmony, not volume. Build by adding Rhodes, horns or backing vocals. Break down to bass and drums with spoken or hummed lines. Air: laid-back phrasing behind the beat.',
  edm:       'Build with a riser and snare roll, then a full bar of silence or a filtered vocal before the drop. Breakdown is pads and vocal only. Second drop must change: a new lead, a beat switch or a heavier bass.',
  country:   'Build by stacking the band: acoustic verse 1, steel and drums by chorus 1, full band by chorus 2. Break the bridge to acoustic and voice. Air: the band drops out for the line before the title punch.',
  rock:      'Quiet-loud dynamics. Build with tom fills and guitar layers. Break with a stop-time hit section or a clean-guitar bridge. Air: the full stop before the last chorus explodes.',
  altrock:   'Quiet-loud dynamics with tension held longer in the quiet part. Build with feedback, layered guitars and drums entering late. Break to one clean guitar and voice. Air: a held note or feedback hang before the loud return.',
  punk:      'Momentum is speed and shout. Build with a drum lead-in and gang shout. Break with a half-time stomp or a single-chord stop. Air: a one-beat dead stop before the last chorus.',
  metal:     'A metal breakdown goes HEAVIER, not quieter: half-time chug with palm-muted riffs. Build with double-kick and tremolo riffs. Air: a clean or ambient interlude, or a full stop before the final riff.',
  gospel:    'Build through the vamp: repeat a line and lift the key each round. Break down to organ, claps and choir hum. Air: the hush before the shout. End on a tag or a vamp that keeps rising.',
  jazz:      'Momentum comes from dynamics and interplay. Build by trading phrases and pushing the rhythm section. Break down to bass or piano alone. Air: rests and phrasing behind the beat.',
  blues:     'Build through call and response and turnaround intensity. Break with stop-time: band hits on beat 1 and the voice sings alone in the gaps. Air lives in those stop-time holes.',
  folk:      'Build by adding one instrument per verse. Break down to a single voice or voice and one guitar. Air: long pauses and room sound between lines.',
  ss:        'Build by adding one instrument per verse. Break down to voice and one instrument, with the most honest line. Air: a long pause before the last chorus.',
  reggae:    'Build with the riddim locking in and horns entering. Break with a dub section: drum and bass only, echo on the last word. Air: the space between the skanks on 2 and 4.',
  dancehall: 'Build with riddim layers and chant hype. Break to the bare riddim and voice. Air: a stop on the hype line, then the riddim slams back in.',
  reggaeton: 'Build with percussion layering over the dembow. Break by dropping the dembow and keeping only the vocal and pads. Air: a short stop before the perreo section relaunches.',
  latin:     'Build through percussion layers (congas, timbales, brass). Break to a montuno or percussion-only section. Air: horn stabs with rests between.',
  afrobeats: 'Build with layered percussion and call-and-response. Break by stripping to the drum groove and voice. Air: let the groove breathe with the vocal resting for a bar.',
  amapiano:  'Long patient build; the log drum entrance IS the drop. Break down to shakers, keys and pads. Air: hold back the log drum for a full phrase before bringing it back.',
  kpop:      'Contrast is the momentum: rap verse, pre-chorus build, chorus drop, then a dance break. Bridge breaks down to a vocal showcase. Final chorus adds the high-note ad-lib.',
  cpop:      'Build through the pre-chorus lift into a big melodic chorus. Break the bridge down to piano and voice. Final chorus: key lift or added harmonies.',
  bossa:     'Momentum comes from harmonic movement, not volume. Build with fuller voicings; break to guitar and voice. Air is natural: soft phrasing and rests.',
  bollywood: 'Build with orchestral swells and percussion (dhol, tabla). Break with an instrumental interlude or a solo vocal alaap. Final chorus: full ensemble.',
  tvmusical: 'Build to the button note at the end. Break to underscore with half-spoken lines. Air: the dramatic pause before the final belt.',
  children:  'Build with call-and-response and repetition kids can shout. Break to clapping or a quiet "whisper verse". Air: a pause before the big singalong line.',
  comedy:    'Comic momentum is timing: build the setup, then leave a beat of air before the punchline. Break with a spoken aside. Relaunch bigger after the biggest joke.',
  parody:    'Mirror the original song\'s build and drop so the joke rides its momentum. Air: a beat of silence before the punchline lands.',
};

const MOMENTUM_PLATINUM = `

PLATINUM MOMENTUM UPGRADE (Platinum mode is ON; this raises the Momentum Map):
1. TWO VALLEYS of DIFFERENT kinds (for example a strip-down AND a beat switch or stop-time), never the same trick twice.
2. MICRO-MOMENTUM: every verse builds inside itself: sparse first half, denser and faster second half.
3. ONE FAKE-OUT: set up a chorus and withhold it once (an extra bar, a false stop, or a repeated pre-chorus line) before it lands.
4. AIR ON THE MONEY LINE: the single most important lyric of the song lands into silence or over one element.
5. FINAL-CHORUS STACK: at least three changes at once (key lift, gang vocal, ad-lib counter-line, double-time, or a new last line).
6. DELIBERATE OUTRO: release the energy on purpose (fade to one element, a callback line, or a hard stop on a word), never just repeat and end.
7. SILENT CHECK before output: write each section's energy number to yourself; if the line stays flat for three sections in a row, rewrite.`;

function _momentumNote(g, platinum) {
  const k = _homophoneGenreKey(g);
  const lens = MOMENTUM_GENRE_LENS[k];
  const lensLine = lens ? `\nMOMENTUM IN ${(GENRE_LABELS[k] || k).toUpperCase()}: ${lens}` : '';
  return MOMENTUM_CORE + lensLine + (platinum ? MOMENTUM_PLATINUM : '');
}

// Free-text lens (Alternate Take: "Atlanta Trap (Regional swap)") -> genre key.
const _MOMENTUM_TEXT_KEYS = [
  [/\b(hip[- ]?hop|rap|trap|drill|grime|boom[- ]?bap|phonk)\b/i, 'hiphop'],
  [/\bamapiano\b/i, 'amapiano'], [/\breggaeton\b/i, 'reggaeton'], [/\bdancehall\b/i, 'dancehall'],
  [/\breggae\b/i, 'reggae'], [/\bafro/i, 'afrobeats'], [/\bk-?pop\b/i, 'kpop'], [/\bc-?pop|mandopop\b/i, 'cpop'],
  [/\bbossa\b/i, 'bossa'], [/\bbollywood\b/i, 'bollywood'], [/\bgospel\b/i, 'gospel'], [/\bneo-?soul\b/i, 'neosoul'],
  [/\br&b|rnb|soul\b/i, 'rnb'], [/\bcountry|nashville|bluegrass|americana\b/i, 'country'], [/\bmetal\b/i, 'metal'],
  [/\bpunk\b/i, 'punk'], [/\balt-?rock|indie|grunge|emo\b/i, 'altrock'], [/\brock\b/i, 'rock'], [/\bblues\b/i, 'blues'],
  [/\bjazz\b/i, 'jazz'], [/\bfolk\b/i, 'folk'], [/\bsinger-?songwriter\b/i, 'ss'], [/\bedm|house|techno|dubstep|electronic|trance|drum and bass|dnb\b/i, 'edm'],
  [/\blatin|salsa|cumbia|bachata\b/i, 'latin'], [/\bmusical|broadway\b/i, 'tvmusical'], [/\bpop\b/i, 'pop'],
];
function _genreKeyFromText(t) {
  const k = _homophoneGenreKey(t);
  if (MOMENTUM_GENRE_LENS[k]) return k;
  for (const [re, key] of _MOMENTUM_TEXT_KEYS) if (re.test(String(t || ''))) return key;
  return '';
}

// Craft notes for features that build their own system prompt (Prism, Blend,
// Variants, Alternate Take): first genre = primary, second = blend partner.
function buildCraftNotes(genres, platinum) {
  const list = (Array.isArray(genres) ? genres : [genres]).filter(Boolean).map(x => (x && typeof x === 'object') ? x.primary : x);
  return _craftNotesFor({ primary: list[0] || '', secondary: list[1] || '', platinum: !!platinum });
}

// ── Fusion-aware craft notes ────────────────────────────────────────────────
// Blends (genre2 + ratio), Section Grafts (a rap chorus on an R&B song) and
// two-genre rolls (Lucky g2, Prism secondary) get BOTH genres' momentum lenses,
// wordplay scoped to the rapped sections, and switch-point rules.
const FUSION_MOMENTUM_RULES = `
- The dominant genre sets the overall energy arc; the other genre colours sections, it never resets the arc.
- Every genre switch is a momentum event: put switches where the energy changes, never in the middle of a plateau. Sung verse into a rap hook = a density punch (more syllables, harder drums). Rap verse into a sung hook = a melodic lift (longer vowels, open space).
- Build into each switch with the RECEIVING genre's build style, so the listener feels the new world arriving.
- One main breakdown, owned by whichever genre breaks down best in this blend; name it in the tag (for example [Breakdown | Rock Half-Time] or [Breakdown | R&B Bass + Keys]).
- Glue: carry one element across every switch (the same drum pattern, a repeated phrase, or the title word) so the blend sounds like ONE song, not two songs taking turns.`;

const FUSION_PLATINUM_RULES = `

PLATINUM FUSION UPGRADE: land one genre switch exactly on the fake-out or an air pocket; write at least one MEETING LINE where both genres overlap (a rapped line answered by a sung echo, or a sung line riding a rap cadence); the final chorus brings both genres in at once.`;

function _craftNotesFor(ctx) {
  const platinum = !!ctx.platinum;
  const kP = _genreKeyFromText(ctx.primary) || _homophoneGenreKey(ctx.primary);
  const kS = ctx.secondary ? (_genreKeyFromText(ctx.secondary) || _homophoneGenreKey(ctx.secondary)) : '';
  const kG = ctx.graftGenre ? (_genreKeyFromText(ctx.graftGenre) || _homophoneGenreKey(ctx.graftGenre)) : '';
  const sec = ['verse', 'chorus', 'bridge'].includes(ctx.graftSection) ? ctx.graftSection : 'chorus';
  const others = [kS, kG].filter(k => k && k !== kP);
  if (!others.length) {
    return _homophoneNote(kP) + (platinum ? _homophonePlatinumNote(kP) : '') + _momentumNote(kP, platinum);
  }
  const all = [kP, ...others];
  const label = k => GENRE_LABELS[k] || k;

  // Wordplay: full stack if rap is anywhere in the blend, scoped to rapped sections.
  let wordplay = '';
  if (all.includes('hiphop')) {
    const scope = (kG === 'hiphop' && kP !== 'hiphop')
      ? `\nWORDPLAY SCOPE (section graft): the rapped ${sec} carries the Homophone Stack as a hook-sized stack (2-4 bars, the triple lands on the title line). The sung sections use at most a homophone moment so the melody stays clean.`
      : `\nWORDPLAY SCOPE (genre blend): the rapped sections carry the Homophone Stack; the sung sections use at most a homophone moment so the melody stays clean.`;
    wordplay = HOMOPHONE_STACK + scope + (platinum ? HOMOPHONE_STACK_PLATINUM + '\nIn this blend the Platinum stack count applies to the RAPPED sections only.' : '');
  } else if (all.some(k => _HOMOPHONE_LITE_GENRES.has(k))) {
    wordplay = HOMOPHONE_STACK_LITE + (platinum ? HOMOPHONE_STACK_LITE_PLATINUM : '');
  }

  // Momentum: core + every genre's lens + fusion switch rules.
  const lenses = [...new Set(all)].filter(k => MOMENTUM_GENRE_LENS[k])
    .map(k => `\nMOMENTUM IN ${label(k).toUpperCase()}: ${MOMENTUM_GENRE_LENS[k]}`).join('');
  const ratio = Number(ctx.ratio) > 0 && Number(ctx.ratio) < 100 ? ` (about ${Math.round(Number(ctx.ratio))}% ${label(kP)})` : '';
  const mix = [label(kP), ...(kS && kS !== kP ? [label(kS)] : [])].join(' + ');
  const graftLine = kG && kG !== kP
    ? `\n- SECTION GRAFT: the ${sec} is ${label(kG)}. This overrides any fusion tip about who sings or raps that section; treat the switch into and out of the ${sec} as the song's main momentum events.`
    : '';
  const fusion = `\n\nFUSION MOMENTUM (this song blends ${mix}${ratio}${kG && kG !== kP ? `, with a ${label(kG)} ${sec}` : ''}):` + FUSION_MOMENTUM_RULES + graftLine;
  return wordplay + MOMENTUM_CORE + lenses + fusion + (platinum ? MOMENTUM_PLATINUM + FUSION_PLATINUM_RULES : '');
}

const FREESTYLE_CRAFT_OVERRIDE = `

FREESTYLE OVERRIDE: this is a freestyle with NO hook, chorus, pre-chorus or bridge. Wherever a rule above mentions the hook or chorus (a homophone moment in the hook, building into a chorus, the final chorus as the peak, the fake-out before a chorus), apply it to the CLOSING 4 BARS of each verse instead. The last verse's closing bars are the song's peak, and the first and last bars of the whole freestyle still bookend each other.`;

module.exports = { buildWordplayNote, buildVariantWordplayNote, MOMENTUM_GENRE_LENS, buildCraftNotes, _craftNotesFor, FREESTYLE_CRAFT_OVERRIDE };
