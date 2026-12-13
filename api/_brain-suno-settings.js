// SONIQ Brain — Suno generation settings and v6 edit directives. (A part of _brain.js, which exports everything.)
const { selectVocalDescriptors } = require('./_vocal-descriptors');
const { sanitizeInput } = require('./_brain-brackets-utils');
const { AGGRESSION_SUNO_MODIFIERS, LYRIC_TIER_SUNO_MODIFIERS } = require('./_brain-production-kb');
const { _wantsAutotune, _wantsSungHook } = require('./_brain-song-helpers');

// ============ SUNO GENERATION SETTINGS SYSTEM ============
// Per-song recommended values for Suno's Advanced Mode controls. Updated for
// the v6 model generation (2026-09-09), which added a third slider and a
// spend toggle on top of the two knobs this system already drove:
//   • Weirdness  (0-100%) — experimental / safe balance
//   • Style Influence (0-100%) — genre lock / drift balance
//   • Variety (v6, NEW) — pinned to 0 by us, see SUNO_VARIETY_LOCK below
//   • Max Mode (v6, NEW) — extra spend for longer / higher-fidelity takes
//   • Exclude Styles — negative prompt, what to keep out
// Studio-plan only. Free users see a masked placeholder with upgrade CTA.
// Phase 2 (learning loop) blends community + user-specific signals in via
// the optional `userLearning` parameter — see api/suno-feedback.js.

const SUNO_GEN_SETTINGS_BASE = {
  pop:       { weirdness: 25, styleInfluence: 70, exclude: ['auto-tune distortion','trap hi-hats unless noted','screamo vocals','excessive 808s','low-fi noise'] },
  rock:      { weirdness: 35, styleInfluence: 75, exclude: ['auto-tune pop vocal','trap hi-hats','modern pop production','EDM drops','country steel'] },
  altrock:   { weirdness: 50, styleInfluence: 70, exclude: ['auto-tune pop vocal','country twang','trap hi-hats','gospel choir','orchestral bombast'] },
  country:   { weirdness: 20, styleInfluence: 85, exclude: ['auto-tune distortion','trap hi-hats','drill drums','electronic dance drops','screamo'] },
  hiphop:    { weirdness: 45, styleInfluence: 75, exclude: ['rock guitar solos','country steel','orchestral lead','musical theater vocal','folk acoustic'] },
  rap:       { weirdness: 45, styleInfluence: 75, exclude: ['rock guitar solos','country steel','orchestral lead','musical theater vocal','folk acoustic'] },
  rnb:       { weirdness: 30, styleInfluence: 80, exclude: ['trap hi-hats unless specified','rock distortion','country twang','screamo'] },
  neosoul:   { weirdness: 40, styleInfluence: 75, exclude: ['auto-tune distortion','trap hi-hats','country twang','rock distortion','EDM drops'] },
  gospel:    { weirdness: 20, styleInfluence: 85, exclude: ['profanity','sexual content','trap hi-hats','rock distortion','secular slang','drill drums'] },
  kpop:      { weirdness: 40, styleInfluence: 90, exclude: ['country instrumentation','blues harmonica','americana','folk acoustic','gospel choir unless specified'] },
  reggaeton: { weirdness: 35, styleInfluence: 90, exclude: ['country steel','rock distortion','gospel choir','indie folk','orchestral ballad'] },
  afrobeats: { weirdness: 40, styleInfluence: 85, exclude: ['country twang','rock distortion','drill drums','orchestral bombast','screamo'] },
  edm:       { weirdness: 50, styleInfluence: 75, exclude: ['country instrumentation','acoustic ballad','gospel choir unless specified','rap hi-hats unless specified'] },
  latin:     { weirdness: 35, styleInfluence: 85, exclude: ['country steel','rock distortion','drill drums','gospel choir','EDM drops'] },
  blues:     { weirdness: 30, styleInfluence: 80, exclude: ['auto-tune','trap hi-hats','modern pop production','EDM drops','orchestral bombast'] },
  jazz:      { weirdness: 45, styleInfluence: 75, exclude: ['auto-tune','trap hi-hats','modern pop production','EDM drops','rock distortion','screamo'] },
  folk:      { weirdness: 30, styleInfluence: 75, exclude: ['auto-tune','trap hi-hats','EDM drops','modern pop production','orchestral bombast','screamo'] },
  indie:     { weirdness: 55, styleInfluence: 65, exclude: ['auto-tune pop vocal','trap hi-hats','drill drums','country twang','orchestral bombast'] },
  punk:      { weirdness: 45, styleInfluence: 80, exclude: ['auto-tune','trap hi-hats','gospel choir','EDM drops','orchestral bombast','country twang'] },
  reggae:    { weirdness: 30, styleInfluence: 85, exclude: ['country steel','rock distortion','EDM drops','drill drums','screamo'] },
  comedy:    { weirdness: 70, styleInfluence: 55, exclude: ['generic pop production','radio-polish mix','overly serious production'] },
  parody:    { weirdness: 65, styleInfluence: 50, exclude: ['generic pop production','derivative production'] },
  tvmusical: { weirdness: 35, styleInfluence: 80, exclude: ['auto-tune','trap hi-hats','rap verses unless in-character','EDM drops','screamo'] },
  children:  { weirdness: 20, styleInfluence: 75, exclude: ['profanity','sexual content','drugs','violence','dark themes','trap hi-hats','screamo','menacing tone'] },
  funk:      { weirdness: 35, styleInfluence: 80, exclude: ['auto-tune distortion','trap hi-hats','EDM drops','screamo','country twang'] },
  soul:      { weirdness: 30, styleInfluence: 80, exclude: ['auto-tune distortion','trap hi-hats','EDM drops','screamo','country twang'] },
  brazilian: { weirdness: 35, styleInfluence: 85, exclude: ['auto-tune distortion','trap hi-hats','EDM drops','rock distortion','screamo'] },
  amapiano:  { weirdness: 40, styleInfluence: 85, exclude: ['country steel','rock distortion','drill drums','screamo','orchestral bombast'] },
  dancehall: { weirdness: 35, styleInfluence: 85, exclude: ['country steel','rock distortion','EDM drops','drill drums','screamo'] },
  bollywood: { weirdness: 35, styleInfluence: 85, exclude: ['auto-tune distortion','trap hi-hats','rock distortion','drill drums','screamo'] },
  arabesque: { weirdness: 35, styleInfluence: 85, exclude: ['auto-tune distortion','trap hi-hats','EDM drops','rock distortion','screamo'] },
  mandopop:  { weirdness: 35, styleInfluence: 90, exclude: ['country instrumentation','blues harmonica','folk acoustic','rock distortion','screamo'] },
};

