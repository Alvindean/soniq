// SONIQ Brain — Style and retro craft layers, phrasing transplant and the craft assembler. (A part of _brain.js, which exports everything.)

// ═══════════════════════════════════════════════════════════════════════════
// RETRO-CRAFT LAYER — late-90s rap (3) + late-90s R&B (3) + 2000s nu-metal (3).
// Sonic devices carry PRODUCTION LOCKs. Neo-soul groove is gated to ADJACENT
// genres (not the neosoul genre, which already owns that DNA); mafioso is a
// LYRIC/narrative device (complements the existing mafioso PRODUCTION template).
// ═══════════════════════════════════════════════════════════════════════════

const INTERP_HOOK_GENRES   = new Set(['hiphop','pop','rnb']);
const MAFIOSO_GENRES       = new Set(['hiphop']);
const GROWL_PRAYER_GENRES  = new Set(['hiphop','gospel']);
const HIPHOP_SOUL_GENRES   = new Set(['rnb','neosoul','hiphop','pop']);
const TIMBALAND_GENRES     = new Set(['rnb','pop','hiphop']);
const NEOSOUL_GROOVE_GENRES= new Set(['rnb','jazz','gospel']);
const NUMB_RAGE_GENRES     = new Set(['metal','rock','altrock','punk','pop']);
const RAGE_SCAT_GENRES     = new Set(['metal','rock','altrock','punk']);
const MOSH_CALL_GENRES     = new Set(['metal','rock','punk','altrock','hiphop']);

function _retroCraftBase(c) {
  const { genreKey } = c;
  const g = String(genreKey || '').toLowerCase();
  const out = [];
  // ── LATE-90s RAP (3) ──
  if (INTERP_HOOK_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'retro-interp-hook', priority: 40, group: null, spine: null,
      text: `\n\nINTERPOLATION HOOK — the chorus rides a familiar melody (late-90s Bad Boy / Puff Daddy → pop & R&B sampling tradition):\nAnchor the hook to a melody that feels instantly familiar and nostalgic — a singsong the listener half-knows — so the chorus lands on first listen while the verses stay new. Since a real song can't be named or cleared, DESCRIBE the melodic feel ("a soaring 80s-soul chorus melody", "a nursery-rhyme-simple singsong lift") and put that description in the SONG PROMPT. RULE: the familiar-feeling melody must recontextualize the new lyric, not just bait nostalgia.` });
  }
  if (MAFIOSO_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'retro-mafioso', priority: 40, group: null, spine: null,
      text: `\n\nMAFIOSO LUXURY NARRATIVE (Raekwon "Cuban Linx" / Jay-Z "Reasonable Doubt" / Nas):\nNarrate from inside a world of aspirational crime-luxury — tailored suits, imported cars, ocean views, brand-name opulence — with a cold undertone of danger and consequence beneath the glamour. Godfather / Scarface framing: power, loyalty, paranoia, the price of the life. Specific brands and textures sell it; the menace is implied, never cartoonish. RULE: the luxury and the dread must coexist inside the same image.` });
  }
  if (GROWL_PRAYER_GENRES.has(g) && Math.random() < 0.18) {
    out.push({ id: 'retro-growl-prayer', priority: 40, group: null, spine: null,
      text: `\n\nGRUFF GROWL + PRAYER DUALITY (DMX):\nPair raw, guttural aggression — a growled, barked, from-the-chest delivery — with genuine spiritual struggle: the same voice that threatens also confesses, doubts, and prays. The song swings between street menace and a raw, direct talk with God. Mark the growl [Gruff] / [Growl] and the prayer [Spoken] / [Whispered]. RULE: the prayer must be as real as the rage — the duality IS the soul of it.` });
  }
  // ── LATE-90s R&B (3) ──
  if (HIPHOP_SOUL_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'retro-hiphop-soul', priority: 80, group: null, spine: 'boom-bap',
      text: `\n\nHIP-HOP SOUL (Mary J. Blige / Faith Evans → the rap-soul fusion):\nSing real soul vulnerability OVER hard hip-hop drums and a looped sample — the toughness of the street meets the tenderness of the church. The voice carries pain and survival at once; the beat knocks like a rap record. Lyric is plainspoken and lived-in, not polished-pretty.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "soulful vocal over hard boom-bap hip-hop drums, looped soul sample, 90s hip-hop soul".` });
  }
  if (TIMBALAND_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'retro-timbaland', priority: 80, group: null, spine: 'stutter-electronic',
      text: `\n\nTIMBALAND STUTTER-BOUNCE (Timbaland / Missy / Aaliyah → futuristic R&B-pop):\nBuild on a syncopated, hiccupping rhythm with lots of SPACE — the beat stutters and skips, leaving gaps the vocal dances around. Use vocal percussion and mouth-sounds (beatbox clicks, "hee", breaths, tics) as instruments woven into the groove. Off-kilter, minimal, futuristic.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "syncopated stutter-bounce beat, vocal percussion, spacious minimal futuristic R&B, hiccup rhythm".` });
  }
  return { g, out };
}

