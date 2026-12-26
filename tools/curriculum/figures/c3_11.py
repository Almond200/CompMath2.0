#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.11 (Combinatorial Synthesis: Late AIME and Beyond):
rings - the three rotation classes of 6-site rings with exactly two black neighboring pairs;
fano  - the seven positions of 2026 AIME II 15 and its seven triples drawn as a Fano plane.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.11-figures.js.

usage: python3 tools/curriculum/figures/c3_11.py [--check]
"""
import json, math, sys
from itertools import permutations
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.11"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.11-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def bead(f, p, on, r=0.16):
    if on: f.dot(p, r * f.s)
    else: f.circle(p, r)

# ---- rings ----
WORDS = ["000111", "010111", "011011"]
pairs = lambda w: sum(1 for i in range(6) if w[i] == w[(i + 1) % 6] == "1")
assert all(pairs(w) == 2 for w in WORDS)
f = Fig("rings", "Three rings of six beads. Left: three white then three black. Middle: white, black, white, black, black, black. Right: white, black, black, white, black, black. Filled beads are black",
        "The three classes with exactly two black neighboring pairs. The left and middle classes have $6$ colorings each; the right one repeats after $3$ beads and has $3$.",
        (-1.5, 8.5, -1.45, 1.45), width=420)
for cx, w in zip((0, 3.5, 7), WORDS):
    pts = [add((cx, 0), deg(90 - 60 * k)) for k in range(6)]
    for k in range(6): f.seg(pts[k], pts[(k + 1) % 6], "aux")
    for k in range(6): bead(f, pts[k], w[k] == "1")
keep(f)

# ---- fano ----
LINES = [(1, 2, 4), (2, 3, 5), (3, 4, 6), (4, 5, 7), (5, 6, 1), (6, 7, 2), (7, 1, 3)]
A, B, C = deg(90), deg(210), deg(330)
D, E, F_ = mul(add(A, B), 0.5), mul(add(B, C), 0.5), mul(add(C, A), 0.5)
G = (0.0, 0.0)
SPOT = {"A": A, "B": B, "C": C, "D": D, "E": E, "F": F_, "G": G}
GEOM = [set("ADB"), set("BEC"), set("CFA"), set("AGE"), set("BGF"), set("CGD"), set("DEF")]
match = None
for perm in permutations("ABCDEFG"):
    lab = dict(zip(range(1, 8), perm))
    if all({lab[i] for i in L} in GEOM for L in LINES): match = lab; break
assert match is not None
f = Fig("fano", "A triangle with the midpoints of its sides, its center, the three lines from each corner through the center to the opposite midpoint, and a circle through the three midpoints. The seven points are labeled 1 to 7",
        "The positions $1$ to $7$ and the seven triples of the problem: each triple is a side of the triangle, a line through the center, or the circle. Every two positions lie on exactly one of them, and every two of them meet in exactly one position.",
        (-1.3, 1.3, -0.85, 1.35), width=300)
for a, b in (("A", "B"), ("B", "C"), ("C", "A"), ("A", "E"), ("B", "F"), ("C", "D")): f.seg(SPOT[a], SPOT[b], "given")
f.circle(G, dist(G, D), "key")
for k, sp in match.items(): f.point(SPOT[sp], str(k), at=math.degrees(math.atan2(SPOT[sp][1], SPOT[sp][0])) if sp != "G" else 60)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- aime01 (h-aime01) ----
def P3(x, y, z): return (2 * x + 0.85 * z, 2 * y + 0.62 * z)
CU = [(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
par = lambda v: sum(v) % 2; opp = lambda v: tuple(1 - c for c in v)
ev, od = [v for v in CU if not par(v)], [v for v in CU if par(v)]
cyc = [ev[0], ev[1], ev[2], ev[3]]
rest = [v for v in od if v not in (opp(ev[3]), opp(ev[0]))]
cyc += [opp(ev[3])] + rest + [opp(ev[0])]
joined = lambda a, b: sum(i != j for i, j in zip(a, b)) == 1
assert len(set(cyc)) == 8 and not any(joined(cyc[k], cyc[(k + 1) % 8]) for k in range(8))
f = Fig("aime01", "A cube whose corners carry the numbers 1 to 8. The corners with 1, 2, 3, 4 are filled and no two of them are joined by an edge; the same is true of the open corners with 5, 6, 7, 8",
        "The faces of the octahedron as the corners of a cube, with one allowed labeling: $1,2,3,4$ fill one color class (filled corners), and $4,5$ and $8,1$ are at opposite corners.",
        (-0.5, 3.4, -0.5, 3.1), width=270)
for i, a in enumerate(CU):
    for b in CU[i + 1:]:
        if joined(a, b): f.seg(P3(*a), P3(*b), "aux" if (0, 0, 1) in (a, b) else "given")
for k, v in enumerate(cyc):
    p = P3(*v); bead(f, p, not par(v), 0.075); f.tag(p, str(k + 1), toward=P3(0.5, 0.5, 0.5))
keep(f)

# ---- more practice for thin sections (2026-12-26) ----
from quick import *  # noqa: F401,F403,E402
rb = [(1, y) for y in (0, 3)] + [(4, y) for y in (2, 5)]
assert all(sum((x + i, y + j) in rb for i in range(3) for j in range(3)) == 1 for x in range(4) for y in range(4))
keep(board("p-hmmt24", "A 6 by 6 grid with four shaded cells, two in the second column and two in the fifth, each pair three rows apart", "The rubies lie in columns with one remainder, and each column has its own shift.", dict(w=6, h=6, fill=rb), k=30))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/c3_11.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
