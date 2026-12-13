# UNTANGLE behaviour harness (2026-12-12)

Proves /api/stream and /api/generate behave the same before and after a
refactor. Each case runs the handler against a mocked world (Supabase,
Upstash, Anthropic, OpenRouter) and logs every response call and every
outbound fetch.

    # old = a copy of api/ from before your change (e.g. git stash / worktree)
    node test/untangle/harness.js <old>/api stream.js test/untangle/cases_stream.js > old.jsonl
    node test/untangle/harness.js api stream.js test/untangle/cases_stream.js > new.jsonl
    python3 test/untangle/compare.py old.jsonl new.jsonl

Same for generate.js with cases_generate.js, and stream.js with
cases_close.js (listener hangs up mid-stream).

Result on 2026-12-12: 631 + 243 + 192 = 1,066 cases, 0 different.
