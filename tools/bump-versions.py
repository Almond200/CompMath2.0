#!/usr/bin/env python3
"""Bump ?v= in index.html for every file named, then sync the lab pages.

    python3 tools/bump-versions.py js/app.js css/styles.css ...
    python3 tools/bump-versions.py --changed      # every file git reports as changed

A version is a plain integer; each named file's goes up by one.
"""
import re, subprocess, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
files = sys.argv[1:]
if files == ["--changed"]:
    # Entries end in a zero byte, so names with spaces come as they are; a renamed file's old name follows its new one.
    entries = iter(subprocess.run(["git", "status", "--porcelain", "-z", "--untracked-files=all"], capture_output=True, text=True, check=True).stdout.split("\0"))
    files = []
    for entry in entries:
        if entry:
            files.append(entry[3:])
            if entry[0] in "RC": next(entries, None)
if any(f.startswith("js/data/curriculum/") and f.endswith(".js") or f == "curriculum/data/section-links.json" for f in files):
    summary = "js/data/textbook-summary.js"
    before = open(summary, "rb").read() if os.path.exists(summary) else b""
    subprocess.run(["node", "tools/curriculum/build-summary.cjs"], check=True)
    with open(summary, "rb") as generated:
        if generated.read() != before and summary not in files:
            files.append(summary)
# Both indexes of the main search read words by the rules in js/app.js (normWord, wordsOf).
# What the main search knows about the lessons is made from the chapters and the card search's word table.
if any(f.startswith(("js/data/curriculum/", "js/data/search-vectors")) or f in {"js/app.js", "js/textbooks.js", "js/lesson-search.js", "js/data/textbook-summary.js"} for f in files):
    index = "js/data/lesson-index.js"
    before = open(index, "rb").read() if os.path.exists(index) else b""
    subprocess.run(["node", "tools/curriculum/build-lesson-index.cjs"], check=True)
    if open(index, "rb").read() != before and index not in files:
        files.append(index)
# What the main search knows about the statements (js/problem-text.js).
if any(f.startswith(("js/data/problems/statements", "js/data/search-vectors")) or f in {"js/app.js", "js/problem-text.js", "js/data/problems/problem-aliases.json"} for f in files):
    index = "js/data/problems/problem-text-index.js"
    before = open(index, "rb").read() if os.path.exists(index) else b""
    subprocess.run(["node", "tools/build-problem-text-index.cjs"], check=True)
    if open(index, "rb").read() != before and index not in files:
        files.append(index)
html = open("index.html").read()
catalog_sources = {
    "js/contest-facts.js", "js/contest-sources.js", "tools/build-problem-catalog.cjs",
    "js/data/problems/problem-db.js", "js/data/problems/contest-papers.js",
    "js/data/problems/problem-aliases.json", "js/data/problems/difficulty-ratings.js",
    # Grading notes and voided questions stand in the solution files.
    "js/data/problems/answer-keys.js", "js/data/problems/answer-keys-more.js", "js/data/problems/answer-keys-short.js",
    "js/data/problems/review-guidance.js",
    "js/data/topic-tree.js", "js/data/curriculum/shelf.js", "js/data/textbook-summary.js",
}
for f in files:
    if f in {"js/data/problems/lesson-links.js", "js/data/problems/problem-catalog.js"} or f.startswith(("js/data/problems/solutions/", "js/data/problems/reviews/")):
        continue
    pat = re.compile(r'(%s\?v=)(\d+)' % re.escape(f))
    if pat.search(html):
        html = pat.sub(lambda m: m.group(1) + str(int(m.group(2)) + 1), html)
        print("bumped", f)
open("index.html", "w").write(html)
# A solution record names the textbook section that solves its problem, so any chapter may change one.
if catalog_sources.intersection(files) or any(f.startswith("js/data/curriculum/") for f in files):
    subprocess.run(["node", "tools/build-problem-catalog.cjs"], check=True)
if subprocess.run([sys.executable, "tools/sync-lab-versions.py"]).returncode:
    sys.exit("index.html has its new versions, but tools/sync-lab-versions.py failed: the lab pages may still load old files.")

ref = "reference/index.html"
css = re.search(r'css/styles\.css\?v=(\d+)', html)
if css:
    with open(ref) as f:
        old = f.read()
    updated = re.sub(r"(?<=css/styles.css\?v=)\d+", css[1], old)
    if updated != old:
        with open(ref, "w") as f:
            f.write(updated)
