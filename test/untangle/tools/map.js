const acorn = require('/tmp/node_modules/acorn');
const src = require('fs').readFileSync(process.argv[2], 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 2024, locations: true, allowHashBang: true });
const rows = [];
for (const n of ast.body) {
  const lines = n.loc.end.line - n.loc.start.line + 1;
  let name = n.type, kind = n.type;
  if (n.type === 'FunctionDeclaration') { name = n.id.name; kind = 'fn'; }
  else if (n.type === 'VariableDeclaration') { const d = n.declarations[0]; name = d.id.name || '?'; const t = d.init && d.init.type; kind = /Function/.test(t) ? 'fn' : 'data:' + t; }
  else if (n.type === 'ExpressionStatement') { kind = 'expr'; name = src.slice(n.start, Math.min(n.end, n.start + 60)).replace(/\s+/g, ' '); }
  rows.push({ start: n.loc.start.line, lines, kind, name });
}
const sum = {}; for (const r of rows) { const k = r.kind.startsWith('data') ? 'data' : r.kind; sum[k] = (sum[k] || 0) + r.lines; }
console.log('top-level statements', rows.length, sum);
if (process.argv[3] === 'big') rows.filter(r => r.lines >= 150).forEach(r => console.log(r.start, r.lines, r.kind, r.name));
if (process.argv[3] === 'all') rows.forEach(r => console.log(r.start, r.lines, r.kind, r.name));
