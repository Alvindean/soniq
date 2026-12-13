# Compare two harness runs case by case (the handler's return value is
# ignored: Vercel does not use it). Usage: python3 compare.py old.jsonl new.jsonl
import json, sys
load = lambda p: [(json.loads(l)['case'], [e for e in json.loads(l)['log'] if 'returned' not in e]) for l in open(p)]
a, b = load(sys.argv[1]), load(sys.argv[2])
bad = [n for (n, x), (_, y) in zip(a, b) if x != y]
print(f'{len(a)} cases, {len(bad)} different')
for n in bad[:10]: print('  DIFF', n)
sys.exit(1 if bad or len(a) != len(b) else 0)
