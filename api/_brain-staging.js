// SONIQ Brain — Verse-2 escalation, entry-point and setting lenses, staging and continuity. (A part of _brain.js, which exports everything.)
const { pickRandom } = require('./_brain-brackets-utils');
const { pickWeighted } = require('./_brain-prism-dials');

// ═══════════════════════════════════════════════════════════════════════════
// VERSE 2 ESCALATION ARCHETYPES — Verse 2 must do more than repeat Verse 1
// ═══════════════════════════════════════════════════════════════════════════

const VERSE2_ARCHETYPES = [
  { name: 'Consequence', rule: 'Verse 2 shows what happened AFTER Verse 1. Same character, later in time, changed circumstances. The hook now means something different because of what verse 2 revealed.' },
  { name: 'The Other Side', rule: 'Verse 2 gives the opposing perspective — different character, contradicting version of events, or the same person arguing against themselves. Creates productive tension.' },
  { name: 'Zoom Out', rule: 'Verse 1 was intimate and personal. Verse 2 zooms out — the personal story becomes universal. Connect the specific situation to something larger: culture, history, the human condition.' },
  { name: 'Deeper Specific', rule: 'Verse 2 goes more specific, not more general. New proper nouns, new sensory details, new micro-moments. The theme is the same but the evidence is richer and more precise.' },
  { name: 'Time Jump', rule: 'Verse 2 is set years earlier or later than Verse 1. The emotional context shifts completely. What the chorus meant before now has a completely different backstory.' },
  { name: 'Antagonist Voice', rule: 'Verse 2 is written from the POV of whoever or whatever is on the other side of the conflict. Not sympathetic — just truthful. The listener has to hold both truths.' },
];

// ═══════════════════════════════════════════════════════════════════════════
// ENTRY-POINT LENSES — WHERE the song drops the listener in on line 1.
// Fixes the LLM domestic-default bias: left alone, the model opens ~1 song in 3
// in a kitchen / by a sink / staring out a window — a "specific sensory image"
// that technically passes the FIRST LINE RULE but is the single most overused
// establishing shot in songwriting. One lens is picked per song (pickRandom) and
// forces a fresh vantage: motion, a non-visual sense, an unusual place/hour, a
// stranger's eye, mid-dialogue. The lens never overrides the FIRST LINE RULE —
// the opening must STILL be a concrete image/action, just not the default one.
// ═══════════════════════════════════════════════════════════════════════════

const ENTRY_POINT_LENSES = [
  { name: 'In Motion', rule: 'Open with the narrator already moving — walking, driving, running, riding, mid-stride. No one is seated, no one is at home. Motion in line 1; we learn WHY they are moving later.' },
  { name: 'Sound-First', rule: 'Enter through a sound the narrator hears before anything is seen — a specific noise (a phone buzzing on tile, tires on gravel, a screen door, a voice through a wall). The image arrives second, after the ear.' },
  { name: 'Body-First', rule: 'Enter through a physical sensation inside the narrator\'s body — a heartbeat, a dry mouth, cold hands, a held breath, a jaw clenched. The world outside comes into focus only after the body does.' },
  { name: 'Object Out of Place', rule: 'Open on a single specific object exactly where it should not be — a shoe in the driveway, a ring on the dashboard, a suitcase in the hall. The wrongness of its placement carries the whole story\'s tension.' },
  { name: 'Mid-Dialogue', rule: 'Drop in mid-sentence — the narrator answering a question we never heard, finishing an argument, or catching a name mid-air. It should feel like the tape started thirty seconds too late.' },
  { name: 'Wrong Hour', rule: 'Open at a precise, unusual hour in a place that is empty at that hour — and the hour is NOT automatically late. Daylight emptiness is stranger and far less used: an office at 2pm on a public holiday, a school lot in mid-July, a bar at 11 in the morning, a beach town in February, a stadium concourse the morning after, a church on a Tuesday. Late-night versions (a garage at 4am, a diner at closing) are permitted but are the OBVIOUS choice — reach for a daytime wrong hour first. The emptiness is the mood.' },
  { name: 'Unusual Vantage', rule: 'Enter from an unexpected physical vantage — a rooftop, an overpass, the back seat, a window seat above the clouds, underwater, from across a crowded room. Height, distance, or angle does the emotional work.' },
  { name: 'Weather as Character', rule: 'Open outdoors with the environment actively doing something — rain finding a collar, wind taking a door, heat bending the road, first snow killing the sound. The narrator is inside the weather, not watching it from a window.' },
  { name: 'Stranger\'s Eye', rule: 'Open on someone ELSE — a person the narrator is watching — before we learn a single thing about the narrator. We meet the "I" only through what they notice about the other.' },
  { name: 'Threshold / In Transit', rule: 'Set line 1 in a liminal public space — an airport gate, a bus stop, a hospital hallway, an elevator, a gas station at the edge of town. Never a kitchen, bedroom, or living room. People pass through here; no one stays.' },
  { name: 'Sense-Memory Trigger', rule: 'Enter through an involuntary smell or taste that yanks the narrator somewhere — cigarette smoke, rain on hot asphalt, a stranger wearing someone\'s perfume, cheap wine. The trigger fires before the memory names itself.' },
  { name: 'Aftermath', rule: 'Open on the residue of an event that already happened — broken glass still settling, a door still shaking in its frame, taillights already gone, a phone still warm. We arrive AFTER the moment and reconstruct it backward.' },
  { name: 'Small Hands Action', rule: 'Open on a tight close-up of one small physical action mid-task — lacing a boot, counting bills, dialing then hanging up, folding a note, turning a key that won\'t catch. The tiny gesture holds the whole weight.' },
  { name: 'Direct Address', rule: 'Open by speaking straight to a "you," mid-conversation, with zero setup — as if the listener walked in on the narrator already talking to someone. No scene at all: just the voice, already aimed.' },
];

