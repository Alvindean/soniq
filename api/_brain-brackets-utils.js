// SONIQ Brain — Substyle brackets, bracket instructions and small shared helpers. (A part of _brain.js, which exports everything.)
const { GENRE_SUNO_BRACKETS } = require('./_brain-agents-lucky');

const SUBSTYLE_BRACKETS={
  'G-Funk':            { verse:'[16-bar Verse | Laid-Back | West Coast]', hook:'[Hook | Sung | Smooth | Nate Dogg style]', extra:['[Synth Whine Break]','[Outro Vamp]'] },
  'Bay Area':          { verse:'[16-bar Verse | Hyphy | High Energy]',   hook:'[Hook | Hyphy | Call and Response | Crowd]', extra:['[Ghost Ride Break]','[Outro | Ad-libs]'] },
  'Down South':        { verse:'[16-bar Verse | Southern Drawl]',         hook:'[Hook | Southern | Chant | Slow]',           extra:['[Trunk Music Break]','[Outro Vamp]'] },
  'Crunk':             { verse:'[8-bar Verse | Rapid | Punchy]',          hook:'[Hook | Screamed | Call and Response | Crunk]', extra:['[Crunk Break]','[Crowd Chant]'] },
  'Chopped & Screwed': { verse:'[16-bar Verse | Chopped | Slowed]',       hook:'[Hook | Chopped | Syrupy | Slow]',            extra:['[Screwed Break]','[Chopped Ad-libs]'] },
  'Trap':              { verse:'[12-bar Verse | Trap | Rap Verse]',        hook:'[Hook | Melodic | Auto-Tune]',               extra:['[Trap Break]','[Outro | Fade-Out]'] },
  'Boom Bap':          { verse:'[16-bar Verse | Boom Bap | Dense]',       hook:'[Hook | Rapped | Chanted]',                  extra:['[Boom Bap Break]','[Outro]'] },
  'Melodic Rap':       { verse:'[16-bar Verse | Rap Verse | Melodic]',    hook:'[Hook | Sung | Melodic | Auto-Tune]',        extra:['[Bridge | Sung]','[Outro | Fade-Out]'] },
  'Drill':             { verse:'[16-bar Verse | Drill | Dark]',            hook:'[Hook | Melodic | Dark | Drill]',            extra:['[Drill Break]','[Outro]'] },
  'East Coast':        { verse:'[16-bar Verse | Boom Bap | Lyrical]',     hook:'[Hook | Chanted | Anthemic]',                extra:['[Boom Bap Break]','[Outro]'] },
  'Midwest':           { verse:'[16-bar Verse | Soulful | Rap Verse]',    hook:'[Hook | Sung | Soul | Chipmunk]',            extra:['[Soul Break]','[Outro Vamp]'] },
  'Cloud Rap':         { verse:'[16-bar Verse | Hazy | Slow Flow]',       hook:'[Hook | Ethereal | Whispered | Melodic]',    extra:['[Ambient Break]','[Outro | Fade-Out]'] },
  'Phonk':             { verse:'[16-bar Verse | Pitched-Down | Demonic Cadence]', hook:'[Hook | Distorted Chant | Memphis Slowed]', extra:['[Cowbell Break | 8 bars | Drift Section]','[Vocal Chop | Pitched-Down Memphis Sample]','[Outro | Distorted 808 Fade]'] },
  'Lyrical/Conscious': { verse:'[16-bar Verse | Lyrical | Dense]',        hook:'[Hook | Chanted | Anthemic | Conscious]',    extra:['[Spoken Word Bridge]','[Outro]'] },
  'Old School':        { verse:'[16-bar Verse | Old School | Boom Bap]',  hook:'[Hook | Rapped | Classic]',                  extra:['[Scratch Break]','[Outro]'] },
  // Neo-Soul
  'Classic Neo-Soul':  { verse:'[Verse | Groove-Led | Conversational]',     hook:'[Chorus | Soulful | Declaration]',          extra:['[Outro Vamp | Escalating Ad-libs]','[Bridge | Half-Time Feel]'] },
  'Hip-Hop Neo-Soul':  { verse:'[Verse | Rap-Soul | Dilla Feel]',            hook:'[Chorus | Sung | Soul]',                    extra:['[Rap Bridge | Bars]','[Outro Vamp]'] },
  'Neo-Soul Ballad':   { verse:'[Verse | Intimate | Space-Between-Lines]',   hook:'[Chorus | Emotional Peak | Runs]',          extra:['[Bridge | Darkest Point]','[Outro Vamp | Vocal Improvisation]'] },
  'Psychedelic Soul':  { verse:'[Verse | Cosmic | Layered]',                 hook:'[Chorus | Transcendent | Soulful]',         extra:['[Psychedelic Break | Textures]','[Outro Vamp | Hypnotic]'] },
  // Gospel
  'Traditional Gospel':{ verse:'[Verse | Testimony | Lead Vocal]',           hook:'[Chorus | Declaration | Call and Response]',extra:['[Bridge | Shout Moment | Vamp]','[Outro Vamp | Choir]'] },
  'Contemporary Gospel':{ verse:'[Verse | Testimony | Modern]',              hook:'[Chorus | Celebratory | Mass Choir]',       extra:['[Bridge | Vamp | Repeat and Escalate]','[Outro | Full Choir]'] },
  'Worship / CCM':     { verse:'[Verse | Intimate | Setup]',                 hook:'[Chorus | Congregational | Singable]',      extra:['[Bridge | Highest Moment | Repeat]','[Outro | Worship Vamp]'] },
  'Gospel Hip-Hop':    { verse:'[16-bar Verse | Rap | Testimony]',           hook:'[Hook | Gospel | Celebratory]',             extra:['[Bridge | Spiritual Peak]','[Outro | Praise Vamp]'] },
  // Children
  'Singalong / Playful':{ verse:'[Verse | Teaching | Playful]',              hook:'[Chorus | Singalong | Motion Cues]',        extra:['[Clap Break]','[Outro | Repeat Chorus Together]'] },
  'Educational':       { verse:'[Verse | Discovery | Wonder]',               hook:'[Chorus | Remember This | Simple]',         extra:['[Bridge | Ask a Question]','[Outro | Recap]'] },
  'Lullaby / Bedtime': { verse:'[Verse | Soft | Safe | Descending Melody]',  hook:'[Chorus | Gentle | Soothing | Love]',       extra:['[Bridge | Quieter]','[Outro | Drift | Fade]'] },
  'Silly / Nonsense':  { verse:'[Verse | Absurd | Committed | Straight-Face]',hook:'[Chorus | Maximum Silly | Repeat]',        extra:['[Bridge | Even Sillier]','[Outro | Nonsense Vamp]'] },
  // Parody
  'Genre Parody':      { verse:'[Verse | Mirror Original Genre]',          hook:'[Chorus | Comedic Payoff | Sincere Delivery]', extra:['[Bridge | Escalation]','[Outro | Callback]'] },
  'Pop Parody':        { verse:'[Verse | Upbeat | Absurd Subject]',         hook:'[Chorus | Catchy | Ridiculous]',              extra:['[Pre-Chorus | Tension Build]','[Bridge | Subvert]'] },
  'Rap Parody':        { verse:'[16-bar Verse | Rap Flow | Deflating Topic]', hook:'[Hook | Rapped | Anti-Climactic]',          extra:['[Rap Break | Commitment Bit]','[Outro | Punchline]'] },
  'Ballad Parody':     { verse:'[Verse | Restrained | Setup Trivial Topic]', hook:'[Chorus | Epic | Overdramatic | Trivial]',  extra:['[Pre-Chorus | Tension]','[Bridge | Darkest Version | Climax]'] },
  // Comedy
  'Absurdist':         { verse:'[Verse | Straight-Faced | Absurd Logic]',   hook:'[Chorus | Committed | Ridiculous Premise]',  extra:['[Bridge | Escalation | Unhinged]','[Outro | Dream Logic]'] },
  'Dark Comedy':       { verse:'[Verse | Upbeat | Dark Subject]',           hook:'[Chorus | Cheerful | Uncomfortable Truth]',  extra:['[Bridge | Darkest Point]','[Outro | Casual Resolution]'] },
  'Satirical':         { verse:'[Verse | Exaggerated | Target Established]', hook:'[Chorus | Satirical | Repeated Accusation]',extra:['[Bridge | Killing Blow]','[Outro | Ironic]'] },
  'Observational':     { verse:'[Verse | Conversational | Relatable]',      hook:'[Chorus | Universal Frustration | Catchy]',  extra:['[Bridge | Specific Detail]','[Outro | Acceptance]'] },
  'Musical Roast':     { verse:'[Verse | Setup Target]',                    hook:'[Chorus | Roast | Repeated Charge]',         extra:['[Bridge | Killing Blow]','[Outro | Final Joke]'] },
  // TV / Musical
  'TV Theme':          { verse:'[Intro | Premise Setup]',                   hook:'[Theme Hook | Show Title | Catchy]',         extra:['[Instrumental Tag]','[Outro Sting]'] },
  'Broadway / Show Tune': { verse:'[Verse | Character Voice | Dramatic]',  hook:'[Chorus | Belted | Emotional Peak]',         extra:['[Pre-Chorus | Tension Build]','[Bridge | Darkest Moment | Turning Point]'] },
  'Disney-Style':      { verse:'[Verse | Wonder | I Want Song]',            hook:'[Chorus | Magical | Soaring | Big Dream]',   extra:['[Pre-Chorus | World Responds]','[Bridge | Dark Moment | Hope]'] },
  'Jingle / Ad':       { verse:'[Verse | Problem | Pain Point]',            hook:'[Chorus | Product Name | Benefit | Catchy]', extra:['[Instrumental Tag]','[Outro | Call to Action]'] },
  'Sitcom Theme':      { verse:'[Intro | Premise | Warm]',                  hook:'[Theme Hook | Show World | Inviting]',       extra:['[Instrumental Break]','[Tag | Laugh Track Ready]'] },
  'Prestige Drama Theme': { verse:'[Intro | Atmosphere | Stakes]',          hook:'[Theme | Melancholic | Foreboding]',         extra:['[Instrumental Swell]','[Outro | Fade]'] },
  // Singer-Songwriter substyles
  'Confessional / Diary':    { verse:'[Verse | Whispered | Specific Detail]',          hook:'[Chorus | Restrained | Emotional Center]',     extra:['[Bridge | Most Vulnerable Line]','[Outro | Fingerpicked Fade]'] },
  'Storyteller / Narrative': { verse:'[Verse | Character Setup | Scene]',              hook:'[Chorus | Refrain | Emotional Anchor]',        extra:['[Bridge | Story Turn | Reveal]','[Outro | Image That Stays]'] },
  'Folk-leaning':            { verse:'[Verse | Image-Stacked | Modal]',                hook:'[Chorus | Melodic Refrain | Open-Tuned Guitar]', extra:['[Instrumental Break | Fingerpicked]','[Outro | Drone Resolve]'] },
  'Indie-leaning':           { verse:'[Verse | Cracked Vocal | Cryptic]',              hook:'[Chorus | Repeated Phrase | Layered Texture]', extra:['[Bridge | Wordless Vocal Layer]','[Outro | Texture Fade]'] },
  'Country-leaning':         { verse:'[Verse | Conversational | Geography]',           hook:'[Chorus | Pedal Steel Lift | Singable]',       extra:['[Bridge | New Perspective]','[Outro | Steel Vamp]'] },
  'Piano-based':              { verse:'[Verse | Piano-Led | Whispered]',                hook:'[Chorus | Belted | Piano Counter-Line]',       extra:['[Bridge | Stripped to Piano Alone]','[Outro | Final Piano Line]'] },
  'Anti-folk / Lo-fi':       { verse:'[Verse | Conversational | Imperfect]',           hook:'[Chorus | Off-Hand | Refrain]',                extra:['[Tape Break | Cassette Glitch]','[Outro | Spoken Fade]'] },
  'Through-composed':        { verse:'[Movement 1 | Establishing]',                    hook:'[Movement 2 | Development]',                   extra:['[Movement 3 | Recapitulation Transformed]','[Coda | Final Image]'] },
  // Metal substyles (12 — Nu-Metal is the rap-metal headline; the rest cover the tradition's main lineages)
  'Classic Metal':           { verse:'[Verse | Galloping Riff | Mid-Tempo | Clean Belted]',          hook:'[Chorus | Anthemic Clean | Twin-Guitar Harmony]',                  extra:['[Pre-Chorus | Building Riff]','[Guitar Solo | Melodic | Twin-Lead Harmony]','[Outro | Riff Reprise]'] },
  'Nu-Metal':                { verse:'[Verse | Rapped | Aggressive | Half-Time Chug]',              hook:'[Chorus | Clean Belted | Cathartic | Power Chords]',               extra:['[Pre-Chorus | Building Tension]','[Breakdown | Screamed | Half-Time Mosh | 8 bars]','[Bridge | DJ Scratch | Industrial Texture]','[Final Chorus | Layered Clean + Backing Screams]'] },
  'Metalcore':               { verse:'[Verse | Riff-Driven | Fry Scream]',                           hook:'[Chorus | Clean Belted | Melodic Hook]',                            extra:['[Pre-Chorus | Tension Build]','[Breakdown | 8-string Crush | Half-Time | 8 bars]','[Bridge | Clean Pivot | Atmospheric]','[Final Chorus | Layered Clean + Backing Screams]'] },
  'Thrash':                  { verse:'[Verse | Fast Chug | Aggressive Bark]',                       hook:'[Chorus | Shouted Group | Power Chord Anthem]',                    extra:['[Pre-Chorus | Tempo Surge]','[Guitar Solo | Shredding | Technical | 16 bars]','[Breakdown | Half-Time Crush | 8 bars]'] },
  'Death Metal':             { verse:'[Verse | Tremolo Picking | Low Growl]',                       hook:'[Chorus | Brutal | Group Growl]',                                  extra:['[Blast Beat Section | 8 bars]','[Guitar Solo | Atonal | Technical]','[Breakdown | Slowed Crush | Pig-Squeal Accents]'] },
  'Black Metal':             { verse:'[Verse | Tremolo Wall | Shrieked]',                           hook:'[Chorus | Atmospheric | Layered Shrieks]',                         extra:['[Blast Beat | Atmospheric Wall | 16 bars]','[Acoustic Interlude | Folk | 8 bars]','[Outro | Tremolo Fade | Fading into Wind]'] },
  'Doom Metal':              { verse:'[Verse | Slow Sludge Riff | Despairing Clean]',               hook:'[Chorus | Sustained Power | Single-Chord Doom]',                   extra:['[Bridge | Drone | Single Chord | 16 bars]','[Outro | Slow Decay | Feedback Wall]'] },
  'Power Metal':             { verse:'[Verse | Galloping | Soaring Clean]',                         hook:'[Chorus | Anthemic Belted | Choir Layers]',                        extra:['[Pre-Chorus | Speed Build]','[Guitar Solo | Neoclassical Shred | 16 bars]','[Final Chorus | Double-Time Belt | Key Up +1]'] },
  'Symphonic Metal':         { verse:'[Verse | Orchestra Bed | Operatic Female Lead]',              hook:'[Chorus | Choir + Belt | Cinematic Strings]',                      extra:['[Pre-Chorus | String Build]','[Bridge | Spoken Word or Whispered]','[Final Chorus | Full Orchestra + Belt]'] },
  'Progressive Metal':       { verse:'[Verse | Odd Time Signature | Technical Clean]',              hook:'[Chorus | Hooks Through Complexity]',                              extra:['[Instrumental Section | Polymetric | 16 bars]','[Bridge | Atmospheric Pivot]','[Outro | Polyrhythmic Resolution]'] },
  'Djent':                   { verse:'[Verse | Polyrhythmic Chug | Mid-Range Clean or Scream]',     hook:'[Chorus | Soaring Clean | Wall of 7-string Chug]',                 extra:['[Breakdown | 7-string Djent | Polymetric | 8 bars]','[Bridge | Ambient Clean]','[Outro | Polyrhythmic Resolve]'] },
  'Melodic Death Metal':     { verse:'[Verse | Gothenburg Twin Guitar | Growl]',                    hook:'[Chorus | Melodic Twin Lead | Mid Scream]',                        extra:['[Bridge | Acoustic Interlude | 8 bars]','[Guitar Solo | Harmonic Minor | Melodic | 16 bars]'] },
  // Metal — extended substyles (Screamo crosses the emo border; Avant-Garde captures System of a Down / Mr. Bungle)
  'Screamo':                 { verse:'[Verse | Fry Scream | Riff-Driven]',                          hook:'[Chorus | Clean Belted | Melodic Pivot | Layered Scream + Clean]', extra:['[Pre-Chorus | Tension Build | Layered Scream Backing]','[Breakdown | Half-Time Crush | Group Scream | 8 bars]','[Bridge | Whispered or Stripped Clean | Vulnerable]','[Final Chorus | Layered Clean + Backing Screams | Catharsis Peak]'] },
  'Avant-Garde Metal':       { verse:'[Verse | Vocal Character Switch | Folk Modal Riff]',          hook:'[Chorus | Operatic Belted | Clown Voice Pivot | Choir Layer]',     extra:['[Pre-Chorus | Tempo Disruption | Tense Clean]','[Bridge | Spoken Aggressive | Folk Instrument Pivot]','[Breakdown | Group Scream | Surreal Imagery | 8 bars]','[Outro | Operatic Wail Into Silence]'] },
  // Alt-Rock — extended substyles (Post-Grunge / Adult Alt-Rock / Reggae-Rock cover Nickelback / Goo Goo Dolls / Sublime / Train territory)
  'Post-Grunge':             { verse:'[Verse | Crunchy Distorted | Mid-Tempo | Clean Sustained]',   hook:'[Chorus | Cathartic Belted | Power Chord Wall | Singalong]',       extra:['[Pre-Chorus | Drop to Acoustic Layer | Tension Pivot]','[Bridge | Half-Time Acoustic | Confession]','[Final Chorus | Layered Belt + Backing Harmony]','[Outro | Sustained Power Chord | Slow Decay]'] },
  'Adult Alt-Rock':          { verse:'[Verse | Open-Strum Acoustic | Conversational Clean]',        hook:'[Chorus | Soaring Belted | String Pad Build | Power-Pop Drums]',   extra:['[Pre-Chorus | String Swell | Quiet-Loud Pivot]','[Bridge | Stripped to Piano or Acoustic | Vulnerable]','[Final Chorus | Full Band + Backing Harmony | Cathartic Build]','[Outro | Ringing Acoustic | Slow Fade]'] },
  'Reggae-Rock':             { verse:'[Verse | Half-Rapped | Skank Guitar | Walking Bass]',         hook:'[Chorus | Sung Melodic | Reggae Skank | Surf Vibe]',               extra:['[Pre-Chorus | Build to Chorus | Snare Roll]','[Bridge | Dub Echo Section | Bass-Forward]','[Outro | Skank Fade | Ambient Surf]'] },
  // Alt-Rock — Emo enrichment (was thin — bracket structure now matches Sunny Day / Jimmy Eat World / Dashboard / Death Cab lineage)
  'Emo':                     { verse:'[Verse | Open-Tuned Ringing Guitar | Vulnerable Clean]',      hook:'[Chorus | Belted Catharsis | Half-Time Emotional Build]',          extra:['[Pre-Chorus | Drum Build | Quiet-to-Loud Pivot]','[Bridge | Whispered or Cracked Voice | Stripped]','[Final Chorus | Layered Backing Harmony + Cymbal Swell]','[Outro | Ringing Acoustic | Slow Decay]'] },
  // Punk — Pop-Punk enrichment (Blink-182 / Green Day / MCR / Fall Out Boy / All Time Low / Paramore lineage)
  'Pop-Punk':                { verse:'[Verse | Power Chord Drive | Clean Pop-Punk Sneer]',          hook:'[Chorus | Anthemic Chant | Singalong | Power Chord Wall]',         extra:['[Pre-Chorus | Build | Tension Pivot]','[Bridge | Half-Time Acoustic OR Breakdown Chant]','[Final Chorus | Layered Group Vocal | Crowd-Ready | Whoa-Oh Tag]'] },
  // Jazz substyles (12) — instrumental-dominant tradition. Section "verse/hook" maps to head/solo for instrumental form;
  // vocal tradition substyles (Vocal Jazz, Standards-leaning Big Band) follow the AABA / verse-chorus standard form.
  'Bebop':                   { verse:'[Head | Theme Statement | 12 or 32 bars | Sax + Trumpet Unison]',     hook:'[Solo | Improvised Lines | Rapid 8th-Notes | Chord Changes]',         extra:['[Trades | 4s with Drums | 4 bars each]','[Bridge | Bridge Changes | Reharmonisation]','[Out-Head | Theme Reprise]','[Outro | Tag | Final Cadence]'] },
  'Cool Jazz':               { verse:'[Head | Restrained Theme | Mid-Tempo | Mute Trumpet]',               hook:'[Solo | Sparse Phrasing | Modal or Diatonic | Behind-Beat]',          extra:['[Comping | Piano Block Chords]','[Walking Bass | Subdued]','[Trade | Brushed Snare 8s]','[Out-Head | Restrained Reprise]'] },
  'Hard Bop':                { verse:'[Head | Bluesy Theme | Soulful Unison | Mid-Fast Swing]',            hook:'[Solo | Blues-Inflected Improv | Earthy | Funky Comping]',            extra:['[Bridge | Reharm or Modulation]','[Trades | 4s | Sax / Trumpet / Piano]','[Vamp | Funky Pattern | 8 bars]','[Out-Head | Theme Plus Tag]'] },
  'Modal Jazz':              { verse:'[Head | Modal Theme | Dorian or Mixolydian | Sustained]',            hook:'[Solo | Modal Improv | One-Chord Vamp | Spacious]',                   extra:['[Modal Vamp | 8 or 16 bars | Single Mode]','[Mode Pivot | Move to New Mode]','[Sustained Outro | Modal Resolution]','[Cymbal Wash | Atmospheric Texture]'] },
  'Free Jazz':               { verse:'[Free Section | Collective Improv | No Time | Atonal]',              hook:'[Theme Fragment | Brief Unison | Reasserted Mid-Storm]',              extra:['[Solo | Screaming Sax | Multiphonics | Extended Technique]','[Group Density | All-In Cacophony | 16+ bars]','[Drone Section | Sustained Pitch]','[Outro | Decay to Silence]'] },
  'Jazz Fusion':             { verse:'[Head | Composed Theme | Odd Time or Funk Groove | Synth + Electric Piano]', hook:'[Solo | Electric Lead | Distorted Guitar or Synth | Over Vamp]', extra:['[Funk Groove Vamp | Bass + Drums | 16 bars]','[Synth Pad | Atmospheric Bridge]','[Trade | Drum Solo | 8 bars]','[Out-Head | Composed Reprise]'] },
  'Smooth Jazz':             { verse:'[Verse | Mellow Theme | Soprano Sax or Guitar Lead | 4/4 R&B Groove]',hook:'[Hook | Memorable Melodic Line | Polished | Sustained]',              extra:['[Vocal Pivot | Optional R&B Vocal | 8 bars]','[Bridge | Modulation | Key Up +1]','[Solo | Restrained Lead | Tasteful]','[Outro | Sustained Final Note]'] },
  'Vocal Jazz':              { verse:'[Verse 1 | Conversational Phrasing | Behind-Beat]',                  hook:'[Chorus | A-Section of AABA Standard | Memorable Melody]',            extra:['[A2 | Verse Repeat | Slight Variation]','[Bridge B-Section | Harmonic Detour]','[Final A | Tag with Vocal Run]','[Outro | Held Sustain or Scat Fade]'] },
  'Big Band / Swing':        { verse:'[Head | Full Ensemble Statement | Sax-Trumpet-Bone Sections]',        hook:'[Chorus | Section Call-Response | Shout Chorus | Swing 4/4]',          extra:['[Solo | Featured Soloist | Section Backing Riffs]','[Trades | Soloist vs Sections | 4s]','[Shout Chorus | All Horns Tutti | Climax]','[Out-Head | Theme Plus Tag]'] },
  'Gypsy Jazz':              { verse:'[Head | Melodic Theme | Acoustic Guitar Lead | La Pompe Rhythm]',     hook:'[Solo | Virtuosic Single-Note | Arpeggio + Chromatic | Over La Pompe]', extra:['[La Pompe Rhythm Section | 16 bars | Two-Guitar Strum]','[Violin Solo | Stéphane-Style | Melodic Minor]','[Trade | Guitar vs Violin | 4s]','[Out-Head | Final Cadence | Acoustic Tag]'] },
  'Soul Jazz / Acid Jazz':   { verse:'[Head | Funky Theme | Hammond B3 + Saxes | Mid-Tempo Groove]',        hook:'[Solo | Bluesy Organ or Sax | Funky Comping | Pocket]',                extra:['[Vamp | Hammond + Drums | 8 bars]','[Vocal Pivot | Optional Acid Jazz Vocal]','[Trade | Organ vs Sax | 4s]','[Out-Head | Funky Reprise + Tag]'] },
  'Nu-Jazz':                 { verse:'[Head | Modal or Hip-Hop-Inflected Theme | Electric Piano + Real Drums]', hook:'[Hook | Vocal or Instrumental | Soulful Lead | Lo-Fi Texture]', extra:['[Beat Switch | Hip-Hop Drum Pivot]','[Solo | Modern Improv | Effects-Processed]','[Vocal Feature | Glasper-Adjacent | Optional Rapped Bridge]','[Outro | Lo-Fi Decay or Beat Drop]'] },
  // R&B / Soul substyles (7) — Motown / Stax / Philly / Quiet Storm / New Jack / Contemporary / Alt R&B
  'Motown Soul':             { verse:'[Verse | Conversational Tenor | Tambourine + Bass]',                  hook:'[Chorus | Group Backing Harmony | Hand Claps | Catchy Refrain]',     extra:['[Pre-Chorus | Build with Strings]','[Bridge | Modulation Up +1]','[Final Chorus | Layered Group Vocal | Tag Repetition]','[Outro | Vocal Ad-libs Over Vamp]'] },
  'Stax / Memphis Soul':     { verse:'[Verse | Gritty Belt | Horn Stabs Answer Lines]',                     hook:'[Chorus | Soulful Wail | Hammond Organ Bed]',                        extra:['[Pre-Chorus | Build with Drums]','[Bridge | Stripped to Vocal + Organ]','[Solo | Stax Horn Section | 8 bars]','[Outro | Vocal Improv | Fade]'] },
  'Philadelphia Soul':       { verse:'[Verse | Velvet Tenor | Lush String Bed]',                            hook:'[Chorus | Vocal Group Layered | TSOP Disco Strings]',                extra:['[Pre-Chorus | String Sweep Up]','[Bridge | Spoken Word Pivot]','[Solo | String Arrangement | 8 bars]','[Outro | Vocal Ad-libs | String Fade]'] },
  'Quiet Storm':              { verse:'[Verse | Whispered Intimate | Rhodes Bed]',                          hook:'[Chorus | Sustained Soulful | Synth Pad + Sax Counter]',             extra:['[Pre-Chorus | Build to Chorus | Soft Snare Roll]','[Bridge | Sax Solo | 8 bars]','[Final Chorus | Backing Vocal Ad-libs Layer]','[Outro | Sustained Vocal | Slow Fade]'] },
  'New Jack Swing':          { verse:'[Verse | Rapped or Sung-Rapped | Swung 16th Hi-Hats]',                hook:'[Chorus | Group Vocal Layered | Hard Snare on 2 and 4]',             extra:['[Pre-Chorus | Tension Build | Synth Stabs]','[Bridge | Beat Switch | Half-Time]','[Final Chorus | Layered Belt + Vocal Run Adlibs]','[Outro | Drum Outro Over Vamp]'] },
  'Contemporary R&B':         { verse:'[Verse | Melodic Conversational | Modern 808 + Snap Drums]',         hook:'[Chorus | Belted Cathartic | Layered Backing Vocal Stack]',          extra:['[Pre-Chorus | Build | Rolling Hi-Hats]','[Bridge | Stripped Vocal | Atmospheric]','[Final Chorus | Vocal Run Adlib Layer | Modulation Up]','[Outro | Vocal Improv | Fade]'] },
  'Alt R&B / PBR&B':         { verse:'[Verse | Hazy Whispered | Reverb-Drenched]',                          hook:'[Chorus | Sustained Falsetto | Atmospheric Synth Wash]',             extra:['[Pre-Chorus | Submerged Build]','[Bridge | Beat Drop | Lo-Fi Texture]','[Final Chorus | Pitched Vocal Stack]','[Outro | Reverb Decay | Sustained]'] },
  // Funk substyles (7) — Classic / P-Funk / Minneapolis / Funk Rock / Boogie / Modern / Afro-Funk
  'Classic Funk':            { verse:'[Verse | Shouted Belt | Tight Horn Stabs | Slap Bass on the One]',    hook:'[Chorus | Group Chant | Call-Response | The One Hit]',              extra:['[Pre-Chorus | Brass Build]','[Breakdown | Bass + Drums Only | 8 bars]','[Solo | Horn Section Riff | 8 bars]','[Outro | Group Chant Vamp | Fade]'] },
  'P-Funk':                  { verse:'[Verse | Multi-Vocal Chant | Cosmic Synth Bed | Talk-Box Counter]',   hook:'[Chorus | Group Funk Hook | Big Stoned Vamp | Mothership Energy]',  extra:['[Pre-Chorus | Synth Build | Cosmic Sweep]','[Breakdown | Bootsy Bass Solo | 16 bars]','[Bridge | Talk-Box or Spoken Cosmic Aside]','[Outro | Free-Form Group Chant | Fade-Loop]'] },
  'Minneapolis Funk':        { verse:'[Verse | Falsetto Sneer | Synth Bass + Drum Machine]',                hook:'[Chorus | Soaring Falsetto | Synth Stab Hook | Linn Drum Pattern]',  extra:['[Pre-Chorus | Synth Build]','[Bridge | Guitar Solo | Funky Rock]','[Final Chorus | Layered Falsetto + Group Backing]','[Outro | Drum Machine Vamp | Fade]'] },
  'Funk Rock':               { verse:'[Verse | Rapped or Half-Sung | Distorted Slap Bass + Crunch Guitar]', hook:'[Chorus | Belted Anthem | Crunch Power Chord | Funk Drum Groove]',   extra:['[Pre-Chorus | Build with Drums]','[Bridge | Funk Bass Solo | 8 bars]','[Solo | Distorted Guitar | 16 bars]','[Outro | Group Chant Over Funk Groove]'] },
  'Boogie / Post-Disco':     { verse:'[Verse | Sung Smooth | Programmed Drum Machine | Synth Bass]',        hook:'[Chorus | Layered Group Vocal | Synth Stab | 4-on-the-Floor]',       extra:['[Pre-Chorus | Synth Sweep Build]','[Breakdown | Bass + Drums | 8 bars]','[Bridge | Synth Solo or Vocoder]','[Outro | Drum Machine Vamp | Fade]'] },
  'Modern Funk':             { verse:'[Verse | Falsetto or Spoken Smooth | Real Funk Pocket]',              hook:'[Chorus | Vintage Belted | Tight Horn Stabs | Slap Bass]',           extra:['[Pre-Chorus | Build with Brass]','[Breakdown | Bass + Drums | 8 bars]','[Bridge | Vintage Keyboard Solo | 8 bars]','[Outro | Group Backing Vamp | Band Fade]'] },
  'Afro-Funk':               { verse:'[Verse | Pidgin English Chant | Polyrhythmic Drum Layer]',            hook:'[Chorus | Multi-Lingual Chant | Horn Section | African Polyrhythm]', extra:['[Pre-Chorus | Talking Drum Roll]','[Breakdown | Polyrhythm Layer | 16 bars]','[Bridge | Horn Solo | Modal]','[Outro | Group Chant + Polyrhythmic Fade]'] },
  // Pop substyles (10) — Synth / Teen / Dance / Indie / Bedroom / Hyper / Ballad / Pop-Rap / Pop Rock / Disco-Pop Revival
  'Synth-Pop':               { verse:'[Verse | Conversational Sung | Synth Bass + Drum Machine]',            hook:'[Chorus | Catchy Hook | Synth Lead | Belted Sustain]',               extra:['[Pre-Chorus | Synth Build]','[Bridge | Modulation Up +1]','[Final Chorus | Layered Backing Vocal]','[Outro | Synth Pad Fade]'] },
  'Teen-Pop':                { verse:'[Verse | Light Conversational | Polished Pop Production]',            hook:'[Chorus | Singalong Hook | Group Backing Harmony]',                  extra:['[Pre-Chorus | Tension Build | Drum Roll]','[Bridge | Half-Time Pivot | Sing-Talk]','[Final Chorus | Modulation Up +1 | Group Stack]','[Outro | Vocal Adlibs Over Vamp]'] },
  'Dance-Pop':               { verse:'[Verse | Sung Smooth | 4-on-the-Floor Kick]',                         hook:'[Chorus | Belted Anthem | Synth Stab Hook | Drop]',                  extra:['[Pre-Chorus | Build with Snare Roll]','[Drop | Instrumental Hook | 8 bars]','[Bridge | Stripped Vocal | Atmospheric]','[Final Chorus | Layered Belt + Drop]'] },
  'Indie-Pop':               { verse:'[Verse | Conversational Whispered | Crisp Production]',                hook:'[Chorus | Memorable Refrain | Layered Vocals]',                      extra:['[Pre-Chorus | Build with Drums]','[Bridge | Stripped or Beat Switch]','[Final Chorus | Layered Group Vocal]','[Outro | Ambient Decay]'] },
  'Bedroom Pop':             { verse:'[Verse | Lo-Fi Whispered | Tape-Warm Texture]',                       hook:'[Chorus | Sustained Falsetto | Reverb Bath]',                        extra:['[Pre-Chorus | Drum Machine Build]','[Bridge | Vocal Stack | Atmospheric]','[Final Chorus | Layered Whispered Stack]','[Outro | Cassette-Tape Fade]'] },
  'Hyper-Pop':               { verse:'[Verse | Pitched Vocal | Distorted 808 + Glitch Drums]',              hook:'[Chorus | Maximum Energy | Ear-Splitting Synths | Group Chant]',     extra:['[Pre-Chorus | Saw-Wave Build]','[Drop | Auto-Tune + Distortion + Glitch | 8 bars]','[Bridge | Beat Switch | Tempo Shift]','[Outro | Cut-Off + Glitch Decay]'] },
  'Pop Ballad':              { verse:'[Verse | Intimate Piano-Led | Conversational]',                       hook:'[Chorus | Belted Cathartic | Full-Band Build]',                      extra:['[Pre-Chorus | Drum Build | Strings Enter]','[Bridge | Stripped to Piano + Voice]','[Final Chorus | Modulation Up +1 | Full Band Climax]','[Outro | Sustained Final Note]'] },
  'Pop-Rap Crossover':       { verse:'[Verse | Half-Sung Half-Rapped | Trap Hi-Hat + Snare]',               hook:'[Chorus | Melodic Sung Hook | Auto-Tuned Belt]',                     extra:['[Pre-Chorus | Drum Roll Build]','[Bridge | Beat Switch | Half-Time]','[Final Chorus | Layered Vocal + 808 Bass]','[Outro | Drum Outro Over Vamp]'] },
  'Pop-Rap Rock':            { verse:'[Verse | Rapped | Pop-Punk Power Chord Backing | Real Drum Kit]',     hook:'[Chorus | Featured Vocalist | Sung Anthemic Hook | Power Chord Wall]', extra:['[Pre-Chorus | Drum Build | Crowd-Call Setup]','[Bridge | Stripped Acoustic OR Half-Time Rapped]','[Sample Hook | Optional | Sample-Driven Production]','[Final Chorus | Layered Group Vocal + Whoa-Oh Tag | Crowd-Ready]'] },
  'Pop Rock':                { verse:'[Verse | Open-Strum Acoustic + Crunch Electric | Conversational]',     hook:'[Chorus | Belted Anthem | Power Chord Wall + Drums]',                extra:['[Pre-Chorus | Drum Build | Tension Pivot]','[Bridge | Stripped Acoustic OR Half-Time]','[Final Chorus | Layered Backing | Full Band Climax]','[Outro | Power Chord Sustain]'] },
  'Disco-Pop Revival':       { verse:'[Verse | Smooth Sung | Funky Bass + Disco Hi-Hats]',                  hook:'[Chorus | Belted Disco Hook | String Sweep | 4-on-the-Floor]',       extra:['[Pre-Chorus | String Sweep Build]','[Breakdown | Bass + Drums | 8 bars]','[Bridge | Synth Solo OR String Vamp]','[Final Chorus | Layered Group + Disco Strings]'] },
  // EDM substyles (12) — House / Deep House / Tech House / Techno / Trance / DnB / Dubstep / Future Bass / Big Room / Garage / Hardstyle / Ambient
  'House':                   { verse:'[Verse | Sung or Sampled Vocal | 4-on-the-Floor Kick + Hat]',         hook:'[Chorus / Drop | Vocal Hook | Piano Riff | Filter Sweep]',           extra:['[Build | Snare Roll + Filter Sweep | 8 bars]','[Drop | Beat + Vocal Loop | 16 bars]','[Breakdown | Stripped to Pads + Vocal]','[Outro | Beat-Out | Filter Down]'] },
  'Deep House':              { verse:'[Verse | Smooth Vocal Phrase | Deep Bass + Brushed Hat]',             hook:'[Drop | Bass-Forward | Atmospheric Pads | Vocal Chop]',              extra:['[Build | Filter Open Slow | 16 bars]','[Drop | Deep Bass + Pads | 32 bars]','[Breakdown | Pads + Sparse Vocal]','[Outro | Deep Bass Fade]'] },
  'Tech House':              { verse:'[Verse | Vocal Sample Chop | Tight Hi-Hat Pattern]',                  hook:'[Drop | Tech Groove | Bouncy Bass | Vocal Loop]',                    extra:['[Build | Snare Roll + Hat Pattern | 8 bars]','[Drop | Groove Loop | 16 bars]','[Breakdown | Filtered Vocal Chop]','[Outro | Beat-Out | Hat Fade]'] },
  'Techno':                  { verse:'[Section | Driving Hypnotic Loop | Industrial Texture]',              hook:'[Peak | Maximum Density | Distorted Synths | Pounding Kick]',        extra:['[Build | Slow Tension Layer | 32 bars]','[Drop | Full Industrial Mix | 32 bars]','[Breakdown | Atmospheric Pads | 16 bars]','[Outro | Beat-Out | Filter Down]'] },
  'Trance':                  { verse:'[Verse | Soaring Sung | Arpeggiated Synth Bed]',                      hook:'[Drop | Euphoric Lead | Supersaw Synth | Belted Sustain]',           extra:['[Build | Long Filter Sweep + Snare Roll | 16 bars]','[Drop | Euphoric Lead | 32 bars]','[Breakdown | Stripped to Pads + Pluck]','[Outro | Pad Fade Forever]'] },
  'Drum & Bass':             { verse:'[Verse | Sung Smooth | Half-Time Vocal Over DnB Pattern]',             hook:'[Drop | Reese Bass | Amen Break Pattern | Aggressive]',              extra:['[Build | Snare Roll + Reese Bass Tease | 8 bars]','[Drop | Full DnB Pattern | 32 bars]','[Breakdown | Atmospheric Pads + Vocal]','[Outro | Drum Roll Out]'] },
  'Dubstep':                 { verse:'[Verse | Sung or Sampled | Slow Half-Time Buildup]',                   hook:'[Drop | Wobble Bass | Heavy LFO | 140 BPM Half-Time]',               extra:['[Build | Snare Roll + Synth Tease | 8 bars]','[Drop | Wobble Bass | 16 bars]','[Breakdown | Vocal + Atmospheric]','[Drop 2 | Re-Drop | 16 bars]'] },
  'Future Bass':             { verse:'[Verse | Sung Pop Vocal | Soft Pad Bed]',                              hook:'[Drop | Pitched Vocal Chop | Side-Chained Synth Lead]',              extra:['[Build | Vocal Chop + Snare Roll | 8 bars]','[Drop | Vocal-Chop Lead | 16 bars]','[Breakdown | Stripped Vocal + Pads]','[Outro | Sustained Pad Fade]'] },
  'EDM Festival / Big Room': { verse:'[Verse | Pop Vocal Verse | Build Up Tension]',                         hook:'[Drop | Anthem Lead Synth | Maximum Energy | Festival Chant]',       extra:['[Build | Snare Roll + Filter Sweep | 16 bars]','[Drop | Anthem Lead | 16 bars]','[Breakdown | Stripped Vocal Hook]','[Drop 2 | Re-Drop | 16 bars]'] },
  'Garage / 2-Step':         { verse:'[Verse | Smooth Sung | Syncopated Garage Snare]',                     hook:'[Drop | Bouncy Bass + Vocal Chop | UK Garage Groove]',               extra:['[Build | Snare Pattern Tease | 4 bars]','[Drop | Garage Groove | 16 bars]','[Breakdown | Vocal + Sparse Beat]','[Outro | Beat-Out + Vocal Fade]'] },
  'Hardstyle':               { verse:'[Verse | Distorted Vocal | Pulsing Hardstyle Kick]',                   hook:'[Drop | Reverse Bass + Hardstyle Kick | Aggressive Lead]',           extra:['[Build | Filter Sweep + Snare Roll | 8 bars]','[Drop | Reverse Bass | 16 bars]','[Breakdown | Atmospheric Pads + Vocal]','[Outro | Distorted Lead Decay]'] },
  'Ambient / IDM':           { verse:'[Section | Evolving Texture | Field Recordings + Pads]',               hook:'[Movement | Glitched Beat + Melodic Pivot | Polyrhythmic Drums]',    extra:['[Build | Slow Texture Layer | 32+ bars]','[Beat Section | IDM Glitch Pattern | 16 bars]','[Breakdown | Stripped to Drone]','[Outro | Tape Decay Into Silence]'] },
  // Folk substyles (10) — Traditional / Revival / Contemporary / Indie / Folk Rock / Anti-Folk / Celtic / Bluegrass / Murder Ballad / Folk Punk
  'Traditional Folk':        { verse:'[Verse | Plain Sung Narrative | Acoustic Guitar Strum]',              hook:'[Refrain | Singalong Chorus | Repeated Phrase | Group Vocal]',       extra:['[Bridge | Spoken Word Pivot OR Acoustic Solo]','[Verse 3 | Story Continues]','[Verse 4 | Story Continues]','[Outro | Final Chorus + Tag]'] },
  'Folk Revival':            { verse:'[Verse | Conversational Sung | Acoustic Guitar + Harmonica]',         hook:'[Refrain | Singalong Chorus | Layered Harmony]',                     extra:['[Pre-Chorus | Drum Build OR Harmonica Solo]','[Bridge | Stripped to Voice + Guitar]','[Solo | Harmonica or Acoustic | 8 bars]','[Outro | Sustained Final Strum]'] },
  'Contemporary Folk':       { verse:'[Verse | Intimate Sung | Open-Strum Acoustic + Strings]',              hook:'[Chorus | Belted Cathartic | Layered Harmony | Strings Build]',     extra:['[Pre-Chorus | Drum Build | Strings Enter]','[Bridge | Stripped to Piano + Voice]','[Final Chorus | Full Band Build]','[Outro | Acoustic Tag]'] },
  'Indie Folk':              { verse:'[Verse | Falsetto Whispered | Fingerpicked Guitar + Atmospheric Pads]',hook:'[Chorus | Layered Falsetto | Cathartic Build | Group Backing]',      extra:['[Pre-Chorus | Drum Build | Cymbal Swell]','[Bridge | A Cappella Stripped | Vocal Stack]','[Final Chorus | Full Band + Layered Vocal]','[Outro | Ambient Texture Decay]'] },
  'Folk Rock':               { verse:'[Verse | Conversational Sung | Acoustic + Electric Guitar Bed]',       hook:'[Chorus | Belted Anthem | Layered Harmony | Electric Lead]',         extra:['[Pre-Chorus | Drum Build]','[Bridge | Stripped Acoustic | Sing-Talk]','[Solo | Electric Guitar | 8 bars]','[Outro | Sustained Power Chord]'] },
  'Anti-Folk':               { verse:'[Verse | Off-Hand Conversational | Lo-Fi Single-Mic Acoustic]',        hook:'[Chorus | Off-Key Intentional | Loose Refrain]',                     extra:['[Tape Break | Cassette Glitch]','[Bridge | Spoken Aside | Conversational Tangent]','[Final Chorus | Loose Repeat]','[Outro | Conversational Fade]'] },
  'Celtic / Irish Folk':     { verse:'[Verse | Plain Sung | Fiddle + Tin Whistle Bed]',                     hook:'[Refrain | Group Pub Sing-Along | Bodhrán Drum]',                    extra:['[Reel/Jig | Instrumental Section | 16 bars]','[Verse 3 | Story Continues]','[Solo | Fiddle | 16 bars]','[Outro | Group Chorus + Drum Out]'] },
  'Bluegrass Folk':          { verse:'[Verse | High-Lonesome Tenor | Fingerpicked Guitar + Mandolin]',        hook:'[Chorus | Tight 3-Part Harmony | Fast Picking Bed]',                 extra:['[Banjo Break | Rolling Pattern | 8 bars]','[Mandolin Solo | 16 bars]','[Bridge | Fiddle Solo | 16 bars]','[Outro | Tag Repetition + Final Chord]'] },
  'Murder Ballad / Dark Folk':{ verse:'[Verse | Spoken-Sung Narrative | Sparse Acoustic + Drone]',           hook:'[Refrain | Repeated Doom Phrase | Sustained Atmospheric]',           extra:['[Bridge | Whispered Confession | Single Note Bed]','[Verse 3 | Story Continues to Death]','[Verse 4 | Aftermath]','[Outro | Slow Fade | Drone Sustain]'] },
  'Folk Punk':               { verse:'[Verse | Shouted-Sung | Fast Strummed Acoustic + Distorted Bass]',     hook:'[Chorus | Group Shout | Singalong Slogan | Crowd-Ready]',            extra:['[Pre-Chorus | Build with Drums]','[Bridge | Half-Time Acoustic Aside]','[Final Chorus | Layered Group Shout]','[Outro | Acoustic Strum Out]'] },
};


