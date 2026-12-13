// Top-level dependency graph of a CommonJS file: which top-level names each
// top-level statement references (approximate: ignores local shadowing).
const acorn = require('/tmp/node_modules/acorn');
const walk = require('/tmp/node_modules/acorn-walk');
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 2024, locations: true });
const stmts = ast.body.map((n, i) => {
  let names = [];
  if (n.type === 'FunctionDeclaration') names = [n.id.name];
  else if (n.type === 'VariableDeclaration') for (const d of n.declarations) {
    if (d.id.type === 'Identifier') names.push(d.id.name);
    else if (d.id.type === 'ObjectPattern') for (const p of d.id.properties) names.push(p.value.name);
  }
  return { i, node: n, names, start: n.loc.start.line, end: n.loc.end.line, refs: new Set() };
});
const owner = new Map(); for (const s of stmts) for (const nm of s.names) owner.set(nm, s.i);
for (const s of stmts) {
  walk.fullAncestor(s.node, (node, st, anc) => {
    if (node.type !== 'Identifier') return;
    const p = anc[anc.length - 2];
    if (p && p.type === 'MemberExpression' && p.property === node && !p.computed) return;
    if (p && (p.type === 'Property') && p.key === node && !p.computed && !p.shorthand) return;
    if (owner.has(node.name) && owner.get(node.name) !== s.i) s.refs.add(owner.get(node.name));
  });
}
fs.writeFileSync(process.argv[3], JSON.stringify(stmts.map(s => ({ i: s.i, names: s.names, start: s.start, end: s.end, type: s.node.type, refs: [...s.refs] }))));
// SCCs (Tarjan)
let idx = 0; const st = [], on = new Set(), I = {}, L = {}; const sccs = [];
function sc(v) { I[v] = L[v] = idx++; st.push(v); on.add(v);
  for (const w of stmts[v].refs) { if (I[w] === undefined) { sc(w); L[v] = Math.min(L[v], L[w]); } else if (on.has(w)) L[v] = Math.min(L[v], I[w]); }
  if (L[v] === I[v]) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(w); } while (w !== v); sccs.push(c); } }
for (const s of stmts) if (I[s.i] === undefined) sc(s.i);
const big = sccs.filter(c => c.length > 1);
console.log('statements', stmts.length, 'cycles', big.length);
for (const c of big) console.log(c.length, c.map(i => stmts[i].names.join('/') + '@' + stmts[i].start).join(' '));