// ═══════════════════════════════════════
// SETTING LENS — WHEN & WHERE the song is staged (Wave 4r)
// Distinct from ENTRY_POINT_LENSES: that pool decides the camera angle of
// LINE 1 only; this one fixes the hour, place and season the WHOLE song lives
// in. Without it the model defaults to small-hours staging (3am, midnight,
// empty street, dark bedroom) on every emotionally heavy topic, because that
// is the statistical reflex — not a craft decision. Night entries stay in the
// pool deliberately but are held to a small minority so they read as a choice.
// Craft principle encoded below: a lonely feeling in a lonely place is
// REDUNDANT. Staging longing in daylight, in public, or inside an ordinary
// obligation creates friction, and friction is what makes the line land.
// ═══════════════════════════════════════

const SETTING_LENSES = [
  { name: 'Broad Daylight', rule: 'Stage the song under high sun, early-to-mid afternoon, with nothing to hide behind. Flat bright light, heat off pavement, everything visible. The feeling has nowhere to go and no darkness to excuse it.' },
  { name: 'The Commute', rule: 'Set it in the ordinary transit of a working life — the drive home at 5:40, a bus with other passengers, a train platform, the walk from the lot. Routine motion the narrator has made a thousand times, carrying something new.' },
  { name: 'Crowded Room', rule: 'Stage it surrounded by people — a party at peak, a full bar, a family gathering, a packed gym. The narrator is the only one holding the feeling and everyone else is fine. Absence is loudest where the scene is otherwise full.' },
  { name: 'Errand Hour', rule: 'Put the whole song inside a mundane daylight task — a grocery aisle, a pharmacy line, a car wash, returning something, pumping gas. The banality is the point: grief and longing do not wait for a cinematic moment.' },
  { name: 'Golden Hour', rule: 'Late afternoon into early evening, the hour before dark. Long shadows, warm low light, everything ending softly. Melancholy is fully available here WITHOUT the crutch of night.' },
  { name: 'The Ceremony', rule: 'Stage it at a marked occasion where feeling is socially scheduled — a wedding, a funeral, a graduation, a christening, a reunion. The narrator must perform the expected emotion while privately holding a different one.' },
  { name: 'Holding Pattern', rule: 'Set it in institutional waiting — a clinic waiting room, the school pickup line, a DMV, an airport gate, a hospital corridor at shift change. Fluorescent light, other people also waiting, time that will not move.' },
  { name: 'On The Clock', rule: 'The narrator is mid-shift and cannot stop — a register, a job site, a delivery route, a double, a desk at 2pm. They have to keep working THROUGH the feeling. The labour continues underneath every verse.' },
  { name: 'High Summer', rule: 'Let the season do the work — heat, long light, open windows, sweat, an air conditioner losing. Summer memory is sharper than winter memory, and the warmth actively contradicts the ache.' },
  { name: 'Deep Winter', rule: 'Cold and early dark — but the EARLY part is the point: it is dark at 4:30pm, not at 3am. Coats worn indoors, a car that will not warm, breath visible, the sun gone before the day was over.' },
  { name: 'Sunday Texture', rule: 'Name the specific day and let it carry the mood — Sunday afternoon flatness, Monday morning dread, Friday at 4, the dead week between the holidays. A weekday has a texture the listener already knows.' },
  { name: 'Shared Table', rule: 'Stage it over food with other people present — a kitchen table with family, a diner booth, a work lunch, a holiday meal. Conversation happening across the narrator while they are somewhere else entirely.' },
  { name: 'Somewhere Loud', rule: 'Set it where the volume is already high — a concert, a game, a bar with the TV on, a shop floor, a highway with the windows down. The narrator cannot hear themselves think, and that is either relief or torture.' },
  { name: 'Off-Season', rule: 'A place experienced outside its intended time — a beach town in February, a school in July, a ski lodge in summer, a fairground the week after. Built for crowds, currently empty, and the emptiness has a DATE rather than an hour.' },
  { name: 'Small Hours', rule: 'Genuine late-night staging — but it must be EARNED, never defaulted to. If you choose this, the song has to justify why it could ONLY happen at this hour, and you must avoid the stock furniture: do not state "3am" outright, no staring at a ceiling, no unsent text, no empty street under a streetlight. Give the hour a specific task.' },
  { name: 'Edge of Light', rule: 'Dawn or dusk — the boundary minutes. Pre-shift dark giving way, or the last light going. Something is changing state in the sky and the narrator is awake for it, usually for a practical reason rather than a poetic one.' }
];

