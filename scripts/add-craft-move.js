// add-craft-move.js — add a new lyric craft move to SONIQ.
// Run from C:\Users\alvin\soniq:   node scripts/add-craft-move.js
// Or one line:  node scripts/add-craft-move.js --key=myMove --label="MY MOVE" --short="..." --genres=all --modes="sad,regret"
// Writes api/_craft_moves.js, then syncs it to soniq-app and soniq-workers.
const fs = require('fs'), path = require('path'), readline = require('readline');
const ROOT = path.resolve(__dirname, '..');
const FILE = path.join(ROOT, 'api', '_craft_moves.js');
const args = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.join('=')]; }));
const list = s => s.split(',').map(x => x.trim().toLowerCase()).filter(Boolean);

async function ask(rl, q, d) { return new Promise(r => rl.question(q + (d ? ` [${d}]` : '') + ': ', a => r(a.trim() || d || ''))); }

(async () => {
  let { key, label, short, genres, modes } = args;
  if (args.remove) { // node scripts/add-craft-move.js --remove=myMove
    delete require.cache[FILE]; const mv = require(FILE);
    if (!mv[args.remove]) throw new Error('no move named ' + args.remove);
    delete mv[args.remove]; return save(mv, 'Removed ' + args.remove);
  }
  if (!key || !label || !short) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    key = key || await ask(rl, 'Short key (camelCase, e.g. liarsChorus)');
    label = label || await ask(rl, 'Label (ALL CAPS name)');
    short = short || await ask(rl, 'Instruction for the model (one paragraph)');
    genres = genres || await ask(rl, 'Genres (comma list, or all)', 'all');
    modes = modes || await ask(rl, 'Mood words that trigger it on any genre (comma list, optional)', '');
    rl.close();
  }
  if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(key)) throw new Error('key must be camelCase letters/numbers');
  delete require.cache[FILE];
  const moves = require(FILE);
  if (moves[key]) console.log('Replacing existing move: ' + key);
  const move = { label: label.toUpperCase(), short, genres: (!genres || genres.trim().toLowerCase() === 'all') ? 'all' : list(genres) };
  if (modes && list(modes).length) move.modes = list(modes);
  moves[key] = move;
  save(moves, 'Saved ' + key + ' to ' + FILE);
})().catch(e => { console.error('FAILED: ' + e.message); process.exit(1); });

function save(moves, msg) {
  const header = fs.readFileSync(FILE, 'utf8').split('module.exports')[0];
  const body = Object.entries(moves).map(([k, v]) => `  ${k}: ${JSON.stringify(v, null, 2).replace(/\n/g, '\n  ')}`).join(',\n\n');
  fs.writeFileSync(FILE, `${header}module.exports = {\n\n${body}\n\n};\n`);
  delete require.cache[FILE]; require(FILE); // syntax check
  console.log(msg);
  require('child_process').execFileSync(process.execPath, [path.join(ROOT, 'patch-craft-moves.js')], { stdio: 'inherit' });
}
