#!/bin/sh
# The quick checks for problem data, run before merging a change to a problem, its answer, tags, rating,
# statement or follow-up (CLAUDE.md, "Publish a change"; owner, 2026-12-27). About ten seconds, no browser.
# usage: tools/check-problems.sh       It runs them all, prints what failed, and exits 1 if anything did.
cd "$(dirname "$0")/.." || exit 1
bad=0; log=$(mktemp)
run() { if "$@" > "$log" 2>&1; then echo "ok      $*"; else echo "FAILED  $*"; tail -15 "$log"; bad=1; fi; }
run node tools/build-problem-catalog.cjs --check
run node tests/problem-catalog.cjs
run node tools/check-twins.cjs --check
run node tools/practice-gaps.js --check
run node tools/check-topic-tree.js
run node tests/answer-keys.cjs
run node tests/short-answer-keys.cjs
run node tests/problem-difficulty.cjs
run python3 tools/check-statements.py
run python3 tools/hmmt-results.py --check
run python3 tools/pumac-results.py --check
run python3 tools/published-results.py --check
run python3 tools/contest_levels.py --check
run node tools/curriculum/check-display-width.cjs   # a textbook solution's math fits a phone (owner, 2026-12-30)
${JSC:-tools/jsc-node} tools/validate-problem-db.js > "$log" 2>&1
if grep -q '^OK' "$log"; then echo "ok      tools/validate-problem-db.js"; else echo "FAILED  tools/validate-problem-db.js"; tail -15 "$log"; bad=1; fi
rm -f "$log"
[ $bad = 0 ] && echo "All quick checks passed"
exit $bad