// ── ENTRY x SETTING MUTEX ──────────────────────────────────────────────
// ENTRY_POINT_LENSES sets the camera for line 1; SETTING_LENSES fixes the
// hour/place/season for the whole song. Rolled independently they contradict
// each other about 1 song in 21 — "Threshold / In Transit" forbids kitchens
// while "Shared Table" IS a kitchen table; "Wrong Hour" wants the place empty
// while "Crowded Room" is full. The model then gets two opposing orders in one
// brief, which is exactly how a song ends up not making sense.
//
// Fix: roll the SETTING first (it governs the whole song), then draw the entry
// lens from the subset that can coexist with it. Only 4 lenses carry any
// conflicts, so the eligible pool is never smaller than 10 of 14.
const ENTRY_SETTING_CONFLICTS = {
  'In Motion':             ['Shared Table'],
  'Wrong Hour':            ['Crowded Room', 'Somewhere Loud', 'Shared Table', 'The Ceremony', 'On The Clock', 'Holding Pattern', 'The Commute'],
  'Weather as Character':  ['Holding Pattern', 'Shared Table', 'On The Clock'],
  'Threshold / In Transit':['Shared Table']
};

// How many settings accept a given entry lens. Used to keep the entry-lens
// marginal frequency near-uniform under the mutex: a lens blocked by many
// settings would otherwise fire far less often overall (Wrong Hour conflicts
// with 7 of 16, so a flat roll drops it to ~4.0% against ~7.6% for the
// unconstrained lenses). The SETTING pool is deliberately NOT corrected — it
// is rolled uniformly first, because spreading staging across the clock is the
// whole point of that dial and it must not inherit any bias from this one.
function _entrySettingEligibility(lensName) {
  const blocked = ENTRY_SETTING_CONFLICTS[lensName];
  return SETTING_LENSES.length - ((blocked && blocked.length) || 0);
}

// Single source for the staging pair. Every path calls this instead of rolling
// the two lenses separately, so the mutex cannot be bypassed by adding a path.
function buildStagingPair(opts) {
  opts = opts || {};
  const setting = opts.setting || pickRandom(SETTING_LENSES);
  const blocked = new Set();
  for (const entryName of Object.keys(ENTRY_SETTING_CONFLICTS)) {
    if (ENTRY_SETTING_CONFLICTS[entryName].indexOf(setting.name) !== -1) blocked.add(entryName);
  }
  const pool = ENTRY_POINT_LENSES.filter(function (l) { return !blocked.has(l.name); });
  const eligible = pool.length ? pool : ENTRY_POINT_LENSES;
  const lens = opts.lens || pickWeighted(eligible, function (l) {
    return SETTING_LENSES.length / _entrySettingEligibility(l.name);
  });
  return {
    setting: setting,
    lens: lens,
    settingNote: buildSettingNote(setting),
    openingNote: buildOpeningImageNote(lens)
  };
}

