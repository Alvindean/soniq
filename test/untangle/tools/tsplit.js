// Moves the largest template literal inside one function into several small
// text functions, cut only at line breaks in the literal's plain text, and
// replaces it with their concatenation. The resulting string is identical.
// Usage: node tsplit.js <file> <fnName> <partPrefix> [maxLines]
const fs = require('fs');
const espree = require('/tmp/node_modules/espree');
const eslintScope = require('/tmp/node_modules/eslint-scope');
const walk = require('/tmp/node_modules/acorn-walk');
const [, , file, fname, prefix, maxArg] = process.argv;
const MAX = +(maxArg || 34);
const src = fs.readFileSync(file, 'utf8');
const ast = espree.parse(src, { ecmaVersion: 2024, loc: true, range: true });
const sm = eslintScope.analyze(ast, { ecmaVersion: 2024 });
const fn = ast.body.find(n => n.type === 'FunctionDeclaration' && n.id.name === fname);
let tl = null;
walk.full(fn, (n) => { if (n.type === 'TemplateLiteral' && (!tl || (n.range[1] - n.range[0]) > (tl.range[1] - tl.range[0]))) tl = n; });
// candidate cut offsets: just after a newline inside a quasi (not after a backslash)
const cuts = [];
for (const q of tl.quasis) {
  const [a, b] = [q.range[0] + 1, q.range[1] - (q.tail ? 1 : 2)];
  for (let p = a; p < b; p++) if (src[p] === '\n' && src[p - 1] !== '\\') cuts.push(p + 1);
}
const lineOf = (off) => src.slice(0, off).split('\n').length;
const chosen = []; let from = tl.range[0];
for (const p of cuts) if (lineOf(p) - lineOf(from) >= MAX) { chosen.push(p); from = p; }
const bounds = [tl.range[0] + 1, ...chosen, tl.range[1] - 1];
// free variables of a source range: references to non-global variables
const fnScopeVars = new Set();
const allRefs = [];
for (const s of sm.scopes) for (const r of s.references) if (r.resolved && r.resolved.scope.type !== 'global') allRefs.push(r);
const partFns = []; const calls = [];
for (let k = 0; k < bounds.length - 1; k++) {
  const [a, b] = [bounds[k], bounds[k + 1]];
  const names = [...new Set(allRefs.filter(r => r.identifier.range[0] >= a && r.identifier.range[1] <= b && r.resolved.scope.block !== ast && !(r.resolved.scope.block.range[0] >= tl.range[0] && r.resolved.scope.block.range[1] <= tl.range[1])).map(r => r.identifier.name))];
  const name = `${prefix}${k + 1}`;
  partFns.push(`function ${name}(${names.length ? `{ ${names.join(', ')} }` : ''}) {\n  return \`${src.slice(a, b)}\`;\n}`);
  calls.push(`${name}(${names.length ? `{ ${names.join(', ')} }` : ''})`);
}
const replaced = src.slice(fn.range[0], tl.range[0]) + '(' + calls.join(' + ') + ')' + src.slice(tl.range[1], fn.range[1]);
const out = src.slice(0, fn.range[0]) + partFns.join('\n\n') + '\n\n' + replaced + src.slice(fn.range[1]);
fs.writeFileSync(file, out);
console.log(fname, 'template ->', partFns.length, 'parts');
