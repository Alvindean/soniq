// SONIQ Brain — Ad-lib bible and vocal stack profiles. (A part of _brain.js, which exports everything.)

// ═══════════════════════════════════════════════════════════════════════════
// AD-LIB BIBLE + VOCAL STACK PROFILES
// Ad-lib guide for all 24 genres: signature sounds, placement, density, Suno
// parentheses syntax. Vocal stack profiles: how many layers per section.
// Injected into song prompts via buildAdlibNote() and buildVocalStackNote().
// ═══════════════════════════════════════════════════════════════════════════

const ADLIB_BIBLE = {
  pop: {
    sounds: ['na-na-na', 'woah', 'hey', 'ooh', 'yeah'],
    placement: 'post-chorus (mandatory), outro singalong, pre-chorus lift (hey!)',
    density: 'medium',
    example: '(na-na-na) (woah-woah) after the main hook; (yeah) on peaks',
    outro: 'na-na-na singalong vamp',
  },
  hiphop: {
    sounds: ['yeah', 'uh', 'ayy', "let's go", 'woo'],
    placement: 'every 2nd bar inline, bar-end punctuation, outro crowd chant',
    density: 'high',
    example: '"I run this (yeah) city (uh)" — inline on every 2nd bar',
    outro: '(yeah, yeah, yeah!) crowd chant builds and repeats',
  },
  rnb: {
    sounds: ['ooh', 'ah', 'yeah', 'baby', 'mmm'],
    placement: 'post-chorus runs, bridge build, end of phrases, outro vamp',
    density: 'high',
    example: '"You know I love you (ooh) forever (mmm)"; bridge: (ooh-ah-yeah!) vocal run',
    outro: 'melismatic vocal run vamp — (ooh-ooh-ah-yeah!) escalating',
  },
  rock: {
    sounds: ['woah', 'hey', 'yeah', 'woo', 'come on'],
    placement: 'pre-chorus lift, post-chorus crowd release, outro collective',
    density: 'medium',
    example: '"Don\'t you cry (hey!) There\'s a heaven (yeah!)"',
    outro: '(yeah! yeah! yeah!) collective shout, fades',
  },
  country: {
    sounds: ['yeah', 'mmm', 'woah', 'hey', 'la-la-la'],
    placement: 'verse story turns, final chorus group singalong, outro',
    density: 'low-medium',
    example: '"She walked out (yeah) door slammin\' (mm-mm)"',
    outro: '(la-la-la) (woah-oh) group barn-dance singalong',
  },
  edm: {
    sounds: ['oh-oh-oh', 'hey', 'yeah', 'woo'],
    placement: 'pre-drop cue, drop entrance, post-drop groove, outro loop',
    density: 'medium — processed/pitched',
    example: '"[Build] (oh!) (yeah!) [Drop] (oh-oh-oh!) looped"',
    outro: 'looped (oh-oh-oh) processed texture fades',
  },
  latin: {
    sounds: ['ay', 'aye', 'oye', 'eh', 'olé', 'dale'],
    placement: 'salsa montuno vamp, cumbia chorus response, outro coro fade',
    density: 'high — bilingual call-and-response',
    example: '"Te quiero (ay!) con toda mi alma (aye!)"',
    outro: '(ay ay ay!) (dale, dale!) over montuno piano, 8–16 bars',
  },
  reggaeton: {
    sounds: ['aye', 'eh', 'yo', 'dale', 'mira'],
    placement: 'dembow accent beat, perreo section, outro vamp',
    density: 'medium — rhythm-aligned',
    example: '"Muévelo (aye) dale (eh)" — on dembow syncopation',
    outro: '(dale, dale, dale!) over dembow groove, fades',
  },
  folk: {
    sounds: ['mmm', 'oh', 'la-la-la'],
    placement: 'bridge hum before final chorus, quiet outro only',
    density: 'minimal — one moment max per song',
    example: '"[Bridge] (mmm, oh...) [Final Chorus] (la-la-la)"',
    outro: 'hummed melody (mmm) fades to silence',
  },
  metal: {
    sounds: ['yeah', 'go', 'ahhh', 'hey'],
    placement: 'breakdown entrance, chorus aggression peak, outro collective',
    density: 'low — impact over frequency',
    example: '"Master of puppets! (YEAH! YEAH!)" — at riff peaks',
    outro: '(yeah! yeah! yeah!) or feedback noise — abrupt end',
  },
  jazz: {
    sounds: ['doo-wah', 'bop', 'skee-dat', 'ba-da', 'shoo-bee'],
    placement: 'solo section scat, outro improvisation, responsorial moments',
    density: 'high — during solos only',
    example: '"[Solo] (bop-ba-doo-wah, skee-dat-da-ba!)"',
    outro: 'scat improvisation fades: (doo-wah... skee-dat... ba-da-bop...)',
  },
  ss: {
    sounds: ['mmm', 'oh', 'la-la'],
    placement: 'bridge confessional only, whispered outro',
    density: 'minimal — 1–2 moments per song',
    example: '"[Bridge] (whispered: I\'m sorry...) (oh...)"',
    outro: 'whispered (mmm) or sighed (oh) fades to silence',
  },
  altrock: {
    sounds: ['woah', 'oh-oh', 'yeah', 'woo'],
    placement: 'pre-chorus earned tension, post-chorus self-aware release',
    density: 'low-medium — must feel earned not manufactured',
    example: '"Can you feel it? (woah...) [Post-chorus] (oh-oh-oh, yeah!)"',
    outro: '(woah-woah-woah...) fading with feedback',
  },
  reggae: {
    sounds: ['yeah', 'jah', 'one love', 'irie', 'bless'],
    placement: 'call-and-response chorus, outro vamp (MANDATORY 8–16 bars)',
    density: 'medium — spiritual affirmations',
    example: '"Living in Babylon (yeah!) But I\'m rising (jah!)"',
    outro: '(one love!) (yeah, jah!) 8–16 bar vamp — NEVER skip the outro vamp',
  },
  afrobeats: {
    sounds: ['eh', 'aye', 'ehn', 'oh-oh', 'ye'],
    placement: 'hook repeat, between call-and-response lines, outro fade',
    density: 'medium — rhythmic accent not emotional',
    example: '"Body move (eh!) soul on fire (aye!)" — on percussion accents',
    outro: '(aye, aye, aye!) (eh, eh!) accenting percussion grid, fades',
  },
  blues: {
    sounds: ['oh', 'lord', 'mmm', 'well'],
    placement: 'between AAB lines as guitar-answering voice, turnaround marker',
    density: 'low-medium — fills the guitar conversation gaps',
    example: '"I\'ve been waiting so long (oh!) [guitar answers] (Lord have mercy!)"',
    outro: '(boom... boom... boom...) hypnotic slow burn vamp',
  },
  punk: {
    sounds: ['hey', 'oi', 'yeah', 'go'],
    placement: 'chorus shout only, outro collective gang chant',
    density: 'low — intentional anti-production. Gang vocals not individual',
    example: '"[Chorus - shout] (HEY! OI! YEAH!)" — everyone shouts together',
    outro: '(oi! oi! oi!) abrupt end — NO fade',
  },
  kpop: {
    sounds: ['ooh', 'ah', 'yeah', 'na-na'],
    placement: 'post-chorus (ALWAYS), outro sweetener, before key change countdown',
    density: 'high — precision-engineered at exact bar positions',
    example: '"[Post-Chorus] (ooh-ah, na-na-na)" — timed to choreography counts',
    outro: '(yeah! ooh! ah!) (na-na-na, woah!) ad-lib driven singalong',
  },
  neosoul: {
    sounds: ['ooh', 'ah', 'mmm', 'baby', 'yeah'],
    placement: 'throughout chorus, bridge emotional build, outro melisma vamp',
    density: 'high — parallel emotional text alongside main vocal',
    example: '"Come to me (ah, yeah) be with me (ooh, ooh)"; bridge: (ooh-ooh-ah!) run',
    outro: '(ooh-ooh-ooh!) escalating melismatic run vamps and fades',
  },
  gospel: {
    sounds: ['hallelujah', 'oh Lord', 'amen', 'yes Lord', 'glory'],
    placement: 'call-and-response THROUGHOUT, bridge vamp climax, outro vamp sacred',
    density: 'maximum — ad-libs ARE the structure',
    example: '"He lifted me up! [Response: (hallelujah!) (amen!)]"',
    outro: '(hallelujah!) (yes Lord!) (glory!) EXTENDED vamp — NEVER cut short',
  },
  parody: {
    sounds: ['(matching original genre ad-libs)', '(what?!)', '(seriously)', '(really?)'],
    placement: 'mirror original song placement exactly — subvert content only',
    density: 'match source genre density',
    example: '"I put ketchup on my steak (what?!)" — sincere delivery + absurd content',
    outro: 'callback to absurd premise with sincere ad-lib delivery',
  },
  comedy: {
    sounds: ['(right?)', '(I mean)', '(yeah)', '(...pause)'],
    placement: 'AFTER the punchline lands — never before. Timing is the joke.',
    density: 'sparse — only where it amplifies comedy',
    example: '"My dog judged me (I mean, he\'s right)"',
    outro: 'final comedic payoff with sincere ad-lib',
  },
  children: {
    sounds: ['la-la-la', 'na-na-na', 'do-do-do', 'yay', 'woohoo'],
    placement: 'every chorus repeat (kids join by the 2nd time), outro singalong',
    density: 'high — maximum simplicity, 1–2 syllables only',
    example: '"Baby shark (do-do-do-do!) every day (yay!)"',
    outro: '(do-do-do-do!) (la-la-la-la!) full group singalong fades',
  },
  tvmusical: {
    sounds: ['la-la-la', 'da-da-da', 'hmm', '(character leitmotif)'],
    placement: 'TV theme: 3-sec identity hook; musical: I-want song emotional eruption',
    density: 'varies — TV theme: instant; musical: sparingly but powerfully',
    example: 'Theme: "(Da-da-da!) [show name]"; Musical: "(Yes!) I want it! (I want it!)"',
    outro: 'character leitmotif returns; theme is instantly singable on exit',
  },
  dancehall: {
    sounds: ['bam', 'wha', 'zeen', 'rrrr', 'pull up', 'simma', 'braap'],
    placement: 'toasting punch-ins between bars, riddim drop callouts, outro DJ chat',
    density: 'high — toasting ad-libs ARE the delivery',
    example: '"Gyal dem a call (bam!) pull up di riddim (braap!)"',
    outro: '(pull up! pull up!) (braap braap!) over riddim, DJ chats to fade',
  },
  amapiano: {
    sounds: ['sho', 'yebo', 'eish', 'wena', 'aw', 'heita', 'log drum!'],
    placement: 'over the log-drum groove, vocal-chop responses, outro groove vamp',
    density: 'medium — conversational, rides the groove not the bar',
    example: '"Phakela (sho!) groove deep (yebo!)" — laid over log-drum bounce',
    outro: '(sho! yebo!) chopped-vocal stabs loop over log drum, fades',
  },
  brazilian: {
    sounds: ['ô', 'êh', 'vai', 'iaiá', 'ô-ô', 'olha'],
    placement: 'samba refrão call-response, bossa breath-sighs, outro roda singalong',
    density: 'medium (samba) / minimal (bossa)',
    example: '"Mais um samba (ô!) pro coração (êh!)"',
    outro: '(ô-ô-ô) roda group singalong over cavaquinho, fades',
  },
  bollywood: {
    sounds: ['aa-aa', 'ho', 'arre', 'o-ho', 'haaye', 'sa-re-ga'],
    placement: 'antara melisma runs, mukhda call-response, outro alaap',
    density: 'high — melismatic runs between lines',
    example: '"Dil mera (aa-aa-aa) le gaya (haaye!)"',
    outro: '(aa-aa-aa) sustained alaap melisma over strings, fades',
  },
  arabesque: {
    sounds: ['aman', 'ah', 'ya leyl', 'of', 'vay', 'ah-ah'],
    placement: 'mawwal free-meter cries before the beat, taksim response, outro lament',
    density: 'low-medium — emotive cries, not rhythmic',
    example: '"Aman aman (ah...) ya leyl (of!)" — quarter-tone bend on the cry',
    outro: '(aman... ya leyl...) free-meter vocal lament fades',
  },
  mandopop: {
    sounds: ['oh', 'wo', 'la', 'ah', 'na-na', 'mm'],
    placement: 'pre-chorus lift, polished post-chorus sweetener, outro harmony',
    density: 'medium — clean and precise, never gritty',
    example: '"Wo de xin (oh) wei ni (wo-oh)"',
    outro: '(la-la-la) (oh-oh) layered clean harmony, polished fade',
  },
};

