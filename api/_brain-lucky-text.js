// SONIQ Brain — Lucky prompt text sections (the final prompt body). (A part of _brain.js, which exports everything.)
const { buildCraftFirewallNote } = require('./_brain-anti-cliche');
const { buildMetaphorBalanceNote } = require('./_brain-prince-method');
const { buildMetaphorPaletteNote } = require('./_brain-metaphor-palette');
const { STRUCTURE_OPENING_HINTS } = require('./_brain-blend-structures');
const { buildTopTierNote } = require('./_brain-hit-references');
const { buildSingerNotesInstruction } = require('./_brain-intelligence-breath');

function _luckyBriefText({ g1, g2, fd, topic, mood, vocal, structStr, structure, outlierNote, luckySubstyleNote, luckySubstyleSunoLock, crossoverNote, luckyProducerNote, luckyViralLock, luckySampleHookLock, lyricCraftNote, speedGearsNote, lyricTierNote, academicNote, edgeNote, regionNote, velocityNote, punchlineCraftNote, luckyOpeningNote, luckySettingNote, luckyContinuityNote, lengthBudgetNote, platinum, adlibNote, blendCraftNote, luckyProductionNote }) {
  return `Write a complete ${g1} × ${g2} fusion song at the highest possible level of craft.
${buildCraftFirewallNote()}${buildMetaphorBalanceNote()}${buildMetaphorPaletteNote(g1, g2)}

Fusion style: ${fd?.name || g1 + ' × ' + g2}. Blend both genres authentically.
Topic: ${topic}
Mood: ${mood}
Vocal style: ${vocal}
Structure: ${structStr}${STRUCTURE_OPENING_HINTS[structure] ? '\n\n⚠ ' + STRUCTURE_OPENING_HINTS[structure] : ''}${outlierNote ? `\n\nRULE-BREAKING INSPIRATION:\n${outlierNote}\nUse these as permission: if the emotional truth demands it, break a rule.` : ''}${luckySubstyleNote}${luckySubstyleSunoLock}${crossoverNote}${luckyProducerNote}${luckyViralLock}${luckySampleHookLock}${lyricCraftNote}${speedGearsNote}${lyricTierNote}${academicNote}${edgeNote}${regionNote}${velocityNote}${punchlineCraftNote ? '\n\n' + punchlineCraftNote : ''}${luckyOpeningNote}${luckySettingNote}${luckyContinuityNote}

SONGWRITING RULES:
- Hook within 30 seconds · Chorus max 10 syllables · Verse 8-13 syllables
- Specific imagery only — no clichés · Zeigarnik effect in chorus
- Dynamic contrast: verse lower energy than chorus
- Bridge must be a new perspective · Last chorus bigger than first
- Every section MUST start with its bracket tag on its own line.
- GENRE PURITY: every Chorus MUST contain ≥1 inline TYPE 3 production tag (e.g. [Drop], [808 Bass], [Build], [Swell]) placed INSIDE the lyric body, not as a section header. No production tag in a chorus = rewrite it.
- NO EM DASHES: Never use em dashes (—) in lyrics. Use commas or ellipsis instead.${lengthBudgetNote}${platinum ? buildTopTierNote(g1, g2) : ''}${adlibNote}${blendCraftNote}${luckyProductionNote}

Respond with EXACTLY this format:

TITLE: [song title — if the title is in any language other than English, append an English translation in parentheses, e.g. "Calle Vacía (Empty Street)" or "夜の海 (Night Ocean)". English-only titles need no parenthetical.]

VERDICT: [one sentence on why this song will connect]

HOOK ISOLATION:
[Copy the chorus lyrics here ONLY — nothing else. This is the hook in isolation for quick review.]

LYRICS:
[Write the complete song lyrics using this exact bracket system:

TYPE 1 — STRUCTURE (own line, opens every section): [Verse 1] · [Chorus] · [Bridge] · [Outro]
TYPE 2 — DELIVERY (own line before affected lyric): [Whispered] · [Spoken] · [Falsetto] · [Screamed]
TYPE 3 — PRODUCTION DNA (inline inside sections, ≥1 per Chorus): [Build] · [Drop] · [Swell] · [Choir] · [808 Bass] · [Steel Guitar]
PARENTHESES () = ad-libs only — never structural. Every word must earn its place.
`;
}


