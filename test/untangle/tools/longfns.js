// Lists functions over 40 lines (incl. comments) per file with: lines,
// top-level early returns, whether last stmt is a return.
const fs = require('fs'); const espree = require('/tmp/node_modules/espree');
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(f, 'utf8');
  const ast = espree.parse(src, { ecmaVersion: 2024, loc: true, range: true });
  for (const n of ast.body) {
    let fn = n.type === 'FunctionDeclaration' ? n : null;
    if (!fn) continue;
    const L = n.loc.end.line - n.loc.start.line + 1; if (L <= 40) continue;
    const b = fn.body.body; const early = b.slice(0, -1).filter(s => s.type === 'ReturnStatement' || (s.type === 'IfStatement' && /\breturn\b/.test(src.slice(s.range[0], s.range[1])))).length;
    console.log(f, fn.id.name, L, 'stmts', b.length, 'ifs-with-return', early, 'lastReturn', b[b.length - 1].type === 'ReturnStatement');
  }
}