// Vocal stacking per genre: how many layers in each section
// doubling = 2 takes (presence) | tripling = 3 takes (choir threshold) | stacked = 4-8 (gospel/transcendence)
const VOCAL_STACK_PROFILES = {
  pop:       { verse: 'single or subtle double', chorus: 'double-tracked lead', finalChorus: 'triple-tracked + harmony layer', method: 'ADT doubling on choruses, stacked harmony in final' },
  hiphop:    { verse: 'single (confident)', chorus: 'double for presence', finalChorus: 'triple + layered ad-libs', method: 'Minimal doubling in verse; ad-lib layers create depth not stacking' },
  rnb:       { verse: 'single + breathy double', chorus: 'doubled + harmony', finalChorus: '4–6 layer vocal stack', method: 'Build from intimate (verse) to transcendent (final chorus)' },
  rock:      { verse: 'single or double', chorus: 'double-tracked', finalChorus: 'triple + gang vocal layer', method: 'Gang vocals on final chorus for communal energy' },
  country:   { verse: 'single', chorus: 'double', finalChorus: 'double + group vocal', method: 'Group harmony on final chorus; barn-dance communal feel' },
  edm:       { verse: 'heavily processed single', chorus: 'doubled + reverb', finalChorus: 'stacked + pitch-shifted layers', method: 'Processing over raw layers; wide stereo spread on drop' },
  latin:     { verse: 'single lead', chorus: 'double + backing harmonies', finalChorus: 'double + call-response layer', method: 'Call-and-response adds natural second voice throughout' },
  reggaeton: { verse: 'single', chorus: 'double', finalChorus: 'double + ad-lib layer', method: 'Minimal stacking; groove > vocal complexity' },
  folk:      { verse: 'single (raw)', chorus: 'subtle double (barely audible)', finalChorus: 'gentle double', method: 'Resist stacking; imperfection is authenticity' },
  metal:     { verse: 'single (aggressive)', chorus: 'double + screamed layer', finalChorus: 'triple + all-band shout', method: 'Contrast clean verse single vs stacked chorus power' },
  jazz:      { verse: 'single', chorus: 'single (space is sacred)', finalChorus: 'single + scat countermelody', method: 'Never stack — jazz values space and single voice' },
  ss:        { verse: 'single (intimate)', chorus: 'single or subtle double', finalChorus: 'gentle double', method: 'Preserve vulnerability; no obvious stacking' },
  altrock:   { verse: 'single', chorus: 'double', finalChorus: 'triple (earned)', method: 'The triple stacking must feel discovered, not engineered' },
  reggae:    { verse: 'single', chorus: 'double + backing singers', finalChorus: 'double + backing vamp stack', method: 'Backing vocalists add the communal layer naturally' },
  afrobeats: { verse: 'single', chorus: 'double + rhythmic ad-libs', finalChorus: 'double + call-response layer', method: 'Ad-libs and call-response do the stacking work' },
  blues:     { verse: 'single (raw)', chorus: 'single (guitar answers)', finalChorus: 'single + voice breaks', method: 'Never stack; the guitar IS the second voice' },
  punk:      { verse: 'single', chorus: 'gang vocal stack (all members)', finalChorus: 'full gang shout', method: 'Stacking erases individual identity — that\'s the point' },
  kpop:      { verse: 'double', chorus: 'triple + harmony', finalChorus: '4-layer precision stack', method: 'Engineered precision; each layer placed at exact beat divisions' },
  neosoul:   { verse: 'single + whisper double', chorus: 'double + runs', finalChorus: '4–6 layer + melismatic runs', method: 'Builds from intimate (verse) to spiritual (final chorus)' },
  gospel:    { verse: 'single lead', chorus: 'double + choir response', finalChorus: '6–8 layer choir stack', method: 'Maximum stacking signals maximum spiritual intensity' },
  parody:    { verse: 'match source genre', chorus: 'match source genre', finalChorus: 'match source genre', method: 'Mimic source genre stacking exactly; content creates the comedy not production' },
  comedy:    { verse: 'single (sincere)', chorus: 'single (commitment)', finalChorus: 'single (straight-faced)', method: 'Sincere production makes the joke land harder' },
  children:  { verse: 'single (warm)', chorus: 'double (big and friendly)', finalChorus: 'group stack (everyone joins)', method: 'Final chorus group sound models communal participation for children' },
  tvmusical: { verse: 'single (character voice)', chorus: 'character + harmony', finalChorus: 'company stack (cast joins)', method: 'Stack builds as more characters join; climax is everyone together' },
  dancehall: { verse: 'single (toaster)', chorus: 'double + backing chant', finalChorus: 'double + crew chant layer', method: 'Crew chants and riddim callouts do the stacking; keep the lead dry and forward' },
  amapiano:  { verse: 'single (laid-back)', chorus: 'double + vocal chops', finalChorus: 'double + chopped-vocal stack', method: 'Chopped vocal samples layer the groove; lead stays conversational' },
  brazilian: { verse: 'single (intimate)', chorus: 'double + roda harmony', finalChorus: 'group singalong layer', method: 'Communal roda harmony on the refrão; bossa stays single and breathy' },
  bollywood: { verse: 'single lead', chorus: 'double + answer voice', finalChorus: 'lead + chorus melisma stack', method: 'Call-response answer voice and melisma runs build the layers' },
  arabesque: { verse: 'single (free meter)', chorus: 'single (space is sacred)', finalChorus: 'single + strings answer', method: 'Never stack the cry; the strings/oud answer the voice' },
  mandopop:  { verse: 'single + breathy double', chorus: 'doubled + clean harmony', finalChorus: '4-layer polished stack', method: 'Pristine layered harmony; precise, never gritty' },
};

