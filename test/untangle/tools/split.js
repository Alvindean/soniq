// Splits brain.js into _brain-<name>.js modules (contiguous ranges from
// names.txt) plus a facade _brain.js that keeps the exact export list.
// Usage: node split.js <brain.js> <outDir>
const fs = require('fs');
const path = require('path');
const [, , srcFile, outDir] = process.argv;
const text = fs.readFileSync(srcFile, 'utf8');
const lines = text.split('\n');
const g = JSON.parse(fs.readFileSync('graph.json', 'utf8'));
const names = fs.readFileSync('names.txt', 'utf8').trim().split('\n').map(l => { const [start, name, ...d] = l.split(' '); return { start: +start, name, desc: d.join(' ') }; });
const EXTERNAL = /require\('(\.\/_[a-z_-]+(?:\.js)?)'\)/;
const lead = g.map((s, i) => (i === 0 ? 1 : g[i - 1].end + 1));
const extOf = new Map(); // name -> require path for external requires
const mods = names.map(n => ({ ...n, stmts: [], file: `_brain-${n.name}.js` }));
g.forEach((s, i) => {
  const src = lines.slice(lead[i] - 1, s.end).join('\n');
  const m = /^const \{([^}]+)\} = require\('([^']+)'\);$/m.exec(lines.slice(s.start - 1, s.end).join('\n'));
  if (m && s.type === 'VariableDeclaration') { for (const nm of s.names) extOf.set(nm, m[2]); return; }
  if (s.type === 'ExpressionStatement' && /^module\.exports/.test(lines[s.start - 1])) { g.exportsStmt = s; return; }
  let k = mods.length - 1; while (k > 0 && mods[k].start > s.start) k--;
  mods[k].stmts.push(i);
});
// The Craft Moves Lab patch belongs with the toolkit it extends.
const patch = g.findIndex(s => s.type === 'TryStatement' && /_craft_moves/.test(lines[s.start - 1]));
const lc = mods.find(m => m.name === 'lyric-craft');
for (const m of mods) m.stmts = m.stmts.filter(i => i !== patch);
lc.stmts.push(patch);
// Relocations (moves.txt: "<top-level name> <module name>") break module cycles.
const moves = fs.existsSync('moves.txt') ? fs.readFileSync('moves.txt', 'utf8').trim().split('\n').filter(Boolean).map(l => l.split(' ')) : [];
for (const [nm, to] of moves) {
  const i = g.findIndex(s => s.names.includes(nm));
  let dest = mods.find(m => m.name === to.split(':')[0]);
  if (!dest && to.includes(':')) { const [name, ...d] = to.split(':'); dest = { name, desc: d.join(':').replace(/_/g, ' '), start: Infinity, stmts: [], file: `_brain-${name}.js` }; mods.push(dest); }
  if (i < 0 || !dest) throw new Error('bad move ' + nm + ' ' + to);
  for (const m of mods) m.stmts = m.stmts.filter(x => x !== i);
  dest.stmts.push(i);
}
const owner = new Map(); mods.forEach((m, k) => m.stmts.forEach(i => g[i].names.forEach(nm => owner.set(nm, k))));
const stmtMod = new Map(); mods.forEach((m, k) => m.stmts.forEach(i => stmtMod.set(i, k)));
const nameOfStmt = (i) => g[i].names;
// imports per module
const needs = mods.map(() => new Map()); // k -> Map(depK -> Set(names))
const extNeeds = mods.map(() => new Map());
const exported = mods.map(() => new Set());
function refsText(i) { return lines.slice(g[i].start - 1, g[i].end).join('\n'); }
mods.forEach((m, k) => m.stmts.forEach(i => {
  for (const r of g[i].refs) {
    for (const nm of g[r].names) {
      if (!new RegExp('\\b' + nm.replace(/\$/g, '\\$') + '\\b').test(refsText(i))) continue;
      if (extOf.has(nm)) { if (!extNeeds[k].has(extOf.get(nm))) extNeeds[k].set(extOf.get(nm), new Set()); extNeeds[k].get(extOf.get(nm)).add(nm); continue; }
      const d = owner.get(nm); if (d === undefined || d === k) continue;
      if (!needs[k].has(d)) needs[k].set(d, new Set()); needs[k].get(d).add(nm); exported[d].add(nm);
    }
  }
}));
// facade needs
const expSrc = lines.slice(g.exportsStmt.start - 1, g.exportsStmt.end).join('\n');
const facadeNeeds = new Map(); const facadeExt = new Map();
for (const r of g.exportsStmt.refs) for (const nm of g[r].names) {
  if (!new RegExp('\\b' + nm.replace(/\$/g, '\\$') + '\\b').test(expSrc)) continue;
  if (extOf.has(nm)) { if (!facadeExt.has(extOf.get(nm))) facadeExt.set(extOf.get(nm), new Set()); facadeExt.get(extOf.get(nm)).add(nm); continue; }
  const d = owner.get(nm); if (!facadeNeeds.has(d)) facadeNeeds.set(d, new Set()); facadeNeeds.get(d).add(nm); exported[d].add(nm);
}
// cycle check on module graph
const state = {}; const order = [];
function visit(k, stack) { if (state[k] === 2) return; if (state[k] === 1) { const c = [...stack.slice(stack.indexOf(k)), k]; for (let j = 0; j < c.length - 1; j++) console.log(mods[c[j]].name, '->', mods[c[j+1]].name, [...needs[c[j]].get(c[j+1])].join(',')); throw new Error('module cycle'); }
  state[k] = 1; for (const d of needs[k].keys()) visit(d, [...stack, k]); state[k] = 2; order.push(k); }
