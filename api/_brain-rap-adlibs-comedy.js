// SONIQ Brain — Rap Lab regional ad-libs and comedy modes. (A part of _brain.js, which exports everything.)

// ─────────────────────────────────────────────────────────────────────────────
// RAP_STYLE_ADLIBS — authentic regional/era vernacular ad-libs per Rap Lab style.
// Keyed by style.label (matches RAP_STYLES[].label). Used by buildRapLabPrompt
// AND by the Lucky feature on the frontend (mirrored as RAP_STYLE_ADLIBS_CLIENT).
// Intent: stop every rap output from defaulting to generic "(yeah)" / "(hey)" —
// a Hyphy song should say "YEE!" and "whoop whoop", a UK Drill song says "oi"
// and "bruv", a Conscious Trap song uses sparse intentional ad-libs, etc.
// ─────────────────────────────────────────────────────────────────────────────
const RAP_STYLE_ADLIBS = {
  'Trap':                 ['skrrt','yah','ay','woo','let\'s go','bands','ooh','lil'],
  'Boom Bap':             ['yo','uh','check it','word','yessir','uh-huh','one-two','aiyyo'],
  'Lyrical/Conscious':    ['(knowledge)','peace god','word is bond','represent','true indeed','wisdom','uh-huh','check'],
  'Drill':                ['gang','slide','brr','demon time','splash','opps','no cap','grrah'],
  'Melodic Rap':          ['(melodic)','oh','yeah yeah','mmm','(auto-tune)','whoa','ayy','let me tell ya'],
  'Old School':           ['yo ho','throw your hands up','in the place to be','dj spin it','fresh','def','word up','uh huh'],
  'G-Funk':               ['(smooth)','ya don\'t stop','hol up','(cruisin)','west side','smoke somethin','yeaahh','(laid back)'],
  'East Coast':           ['yo','word up','ayo','c\'mon son','true indeed','check it','nawmean','that\'s real'],
  'Midwest':              ['(chipmunk soul)','uh','yep','you know','c\'mon','(soul chop)','mmm','check it'],
  'Cloud Rap':            ['(whispered)','(echo)','(mumbled)','(ethereal)','yeahh','uhh','(hazy)','(reverb)'],
  // Phonk lives in the Rap Lab block below (single source of truth).
  'UK Drill':             ['oi','bruv','fam','gang','straight up','innit','splash','brrap'],
  'Afro-Rap':             ['O YO!','EHEN!','NA WETIN!','MAKE I TELL YOU','(laughter)','ODESHI!','BROKE WASH','(drum break)'],
  'Latin Rap':            ['¡DALE!','¡WEPA!','¡ESO!','BRR','JEJE','QUE LO QUE','¡FUEGO!','¡VAMOS!'],
  'Hyphy Rap':            ['YEEE!','WHOOP WHOOP!','HELLA!','GO DUMB!','GHOST RIDE!','YADADAMEAN?','THIZZIN!','TURF!'],
  'Phonk':                ['(pitched down)','(demonic)','mane','ride out','(drawl)','aaagh','(slowed)','(screwed)'],  // NOTE: no artist refs — "yea hoe"/"triple six" are Three 6 Mafia signatures Suno rejects; use generic Memphis vernacular instead
  'Anthem Rap':           ['(LET\'S GO!)','(UP!)','(AYY!)','(WHAT IT IS!)','(LIGHT IT UP!)','(STAND UP!)','(IT\'S ON!)','(RIDE OUT!)'],
  'Hustle / Grind':       ['still up','on my grind','long road','(grinding)','no sleep','up first','no days off','get it'],
  'Post-Algorithm':       ['(glitch)','(data)','(refresh)','(buffer)','(fragment)','(error)','(corrupt)','(reset)'],
  'Neo-Phonetic':         ['(stutter)','brr brr','kah','tata','(chopped syllable)','boof','ah ah','(phonetic)'],
  'Climate Rap':          ['(breath)','(sigh)','look around','real talk','(urgent)','(grim)','time\'s up','(sobering)'],
  'AI-Native':            ['(processed)','(synth)','(vocoded)','(robotic)','one-oh-one','(binary)','(digital)','(rendered)'],
  'Mosaic Flow':          ['(switch)','(beat change)','wait','aight','shift','(pivot)','new angle','(reset)'],
  'Golden Era 2.0':       ['yo','real hip-hop','check it','one two','yessir','fam','(shotgun click)','hittas'],
  'Analog Melodic':       ['(tape warmth)','mm','oh','(soft auto-tune)','yeah yeah','(hazy)','(rhodes)','whoa'],
  'Conscious Trap':       ['(mm)','(pause)','(check it)','(listen)','(word)','(truth)','(real)','(breath)'],
  'Afro-Boom Bap':        ['(African chant)','sankofa','true','word','(tonal)','uh-huh','real','(djembe)'],
  'Jazz Rap Revival':     ['(scat)','doo bop','yeah yeah','(horn)','true that','mm','peace','(brush snare)'],
  'Bay Area':             ['(hyphy)','hella','ghost ride','slap','yadada','beyotch','(mobbed out)','yay area'],
  'Down South':           ['(drawl)','slatt','bussin','huh','what it do','fasho','trill','errybody'],
  'Crunk':                ['YEAH!','OKAY!','WHAT!','(SHOUTED)','TURN UP!','CRUNK!','SKEET!','OOOWWWW!'],
  'Chopped & Screwed':    ['(screwed)','(chopped)','(slowed)','sippin','leanin','(syrupy)','(pitch-down)','slow it down']
};

// ─────────────────────────────────────────────────────────────────────────────
// LYRIC CRAFT TOOLKIT — universal techniques, genre + mode filtered per song.
// Each technique has a short-form instruction used in the live prompt.
// buildLyricCraftNote(genre, mood, topic, substyle, crossGenre) selects the relevant set based on
// BOTH genre match AND mood-signal match (for cross-cutting frameworks like
// the comedy / parody craft below, which apply to any genre when mood signals
// funny / playful / absurd / etc.).
// ─────────────────────────────────────────────────────────────────────────────

// Shared mood keyword list for all 4 comedy-framework techniques. A comedy
// technique fires when the mood matches ANY keyword here (word-boundary,
// case-insensitive, hyphen-or-space tolerant). Matched against MOOD ONLY
// (not topic) — topic is narrative content and contains words like "funny
// story" on serious songs, which would cause false comedy injection.
const COMEDY_MODES = [
  'playful','funny','silly','absurd','humorous','comedic','ironic','satirical',
  'tongue in cheek','witty','goofy','cheeky','lighthearted','whimsical','novelty'
];

module.exports = { RAP_STYLE_ADLIBS, COMEDY_MODES };
