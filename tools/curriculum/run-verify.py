#!/usr/bin/env python3
"""Runs the textbook answer checks (tools/curriculum/verify/<chapter>.py) for tools/gates.sh.

Each verify script recomputes every answer of one chapter with sympy, and together they took about
16 of the 17.5 minutes of a CI run (owner, 2026-12-14: "these checks taking this long is crazy").
So this runner (owner, 2026-12-14):
- runs only the scripts whose chapter changed: the script itself or its chapter's data file
  (js/data/curriculum/<book>/<x>.<nn>.js; matter.js for *_front.py, review.js for *_review.py);
- runs every script when a file they all share changed (verify/common.py, js/learn-answer.js, the
  answer keys in js/data/problems/answer-keys*.js, this runner), when GATES_FULL=1, or when the
  changed files can't be worked out;
- runs the chosen scripts side by side, one per processor, and prints each failure's last lines.

The changed files are those between the base and the working tree, untracked files included.
The base is GATES_BASE if set (CI sets it to the pull request's target), else the merge base of
HEAD and origin/main, else origin/main. A change that touches no textbook runs no script, and then
sympy is not needed.
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VERIFY = ROOT / "tools/curriculum/verify"
BOOKS = {"a2": "algebra-2", "a3": "algebra-3", "c2": "combinatorics-2", "g2": "geometry-2",
         "g3": "geometry-3", "n2": "number-theory-2", "n3": "number-theory-3", "c3": "combinatorics-3",
         "a1": "algebra-1", "g1": "geometry-1", "n1": "number-theory-1", "c1": "combinatorics-1", "k1": "calculus"}
SHARED = ("tools/curriculum/verify/common.py", "tools/curriculum/run-verify.py", "js/learn-answer.js")


def git(*args):
    r = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else None


def changed_files():
    """The set of changed paths, or None when they can't be worked out (then everything runs)."""
    base = os.environ.get("GATES_BASE") or git("merge-base", "HEAD", "origin/main") or (
        "origin/main" if git("rev-parse", "--verify", "-q", "origin/main") else None)
    if not base:
        return None
    diff = git("diff", "--name-only", base)
    untracked = git("ls-files", "--others", "--exclude-standard")
    if diff is None or untracked is None:
        return None
    return {p for p in (diff + "\n" + untracked).splitlines() if p}


def data_file(script):
    prefix, part = script.stem.split("_", 1)
    book = BOOKS.get(prefix)
    if not book:
        return None
    name = {"front": "matter.js", "review": "review.js"}.get(part, f"{prefix}.{part}.js")
    return f"js/data/curriculum/{book}/{name}"


def needs_all(changed):
    return any(p in SHARED or (p.startswith("js/data/problems/answer-keys") and p.endswith(".js")) for p in changed)


def main():
    scripts = sorted(VERIFY.glob("[a-z][0-9]_*.py"))
    changed = None if os.environ.get("GATES_FULL") == "1" else changed_files()
    if changed is None or needs_all(changed):
        chosen = scripts
        why = "all chapters"
    else:
        chosen = []
        for s in scripts:
            d = data_file(s)
            if d is None or str(s.relative_to(ROOT)) in changed or d in changed:
                chosen.append(s)
        why = "changed chapters only"
    print(f"curriculum verify: {len(chosen)} of {len(scripts)} scripts ({why})")
    if not chosen:
        return 0

    def run(script):
        r = subprocess.run([sys.executable, str(script)], cwd=ROOT, capture_output=True, text=True)
        return script, r.returncode, (r.stdout + r.stderr)

    failed = []
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as pool:
        for script, code, out in pool.map(run, chosen):
            if code != 0:
                failed.append((script, out))
    for i, (script, out) in enumerate(failed):
        print(script.relative_to(ROOT))
        if i < 3:   # the first three in full; the rest by name, so one shared cause doesn't flood the log
            print("\n".join(out.rstrip().splitlines()[-15:]))
    if failed:
        print(f"curriculum verify: {len(failed)} failed")
        return 1
    print(f"curriculum verify: {len(chosen)} passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
