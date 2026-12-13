// SONIQ Brain — Mood ad-lib overlays, ad-lib, vocal stack and breath notes. (A part of _brain.js, which exports everything.)
const { RAP_STYLE_ADLIBS } = require('./_brain-rap-adlibs-comedy');
const { ADLIB_BIBLE, EDM_STYLE_ADLIBS, VOCAL_STACK_PROFILES, _normalizeGenreKey } = require('./_brain-adlib-bible');

// ═══════════════════════════════════════════════════════════════════════════
// MOOD_ADLIB_OVERLAYS — vibe-gated ad-lib policy.
// Applies to EVERY genre. The genre profile is the base; the mood overlay
// removes vibe-incompatible ad-libs (e.g. skrrt on a sad Toronto trap track),
// injects mood-appropriate substitutes, and can override density/placement.
// Keys are buckets; the resolver below maps free-text moods → buckets.
// When a mood resolves to NO bucket, the genre profile is emitted unchanged
// (backward-compatible).
// ═══════════════════════════════════════════════════════════════════════════
const MOOD_ADLIB_OVERLAYS = {
  sad: {
    ban: ['skrrt','skrrrt','skrt','let\'s go','woo','bands','yessir','throw your hands up',
          'demon time','grrah','splash','brr','brrap','opps','gang','no cap','slide',
          'yee','yeee','whoop whoop','hella','go dumb','ghost ride','thizzin','turf',
          'oi','bruv','fam','innit','hallelujah','amen','glory','yes lord','jah','irie',
          'woohoo','yay','¡fuego!','¡vamos!','¡dale!','¡wepa!','¡eso!','dale','wepa','olé',
          'one love','let it light up','it\'s on','ride out','up!','ayy!','let\'s go!','what it is',
          'check it','c\'mon son','one-two','aiyyo','ya don\'t stop','word up','def','fresh'],
    add: ['mmm','oh','ahh','hmm','sigh'],
    densityOverride: 'minimal — 1-2 moments per song, end-of-phrase only',
    placementOverride: 'end of phrases as exhales; never bar-end punctuation; outro fades to silence',
    toneNote: 'The vibe is grief, not celebration — every ad-lib must read as an involuntary breath, not a performative shout.',
  },
  melancholy: {
    ban: ['skrrt','skrrrt','skrt','let\'s go','woo','bands','yessir','hella','demon time',
          'grrah','splash','brr','opps','gang','woohoo','yay','hallelujah','glory','amen',
          'one love','¡fuego!','¡vamos!','¡dale!','dale','wepa','yee','yeee','whoop whoop'],
    add: ['mmm','oh','hmm'],
    densityOverride: 'low — sparse, reflective',
    placementOverride: 'between phrases as breath, never as punctuation',
    toneNote: 'Wistful, not loud. Ad-libs are unspoken thoughts surfacing — restraint is the texture.',
  },
  romantic: {
    ban: ['skrrt','skrrrt','skrt','oi','bruv','brr','brrap','grrah','demon time','opps','gang',
          'splash','no cap','yee','whoop whoop','hella','go dumb','let\'s go','bands',
          'screamed','shouted','feedback noise','grr','ahhh','yay','woohoo'],
    add: ['mmm','ah','ooh','baby','oh'],
    densityOverride: 'low-medium — intimate, never showy',
    placementOverride: 'breath between lines, post-chorus sigh, outro vamp soft',
    toneNote: 'Sensual restraint. No hype tags. Every ad-lib reads like a held breath, not a crowd cue.',
  },
  sensual: {
    ban: ['skrrt','let\'s go','woo','bands','oi','brr','gang','opps','demon time','grrah',
          'splash','hella','¡fuego!','¡vamos!','hallelujah','glory','amen','yay','woohoo'],
    add: ['mmm','ooh','ah','baby'],
    densityOverride: 'low-medium — slow burn',
    placementOverride: 'end-of-line exhale, bridge build, outro vamp',
    toneNote: 'Smoke and silk. Every ad-lib slows the line down rather than accenting it.',
  },
  angry: {
    ban: ['la-la-la','na-na-na','do-do-do','woohoo','yay','baby','mmm baby','ooh-ah-yeah',
          'one love','irie','bless','la-la','sweet','tender'],
    add: ['grrah','ahhh','huh','go!','yeah!'],
    densityOverride: 'high — aggressive punctuation',
    placementOverride: 'bar-end punctuation, breakdown shouts, drop entry',
    toneNote: 'Coiled menace or open rage. Ad-libs are exhaled threats, not party calls.',
  },
  dark: {
    ban: ['la-la-la','na-na-na','do-do-do','woohoo','yay','hallelujah','amen','glory',
          'one love','bless','baby','ooh-ah-yeah','la-la','irie','sweet'],
    add: ['ahhh','grr','huh','(whispered)','(pitched down)'],
    densityOverride: 'low — menacing, sparse',
    placementOverride: 'bar-end punctuation, breakdown entry, never outro singalong',
    toneNote: 'Cold, low, deliberate. No light textures — ad-libs are shadow not gloss.',
  },
  hype: {
    ban: [],
    add: ['woo!','let\'s go!','ayy!','yeah!'],
    densityOverride: 'maximum — every 2 bars, pre-drop, drop, post-drop',
    placementOverride: 'every section, especially drop entries and outro chants',
    toneNote: 'Maximum density permitted — the song wants the crowd response baked in.',
  },
  party: {
    ban: ['mmm','sigh','(whispered)','hmm','la-la-la'],
    add: ['woo!','let\'s go!','¡dale!','ayy!'],
    densityOverride: 'high',
    placementOverride: 'pre-chorus lift, post-chorus crowd release, outro vamp',
    toneNote: 'Communal energy. Ad-libs are crowd ignitors — no intimate textures.',
  },
  triumphant: {
    ban: ['sigh','(whispered)','mmm','ahh'],
    add: ['hallelujah','glory','yes!','yeah!','woo!'],
    densityOverride: 'maximum on the final chorus + outro',
    placementOverride: 'final chorus climax, outro extended vamp',
    toneNote: 'Earned victory. Ad-libs are the choir behind the win — go big, never small.',
  },
  reflective: {
    ban: ['skrrt','skrrrt','let\'s go','woo','hella','brr','gang','demon time','opps','¡fuego!',
          'yay','woohoo','whoop whoop','splash','yee','yeee','bands'],
    add: ['mmm','oh','hmm'],
    densityOverride: 'low',
    placementOverride: 'bridge build, between phrases as inner monologue',
    toneNote: 'The song is thinking out loud. No hype tags — the ad-libs are subliminal.',
  },
  vulnerable: {
    ban: ['skrrt','let\'s go','woo','bands','oi','brr','gang','demon time','opps','grrah',
          'splash','hella','¡fuego!','¡vamos!','yay','woohoo','hallelujah'],
    add: ['mmm','oh','sigh','hmm'],
    densityOverride: 'minimal',
    placementOverride: 'between phrases, outro fade',
    toneNote: 'Confessional. Ad-libs are the cracks in the voice — never bravado.',
  },
  solemn: {
    ban: ['skrrt','skrrrt','skrt','let\'s go','woo','bands','yessir','demon time','grrah',
          'splash','brr','opps','gang','no cap','slide','yee','whoop whoop','hella','go dumb',
          'woohoo','yay','hallelujah','amen','glory','one love','¡fuego!','¡vamos!','¡dale!',
          'dale','wepa','la-la-la','na-na-na','baby','mmm','ooh','ah','ahh','sigh','hmm','huh','yeah!'],
    add: [],
    densityOverride: 'none — zero ad-libs; this song carries no background interjections at all',
    placementOverride: 'do not place any ad-libs; leave the vocal completely bare',
    toneNote: 'Reverent and grave. The absence of ad-libs IS the texture — silence holds the weight.',
  },
  playful: {
    ban: ['hallelujah','amen','glory','yes lord','grrah','demon time','opps','brr','skrrt',
          'screamed','feedback noise'],
    add: ['yay','woohoo','la-la-la','na-na-na'],
    densityOverride: 'high — light',
    placementOverride: 'post-chorus singalong, outro group chant',
    toneNote: 'Buoyant. Ad-libs are jokes between friends — no solemn or aggressive textures.',
  },
  nostalgic: {
    ban: ['skrrt','let\'s go','woo','bands','demon time','opps','grrah','hella','¡fuego!',
          'whoop whoop','yay','woohoo'],
    add: ['mmm','oh','la-la-la','hmm'],
    densityOverride: 'low-medium',
    placementOverride: 'verse story turns, bridge build, outro fade',
    toneNote: 'Looking back through warm glass. Ad-libs are softly remembered, never shouted.',
  },
  anxious: {
    ban: ['woo','let\'s go','yay','woohoo','hallelujah','glory','la-la-la','baby','sweet',
          'one love','irie'],
    add: ['huh','(breath)','hmm','ahh'],
    densityOverride: 'medium — uneven, restless',
    placementOverride: 'mid-line interruptions, off-beat punctuation, breath cuts',
    toneNote: 'Held tension. Ad-libs read as nervous tics — short, clipped, unresolved.',
  },
  defiant: {
    ban: ['mmm','sigh','baby','la-la-la','na-na-na','la-la','sweet','tender'],
    add: ['yeah!','huh','grrah','let\'s go!'],
    densityOverride: 'high',
    placementOverride: 'bar-end punctuation, drop entry, breakdown',
    toneNote: 'Defiance is loud and concentrated — no soft textures, every ad-lib stakes ground.',
  },
};

