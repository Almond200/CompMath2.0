#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.6 (States and Transitions): two state graphs and the three ways a 3-row
domino tiling can start. Each figure asserts the transitions or the count it shows.
Output: js/data/curriculum/combinatorics-2/c2.06-figures.js.

usage: python3 tools/curriculum/figures/c2_06.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
R = 0.42   # radius of a state's circle

def node(f, p, text):
    f.circle(p, R)
    size = POINT_SIZE if len(text) == 1 else POINT_SIZE - 4
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size)
def edge(f, a, b, bend=0.0):
    """An arrow between two state circles, shifted sideways by `bend` (for a pair of opposite arrows)."""
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, R + 0.06)), off), add(sub(b, mul(u, R + 0.06)), off), "key", head=9)
def label(f, p, text):
    x, y = f.X(p); f.free(x, y + 5, text, size=15)
def arc(f, c, r, a0, a1, n=40):
    """An arc of the circle (c, r) from angle a0 to a1 (degrees) with an arrowhead at a1."""
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
    f.curve(pts, "key")
    f.arrow(pts[-3], pts[-1], "key", head=9)

# --- mail: the states of 2001 AIME I 14 ------------------------------------------------------------------
# A pattern is a word in M (mail) and E (empty): no MM, no EEE. The state is how the word ends.
def state(w):
    if w.endswith("M"): return "M"
    return "EE" if w.endswith("EE") else "E"
arrows = set()
for n in range(1, 7):
    for w in map("".join, itertools.product("ME", repeat=n)):
        if "MM" in w or "EEE" in w: continue
        for c in "ME":
            if "MM" not in w + c and "EEE" not in w + c: arrows.add((state(w), state(w + c)))
assert arrows == {("M", "E"), ("E", "M"), ("E", "EE"), ("EE", "M")}
pos = {"M": (0.0, 1.5), "E": (-1.3, 0.0), "EE": (1.3, 0.0)}
f = Fig("mail", "Three circles labelled M, E and EE. Arrows go from M to E and from E back to M, from E to EE, and from EE to M",
        "The state graph for the mail carrier: a pattern ends in $M$ (mail), in exactly one empty house $E$, or in two empty houses $EE$. Each arrow adds one house.",
        (-2.0, 2.0, -0.6, 2.05), width=300)
for s, p in pos.items(): node(f, p, s)
edge(f, pos["M"], pos["E"], 0.1); edge(f, pos["E"], pos["M"], 0.1)
edge(f, pos["E"], pos["EE"]); edge(f, pos["EE"], pos["M"])
keep(f)

# --- hth: the pattern graph for avoiding HTH -------------------------------------------------------------
W = "HTH"
def st(s):
    return max((k for k in range(len(W)) if s.endswith(W[:k])), default=0)
trans = {}
for n in range(0, 7):
    for s in map("".join, itertools.product("HT", repeat=n)):
        if W in s: continue
        for c in "HT":
            trans.setdefault((st(s), c), set()).add(None if W in s + c else st(s + c))
assert {k: v for k, v in trans.items()} == {(0, "H"): {1}, (0, "T"): {0}, (1, "H"): {1}, (1, "T"): {2}, (2, "T"): {0}, (2, "H"): {None}}
P = [(0.0, 0.0), (2.0, 0.0), (4.0, 0.0)]
f = Fig("hth", "Three circles in a row labelled empty set, H and HT. An arrow labelled H goes from the empty state to H, and one labelled T from H to HT. A loop labelled T sits on the empty state and a loop labelled H on the state H. A curved arrow labelled T runs below from HT back to the empty state. There is no arrow for H out of HT",
        "Strings avoiding $HTH$: the state is the longest end of the string that begins $HTH$. From $HT$ the letter $H$ would finish the pattern, so it has no arrow.",
        (-0.9, 4.9, -1.75, 1.35), width=380)
for p, t in zip(P, ("∅", "H", "HT")): node(f, p, t)
edge(f, P[0], P[1]); label(f, (1.0, 0.17), "H")
edge(f, P[1], P[2]); label(f, (3.0, 0.17), "T")
for p, t in ((P[0], "T"), (P[1], "H")):
    arc(f, add(p, (0, R + 0.24)), 0.3, -40, 220)
    label(f, add(p, (0, R + 0.78)), t)
# HT -> empty, below: an arc of a large circle through the two lower points
c, r = (2.0, 1.9), math.hypot(1.85, 1.9 + 0.3)
a0 = math.degrees(math.atan2(-0.3 - 1.9, 1.85)); a1 = math.degrees(math.atan2(-0.3 - 1.9, -1.85))
arc(f, c, r, a0, a1 - 360 if a1 > a0 else a1)
label(f, (2.0, -1.22), "T")
keep(f)

# --- start3: how a 3-row domino tiling can begin -----------------------------------------------------------
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
# The left column of a 3 x n board: count the ways its three cells can be covered (cells are (row, col), row 0 at top).
starts = []
cells = [(0, 0), (1, 0), (2, 0)]
for choice in itertools.product(("v", "h"), repeat=3):
    used, ok, tiles = set(), True, []
    for r in range(3):
        if (r, 0) in used: continue
        kind = choice[r]
        if kind == "h": tiles.append(((r, 0), (r, 1))); used |= {(r, 0), (r, 1)}
        elif r + 1 < 3 and (r + 1, 0) not in used: tiles.append(((r, 0), (r + 1, 0))); used |= {(r, 0), (r + 1, 0)}
        else: ok = False
    if ok and tuple(tiles) not in starts: starts.append(tuple(tiles))
assert len(starts) == 3
f = Fig("start3", "Three 3 by 4 boards. In the first, three horizontal dominoes fill the first two columns. In the second, a vertical domino covers the top two cells of the first column and a horizontal domino covers its bottom cell and the cell beside it. The third is the second turned upside down",
        "The left column of a $3\\times n$ board: three horizontal dominoes leave a $3\\times(n-2)$ board; otherwise one horizontal domino sticks into column $2$ at the top or the bottom, and what is left is a $3\\times(n-1)$ board with a corner cell missing.",
        (-0.3, 14.3, -1.3, 3.3), width=560)
def draw(ox, tiles):
    for c in range(5): f.seg((ox + c, 0), (ox + c, 3), "aux")
    for r in range(4): f.seg((ox, r), (ox + 4, r), "aux")
    rect(f, ox, 0, ox + 4, 3)
    for k, ((r0, c0), (r1, c1)) in enumerate(tiles):
        y0, y1 = 3 - max(r0, r1) - 1, 3 - min(r0, r1)
        rect(f, ox + c0, y0, ox + c1 + 1, y1, "key" if k % 2 == 0 else "key2", "ff" if k % 2 == 0 else "ff2")
order = sorted(starts, key=lambda t: -sum(1 for a, b in t if a[1] != b[1]))
for ox, tiles in zip((0, 5, 10), (order[0], [s for s in order[1:] if s[0][0] == (0, 0) and s[0][1] == (1, 0)][0],
                                  [s for s in order[1:] if s[-1][0] == (1, 0) and s[-1][1] == (2, 0)][0])):
    draw(ox, tiles)
for ox, t in ((0, "3 × (n − 2)"), (5, "corner missing"), (10, "corner missing")):
    x, y = f.X((ox + 2, -0.8)); f.free(x, y, t)
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_06.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