// Maps FUSION_DATA capitalized/hyphenated genre tokens → ADLIB_BIBLE keys
const _FUSION_KEY_MAP = {
  'Afrobeats': 'afrobeats', 'Alt-Rock': 'altrock', 'Blues': 'blues',
  'Country': 'country', 'EDM': 'edm', 'Folk': 'folk', 'Gospel': 'gospel',
  'Hip-Hop': 'hiphop', 'Jazz': 'jazz', 'K-Pop': 'kpop', 'Latin': 'latin',
  'Metal': 'metal', 'Children\'s': 'children', 'Parody': 'parody',
  'Comedy': 'comedy', 'TV / Musical': 'tvmusical', 'Brazilian': 'brazilian',
  'Amapiano': 'amapiano', 'Dancehall': 'dancehall', 'Bollywood': 'bollywood',
  'Arabesque': 'arabesque', 'Mandopop': 'mandopop',
  'Neo-Soul': 'neosoul', 'Pop': 'pop', 'Punk': 'punk', 'R&B': 'rnb',
  'Reggae': 'reggae', 'Reggaeton': 'reggaeton', 'Rock': 'rock',
  'Singer-Songwriter': 'ss', 'Soul': 'neosoul', 'Funk': 'rnb',
  // Lowercase aliases for GENRE_BIBLE-only keys that lack their own ADLIB_BIBLE
  // entry — normalize onto the equivalent tradition so they never fall through
  // to "no ad-libs". Single source of truth (no duplicated data).
  'bossa': 'brazilian', 'cpop': 'mandopop'
};
function _normalizeGenreKey(genre) {
  return _FUSION_KEY_MAP[genre] || genre;
}