// Mood / mode modifiers — applied on top of base via word-boundary match.
// Positive weirdness = more experimental. Positive styleInfluence = more genre-lock.
const MOOD_SUNO_MODIFIERS = {
  experimental:{ weirdness:+15, styleInfluence:-10 },
  surreal:     { weirdness:+25, styleInfluence:-15 },
  absurd:      { weirdness:+20, styleInfluence:-15 },
  playful:     { weirdness:+10, styleInfluence:-5  },
  ironic:      { weirdness:+15, styleInfluence:-5  },
  sardonic:    { weirdness:+15, styleInfluence:0   },
  chaotic:     { weirdness:+20, styleInfluence:-10 },
  frantic:     { weirdness:+15, styleInfluence:-5  },
  urgent:      { weirdness:+10, styleInfluence:+5  },
  manic:       { weirdness:+20, styleInfluence:-10 },
  cinematic:   { weirdness:+10, styleInfluence:+5  },
  epic:        { weirdness:+5,  styleInfluence:+10 },
  anthemic:    { weirdness:-5,  styleInfluence:+10 },
  radio:       { weirdness:-15, styleInfluence:+10 },
  commercial:  { weirdness:-20, styleInfluence:+10 },
  intimate:    { weirdness:-5,  styleInfluence:0   },
  vulnerable:  { weirdness:-5,  styleInfluence:0   },
  confessional:{ weirdness:-5,  styleInfluence:0   },
  nostalgic:   { weirdness:0,   styleInfluence:+5  },
  romantic:    { weirdness:-5,  styleInfluence:+5  },
  melancholic: { weirdness:+5,  styleInfluence:0   },
  sad:         { weirdness:0,   styleInfluence:0   },
  hopeful:     { weirdness:-5,  styleInfluence:+5  },
  defiant:     { weirdness:+5,  styleInfluence:0   },
  angry:       { weirdness:+10, styleInfluence:+5  },
  aggressive:  { weirdness:+10, styleInfluence:+5  },
  dark:        { weirdness:+10, styleInfluence:0   },
  dreamy:      { weirdness:+15, styleInfluence:-5  },
  ethereal:    { weirdness:+15, styleInfluence:-5  },
  hype:        { weirdness:+5,  styleInfluence:+10 },
  celebratory: { weirdness:+5,  styleInfluence:+5  }
};

