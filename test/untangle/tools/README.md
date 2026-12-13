# UNTANGLE brain tools (2026-12-12)

Used to split api/_brain.js and break up its long functions. Every step is
proven with test/untangle/brain-harness.js (33,301 results must match).
They need acorn, acorn-walk, espree and eslint-scope (npm i in any temp dir,
then fix the /tmp/node_modules paths at the top of each tool).

- deps.js / split.js / split-table.js / names.txt / moves.txt: the file split.
- stage.js <file> <fn> <prefix> [max]: cuts a long function into ordered stages.
- tsplit.js <file> <fn> <prefix> [max]: splits a long prompt text into parts.
- psplit.js <file> <fn> <prefix> [n]: splits a big defaults parameter list.
- drive.sh / try.sh: run a tool on one function, prove, or roll back.
- longfns.js: lists functions still over 40 lines.

Left for the next chunk: 9 long functions (checkHitCraft, bracketInstructionServer,
buildMelodicClicheNote, buildPrinceMethodNote, rollMetaphorDial,
buildCrossoverNote and three stages), ~35 complexity hits, ~35 unused
values, _brain-lucky-prompt.js at 416 lines, and descriptive names for the
numbered stage helpers.
