#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.7 (Symmetry, Burnside's Lemma and Counting up to Equivalence):
ring6    - the word 001001 on a ring of six (period 3, a class of 3 words) beside 000101 (primitive);
axes     - a hexagonal ring of six beads with the three axes through beads and the three between beads;
cube     - a cube with one face axis, one vertex axis and one edge axis;
quotient - the ring of six under the rotation by 3: classes {0,3}, {1,4}, {2,5} and the triangle they form;
venn     - three circles A, B, C and their eight regions.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.07-figures.js.

usage: python3 tools/curriculum/figures/c3_07.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def least_period(w):
    n = len(w)
    return next(d for d in range(1, n + 1) if n % d == 0 and w[d:] + w[:d] == w)
def bead(f, p, on, r=0.17):
    if on: f.dot(p, r * f.s)
    else: f.circle(p, r)

# ---- ring6 ----
W1, W2 = "001001", "000101"
assert least_period(W1) == 3 and least_period(W2) == 6
f = Fig("ring6", "Two rings of six beads. Left: the beads read 0, 0, 1, 0, 0, 1 around the ring, so the pattern repeats after three beads. Right: the beads read 0, 0, 0, 1, 0, 1, which repeats only after six",
        "Left: $001001$ has least period $3$, so only $3$ of its $6$ rotations are different. Right: $000101$ is primitive, and its class has $6$ words. Filled beads are $1$'s.",
        (-1.5, 5.0, -1.45, 1.45), width=360)
for cx, W in ((0.0, W1), (3.5, W2)):
    pts = [add((cx, 0), deg(90 - 60 * k)) for k in range(6)]
    for k in range(6): f.seg(pts[k], pts[(k + 1) % 6], "aux")
    for k in range(6): bead(f, pts[k], W[k] == "1")
keep(f)

# ---- axes ----
pts = [deg(90 - 60 * k) for k in range(6)]
f = Fig("axes", "A ring of six beads at the corners of a regular hexagon. Three solid lines pass through opposite beads; three dashed lines pass through the midpoints of opposite sides, between beads",
        "The six reflections of a ring of six: axes through two opposite beads (solid) fix those beads and swap the other four in pairs; axes between beads (dashed) swap all six in three pairs.",
        (-1.6, 1.6, -1.5, 1.5), width=230)
for k in range(6): f.seg(pts[k], pts[(k + 1) % 6], "aux")
for k in range(3): f.seg(mul(pts[k], 1.35), mul(pts[k + 3], 1.35), "key")
for k in range(3):
    m = mul(add(pts[k], pts[k + 1]), 0.5); u = unit(m)
    f.seg(mul(u, 1.35), mul(u, -1.35), "aux")
for k in range(6): f.circle(pts[k], 0.12)
keep(f)

# ---- cube ----
def P3(x, y, z): return (x + 0.45 * z, y + 0.32 * z)
V = {(x, y, z): P3(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)}
f = Fig("cube", "A cube drawn in perspective. A vertical line passes through the centers of the top and bottom faces; a long diagonal line joins two opposite corners; a third line joins the midpoints of two opposite edges",
        "Three kinds of axes: through the centers of opposite faces (quarter and half turns), through opposite corners (turns of $120^\\circ$), and through the midpoints of opposite edges (half turns).",
        (-0.4, 1.9, -0.5, 1.75), width=240)
edges = [(a, b) for a in V for b in V if sum(abs(i - j) for i, j in zip(a, b)) == 1 and a < b]
assert len(edges) == 12
for a, b in edges:
    f.seg(V[a], V[b], "given")
c_top, c_bot = P3(0.5, 1, 0.5), P3(0.5, 0, 0.5)
f.seg(add(c_bot, (0, -0.35)), add(c_top, (0, 0.35)), "key")
f.seg(V[(0, 0, 0)], V[(1, 1, 1)], "key2")
e1, e2 = P3(0.5, 0, 0), P3(0.5, 1, 1)
f.seg(e1, e2, "aux")
f.dot(e1, 2.6); f.dot(e2, 2.6)
keep(f)

# ---- quotient ----
ring = [deg(90 - 60 * k) for k in range(6)]
cls = {k: "abc"[k % 3] for k in range(6)}
assert all(cls[k] == cls[(k + 3) % 6] for k in range(6))
quot_edges = {frozenset((cls[k], cls[(k + 1) % 6])) for k in range(6)}
assert quot_edges == {frozenset("ab"), frozenset("bc"), frozenset("ca")}
f = Fig("quotient", "Left: a ring of six positions labeled a, b, c, a, b, c in order. Right: a triangle with corners a, b, c",
        "The rotation by $3$ pairs opposite positions into the cycles $a$, $b$, $c$. Neighbours on the ring lie in different cycles, and every two cycles contain neighbours, so the quotient graph is a triangle.",
        (-1.5, 5.2, -1.45, 1.45), width=360)
for k in range(6): f.seg(ring[k], ring[(k + 1) % 6], "aux")
for k in range(6): f.point(ring[k], cls[k], toward=(0, 0))
T = {"a": (3.7, 1.0), "b": (4.6, -0.6), "c": (2.8, -0.6)}
for e in sorted(quot_edges, key=sorted):
    u, v = sorted(e); f.seg(T[u], T[v], "key")
for nm, p in T.items(): f.point(p, nm, toward=(3.7, -0.07))
keep(f)

# ---- venn ----
C = {"A": (-0.55, 0.32), "B": (0.55, 0.32), "C": (0.0, -0.63)}
R = 1.0
def inside(p, c): return dist(p, C[c]) < R
labels = {"": (1.55, -1.45), "A": (-1.05, 0.65), "B": (1.05, 0.65), "C": (0, -1.25), "AB": (0, 0.85), "AC": (-0.75, -0.45), "BC": (0.75, -0.45), "ABC": (0, 0.02)}
for name, p in labels.items():
    assert {c for c in "ABC" if inside(p, c)} == set(name), name
f = Fig("venn", "Three overlapping circles A, B and C in a symmetric arrangement, dividing the plane into eight regions: inside one circle only, inside two, inside all three, and outside all",
        "The eight regions are named by the circles that contain them. The symmetries of the diagram permute $A$, $B$, $C$; the outside region and the center are fixed by all of them.",
        (-1.8, 1.8, -1.85, 1.6), width=250)
for c, p in C.items(): f.circle(p, R)
for c, p in C.items():
    d = unit(p) if norm(p) > 0 else (0, 1); f.tag(add(p, mul(d, R)), c, toward=(0, 0))
keep(f)

js = ("// Generated by tools/curriculum/figures/c3_07.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
