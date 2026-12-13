// Splits one big `const { a = 1, b: x = 2, ... } = params;` (many defaults)
// inside a function into small reader functions of <= N properties each, read
// in the same order, so defaults and errors behave exactly as before.
// Usage: node psplit.js <file> <fnName> <readerPrefix> [N]
const fs = require('fs');
const espree = require('/tmp/node_modules/espree');
const [, , file, fname, prefix, nArg] = process.argv;
const N = +(nArg || 12);
const src = fs.readFileSync(file, 'utf8');
const ast = espree.parse(src, { ecmaVersion: 2024, loc: true, range: true });
const fn = ast.body.find(n => n.type === 'FunctionDeclaration' && n.id.name === fname);
const decl = fn.body.body.find(s => s.type === 'VariableDeclaration' && s.declarations[0].id.type === 'ObjectPattern' && s.declarations[0].id.properties.filter(p => p.value && p.value.type === 'AssignmentPattern').length > 8);
const pat = decl.declarations[0].id; const init = src.slice(decl.declarations[0].init.range[0], decl.declarations[0].init.range[1]);
const props = pat.properties;
const localName = (p) => (p.value.type === 'AssignmentPattern' ? p.value.left.name : p.value.name);
const seg = (i) => src.slice(props[i].range[0], i + 1 < props.length ? props[i + 1].range[0] : pat.range[1] - 1).replace(/\s+$/, '');
const readers = []; const locals = props.map(localName);
for (let k = 0; k * N < props.length; k++) {
  const idx = props.map((_, i) => i).slice(k * N, (k + 1) * N);
  const name = `${prefix}${k + 1}`;
  readers.push({ name, text: `function ${name}(${init}) {\n  const {\n    ${idx.map(seg).join('\n    ').replace(/,?\s*$/, '')}\n  } = ${init};\n  return { ${idx.map(i => localName(props[i])).join(', ')} };\n}` });
}
const call = `const { ${locals.join(', ')} } = { ${readers.map(r => `...${r.name}(${init})`).join(', ')} };`;
const out = src.slice(0, fn.range[0]) + readers.map(r => r.text).join('\n\n') + '\n\n' + src.slice(fn.range[0], decl.range[0]) + call + src.slice(decl.range[1]);
fs.writeFileSync(file, out);
console.log(fname, 'params ->', readers.length, 'readers');
