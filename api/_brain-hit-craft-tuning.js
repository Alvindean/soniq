// SONIQ Brain — Hit Craft substyle tuning, labels and the final check. (A part of _brain.js, which exports everything.)
const { LYRIC_CRAFT_UNIVERSAL } = require('./_brain-lyric-craft');
const { DIRECTORS_PASS, HIT_CRAFT_CORE, HIT_CRAFT_CORE_II, HIT_CRAFT_II_GENRE_LENS } = require('./_brain-hit-craft-core');
const { HIT_CRAFT_GENRE_LENS } = require('./_brain-hit-craft-lens');
const { buildAntiClicheNote } = require('./_brain-anti-cliche');
const { GENRE_LABELS } = require('./_brain-fusion-labels');
const { _FUSION_KEY_MAP } = require('./_brain-adlib-bible');

// Substyle tuning — one line per substyle naming which Hit Craft techniques
// LEAD in that style and how. Parent-genre lens still applies underneath.
// Keys are matched loosely (case/punctuation-insensitive) so Rap Lab's
// rapStyle ('trap', 'boombap') hits 'Trap' / 'Boom Bap'.
const HIT_CRAFT_SUBSTYLE_TUNING = {
  // hiphop
  'Trap': "Triplet micro-repetition ('run it, run it, run it') + hook syncopation locked to hi-hat rolls; density contrast = triplet verse vs 4-word hook.",
  'Boom Bap': "Shadow rhythms over a 90 BPM loop (4-bar cadence templates), juicy multi-syllable bars every 4, back phrasing against the dusty snare.",
  'Lyrical/Conscious': "Scene sequencing leads (each verse a different life/POV); juicy lines are the philosophy; one bar to the woman in the room humanizes the lecture.",
  'Drill': "Syncopation 65%+ riding sliding 808s; back phrasing behind the beat; the woman in the room = the one cold line about who waited for him, dropped mid-menace.",
  'Ambient Drill': "Drill syncopation with half the density — sparse bars floating late over pads; micro-repetition as a hypnotic tag.",
  'Melodic Rap': "Sung-rap hybrid: density contrast via melody, hook written to her; micro-repetition in the auto-tuned hook ('I, I, I').",
  'Old School': "On-the-grid syncopation (~30%), call-and-response crowd reps, party-scene sequencing.",
  'G-Funk': "Maximum back phrasing (lazy West Coast drag), cruising scene sequence, the sung Nate Dogg-style hook is where the woman in the room lives.",
  'Bay Area': "Hyphy displacement — slang tags re-triggered on odd beats; micro-repetition of slang ('hella, hella').",
  'Down South': "Drawled back phrasing, chant reps, hook syncopation low for the club chant.",
  'Crunk': "Gang-shout micro-repetition + chant hook on the grid (~15%); density contrast = shouted chant vs rapped verse.",
  'Chopped & Screwed': "Displacement by tempo: the hook returns slowed and re-phrased; back phrasing at maximum drag.",
  'East Coast': "Dense internal-rhyme bars with shadow cadences; juicy lines are the currency; scenes are specific blocks.",
  'Midwest': "Fast chopper density vs slow hook = extreme density contrast; displacement of syllable bursts.",
  'Cloud Rap': "Sparse, floaty back phrasing; micro-repetition as texture; dopamine through haze-then-clarity.",
  'Phonk': "Cowbell-locked syncopation; chant micro-repetition; dark scene sequencing (parking lots, drift cars).",
  'Pop-Rap Crossover': "Sung pop hook to her + rapped verses; standard pop density contrast; shadow of the hook in verse 1.",
  'Pop-Rap Rock': "Rapped verses over live drums, shouted chorus on the grid; gang reps.",
  // metal
  'Classic Metal': "Galloping syncopation in verses, anthem chorus on the grid; mythic scene sequencing.",
  'Nu-Metal': "Rapped/whispered verse → screamed chorus (extreme density + dynamic contrast); the woman in the room is the wound the chorus admits.",
  'Metalcore': "Clean chorus written to her grief after harsh verses; breakdown call is the displacement moment.",
  'Thrash': "Fast, dense, on-the-grid shouts; gang micro-repetition; war-scene sequencing.",
  'Death Metal': "Rhythmic growls locked to blast/chug patterns; shadow rhythms via riff-following vocal cadences; juicy = brutal imagery.",
  'Black Metal': "Long held shrieks (sparse density) vs tremolo; scene sequencing through bleak landscapes.",
  'Doom Metal': "Extreme back phrasing and very sparse density; dopamine via a slow crushing delay.",
  'Power Metal': "Soaring anthem chorus on the grid, fantasy scene sequencing, gang choir reps.",
  'Symphonic Metal': "Operatic held lines, choir call-and-response reps.",
  'Progressive Metal': "Displacement is native — shift phrases across odd meters; shadow rhythms across sections.",
  'Djent': "Vocal syncopation locked to polymetric chugs; displacement against the groove.",
  'Melodic Death Metal': "Harsh verse / melodic chorus contrast; the chorus speaks to her directly.",
  'Screamo': "Screamed confession density vs whispered bridge; the woman in the room is who the confession is about.",
  'Avant-Garde Metal': "Surreal scene sequencing; displacement and odd micro-repetitions as texture.",
  'Lo-Fi Metal': "Buried vocals — keep lines short and repeated; micro-repetition carries the hook.",
  // altrock
  'Shoegaze': "Buried, sparse vocals; micro-repetition and mantra reps; the woman in the room through hushed intimacy.",
  'Post-Punk': "Deadpan on-the-grid delivery with angular displacement; bleak urban scene sequencing.",
  'Grunge': "Mumbled verse → screamed chorus density contrast; back phrasing drawl.",
  'Indie Rock': "Conversational verses, specific scenes, a chorus she screams at the show.",
  'Lo-Fi': "Diary-dense, micro-repetition, bedroom scenes.",
  'Art Rock': "Displacement and odd shadow rhythms; surreal juicy lines.",
  'Emo': "Confessional scenes; the woman in the room is the ex; gang-shout reps.",
  'Math Rock': "Displacement across odd meters is the core.",
  'Post-Grunge': "Big chorus on the grid; heartfelt woman-in-the-room hook.",
  'Adult Alt-Rock': "Mature scenes; subtle back phrasing.",
  'Reggae-Rock': "Offbeat syncopation; laid-back back phrasing; beach scenes.",
  // punk
  'Classic Punk': "On-the-grid gang shouts; snotty juicy lines.",
  'Pop-Punk': "Fast verses, big chorus to the girl at the show; bookend reps.",
  'Hardcore': "Short shouted lines; breakdown displacement.",
  'Ska-Punk': "Upstroke syncopation; horn call-and-response reps.",
  'Anti-Folk': "Conversational, dense, funny; micro-repetition.",
  // blues
  'Chicago Blues': "AAB shadow rhythm; electric call-and-response.",
  'Delta Blues': "Back phrasing and slide answers; rural scene sequencing.",
  'Texas Blues': "Shuffle syncopation; guitar-vocal call-and-response.",
  'Jump Blues': "Swing syncopation; party micro-repetition.",
  'Soul Blues': "Gospel-tinged vocal runs to her; AAB.",
  // reggae
  'Roots Reggae': "One-drop back phrasing; conscious scenes; chant reps.",
  'Dancehall': "Riddim syncopation 65%+; toasting density vs chant hook.",
  'Ska': "Upbeat syncopation; call-and-response horns.",
  'Rocksteady': "Slower back phrasing; romantic woman-in-room focus.",
  'Dub': "Sparse vocals, echoed micro-repetition; displacement via delay.",
  'Lovers Rock': "The woman in the room is the whole song; sweet back phrasing.",
  // jazz
  'Bebop': "Scat density; heavy syncopation; displacement across fast changes.",
  'Cool Jazz': "Behind-the-beat cool; sparse density.",
  'Hard Bop': "Bluesy syncopation; call-and-response.",
  'Modal Jazz': "Long sustained phrasing; sparse density.",
  'Free Jazz': "Displacement everywhere; fragments and micro-repetition.",
  'Jazz Fusion': "Syncopated grooves; displacement across meter shifts.",
  'Smooth Jazz': "Relaxed back phrasing; romantic focus.",
  'Vocal Jazz': "Torch-song woman in the room; AABA shadow rhythm.",
  'Big Band / Swing': "Swing syncopation; call-and-response brass.",
  'Gypsy Jazz': "Fast syncopation; playful micro-repetition.",
  'Soul Jazz / Acid Jazz': "Groove syncopation; hooky micro-repetition.",
  'Nu-Jazz': "Electronic displacement; sparse vocals.",
  // rnb
  'Motown Soul': "On-the-grid hooks, call-and-response backing vocals, shadow rhythms.",
  'Stax / Memphis Soul': "Gritty back phrasing; horn answers.",
  'Philadelphia Soul': "Lush strings; romantic hooks.",
  'Quiet Storm': "Slow back phrasing; intimate address.",
  'New Jack Swing': "Swing syncopation; dance hooks.",
  'Contemporary R&B': "Melismatic density contrast; intimate hooks.",
  'Alt R&B / PBR&B': "Moody sparse vocals; displacement.",
  'Trap-Soul': "Trap syncopation with soulful hooks.",
  'Classic Funk': "The One — syncopation around beat 1; chant reps.",
  'P-Funk': "Chant call-and-response; party scenes.",
  'Minneapolis Funk': "Syncopated synth hooks; Prince-style micro-repetition.",
  'Funk Rock': "Riff-driven syncopation; shouted hooks.",
  'Boogie / Post-Disco': "Dance-floor hooks; displacement.",
  'Modern Funk': "Groove syncopation; talkbox micro-repetition.",
  'Afro-Funk': "Polyrhythmic syncopation; chant reps.",
  // pop
  'Synth-Pop': "Robotic on-the-grid hooks; micro-repetition.",
  'Teen-Pop': "Relatable scenes; hook for her.",
  'Dance-Pop': "Four-on-the-floor hooks; post-chorus chop.",
  'Indie-Pop': "Quirky scenes; conversational phrasing.",
  'Bedroom Pop': "Hushed intimacy; diary scenes.",
  'Hyper-Pop': "Pitch-shifted micro-repetition; chaotic displacement.",
  'Pop Ballad': "Slow build; big final chorus; incremental repetition.",
  'Pop Rock': "Guitar hooks; shouted chorus.",
  'Disco-Pop Revival': "Disco syncopation; dance hooks.",
  // edm
  'House': "Vocal chop displacement; four-on-the-floor.",
  'Deep House': "Hypnotic micro-repetition.",
  'Tech House': "Chopped vocal hooks; groove.",
  'Techno': "Minimal repeated phrases.",
  'Trance': "Euphoric long topline; build dopamine.",
  'Drum & Bass': "Fast breakbeat syncopation; MC chants.",
  'Dubstep': "Build-and-drop dopamine.",
  'Future Bass': "Chopped vocal hooks; emotional topline.",
  'EDM Festival / Big Room': "Chant drops; crowd call-and-response.",
  'Garage / 2-Step': "Syncopated shuffle vocals; romantic hooks.",
  'Hardstyle': "Euphoric anthem hooks.",
  'Ambient / IDM': "Sparse, textural vocals.",
  'Liminal Ambient': "Sparse, whispered micro-repetition.",
  // folk
  'Traditional Folk': "Ballad shadow rhythm; refrain reps.",
  'Folk Revival': "Protest refrains; singalong.",
  'Contemporary Folk': "Personal scenes; confessional.",
  'Indie Folk': "Intimate specifics; harmonies.",
  'Folk Rock': "Driving rhythm; singalong chorus.",
  'Celtic / Irish Folk': "Jig syncopation; pub scenes.",
  'Bluegrass Folk': "Fast syncopation; harmony reps.",
  'Murder Ballad / Dark Folk': "Incremental repetition; grim scenes.",
  'Folk Punk': "Fast, shouted, gang reps.",
  'Goblincore Folk': "Whimsical scenes; nature imagery.",
  // country
  'Outlaw Country': "Drawled back phrasing; rebellious scenes.",
  'Bakersfield': "Twangy on-the-grid hooks.",
  'Nashville Pop': "Title-flip dopamine; polished chorus to her.",
  'Americana': "Story scenes; roots phrasing.",
  'Bluegrass': "Fast syncopation; harmony reps.",
  'Bro-Country': "Party scenes; hook for her.",
  'Alt-Country': "Melancholic scenes; back phrasing.",
  'Texas / Red Dirt': "Road scenes; raw phrasing.",
  'Classic Honky-Tonk': "Barroom scenes; heartbreak hooks.",
  'Country Gospel': "Testimony scenes; singalong reps.",
  'Country Rap': "Rapped verses, sung hook; displacement.",
  'Country Blues': "AAB shadow rhythm.",
  'Synthwave Country': "Retro synths; nostalgic scenes.",
  'Lo-Fi Country': "Sparse, intimate.",
  'Cowpunk': "Fast, shouted.",
  'Trap-Soul Country': "Trap syncopation; soulful hooks.",
  'Phonk Country': "Cowbell syncopation; dark scenes.",
  // kpop
  'Girl Group': "Killing-part hooks; chant reps.",
  'Boy Group': "Rap-vocal contrast; dance breaks.",
  'K-Pop Ballad': "Emotional build; final chorus key change.",
  'Dance Pop': "Hook repetition; dance break displacement.",
  'Dark Concept': "Intense syncopation; dramatic scenes.",
  'Bubblegum': "Cute micro-repetition.",
  'Hip-Hop K-Pop': "Rap syncopation.",
  'R&B K-Pop': "Smooth back phrasing.",
  // latin
  'Salsa': "Clave syncopation; coro-pregón call-and-response; montuno dopamine.",
  'Bachata': "Romantic back phrasing; guitar answers.",
  'Cumbia': "Offbeat syncopation; chant reps.",
  'Bossa Nova': "Gentle syncopation; whispered intimacy.",
  'Latin Pop': "Pop hooks with Latin rhythm.",
  'Latin Jazz': "Clave-based syncopation.",
  'Mariachi': "Grito micro-repetition; emotional belts.",
  'Vapor Cumbia': "Slowed, hazy phrasing.",
  'Cumbia Phonk': "Cowbell syncopation.",
  'Slowed Sertanejo': "Slowed romantic phrasing.",
  // reggaeton
  'Perreo Clásico': "Dembow-locked chant hooks.",
  'Trap Latino': "Trap syncopation; dark scenes.",
  'Reggaeton Romántico': "Romantic hooks to her.",
  'Urbano Latino': "Melodic rap hooks.",
  'Dembow Puro': "Fast dembow chant.",
  'Reggaeton Pop': "Pop hooks on dembow.",
  // neosoul
  'Classic Neo-Soul': "Dilla-swung back phrasing; mantra chorus.",
  'Hip-Hop Neo-Soul': "Rap-sung blend; groove syncopation.",
  'Neo-Soul Ballad': "Intimate slow phrasing.",
  'Afro-Soul': "Afro rhythms; chant reps.",
  'Jazz-Soul': "Jazz harmony; swing phrasing.",
  'Lo-Fi Soul': "Sparse, warm.",
  'Psychedelic Soul': "Trippy displacement.",
  'Gospel Soul': "Vamps; call-and-response."
};

