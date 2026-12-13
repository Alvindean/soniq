// Flow's genre understanding: a weighted-score classifier over a genre
// taxonomy, plus mood and substyle helpers.
//
// Why weighted scoring: a priority chain returns whichever genre's keyword
// appears first in the chain, not the genre with the strongest evidence
// (the "Americana outlaw soul → R&B" bug). This scores every genre in
// parallel, halves genres whose anti-tokens appear, AND-gates fusion genres
// via `requires`, and returns the top scorer. Each entry's `brainKey` is a
// genre the SONIQ brain knows; `label` is what the user sees.
const FLOW_GENRE_TAXONOMY = [
  // Americana / Outlaw Country (the bug input) ────────────────────
  { key:'americana', brainKey:'country', label:'Americana',
    tokens:{ 5:['americana','outlaw country','alt-country','alt.country'],
             3:['outlaw','appalachia','holler','dust bowl','southern gothic'],
             1:['rust','creek','porch','diesel','whiskey'] },
    antiTokens:[] },
  { key:'outlaw_country', brainKey:'country', label:'Outlaw Country',
    tokens:{ 5:['outlaw country','waylon','willie nelson'],
             3:['outlaw','prison','renegade'] }, antiTokens:[] },
  { key:'country', brainKey:'country', label:'Country',
    tokens:{ 5:['country','honky-tonk','honky tonk','nashville','bluegrass'],
             3:['truck','beer','dirt road','tailgate','boots','hometown'],
             1:['fiddle','banjo'] } },
  // Folk family ────────────────────────────────────────────────────
  { key:'dark_folk', brainKey:'folk', label:'Dark Folk',
    tokens:{ 5:['dark folk','gothic americana','neofolk'],
             3:['southern gothic','funeral folk','grave','raven'] } },
  { key:'indie_folk', brainKey:'folk', label:'Indie Folk',
    tokens:{ 5:['indie folk','singer-songwriter','singer songwriter'],
             3:['fingerpicked','campfire','journal','bedroom guitar'],
             1:['acoustic'] } },
  { key:'folk', brainKey:'folk', label:'Folk',
    tokens:{ 5:['folk','traditional ballad'],
             3:['mountain','protest song','sea shanty'] } },
  // R&B / Soul family — "soul" alone is WEAK and gets suppressed by
  // americana/country/gospel context ──────────────────────────────
  { key:'trap_soul', brainKey:'rnb', label:'Trap-Soul',
    requires:[['trap'],['soul','moody','slow burn']],
    tokens:{ 5:['trap soul','trap-soul'] } },
  { key:'neo_soul', brainKey:'rnb', label:'Neo-Soul',
    tokens:{ 5:['neo-soul','neo soul'],
             3:['rhodes','fender rhodes'] } },
  { key:'rnb', brainKey:'rnb', label:'R&B',
    tokens:{ 5:['r&b','rnb','rhythm and blues','contemporary r&b'],
             3:['silk','velvet'] },
    weakAlone:{ 1:['soul','smooth'] },
    antiTokens:['americana','outlaw','country','gospel','folk'] },
  // Hip-Hop family ─────────────────────────────────────────────────
  { key:'drill', brainKey:'hiphop', label:'Drill',
    tokens:{ 5:['drill','uk drill','ny drill','chicago drill'] } },
  { key:'phonk', brainKey:'hiphop', label:'Phonk',
    tokens:{ 5:['phonk','drift phonk','memphis phonk'] } },
  { key:'trap', brainKey:'hiphop', label:'Trap',
    tokens:{ 5:['trap'],
             3:['808','hi-hat roll','atlanta trap'] },
    antiTokens:['soul','rnb','r&b'] },
  { key:'boom_bap', brainKey:'hiphop', label:'Boom Bap',
    tokens:{ 5:['boom bap','boombap'],
             3:['90s rap','golden era','sp-1200','dilla','premier'] } },
  { key:'conscious_rap', brainKey:'hiphop', label:'Conscious Rap',
    tokens:{ 5:['conscious rap','lyrical rap','backpack rap'] } },
  { key:'hiphop', brainKey:'hiphop', label:'Hip-Hop',
    tokens:{ 5:['hip-hop','hiphop','hip hop','rap'],
             3:['emcee','bars','flow','freestyle','cypher'] } },
  // Rock family ────────────────────────────────────────────────────
  { key:'post_punk', brainKey:'rock', label:'Post-Punk',
    tokens:{ 5:['post-punk','post punk','goth rock','deathrock'] } },
  { key:'shoegaze', brainKey:'rock', label:'Shoegaze',
    tokens:{ 5:['shoegaze','blackgaze'],
             3:['wall of sound','reverb wall'] } },
  { key:'slowcore', brainKey:'rock', label:'Slowcore',
    tokens:{ 5:['slowcore','sadcore','slow-core'],
             3:['glacial tempo','sparse slow rock','funeral pace'] } },
  { key:'math_rock', brainKey:'rock', label:'Math Rock',
    tokens:{ 5:['math rock','math-rock'],
             3:['polyrhythm','7/8','odd meter','time signature'] } },
  { key:'metal', brainKey:'rock', label:'Metal',
    tokens:{ 5:['metal','death metal','black metal','doom metal','djent'],
             3:['blast beat','growl'] } },
  { key:'punk', brainKey:'rock', label:'Punk',
    tokens:{ 5:['punk','hardcore punk','oi punk'] } },
  { key:'rock', brainKey:'rock', label:'Rock',
    tokens:{ 5:['rock','alt-rock','alternative rock','indie rock','classic rock','hard rock'],
             3:['riff','amp','distortion','marshall','guitar solo'] } },
  // Electronic family ──────────────────────────────────────────────
  { key:'synthwave', brainKey:'edm', label:'Synthwave',
    tokens:{ 5:['synthwave','retrowave','outrun','vaporwave','darkwave'],
             3:['80s neon','miami vice','laser','retro-future'] } },
  { key:'hyperpop', brainKey:'edm', label:'Hyperpop',
    tokens:{ 5:['hyperpop','glitchpop','digicore'],
             3:['chopped pitched','bitcrush','100 gecs'] } },
  { key:'dream_pop', brainKey:'edm', label:'Dream-Pop',
    tokens:{ 5:['dream pop','dreampop','ethereal wave'],
             3:['hazy','drift','float','mist'] } },
  { key:'lofi', brainKey:'edm', label:'Lo-Fi Hip-Hop',
    tokens:{ 5:['lo-fi','lofi','lo fi','chillhop','study beats','jazzhop'],
             3:['vinyl crackle','tape warble'] } },
  { key:'house', brainKey:'edm', label:'House',
    tokens:{ 5:['house music','deep house','tech house','techno'],
             3:['four-on-floor','128 bpm'] } },
  { key:'edm', brainKey:'edm', label:'EDM',
    tokens:{ 5:['edm','electronic dance','trance','drum and bass','dnb'],
             3:['drop','build-up','synth'] } },
  // Gospel / Soul / Blues / Jazz ──────────────────────────────────
  { key:'gospel_house', brainKey:'gospel', label:'Gospel-House',
    requires:[['gospel'],['house']],
    tokens:{ 5:['gospel house','gospel-house','soulful house'] } },
  { key:'gospel', brainKey:'gospel', label:'Gospel',
    tokens:{ 5:['gospel','choir','hymn','praise & worship'],
             3:['church','sunday','hallelujah'] } },
  { key:'blues', brainKey:'blues', label:'Blues',
    tokens:{ 5:['blues','delta blues','chicago blues'],
             3:['harmonica','slide guitar','12-bar'] } },
  { key:'jazz', brainKey:'jazz', label:'Jazz',
    tokens:{ 5:['jazz','bebop','hard bop','modal jazz','jazz fusion'],
             3:['saxophone','swing','improv'] } },
  // Latin / World / Reggae ────────────────────────────────────────
  { key:'amapiano', brainKey:'amapiano', label:'Amapiano',
    tokens:{ 5:['amapiano','log drum'] } },
  { key:'afrobeats', brainKey:'afrobeats', label:'Afrobeats',
    tokens:{ 5:['afrobeats','afro-pop','afroswing','naija'] } },
  { key:'reggaeton', brainKey:'reggaeton', label:'Reggaeton',
    tokens:{ 5:['reggaeton','perreo','dembow'] } },
  { key:'cumbia', brainKey:'latin', label:'Cumbia',
    tokens:{ 5:['cumbia','sonidero'] } },
  { key:'bossa_nova', brainKey:'jazz', label:'Bossa Nova',
    tokens:{ 5:['bossa nova','brazilian jazz','mpb'] } },
  { key:'latin', brainKey:'latin', label:'Latin',
    tokens:{ 5:['latin','salsa','bachata','merengue','mariachi'] } },
  { key:'dancehall', brainKey:'dancehall', label:'Dancehall',
    tokens:{ 5:['dancehall','riddim','bashment'] } },
  { key:'reggae', brainKey:'reggae', label:'Reggae',
    tokens:{ 5:['reggae','roots reggae','dub'],
             3:['one drop','kingston','jah'] } },
  // K-Pop, Bedroom Pop ────────────────────────────────────────────
  { key:'kpop', brainKey:'pop', label:'K-Pop',
    tokens:{ 5:['k-pop','kpop','korean pop'] } },
  { key:'bedroom_pop', brainKey:'pop', label:'Bedroom Pop',
    tokens:{ 5:['bedroom pop','lo-fi pop'],
             3:['tape hiss','demo aesthetic'] } },
  { key:'indie_pop', brainKey:'pop', label:'Indie Pop',
    tokens:{ 5:['indie pop','indie-pop','twee'] } },
  { key:'pop', brainKey:'pop', label:'Pop',
    tokens:{ 5:['pop','top 40','mainstream pop'],
             3:['hook','anthem','radio'] } },
];
// Whole-word match: the token may not touch letters or digits on either side.
function hasWholeToken(t, tok) {
  let i = t.indexOf(tok);
  while (i !== -1) {
    const before = i === 0 ? ' ' : t[i - 1];
    const after = (i + tok.length >= t.length) ? ' ' : t[i + tok.length];
    if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) return true;
    i = t.indexOf(tok, i + 1);
  }
  return false;
}