// Structure modifiers — certain architectures want more sonic experimentation
const STRUCTURE_SUNO_MODIFIERS = {
  gear_shift_escalation: { weirdness:+10, styleInfluence:0 },
  hiphop_storytelling_24:{ weirdness:+5,  styleInfluence:0 },
  hiphop_beatswitch:     { weirdness:+15, styleInfluence:-5 },
  story_in_medias_res:   { weirdness:+5,  styleInfluence:0 },
  story_flashback:       { weirdness:+5,  styleInfluence:0 },
  story_reverse_chrono:  { weirdness:+10, styleInfluence:0 },
  viral:                 { weirdness:-10, styleInfluence:+5 }
};

// Core formula. Blends base + mood + structure + optional learning overlay.
// `userLearning` shape: { sampleSize, avgWeirdness, avgStyleInfluence, excludeHits }
// When sampleSize >= 3, learning overlays with weight = min(0.5, sampleSize/20).
// ── v6 VARIETY LOCK ────────────────────────────────────────────────────
// Suno v6 added a "Variety" slider that is ON by default. Per Suno's own v6
// FAQ it "is designed to introduce variety in your outputs by adjusting and
// updating your style prompts", and dropping it to 0 is what "retains full
// control of your style tags".
//
// That is a direct threat to what this engine produces. Every GENRE_BIBLE
// entry carries a hand-written `Suno style: "..."` string, substyles add a
// Suno lock on top, and buildSunoSettings emits a curated Exclude list. Left
// at its default, v6 paraphrases all of it before generating.
//
// We pin it to 0 everywhere and do NOT expose it per genre, because SONIQ
// already owns a precise exploration lever: `weirdness`. Weirdness widens the
// output without corrupting the style prompt; Variety widens it BY corrupting
// the style prompt. Use the knob that keeps the brief intact.
const SUNO_VARIETY_LOCK = 0;
const SUNO_VARIETY_REASON = 'v6 rewrites your style prompt when Variety is above 0 — keep it at 0 so the engineered style string, substyle lock and exclude list survive intact. Use Weirdness to explore instead.';

// ── v6 MAX MODE ────────────────────────────────────────────────────────
// Suno recommends Max Mode for songs over two minutes, for covers needing
// fidelity, for style transfers, and for vocal consistency across a track.
// It costs extra credits, so this is surfaced as a recommendation with a
// reason rather than an instruction.
const MAX_MODE_LENGTHS = new Set(['medium', 'long', 'extended']);

// ── v6 MODEL ROUTING ───────────────────────────────────────────────────
// v6 is "reliable, precise, consistently polished"; v6-wild is "less
// predictable and more varied, producing unexpected, textured and ambitious
// results"; v6-mini is the faster model available on every plan. That split
// is the same precision-vs-exploration axis this engine already scores with
// weirdness and lyricTier, so we route on the values we have already resolved
// rather than adding another dial.
function _routeV6Model(weirdness, lyricTier) {
  const tier = String(lyricTier || '').toLowerCase();
  const wild = weirdness >= 55 || tier === 'archival' || (tier === 'conscious' && weirdness >= 45);
  if (wild) {
    return { recommended: 'v6-wild', alt: 'v6',
      reason: 'This song is scored toward the experimental end (weirdness ' + weirdness + '%' + (tier ? ', ' + tier + ' tier' : '') + '), which is what v6-wild is built for. Use v6 instead if you want a safer, more polished take.' };
  }
  return { recommended: 'v6', alt: 'v6-wild',
    reason: 'This song wants precision over surprise (weirdness ' + weirdness + '%' + (tier ? ', ' + tier + ' tier' : '') + '), which is v6\'s strength. Reach for v6-wild only if the takes come back too safe.' };
}