function _retroCraftExtras(c) {
  const { g, out } = c;
  if (NEOSOUL_GROOVE_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'retro-neosoul-groove', priority: 80, group: 'pocket', spine: 'acoustic-organic',
      text: `\n\nNEO-SOUL ORGANIC GROOVE (D'Angelo "Voodoo" / Erykah Badu / Lauryn Hill):\nSit the whole track in a live, warm, slightly-drunk BEHIND-THE-BEAT pocket — Rhodes piano, jazzy 7th and 9th chords, real drums with human swing and imperfection, fat unhurried bass. The vocal is conversational and lived-in, floating just behind the groove. The looseness IS the feel — nothing quantized or shiny.\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "neo-soul, live behind-the-beat drunk swing, Rhodes, jazzy 7th and 9th chords, warm organic, unquantized".` });
  }
  // ── 2000s NU-METAL (3) ──
  if (NUMB_RAGE_GENRES.has(g) && Math.random() < 0.22) {
    out.push({ id: 'retro-numb-rage', priority: 40, group: null, spine: null,
      text: `\n\nNUMB-TO-RAGE DYNAMIC (nu-metal / Linkin Park → emo, post-grunge, dark-pop like Billie Eilish):\nBuild the song on a dissociation-to-detonation arc — the verse is quiet, numb, dissociated, almost flat/whispered; the chorus EXPLODES into cathartic release (belted, screamed, or a wall of sound). The contrast IS the emotion: the number the verse, the harder the chorus hits. Mark the shift with dynamic tags. RULE: the verse must feel genuinely SUPPRESSED so the chorus reads as a dam breaking.` });
  }
  if (RAGE_SCAT_GENRES.has(g) && Math.random() < 0.18) {
    out.push({ id: 'retro-rage-scat', priority: 40, group: null, spine: null,
      text: `\n\nRAGE-SCAT / VOCAL-AS-WEAPON (Korn's Jonathan Davis → metalcore, industrial):\nIn the most intense section, abandon clean words for raw vocalized anguish — guttural scatting, wordless syllables, a within-a-single-line slide from whisper to scream. The voice becomes a SYMBOL of the feeling rather than a carrier of literal meaning. Mark it [Scat] / [Whisper-to-Scream] / [Guttural]. RULE: use it as the PEAK release, not throughout — one section where language fails and only sound remains.` });
  }
  if (MOSH_CALL_GENRES.has(g) && Math.random() < 0.20) {
    out.push({ id: 'retro-mosh-call', priority: 40, group: null, spine: null,
      text: `\n\nBREAKDOWN MOSH-CALL (nu-metal / metalcore / hardcore → rap-metal):\nEngineer one half-time BREAKDOWN section — the tempo drops to a heavy, chugging, palm-muted stomp — with a shouted call-to-action over it ("get up!", "let's go!", "one more time!", a group shout) built to detonate a live pit. Simple, rhythmic, physical; lyrics minimal and percussive. Mark it [Breakdown] / [Half-Time Chug] / [Group Shout].\nPRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "half-time breakdown, palm-muted chug, group shout, mosh-pit energy".` });
  }
  return {};
}