// Mood-bucket resolver. Accepts free-text mood from any UI/path (single mood,
// "+" or "/" joined moods, or null). Returns the array of bucket keys that
// apply — multiple buckets can stack (e.g. "dark hype" → ['dark','hype'];
// later buckets override earlier on conflicts).
const _MOOD_BUCKET_KEYWORDS = {
  sad:         ['sad','heartbreak','heartbroken','grief','grieving','mourning','lonely','crying','tears','blue','sorrow','depress','depression','despair','hopeless','mournful'],
  solemn:      ['solemn','reverent','funeral','funereal','eulogy','requiem','memorial','dirge','elegy','sombre','somber'],
  melancholy:  ['melancholy','melancholic','wistful','pensive','bittersweet','rueful','yearning'],
  romantic:    ['romantic','love','loving','tender','affectionate','devoted','adoring','smitten','infatuated'],
  sensual:     ['sensual','sultry','seductive','sexy','smoky','smooth','bedroom','intimate'],
  angry:       ['angry','anger','furious','rage','enraged','hostile','vindictive','wrathful','livid','pissed'],
  dark:        ['dark','sinister','menacing','ominous','evil','demonic','villain','grim','bleak','haunted','shadow','phonk'],
  hype:        ['hype','hyped','pumped','amped','turnt','energetic','energy','high-energy','rowdy','wild'],
  party:       ['party','club','dance','festive','celebratory','celebration','turnup','turn up','festival'],
  triumphant:  ['triumphant','victorious','victory','anthemic','epic','heroic','stadium','transcendent','glory','soaring'],
  reflective:  ['reflective','introspective','contemplative','thoughtful','meditative','philosophical','conscious','pondering'],
  vulnerable:  ['vulnerable','exposed','raw','fragile','tender','confessional','intimate-vulnerable','aching'],
  playful:     ['playful','fun','silly','goofy','quirky','whimsical','cheeky','mischievous','lighthearted','upbeat','joyful','happy','cheerful'],
  nostalgic:   ['nostalgic','nostalgia','wistful-nostalgic','retro-feeling','remembering','reminiscent','throwback-feeling'],
  anxious:     ['anxious','anxiety','nervous','paranoid','uneasy','tense','restless','jittery','panicked','dread'],
  defiant:     ['defiant','rebellious','fierce','unapologetic','bold','assertive','confrontational','combative'],
};
function _classifyMoodBuckets(moodStr) {
  if (!moodStr || typeof moodStr !== 'string') return [];
  const lower = moodStr.toLowerCase();
  const hits = new Set();
  for (const [bucket, keywords] of Object.entries(_MOOD_BUCKET_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) hits.add(bucket);
  }
  // "dark hype" should keep both — but if both sad and hype hit, sad wins
  // (a sad song can't simultaneously max-density crowd-chant). Resolve the
  // most common conflict pair here; leave other coexistences (dark + hype,
  // angry + defiant, romantic + sensual) intact.
  if (hits.has('sad') && hits.has('hype')) hits.delete('hype');
  if (hits.has('vulnerable') && hits.has('hype')) hits.delete('hype');
  if (hits.has('melancholy') && hits.has('party')) hits.delete('party');
  return Array.from(hits);
}