mods.forEach((m, k) => visit(k, []));
const reqLine = (names, from) => `const { ${[...names].sort().join(', ')} } = require('${from}');`;
fs.mkdirSync(outDir, { recursive: true });
mods.forEach((m, k) => {
  const body = m.stmts.sort((a, b) => a - b).map(i => (i === patch ? '\n' + lines.slice(g[i].start - 1, g[i].end).join('\n') : lines.slice(lead[i] - 1, g[i].end).join('\n'))).join('\n');
  const imp = [...extNeeds[k]].map(([p, s]) => reqLine(s, p)).concat([...needs[k]].sort((a, b) => a[0] - b[0]).map(([d, s]) => reqLine(s, './' + mods[d].file.replace(/\.js$/, ''))));
  const exp = [...exported[k]].sort((a, b) => g.findIndex(x => x.names.includes(a)) - g.findIndex(x => x.names.includes(b)));
  const out = `// SONIQ Brain — ${m.desc}. (A part of _brain.js, which exports everything.)\n` +
    (imp.length ? imp.join('\n') + '\n' : '') + body.replace(/^\n+/, '\n') + '\n\n' + (exp.length ? `module.exports = { ${exp.join(', ')} };\n` : '');
  fs.writeFileSync(path.join(outDir, m.file), out);
});
const header = lines.slice(0, g[0].start - 1).join('\n');
const facade = header + '\n' +
  ' * The brain lives in the _brain-*.js files, each one job (data table or\n * prompt builder). This facade loads every part (in the original order, so\n * every load-time patch runs) and keeps the public export list unchanged.\n */\n'.replace(/^/, '') ;
fs.writeFileSync('/tmp/facade-header.txt', header);
const reqAll = mods.map((m, k) => { const s = facadeNeeds.get(k); return s ? reqLine(s, './' + m.file.replace(/\.js$/, '')) : `require('./${m.file.replace(/\.js$/, '')}');`; });
const ext = [...facadeExt].map(([p, s]) => reqLine(s, p));
fs.writeFileSync(path.join(outDir, '_brain.js'), `${header.replace(/\s*\*\/\s*$/, '')}\n *\n * The brain lives in the _brain-*.js parts, one job each (a data table or a\n * prompt builder). This facade loads every part in the original file order,\n * so every load-time patch runs, and keeps the public export list unchanged.\n */\n\n${ext.join('\n')}\n${reqAll.join('\n')}\n\n${expSrc}\n`);
console.log('modules', mods.length, 'load order ok');