// Sum of weights ({ weight: [tokens] }) for every token present.
function weightedHits(table, hasToken) {
  let s = 0;
  for (const w in table) {
    for (const tok of table[w]) {
      if (hasToken(tok)) s += Number(w);
    }
  }
  return s;
}

function genreScore(g, hasToken) {
  if (g.requires && !g.requires.every(group => group.some(tok => hasToken(tok)))) return 0;
  let s = weightedHits(g.tokens || {}, hasToken) + weightedHits(g.weakAlone || {}, hasToken);
  if (g.antiTokens && g.antiTokens.some(a => hasToken(a))) s *= 0.5;
  return s;
}

// { key, brainKey, label, score, fusion } — fusion is the runner-up when it
// scores 70%+ of the winner and maps to a different brain genre.
function classifyGenre(text) {
  const t = ' ' + String(text || '').toLowerCase() + ' ';
  const hasToken = (tok) => hasWholeToken(t, tok);
  const scores = [];
  for (const g of FLOW_GENRE_TAXONOMY) {
    const s = genreScore(g, hasToken);
    if (s > 0) scores.push({ key: g.key, brainKey: g.brainKey, label: g.label, score: s });
  }
  scores.sort((a, b) => b.score - a.score);
  if (!scores.length) return { brainKey: 'pop', label: 'Pop', key: 'pop', fusion: null };
  const top = scores[0];
  const fusion = scores[1] && scores[1].score >= top.score * 0.7 && scores[1].brainKey !== top.brainKey
    ? scores[1] : null;
  return { ...top, fusion };
}

