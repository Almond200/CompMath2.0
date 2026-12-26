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
        (-1.6, 1.6, -1.5, 1.5), width=233)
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
        "The rotation by $3$ pairs opposite positions into the cycles $a$, $b$, $c$. Neighbors on the ring lie in different cycles, and every two cycles contain neighbors, so the quotient graph is a triangle.",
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

# == Figures added in the volume review (2026-12-22) ==
# ---- aime24 (e-aime24), umd14 (p-umd14) ----
def octagon(f, cx, B, r=0.13):
    pts = [add((cx, 0), deg(112.5 - 45 * k)) for k in range(8)]
    for k in range(8): f.seg(pts[k], pts[(k + 1) % 8], "aux")
    for k in range(8): bead(f, pts[k], k in B, r)
B8 = {0, 1, 4, 5}; rot = lambda B, r: {(b + r) % 8 for b in B}
assert not B8 & rot(B8, 2) and B8 | rot(B8, 2) == set(range(8)) and rot(B8, 4) == B8
f = Fig("aime24", "Two regular octagons. In the left one, two neighboring vertices at the top and the two opposite ones are filled. The right one is the same coloring turned a quarter turn: the other four vertices are filled",
        "Left: a coloring with four blue vertices (filled). Right: after a quarter turn the blue vertices stand where the red ones were.",
        (-1.3, 4.3, -1.25, 1.25), width=360)
octagon(f, 0, B8); octagon(f, 3, rot(B8, 2)); keep(f)
E8 = {0, 2, 4, 6}; assert rot(E8, 2) == E8 and rot(B8, 2) != B8
f = Fig("umd14", "Two regular octagons. Left: every other vertex is filled. Right: two neighboring vertices and the two opposite ones are filled",
        "Red vertices are filled. Left: fixed by the rotations by $2$, $4$ and $6$ places. Right: fixed only by the rotation by $4$.",
        (-1.3, 4.3, -1.25, 1.25), width=360)
octagon(f, 0, E8); octagon(f, 3, B8); keep(f)

# ---- umd24 (p-umd24), chmmc10 (p-chmmc10) ----
def text_at(f, p, text, size=16, italic=True):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def classes(n, g):
    """Label the cells (row, column) of an n by n board by the cycles of g, in reading order."""
    lab, k = {}, 0
    for r in range(n):
        for c in range(n):
            if (r, c) in lab: continue
            p = (r, c)
            while p not in lab: lab[p] = "abcdefghij"[k]; p = g(p)
            k += 1
    return lab, k
def board(f, ox, n, lab):
    for k in range(n + 1): f.seg((ox, k), (ox + n, k)); f.seg((ox + k, 0), (ox + k, n))
    for (r, c), t in lab.items(): text_at(f, (ox + c + 0.5, n - r - 0.5), t, 17)
quarter = lambda n: (lambda p: (p[1], n - 1 - p[0]))
L4, k4 = classes(4, quarter(4)); assert k4 == 4
f = Fig("umd24", "A four by four board. Each square carries one of the letters a, b, c, d, and squares that a quarter turn moves onto each other carry the same letter",
        "Squares with the same letter are carried onto each other by quarter turns, so a certified quilt gives each letter one color.",
        (-0.2, 4.2, -0.2, 4.2), width=210)
board(f, 0, 4, L4); keep(f)
Q3, a3 = classes(3, quarter(3)); H3, b3 = classes(3, lambda p: (2 - p[0], 2 - p[1])); M3, c3 = classes(3, lambda p: (p[0], 2 - p[1]))
assert (a3, b3, c3) == (3, 5, 6)
f = Fig("chmmc10", "Three copies of a three by three board with letters marking the cycles of a quarter turn, of a half turn, and of the reflection in the vertical middle line",
        "The cycles of a quarter turn ($3$), a half turn ($5$) and a reflection ($6$). Cells with the same letter need the same color.",
        (-0.2, 11.2, -0.2, 3.2), width=400)
for ox, L in ((0, Q3), (4, H3), (8, M3)): board(f, ox, 3, L)
f.seg((9.5, -0.15), (9.5, 0.2), "key"); f.seg((9.5, 2.8), (9.5, 3.15), "key")
keep(f)

