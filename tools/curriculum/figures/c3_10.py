#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.10 (Advanced Expectation, Random Processes and Games):
walk     - the points 0, 1, 2, 3 with steps of probability 1/2, the ends absorbing;
chords   - five chords in a disk with their crossings, in general position;
diameters- three diameters through one point, cutting the disk into six regions;
cube     - the cube whose corners are the parity words 000 to 111, edges joining words one bit apart.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.10-figures.js.

usage: python3 tools/curriculum/figures/c3_10.py [--check]
"""
import json, math, sys
from itertools import combinations, product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def crosses(a, b, c, d):
    """Chords ab and cd of the unit circle (angles in degrees) cross exactly when their ends alternate."""
    def between(x, lo, hi): return (x - lo) % 360 < (hi - lo) % 360
    return between(c, a, b) != between(d, a, b)

# ---- walk ----
f = Fig("walk", "Four points in a row labeled 0, 1, 2 and 3. Arrows join each of 1 and 2 to both neighbors, each marked one half. The points 0 and 3 are drawn as squares where the walk stops",
        "The walk from $1$: from $1$ and $2$ each step goes left or right with probability $\\frac12$, and the walk stops at $0$ (a loss) or $3$ (a win).",
        (-0.5, 3.5, -0.8, 0.9), width=300)
P = [(k, 0) for k in range(4)]
for k in (0, 3):
    x, y = P[k]; s = 0.12
    for a, b in (((x - s, y - s), (x + s, y - s)), ((x + s, y - s), (x + s, y + s)), ((x + s, y + s), (x - s, y + s)), ((x - s, y + s), (x - s, y - s))): f.seg(a, b, "key")
for k in (1, 2):
    f.dot(P[k])
    f.arrow(add(P[k], (0.15, 0.12)), add(P[k + 1], (-0.18, 0.12)), "given"); f.arrow(add(P[k], (-0.15, -0.12)), add(P[k - 1], (0.18, -0.12)), "given")
for k in range(4): text_at(f, (k, -0.55), str(k), size=15)
text_at(f, (1.5, 0.45), "½", size=13); text_at(f, (2.5, 0.45), "½", size=13)
text_at(f, (0.5, -0.4), "½", size=13); text_at(f, (1.5, -0.4), "½", size=13)
keep(f)

# ---- chords ----
CH = [(352, 120), (88, 304), (64, 96), (184, 72), (0, 336)]
pts = [a for c in CH for a in c]; assert len(set(pts)) == 10
X = sum(crosses(*CH[i], *CH[j]) for i, j in combinations(range(5), 2))
assert X == 6  # regions 1 + 5 + 6 = 12 in this drawing
def meet(c1, c2):
    p1, p2, p3, p4 = deg(c1[0]), deg(c1[1]), deg(c2[0]), deg(c2[1])
    d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
    t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d
    return lerp(p1, p2, t)
M = [meet(CH[i], CH[j]) for i, j in combinations(range(5), 2) if crosses(*CH[i], *CH[j])]
assert min(dist(a, b) for a, b in combinations(M, 2)) > 0.15  # no three chords through one point
f = Fig("chords", "A circle with five chords drawn between points on it; several pairs of chords cross inside the circle",
        "Five chords with $6$ crossing points, no three chords through one point: they cut the disk into $1+5+6=12$ regions. For random endpoints each pair crosses with probability $\\frac13$.",
        (-1.3, 1.3, -1.3, 1.3), width=220)
f.circle((0, 0), 1)
for a, b in CH: f.seg(deg(a), deg(b), "key")
keep(f)

# ---- diameters ----
f = Fig("diameters", "A circle with three diameters through its center, at equal angles, cutting it into six equal sectors",
        "Three diameters meet at one point. The third adds only $2$ regions, so there are $6$, not the $7$ that counting crossing pairs predicts.",
        (-1.3, 1.3, -1.3, 1.3), width=200)
f.circle((0, 0), 1)
for k in range(3): f.seg(deg(90 + 60 * k), deg(270 + 60 * k), "key")
f.dot((0, 0))
keep(f)

# ---- cube ----
W = ["".join(map(str, w)) for w in product((0, 1), repeat=3)]
edges = [(a, b) for a, b in combinations(W, 2) if sum(x != y for x, y in zip(a, b)) == 1]
assert len(edges) == 12 and all(sum(a in e for e in edges) == 3 for a in W)
def C3(w): x, y, z = map(int, w); return (1.6 * x + 0.7 * z, 1.6 * y + 0.55 * z)
f = Fig("cube", "A cube drawn in perspective whose eight corners are labeled with the three-digit words 000 to 111; each edge joins two words that differ in one digit",
        "The eight parity words. Each edge changes one parity; a walk that adds a random word moves along such changes, and every corner is entered with total probability $1$.",
        (-0.6, 2.9, -0.6, 2.7), width=250)
for a, b in edges: f.seg(C3(a), C3(b), "given")
for w in W: f.point(C3(w), w, toward=(1.15, 1.07))
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- aligned (e-hmmt09) ----
f = Fig("aligned", "A seven by seven grid with one cell marked by a dot; the other six cells of its row and the other six of its column are shaded",
        "Once the first number has its cell (dot), $12$ of the other $48$ cells, shaded, share its row or its column.", (-0.2, 7.2, -0.2, 7.2), width=220)
c0 = (2, 4); al = [(x, y) for x in range(7) for y in range(7) if (x == c0[0]) != (y == c0[1])]
assert len(al) == 12
for x, y in al: f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
for k in range(8): f.seg((0, k), (7, k)); f.seg((k, 0), (k, 7))
f.dot((c0[0] + 0.5, c0[1] + 0.5), 5); keep(f)

# ---- couples (r-couples) ----
SEAT = "AABCDBEECD"
assert sorted(SEAT) == sorted("AABBCCDDEE")
adj = [k for k in range(10) if SEAT[k] == SEAT[(k + 1) % 10]]; assert len(adj) == 2
f = Fig("couples", "Ten seats around a round table with the letters A, A, B, C, D, B, E, E, C, D in order. The two A's sit side by side, and so do the two E's",
        "One seating, with the same letter for the two members of a couple. Here two couples, $A$ and $E$, sit side by side.", (-1.3, 1.3, -1.3, 1.3), width=230)
f.circle((0, 0), 0.8)
RR = [deg(108 - 36 * k) for k in range(10)]
for k in range(10):
    x, y = f.X(mul(RR[k], 1.06)); f.free(x, y + 5.4, SEAT[k], size=17, italic=True)
for k in adj:
    a = 108 - 36 * k; f.curve([mul(deg(a - 36 * t / 20), 0.8) for t in range(21)], "key")
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
def m3(i, prs):
    return [f"~{i}{a}-~{i}{b}" for a, b in prs]
def ncm(l):
    if not l: return [[]]
    return [[(l[0], l[k])] + x + y for k in range(1, len(l), 2) for x in ncm(l[1:k]) for y in ncm(l[k + 1:])]
N3 = ncm(list(range(6))); assert len(N3) == 5
P = {f"~{i}{k}": add((2.7 * (i % 3), -2.6 * (i // 3)), deg(120 - 60 * k)) for i in range(5) for k in range(6)}
keep(draw("p-nocross", "Five circles with six points each and the five ways to join the points in pairs without a crossing", "The five pairings without a crossing.", P, circ=[((2.7 * (i % 3), -2.6 * (i // 3)), 1, g) for i in range(5)], key=" ".join(w for i in range(5) for w in m3(i, N3[i])), names={k: "" for k in P}, width=430))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c3_10.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