// ── v6 SECTION EDITING ─────────────────────────────────────────────────
// v6 accepts natural-language edits against one section of an existing song
// ("change the chorus so it's sung by a gospel choir") without regenerating
// the track. buildEditPrompt still rewrites LYRICS — that is a different job.
// This emits the paste-ready production instruction to sit alongside it.
function buildV6EditDirective(opts) {
  opts = opts || {};
  const section = sanitizeInput(opts.section || '', 40).trim();
  const instruction = sanitizeInput(opts.instruction || '', 300).trim().replace(/[.\s]+$/, '');
  if (!section || !instruction) return null;
  const lead = /^(make|change|turn|add|remove|strip|swap|give|drop|bring|cut|slow|speed|re)/i.test(instruction)
    ? instruction.charAt(0).toLowerCase() + instruction.slice(1)
    : 'make it ' + instruction;
  return {
    directive: 'In the ' + section + ', ' + lead + '. Leave every other section exactly as it is.',
    note: 'Paste this into v6\'s section edit rather than regenerating — it preserves the rest of the take.'
  };
}

// Per-variant v6 transform. The existing VARIANT_PROMPTS rewrite LYRICS for a
// variant; these are the matching production instructions for v6, so a variant
// can be applied to an existing track instead of generated from scratch.
const V6_VARIANT_DIRECTIVES = {
  dj_remix:       'Rework this as a club remix in the club lane that fits it best (afro house, UK garage, jersey club, tech house or amapiano). Drums-only 16-bar intro, a vocal-chop post-hook built from the title, a breakdown with the hook line sung alone, a drop, and a 16-bar mixable outro. Keep the lead vocal.',
  acoustic:       'Strip this to one mic: fingerpicked acoustic guitar or felt piano plus the voice, breaths left in, 5-10% slower, no drums or electronics. Keep the melody and lyrics.',
  radio_edit:     'Cut this to a 2:30-3:00 streaming edit: intro under 5 seconds or cold-open on the hook, title heard before 0:30, halve verse 2, bridge 4 lines max, keep the final chorus, clean any explicit words.',
  lofi:           'Rework this as late-night lo-fi: 70-85 BPM, swung unquantized drums, tape wobble and soft vinyl, jazz 7th chords, the vocal pulled back and doubled low, the chorus sung quieter.',
  slowed_reverb:  'Slow this down about 20% with the pitch following, add a long hall reverb, keep the low end warm and the vocal intelligible.',
  sped_up:        'Speed this up 25% with the pitch up 3-4 semitones, brighter drums and an airy vocal. Cold-open on the hook and keep it under 2:15.',
  live_version:   'Make this a live recording: room and crowd presence, looser timing, live kit, the band dropping out for one line, crowd singing the last hook, an ad-libbed moment before the final chorus.',
  trap_remix:     'Flip this into a rap record in the lane that fits (trap, drill or boom bap): 808s and matching drums, the title chopped into the hook, the original vocal melody kept on top.',
  gospel_version: 'Rework this as contemporary gospel/worship: live band, Hammond organ, choir answering the lead on the hook, hand claps, a climbing vamp and a key change into the final chorus.',
  cinematic:      'Rework this as cinematic sync music: strings, piano and low pulses, three stages from intimate to full, a trailer hit before the final chorus, the vocal as the emotional centre.',
  duet:           'Turn this into a duet: add a second vocalist of the opposite gender who sings verse 2 and alternates lines on the chorus, both voices together on the title line.',
  sample_flip:    'Sample the strongest vocal phrase from this song (note its timestamp), chop it into a 1-2 bar loop, pitch and filter it to fit a contrasting new beat, and build a new track around it with the sample as the hook.',
  short_cut:      'Cut a 30-45 second short-form version: open on the hook with no intro, the strongest lines of verse 1, the full hook, and an ending that loops back into the start.'
};

