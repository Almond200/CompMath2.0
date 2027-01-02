#!/bin/sh
# Every gate in CHECKS.md, in order; stops at the first failure.
export JSC=${JSC:-$PWD/tools/jsc-node} CHROME=${CHROME:-/opt/pw-browsers/chromium}
set -e
python3 tools/scan-conventions.py > /tmp/gate-scan.txt || { tail -30 /tmp/gate-scan.txt; exit 1; }
python3 tools/check-topics.py > /tmp/gate-topics.txt || { tail /tmp/gate-topics.txt; exit 1; }
node tools/check-md-links.cjs || exit 1   # every link between the Markdown files leads somewhere
python3 tools/check-lists.py > /tmp/gate-lists.txt || { tail /tmp/gate-lists.txt; exit 1; }
node tools/check-study-sets.cjs || exit 1   # every quiz answer and flashcard on Learn, computed again
node tools/check-doubled-styles.cjs || exit 1   # no style value that a later rule for the same style always replaces
node tools/curriculum/build-summary.cjs --check || exit 1   # the section list the app loads matches the textbooks
node tools/build-problem-text-index.cjs --check || exit 1   # finding a problem by its text matches the statements
node tools/curriculum/build-lesson-index.cjs --check || exit 1   # what the main search knows about the lessons matches the chapters
node tools/build-problem-catalog.cjs --check
node tests/problem-catalog.cjs
node tools/check-twins.cjs --check || exit 1   # one question in two papers is linked, with one topic, card list and rating
node tests/learning-activity.cjs
node tests/arena.cjs
node tests/plain-math.cjs                  # typed formulas in key ideas, follow-ups and grading notes
python3 tools/build-topic-tree.py --check || exit 1   # js/data/topic-tree.js matches TOPIC-TREE.md
python3 tools/hmmt-results.py --check || exit 1   # HMMT ratings match the official solve counts
python3 tools/pumac-results.py --check || exit 1  # and PUMaC, 2015 to 2025
python3 tools/published-results.py --check || exit 1  # and the AMC of 2009 to 2011, Pascal, Cayley, Fermat and SMT 2012
python3 tools/contest_levels.py --check || exit 1     # whole contests moved on the scale: old rating plus the move
node tools/check-topic-tree.js > /tmp/gate-tree.txt || { cat /tmp/gate-tree.txt; exit 1; }   # tree, card homes, problem tree tags
node tests/topic-tree-structure.cjs || exit 1   # moved stable ids, ancestry and malformed trees
node tests/practice-topics.cjs || exit 1          # tree-only practice pools, twins and eligibility
node tools/practice-gaps.js --check > /tmp/gate-practice.txt || { cat /tmp/gate-practice.txt; exit 1; }   # every card has two practice problems
python3 tools/check-diagrams.py > /tmp/gate-diag.txt || { tail -20 /tmp/gate-diag.txt; exit 1; }
python3 tools/check-statements.py > /tmp/gate-stmt.txt || { tail -20 /tmp/gate-stmt.txt; exit 1; }   # not piped: a pipe would hide its exit code
tail -2 /tmp/gate-stmt.txt && ./tools/check-lab.sh > /dev/null
$JSC tools/validate-problem-db.js > /tmp/gate-db.txt 2>&1; tail -2 /tmp/gate-db.txt | cut -c1-300; grep -q '^OK' /tmp/gate-db.txt || { grep -i violation /tmp/gate-db.txt | head; exit 1; }
# The textbooks (curriculum/, js/data/curriculum/): specification, shelf, figures, chapter data and
# front and back matter (check-matter.cjs), and the independent verification of every answer. The browser check is tools/curriculum/check-pages.cjs.
python3 tools/curriculum/check-spec.py > /tmp/gate-cspec.txt || { grep -v NOTE /tmp/gate-cspec.txt | tail; exit 1; }
python3 tools/curriculum/build-curriculum.py --check --allow-edits > /tmp/gate-cbuild.txt || { tail /tmp/gate-cbuild.txt; exit 1; }
python3 tools/curriculum/build-shelf.py --check || exit 1
for f in tools/curriculum/figures/[a-z][0-9]_*.py; do python3 "$f" --check > /tmp/gate-cfig.txt || { echo "$f"; cat /tmp/gate-cfig.txt; exit 1; }; done
node tools/curriculum/check-chapters.cjs > /tmp/gate-chapters.txt || { cat /tmp/gate-chapters.txt; exit 1; }
node tools/curriculum/check-display-width.cjs > /tmp/gate-cwidth.txt || { grep -v "^near" /tmp/gate-cwidth.txt; exit 1; }   # display math that fits a 375 px phone
node tools/curriculum/check-matter.cjs > /tmp/gate-matter.txt || { cat /tmp/gate-matter.txt; exit 1; }
# Answer checks: only the chapters a change touches, side by side; GATES_FULL=1 runs all (tools/curriculum/run-verify.py).
python3 tools/curriculum/run-verify.py || exit 1
tail -1 /tmp/gate-chapters.txt
echo ALL GATES PASSED