// ═══════════════════════════════════════════════════════
// PROMPT BUILDERS
// ═══════════════════════════════════════════════════════

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// SECTION TAGS for mode 'none'.
function _bracketsNone() {
  return 'SECTION TAGS: Write the lyrics with absolutely NO section labels, headers, or brackets of any kind. Pure lyric lines only.';
}

// SECTION TAGS for mode 'basic': substyle brackets, else genre, else generic.
function _bracketsBasic(sb, gb) {
  if (sb) return `SECTION TAGS: Use these brackets for sections. Verse: ${sb.verse}. Hook/Chorus: ${sb.hook}. Include bridge and outro.`;
  if (gb) return `SECTION TAGS: Use these exact brackets. Verse: ${gb.verse}. Chorus: ${gb.chorus}. Bridge: ${gb.bridge}. Outro: ${gb.outro}. Every section MUST start with its bracket tag on its own line.`;
  return 'SECTION TAGS: Every section MUST start with its bracket tag on its own line — e.g. [Verse 1] then the lines, [Chorus] then the lines, [Bridge] then the lines.';
}

// SECTION TAGS for mode 'enhanced' (mood/energy markers).
function _bracketsEnhanced(sb, gb) {
  if (sb) return `SECTION TAGS: Enhanced brackets. Verse: ${sb.verse}. Hook: ${sb.hook}. Extra transitions: ${sb.extra ? sb.extra.join(', ') : ''}. Add energy/mood markers to each bracket.`;
  if (gb) return `SECTION TAGS: Enhanced brackets with mood/energy markers. Verse: ${gb.verse}. Chorus: ${gb.chorus}. Bridge: ${gb.bridge}. Outro: ${gb.outro}. Include these transitions between sections: ${gb.transitions.join(', ')}. Add energy levels to each section bracket.`;
  return 'SECTION TAGS: Use enhanced brackets with mood/energy markers: [Verse 1 | Intimate], [Pre-Chorus | Building], [Chorus | Explosive], [Bridge | Reflective], [Outro | Resolving].';
}