// Electronic substyle ad-lib banks — parallel to RAP_STYLE_ADLIBS but for the
// genres that all map onto the single generic `edm` ADLIB_BIBLE entry. Merged
// into buildAdlibNote's pool via the substyle label so House / Lo-Fi /
// Synthwave / Dream-Pop / Hyperpop stop sharing one generic EDM ad-lib set.
const EDM_STYLE_ADLIBS = {
  'House':         ['oh', 'yeah', 'come on', 'work', 'move', '(filtered)', 'all night', 'feel it'],
  'Deep House':    ['(soulful)', 'ooh', 'yeah', 'deep', '(whispered)', 'all night', 'mmm', 'feel'],
  'Lo-Fi Hip-Hop': ['(vinyl crackle)', '(soft sigh)', 'mmm', '(muted)', 'hmm', '(tape hiss)', '(distant)'],
  'Synthwave':     ['(gated)', 'oh-oh', '(neon)', 'ahh', '(vocoded)', 'drive', '(reverb)', 'tonight'],
  'Dream-Pop':     ['(hazy)', 'ooh', 'ahh', '(reverb wash)', 'mmm', '(floating)', 'oh-oh'],
  'Hyperpop':      ['(pitched up)', 'ahh!', '(glitch)', 'yeah!', '(bitcrush)', 'woah!', 'go!'],
  'Trance':        ['(uplifting)', 'oh-oh-oh', 'yeah!', '(euphoric)', 'higher', '(build)', 'hands up'],
};

module.exports = { ADLIB_BIBLE, VOCAL_STACK_PROFILES, _FUSION_KEY_MAP, _normalizeGenreKey, EDM_STYLE_ADLIBS };