// Compose the active mood overlay by merging buckets in order. Later buckets
// override densityOverride / placementOverride; bans + adds union together.
function _composeMoodOverlay(buckets) {
  if (!buckets || !buckets.length) return null;
  const banSet = new Set();
  const addSet = new Set();
  let density = null, placement = null;
  const toneNotes = [];
  for (const b of buckets) {
    const o = MOOD_ADLIB_OVERLAYS[b];
    if (!o) continue;
    (o.ban || []).forEach(x => banSet.add(x.toLowerCase()));
    (o.add || []).forEach(x => addSet.add(x));
    if (o.densityOverride)   density   = o.densityOverride;
    if (o.placementOverride) placement = o.placementOverride;
    if (o.toneNote) toneNotes.push(o.toneNote);
  }
  return {
    ban: Array.from(banSet),
    add: Array.from(addSet),
    density,
    placement,
    toneNote: toneNotes.join(' '),
    buckets,
  };
}

// Ad-lib pool = genre base sounds + substyle-specific ad-libs.
function _adlibBasePool(a, substyle) {
  // Pool = genre base sounds + (optional) substyle-specific ad-libs from
  // RAP_STYLE_ADLIBS. The substyle bank covers Trap (skrrt etc.), Drill,
  // Boom Bap, UK Drill, Hyphy, Bay Area, Down South, Phonk, Memphis, etc.
  // It applies wherever the substyle label is recognized — works for all
  // genres that map into RAP_STYLE_ADLIBS via hiphop substyles.
  let pool = Array.from(a.sounds);
  const substyleBank = (substyle && typeof substyle === 'string')
    ? ((typeof RAP_STYLE_ADLIBS === 'object' && RAP_STYLE_ADLIBS[substyle])
        || EDM_STYLE_ADLIBS[substyle] || null)
    : null;
  if (Array.isArray(substyleBank)) {
    for (const s of substyleBank) {
      if (!pool.some(p => p.toLowerCase() === String(s).toLowerCase())) pool.push(s);
    }
  }
  return pool;
}