// The full Suno bracket blueprint for a genre: section brackets, inline
// delivery tags, the bridge delivery rule and the energy arc.
function _sunoGenreBrackets(gb) {
    return `SUNO-OPTIMIZED BRACKETS — apply all of these to maximize Suno's output quality:

SECTION BRACKETS (every section opens with one of these on its own line):
• Verse: ${gb.verse}
• Chorus: ${gb.chorus}
• Bridge: ${gb.bridge}
• Outro: ${gb.outro}
• Transitions to place between sections: ${gb.transitions.join(' | ')}

INLINE DELIVERY TAGS (place on their own line immediately before any lyric line needing special delivery):
[Whispered] — intimate, close-mic, breath-heavy lines
[Falsetto] — high sustained or soaring notes
[Spoken] — spoken word, confessional, or monologue lines
[Ad-libs] — free vocal riffs and fills (mark with parentheses inline too)
[Screamed] — maximum intensity lines (rock/metal/gospel)
[Harmony] — layered vocal harmony section
[Half-Time] — sudden weight, tempo halves under the same vocal
[Chanted] — collective power, group cadence, anthem energy
[Wail] — raw extended emotional release
[A Cappella] — stripped truth, voice alone, instruments drop out

BRIDGE DELIVERY RULE — never default to [Spoken]. The bridge is the emotional peak or sharpest contrast in the song. Choose deliberately:
[Falsetto] = soaring vulnerability · [Whispered] = intimate confession · [Harmony] = layered depth · [Screamed] = cathartic release · [Chanted] = collective power · [A Cappella] = stripped truth · [Half-Time] = sudden weight · [Wail] = raw emotion
Use [Spoken] ONLY when the lyric is literally spoken dialogue — not sung, not felt, literally said aloud.

${gb.delivery}

ENERGY ARC: The verse should feel noticeably lower energy than the chorus. The bridge should feel like a completely different world — more vulnerable or more intense. The outro should feel like release after the final chorus peak.`;
}