// Exclude-style phrases that would cancel a genre the user blended or grafted in.
const _BLEND_EXCLUDE_CLASH = {
  rock: /rock|guitar|metal|scream|punk/i, altrock: /rock|guitar|scream|grunge/i, metal: /metal|guitar|scream|growl|rock/i, punk: /punk|rock|guitar|scream/i,
  country: /country|steel|twang|banjo/i, folk: /folk|acoustic|banjo/i, ss: /acoustic|folk/i, blues: /blues|guitar/i,
  edm: /edm|electronic|drop|synth/i, gospel: /gospel|choir/i, tvmusical: /musical theater|broadway/i, jazz: /jazz|swing/i,
  hiphop: /trap|808|rap|hip-?hop|drill/i, rnb: /r&b|melisma|auto-?tune/i, latin: /latin|reggaeton|dembow/i, reggaeton: /reggaeton|dembow|latin/i,
  reggae: /reggae|dub/i, afrobeats: /afro/i, kpop: /k-?pop/i, pop: /pop/i,
};
function _sunoBaseSettings(c) {
  const { hookStyle, vocal, blend, graftGenre, graftSection, featuredGuest, genre } = c;
  const _req = { hookStyle, vocal, blend, graftGenre, graftSection, featuredGuest };
  const _clashKeys = [blend && blend.genre2, graftGenre].filter(k => k && k !== genre);
  const _clashes = (e) => _clashKeys.some(k => _BLEND_EXCLUDE_CLASH[k] && _BLEND_EXCLUDE_CLASH[k].test(e));
  const base = SUNO_GEN_SETTINGS_BASE[genre] || SUNO_GEN_SETTINGS_BASE.pop;
  return { _req, _clashes, base };
}

// Per-song Suno "Exclude Styles" value. Insertion order = priority (user
// excludes first so they survive the 10-item cap, then genre defaults, then
// the genre's vocal anti-defaults). Strip any leading "no " — the Exclude
// Styles box already means "exclude these" — lowercase, 40-char clamp.
function _sunoExcludes({ base, userExcludes, _clashes, genre, mood, _req }) {
  const _normEx = (e) => String(e).replace(/^no\s+/i, '').trim().toLowerCase().slice(0, 40);
  const excludes = new Set();
  (Array.isArray(userExcludes) ? userExcludes : []).forEach(e => { const c = _normEx(e); if (c) excludes.add(c); });
  (base.exclude || []).forEach(e => { if (!_clashes(e)) excludes.add(e); });
  try {
    const _vd = selectVocalDescriptors({ genre, mood, autoMode: true, sungHook: _wantsSungHook(_req), allowAutotune: _wantsAutotune(_req) });
    ((_vd && _vd.negative_list) || []).forEach(e => { const c = _normEx(e); if (c && !_clashes(c)) excludes.add(c); });
  } catch (_) { /* vocal resolver optional — genre defaults still carry the exclude */ }
  return excludes;
}

const EXPERIMENTAL_RAP_STYLES = new Set(['cloud-rap','abstract-rap','jazz-rap','mosaic-flow','analog-melodic']);
const LOCKED_RAP_STYLES = new Set(['drill','uk-drill','trap','anthem-rap','hyphy-rap']);

// Rap substyle nudges (hip-hop only — some styles are more experimental).
function _rapStyleMods(genre, rapStyle) {
  if (genre !== 'hiphop' || !rapStyle) return [];
  const mods = [];
  if (EXPERIMENTAL_RAP_STYLES.has(rapStyle)) mods.push({ weirdness: 10, styleInfluence: -5 });
  if (LOCKED_RAP_STYLES.has(rapStyle)) mods.push({ weirdness: -5, styleInfluence: 5 });
  return mods;
}

// Every weirdness / style-influence nudge for this song, in the order applied:
// mood words (word-boundary match), structure, aggression (hip-hop only),
// lyric tier, then rap substyle.
function _sunoModifiers({ mood, structure, genre, aggression, lyricTier, rapStyle }) {
  const mods = [];
  const moodNorm = ' ' + (mood || '').toLowerCase().replace(/[-_]/g,' ').replace(/\s+/g,' ').trim() + ' ';
  for (const [key, mod] of Object.entries(MOOD_SUNO_MODIFIERS)) {
    if (moodNorm.includes(' ' + key + ' ')) mods.push(mod);
  }
  mods.push(STRUCTURE_SUNO_MODIFIERS[structure]);
  if (genre === 'hiphop' && aggression) mods.push(AGGRESSION_SUNO_MODIFIERS[String(aggression).toLowerCase()]);
  if (lyricTier) mods.push(LYRIC_TIER_SUNO_MODIFIERS[String(lyricTier).toLowerCase()]);
  return [...mods.filter(Boolean), ..._rapStyleMods(genre, rapStyle)];
}