// Mood gate — universal across every genre: drop banned sounds, prepend mood adds.
function _adlibMoodGate(pool, mood) {
  const buckets = _classifyMoodBuckets(mood);
  const overlay = _composeMoodOverlay(buckets);
  let banned = [];
  if (overlay) {
    // Filter: drop any pool entry whose normalized form contains a banned
    // substring. Banned tokens are stored lowercased and stripped of parens.
    const norm = s => String(s).toLowerCase().replace(/[()]/g, '').trim();
    const isBanned = s => {
      const n = norm(s);
      return overlay.ban.some(b => n === b || n.includes(b));
    };
    banned = pool.filter(isBanned);
    pool = pool.filter(s => !isBanned(s));
    // Prepend mood-add sounds (de-duped, capped so the pool stays usable).
    for (let i = overlay.add.length - 1; i >= 0; i--) {
      const s = overlay.add[i];
      if (!pool.some(p => p.toLowerCase() === s.toLowerCase())) pool.unshift(s);
    }
  }
  return { pool, overlay, banned };
}

function _adlibPoolForMood(c) {
  const { a, substyle, mood } = c;
  return _adlibMoodGate(_adlibBasePool(a, substyle), mood);
}


function _adlibDensityAndTone(c) {
  const { a, overlay, pool, banned } = c;

  let density     = (overlay && overlay.density)   || a.density;
  const placement = (overlay && overlay.placement) || a.placement;
  // Translate a bare abstract density word ('high'/'medium'/…) into an
  // enforceable cadence. Overlay densities already carry their own "— every N
  // bars" tail and won't exact-match a key, so only bare genre words expand.
  const DENSITY_CADENCE = {
    'maximum':    'an ad-lib on essentially every bar — wall-to-wall background energy',
    'high':       'an ad-lib roughly every 2nd bar, plus every bar-end and section transition',
    'medium':     'an ad-lib roughly every 4th bar — mostly bar-ends, post-chorus, and lifts',
    'low-medium': 'one ad-lib every 4–8 bars — phrase-ends and section seams only',
    'low':        'one ad-lib every 8 bars or so — sparse, between phrases as breath',
    'minimal':    'only 1–2 ad-libs in the WHOLE song — end-of-phrase exhales, nothing else',
  };
  const _densKey = String(density).trim().toLowerCase();
  if (DENSITY_CADENCE[_densKey]) density = `${density} (${DENSITY_CADENCE[_densKey]})`;
  // Strip any parens already on a sound token before re-wrapping, so tokens that
  // ship pre-wrapped (comedy/parody/tvmusical/electronic FX) don't double-up.
  const sounds = pool.slice(0, 6).map(s => `(${String(s).replace(/^\(+|\)+$/g, '').trim()})`).join(' ');
  const banLine = (overlay && banned.length)
    ? `\nMOOD GATE — DO NOT USE (vibe-incompatible for this song): ${banned.map(s => `(${s})`).join(' ')}`
    : '';
  const toneLine = (overlay && overlay.toneNote)
    ? `\nVibe tone: ${overlay.toneNote}`
    : '';
  return { density, placement, sounds, banLine, toneLine };
}