// The optimal Suno mode — genre blueprints + inline vocal delivery tags + transitions.
function _bracketsSuno(sb, gb) {
  // The optimal Suno mode — genre blueprints + inline vocal delivery tags + transitions
  if (sb) {
    const deliveryAppendix = (gb && gb.delivery)
      ? `\n\nGENRE VOCAL ARCHITECTURE (apply on top of the substyle brackets above):\n${gb.delivery}`
      : '';
    return `SUNO-OPTIMIZED BRACKETS: Use these section brackets. Verse: ${sb.verse}. Hook/Chorus: ${sb.hook}. Include transitions: ${sb.extra ? sb.extra.join(', ') : ''}. INLINE DELIVERY TAGS: Place [Whispered], [Falsetto], [Screamed], [Spoken], [Ad-libs], or [Rap] on their own line immediately before any lyric line that requires that delivery. These tell Suno exactly how to perform that specific line. Every section MUST open with its bracket tag on its own line.${deliveryAppendix}`;
  }
  if (gb) return _sunoGenreBrackets(gb);
  return `SUNO-OPTIMIZED BRACKETS: Use section brackets with mood markers on every section: [Verse 1 | Intimate | 4/10], [Pre-Chorus | Building | 6/10], [Chorus | Full Production | 9/10], [Bridge | Stripped | 5/10], [Final Chorus | Maximum | 10/10]. Add inline delivery tags [Whispered], [Falsetto], [Spoken] on their own line before any line requiring special vocal delivery.`;
}