function buildRetroCraftNotes(genreKey) {
  const c = { genreKey };
  Object.assign(c, _retroCraftBase(c));
  _retroCraftExtras(c);
  const { out } = c;
  return out;
}

// ═══════════════════════════════════════════════════════════════════════════
// PHRASING-TRANSPLANT ENGINE — the generalized "folk-hop" recipe. Marries a
// rhythm-DONOR genre's phrasing (hip-hop) to a melodic-HOST genre's songwriting
// + production, via density contrast (wordy rhythmic verse → open melodic hook)
// and a production marriage (host's acoustic instruments played AS the beat).
// Auto-fires (deterministically) whenever a donor×host pair is blended — in the
// main path (genre + blend.genre2) and the Lucky/fusion path (g1 + g2). One
// engine covers every named preset (Folk-Hop, Soul-Hop, Jazz-Hop, Porch-Rap…).
// ═══════════════════════════════════════════════════════════════════════════

const RHYTHM_DONORS = new Set(['hiphop']);
const MELODIC_HOSTS = new Set(['ss','folk','pop','rnb','neosoul','country','jazz','gospel','blues']);
// REVERSE direction: a melodic PRIMARY genre sung OVER trap/hip-hop production
// (Post Malone / Lil Nas X / Juice WRLD / Shaboozey). Subset of the hosts that
// naturally carry a big sung topline over an 808 beat.
const MELODIC_DONORS = new Set(['folk','country','pop','ss','rnb','neosoul']);
const TRANSPLANT_HOST_FEEL = {
  folk:'confessional folk-pop', ss:'intimate singer-songwriter', pop:'anthemic folk-pop',
  rnb:'soulful R&B', neosoul:'warm neo-soul', country:'plainspoken country narrative',
  jazz:'smoky jazz', gospel:'uplifting gospel', blues:'raw blues',
};
const TRANSPLANT_HOST_INSTR = {
  folk:'fingerpicked and percussively-strummed acoustic guitar, foot-stomps and claps, optional banjo or upright bass',
  ss:'percussive acoustic guitar, hand percussion, intimate close-mic warmth',
  pop:'acoustic guitar plus light organic percussion, hand-claps, gang-vocal lift on the chorus',
  rnb:'Rhodes / electric piano, warm rounded bass, live-feel drums played deep in the pocket',
  neosoul:'Rhodes, jazzy 7th and 9th chords, drunk-swing live drums, fat unhurried bass',
  country:'acoustic guitar, foot-stomp and clap, optional banjo or dobro, warm upright bass',
  jazz:'upright bass, brushed drums, comping piano, muted trumpet or sax fills',
  gospel:'organ and piano, hand-claps and stomps, choir swell on the lift',
  blues:'resonator or acoustic guitar, foot-stomp, harmonica fills',
};
function _transplantLabel(host) {
  if (host === 'folk' || host === 'ss' || host === 'pop') return 'Folk-Hop';
  if (host === 'rnb' || host === 'neosoul')               return 'Soul-Hop / Neo-Soul Rap';
  if (host === 'jazz')                                     return 'Jazz-Hop';
  if (host === 'country')                                  return 'Porch-Rap / Country-Hop';
  if (host === 'gospel')                                   return 'Gospel-Hop';
  if (host === 'blues')                                    return 'Blues-Hop';
  return 'Phrasing-Transplant Hybrid';
}
// Label for the REVERSE direction (melodic topline over trap production).
function _reverseTransplantLabel(host) {
  if (host === 'country')                    return 'Country-Trap / Melodic-Trap';
  if (host === 'folk')                       return 'Folk-Trap / Melodic-Trap';
  if (host === 'rnb')                        return 'Melodic-Trap R&B';
  if (host === 'neosoul')                    return 'Neo-Soul Trap / Melodic-Trap';
  if (host === 'pop')                        return 'Melodic-Trap Pop';
  if (host === 'ss')                         return 'Melodic-Trap';
  return 'Melodic-Trap';
}
// Returns a TAGGED DIRECTIVE ARRAY (0 or 1 item). `direction` is 'forward'
// (hip-hop phrasing over a melodic host — folk-hop family) or 'reverse'
// (a melodic topline sung OVER trap/hip-hop production — Post Malone family).
function buildPhrasingTransplantNote(a, b, direction) {
  const dir = (direction === 'reverse') ? 'reverse' : 'forward';
  if (dir === 'reverse') {
    // a = melodic PRIMARY (donor), b = hip-hop (production host)
    const host = String(a || '').toLowerCase();
    if (!MELODIC_DONORS.has(host)) return [];
    const label = _reverseTransplantLabel(host);
    const short = label.split(' / ')[0];
    const feel  = TRANSPLANT_HOST_FEEL[host] || 'melodic';
    return [{
      id: 'transplant', priority: 100, group: null, spine: 'trap-808',
      text: `\n\n🎛️ PHRASING-TRANSPLANT RECIPE — "${label}" (${feel} melody sung OVER trap/hip-hop production — Post Malone / Lil Nas X / Juice WRLD / Shaboozey):
This blend has ONE job — marry ${feel} SONGWRITING to TRAP / hip-hop PRODUCTION. Execute all four:
1. TOPLINE = SUNG MELODY: deliver the song as a real SUNG melodic topline — the emotional melody, phrasing, and hooks of ${feel}, NOT rapped. The voice carries the feeling; let it soar.
2. HOST'S HEART: keep the emotional register, songwriting, and imagery of ${feel} — confessional, specific, first-person truth (real names, places, details), melodic and heartfelt, never a hollow flex.
3. DENSITY CONTRAST (still the engine): verses stay more melodic and conversational; the CHORUS opens the vowels wide and hands over a big, simple, singable SUNG hook. Melodic verses → huge sung hook IS the style.
4. PRODUCTION MARRIAGE: the beat IS trap — booming 808s and rolling hi-hats — with the ${feel} melodic topline sung over the top. This is melody riding a hard trap floor, not acoustic instruments as the beat.
PRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "${short}, booming 808 trap drums, hi-hat rolls, ${feel} melodic topline sung over trap, melodic verses, big sung hook".`,
    }];
  }
  // FORWARD (existing behavior): a = hip-hop donor, b = melodic host
  const donor = String(a || '').toLowerCase();
  const host  = String(b || '').toLowerCase();
  if (!RHYTHM_DONORS.has(donor) || !MELODIC_HOSTS.has(host)) return [];
  const label = _transplantLabel(host);
  const short = label.split(' / ')[0];
  const feel  = TRANSPLANT_HOST_FEEL[host]  || 'melodic';
  const instr = TRANSPLANT_HOST_INSTR[host] || 'organic acoustic instrumentation played rhythmically';
  return [{
    id: 'transplant', priority: 100, group: null, spine: 'acoustic-organic',
    text: `\n\n🎛️ PHRASING-TRANSPLANT RECIPE — "${label}" (hip-hop-phrased ${feel}):
This blend has ONE job — marry hip-hop PHRASING to ${feel} SONGWRITING. Execute all four:
1. VERSES = TALK-SING: deliver verses as rhythmic, conversational speech, not sung melody — tight rhythm, loose pitch. Pack them with words, internal rhyme, and assonance, riding the groove the way a rapper rides a beat. Sit BEHIND the beat; let lines run on / enjamb so it pours out like real talk.
2. HOST'S HEART: keep the emotional register, melodic sense, and imagery of ${feel} — confessional, specific, first-person truth (real names, places, details), plainspoken, never "rappy" flexing.
3. DENSITY CONTRAST (the engine of the whole style): verses are MAXIMAL — wordy, dense, rhythmic; the CHORUS drops the word-count hard, opens the vowels wide, and hands over a big, simple, singable melodic hook. Busy verse → open hook IS the style. Save the long vowels and the real melody for the chorus.
4. PRODUCTION MARRIAGE: NO hip-hop drums — play the acoustic instruments RHYTHMICALLY as the beat (${instr}).
PRODUCTION LOCK: the SONG PROMPT Full prompt MUST include — "${short}, ${instr}, rhythmic talk-sung verses, big open melodic sung chorus, organic and warm, no trap drums".`,
  }];
}
// Direction-aware detector (first arg = PRIMARY genre). Returns a tagged array.
// FORWARD when hip-hop is primary over a melodic host; REVERSE when a melodic
// donor is primary and hip-hop is secondary; forward fallback preserves the old
// order-tolerant behavior for melodic hosts outside the reverse-donor set.
function buildTransplantForPair(primary, secondary) {
  const P = String(primary || '').toLowerCase();
  const S = String(secondary || '').toLowerCase();
  // FORWARD — hip-hop phrasing over a melodic host (folk-hop family)
  if (RHYTHM_DONORS.has(P) && MELODIC_HOSTS.has(S)) return buildPhrasingTransplantNote(P, S, 'forward');
  // REVERSE — a melodic donor sung over trap/hip-hop production (Post Malone family)
  if (MELODIC_DONORS.has(P) && RHYTHM_DONORS.has(S)) return buildPhrasingTransplantNote(P, S, 'reverse');
  // Order-tolerant fallback: any melodic host (incl. jazz/gospel/blues) + hip-hop → forward
  if (MELODIC_HOSTS.has(P) && RHYTHM_DONORS.has(S)) return buildPhrasingTransplantNote(S, P, 'forward');
  return [];
}