function _luckyCraftText() {
  return `HIT CRAFT SHAPE: the LAST [Chorus] changes ONE word in its key line; the chorus holds one line sung straight to a specific "you" (write it first); the title is the chorus's first or last line; a verse-1 image returns in the bridge; the final lyric line echoes Verse 1's first line, turned.]

SONG PROMPT:
⚠️ SUNO COMPLIANCE — MANDATORY: ZERO artist names, band names, or "[Name] style" references. Suno rejects prompts that name artists. If a PRODUCTION LOCK above contains any artist name, STRIP IT and replace with era/region/technique/vocal-quality descriptors. Also: never write bare "live" for real instruments (Suno hears a LIVE AUDIENCE + arena reverb) — use "real/organic/acoustic/session" (e.g. real drums); reserve "crowd/live audience/crowd chant" for intentional crowd sound.
  BAD: "Drake style, Taylor Swift vocal", "E-40 energy", "Kirk Franklin choir"
  GOOD: "auto-tuned intimate pop vocal", "Bay Area hyphy slang", "celebratory hip-hop gospel choir"
[First strip any artist name from the PRODUCTION LOCK. (Udio: compress to 300 chars and drop the section-level layers — it prefers genre descriptors over detail.) Required layers, in this order: genre + sub-genre, BPM, SONIC SIGNATURE (the one defining sound — sample/riff/loop and how it is treated), rhythm section with drums AND bass each CHARACTERISED (never bare nouns), 2-3 further instruments with their character, production texture, vocal + flow character, HOOK ARRANGEMENT (what makes the chorus sonically different from the verses), 1-2 SECTION MOVES tied to where they happen (stripped bridge, beat switch before the final hook), 2-3 recurring ear-candy motifs, counter-melody device, and 3-4 closing mood adjectives. Characterise every element — "punchy crisp drums with hard kick and snappy snare", never "drums". Aim for 500-800 characters; that length carries the arrangement and is the point. MUST use the same production vocabulary as the TYPE 3 bracket tags in the lyrics.]

PRODUCTION BRIEF:
CORE PROMPT:
[Exact copy of SONG PROMPT]

TEMPO & KEY:
[BPM range · Key · Time sig · Feel]

ARRANGEMENT BLUEPRINT:
[Section by section instrument/energy breakdown]

VOCAL DIRECTION:
[Delivery style per section]

SONIC REFERENCES:
[3 sonic reference points — no artist names]

PLATFORM TIPS:
[3 actionable tips for AI music platforms]

STRUCTURE MAP:
[Each section: bar count · energy 1-10 · emotional job]

DOPAMINE MAP:
1. [First peak · what happens · why it works]
2. [Second peak]
3. [Third peak]
`;
}


function _luckyCloseText({ vocalStackNote, luckyLoopAnchorNote, luckyVocalDescriptorNote, luckySurpriseNote, g1 }) {
  return `
DIRECTOR NOTES:
1. [Production decision specific to THIS song]
2. [tip 2]
3. [tip 3]
4. [tip 4]
5. [tip 5]${vocalStackNote}${luckyLoopAnchorNote}${luckyVocalDescriptorNote}${luckySurpriseNote}

COUNTERMELODY:
DEVICE: [specific counter-melodic instrument/voice]
WHAT IT DOES: [one sentence]
HOW TO PROMPT: [exact Suno/Udio phrase, under 60 chars]
SECTION MAP: [which sections and how it evolves]

VISUAL PROMPT:
[Write a single ready-to-paste image prompt for Midjourney, DALL-E or Firefly. ONE sentence: visual mood, setting, 2-3 key colors, art style. Under 200 chars. No faces, no text in image.]

VIDEO PROMPT:
[Write a single ready-to-paste video concept for Sora, Runway or Kling. ONE sentence: setting, visual action, camera movement, color grade, mood. Under 200 chars.]${buildSingerNotesInstruction(g1, g1==='hiphop')}`;
}

module.exports = { _luckyBriefText, _luckyCraftText, _luckyCloseText };
