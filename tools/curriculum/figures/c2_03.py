#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.3 (Bijections, Double Counting and Binomial Structure).
- hexagon: eight points on a circle; six of them chosen, and the three chords joining opposite chosen points cross
  in an interior triangle (the inverse map of 2010 AMC 10A 22). The script asserts that the three crossings are
  distinct points inside the circle.
- cycles: the permutation 2,3,1,5,4,7,8,9,6 drawn as arrows i -> sigma(i); the script asserts each arrow is i -> sigma(i).
Output: js/data/curriculum/combinatorics-2/c2.03-figures.js.

usage: python3 tools/curriculum/figures/c2_03.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.3"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.03-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

def meet(a, b, c, d):
    """Intersection of lines ab and cd."""
    x1, y1 = a; x2, y2 = b; x3, y3 = c; x4, y4 = d
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
    return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))

# --- hexagon -----------------------------------------------------------------------------------------------
angles = [100, 140, 185, 230, 280, 320, 15, 55]          # eight irregularly spaced points on the unit circle
P = [deg(a) for a in angles]
chosen = [1, 2, 4, 5, 6, 7]                               # six of the eight; points 0 and 3 are left out
f = Fig("hexagon", "Eight points on a circle, six of them labeled 1 to 6 in order around the circle. The three chords joining 1 to 4, 2 to 5 and 3 to 6 are drawn thick and cross in three points, which are the corners of a small shaded triangle inside the circle. The two unlabeled points are left out",
        "The inverse map. Six chosen points, numbered in order around the circle, give the three chords $14$, $25$, $36$, which cross pairwise inside the circle: the shaded triangle.",
        (-1.35, 1.35, -1.3, 1.35), width=300)
f.circle((0, 0), 1)
Q = [P[i] for i in chosen]
diag = [(Q[0], Q[3]), (Q[1], Q[4]), (Q[2], Q[5])]
T = [meet(*diag[0], *diag[1]), meet(*diag[1], *diag[2]), meet(*diag[2], *diag[0])]
assert all(norm(t) < 0.95 for t in T) and min(dist(T[i], T[j]) for i in range(3) for j in range(i + 1, 3)) > 0.3
f.poly(T)
for a, b in diag: f.seg(a, b, "key")
for i in range(8):
    if i in chosen: f.point(P[i], str(chosen.index(i) + 1), toward=(0, 0))
    else: f.dot(P[i], r=2.6)
keep(f)

# --- cycles ------------------------------------------------------------------------------------------------
sigma = {1: 2, 2: 3, 3: 1, 4: 5, 5: 4, 6: 7, 7: 8, 8: 9, 9: 6}
pos = {}
for k, a in zip((1, 2, 3), (90, 330, 210)): pos[k] = add((-2.6, 0.0), mul(deg(a), 0.75))
pos[4], pos[5] = (-0.75, 0.0), (0.75, 0.0)
for k, a in zip((6, 7, 8, 9), (135, 45, -45, -135)): pos[k] = add((2.55, 0.0), mul(deg(a), 0.85))
R = 0.24
f = Fig("cycles", "Nine small circles numbered 1 to 9 with arrows from each number to its image. Arrows go 1 to 2, 2 to 3 and 3 to 1 in a triangle; 4 to 5 and 5 to 4 as a pair; and 6 to 7, 7 to 8, 8 to 9 and 9 to 6 around a square",
        "The permutation $2,3,1,5,4,7,8,9,6$: an arrow goes from $i$ to $\\sigma(i)$. The arrows close up into cycles of lengths $3$, $2$ and $4$.",
        (-3.6, 3.55, -1.15, 1.15), width=520)
for k, p in pos.items():
    f.circle(p, R)
    x, y = f.X(p); f.free(x, y + 6, str(k), size=POINT_SIZE)
for i, j in sigma.items():
    a, b = pos[i], pos[j]
    u = unit(sub(b, a)); off = mul(perp(u), 0.12) if {i, j} == {4, 5} else (0, 0)
    s, e = add(add(a, mul(u, R + 0.05)), off), add(sub(b, mul(u, R + 0.05)), off)
    f.arrow(s, e, "key", head=9)
    assert sigma[i] == j
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
import itertools
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
def sq(f, x, y, fill="ff"): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], fill)
def grid(f, ox, oy, n, m=None, role="given"):
    m = m or n
    for k in range(n + 1): f.seg((ox + k, oy), (ox + k, oy + m), role)
    for k in range(m + 1): f.seg((ox, oy + k), (ox + n, oy + k), role)