function _adlibMoodBucketLine(c) {
  const { overlay } = c;
  const bucketLine = (overlay && overlay.buckets.length)
    ? `\nResolved mood buckets: ${overlay.buckets.join(', ')}`
    : '';
  return { bucketLine };
}

function buildAdlibNote(genre, mood, substyle, opts) {
  const a = ADLIB_BIBLE[_normalizeGenreKey(genre)];
  if (!a) return '';

  // Explicit off-switch, honored end-to-end. Callers pass { suppress:true }
  // (e.g. a vocal-descriptor profile carrying a 'no ad-libs' negative); a mood
  // that resolves to the 'solemn' near-zero tier also forces silence. Emit an
  // affirmative ban so the model doesn't improvise ad-libs into the gap.
  const suppress = !!(opts && opts.suppress) || _classifyMoodBuckets(mood).includes('solemn');
  if (suppress) {
    return `\n\nAD-LIBS: NONE. This song uses ZERO ad-libs — do not place any (parenthetical) interjections, background shouts, vocables, or crowd chants anywhere. The bare vocal is intentional.`;
  }
  const c = { genre, mood, substyle, opts, a };
  Object.assign(c, _adlibPoolForMood(c));
  Object.assign(c, _adlibDensityAndTone(c));
  Object.assign(c, _adlibMoodBucketLine(c));
  const { density, placement, sounds, banLine, toneLine, bucketLine } = c;
  return `\n\nAD-LIBS (Suno parentheses syntax — use throughout):
Sounds: ${sounds} — ${placement}
(Map any "drop"/"breakdown"/"pre-drop"/"post-drop" placement to the nearest real section tag this song uses — [Chorus] entry, [Bridge], or [Outro].)
Density: ${density}
Example: ${a.example}
Outro: ${a.outro}${bucketLine}${toneLine}${banLine}
Variety: Rotate through the sound pool — never repeat the same ad-lib more than twice in a row, and use at least 3 distinct ad-libs across any 8-bar span. Save the highest-energy tag for section peaks, not every bar.
Homage, not costume: these vernacular ad-libs are a NOD to the lineage, not a costume worn on every line. Never turn an artist's signature into a recurring tag — a Memphis / Phonk cut does not need "triple six" chants to sound Memphis, and no style needs "you dig" (or any single filler) on repeat. Use the flavor sparingly and let plenty of lines breathe with no ad-lib at all.
Rule: Parentheses = background layer. Same line = rhythmic pocket. Separate line = spotlight moment.`;
}

