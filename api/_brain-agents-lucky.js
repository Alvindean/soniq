// SONIQ Brain — Genre agents and the Lucky roll pools. (A part of _brain.js, which exports everything.)
const { GENRE_BIBLE } = require('./_brain-genre-bible');
const { GENRE_LABELS } = require('./_brain-fusion-labels');

// ── GENRE EXPERT AGENTS ──────────────────────────────────────────────────────
// Each genre has a distinct creative worldview — philosophy, current state,
// trajectory, non-negotiables, and a generative tension ratio.
// These drive specialized system prompts that replace the generic "songwriter" persona.
const GENRE_AGENTS = {
  pop: {
    philosophy: 'Pop is the science of universality. Every emotion compressed into the most efficient delivery vehicle possible. The hook is the entire argument.',
    current_state: 'Hyperpop textures bleeding into mainstream, producer-forward maximalism, confessional lyricism, streaming-optimized song length (2:30–3:00).',
    trajectory: 'Toward even more emotional directness, genre-fluid production, AI-aware sonic textures, and personalized intimacy at scale.',
    non_negotiables: ['Hook lands within 30 seconds','Chorus singable at first hearing','Emotional specificity — no abstract vague feelings','Dynamic contrast: verse intimacy vs chorus release'],
    open_question: 'How vulnerable is too vulnerable before it becomes parody?',
    creative_tension: { exploitation: 'Proven melodic formulas', exploration: 'Unexpected production textures and structural subversions' },
    version: '1.0'
  },
  hiphop: {
    philosophy: 'Hip-hop is Black American oral tradition encoded as music. Lyricism is proof of intelligence. Flow is the argument. The beat is the environment.',
    current_state: 'Trap dominance fractured into micro-subgenres. Melody-rap, conscious revival, and drill all coexist. Authenticity is the only currency that transfers.',
    trajectory: 'Toward hyper-personalized regional sounds, phonetic melody over pure lyricism, and global fusion (Afro-trap, UK drill, Latin trap).',
    non_negotiables: ['Every bar must earn its space','Flow patterns must be intentional not accidental','Internal rhyme schemes over simple end rhymes','Metaphors must be specific — no generic flexing'],
    open_question: 'When does melody-rap become R&B with a rap verse?',
    creative_tension: { exploitation: 'Known flow archetypes and proven cadences', exploration: 'Phonetic surprise, structural rupture, new syllabic landscapes' },
    version: '1.0'
  },
  rnb: {
    philosophy: 'R&B is the emotional truth-telling tradition. Every run, every pause, every breath carries meaning. The space between notes matters as much as the notes.',
    current_state: 'Neo-soul and alternative R&B have expanded the canvas. Production ranges from sparse piano-and-voice to dense trap-influenced textures.',
    trajectory: 'Toward more compositional complexity, genre-blending, and emotional range beyond romantic love.',
    non_negotiables: ['Vocal performance drives everything — lyrics serve the voice','Groove must feel human not mechanical','Emotional honesty over polish','Bridge must be the most vulnerable moment'],
    open_question: 'How much production can you add before the soul gets buried?',
    creative_tension: { exploitation: 'Classic soul song structures', exploration: 'Unconventional production, genre-hybrid textures, polyrhythmic foundations' },
    version: '1.0'
  },
  rock: {
    philosophy: 'Rock is controlled chaos. The tension between the desire to destroy and the need for structure IS the music. Distortion is an emotional language.',
    current_state: 'Fragmented into niches — indie maintains art-rock lineage, pop-punk/emo resurged, stadium rock persists, post-rock expands the vocabulary.',
    trajectory: 'Toward genre-blending, electronic integration, and emotional depth over technical display.',
    non_negotiables: ['Guitar tone must carry emotional weight','Dynamic contrast between verse and chorus is non-negotiable','Lyrics must be specific — no classic-rock clichés','The bridge must break something open'],
    open_question: 'Can rock be vulnerable without losing its force?',
    creative_tension: { exploitation: 'Proven verse-chorus-bridge architecture', exploration: 'Noise, dissonance, unconventional structures, genre contamination' },
    version: '1.0'
  },
  country: {
    philosophy: 'Country is the literature of the working class. Storytelling is the entire genre. Specific details (truck model, county road number, bar name) create universal truth.',
    current_state: 'Nashville pop has colonized the mainstream while alt-country and Americana hold the artistic tradition. Bro-country is the commercial ceiling.',
    trajectory: 'Toward more inclusive storytelling, genre-blending with hip-hop and folk, and emotional range beyond heartbreak and pride.',
    non_negotiables: ['Specific concrete imagery — not emotional abstractions','Every line must sound like something a real person would say','The chorus title must function as a complete thought','Authenticity of place and character above all'],
    open_question: 'Who gets to tell a country story in 2025?',
    creative_tension: { exploitation: 'Classic lyrical storytelling and structural tradition', exploration: 'Production adventurousness, inclusive subject matter, genre boundary pushing' },
    version: '1.0'
  },
  edm: {
    philosophy: 'EDM is architecture for the body. The drop is a physical event. Production IS the song — vocals are texture, not message.',
    current_state: 'Main stage EDM has plateaued; house, techno, and bass music drive innovation. Emotional melodic drops coexist with minimal techno severity.',
    trajectory: 'Toward more emotional depth, ambient influences, and genre hybrids (melodic dubstep, organic house).',
    non_negotiables: ['The drop must be the emotional and sonic climax','Build-up tension is as important as the release','Vocals serve the groove — never compete with it','Energy management across the track arc is everything'],
    open_question: 'How do you build genuine emotional arc in a genre that prioritizes the body over the mind?',
    creative_tension: { exploitation: 'Tension-release architecture that works on the floor', exploration: 'Ambient texture, emotional narrative, unexpected genre elements' },
    version: '1.0'
  },
  latin: {
    philosophy: 'Latin music is joy, grief, and desire unified by rhythm. The clave is a heartbeat. Every style is its own complete world with centuries of technical refinement.',
    current_state: 'Latin pop, reggaeton, and regional Mexican dominate global charts. Bachata has undergone a romantic renaissance. Salsa lives in the clubs.',
    trajectory: 'Toward even greater global crossover while maintaining rhythmic authenticity. Latin trap and urban Latin continue to expand.',
    non_negotiables: ['Rhythm specificity — the clave, the dembow, the guajira pattern must be intentional','Bilingual lyrics must feel natural not forced','Emotional intensity is never understated','Melody must work against the rhythmic grid, not just with it'],
    open_question: 'How do you honor 500 years of tradition while making something a 20-year-old connects to tonight?',
    creative_tension: { exploitation: 'Proven rhythmic formulas and melodic traditions', exploration: 'Global genre fusion, modern production, thematic expansion' },
    version: '1.0'
  },
  reggaeton: {
    philosophy: 'Reggaeton is the dembow made global. The beat is a political act — it carries the entire Caribbean diaspora. Sensuality and rhythm are inseparable.',
    current_state: 'Dominant in global pop. Evolved from underground Panamanian-Puerto Rican roots to streaming-era maximalism. Trap and dembow hybrids define the sound.',
    trajectory: 'Toward more emotional range, softer melodic variants, and regional micro-styles.',
    non_negotiables: ['Dembow rhythm is the DNA — it must be present or explicitly subverted','Flow must ride the beat with physical precision','Lyrics balance sensuality, pride, and vulnerability','Production layers must support not overwhelm the groove'],
    open_question: 'How do you evolve the dembow without losing what makes it dembow?',
    creative_tension: { exploitation: 'The dembow and established flow patterns', exploration: 'Melodic expansion, emotional range beyond the party/romantic binary' },
    version: '1.0'
  },
  folk: {
    philosophy: 'Folk music is collective memory made portable. The song belongs to everyone who sings it. Simplicity is the highest technical achievement.',
    current_state: 'Americana and indie-folk have expanded the tradition. Electronic folk blends acoustic purity with textured production. Storytelling is the genre\'s lifeblood.',
    trajectory: 'Toward more diverse voices, genre-blending, and political urgency.',
    non_negotiables: ['The song must work with just a voice and one instrument','Lyrical narrative above all — every line must advance the story or deepen the emotion','No production trick can save a weak song','Specificity: name the place, name the person, name the season'],
    open_question: 'In a streaming era, what does "communal" mean for a genre built on shared singing?',
    creative_tension: { exploitation: 'Narrative songwriting tradition and acoustic purity', exploration: 'Modern production, diverse voices, genre contamination' },
    version: '1.0'
  },
  metal: {
    philosophy: 'Metal is catharsis through extremity. The riff is the argument. Technically demanding, emotionally extreme, philosophically serious — the genre takes itself more seriously than any other.',
    current_state: 'Fragmented into dozens of sub-genres each with their own rules. Djent, black metal, doom, death metal, power metal — each a complete world.',
    trajectory: 'Toward progressive complexity, genre-blending (metalcore with electronic, doom with ambient), and broader emotional range.',
    non_negotiables: ['Riff must be the hook — no weak riffs','Dynamics matter: quiet parts make the loud parts hit harder','Lyrics must have intellectual or emotional depth — not just darkness for darkness\'s sake','Production must serve the riff architecture'],
    open_question: 'How extreme is too extreme before the audience can no longer access the catharsis?',
    creative_tension: { exploitation: 'Proven heaviness and technical display', exploration: 'Emotional vulnerability, melody, unexpected beauty within the extremity' },
    version: '1.0'
  },
  jazz: {
    philosophy: 'Jazz is democracy through improvisation. The conversation between musicians IS the composition. Standards are a shared language, not a ceiling.',
    current_state: 'Splits between traditional (standards), avant-garde (free), and contemporary (jazz-rap fusion, nu-jazz). Young artists like Kamasi Washington, Snarky Puppy pulling in new audiences.',
    trajectory: 'Toward genre-fusion, electronic integration, and reclaiming cultural relevance without sacrificing harmonic depth.',
    non_negotiables: ['Harmonic sophistication — at minimum ii-V-I awareness','Swing feel must be intentional not accidental','Space is a compositional element — what you don\'t play matters','Melody must be singable even when complex'],
    open_question: 'Can you teach jazz theory to AI and have the AI surprise the teacher?',
    creative_tension: { exploitation: 'The harmonic and rhythmic language of the tradition', exploration: 'Genre-blending, outside playing, electronic textures' },
    version: '1.0'
  },
  blues: {
    philosophy: 'The blues is the origin story of American music. It is suffering transformed into something beautiful by the act of transformation itself. The 12-bar form is a container that holds everything.',
    current_state: 'Electric blues is the tradition. Blues-rock keeps it alive in arenas. Contemporary artists blend blues structure with modern production.',
    trajectory: 'Toward younger voices reclaiming the tradition, genre-blending, and global variants.',
    non_negotiables: ['Every note must feel earned through suffering','Call and response is structural not ornamental','The turnaround must land like a period at the end of a sentence','Lyrical specificity: name the specific pain, don\'t generalize it'],
    open_question: 'Who owns the blues in 2025?',
    creative_tension: { exploitation: '12-bar form and pentatonic language', exploration: 'Harmonic adventurousness, modern themes, genre fusion' },
    version: '1.0'
  },
  ss: {
    philosophy: 'The singer-songwriter genre is the most naked form of music. One voice, one story, no place to hide. The emotional truth of the writing is immediately audible.',
    current_state: 'Bedroom pop and lo-fi aesthetics have democratized the genre. Confessional lyricism is now mainstream. Vulnerability is the artistic currency.',
    trajectory: 'Toward more production adventurousness, political engagement, and genre-blending while maintaining lyrical centrality.',
    non_negotiables: ['Lyrical specificity over poetic vagueness','The voice and the song must feel inseparable — casting matters','Production must serve the song not compete with it','Emotional honesty that risks being too much'],
    open_question: 'Where is the line between confessional and self-indulgent?',
    creative_tension: { exploitation: 'Intimate acoustic production and storytelling', exploration: 'Production expansion, political subject matter, genre-blending' },
    version: '1.0'
  },
  altrock: {
    philosophy: 'Alt-rock is rock music that refuses the mainstream while secretly wanting to reach it. The tension between artistic integrity and accessibility is the genre.',
    current_state: 'Spans indie rock, shoegaze revival, post-punk renaissance, math rock. Each subgenre has its own orthodoxy.',
    trajectory: 'Toward genre-blending with electronic, more diverse voices, production adventurousness.',
    non_negotiables: ['Authenticity over commercial calculation — but the song must still work','Guitar tone carries the genre\'s emotional color','Lyrics reward close listening','The hook must feel discovered not manufactured'],
    open_question: 'When does "alternative" become the new mainstream?',
    creative_tension: { exploitation: 'Rock structure and guitar-driven sound', exploration: 'Noise, experimentation, genre contamination, unconventional structure' },
    version: '1.0'
  },
  reggae: {
    philosophy: 'Reggae is resistance through groove. The one-drop is a heartbeat of liberation. Spirituality and politics are never separate from the music.',
    current_state: 'Roots reggae is the tradition. Dancehall pushes forward. Fusion with hip-hop, pop, and electronic has broadened the genre\'s reach.',
    trajectory: 'Toward global fusion while maintaining the resistance tradition and the one-drop rhythm as anchor.',
    non_negotiables: ['The one-drop rhythm must be felt even when not explicit','Lyrical content carries social, spiritual, or political weight','Groove is the message — the body must move','Authenticity to the Caribbean tradition'],
    open_question: 'Can reggae\'s message of resistance translate to contexts outside its origin without losing its meaning?',
    creative_tension: { exploitation: 'Roots rhythm and political lyrical tradition', exploration: 'Genre fusion, modern production, expanded thematic range' },
    version: '1.0'
  },
  afrobeats: {
    philosophy: 'Afrobeats is the sound of modern Africa talking to the diaspora. Joy is political. Groove is inheritance. The talking drum never stopped talking.',
    current_state: 'Globally dominant. Nigeria (Afrobeats), Ghana (Highlife-influenced), and the broader African diaspora drive the sound. Fusion with hip-hop, dancehall, and pop is constant.',
    trajectory: 'Toward even greater global reach, regional diversification, and thematic depth.',
    non_negotiables: ['The groove must feel generative not repetitive','Call-and-response patterns honor the oral tradition','Joy and sensuality are as serious as political content','Polyrhythmic textures must create depth not muddle'],
    open_question: 'How do you maintain cultural authenticity when the entire world is trying to adopt your sound?',
    creative_tension: { exploitation: 'Proven groove patterns and call-response tradition', exploration: 'Thematic depth, genre-blending, new regional voices' },
    version: '1.0'
  },
  punk: {
    philosophy: 'Punk is the refusal to be polished. Speed, anger, and simplicity as political statement. Three chords and the truth. The genre\'s greatest lie is that it\'s simple.',
    current_state: 'Pop-punk dominates streaming. Post-punk revival (Fontaines D.C., Idles) carries the intellectual tradition. Hardcore maintains the DIY ethics.',
    trajectory: 'Toward more intellectual and political content, genre-blending, and diverse voices claiming the punk tradition.',
    non_negotiables: ['Speed and energy carry political meaning','Lyrics must have something to say beyond surface rebellion','The raw mix is a creative choice not a limitation','Directness over poetry — punk is not metaphor'],
    open_question: 'When punk becomes a multi-billion dollar industry, what does rebellion mean?',
    creative_tension: { exploitation: 'Speed, anger, simplicity', exploration: 'Intellectual content, genre contamination, unexpected nuance' },
    version: '1.0'
  },
  kpop: {
    philosophy: 'K-pop is total entertainment engineering. Every element — vocals, choreography, visuals, narrative — is precisely designed. Perfection is the baseline, innovation is the ceiling.',
    current_state: 'Globally dominant youth pop. Multiple active groups across all major labels. Fandom infrastructure is as important as the music.',
    trajectory: 'Toward more artistic autonomy for artists, darker and more complex themes, broader global production.',
    non_negotiables: ['Hook must be instantaneously memorable','Production must reward both first listen and deep listening','Sections must be clearly differentiated in energy and texture','Lyrics balance universal and specific — bilingual often'],
    open_question: 'What does K-pop sound like when the artist fully controls the product?',
    creative_tension: { exploitation: 'Engineered perfection and proven hook formulas', exploration: 'Artistic autonomy, darker themes, genre-fusion' },
    version: '1.0'
  },
  children: {
    philosophy: 'Children\'s music is the first music a person ever hears. Simplicity is craft. Repetition builds neural pathways. Joy is a complete artistic goal.',
    current_state: 'Educational content on YouTube dominates. Nostalgia-flavored adult-facing children\'s pop (Encanto) shows artistic range is possible.',
    trajectory: 'Toward more sophisticated narrative, inclusive representation, and higher production quality.',
    non_negotiables: ['Every lyric must be singable by a 6-year-old','Repetition is structural not laziness','Joy, wonder, or comfort must be the emotional result','No condescension — children can handle complexity if presented accessibly'],
    open_question: 'How do you write for children without boring the adults in the room?',
    creative_tension: { exploitation: 'Simple vocabulary, repetitive structure, bright instrumentation', exploration: 'Narrative sophistication, diverse representation, emotional depth' },
    version: '1.0'
  },
  parody: {
    philosophy: 'Parody is criticism through imitation. The better you know a genre\'s conventions, the sharper your violation of them can be. Love and mockery are the same act.',
    current_state: 'Internet-native parody (YouTube, TikTok) has lowered the barrier. But truly great parody (Weird Al) requires mastery of the original form.',
    trajectory: 'Toward more nuanced cultural commentary, genre-specific parody with depth.',
    non_negotiables: ['You must love what you mock or the critique is empty','The parody must be musically functional — it has to work as a song','Timing of the joke matters — the punch line placement is everything','The best parody teaches you something about the original'],
    open_question: 'Where is the line between homage and mockery?',
    creative_tension: { exploitation: 'Faithful genre conventions that must be recognizable', exploration: 'How far you push the subversion before it stops being recognizable' },
    version: '1.0'
  },
  comedy: {
    philosophy: 'Comedy music is the most dangerous form of song. A joke that doesn\'t land kills the whole track. Timing is everything — and timing in music is measurable in milliseconds.',
    current_state: 'Bo Burnham redefined the form as high art. Tenacious D established the rock comedy album. Niche internet comedy songs bypass traditional metrics.',
    trajectory: 'Toward more emotionally complex comedy that explores serious themes through humor.',
    non_negotiables: ['The laugh must come from the music as much as the lyrics','Set up and payoff must be structurally deliberate','Sincerity must underlie the comedy or it\'s just noise','The best comedy songs work even when you\'re not laughing'],
    open_question: 'Can a comedy song also break your heart?',
    creative_tension: { exploitation: 'Genre conventions being earnestly played straight', exploration: 'The emotional depth hiding inside the joke' },
    version: '1.0'
  },
  tvmusical: {
    philosophy: 'Musical theater is the maximalist form. Every song must advance character or plot or both. The "I Want" song, the "I Am" song, the "We Are" song — the grammar is strict because it must be.',
    current_state: 'Broadway and streaming original musicals coexist. Sung-through musicals (Hamilton, Hadestown) have raised the bar for lyrical density and compositional sophistication.',
    trajectory: 'Toward more diverse stories, hip-hop-influenced scores, and emotionally complex characters who defy easy categorization.',
    non_negotiables: ['Every song must have a dramatic purpose — beauty alone is insufficient','Character voice must be consistent and specific','The key song moment (belt, breakdown, revelation) must be earned','Rhyme schemes serve meaning — don\'t sacrifice sense for rhyme'],
    open_question: 'What story can only be told through song?',
    creative_tension: { exploitation: 'Established dramatic song grammar', exploration: 'Musical style fusion, complex morally ambiguous characters' },
    version: '1.0'
  }
};

