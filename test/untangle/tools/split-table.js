// Splits one big object-literal table into two files: the first half stays,
// the second half moves to <file2> and is spread back in, so the table's key
// order and values are unchanged. Usage: node split-table.js <file> <NAME> <file2> <PART_NAME> <desc>
const acorn = require('/tmp/node_modules/acorn');
const fs = require('fs');
const [, , file, NAME, file2, PART, desc] = process.argv;
const src = fs.readFileSync(file, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 2024, locations: true });
const decl = ast.body.find(n => n.type === 'VariableDeclaration' && n.declarations[0].id.name === NAME);
const obj = decl.declarations[0].init;
if (obj.properties.some(p => p.type !== 'Property' || p.computed || p.kind !== 'init')) throw new Error('not a plain table');
const total = obj.loc.end.line - obj.loc.start.line;
const cut = obj.properties.findIndex(p => p.loc.start.line - obj.loc.start.line > total / 2);
const second = obj.properties.slice(cut);
// Cut point: the end of the last first-half property (comma included) through the closing brace.
const from = obj.properties[cut - 1].end;
const commaAt = src.indexOf(',', from);
const partBody = src.slice(commaAt + 1, obj.end - 1).replace(/^\s*\n/, '\n');
const part = `// SONIQ Brain — ${desc}. (A part of _brain.js, which exports everything.)\nconst ${PART} = {${partBody}};\n\nmodule.exports = { ${PART} };\n`;
let first = src.slice(0, commaAt + 1) + `\n  ...${PART},\n}` + src.slice(obj.end);
first = first.replace(/^(\/\/ [^\n]*\n)/, `$1const { ${PART} } = require('./${file2.replace(/^.*\//, '').replace(/\.js$/, '')}');\n`);
fs.writeFileSync(file, first); fs.writeFileSync(file2, part);
console.log('split at property', cut, 'of', obj.properties.length, second[0].key.name || second[0].key.value);