function buildVocalStackNote(genre) {
  const v = VOCAL_STACK_PROFILES[_normalizeGenreKey(genre)];
  if (!v) return '';
  return `\n\nVOCAL STACKING (DIRECTOR NOTE):
Verse: ${v.verse} | Chorus: ${v.chorus} | Final Chorus: ${v.finalChorus}
Method: ${v.method}`;
}

// Length budget — single source of truth for the 4 length tiers the UI emits.
// Drives BOTH the section count guidance and the character budget shown to the
// LLM. The 4900-char ceiling is fixed (Suno's hard 5000 cap minus 100-char
// safety margin); each tier picks a target band BELOW that ceiling so shorter
// songs come out shorter and longer songs use more of the budget.
const LENGTH_BUDGETS = {
  short:    { label: 'Short',    mins: '~2 min',  chars: '1800–2500',
    blueprint: '2 verses · 2 choruses · NO bridge · intro/outro optional and short. ~4-5 sections total.' },
  medium:   { label: 'Medium',   mins: '~3 min',  chars: '2800–3600',
    blueprint: '2 verses · 3 choruses · 1 bridge · intro/outro optional. ~6-7 sections total.' },
  long:     { label: 'Long',     mins: '~4 min',  chars: '3600–4400',
    blueprint: '3 verses · 3-4 choruses · 1 full bridge · 1 intro + 1 outro. ~8-9 sections total.' },
  extended: { label: 'Extended', mins: '~5+ min', chars: '4400–4900',
    blueprint: '4 verses · 4-5 choruses · 1-2 bridges · intro + interlude + outro · optional beat-switch movement. ~11+ sections total. NEVER cross 4900 chars.' },
};
// The length tier drives the SECTION COUNT — a concrete structural instruction
// the model honours reliably — not just a character budget, which the model
// self-counts and ignores. Without this, every tier converged on the model's
// default ~3-min section count and the length pill did nothing.
function buildLengthBudgetNote(length) {
  const key = LENGTH_BUDGETS[length] ? length : 'medium';
  const b = LENGTH_BUDGETS[key];
  // Parse the band ("2800–3600") so we can name the minimum and target.
  const m = String(b.chars).match(/(\d+)\D+(\d+)/);
  const minChars = m ? m[1] : '2800';
  const maxChars = m ? m[2] : '3600';
  return `\n\n📏 LENGTH TARGET — ${b.label.toUpperCase()} (${b.mins}) — this is the AUTHORITY on song scale:
• SECTION BLUEPRINT — write EXACTLY this many sections: ${b.blueprint}
• This OVERRIDES the section count implied by the "Structure:" line above. Keep that line's arrangement SHAPE and section ORDER, but scale the COUNT of verses/choruses/bridges to match this blueprint. The user picked ${b.label} on purpose — a song that lands on the same section count regardless of tier has ignored this control.
• CHAR BAND: aim ${minChars}–${maxChars} chars of lyrics (everything between the LYRICS: and SONG PROMPT: headers). ${minChars} is the floor — under it reads half-finished.
• UNDER-BUDGET FIX: if you finished short, you dropped a section from the blueprint — add the missing verse/chorus/bridge. Do NOT pad existing sections with filler lines.
• OVER-BUDGET FIX: only if past ${maxChars} chars — trim the outro and middle chorus repeats, never drop a blueprint section.
• Suno truncates at 5000 chars — never exceed 4900.`;
}

module.exports = { buildAdlibNote, buildVocalStackNote, LENGTH_BUDGETS, buildLengthBudgetNote };
