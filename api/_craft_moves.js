/**
 * SONIQ CRAFT MOVES LAB — drop-in lyric craft moves.
 * Every move here is merged into LYRIC_CRAFT_UNIVERSAL in _brain.js, so it
 * reaches the live song prompt with no other wiring.
 *
 * ADD A NEW MOVE:  node scripts/add-craft-move.js   (asks you for each field)
 * Fields:
 *   label  - name shown to the model (ALL CAPS)
 *   short  - the instruction the model follows
 *   genres - 'all' or a list of genre keys (pop, rnb, neosoul, hiphop, country ...)
 *   modes  - optional mood words; the move fires on ANY genre when the mood has one
 * Server-side only. Never expose to the client.
 */
module.exports = {

  liarsChorus: {
    "label": "LIAR'S CHORUS (THE LIE, THE EVIDENCE, THE DEFENSE, THE CRACK)",
    "short": "The narrator lies about how they feel, to the listener and to themselves. The listener CATCHES them being heartbroken instead of being told. Build it in four parts:\n(1) THE LIE = the chorus. One plain line the narrator wants the world to believe (\"I'm good\", \"I don't even think about you\", \"I quit for real this time\"). Sing it straight, no wink.\n(2) THE EVIDENCE = the verses. Concrete actions that prove the lie false: the text typed then deleted, the drive past the house, the voicemail still saved, knowing every caption they posted, the bottle hidden behind the cereal. Actions and objects only, no emotion words.\n(3) THE DEFENSE = verse 2 or the pre-chorus. The narrator explains the evidence away with an excuse that sounds totally reasonable to them and ridiculous to the listener (\"I only typed it to remind myself not to send it\", \"that road is just a shortcut\", \"I keep one around so I know I can say no\"). The calmer and more logical the excuse, the harder it hits.\n(4) THE CRACK = the bridge. For the first and only time the narrator admits the truth, in one short, plain line that recasts the whole chorus. After the bridge, the final chorus repeats THE LIE word for word, and now it sounds like a confession.\nRULES: (a) Never admit the lie before the bridge. (b) At least 3 pieces of evidence across the verses, each one sharper than the last. (c) The defense must never say \"I'm lying\" or \"I'm in denial\"; it makes the behavior sound normal. (d) Keep the chorus lie short and singable so it lands as the hook. (e) Works for heartbreak, jealousy, addiction, regret, pride, grief, envy. (f) Different from UNRELIABLE NARRATOR: here the bridge DOES crack, and the excuse is a written part of the song.",
    "genres": [
      "pop",
      "rnb",
      "neosoul",
      "country",
      "folk",
      "ss",
      "americana",
      "hiphop",
      "rock",
      "altrock",
      "indie",
      "blues",
      "soul",
      "jazz",
      "gospel",
      "tvmusical",
      "kpop",
      "latin",
      "reggaeton",
      "afrobeats",
      "emo",
      "punk"
    ],
    "modes": [
      "heartbreak",
      "heartbroken",
      "denial",
      "in denial",
      "breakup",
      "break up",
      "jealous",
      "jealousy",
      "bitter",
      "regret",
      "regretful",
      "pride",
      "prideful",
      "proud",
      "petty",
      "longing",
      "missing you",
      "moving on",
      "over it",
      "toxic",
      "addiction",
      "addicted",
      "relapse",
      "sad",
      "melancholy",
      "bittersweet",
      "hurt",
      "lonely",
      "grief",
      "numb"
    ]
  },

  bendMode: {
    "label": "BEND MODE (RHYME BY DELIVERY, WRITTEN SO THE SINGER CAN'T MISS IT)",
    "short": "The AI singer reads the lyric sheet literally, so a bent rhyme only exists if it is WRITTEN into the text. (1) Map each rhyme pair by SOUND on the stressed vowel, and check the sung accent first: many pairs already rhyme (gap 0, no bend). Gap 1 (one sound off) = clip or soften the end consonant (nothin', han'). Gap 2 = vowel push (again->a-gane), stress shift (dif-fer-RENT / rent), accent lean (time->tahm), mosaic (orange / door hinge), or code-switch (vida / need ya). Gap 3 = change the word, never force it. Pacing fixes: smash (gonna, prolly), split (in-vin-ci-ble), hold (staaay, max 3 letters). (2) NOTATION: respell only the bent word, using the spelling rules of the language the line is sung in (Spanish text = Spanish sounds; in mixed lines each word keeps its own language). CAPS on ONE stressed syllable per line max, never a whole word, never an acronym syllable (US, IT, OR, AM, IN, OK). Keep ? and ! off the rhyme word. The real word must stay readable at a glance. (3) LIMITS: max ONE heavy (gap 2) bend per 4 bars; a mosaic chain of normally spelled words counts as one; the bar after a heavy bend is plain. Over-bending reads as broken, not clever: most bars should carry NO bend at all. Language notes: Spanish drops final -d (verdá, libertá) and clips pa'/to'/na'; Brazilian Portuguese final -e sounds 'i' and -o sounds 'u' (saudade/cidade already rhyme), clips pra/tá/cê; tonal languages never bend a tone.",
    "genres": "all"
  },

  pocketSwitch: {
    "label": "POCKET SWITCH (8-BAR LOOP, BEAT MAKES ROOM, FLOW FLIPS)",
    "short": "A dense verse needs places to breathe. Build long verses as 8-bar loops with ONE timing shift each, so the rest can land. Pattern: bars 1-4 the beat strips down (just the 808 and the sample, or drums drop out) and the rapper slows to a laid-back, spacious delivery with short lines and real silence between them; bar 5 the drums slam back in and the flow FLIPS (to triplets or double-time). Next loop can invert it: a half-time drag ('slow it down... let 'em catch up') into a one-breath run, ending on a hard beat stop before the last word. Mark every change with a bracket cue on its own line ([beat breaks down, laid-back, space], [drums slam back in, flow flips to triplets], [half-time drag], [beat stops]). Never run more than 8 straight bars at full density. The quiet bars are the setup; the switch is the payoff.",
    "genres": [
      "hiphop",
      "rnb",
      "pop",
      "reggaeton",
      "latin",
      "afrobeats",
      "kpop",
      "edm",
      "dancehall"
    ],
    "modes": [
      "hype",
      "aggressive",
      "braggadocious",
      "confident",
      "workout",
      "energetic",
      "defiant",
      "triumphant",
      "swagger"
    ]
  },

  styleSync: {
    "label": "STYLE SYNC (THE STYLE PROMPT MUST MATCH THE LYRIC SHEET)",
    "short": "Every production move written into the lyrics must also be named in the style prompt, or the engine will ignore it. Before finishing, list each structural cue in the sheet (beat cuts out, strips to 808, flow flip, half-time drag, double-time run, hard stop, chant bridge, key lift, sample chop, call-and-response) and confirm each one appears in the style prompt in plain sound words. Re-check this EVERY time the lyrics are revised. Keep the style prompt under 1,000 characters, no artist or producer names, never the word 'live'. Samples: the engine cannot play a real recording; describe the chop by sound ('deep pitched-down spoken dialogue sample, chopped, vinyl crackle') and put the sampled line in parentheses where it should hit. A real movie or record clip goes in afterward on the stems and must be cleared before release.",
    "genres": "all"
  },

  holorhyme: {
    "label": "HOLORHYME (WHOLE-LINE SOUND TWIN)",
    "short": "Two lines that SOUND nearly identical from start to finish but MEAN different things: 'I'm in a rap trance / I'm in a trap, ran.' Use once per song at most, as a showpiece bar or a hook twist. Both lines must make real sense on their own. In sung genres (pop, country, R&B, gospel) it works as a hook pun; in rap it is a flex bar. Written in normal spelling so the singer says both the same way.",
    "genres": "all"
  },

  brokenRhyme: {
    "label": "BROKEN RHYME (SPLIT THE WORD ACROSS THE BAR LINE)",
    "short": "Split one word across a line or bar break so the first half lands the rhyme: 'She too ex- / pensive for your ex- / tension.' The pause after the hyphen is the trick: the ear hears the rhyme, then the word completes. Write the hyphen at the line end and finish the word at the start of the next line. Max once or twice per song. Works as humor in country, comedy, pop and rap; as a gasp or catch-in-the-throat moment in ballads, R&B and rock.",
    "genres": "all"
  },

  pararhyme: {
    "label": "PARARHYME (SAME CONSONANTS, NEW VOWEL)",
    "short": "Keep the consonant frame and change only the vowel: hall / hell / hill / hole, cold / called / killed. It sounds linked without being a true rhyme, so it feels darker, off-balance, or more modern than a clean rhyme. Use it where a perfect rhyme would sound too cute: grief, tension, menace, doubt. Strong in rap verses, alt-rock, folk, metal, gospel laments and sad pop; can replace a cliche end rhyme anywhere.",
    "genres": "all"
  },

  vowelLadder: {
    "label": "VOWEL LADDER (WALK ONE SOUND THROUGH THE VOWELS)",
    "short": "Hold the consonants and climb the vowel bar by bar so the sound itself moves with the story: bag / beg / big / bog / bug, or stack / stick / stuck. Put one rung per bar end (or per beat in a fast section) and make the climb mean something: rising stakes, falling hope, a life changing step by step. Rap: verse builder. Pop/country/EDM: a pre-chorus climb into the hook. Gospel: a call that rises toward the shout.",
    "genres": "all"
  },

  withheldRhyme: {
    "label": "WITHHELD RHYME (SET UP THE OBVIOUS RHYME, THEN SWAP IT)",
    "short": "Build a line so the listener KNOWS the next rhyme word, then land a different word instead. The crowd says the missing word in their head, which makes the punchline theirs. The swapped word must still make sense and be funnier, sharper, or cleaner than the expected one. Classic for comedy, parody, country and battle rap; in pop and R&B use it for a flirt or a sly clean-version wink; in gospel and ballads, swap the expected bitter word for a hopeful one. Once or twice per song.",
    "genres": "all"
  },

  echoRhyme: {
    "label": "ECHO RHYME (THE AD-LIB REPEATS THE TAIL AND MAKES A NEW WORD)",
    "short": "An ad-lib or backing voice repeats the last syllable(s) of a line, and the echo becomes a NEW word that comments on the line: 'I don't remember (member)', 'She gone forever (ever)', 'They want the reason (season)'. Put the echo in parentheses right after the word. The new word should add meaning, irony, or a joke, not just repeat. Natural in rap and R&B ad-libs, gospel and soul call-and-response, pop and EDM vocal chops, country harmony tags, reggae and Latin coros.",
    "genres": "all"
  },

  delayedRhyme: {
    "label": "DELAYED RHYME (LAND IT OFF THE EXPECTED BEAT)",
    "short": "Set up a rhyme pattern, then land the next rhyme a beat EARLY or LATE: pause before it, add an extra word, or let it spill into the next bar. The ear expects it on the downbeat, so the shift creates surprise and swagger. Write the pause with '...' or a comma, or a delivery cue like [behind the beat]. Pairs with POCKET SWITCH. Rap: flow control. Jazz, neo-soul, R&B: lay it behind the beat. Country and folk: a conversational late landing. Pop and rock: a dramatic held breath before the payoff word.",
    "genres": "all"
  },

  bridgeRhyme: {
    "label": "BRIDGE RHYME (VERSE END LOCKS INTO THE NEXT SECTION)",
    "short": "Make the LAST word of a verse or pre-chorus rhyme with the FIRST word or phrase of the next section, so the song feels stitched together instead of stacked in blocks: verse ends '...still I rise above' / chorus opens 'Love, love...'. Also works chorus-into-verse and bridge-into-final-chorus. Every genre has section joints, so use it in every genre; it is strongest right before the first chorus and going into the final chorus.",
    "genres": "all"
  },

  chiasmus: {
    "label": "CHIASMUS (FLIP THE PHRASE BACK ON ITSELF)",
    "short": "Say a phrase, then reverse its key words so the meaning flips: 'Good girls pray it work out / Bad ones work it out, then pray.' The A-B / B-A mirror sounds wise and quotable, so it makes great hooks, bridges, closing lines and money lines. Keep both halves short and the same rhythm. Works everywhere: rap punchlines, gospel testimony, country wisdom lines, pop hooks, rock anthems, ballad bridges.",
    "genres": "all"
  },

  sameWordFlip: {
    "label": "SAME-WORD FLIP (ONE WORD, TWO MEANINGS, BACK TO BACK)",
    "short": "Repeat the SAME word in one line or couplet, but make it mean something different each time, so the second use flips the first: 'Only bad thing about her? She bad about it' (bad = flaw, then bad = fly), 'I been patient for a minute, now I'm making every minute count', 'Got no time, so I made time.' The word must carry two meanings that already live in the language (slang counts). Put the flip on the hook or a money line so it repeats. Works in every genre: rap and R&B punchlines, country and blues wordplay, pop hooks, gospel testimony ('I was lost till I lost that'), rock and folk refrains.",
    "genres": "all"
  }

};