const MOOD_RULES = [
  [/hope|uplift|inspir|triumph/, 'Hopeful'],
  [/sad|melanchol|grief|sorrow|loss/, 'Melancholic'],
  [/dark|brood|sinister|ominous/, 'Dark'],
  [/angry|rage|defian|rebellious/, 'Defiant'],
  [/calm|peace|tender|gentle/, 'Peaceful'],
  [/nostalg|reflect|wistful/, 'Nostalgic'],
  [/play|fun|joy|euphor/, 'Playful'],
  [/longing|yearn/, 'Longing'],
];

function moodToBrainMood(m) {
  const s = String(m || '').toLowerCase();
  const hit = MOOD_RULES.find(([re]) => re.test(s));
  return hit ? hit[1] : 'Emotional';
}

// Broad parent labels: when the concept only names one of these, Flow picks
// a random subtype for variety.
const BARE_PARENTS = new Set(['Hip-Hop', 'Rock', 'Pop', 'R&B', 'Country', 'Folk', 'EDM', 'Jazz', 'Latin', 'Reggae']);

function randomSubstyle(brainKey, excludeLabel) {
  const subs = FLOW_GENRE_TAXONOMY.filter(g =>
    g.brainKey === brainKey && g.label !== excludeLabel && !g.requires && !BARE_PARENTS.has(g.label));
  return subs.length ? subs[Math.floor(Math.random() * subs.length)].label : '';
}

// Free-text genre → brain genre, for the scorer (first match wins).
const SCORE_GENRE_RULES = [
  [['hip', 'rap', 'trap'], 'hiphop'], [['r&b', 'soul', 'neo'], 'rnb'], [['country'], 'country'],
  [['folk', 'singer', 'acoustic'], 'folk'], [['rock', 'metal', 'punk'], 'rock'],
  [['edm', 'electronic', 'synth', 'hyperpop'], 'edm'], [['blues'], 'blues'], [['jazz'], 'jazz'],
  [['gospel'], 'gospel'], [['reggae'], 'reggae'],
];

function scoreGenreKey(g) {
  const s = String(g || '').toLowerCase();
  const hit = SCORE_GENRE_RULES.find(([words]) => words.some(w => s.includes(w)));
  return hit ? hit[1] : 'pop';
}

module.exports = { FLOW_GENRE_TAXONOMY, BARE_PARENTS, classifyGenre, moodToBrainMood, randomSubstyle, scoreGenreKey };