function _hcKey(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
const _HC_SUBSTYLE_INDEX = Object.fromEntries(Object.entries(HIT_CRAFT_SUBSTYLE_TUNING).map(([k, v]) => [_hcKey(k), { name: k, tip: v }]));
const HIT_CRAFT_LABELS = {
  sync: 'SYNCOPATION RATIO', density: 'DENSITY CONTRAST', shadow: 'SHADOW RHYTHMS',
  dopamine: 'DOPAMINE TRIGGERING', displace: 'RHYTHMIC DISPLACEMENT', woman: 'THE WOMAN IN THE ROOM',
  back: 'BACK PHRASING', micro: 'MICRO-REPETITION', scene: 'SCENE SEQUENCING',
  reps: 'REPETITION PHRASE TYPES', juicy: 'JUICY LINES'
};

// How the Hit Craft Core is PLAYED in this genre (+ substyle tuning, + an
// optional crossover borrow for blends). Returns '' for unknown genres — the
// universal core still applies.
// Accepts GENRE_BIBLE keys, fusion display names ('Hip-Hop', 'Country') and
// the ad-lib aliases ('brazilian', 'mandopop') used by Lucky / Blend.
const _HC_ALIASES = { brazilian: 'bossa', mandopop: 'cpop' };
function _hcGenre(g) {
  if (!g) return '';
  if (HIT_CRAFT_GENRE_LENS[g]) return g;
  const k = (typeof _FUSION_KEY_MAP !== 'undefined' && _FUSION_KEY_MAP[g]) || String(g).toLowerCase();
  return HIT_CRAFT_GENRE_LENS[k] ? k : (_HC_ALIASES[k] || '');
}
function buildHitCraftLensNote(genre, substyle, crossGenre) {
  genre = _hcGenre(genre); crossGenre = _hcGenre(crossGenre);
  const lens = HIT_CRAFT_GENRE_LENS[genre];
  if (!lens) return '';
  const label = (typeof GENRE_LABELS !== 'undefined' && GENRE_LABELS[genre]) || genre;
  let out = `\n\nHIT CRAFT CORE — HOW IT PLAYS IN ${String(label).toUpperCase()} (these override the core's default ratios):\n`
    + Object.keys(HIT_CRAFT_LABELS).map(k => `• ${HIT_CRAFT_LABELS[k]}: ${lens[k]}`).join('\n');
  if (HIT_CRAFT_II_GENRE_LENS[genre]) out += `\n• CORE II IN ${String(label).toUpperCase()}: ${HIT_CRAFT_II_GENRE_LENS[genre]}`;
  const sub = substyle && _HC_SUBSTYLE_INDEX[_hcKey(substyle)];
  if (sub) out += `\n• ${sub.name.toUpperCase()} TUNING (leads the set for this substyle): ${sub.tip}`;
  const other = crossGenre && crossGenre !== genre && HIT_CRAFT_GENRE_LENS[crossGenre];
  if (other) {
    const oLabel = (typeof GENRE_LABELS !== 'undefined' && GENRE_LABELS[crossGenre]) || crossGenre;
    out += `\n• CROSSOVER BORROW from ${oLabel}: steal its syncopation (${other.sync}) and its take on the woman in the room (${other.woman})`;
  }
  return out;
}

// Deterministic, advisory check of the text-visible Hit Craft techniques
// (density contrast, micro-repetition, repetition types, scene sequencing).
// Free — no model call. Same advisory shape as checkContinuity.
// Splits a finished lyric into its sections ({ name, lines }), reading through
// bolded tags; production tags stay inside the current section, an ALL-CAPS
// analysis header ends the lyric, and ad-lib-only lines are dropped.
function _hcSections(text) {
  const lines = String(text || '').split(/\r?\n/);
  const sections = [];
  let cur = null;
  for (const raw of lines) {
    // Models sometimes bold their tags (**[Chorus]**) — read through it.
    const l = raw.trim().replace(/^\*\*(\[[^\]]+\])\*\*/, '$1');
    const h = l.match(/^\[([^\]]+)\]/);
    // Only real section headers open a section; production tags on their own
    // line ([808 Bass], [Whispered], [Build]) stay inside the current one.
    if (h && /\b(verse|chorus|hook|pre|post|bridge|intro|outro|refrain|breakdown|interlude|drop|tag|vamp|coda)\b/i.test(h[1])) {
      cur = { name: h[1].toLowerCase(), lines: [] }; sections.push(cur);
      const rest = l.slice(h[0].length).trim(); if (rest) cur.lines.push(rest);
      continue;
    }
    if (h) { const rest = l.slice(h[0].length).trim(); if (rest && cur) cur.lines.push(rest); continue; }
    // An ALL-CAPS analysis header (THEORY ANALYSIS:, DOPAMINE MAP:) ends the lyric.
    if (/^[A-Z][A-Z0-9 &\/'-]{3,}:/.test(l) || /^(#|---)/.test(l)) { cur = null; continue; }
    if (!l || !cur) continue;
    // Ad-lib-only lines "(gone, gone)" are not lyric — they never count as a
    // micro-repetition, a repetition type, or the song's last line.
    const lyric = l.replace(/\([^)]*\)/g, '').trim();
    if (lyric) cur.lines.push(lyric);
  }
  return sections;
}