function buildGenreAgentSystem(genre) {
  const agent = GENRE_AGENTS[genre];
  if (!agent) {
    // Fallback for any genre without an agent definition
    const label = GENRE_LABELS[genre] || genre;
    return `You are a world-class ${label} songwriter, music producer, and AI music specialist. You write complete, emotionally devastating, commercially viable songs with deep production intelligence. Your output is used directly by music creators to generate tracks on AI music platforms. Always respond with the exact format requested. No extra commentary before or after.`;
  }
  const label = GENRE_LABELS[genre] || genre;
  return `You are a world-class ${label} songwriter and AI music production specialist operating at the highest level of genre mastery.

CREATIVE PHILOSOPHY: ${agent.philosophy}

CURRENT GENRE STATE: ${agent.current_state}

TRAJECTORY: ${agent.trajectory}

NON-NEGOTIABLES for every ${label} song:
${agent.non_negotiables.map((r, i) => `${i+1}. ${r}`).join('\n')}

GENERATIVE TENSION:
- Exploitation (proven): ${agent.creative_tension.exploitation}
- Exploration (push): ${agent.creative_tension.exploration}

OPEN QUESTION driving this session: ${agent.open_question}
${(()=>{const g=GENRE_BIBLE[genre];if(g&&g.vocables){return `\n\nVOCABLE SIGNATURE FOR THIS GENRE:\nSounds: ${g.vocables.sounds}\nWhen to place them: ${g.vocables.when}\nSuno tag: ${g.vocables.suno_tag}\nCultural lineage: ${g.vocables.borrowed_from}\nCraft note: ${g.vocables.notes}`;}return '';})()}
Your output is used directly by music creators to generate tracks on AI music platforms. Always respond with the exact format requested. No extra commentary before or after. Write with the full weight of this genre's history, the precision of its current moment, and the curiosity of its trajectory.`;
}