// Learning overlay (Phase 2): blend toward the user's own averages once they
// have 3+ rated songs, and add their exclude hits.
function _sunoLearned(weirdness, styleInfluence, userLearning, excludes) {
  if (!(userLearning && typeof userLearning.sampleSize === 'number' && userLearning.sampleSize >= 3)) {
    return { weirdness, styleInfluence, learningApplied: false };
  }
  const w = Math.min(0.5, userLearning.sampleSize / 20);
  if (typeof userLearning.avgWeirdness === 'number') {
    weirdness = Math.round(weirdness * (1 - w) + userLearning.avgWeirdness * w);
  }
  if (typeof userLearning.avgStyleInfluence === 'number') {
    styleInfluence = Math.round(styleInfluence * (1 - w) + userLearning.avgStyleInfluence * w);
  }
  if (Array.isArray(userLearning.excludeHits)) userLearning.excludeHits.forEach(e => excludes.add(e));
  return { weirdness, styleInfluence, learningApplied: true };
}

const clamp100 = (n) => Math.max(0, Math.min(100, Math.round(n)));

function _sunoInfluenceAndExcludes(c) {
  const excludes = _sunoExcludes(c);
  let weirdness = c.base.weirdness;
  let styleInfluence = c.base.styleInfluence;
  for (const mod of _sunoModifiers(c)) {
    weirdness += mod.weirdness;
    styleInfluence += mod.styleInfluence;
  }
  const learned = _sunoLearned(weirdness, styleInfluence, c.userLearning, excludes);
  return { weirdness: clamp100(learned.weirdness), styleInfluence: clamp100(learned.styleInfluence), excludes, learningApplied: learned.learningApplied };
}

function _sunoMaxMode(c) {
  const { length } = c;

  // v6 Max Mode — recommended past the ~2 minute mark (Suno's own guidance),
  // where consistency across a longer take is worth the extra credits.
  const _len = String(length || 'medium').toLowerCase();
  const _maxMode = MAX_MODE_LENGTHS.has(_len);
  return { _maxMode };
}

function _sunoSettingsResult(c) {
  const { userLearning, lyricTier, weirdness, styleInfluence, excludes, learningApplied, _maxMode } = c;
  return {
    weirdness,
    styleInfluence,
    // v6: pinned to 0 so Suno cannot rewrite the style prompt we just built.
    variety: SUNO_VARIETY_LOCK,
    varietyReason: SUNO_VARIETY_REASON,
    maxMode: {
      recommended: _maxMode,
      reason: _maxMode
        ? 'Suno recommends Max Mode past ~2 minutes — it holds vocal consistency across the take. Costs extra credits.'
        : 'Not needed at this length — standard mode is fine for short songs.'
    },
    model: _routeV6Model(weirdness, lyricTier),
    excludeStyles: Array.from(excludes).slice(0, 10),
    learningApplied,
    sampleSize: userLearning?.sampleSize || 0
  };
}

function buildSunoSettings({ genre, substyle, mood, structure, rapStyle, userLearning, aggression, lyricTier, userExcludes, length, hookStyle, vocal, blend, graftGenre, graftSection, featuredGuest }) {
  const c = { genre, substyle, mood, structure, rapStyle, userLearning, aggression, lyricTier, userExcludes, length, hookStyle, vocal, blend, graftGenre, graftSection, featuredGuest };
  Object.assign(c, _sunoBaseSettings(c));
  Object.assign(c, _sunoInfluenceAndExcludes(c));
  Object.assign(c, _sunoMaxMode(c));
  return _sunoSettingsResult(c);
}

module.exports = { SUNO_GEN_SETTINGS_BASE, MOOD_SUNO_MODIFIERS, SUNO_VARIETY_LOCK, SUNO_VARIETY_REASON, buildV6EditDirective, V6_VARIANT_DIRECTIVES, buildSunoSettings };