def num(f, p, text, dx=0, dy=5, size=15):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size)
def d4(n):
    """The 8 motions of an n x n board, on cells (i, j) with 0 <= i, j < n."""
    r = lambda c: (c[1], n - 1 - c[0]); s = lambda c: (c[1], c[0])
    out = []
    for k in range(4):
        def g(c, k=k):
            for _ in range(k): c = r(c)
            return c
        out += [g, (lambda c, g=g: g(s(c)))]
    return out
def orbits(objs, moves, act):
    seen, res = set(), []
    for o in objs:
        if o in seen: continue
        orb = {act(m, o) for m in moves}; seen |= orb; res.append(orb)
    return res

# board7 (1996 AIME 7): a quarter-turn cycle and a pair symmetric about the center.
n = 7; rot = lambda c: (c[1], n - 1 - c[0])
cells = [(i, j) for i in range(n) for j in range(n)]
pairs = [frozenset(p_) for p_ in itertools.combinations(cells, 2)]
def turn(k, s_):
    for _ in range(k): s_ = frozenset(rot(c) for c in s_)
    return s_
assert len(orbits(pairs, range(4), turn)) == 300
cyc = [(1, 0)]
for _ in range(3): cyc.append(rot(cyc[-1]))
pair = [(2, 4), (4, 2)]
assert turn(2, frozenset(pair)) == frozenset(pair) and turn(1, frozenset(pair)) != frozenset(pair)
f = Fig("board7", "A 7 by 7 board with its center marked. Four squares shaded green, one near each side, are carried around in a cycle by a quarter turn about the center. Two squares shaded orange are placed symmetrically about the center, so a half turn swaps them",
        "Green: a cycle of four squares that a quarter turn carries around. Orange: two squares symmetric about the center, which a half turn swaps, so it fixes that scheme.",
        (-0.3, 7.3, -0.3, 7.3), width=260)
for c in cyc: sq(f, *c)
for c in pair: sq(f, *c, "ff2")
grid(f, 0, 0, 7)
f.dot((3.5, 3.5), r=4)
keep(f)

# grid-pairs (1990 AJHSME 25): one shading from each of the eight classes.
reps = [((1, 1), (0, 0)), ((1, 1), (1, 0)), ((0, 0), (2, 0)), ((0, 0), (2, 2)), ((1, 0), (1, 2)), ((1, 0), (0, 1)), ((0, 0), (1, 0)), ((0, 0), (2, 1))]
cl = orbits([frozenset(p_) for p_ in itertools.combinations([(i, j) for i in range(3) for j in range(3)], 2)], d4(3), lambda m, s_: frozenset(map(m, s_)))
assert len(cl) == 8 and sorted(len(o) for o in cl) == [2, 2, 4, 4, 4, 4, 8, 8]
assert len({next(k for k, o in enumerate(cl) if frozenset(r_) in o) for r_ in reps}) == 8
f = Fig("grid-pairs", "Eight 3 by 3 grids, each with two squares shaded: center and corner; center and edge; two corners on a common side; two opposite corners; two opposite edge squares; two edge squares at a right angle; a corner and the edge square next to it; a corner and an edge square not next to it",
        "One shading from each class: center with corner or edge; two corners; two edge squares; a corner with an edge square next to it or not.",
        (-0.3, 15.3, -4.6, 3.3), width=460)