// ── CONTINUITY CONTRACT ────────────────────────────────────────────────
// The engine hands the model a lot of simultaneous instruction — staging, entry
// lens, verse-2 archetype, craft devices, production notes. Each is locally
// correct and nothing was checking that the finished song holds together. This
// is the global consistency pass.
//
// Deliberately does NOT forbid contradiction outright: several validated devices
// are built on it (VERSE2_ARCHETYPES "Time Jump" and "The Other Side", the
// unreliable-narrator and covert-narrative tools). What it forbids is the
// ACCIDENTAL kind — the contradiction no device asked for, which reads as a
// mistake rather than a move.
function buildContinuityNote() {
  return `\n\nCONTINUITY CONTRACT — the song must survive a second listen:
- ONE narrator throughout. Person (I / you / he / she / they) and tense stay fixed unless a device named elsewhere in this brief explicitly changes them.
- The hour, place and season fixed by STAGING hold in EVERY section. Do not drift from an afternoon into a night, or from summer into snow, between verses. Exception: a section may open with a clearly SIGNPOSTED jump ("a year later", "cut to", "back then") — that is a deliberate new scene, not drift; hold the new setting from there.
- Physical logic holds: the narrator cannot be in two places at once. If they are driving, they are not also seated at a table. If they leave, they are gone until the song says otherwise.
- Props persist. An object introduced in one section stays where the song put it — a ring left on the dashboard is still on the dashboard in the last chorus unless a line moves it.
- Facts do not contradict. If someone left in verse 1 they cannot still be present in verse 2; if the narrator never called, they cannot later refer to the call.
- Named details stay stable: a name, city, month, age, count or duration keeps the same value every time it appears. "Two years" does not become "five years".
- The chorus stays true across all repeats. If its meaning is meant to shift, the shift must come from what the VERSES revealed around it, never from editing the facts inside the chorus.
- A contradiction is permitted ONLY when a device named in this brief calls for it (a verse-2 time jump, an opposing-perspective verse, a deliberately unreliable narrator). When that happens it must be legible as intentional — the listener should think "that is the point", never "that is a mistake".
- Before you finish: re-read the lyric start to end. If any detail contradicts an earlier one and no device explains it, fix the later line, not the earlier one.`;
}

// ── POST-GENERATION CONTINUITY CHECK ───────────────────────────────────
// buildContinuityNote() tells the model to keep the song coherent. This reads
// what actually came back and flags the contradictions a machine can see.
//
// Every finding is ADVISORY, never a gate, and that is a deliberate limit: a
// song may legitimately span a night into a morning, or jump seasons on a
// verse-2 Time Jump. Nothing here can distinguish "the writer meant it" from
// "the model slipped" without understanding intent, so this surfaces evidence
// for a human and refuses to auto-reject. Only high-contrast pairs are tested
// — the checks that are cheap to run and hard to trip by accident.
const CONTINUITY_PATTERNS = [
  {
    type: 'time_of_day',
    label: 'Song states both small-hours and full-daylight times',
    a: { name: 'small hours', re: /\b(?:[1-4]\s?a\.?m\.?|midnight|after midnight|dead of night)\b/gi },
    b: { name: 'daylight',    re: /\b(?:noon|midday|high noon|broad daylight|afternoon sun|[1-4]\s?p\.?m\.?)\b/gi }
  },
  {
    type: 'season',
    label: 'Song states conflicting seasons',
    a: { name: 'summer', re: /\b(?:summer|july|august|heat ?wave|sunburn)\b/gi },
    b: { name: 'winter', re: /\b(?:winter|january|february|snow(?:ing|fall)?|blizzard|frostbite)\b/gi }
  }
];

// Durations stated with the same unit but different values ("two years" in V1,
// "five years" in V3). Word-numbers included because lyrics rarely use digits.
const _NUMWORDS = { one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12, twenty:20, thirty:30 };
const _DURATION_RE = /\b(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty)\s+(year|month|week|day|hour|minute)s?\b/gi;

// Strip bracket tags before checking — [Verse 1], [808 Bass], [Whispered] are
// instructions to Suno, not lines the narrator sings, and must not count as
// evidence of anything.
function _continuityBody(lyrics) {
  return String(lyrics || '').replace(/\[[^\]]*\]/g, ' ');
}

