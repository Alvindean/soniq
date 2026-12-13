#!/bin/bash
# try.sh <file> <command...>: run a transform on out/<file>; keep only if the brain is identical.
f=out/$1; shift
cp $f /tmp/try-bak.js
if "$@" >/tmp/try.log 2>&1 && cp $f /home/claude/sv/b1/api/ && node brain-harness.js /home/claude/sv/b1/api/_brain.js > /tmp/bbt.txt 2>/dev/null && cmp -s bb_lf.txt /tmp/bbt.txt; then echo "OK: $(tail -1 /tmp/try.log)"; else echo "ROLLBACK: $(tail -2 /tmp/try.log | head -1)"; cp /tmp/try-bak.js $f; cp $f /home/claude/sv/b1/api/; fi