for k, r_ in enumerate(reps):
    ox, oy = (k % 4) * 4, -(k // 4) * 4.2
    for c in r_: sq(f, ox + c[0], oy + c[1])
    grid(f, ox, oy, 3)
keep(f)

# hex-colorings (2013 PUMaC A Combinatorics 2): the four patterns with three black edges.
def rotations(w): return {w[k:] + w[:k] for k in range(6)}
words = ["".join(w) for w in itertools.product("BO", repeat=6)]
assert len({min(rotations(w)) for w in words}) == 14
pats = ["BBBOOO", "BBOBOO", "BBOOBO", "BOBOBO"]
assert [len(rotations(w)) for w in pats] == [6, 6, 6, 2]
assert {min(rotations(w)) for w in words if w.count("B") == 3} == {min(rotations(w)) for w in pats}
f = Fig("hex-colorings", "Four hexagons, each with three edges drawn black and heavy and three drawn orange. The black edges are three in a row; two in a row and one apart; two in a row and one opposite; alternate edges. Under them: 6, 6, 6 and 2, the number of different rotations of each",
        "The four patterns with three black edges, read around the hexagon: BBBOOO, BBOBOO, BBOOBO and BOBOBO. Under each, the number of its different rotations.",
        (-1.3, 11.0, -2.0, 1.3), width=440)
f.STYLE = dict(Fig.STYLE, heavy='stroke="currentColor" stroke-width="4.5" stroke-linecap="round"', heavy2='stroke="currentColor" stroke-width="4.5" stroke-linecap="round" class="fb"')
for k, w in enumerate(pats):
    c = (k * 3.2, 0); V = [add(c, deg(90 - 60 * i)) for i in range(6)]
    for i in range(6): f.seg(V[i], V[(i + 1) % 6], "heavy" if w[i] == "B" else "heavy2")
    num(f, add(c, (0, -1.0)), str(len(rotations(w))), 0, 30, size=17)
keep(f)

# circle-polygon (1989 AIME 2): ten points on a circle; any five of them, in order, make a convex pentagon.
P10 = [deg(90 - 36 * i) for i in range(10)]
ch = [0, 2, 3, 6, 8]
Q = [P10[i] for i in ch]
for i in range(5):     # convex: each turn has the same sign
    a, b, c = Q[i], Q[(i + 1) % 5], Q[(i + 2) % 5]
    assert (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < 0
f = Fig("circle-polygon", "Ten points evenly spaced on a circle. Five of them are joined in order around the circle by heavy segments, forming a shaded convex pentagon",
        "Any five of the ten points, joined in order around the circle, form a convex pentagon with exactly those vertices.",
        (-1.3, 1.3, -1.3, 1.3), width=230)
f.circle((0, 0), 1); f.poly(Q)
for i in range(5): f.seg(Q[i], Q[(i + 1) % 5], "key")
for p_ in P10: f.dot(p_, r=4)
keep(f)

# scan-classes (2018 AMC 10A 20): the ten squares with 0 <= y <= x <= 3, one from each class.
n = 7
cl = orbits([(i, j) for i in range(n) for j in range(n)], d4(n), lambda m, c: m(c))
rep = [(x + 3, y + 3) for x in range(4) for y in range(x + 1)]
assert len(cl) == 10 == len(rep) and len({next(k for k, o in enumerate(cl) if r_ in o) for r_ in rep}) == 10
f = Fig("scan-classes", "A 7 by 7 grid with its four lines of symmetry dashed: the two diagonals and the two midlines. Ten squares are shaded, those on or below the diagonal in the right half of the middle row and below: one from each class of squares that the symmetries carry into one another",
        "The four lines of symmetry (dashed) cut the grid into eight wedges. The ten shaded squares, one from each class, decide a symmetric code.",
        (-0.3, 7.3, -0.3, 7.3), width=260)
for (i, j) in rep: sq(f, i, 6 - j)
grid(f, 0, 0, 7)
for a, b in (((0, 0), (7, 7)), ((0, 7), (7, 0)), ((3.5, 0), (3.5, 7)), ((0, 3.5), (7, 3.5))): f.seg(a, b, "aux")
keep(f)

# staircase (2007 HMMT February Combinatorics 5): k chosen rows and columns, matched lowest to rightmost.
chosen = [(6, 0), (3, 2), (1, 5)]    # (column, row) from the bottom left, 0-based
for (c1, r1), (c2, r2) in itertools.permutations(chosen, 2):
    assert c1 != c2 and r1 != r2 and not (c1 < c2 and r1 < r2)
assert sum(math.comb(8, k) ** 2 for k in range(1, 9)) == math.comb(16, 8) - 1 == 12869
f = Fig("staircase", "An 8 by 8 chessboard with three chosen squares marked by dots: in the bottom row and seventh column, the third row and fourth column, and the sixth row and second column. Their rows and columns are lightly shaded. Going up, the chosen squares move left",
        "Three chosen squares. Their rows and columns (shaded) decide them: the lowest row takes the rightmost column, and so on.",
        (-0.3, 8.3, -0.3, 8.3), width=260)
for c, r_ in chosen:
    for k in range(8):
        sq(f, c, k, "ff2")
        if k != c: sq(f, k, r_, "ff2")
grid(f, 0, 0, 8)
for c, r_ in chosen: f.dot((c + 0.5, r_ + 0.5), r=8)
keep(f)

# cube-vertex (2023 AMC 10A 6): one vertex, its three faces and the two edges it ends on in each.
Pc = lambda v: (v[0] * 2.6 + v[2] * 1.3, v[1] * 2.6 + v[2] * 1.05)
Vc = list(itertools.product((0, 1), repeat=3))
def nb(u, w): return sum(a != b for a, b in zip(u, w)) == 1
v0 = (1, 1, 0)
faces = [[v for v in Vc if v[k] == v0[k]] for k in range(3)]
assert all(sum(nb(v0, w) for w in F_) == 2 for F_ in faces) and len(faces) == 3
f = Fig("cube-vertex", "A cube with one corner, the front top right, marked. The three faces that meet there, front, top and right, are shaded; the three edges from that corner are drawn heavy. Each of the three faces contains two of those edges",
        "A corner lies on $3$ faces, and on each of them it ends $2$ of the face's $4$ edges: the three heavy edges, each shared by two shaded faces.",
        (-0.6, 4.6, -0.6, 4.3), width=230)
order = lambda F_: sorted(F_, key=lambda v: sort_angle(Pc(v)[1] - sum(Pc(w)[1] for w in F_) / 4, Pc(v)[0] - sum(Pc(w)[0] for w in F_) / 4))
f.poly([Pc(v) for v in order(faces[2])]); f.poly([Pc(v) for v in order(faces[1])], "ff2"); f.poly([Pc(v) for v in order(faces[0])], "ff2")
hidden = (0, 0, 1)
for u in Vc:
    for w in Vc:
        if u < w and nb(u, w):
            f.seg(Pc(u), Pc(w), "key" if v0 in (u, w) else ("aux" if hidden in (u, w) else "given"))
f.dot(Pc(v0), r=5)
keep(f)
# cube-corner (2007 AMC 10A 11): one vertex and its three faces.
f = Fig("cube-corner", "A cube with one corner, the front top right, marked. The three faces that meet there, front, top and right, are shaded",
        "The marked vertex lies on $3$ of the $6$ faces (shaded), and so does every other vertex.",
        (-0.6, 4.6, -0.6, 4.3), width=230)
f.poly([Pc(v) for v in order(faces[2])]); f.poly([Pc(v) for v in order(faces[1])], "ff2"); f.poly([Pc(v) for v in order(faces[0])], "ff2")
for u in Vc:
    for w in Vc:
        if u < w and nb(u, w): f.seg(Pc(u), Pc(w), "aux" if hidden in (u, w) else "given")
f.dot(Pc(v0), r=5)
keep(f)

# cube-labels (2016 AMC 10A 18): the names of the solution around the corner labeled 8.
name = {(1, 1, 0): "8", (0, 1, 0): "x", (1, 0, 0): "y", (1, 1, 1): "z", (1, 0, 1): "p", (0, 1, 1): "q", (0, 0, 0): "r", (0, 0, 1): "w"}
F = lambda s_: {k for k, v in name.items() if v in s_}
for s_ in ("8xyr", "8yzp", "8zxq"): assert any(F(s_) == set(F_) for F_ in [[v for v in Vc if v[k] == e] for k in range(3) for e in (0, 1)])
assert all(nb((1, 1, 0), v) for v in F("xyz")) and all(sum(a != b for a, b in zip((1, 1, 0), v)) == 2 for v in F("pqr")) and F("w") == {(0, 0, 1)}
f = Fig("cube-labels", "A cube with its corners named. The front top right corner carries 8; its neighbors are x at the front top left, y at the front bottom right and z at the back top right. The corners two edges away are p at the back bottom right, q at the back top left and r at the front bottom left; w, at the back bottom left, is opposite 8. Edges hidden behind the cube are dashed",
        "The names in the solution. The faces at $8$ are $8xyr$ (front), $8yzp$ (right) and $8zxq$ (top); $w$ is the corner opposite $8$.",
        (-0.9, 4.8, -0.9, 4.5), width=250)
for u in Vc:
    for w in Vc:
        if u < w and nb(u, w): f.seg(Pc(u), Pc(w), "aux" if hidden in (u, w) else "given")
at = {"8": 300, "x": 150, "y": -30, "z": 30, "p": -20, "q": 120, "r": 210, "w": 150}
for v, s_ in name.items():
    if s_ == "8": f.dot(Pc(v)); x_, y_ = f.X(Pc(v)); f.free(x_ + 13, y_ + 20, "8", size=22)
    else: f.point(Pc(v), s_, at=at[s_])
keep(f)

# tetra-turn (2000 HMMT February; 2007 AMC 12B 16): a face to the bottom, then three turns about the axis.
rots = [p_ for p_ in itertools.permutations(range(4)) if sum(p_[i] > p_[j] for i in range(4) for j in range(i + 1, 4)) % 2 == 0]
assert len(rots) == 12 == 4 * 3
B1, B2, B3, Ap = (-1.25, -0.55), (1.3, -0.75), (0.45, 0.3), (0.15, 2.0)
G = ((B1[0] + B2[0] + B3[0]) / 3, (B1[1] + B2[1] + B3[1]) / 3)
f = Fig("tetra-turn", "A tetrahedron standing on a shaded bottom face. A dashed vertical axis runs from the top vertex down through the center of the bottom face, and a curved arrow around the axis shows a turn by a third of a full turn. Edges behind the solid are dashed",
        "Any face can be turned to the bottom (shaded), and then the solid can be turned about the vertical axis in $3$ ways: $4\\cdot3=12$ rotations.",
        (-1.8, 1.9, -1.2, 2.5), width=240)
f.poly([B1, B2, B3])
for a, b in ((B1, B2), (B1, Ap), (B2, Ap)): f.seg(a, b)
for a, b in ((B1, B3), (B2, B3), (B3, Ap)): f.seg(a, b, "aux")
f.seg(Ap, (G[0], G[1] - 0.25), "aux")
arcp = [(G[0] + 0.55 * math.cos(math.radians(a)), 2.35 + 0.16 * math.sin(math.radians(a))) for a in range(200, 520, 8)]
arcp = [(x_, y_ + 0) for x_, y_ in arcp]
f.seg((Ap[0], Ap[1]), (Ap[0], 2.5), "aux")
f.curve(arcp, "key"); f.arrow(arcp[-3], arcp[-1], "key", head=9)
for p_ in (B1, B2, B3, Ap): f.dot(p_, r=3)
keep(f)
# tetra-colors (2007 AMC 12B 16): the same solid; any face to the bottom, and then any other face to the front.
f = Fig("tetra-colors", "A tetrahedron standing on a shaded bottom face. A dashed vertical axis runs from the top vertex down through the center of the bottom face, and a curved arrow around the axis shows a turn by a third of a full turn. Edges behind the solid are dashed",
        "Any face can be turned to the bottom (shaded). Then a turn about the vertical axis brings any of the other three to the front.",
        (-1.8, 1.9, -1.2, 2.5), width=240)
f.poly([B1, B2, B3])
for a, b in ((B1, B2), (B1, Ap), (B2, Ap)): f.seg(a, b)
for a, b in ((B1, B3), (B2, B3), (B3, Ap)): f.seg(a, b, "aux")
f.seg(Ap, (G[0], G[1] - 0.25), "aux")
f.seg((Ap[0], Ap[1]), (Ap[0], 2.5), "aux")
f.curve(arcp, "key"); f.arrow(arcp[-3], arcp[-1], "key", head=9)
for p_ in (B1, B2, B3, Ap): f.dot(p_, r=3)
keep(f)

# meet-paths (2003 AMC 12A 22): the six points where A and B can meet, after six steps each.
mp = [(k, 6 - k) for k in range(6)]
assert all(0 <= x <= 5 and 0 <= y <= 7 and x + y == 6 for x, y in mp) and (6, 0) not in [(x, y) for x, y in mp]
from fractions import Fraction
pr = sum(Fraction(math.comb(6, k) * math.comb(6, 5 - k), 4096) for k in range(6))
assert pr == Fraction(792, 4096)
f = Fig("meet-paths", "A 5 by 7 grid of lattice points from (0, 0) to (5, 7). A starts at the lower left corner and B at the upper right corner. The six lattice points on the line x plus y equals 6, drawn in orange, that lie in the grid, from (0, 6) to (5, 1), are marked: the only places where A and B can meet",
        "After $6$ steps each, $A$ and $B$ are both on the line $x+y=6$. They can meet only at the six marked points.",
        (-0.8, 6.1, -0.8, 7.8), width=250)
grid(f, 0, 0, 5, 7, "aux")
f.seg((-0.4, 6.4), (5.6, 0.4), "key2")
for p_ in mp: f.dot(p_, r=5)
f.point((0, 0), "A", at=225); f.point((5, 7), "B", at=45)
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_03.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
