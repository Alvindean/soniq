#!/bin/bash
# drive.sh <file> <fnName> <prefix>: stage + split one function, prove, or roll back.
f=out/$1; fn=$2; px=$3
cp $f /tmp/drive-bak.js
node stage.js $f $fn ${px}Stage 26 >/tmp/drive.log 2>&1 || { echo "SKIP $fn: $(tail -1 /tmp/drive.log)"; cp /tmp/drive-bak.js $f; exit 0; }
# oversized helpers: split their biggest template; big destructures: readers
for k in 1 2 3; do
  over=$(node -e "
const fs=require('fs');const espree=require('/tmp/node_modules/espree');const src=fs.readFileSync('$f','utf8');
const ast=espree.parse(src,{ecmaVersion:2024,loc:true,range:true});
for(const n of ast.body) if(n.type==='FunctionDeclaration'&&n.id.name.startsWith('${px}Stage')&&n.loc.end.line-n.loc.start.line+1>40){console.log(n.id.name);break;}")
  [ -z "$over" ] && break
  node psplit.js $f $over ${px}Read${over#${px}Stage}_ 12 >/dev/null 2>&1 || node tsplit.js $f $over ${px}Text${over#${px}Stage}_ 34 >/dev/null 2>&1 || break
done
cp $f /home/claude/sv/b1/api/
if node brain-harness.js /home/claude/sv/b1/api/_brain.js > /tmp/bbd.txt 2>/tmp/bbd.err && cmp -s bb_lf.txt /tmp/bbd.txt; then
  echo "OK $fn: $(head -1 /tmp/drive.log)"
else
  echo "ROLLBACK $fn"; cp /tmp/drive-bak.js $f; cp $f /home/claude/sv/b1/api/
fi