function _continuityStage1(c) {
  const { body, findings } = c;

  for (const pat of CONTINUITY_PATTERNS) {
    const hitsA = body.match(pat.a.re) || [];
    const hitsB = body.match(pat.b.re) || [];
    if (hitsA.length && hitsB.length) {
      findings.push({
        type: pat.type,
        severity: 'advisory',
        detail: pat.label,
        evidence: [
          pat.a.name + ': ' + Array.from(new Set(hitsA.map(h => h.trim().toLowerCase()))).slice(0, 4).join(', '),
          pat.b.name + ': ' + Array.from(new Set(hitsB.map(h => h.trim().toLowerCase()))).slice(0, 4).join(', ')
        ]
      });
    }
  }

  // Duration contradictions, grouped by unit.
  const byUnit = {};
  return { byUnit };
}

function _continuityStage2(c) {
  const { body, byUnit, findings } = c;
  let m;
  _DURATION_RE.lastIndex = 0;
  while ((m = _DURATION_RE.exec(body)) !== null) {
    const rawNum = m[1].toLowerCase();
    const n = _NUMWORDS[rawNum] !== undefined ? _NUMWORDS[rawNum] : parseInt(rawNum, 10);
    if (!isFinite(n)) continue;
    const unit = m[2].toLowerCase();
    (byUnit[unit] = byUnit[unit] || new Map()).set(n, m[0].trim().toLowerCase());
  }
  for (const unit of Object.keys(byUnit)) {
    if (byUnit[unit].size > 1) {
      findings.push({
        type: 'duration',
        severity: 'advisory',
        detail: 'Song states more than one value for the same unit of time (' + unit + ')',
        evidence: Array.from(byUnit[unit].values()).slice(0, 4)
      });
    }
  }
  return {};
}

function checkContinuity(lyrics) {
  const body = _continuityBody(lyrics);
  const findings = [];
  if (!body.trim()) return { ok: true, findings: [], checked: false };
  const c = { lyrics, body, findings };
  Object.assign(c, _continuityStage1(c));
  _continuityStage2(c);
  return { ok: findings.length === 0, findings: findings, checked: true };
}

// Staging directive. Fires on every generation path (song / Lucky / Rap Lab,
// and Prism via its delegation to buildSongPrompt) so no path can quietly fall
// back to the small-hours default.
function buildSettingNote(lens) {
  const _s = lens || pickRandom(SETTING_LENSES);
  return `\n\nSTAGING — TIME & PLACE — "${_s.name}":
${_s.rule}
SETTING DISCIPLINE: Fix the song's hour, place and season BEFORE writing line 1, and hold them consistent across every section unless a Time Jump is explicitly called for elsewhere in this brief. The setting must do EMOTIONAL WORK rather than echo the mood — a lonely feeling staged in a lonely place is redundant and reads as a first draft. Longing placed in daylight, in public, or in the middle of an ordinary obligation is harder to write and lands harder. If the song is about missing someone, stage it somewhere they are conspicuously ABSENT from a scene that is otherwise full. Do NOT default to small-hours staging — 3am, midnight, "can't sleep", empty streets, dark bedrooms and unanswered texts are the reflex choice, not a decision.`;
}

// Point-of-entry directive — extracted from buildSongPrompt (Wave 4k) so every
// path can share it. Was song-path-only, which left Lucky and Rap Lab with no
// anti-cliché opening guard at all.
function buildOpeningImageNote(lens) {
  const _l = lens || pickRandom(ENTRY_POINT_LENSES);
  return `\n\nOPENING IMAGE / POINT OF ENTRY — "${_l.name}":
${_l.rule}
BANNED DEFAULT OPENINGS — do NOT enter the song at any of these (they are the overused domestic-establishing-shot clichés the model reaches for by reflex): sitting in the kitchen, standing or leaning by the sink, at the kitchen table, waking up in bed, lying on the couch, staring out a window, looking in the mirror, "it's 3am and I can't sleep," coffee going cold. If your first instinct is a room inside a house, MOVE the camera — change the room, take it outdoors, put the narrator in motion, or enter through a non-visual sense. The opening must still obey the FIRST LINE RULE (a concrete image or action, never abstract) — it just must NOT be the domestic default.`;
}

module.exports = { VERSE2_ARCHETYPES, ENTRY_POINT_LENSES, SETTING_LENSES, ENTRY_SETTING_CONFLICTS, buildStagingPair, buildContinuityNote, CONTINUITY_PATTERNS, checkContinuity };