// ═══════════════════════════════════════════════════════════════════════════
// CRAFT ASSEMBLER — merges the tagged directive arrays from every craft helper
// through four guardrails so the injected block never over-fills or self-
// contradicts: (1) dedupe by id (fixes fusion double-injection), (2) production-
// SPINE owner (one drum/beat assertion wins; conflicting spines dropped),
// (3) MUTEX groups (one member per group: pocket / register / persona),
// (4) budget cap by priority. Returns the concatenated .text string.
// ═══════════════════════════════════════════════════════════════════════════
const _prio = d => d.priority || 0;

// 0. flatten (accept array-of-arrays; tolerate stray falsy / non-array entries)
function _flattenCraft(arrays) {
  const flat = [];
  for (const arr of (arrays || [])) {
    if (!Array.isArray(arr)) continue;
    for (const d of arr) { if (d && typeof d.text === 'string' && d.text) flat.push(d); }
  }
  return flat;
}

// 1. dedupe by id — keep the highest-priority instance (first-seen wins on ties)
function _dedupeCraftById(flat) {
  const byId = new Map();
  for (const d of flat) {
    const ex = byId.get(d.id);
    if (!ex || _prio(d) > _prio(ex)) byId.set(d.id, d);
  }
  return Array.from(byId.values());
}