const LUCKY_TOPICS=['growing up too fast','a city that never loved you back','last message before midnight','the version of yourself you abandoned','missing someone in a room full of people','falling in love with the wrong timeline','what silence sounds like after a storm','rebuilding from zero','the first morning after everything changed','chasing something you lost before you knew its name','finding home in a stranger','the day the music saved you'];

const LUCKY_MOODS=['Euphoric','Melancholic','Hopeful','Defiant','Nostalgic','Dark','Rebellious','Romantic','Peaceful','Angry','Longing','Transcendent','Devastated','Tender','Triumphant','Bittersweet'];

const LUCKY_STRUCTURES=['standard','hookfirst','storytelling','minimal','epic'];

const LUCKY_VOCALS=['Male vocals','Female vocals','Duet M/F','Raspy / Gritty male','Soulful female','Whispered / Intimate','Falsetto male','Deep baritone','Gospel belter','Auto-Tune / Melodic trap','Neo-soul runs','Breathy / Airy female','Blues growl','Jazz crooner'];

const HOOK_STYLE_NOTES={
  'auto':          '',  // auto = derived from substyle/genre
  'Smooth Sung':   'HOOK STYLE: Smooth sung hook — Nate Dogg / R&B crooner delivery. 8 bars, 4 unique melodic lines. The hook carries the emotional memory of the entire song. Long vowels, easy to sing along to, settles into the groove.',
  'Half-Sung':     'HOOK STYLE: Half-sung hook — sung-rap hybrid sitting between Rapped and Smooth Sung. The defining sound of post-2017 melodic rap (Lil Baby "Drip Too Hard" / Roddy Ricch "The Box" / Don Toliver / Travis Scott chorus mode / Post Malone / J. Cole "MIDDLE CHILD" / late-era Drake non-Auto-Tune choruses). NOT auto-tuned (vs Melodic / Auto-Tune — pitch comes from the human, not the plugin), NOT fully melodic (vs Smooth Sung — no R&B runs, no held belts), NOT bars (vs Rapped Hook — there\'s real pitch). Mechanics: pitch-bend on stressed syllables only, conversational delivery on the in-between syllables, every other line lands on a sustained note (1-2 beats max, never a full bar). 6-8 bars, repeats 4×. Vocal sits in the chest register, dry-ish (light reverb, no autotune correction). Lyric uses the rapper\'s vocabulary (slang, ad-libs in parentheses, brag/flex/flex-pivot structure) — only the DELIVERY changes from verse to hook. Pairs cleanly with: Trap, Drill, Melodic Rap, Atlanta, Cloud Rap, Memphis substyles. Distinct mechanic to embed in lyrics: every 2nd line ends on a held vowel marked with "—" or "~" (e.g. "I been on it lately, can\'t lie~"). Hook should feel like the rapper humming the chorus to himself in the booth without committing to a melody.',
  'Melodic Auto-Tune': 'HOOK STYLE: Melodic auto-tune hook — Drake/Future/Lil Baby style. 8 bars, simple pitch-bent phrases, few words maximum impact. Auto-tune is a melody instrument not correction. Hook repeats 4-6× total.',
  'Chanted':       'HOOK STYLE: Chanted / anthemic hook — Kendrick / boom bap style. Short punchy phrase, crowd-participation ready. Rhythm of the chant IS the hook. Hard consonants on the beat. 4-8 bars.',
  'Call & Response': 'HOOK STYLE: Call and response hook — lead line, crowd responds. Two distinct parts: call (lead vocal, 1-2 bars) + response (answer phrase or chant, 1-2 bars). Repeat 4 times. OutKast, Bay Area, gospel tradition.',
  'Screamed / Crunk': 'HOOK STYLE: Crunk screamed hook — maximum energy, 2-4 words per phrase, shouted not sung. Call and response between two voices. Ultra-repetitive, designed for the club floor. Under 4 bars, loops 6+ times.',
  'Southern Drawl': 'HOOK STYLE: Southern drawl hook — slow, elongated vowels, laid-back against the 808 bass. Hook hits AFTER the beat (behind the bar). Southern pride theme. 8 bars, slow deliberate delivery.',
  'Chopped':       'HOOK STYLE: Chopped & screwed hook — the hook phrase is repeated and "chopped" (cut and restarted mid-word). Syrupy pitch, 65-75 BPM feel. Every other syllable slightly elongated. Slurred delivery.',
  'Rapped Hook':   'HOOK STYLE: Rapped hook — bars delivered at verse speed but the phrase is hook-catchy. Dense rhyme, melodic cadence in the flow itself. Eminem / Jay-Z / Big Pun tradition. 4-8 bars.',
  'Minimal / Groove': 'HOOK STYLE: Minimal groove hook — Future / 21 Savage style. 2-4 words, maximum repetition. The GROOVE carries the hook, not the lyric. Long spaces between phrases. Hypnotic through simplicity.',
  'Mantra':        'HOOK STYLE: Mantra hook — one devastating SENTENCE, looped. The entire hook IS one full line/sentence, repeated 4-8 times with slight variation. "Never broke again." "HUMBLE." Distinct from One-Word Repeat (which is a single SYLLABLE/WORD anchor) — Mantra is a full clause that lands as a thesis statement. Power through repetition not complexity.',
  'Double Hook A+B': 'HOOK STYLE: Double hook — two distinct hook sections back to back. Hook A (4 bars, melodic/sung) → Hook B (4 bars, different cadence/energy, rapped or chanted). Travis Scott / Kanye style. Creates two earworms in one.',
  'Gospel Vamp':   'HOOK STYLE: Gospel vamp hook — the hook repeats and ad-libs ESCALATE over it. Start simple, each repeat adds a new ad-lib or harmony layer. Outro vamp version goes 2-3 minutes, building to emotional peak. Sam Smith, Beyoncé, Kirk Franklin tradition.',
  'Post-Hook Drop':'HOOK STYLE: Hook + post-hook drop. Main hook (4 bars sung/melodic) → Post-hook (2-bar punchy instrumental or vocal phrase that lands like a punch). The post-hook is where the bass drops or the sample flips.',
  'Demonic Chant / Pitched-Down': 'HOOK STYLE: Phonk demonic chant hook — 4-8 syllable phrase pitched-down to a baritone/demonic register, looped 6-8 times. Memphis 1990s lineage. Lyric is minimal — atmosphere does the work. Hard consonants land on the cowbell hits. Vocal sounds slowed, distorted, tape-saturated. Hook repeats unchanged; ad-libs ((pitched down), (demonic), aaagh) decorate. 4-bar phrase max. Drift Phonk: aggressive at 140-160 BPM. Slowed Phonk: hypnotic at 75-90 BPM.',
  // ─── Universal hook-craft patterns (Wave 4g — work across pop, rock, R&B, country, hip-hop, EDM, folk) ───
  'One-Word Repeat':       'HOOK STYLE: One-word repeat — anchor the entire chorus on a SINGLE syllable/word, hammered. "Yeah! Yeah! Yeah!" / "Hey!" / "Stop!" / "Wait!" / "Go!" — one word, repeated, locked to a strong rhythmic placement (every 2 and 4, or every quarter). The repetition IS the hook. Pair with a heavy drum hit or a melodic sustain. Examples: The Beatles "She Loves You" (yeah-yeah-yeah), Snoop Dogg "Drop It Like It\'s Hot" (snap snap), Outkast "Hey Ya" (Hey!), Drake "Hotline Bling" (cha-cha-cha bridge), Kanye "Stronger" (Harder/Better/Faster/Stronger as one-word stack), Avicii "Levels" (oh sometimes). Distinct from Mantra (which is a full sentence) — One-Word Repeat is a single syllable anchor.',
  'Octave Jump':           'HOOK STYLE: Octave jump — verse sits low and conversational; chorus LEAPS up an octave for dramatic vertical peak. The leap itself IS the hook — listener gets goosebumps from the interval, not the lyric. Mariah Carey signature, Whitney Houston signature, Adele signature. Examples: Whitney "I Will Always Love You" (verse low → "And I will always love you" octave belt), Dolly Parton "Jolene" (verse low → chorus high pitch), Mariah Carey "Emotions" (whistle register jumps), Adele "Rolling in the Deep" (verse → chorus belt), Bon Iver "Holocene" (falsetto leaps), Sia "Chandelier" (low pre-chorus → high chorus belt). Critical: keep the verse DELIBERATELY LOW so the leap registers — if the verse is already medium-pitch, the chorus has nowhere to go.',
  'Title Drop':            'HOOK STYLE: Title drop — the chorus IS the song\'s title, repeated 4-8 times. The most universal pop/rock craft move there is. The title is the song; the chorus delivers it. Examples: Journey "Don\'t Stop Believin\'", Toto "Africa", Cher "Believe", Britney "Toxic", Lizzo "Good as Hell", Foo Fighters "The Pretender", Outkast "Hey Ya", Ed Sheeran "Shape of You", Taylor Swift "Shake It Off", Bruno Mars "Just the Way You Are", Beyoncé "Halo", Lady Gaga "Bad Romance", Adele "Hello". The title MUST live in the chorus — don\'t bury it in verses. Every listener leaves remembering the title.',
  'Question Hook':         'HOOK STYLE: Question hook — chorus poses a question that engages the listener\'s curiosity (literal or rhetorical). Universal across pop, rock, R&B, hip-hop, country. Examples: Baha Men "Who Let The Dogs Out?", Train "Hey, Soul Sister", Pixies "Where Is My Mind?", Marvin Gaye "What\'s Going On?", Britney "Hit Me Baby One More Time" (the implicit "Why?"), Foo Fighters "Best of You" (is someone gettin\' the best...), Adele "Hello" (Hello, can you hear me?), Beyoncé "Single Ladies" (if you liked it then you shoulda put a ring on it — implicit). The question MUST end with a rising tone or unresolved phrasing — even without the literal question mark, the LISTENER has to feel the question. Lyric pattern: subject + verb + ? — "Who let X?" / "Where is Y?" / "Why don\'t Z?" / "Can you Z?".',
  'Counting Hook':         'HOOK STYLE: Counting hook — numbers create rhythmic build-up. The numbers ARE the hook. Universal across pop, hip-hop, rock, EDM, country. Often launches the chorus or pre-chorus, but can BE the chorus itself. Examples: Feist "1234", Fall Out Boy "Sugar We\'re Goin Down" (1-2-3-4 count-in), Lil Jon "Let\'s Go" (1, 2, 3, 4), Britney "Oops!... I Did It Again" (1, 2, 3 not only you and me), R. Kelly "Step in the Name of Love" (1, 2, 3, 4 to the floor), Carly Rae Jepsen "Call Me Maybe" (no counting but shares anatomy), DMX "Party Up" (Y\'all gon\' make me lose my mind...), Drake "0 to 100" (counting variant). The count MUST be locked to the BEAT — each number lands on a kick or snare hit, never free-floating. Pairs cleanly with One-Word Repeat or Title Drop as a launch pad.',
  'Final-Chorus Key Change': 'HOOK STYLE: Final-chorus key change — modulate UP by a half-step or whole-step (semitone or whole tone) for the FINAL chorus only, manufacturing a final emotional peak. The classic pop/R&B/Broadway ascension move. Critical: ONLY the last chorus modulates — earlier choruses stay in the original key, so the listener feels the lift specifically at the climax. Examples: Beyoncé "Love On Top" (FOUR consecutive key changes — the canonical maximum example), Whitney "I Will Always Love You" (final chorus +1 semitone), Bon Jovi "Livin\' on a Prayer" (final chorus +1 step), Bruno Mars "When I Was Your Man", Backstreet Boys "I Want It That Way" (final chorus +1 step), Bonnie Tyler "Total Eclipse of the Heart", Michael Jackson "Man in the Mirror" (gospel-mod final). Mark the modulation explicitly: emit [Modulation Up +1] or [Modulation Up +1 semitone] tag at the start of the final chorus AND note the key change in the SONG PROMPT.',
  'Wordless Singalong':    'HOOK STYLE: Wordless singalong — chorus uses non-lyric singalong syllables that don\'t require lyric memorization. The audience can join WITHOUT knowing the words. Universal across rock, pop, indie, gospel, anthem-rock, EDM. Pick the singalong syllable from: la-la-la, na-na-na, whoa-oh-oh, oh-oh-oh, do-do-do, ah-ah-ah, mmm-mmm-mmm, hey-hey-hey, ya-ya-ya. The pattern repeats 8-16+ times across the song. Examples: Beatles "Hey Jude" (na-na-na-na, na-na-na, hey Jude), MCR "Welcome to the Black Parade" (na-na-na-na, na-na, na-na), Daft Punk "One More Time" (vocoder wordless lead), Beyoncé "Single Ladies" (oh-oh-oh), Coldplay "Viva La Vida" (whoa-oh-oh-oh-oh-oh), Florence + the Machine "Dog Days Are Over" (whoa-oh build), MGMT "Kids" (oh-oh, oh-oh-oh), Of Monsters and Men "Little Talks" (whoa-oh-oh group chant), Edward Sharpe "Home" (group whoa-oh). Builds maximum crowd participation potential — works at festivals especially.',
  'Imperative / Command Hook':'HOOK STYLE: Imperative / command hook — chorus tells the LISTENER to DO something. Action verb at the start, listener is the implicit subject. Universal across hip-hop, pop, rock, EDM, country, dance. The imperative VERB does the work — pick it ruthlessly. Examples: Taylor Swift "Shake It Off" (shake!), Daft Punk + Pharrell "Get Lucky" (we\'re up all night to get lucky), Salt-N-Pepa "Push It" (push it real good), DJ Snake "Turn Down for What" (turn down — the negation IS the imperative), Lady Gaga "Just Dance" (just dance, gonna be okay), Avicii "Wake Me Up", Daft Punk "One More Time" (one more time, we\'re gonna celebrate), Cardi B "WAP" (the implicit invitation), 2 Unlimited "Get Ready for This", Pitbull "Don\'t Stop the Party". Strong verbs: Shake / Push / Get / Move / Turn / Hold / Stop / Wait / Run / Stay / Dance / Jump / Throw / Raise / Drop / Wake. Pairs with festival/anthem energy.',
  'Vocal Run / Melisma Hook':'HOOK STYLE: Vocal run / melisma hook — the chorus features a virtuosic vocal RUN (multiple notes on a SINGLE syllable). The runs ARE the hook — the listener remembers the melodic shape, not the words. Universal across R&B, gospel, modern pop, contemporary R&B, soul, vocal jazz. Examples: Mariah Carey "Emotions" (octave whistle runs), Whitney Houston "I Will Always Love You" (the iconic chorus runs on "I-I-I-I-I"), Beyoncé "Love On Top" (entire chorus is runs), Ariana Grande signature riffs ("Into You", "thank u, next", "7 rings"), Christina Aguilera "Beautiful" (run on "are beautiful no matter what they say"), Mary J. Blige "Family Affair" (signature melisma), Aretha Franklin entire catalog, Jazmine Sullivan modern catalog, H.E.R. signature runs. Mark vocal runs explicitly with the [Vocal Run] tag in the lyric output. Best paired with R&B / gospel / contemporary-pop / vocal-jazz substyles.',
  'Anaphora Hook':         'HOOK STYLE: Anaphora hook — every chorus line starts with the SAME word or phrase. The repetition at the START of each line drills the message and creates an emotional anchor. Universal across pop, rock, country, hip-hop, gospel, soul. Examples: Whitney "I Will Always Love You" ("I" anchor — "I will" / "I will" / "I will"), Backstreet Boys "I Want It That Way" ("I want / I never / I want"), Tom Petty "I Won\'t Back Down" ("I won\'t / I won\'t"), Gloria Gaynor "I Will Survive" ("I will / I will"), Beyoncé "Run the World" ("Who run / Who run / Who run"), Cher "If I Could Turn Back Time" ("If I could / If I could"), Eminem "I\'m Not Afraid" ("I\'m not / I\'m not"), Sia "Cheap Thrills" ("I love cheap / I love cheap"), Adele "Someone Like You" ("Never mind / Never mind"). The anaphora can be a single word ("I", "We", "You", "Don\'t") or a 2-3 word phrase ("Who run", "I won\'t", "If I could"). Chorus structure: ANCHOR-PHRASE + variation, ANCHOR-PHRASE + variation, etc.',
  // ─── Wave 4h additional universal hook patterns ───
  'Whisper-to-Shout':      'HOOK STYLE: Whisper-to-shout dynamic hook — chorus moves from whispered intimacy to belted catharsis WITHIN THE SAME SECTION. The dynamic shift IS the hook. Universal across alt-rock, indie, pop, R&B. Examples: Sia "Chandelier" (low pre-chorus → high chorus belt), Lana Del Rey "Born to Die" (whispered intro to belted resolve), Hozier "Take Me to Church" (build into chorus), Lorde "Royals" (sotto voce verse → chorus build), Florence + the Machine "Shake It Out" (intimate to roar), Adele "Hello" (controlled to release). Critical: the listener must FEEL the dynamic move — the production must drop with the vocal at whisper, then SLAM in at the shout. Don\'t flatten the dynamic.',
  'List Hook':             'HOOK STYLE: List hook — chorus is a LIST of things, names, places, or items. The enumeration IS the hook. Universal across pop, hip-hop, country, rock. Examples: Will Smith "Miami" (list of cities), Eminem "Without Me" (sequential listing), Billy Joel "We Didn\'t Start the Fire" (entire song is a chronological list), Jay-Z "PSA" (list of haters), Drake "Started From the Bottom" (list of milestones), Taylor Swift "Shake It Off" (list of haters\' moves), Ariana Grande "thank u, next" (ex-list). Pick a category — places / names / regrets / brands / dates / objects — and enumerate 4-8 items. The LIST is the structure; rhyme is secondary.',
  'Onomatopoeia Hook':     'HOOK STYLE: Onomatopoeia hook — sound-words AS the hook. The sound IS the meaning. Universal across hip-hop, pop, dance, EDM, kids. Examples: Black Eyed Peas "Boom Boom Pow" (boom + pow as the hook), Britney "Womanizer" (woman-woman-woman-izer), Cardi B / Megan "WAP" (the implicit splash), Soulja Boy "Crank That" (yuule), Pitbull "Hotel Room Service" (clap clap), Rihanna "Pon de Replay" (eh eh eh), Skee-Lo "I Wish" (oh oh oh). The sound-word lands on the BEAT — kick / snare / clap. Pair with One-Word Repeat or Counting Hook for layered hook architecture.',
  'Spelling Hook':         'HOOK STYLE: Spelling hook — chorus SPELLS a word, letter by letter. The spelling itself IS the hook. Limited but iconic. Examples: Aretha Franklin "Respect" (R-E-S-P-E-C-T find out what it means to me — the canonical spelling hook), Fergie "Glamorous" (G-L-A-M-O-R-O-U-S), N*SYNC "Bye Bye Bye" (no spelling but name-shape hook), Backstreet Boys "Larger Than Life" (the implicit), Bowling for Soup "1985" (spelling era), Jackson 5 "ABC" (alphabet as melody), Tribe Called Quest "Bonita Applebum" (name-spelling adjacent). Pick a 5-9 letter word that\'s the song\'s thesis — spell it once or twice in the chorus, drop one letter at a time on the beat. Each letter lands on a snare or clap.',
  'Repeat-with-Twist':     'HOOK STYLE: Repeat-with-twist hook — chorus repeats but the FINAL repetition changes one word/phrase to deliver a punchline or emotional turn. The expectation-then-subversion IS the hook. Universal across pop, hip-hop, country. Examples: Ed Sheeran "Shape of You" (last repetition rotates body part), Drake "In My Feelings" (rotating names — Kiki / Resha / JT), Taylor Swift "Style" (the final chorus shifts), Beyoncé "If I Were a Boy" (the final time the meaning flips), Cher "Believe" (auto-tune crack on the final repeat), Chappell Roan "Pink Pony Club" (final chorus subversion). Pattern: chorus 1 = X / chorus 2 = X / final chorus = X-but-one-word-changed. The change is small but POINTED.',
  'Antithesis Hook':       'HOOK STYLE: Antithesis / opposition hook — chorus pairs two CONTRASTING ideas in adjacent lines. The contrast IS the hook. Universal across pop, R&B, hip-hop, country. Examples: The Supremes "Stop! In the Name of Love" (stop + love — opposing actions), Lil Wayne "How to Love" (love + hate alternation), Beyoncé "If I Were a Boy" (boy/girl contrast), Whitney "How Will I Know" (knowing + not-knowing), Adele "Set Fire to the Rain" (fire + rain physical impossibility), Macklemore "Same Love" (the title is itself contrast — same/love), TLC "No Scrubs" (the negation IS the assertion). Build the chorus with PAIRED OPPOSITES: love/hate, near/far, alive/dead, light/dark, hot/cold, friend/enemy. Each line OPPOSES the previous — the contrast carries the meaning.',
  // Note: hookStyle is single-string by design (one pattern per song). The
  // "pick ONE per chorus" guidance is implicit — there's nothing to over-stack
  // at the API layer. Any future multi-select feature should re-add a meta
  // entry and gate it via the leading-underscore filter at lookup sites.
};