// SECTION TAGS for mode 'experimental' (full meta-brackets).
function _bracketsExperimental(sb, gb) {
  if (sb) return `SECTION TAGS: Full meta-brackets. Verse: ${sb.verse}. Hook: ${sb.hook}. Extra: ${sb.extra ? sb.extra.join(', ') : ''}. Add production, energy, mood meta-tags to every section.`;
  if (gb) return `META-BRACKETS — full production direction baked into every bracket. Verse: ${gb.verse} | energy 3-4/10. Chorus: ${gb.chorus} | energy 8-10/10. Bridge: ${gb.bridge} | energy 5/10. Outro: ${gb.outro}. Transitions: ${gb.transitions.join(', ')}. Inline tags: ${gb.delivery}. Add BPM feel, instrument cues, and energy level to EVERY bracket.`;
  return 'SECTION TAGS: Meta-brackets with full production direction: [Verse 1 | Sparse | Intimate | 4/10 energy], [Pre-Chorus | Building | Tension | 6/10], [Chorus | Full Production | Euphoric | 9/10], [Bridge | Stripped | Raw | 5/10], [Final Chorus | Maximum | 10/10].';
}

const BRACKET_MODES = {
  none: _bracketsNone, basic: _bracketsBasic, enhanced: _bracketsEnhanced,
  suno: _bracketsSuno, experimental: _bracketsExperimental,
};