// 2. spine owner — the highest-priority spine-asserting device claims the spine;
//    every OTHER device with a non-null, different spine is dropped.
function _keepSpineOwner(items) {
  const spineItems = items.filter(d => d.spine);
  if (!spineItems.length) return items;
  let owner = spineItems[0];
  for (const d of spineItems) if (_prio(d) > _prio(owner)) owner = d;
  const claimed = owner.spine;
  return items.filter(d => !d.spine || d.spine === claimed);
}

// 3. mutex groups — for each non-null group, keep only the highest-priority member
function _keepGroupWinners(items) {
  const groupWinner = new Map();
  for (const d of items) {
    if (!d.group) continue;
    const ex = groupWinner.get(d.group);
    if (!ex || _prio(d) > _prio(ex)) groupWinner.set(d.group, d);
  }
  return items.filter(d => !d.group || groupWinner.get(d.group) === d);
}

function assembleCraft(arrays, opts) {
  const budget = (opts && typeof opts.budget === 'number') ? opts.budget : 4;
  let items = _keepGroupWinners(_keepSpineOwner(_dedupeCraftById(_flattenCraft(arrays))));
  // 4. sort by priority desc (stable), then cap to budget
  items.sort((a, b) => _prio(b) - _prio(a));
  items = items.slice(0, budget);
  return items.map(d => d.text).join('');
}


module.exports = { buildRetroCraftNotes, buildTransplantForPair, assembleCraft };