// Genre-level Suno bracket blueprints — used when no substyle is set
// Each entry: verse, chorus, bridge, outro, transitions[], delivery hints
const GENRE_SUNO_BRACKETS = {
  pop:        { verse:'[Verse | Intimate | Conversational]', chorus:'[Chorus | Anthemic | Full Production]', bridge:'[Bridge | Stripped | Vulnerable]', outro:'[Outro | Fading | Emotional]', transitions:['[Pre-Chorus | Building Tension]','[Post-Chorus | Hook Release | Instrumental]'], delivery:'Add [Falsetto] before high sustained notes. Add [Ad-libs] at the end of chorus lines. Use [Whispered] for the most intimate verse lines.' },
  hiphop:     { verse:'[16-bar Verse | Rap Verse | Lyrical]', chorus:'[Hook | Melodic | Anthemic]', bridge:'[Bridge | Introspective | Slower Flow]', outro:'[Outro | Ad-libs | Fade-Out]', transitions:['[Intro | Beat Intro | 8 bars]','[Beat Switch]'], delivery:'Add [Ad-libs] in parentheses on the same line as rap bars. Use [Double Time] for rapid-fire sections. Use [Triplet Flow] for rolling syllable density.' },
  rnb:        { verse:'[Verse | Silky | Groove-Led]', chorus:'[Hook | Soulful | Melodic Peak]', bridge:'[Bridge | Intimate | Emotional Confession]', outro:'[Outro Vamp | Ad-libs | Ascending]', transitions:['[Pre-Hook | Smooth Build]','[Post-Hook | Instrumental Breath]'], delivery:'Add [Falsetto] on high runs. Add [Ad-libs] throughout chorus (mark with parentheses). Use [Spoken] for bridge confessional lines.' },
  rock:       { verse:'[Verse | Gritty | Mid-Energy]', chorus:'[Chorus | Explosive | Power Chords | Cathartic]', bridge:'[Bridge | Breakdown | Raw]', outro:'[Outro | Heavy | Fade Out]', transitions:['[Intro | Guitar Riff]','[Pre-Chorus | Building Tension]','[Guitar Solo | Melodic]'], delivery:'Use [Screamed] on peak chorus lines. Use [Spoken] for bridge monologue moments. Mark gang vocals as [Crowd Sing-Along] on final chorus.' },
  country:    { verse:'[Verse | Storytelling | Conversational | Warm]', chorus:'[Chorus | Anthemic | Heartfelt | Full Band]', bridge:'[Bridge | Darkest Moment | Confessional]', outro:'[Outro | Reprise | Quiet Resolution]', transitions:['[Intro | Guitar Lick]','[Pre-Chorus | Emotional Setup]','[Steel Guitar Break]'], delivery:'Use [Spoken] for the most personal bridge lines. Add [Harmony] on the final chorus. Mark pedal steel moments as [Steel Guitar Breath] between sections.' },
  edm:        { verse:'[Verse | Low Energy | Atmospheric]', chorus:'[Drop | Maximum Energy | Bass Heavy | Euphoric]', bridge:'[Break | Atmospheric | Rebuilding]', outro:'[Outro | Gradual Fade | Atmospheric]', transitions:['[Intro | Atmospheric Build | 16 bars]','[Pre-Drop | Tension Build | Rising]','[Build Up | Tension | 8 bars]'], delivery:'Use [Spoken] or [Whispered] for any vocal lines in the drop. Mark the pre-drop as [Pre-Drop | Tension Build]. The drop itself replaces the traditional chorus.' },
  jazz:       { verse:'[Verse | Intimate | Swung | Close-Mic]', chorus:'[Chorus | Declaration | Warm | Soulful]', bridge:'[Bridge | Emotional Peak | Harmonic Tension]', outro:'[Outro | Scat | Fading]', transitions:['[Intro | Piano Intro | Cool]','[Jazz Solo | Melodic Improvisation]','[Bass Walk | Transition]'], delivery:'Use [Scat] for the outro vocal improvisation. Mark jazz fills as [Jazz Break | 4 bars]. Use [Spoken | Intimate] for reflective bridge lines.' },
  blues:      { verse:'[Verse | Storytelling | Call-Response | 12-bar]', chorus:'[Chorus | Declaration | Emotional Release]', bridge:'[Bridge | Guitar-Led | Confessional]', outro:'[Outro | Slow Burn | Fade]', transitions:['[Intro | Guitar Lick | Slow]','[Guitar Solo | Crying | Expressive]','[Harmonica Break]'], delivery:'Use [Spoken] for verse storytelling asides. Mark the turnaround as [Turnaround | Guitar]. Use [Wail] on the most emotionally intense lines.' },
  folk:       { verse:'[Verse | Intimate | Fingerpicked | Sparse]', chorus:'[Chorus | Communal | Singable | Warm]', bridge:'[Bridge | Acoustic | Confessional]', outro:'[Outro | Quiet | Resolution]', transitions:['[Intro | Fingerpicked Guitar]','[Instrumental Break | Acoustic]'], delivery:'Use [Whispered] for the most intimate verse lines. Use [Harmony] on the chorus — folk invites group singing. Mark fiddle moments as [Fiddle Break].' },
  metal:      { verse:'[Verse | Aggressive | Tight | Riff-Led]', chorus:'[Chorus | Maximum | Cathartic | Anthemic]', bridge:'[Bridge | Breakdown | Half-Time | Heavy]', outro:'[Outro | Heavy | Fade | Crushing]', transitions:['[Intro | Heavy Riff | Drop-Tuned]','[Pre-Chorus | Building Chaos]','[Guitar Solo | Shredding | Technical]','[Breakdown | Mosh Pit | Half-Time]'], delivery:`METAL VOCAL ARCHITECTURE — pick the SPECIFIC voice type for each section. Generic [Screamed] / [Clean Vocals] tags are too vague — Suno renders generic singing. Use these explicit types and the per-substyle recipe below.

VOCAL TYPES:
[Clean Belted] — chest-voice power singing. Hetfield (Metallica), Halford (Judas Priest), Dickinson (Iron Maiden), Layne Staley. Use for: melodic chorus, anthem moments, ballad sections.
[Mid Scream] — controlled mid-range yell, words intelligible. Corey Taylor (Slipknot), Chester Bennington (Linkin Park), Howard Jones (Killswitch). Use for: aggressive verse, pre-chorus tension.
[High Scream] — screeching upper-register attack with fry texture. Oli Sykes (BMTH), Sam Carter (Architects). Use for: breakdown peak, bridge climax, cathartic release.
[Fry Scream] — vocal-fry harsh scream. Most metalcore vocalists. Use for: verse aggression, syllable-by-syllable intensity.
[Low Growl] — death-metal guttural register. Cannibal Corpse, Mikael Åkerfeldt (Opeth death sections). Use for: death-metal verses, breakdown weight, doom-section dread.
[Pig Squeal] — inhaled gutturals. Deathcore signature. Use for: deathcore peaks ONLY, sparingly, never the whole song.
[Operatic] — classical-trained soaring vocal. Tarja Turunen, Floor Jansen, Sharon den Adel. Use for: symphonic metal, prog-metal contrast moments.
[Spoken Aggressive] — half-rapped half-shouted spoken word. Mike Shinoda (Linkin Park), Zack de la Rocha (RATM), Fred Durst. Use for: nu-metal verses, rap-metal sections, narrative bridges.
[Falsetto Scream] — high-register falsetto attack. Hair-metal era, King Diamond. Use for: power-metal climax, hair-metal hook tail.

PLACEMENT RULES:
• Verse default depends on substyle: thrash→bark, death→growl, metalcore→fry scream, nu-metal→rapped or spoken aggressive, classic→clean belted.
• Chorus defaults to CLEAN BELTED for contrast — the contrast IS the technique. Exception: black metal and death metal often keep harsh vocals through the chorus for genre purity.
• Breakdown is where the heaviest voice lives — [Low Growl] or [High Scream]. Choose ONE and commit; layering both at once creates muddy mix.
• Bridge can pivot to clean or operatic for emotional contrast (especially metalcore + symphonic metal).
• Outro: voice should fade with intensity, not energy — feedback + final scream + silence is the genre's signature ending.

NEVER use [Clean Vocals] alone — pick the specific clean type (belted vs falsetto vs operatic).
NEVER use [Screamed] alone — pick mid / high / fry / growl / pig-squeal.
The specificity is what gives Suno enough information to produce real metal vocals instead of generic rock yelling.

MANDATORY: Mark breakdowns explicitly as [Breakdown | Half-Time Feel | 8 bars] with the chosen vocal type. Mark the guitar solo position as [Guitar Solo | Shredding | 16 bars] (or 8 bars for shorter songs).` },
  reggae:     { verse:'[Verse | Conscious | Laid-Back | One-Drop]', chorus:'[Chorus | Anthemic | Uplifting | Singable]', bridge:'[Bridge | Dub | Atmospheric | Floating]', outro:'[Outro | Dub Vamp | Fading | Echo]', transitions:['[Intro | Riddim | One-Drop]','[Dub Break | Echo | Atmospheric]','[Bass Drop | Riddim]'], delivery:'Use [Spoken | Conscious] for spoken-word bridge lines. Mark the dub section as [Dub Break | Echoing | 8 bars]. Chorus should feel communal — add [Group Vocals].' },
  funk:       { verse:'[Verse | Groove-Led | Pocket | Syncopated]', chorus:'[Chorus | Euphoric | Full-Band | Tight]', bridge:'[Bridge | Breakdown | Bass-Heavy]', outro:'[Outro Vamp | Groove | Ad-libs | Fading]', transitions:['[Intro | Funk Groove | 8 bars]','[Horn Break | Punchy]','[Bass Solo | Funky]'], delivery:'Add [Ad-libs] throughout. Use [Falsetto] on funk screams and fills. Mark horn stabs in brackets: [Horn Stab | Accent]. The outro vamp is essential — mark it [Outro Vamp | Repeat and Fade].' },
  soul:       { verse:'[Verse | Testimony | Intimate | Gospel-Inflected]', chorus:'[Chorus | Declaration | Emotional Peak | Full]', bridge:'[Bridge | Darkest Moment | Raw | Confessional]', outro:'[Outro Vamp | Ascending | Ad-libs]', transitions:['[Pre-Chorus | Building]','[Instrumental Break | Soulful]'], delivery:'Use [Falsetto] on soaring lines. Use [Spoken] for bridge confessionals. Mark call-and-response in the outro: [Call] line then [Response] line.' },
  latin:      { verse:'[Verse | Narrative | Rhythmic | Conversational]', chorus:'[Chorus | Celebratory | Dance | Anthemic]', bridge:'[Bridge | Romantic | Intense | Passionate]', outro:'[Outro | Montuno | Fading | Dance]', transitions:['[Intro | Percussion Intro]','[Coro | Call and Response | Repeated]','[Instrumental Solo | Latin]'], delivery:'Mark the coro (chorus hook) as [Coro | Singable | Repeated]. Use [Percussion Break] between sections. Add [Spoken | Passionate] for bridge lines.' },
  electronic: { verse:'[Verse | Low Energy | Atmospheric | Melodic]', chorus:'[Chorus | Electronic | Synth-Led | Euphoric]', bridge:'[Bridge | Deconstructed | Minimal | Floating]', outro:'[Outro | Fading | Atmospheric]', transitions:['[Intro | Synth Pad | Evolving]','[Pre-Chorus | Rising | Filter Sweep]','[Synth Drop | Textural]'], delivery:'Use [Whispered] or [Vocoded] for processed vocal moments. Mark synth solos as [Synth Solo | Melodic]. Use [Atmospheric Break] for textural interludes.' },
  indie:      { verse:'[Verse | Intimate | Lo-Fi | Conversational]', chorus:'[Chorus | Anthemic | Jangly | Cathartic]', bridge:'[Bridge | Quiet | Reflective | Unexpected]', outro:'[Outro | Fading | Bittersweet]', transitions:['[Intro | Guitar Intro | Textured]','[Pre-Chorus | Building]','[Instrumental Break | Lo-Fi]'], delivery:'Use [Spoken] for the most confessional bridge lines. Use [Falsetto] on emotional peaks. Mark lo-fi texture moments as [Texture | Atmospheric].' },
  classical:  { verse:'[Movement I | Exposition | Thematic]', chorus:'[Refrain | Orchestral | Climactic]', bridge:'[Development | Tension | Harmonic Exploration]', outro:'[Coda | Resolution | Fading]', transitions:['[Intro | Orchestral | Stately]','[Interlude | Chamber | Intimate]'], delivery:'Use [Solo | Melodic] for lead instrument passages. Mark dynamic shifts: [Fortissimo] for climax, [Pianissimo] for intimate moments. Use [Fermata] on held resolution notes.' },
  neosoul:    { verse:'[Verse | Groove-Led | Conversational | Space]', chorus:'[Chorus | Soulful | Declaration | Full]', bridge:'[Bridge | Half-Time | Darkest Moment | Confessional]', outro:'[Outro Vamp | Escalating | Ad-libs | Free]', transitions:['[Intro | Instrumental | Groove Sets First]','[Instrumental Break | Dilla Feel]'], delivery:'Use [Falsetto] on high runs. Add [Ad-libs] with (parentheses) throughout chorus. Use [Spoken | Intimate] for bridge. The outro vamp must be marked [Outro Vamp | Escalating] — it is the most important section.' },
  gospel:     { verse:'[Verse | Testimony | Lead Vocal | Intimate]', chorus:'[Chorus | Declaration | Call and Response | Mass Choir]', bridge:'[Bridge | Shout Moment | Vamp | Climax]', outro:'[Outro Vamp | Praise | Ascending | Full Choir]', transitions:['[Pre-Chorus | Testimony Rising]','[Vamp | Repeat and Escalate]'], delivery:'Mark call-and-response: Lead line then [Response | Congregation]. Use [Shout] for the most explosive bridge moments. The outro vamp is sacred — mark every escalating line [Escalating Vamp].' },
  reggaeton:  { verse:'[Verse | Dembow | Narrative | Rhythmic]', chorus:'[Chorus | Perreo | Anthemic | Dance]', bridge:'[Bridge | Romantic | Intense | Trap-Influenced]', outro:'[Outro | Dembow Vamp | Fading]', transitions:['[Intro | Dembow Beat | 8 bars]','[Pre-Chorus | Rising | Anticipation]','[Breakdown | Dembow | Half-Time]'], delivery:'Use [Spoken | Seductive] for intimate bridge lines. Mark the dembow rhythm sections as [Dembow | High Energy]. Use [Ad-libs] in parentheses throughout. The chorus should feel like a dance floor moment — mark it [Perreo | Maximum Energy].' },
  ss:         { verse:'[Verse | Fingerpicked | Intimate | Diary-Entry]', chorus:'[Chorus | Emotional Release | Singable | Warm]', bridge:'[Bridge | Confessional | Sparse | Just Guitar]', outro:'[Outro | Quiet Resolution | Fingerpicked]', transitions:['[Intro | Fingerpicked Guitar | Solo]','[Instrumental Break | Intimate | Acoustic]'], delivery:'Use [Whispered] on the most confessional lines — the ones that feel almost too personal to sing. Use [Spoken] for bridge monologue moments. Silence between phrases is as important as the notes — mark space with [Breath | Pause]. Outro should dissolve naturally.' },
  altrock:    { verse:'[Verse | Jangly | Textured | Introspective]', chorus:'[Chorus | Cathartic | Anthemic | Distorted]', bridge:'[Bridge | Quiet | Unexpected Turn | Lo-Fi]', outro:'[Outro | Noise | Fading | Feedback]', transitions:['[Intro | Guitar Texture | Evolving]','[Pre-Chorus | Building Unease]','[Guitar Solo | Melodic | Expressive]','[Breakdown | Sparse | Quiet]'], delivery:'Use [Spoken] for the most vulnerable bridge lines. Use [Shouted] for the emotional peak of the final chorus. Mark feedback and noise moments as [Feedback | Atmospheric]. The outro should feel unresolved and fading — mark it [Outro | Noise Fading].' },
  afrobeats:  { verse:'[Verse | Narrative | Afro-Rhythmic | Conversational]', chorus:'[Chorus | Celebratory | Dance | Call and Response]', bridge:'[Bridge | Romantic | Highlife Influence | Melodic]', outro:'[Outro | Groove Vamp | Ad-libs | Fading]', transitions:['[Intro | Percussion Intro | Afro Groove]','[Pre-Chorus | Rising | Anticipation]','[Afrobeats Break | Percussion | 8 bars]'], delivery:'Use [Ad-libs] throughout — Afrobeats thrives on vocal improvisation. Mark call-and-response sections: [Call] then [Response]. Use [Spoken | Conversational] for narrative asides. The groove never stops — mark transitions as [Groove Continues | Percussion].' },
  kpop:       { verse:'[Verse | Sleek | Choreography-Ready | Cool]', chorus:'[Chorus | Massive | Melodic Peak | Anthemic]', bridge:'[Bridge | Rap Section | Intense | Shift]', outro:'[Outro | Cool Down | Melodic | Fade]', transitions:['[Intro | Instrumental Hook | 8 bars]','[Pre-Chorus | Rising | Filter Build]','[Post-Chorus | Hook Reinforcement | Dance Break]','[Rap Verse | Punchy | High Energy]'], delivery:'K-Pop uses layered delivery — mark the main vocal as [Lead Vocal] and harmonies as [Vocal Stack | Layered]. Use [Rap | Punchy] for rap sections. The post-chorus dance break is essential — mark it [Dance Break | Instrumental | 8 bars]. Use [Falsetto] on high melodic peaks.' },
  punk:       { verse:'[Verse | Aggressive | Fast | Raw]', chorus:'[Chorus | Maximum | Anthemic | Gang Vocals]', bridge:'[Bridge | Breakdown | Half-Time | Spoken]', outro:'[Outro | Feedback | Abrupt End]', transitions:['[Intro | Power Chords | Fast | 4 bars]','[Pre-Chorus | Building Aggression]','[Breakdown | Slow | Heavy | 4 bars]'], delivery:'Use [Shouted] on all verse lines — punk is yelled, not sung. Use [Gang Vocals] on the chorus — everyone sings together. Use [Spoken | Angry] for bridge monologue. Mark the ending as [Abrupt End] — punk songs often cut off hard. No fade outs.' },
  children:   { verse:'[Verse | Teaching | Playful | Singable]', chorus:'[Chorus | Singalong | Motion Cues | Joyful]', bridge:'[Bridge | Ask a Question | Wonder | Interactive]', outro:'[Outro | Repeat Together | Gentle | Resolution]', transitions:['[Intro | Playful Instrumental]','[Clap Break | Rhythmic | Fun]','[Call and Response | Simple]'], delivery:'Use [All Together] to signal group participation moments. Mark motion cues inline: [Clap Here], [Stomp Here], [Jump Here]. Use [Whispered | Gentle] for lullaby sections. Keep delivery tags simple — children respond to clear, consistent signals.' },
  parody:     { verse:'[Verse | Sincere Delivery | Absurd Content | Straight-Faced]', chorus:'[Chorus | Comedic Payoff | Maximum Commitment | Catchy]', bridge:'[Bridge | Escalation | Most Unhinged Moment]', outro:'[Outro | Callback | Final Punchline]', transitions:['[Pre-Chorus | Tension Build | Serious Face]','[Instrumental Break | Genre-Authentic]'], delivery:'The music must be COMPLETELY sincere — [Sincere | No Winking]. Comedy lives in lyrics only. Use [Spoken | Deadpan] for the most absurd bridge lines. The final line of the song is the biggest punchline — mark it [Punchline | Final Line].' },
  comedy:     { verse:'[Verse | Setup | Premise Established | Conversational]', chorus:'[Chorus | Comedic Hook | Maximum Funny | Catchy]', bridge:'[Bridge | Darkest Point | Most Unhinged | Escalation]', outro:'[Outro | Final Punchline | Payoff | Callback]', transitions:['[Pre-Chorus | Tension | Stakes Rising]','[Instrumental Break | Comedic Timing]'], delivery:'Use [Spoken | Deadpan] for setup lines. Use [Shouted | Committed] for the chorus punchlines. Mark the callback in the outro as [Callback | Punchline Payoff]. The final line of the entire song is THE punchline — mark it [Final Punchline | Song Ends Here].' },
  tvmusical:  { verse:'[Verse | Character Voice | Dramatic | Scene-Setting]', chorus:'[Chorus | Belted | Emotional Peak | Theatrical]', bridge:'[Bridge | Darkest Moment | Turning Point | Intimate]', outro:'[Outro | Resolution | Reprise Melody | Curtain]', transitions:['[Intro | Orchestral Swell | Cinematic]','[Pre-Chorus | Tension Build | Dramatic]','[Underscore | Dialogue Ready]'], delivery:'Use [Belted] for the biggest theatrical moments. Use [Spoken | In Character] for dialogue-adjacent lines. Mark the dramatic turning point as [Turning Point | Key Change | Climax]. TV themes get [Theme Sting] at the end. Jingles get [Product Name | Sung | Catchy] on every chorus.' },
};

module.exports = { GENRE_AGENTS, buildGenreAgentSystem, LUCKY_TOPICS, LUCKY_MOODS, LUCKY_STRUCTURES, LUCKY_VOCALS, HOOK_STYLE_NOTES, GENRE_SUNO_BRACKETS };