function _hcSyllableAndEchoes(ctx) {
  const { text } = ctx;
  const sections = _hcSections(text);
  // Rough syllable estimate: vowel groups per word, minus a silent final 'e'.
  const syl = (s) => (s.toLowerCase().replace(/[^a-z\s']/g, ' ').split(/\s+/).filter(Boolean)
    .reduce((n, w) => { let k = (w.match(/[aeiouy]+/g) || []).length; if (k > 1 && /[^aeiouyl]e$/.test(w)) k--; return n + Math.max(1, k); }, 0));
  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
  const perLine = (re) => avg(sections.filter(s => re.test(s.name)).flatMap(s => s.lines.map(syl)));
  const v = perLine(/verse/), c = perLine(/^(?!.*\b(pre|post)[- ]?chorus)(?=.*\b(chorus|hook)\b)/);
  const densityRatio = v && c ? +(Math.max(v, c) / Math.min(v, c)).toFixed(2) : null;

  // A word or a 2-3 word fragment repeated back-to-back: "gone, gone", "right back, right back".
  const microRe = /\b((?:[a-z']+\s+){0,2}[a-z']+)\b(?:[\s,.!-]+\1\b)+/i;
  const lyricSections = sections.filter(s => s.lines.length);
  const microSections = lyricSections.filter(s => s.lines.some(l => microRe.test(l))).length;

  const norm = (l) => l.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, ' ').trim();
  const all = lyricSections.flatMap(s => s.lines.map(norm)).filter(Boolean);
  const counts = {};
 all.forEach(l => { counts[l] = (counts[l] || 0) + 1; });
  const types = [];
  if (Object.values(counts).some(n => n >= 2)) types.push('exact');
  const uniq = Object.keys(counts);
  // Incremental / bookend = the same line OPENING (first 3 words) with a
  // changed tail — "I'm gone, gone before they miss me" → "I'm gone, gone,
  // and I'm finally breathin'". Exact-match-only missed real incremental hooks.
  const head3 = (l) => l.split(' ').slice(0, 3).join(' ');
  const echoes = (a, b) => a !== b && a.split(' ').length >= 4 && b.split(' ').length >= 4 && head3(a) === head3(b);
  if (uniq.some((a, i) => uniq.slice(i + 1).some(b => echoes(a, b)))) types.push('incremental');
  return { syl, v, c, densityRatio, lyricSections, microSections, norm, all, types, echoes };
}

function _hcScenesAndTitle(ctx) {
  const { all, types, echoes, lyricSections, norm, text, syl } = ctx;
  if (all.length > 4 && all[0] && (all[0] === all[all.length - 1] || echoes(all[0], all[all.length - 1]))) types.push('bookend');
  const verses = lyricSections.filter(s => /verse/.test(s.name));
  const tails = verses.map(s => norm(s.lines[s.lines.length - 1] || ''));
  if (tails.length >= 2 && new Set(tails).size < tails.length) types.push('refrain-tag');
  if (/\([^)]+\)\s*$/m.test(String(text || ''))) types.push('call-response');

  const words = (s) => new Set(s.lines.join(' ').toLowerCase().match(/[a-z']{4,}/g) || []);
  let sceneOverlap = null;
  if (verses.length >= 2) {
    const a = words(verses[0]), b = words(verses[1]);
    const inter = [...a].filter(w => b.has(w)).length;
    sceneOverlap = +(inter / Math.max(1, Math.min(a.size, b.size))).toFixed(2);
  }
  // ── Core II checks ──
  const sylOf = (l) => syl(l);
  const choruses = lyricSections.filter(s => /^(?!.*\b(pre|post)[- ]?chorus)(?=.*\b(chorus|hook)\b)/.test(s.name));
  // TITLE: X, **TITLE:** X, or "# TITLE:" with the title on the next line.
  const tm = String(text || '').match(/^[ \t]*#*[ \t]*\**[ \t]*TITLE[ \t]*\**[ \t]*[:\-—][ \t]*\**[ \t]*([^\n]*)\n?[ \t]*([^\n]*)/mi);
  const titleRaw = tm ? ((tm[1] || '').trim() || (tm[2] || '').trim()) : '';
  const titleNorm = titleRaw ? norm(titleRaw.replace(/[*"“”]/g, '')) : '';
  let titlePlaced = null;
  if (titleNorm && choruses.length) {
    const tw = titleNorm.split(' ').filter(w => w.length > 2);
    const hasTitle = (l) => { const n = norm(l); return tw.length ? tw.filter(w => n.includes(w)).length / tw.length >= 0.6 : false; };
    titlePlaced = choruses.some(ch => ch.lines.length && (hasTitle(ch.lines[0]) || hasTitle(ch.lines[ch.lines.length - 1])));
  }
  return { verses, words, sceneOverlap, sylOf, choruses, titlePlaced };
}

function _hcRhymeAndIssues(ctx) {
  const { norm, verses, choruses, lyricSections, sylOf, words, titlePlaced, v, c, densityRatio, microSections, types, sceneOverlap } = ctx;
  const rime = (l) => { const w = (norm(l).split(' ').pop() || ''); const m = w.match(/[aeiouy]+[^aeiouy]*$/); return m ? m[0] : w.slice(-2); };
  const scheme = (sec) => { const map = {}; let n = 0; return sec.lines.slice(0, 4).map(l => { const r = rime(l); if (!(r in map)) map[r] = String.fromCharCode(65 + n++); return map[r]; }).join(''); };
  const verseScheme = verses[0] && verses[0].lines.length >= 4 ? scheme(verses[0]) : null;
  const chorusScheme = choruses[0] && choruses[0].lines.length >= 4 ? scheme(choruses[0]) : null;
  const asymSections = lyricSections.filter(sec => sec.lines.length >= 3).filter(sec => { const c = sec.lines.map(sylOf); return Math.min(...c) <= 0.6 * Math.max(...c); }).length;
  const asymBase = lyricSections.filter(sec => sec.lines.length >= 3).length;
  let callback = null;
  if (verses.length) {
    const inChorus = new Set(choruses.flatMap(ch => ch.lines.join(' ').toLowerCase().match(/[a-z']{5,}/g) || []));
    const v1 = [...words(verses[0])].filter(w => w.length >= 5 && !inChorus.has(w));
    const late = lyricSections.filter(sec => /bridge|outro/.test(sec.name) || (verses.indexOf(sec) >= 1 && sec === verses[verses.length - 1]));
    const lateWords = new Set(late.flatMap(sec => sec.lines.join(' ').toLowerCase().match(/[a-z']{5,}/g) || []));
    callback = v1.some(w => lateWords.has(w));
  }
  const issues = [];
  if (titlePlaced === false) issues.push('title is not the first or last line of the chorus');
  if (verseScheme && chorusScheme && verseScheme === chorusScheme) issues.push(`verse and chorus share the same rhyme scheme (${verseScheme})`);
  if (asymBase && asymSections < Math.ceil(asymBase / 2)) issues.push('most sections have no clearly short line (line-length asymmetry)');
  if (callback === false) issues.push('no verse-1 image returns in the bridge or final verse (callback)');
  if (densityRatio !== null && densityRatio < 1.25) issues.push(`density contrast weak (verse ${v.toFixed(1)} vs chorus ${c.toFixed(1)} syllables/line)`);
  if (lyricSections.length && microSections === 0) issues.push('no micro-repetition found');
  if (types.length < 3) issues.push(`only ${types.length} repetition type(s): ${types.join(', ') || 'none'}`);
  if (sceneOverlap !== null && sceneOverlap > 0.4) issues.push('verse 2 re-uses verse 1\'s scene vocabulary');
  return { verseScheme, chorusScheme, asymSections, asymBase, callback, issues };
}

function checkHitCraft(text) {
  const ctx = { text };
  Object.assign(ctx, _hcSyllableAndEchoes(ctx));
  Object.assign(ctx, _hcScenesAndTitle(ctx));
  Object.assign(ctx, _hcRhymeAndIssues(ctx));
  const { densityRatio, microSections, types, sceneOverlap, titlePlaced, verseScheme, chorusScheme, asymSections, asymBase, callback, issues } = ctx;
  return { ok: issues.length === 0, densityRatio, microSections, repetitionTypes: types, sceneOverlap, titlePlaced, verseScheme, chorusScheme, asymmetry: asymBase ? `${asymSections}/${asymBase}` : null, callback, issues };
}

function buildLyricCraftNote(genre, mood, topic, substyle, crossGenre) {
  // Normalize mood: lowercase, turn hyphens/underscores into spaces, collapse
  // internal whitespace, pad with single spaces for word-boundary matching
  // (so `' funny '` never matches inside `'funnymoney'`, `' ironic '` never
  // matches inside `'sardonic'`/`'chronic'`/`'byronic'`, etc.).
  const moodNorm = ' ' + (mood || '').toLowerCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const matchesMode = (modes) => {
    if (!Array.isArray(modes) || !modes.length) return false;
    for (const m of modes) {
      if (moodNorm.includes(' ' + m + ' ')) return true;
    }
    return false;
  };
  const applicable = Object.values(LYRIC_CRAFT_UNIVERSAL).filter(t => {
    if (t.genres === 'all') return true;
    if (Array.isArray(t.genres) && t.genres.includes(genre)) return true;
    if (t.modes && matchesMode(t.modes)) return true;
    return false;
  });
  const craftBlock = applicable.length
    ? `\n\nLYRIC CRAFT TOOLKIT — use these where they serve the song, never forced:\n${applicable.map(t => `• ${t.label}: ${t.short}`).join('\n')}`
    : '';
  // The Director's Pass + anti-cliche rules always apply, regardless of genre
  // or mood — this is the universal underpinning of the craft logic.
  return DIRECTORS_PASS + HIT_CRAFT_CORE + HIT_CRAFT_CORE_II + buildHitCraftLensNote(genre, substyle, crossGenre) + craftBlock + buildAntiClicheNote();
}

module.exports = { HIT_CRAFT_SUBSTYLE_TUNING, HIT_CRAFT_LABELS, _hcGenre, buildHitCraftLensNote, checkHitCraft, buildLyricCraftNote };