function bracketInstructionServer(genre, mode, substyle) {
  mode = mode || 'suno';
  const sb = SUBSTYLE_BRACKETS[substyle];   // substyle-specific (hiphop substyles, etc.)
  const gb = GENRE_SUNO_BRACKETS[genre];    // genre-level blueprint
  const forMode = Object.prototype.hasOwnProperty.call(BRACKET_MODES, mode) ? BRACKET_MODES[mode] : null;
  return forMode ? forMode(sb, gb) : 'SECTION TAGS: Every section MUST start with its bracket tag on its own line.';
}


function sanitizeInput(str, maxLen = 300) {
  if (typeof str !== 'string') return '';
  return str.slice(0, maxLen).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

// ─── AGE GROUPS ────────────────────────────────────────────────────────────
const AGE_GROUPS = {
  'toddler': {
    label: 'Toddlers (1–4)',
    vocab: 'Extremely simple 1–2 syllable words only. Single-concept sentences. Colors, animals, body parts, family members.',
    themes: 'Colors, animals, simple objects, family love, bedtime, bath time, peek-a-boo, clapping games.',
    structure: 'Ultra-short sections (4–8 lines max). Heavy repetition — repeat the hook 4–6 times. Call-and-response encouraged.',
    rules: 'No complex narrative. Pure sensory and physical experience. Motion cues (clap, stomp, spin) are essential. Melody range max 5 notes.',
    genreMap: 'children',
    sunoHint: 'children\'s song, ukulele, hand claps, xylophone, playful, major key, bright, 110 BPM, joyful, singalong'
  },
  'kids': {
    label: 'Kids (5–8)',
    vocab: 'Simple clear vocabulary, max 2–3 syllable words. Short sentences. Rhymes are fun, not forced.',
    themes: 'School, friendship, animals, adventures, imagination, nature, kindness, family, being brave, small everyday discoveries.',
    structure: 'Short verse-chorus. Chorus 3–4× minimum. Bridge optional. Total length 2–3 min.',
    rules: 'Teach without preaching. Humor and wordplay welcome. Motion cues (clap, jump, spin). Avoid scary or adult themes.',
    genreMap: 'children',
    sunoHint: 'children\'s pop, upbeat, acoustic guitar, glockenspiel, hand claps, singalong, educational, joyful, 115 BPM'
  },
  'tween': {
    label: 'Tweens (9–12)',
    vocab: 'Age-appropriate modern vocabulary. Relatable school/social themes. Avoid adult sexuality or violence.',
    themes: 'School, friends, fitting in, first crushes (innocent), sports, games, family, pets, growing up, being yourself.',
    structure: 'Standard pop structure. V-PC-C × 2 with bridge. 2.5–3.5 min.',
    rules: 'Emotionally relatable without being adult. Aspirational. Fun over edgy. No explicit content.',
    genreMap: null,
    sunoHint: 'kids pop, bright, energetic, modern production, fun, relatable, school-age themes'
  },
  'teen': {
    label: 'Teens (13–17)',
    vocab: 'Contemporary teen language, current slang (but not over-dated). Emotionally direct.',
    themes: 'Identity, social pressure, first love, heartbreak (non-explicit), friendship loyalty, dreams, self-expression, social media, school stress.',
    structure: 'Modern pop/hip-hop structure. Short punchy verses. Hooky chorus. May include pre-chorus.',
    rules: 'Authentic emotional truth without explicit content. Self-empowerment themes resonate. Avoid condescension.',
    genreMap: null,
    sunoHint: null
  },
  'young-adult': {
    label: 'Young Adults (18–24)',
    vocab: 'No restrictions. Contemporary, culturally current.',
    themes: 'Independence, career beginnings, new relationships, heartbreak, late nights, finding yourself, FOMO, ambition.',
    structure: 'Any modern structure. Standard adult song conventions.',
    rules: 'Adult themes acceptable. Authentic to the experience of early independence and self-discovery.',
    genreMap: null,
    sunoHint: null
  },
  'adult': {
    label: 'Adults (25+)',
    vocab: 'No restrictions. Mature, emotionally nuanced.',
    themes: 'Long-term relationships, career, family, nostalgia, loss, legacy, identity, life\'s complexity.',
    structure: 'Any structure. Can be more complex and emotionally layered.',
    rules: 'Adult themes acceptable. Values depth and authenticity over novelty.',
    genreMap: null,
    sunoHint: null
  }
};

module.exports = { pickRandom, bracketInstructionServer, sanitizeInput, AGE_GROUPS };
