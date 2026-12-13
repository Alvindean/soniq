// Cuts one long function into ordered stage functions (each <= MAX lines).
// Stage k gets a context object c with every earlier value it reads and
// returns the values it declares; the original function runs the stages in
// the original statement order, so behaviour (incl. Math.random order) is
// unchanged. A long template-literal const is split into several template
// functions joined in order.
// Usage: node stage.js <file> <fnName> <stagePrefix> [MAX]
const fs = require('fs');
const espree = require('/tmp/node_modules/espree');
const eslintScope = require('/tmp/node_modules/eslint-scope');
const [, , file, fname, prefix, maxArg] = process.argv;
const MAX = +(maxArg || 34);
const src = fs.readFileSync(file, 'utf8');
const ast = espree.parse(src, { ecmaVersion: 2024, loc: true, range: true, sourceType: 'script' });
const sm = eslintScope.analyze(ast, { ecmaVersion: 2024, sourceType: 'script' });
const fn = ast.body.find(n => n.type === 'FunctionDeclaration' && n.id.name === fname);
const scope = sm.acquire(fn);
const body = fn.body.body;
const stmtOf = (range) => body.findIndex(s => s.range[0] <= range[0] && range[1] <= s.range[1]);
const lines = (s) => { const i = body.indexOf(s); const prevEnd = i <= 0 ? fn.body.loc.start.line : body[i - 1].loc.end.line; return s.loc.end.line - prevEnd; };
// Variables of the function scope: params + body-level declarations.
const vars = scope.variables.filter(v => v.name !== 'arguments');
const declAt = new Map(); // name -> stmt index (-1 for params)
for (const v of vars) {
  const d = v.defs[0];
  declAt.set(v.name, d.type === 'Parameter' ? -1 : stmtOf(d.name.range));
}
// reads/writes per statement (references from this scope or any nested scope)
const reads = body.map(() => new Set()); const writes = body.map(() => new Set());
for (const v of vars) for (const r of v.references) {
  const i = stmtOf(r.identifier.range); if (i < 0) continue;
  if (r.isRead()) reads[i].add(v.name);
  if (r.isWrite() && declAt.get(v.name) !== i) writes[i].add(v.name);
}
// Guard prefix: statements up to the last one holding an early return of
// this function stay in the main function, in front of the stages.
const walk = require('/tmp/node_modules/acorn-walk');
let G = -1;
walk.ancestor(fn.body, { ReturnStatement(node, anc) {
  if (anc.slice(1, -1).some(a => /Function/.test(a.type))) return;
  const i = stmtOf(node.range); if (i >= 0 && i < body.length - 1) G = Math.max(G, i);
} });
// Statements that reassign a parameter also stay in front.
for (let i = 0; i < body.length - 1; i++) for (const nm of writes[i]) if (declAt.get(nm) === -1) G = Math.max(G, i);
const FIRST = G + 1;
// Atoms: runs of statements that must share a stage because a value
// declared in one is reassigned in another. Stages pack whole atoms.
const last = body.length - 1;
const atomOf = body.map((_, i) => i);
for (let i = FIRST; i < last; i++) for (const nm of writes[i]) {
  const d = declAt.get(nm); if (d < 0) continue;
  if (d < FIRST) throw new Error('stage writes a guard-prefix value: ' + nm);
  const lo = Math.min(d, i), hi = Math.max(d, i), id = atomOf[lo];
  for (let j = lo; j <= hi; j++) { const old = atomOf[j]; for (let x = 0; x < last; x++) if (atomOf[x] === old) atomOf[x] = id; }
}
const atoms = []; for (let i = FIRST; i < last; i++) { if (!atoms.length || atoms[atoms.length - 1].id !== atomOf[i]) atoms.push({ id: atomOf[i], stmts: [] }); atoms[atoms.length - 1].stmts.push(i); }
let stages = []; let cur = [];
const curLines = () => cur.reduce((n, i) => n + lines(body[i]), 0);
for (const a of atoms) {
  const size = a.stmts.reduce((n, i) => n + lines(body[i]), 0);
  if (cur.length && curLines() + size > MAX) { stages.push(cur); cur = []; }
  cur.push(...a.stmts);
}
if (cur.length) stages.push(cur);
const stageOf = () => { const m = new Map(); stages.forEach((st, k) => st.forEach(i => m.set(i, k))); return m; };
if (!stages.length) { console.error('nothing to split'); process.exit(3); }
const so = stageOf();
const text = (s) => src.slice(s.range[0], s.range[1]);
// leading comments: from previous statement end
const lead = (i) => src.slice(i === 0 ? fn.body.range[0] + 1 : body[i - 1].range[1], body[i].range[0]).replace(/^[ \t]*\n/, '');
const usedLater = (name, k) => { for (let i = 0; i <= last; i++) if (so.get(i) !== k && (i === last || so.get(i) > k) && reads[i].has(name)) return true; return false; };
const helpers = []; const calls = [];
stages.forEach((st, k) => {
  const declared = new Set(); st.forEach(i => vars.forEach(v => { if (declAt.get(v.name) === i) declared.add(v.name); }));
  const needs = new Set(); st.forEach(i => reads[i].forEach(n => { if (!declared.has(n)) needs.add(n); }));
  st.forEach(i => writes[i].forEach(n => { if (!declared.has(n)) throw new Error('cross-stage write ' + n); }));
  const out = [...declared].filter(n => usedLater(n, k));
  const name = `${prefix}${k + 1}`;
  const bodyText = st.map(i => lead(i) + text(body[i])).join('\n');
  helpers.push(`function ${name}(c) {\n${needs.size ? `  const { ${[...needs].join(', ')} } = c;\n` : ''}${bodyText}\n${out.length ? `  return { ${out.join(', ')} };\n` : '  return {};\n'}}`);
  calls.push(out.length ? `  Object.assign(c, ${name}(c));` : `  ${name}(c);`);
});
// guard prefix text + the prefix values later stages read
const prefixText = FIRST > 0 ? body.slice(0, FIRST).map((st, i) => lead(i) + text(st)).join('\n') + '\n' : '';
const prefixOut = [...new Set(vars.filter(v => declAt.get(v.name) >= 0 && declAt.get(v.name) < FIRST).map(v => v.name).filter(n => { for (let i = FIRST; i <= last; i++) if (reads[i].has(n)) return true; return false; }))];
// final return statement
const ret = body[last];
const needsRet = [...reads[last]];
const paramSrc = fn.params.map(p => src.slice(p.range[0], p.range[1]));
const paramNames = vars.filter(v => v.defs[0].type === 'Parameter').map(v => v.name);
const ctxNames = [...paramNames, ...prefixOut];
const inScope = new Set(ctxNames);
const retNeeds = needsRet.filter(n => !inScope.has(n));
const retLines = ret.loc.end.line - ret.loc.start.line + 1;
let resultHelper = '';
let mainTail;
if (retLines > 12) {
  // A long final return gets its own helper.
  resultHelper = `function ${prefix}Result(c) {\n${needsRet.length ? `  const { ${needsRet.join(', ')} } = c;\n` : ''}  ${text(ret)}\n}`;
  mainTail = `  return ${prefix}Result(${'C_'});`;
} else {
  mainTail = `${retNeeds.length ? `  const { ${retNeeds.join(', ')} } = C_;\n` : ''}  ${text(ret)}`;
}
const C = paramNames.includes('c') ? 's' : 'c';
const main = `function ${fname}(${paramSrc.join(', ')}) {\n${prefixText}  const ${C} = { ${ctxNames.join(', ')} };\n${calls.map(x => x.replace(/\(c\)/g, `(${C})`).replace('Object.assign(c,', `Object.assign(${C},`)).join('\n')}\n${mainTail.replace(/C_/g, C)}\n}`;
if (resultHelper) helpers.push(resultHelper);
const fnStart = src.lastIndexOf('\n', fn.range[0]) + 1;
const out = src.slice(0, fn.range[0]) + helpers.join('\n\n') + '\n\n' + main + src.slice(fn.range[1]);
fs.writeFileSync(file, out);
console.log(fname, '->', stages.length, 'stages; sizes', stages.map(st => st.reduce((n, i) => n + lines(body[i]), 0)).join(','));