# ---- pitches (e-smt21) ----
PIT = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"]
CH = [0, 4, 7]; CH2 = [(c + 2) % 12 for c in CH]
assert [PIT[c] for c in CH] == ["C", "E", "G"] and [PIT[c] for c in CH2] == ["D", "F♯", "A"]
f = Fig("pitches", "Twelve points on a circle labeled with the twelve pitches in order. One triangle joins C, E and G; a second, the first turned by two places, joins D, F sharp and A",
        "The chord $\\{C,E,G\\}$ and its transposition by two pitches, $\\{D,F\\sharp,A\\}$: a rotation of the ring by two places.",
        (-1.45, 1.45, -1.4, 1.4), width=260)
RP = [deg(90 - 30 * k) for k in range(12)]
f.circle((0, 0), 1, "aux")
for S, role in ((CH, "key"), (CH2, "key2")):
    for i in range(3): f.seg(RP[S[i]], RP[S[(i + 1) % 3]], role)
for k in range(12): f.dot(RP[k], 3); text_at(f, mul(RP[k], 1.24), PIT[k], 15, italic=False)
keep(f)

# ---- octa (e-octa) ----
def P4(x, y, z): return (x + 0.42 * z + 0.12 * y, y + 0.30 * z)
CV = {(x, y, z): P4(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)}
OV = {(s if i == 0 else 0, s if i == 1 else 0, s if i == 2 else 0): None for i in range(3) for s in (-1, 1)}
OV = {v: P4(*v) for v in OV}
f = Fig("octa", "A cube drawn with dashed edges and, inside it, the octahedron whose six vertices are the centers of the cube's faces",
        "The octahedron whose vertices are the centers of a cube's faces: each of its $8$ faces looks toward one corner of the cube, and faces that share an edge look toward corners joined by an edge.",
        (-1.7, 1.7, -1.6, 1.6), width=270)
ce = [(a, b) for a in CV for b in CV if a < b and sum(i != j for i, j in zip(a, b)) == 1]; assert len(ce) == 12
oe = [(a, b) for a in OV for b in OV if a < b and all(i != -j or i == 0 for i, j in zip(a, b))]; assert len(oe) == 12
for a, b in ce: f.seg(CV[a], CV[b], "aux")
for a, b in oe: f.seg(OV[a], OV[b], "key")
for p in OV.values(): f.dot(p, 3)
keep(f)

# ---- amc21 (p-amc21) ----
WH = {(0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1)}     # an even number of ones: any two white cubes share an edge of the block, not a face
f = Fig("amc21", "A cube made of eight unit cubes, seen from the front, above and the right. On each visible face two unit squares that touch only at a corner are shaded",
        "One construction, with the blue cubes shaded: no two cubes of the same color share a face.",
        (-0.2, 3.2, -0.2, 2.9), width=230)
def P5(x, y, z): return (x + 0.45 * z, y + 0.32 * z)
for i in (0, 1):
    for j in (0, 1):
        if (i, j, 0) not in WH: f.poly([P5(i, j, 0), P5(i + 1, j, 0), P5(i + 1, j + 1, 0), P5(i, j + 1, 0)], "ff")
        if (i, 1, j) not in WH: f.poly([P5(i, 2, j), P5(i + 1, 2, j), P5(i + 1, 2, j + 1), P5(i, 2, j + 1)], "ff")
        if (1, i, j) not in WH: f.poly([P5(2, i, j), P5(2, i + 1, j), P5(2, i + 1, j + 1), P5(2, i, j + 1)], "ff")
for t in range(3):
    f.seg(P5(t, 0, 0), P5(t, 2, 0)); f.seg(P5(0, t, 0), P5(2, t, 0)); f.seg(P5(t, 2, 0), P5(t, 2, 2)); f.seg(P5(2, t, 0), P5(2, t, 2))
    if t: f.seg(P5(0, 2, t), P5(2, 2, t)); f.seg(P5(2, 0, t), P5(2, 2, t))
keep(f)

# ---- pyramids (p-pumac12) ----
PB = [(1.25 * deg(108 + 72 * k)[0], 0.42 * deg(108 + 72 * k)[1]) for k in range(5)]
f = Fig("pyramids", "Two pentagonal pyramids glued at their bases: five points around the middle, one apex above and one below. The axis through the two apexes and one axis in the plane of the pentagon are drawn",
        "The two pyramids and two of the axes: turns about the line through the apexes, and a half turn about a line in the plane of the pentagon, which swaps the pyramids.",
        (-1.9, 1.9, -1.75, 1.75), width=250)
