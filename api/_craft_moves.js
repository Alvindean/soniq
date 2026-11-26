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
  }

};