top, bot = (0, 1.15), (0, -1.15)
back = {0}; assert PB[0][1] == max(p[1] for p in PB)      # the only vertex behind the front faces
for k in range(5):
    hid = k in back or (k + 1) % 5 in back
    f.seg(PB[k], PB[(k + 1) % 5], "aux" if hid else "given")
    if k in back: f.seg(PB[k], top, "aux"); f.seg(PB[k], bot, "aux")
    else: f.seg(PB[k], top); f.seg(PB[k], bot)
f.seg((0, -1.6), (0, 1.6), "key")
m = mul(add(PB[2], PB[3]), 0.5); v = PB[0]; u = unit(sub(v, m))
f.seg(add(m, mul(u, -0.7)), add(v, mul(u, 0.7)), "key2")
f.dot(top, 3); f.dot(bot, 3); keep(f)

# ---- quot4 (h-cube4) ----
QV = {"X": (-1, 0), "Y": (1, 0), "T": (0, 1), "U": (0, -1)}
f = Fig("quot4", "Four points X, Y, T, U. X and Y are joined, and each of them is joined to T and to U. T and U are not joined",
        "The quotient of the face half turn: $X$ and $Y$ are the two pairs of side faces, and top $T$ and bottom $U$ are not neighbors.",
        (-1.6, 1.6, -1.5, 1.5), width=200)
for e in ("XY", "XT", "XU", "YT", "YU"): f.seg(QV[e[0]], QV[e[1]])
for k, p in QV.items(): f.point(p, k, toward=(0, 0))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
def ring(*ws, k=3.0, r=1.0):
    """Rings of beads for binary words, side by side, starting at the top and going clockwise: 1 is a filled bead."""
    Z, fl, c = {}, [], []
    for j, w in enumerate(ws):
        for i, b in enumerate(w):
            p = add((k * j, 0.0), mul(deg(90 - 360 * i / len(w)), r)); c.append((p, .17, "key" if b == "1" else "given"))
            if b == "1":
                nm = ["h%d_%d_%d" % (j, i, t) for t in range(24)]; Z.update({q: add(p, mul(deg(15 * t), .17)) for t, q in enumerate(nm)}); fl.append("-".join(nm))
    Z["o"] = (0.0, 0.0)
    return dict(P=Z, fill=" ".join(fl), circ=c, hide=" ".join(Z))
def cls(w, m=False): R = [w[i:] + w[:i] for i in range(len(w))]; return min(R + ([x[::-1] for x in R] if m else []))
ws = ("11000000", "10100000", "10010000", "10001000"); assert len({cls(w) for w in ws}) == 4
q = ring(*ws); keep(draw("r-eight", "The four necklaces with 2 black and 6 white beads", "The black beads (filled) are $1$, $2$, $3$ and $4$ steps apart.", q.pop("P"), width=460, **q))
ws = ("111000", "110100", "101010"); assert len({cls(w, True) for w in ws}) == 3
q = ring(*ws); keep(draw("r-three", "The three bracelets with 3 black and 3 white beads", "The three bracelets, with the black beads filled.", q.pop("P"), width=400, **q))
ws = ("101001000", "100010010"); assert cls(ws[0]) != cls(ws[1]) and cls(ws[0], True) == cls(ws[1], True) and all((w[i], w[i - 1]) != ("1", "1") for w in ws for i in range(9))
q = ring(*ws, k=3.0); keep(draw("c-chiral9", "The two mirror-image rings of 9 positions with three 1s", "The chiral pair, with the $1$'s filled. No rotation takes one ring to the other.", q.pop("P"), width=360, **q))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
def g9(rows, cap): return dict(w=3, h=3, text={(x, 2 - y): "_" + rows[y][x] for x in range(3) for y in range(3)}, cap=cap)
keep(board("p-indep9", "Four 3 by 3 grids in which cells of the same cycle carry the same letter: for a quarter turn, the half turn, the reflection in the middle column and the reflection in a diagonal", "Cells with the same letter form one cycle and are marked together.", g9(["ksk", "scs", "ksk"], "quarter turn"), g9(["kpm", "qcq", "mpk"], "half turn"), g9(["dad", "ebe", "fcf"], "middle column"), g9(["tpk", "pcq", "kqr"], "diagonal"), k=40, cols=2))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/c3_07.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
