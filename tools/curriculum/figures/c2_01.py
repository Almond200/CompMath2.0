#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.1 (Enumeration Basics): the squares of a lattice box, and a figure reduced to
its connections. Each figure asserts the count it shows. Output: js/data/curriculum/combinatorics-2/c2.01-figures.js.

usage: python3 tools/curriculum/figures/c2_01.py [--check]
"""
import itertools, json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# A 3 x 3 box on the lattice holds three squares with a vertex on each of its sides: offsets t = 0, 1, 2.
k = 3
sq = [[(t, 0), (k, t), (k - t, k), (0, k - t)] for t in range(k)]
for q in sq:   # each is a square: equal sides and a right angle
    d = [(q[(i + 1) % 4][0] - q[i][0], q[(i + 1) % 4][1] - q[i][1]) for i in range(4)]
    assert len({a * a + b * b for a, b in d}) == 1 and d[0][0] * d[1][0] + d[0][1] * d[1][1] == 0
f = Fig("tilted", "A 5 by 5 array of lattice points. A 3 by 3 box is outlined at the lower left, and inside it two tilted squares, each with one vertex on every side of the box: one starting 1 unit along the bottom side, one starting 2 units along it",
        "Every square on the lattice sits in a smallest upright box. A $3\\times3$ box holds three squares whose vertices lie on its sides: the box itself ($t=0$) and the tilted squares with $t=1$ and $t=2$.",
        (-0.6, 4.6, -0.6, 4.6), width=300)
for x in range(5):
    for y in range(5): f.dot((x, y), r=2.6)
for q, role in zip(sq, ("given", "key", "key2")):
    for i in range(4): f.seg(q[i], q[(i + 1) % 4], role)
keep(f)

# A figure reduced to its connections: routes from S to T that never revisit a point.
P = {"S": (0, 1.2), "A": (1.8, 2.4), "B": (1.8, 0), "C": (3.4, 1.2), "T": (5.2, 1.2)}
E = [("S", "A"), ("S", "B"), ("A", "B"), ("A", "C"), ("B", "C"), ("C", "T"), ("A", "T"), ("B", "T")]
adj = {}
for u, w in E: adj.setdefault(u, set()).add(w); adj.setdefault(w, set()).add(u)
def routes(u, seen): return 1 if u == "T" else sum(routes(w, seen | {w}) for w in adj[u] if w not in seen)
assert routes("S", {"S"}) == 10
f = Fig("routes", "Five points S, A, B, C, T joined by eight segments: S to A, S to B, A to B, A to C, B to C, C to T, A to T and B to T",
        "Five points and eight segments: $SA$, $SB$, $AB$, $AC$, $BC$, $CT$, $AT$ and $BT$.",
        (-0.7, 5.9, -0.7, 3.1), width=380)
for u, w in E: f.seg(P[u], P[w])
for name, at in (("S", 180), ("A", 90), ("B", 270), ("C", 90), ("T", 0)):
    f.dot(P[name]); f.point(P[name], name, at=at)
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
import math
def num(f, p, text, dx=0, dy=5, size=15):
    """An upright number centered near the point p (svg offset dx, dy): a count, not a point name."""
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size)
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
R = 0.32
def node(f, p, text):
    f.circle(p, R); x, y = f.X(p); f.free(x, y + 6, text, size=17)
def link(f, a, b, role="given"):
    u = unit(sub(b, a)); f.seg(add(a, mul(u, R)), sub(b, mul(u, R)), role)
def arrow(f, a, b, role="given"):
    u = unit(sub(b, a)); f.arrow(add(a, mul(u, R + 0.05)), sub(b, mul(u, R + 0.05)), role, head=9)

# dots-triangle (2006 HMMT February Combinatorics 4): 2, 3 and 7 extra dots on AB, BC and CA.
A_, B_, C_ = (0.0, 0.0), (2.6, 3.6), (7.0, 0.0)
sides = {"AB": (A_, B_, 2), "BC": (B_, C_, 3), "CA": (C_, A_, 7)}
dots = {A_, B_, C_}
on = {}
for nm, (a, b, k) in sides.items():
    on[nm] = [lerp(a, b, i / (k + 1)) for i in range(k + 2)]
    dots |= {(round(q[0], 9), round(q[1], 9)) for q in on[nm]}
assert len(dots) == 15 and [len(v) for v in on.values()] == [4, 5, 9]
assert math.comb(15, 3) - sum(math.comb(len(v), 3) for v in on.values()) == 357
f = Fig("dots-triangle", "Triangle ABC with dots at its vertices, 2 more dots on side AB, 3 more on BC and 7 more on CA. The sides are marked with the number of dots on them, vertices included: 4 on AB, 5 on BC and 9 on CA. One triangle with a vertex on each side is shaded",
        "The $15$ dots, with the number on each side counting its two vertices. Three dots form a triangle unless all three lie on one side.",
        (-0.8, 7.8, -1.0, 4.4), width=380)
tri = [on["AB"][2], on["BC"][2], on["CA"][5]]
f.poly(tri); [f.seg(tri[i], tri[(i + 1) % 3], "key") for i in range(3)]
for nm, (a, b, k) in sides.items(): f.seg(a, b)
for q in dots: f.dot(q, r=3.4)
f.tag(A_, "A", at=200); f.tag(B_, "B", at=90); f.tag(C_, "C", at=-20)
f.length(A_, B_, "4", side=1); f.length(B_, C_, "5", side=1); f.length(C_, A_, "9", side=1)
keep(f)

# nonagon (2001 AMC 12 14): the pair A1A4 is a side of two equilateral triangles.
V = [deg(90 - 40 * i) for i in range(9)]           # A1 at the top, then clockwise
def refl(p, a, b):
    q = foot(p, a, b); return (2 * q[0] - p[0], 2 * q[1] - p[1])
T1 = [V[0], V[3], V[6]]; P7 = refl(V[6], V[0], V[3]); T2 = [V[0], V[3], P7]
for T in (T1, T2): assert abs(dist(T[0], T[1]) - dist(T[1], T[2])) < 1e-9 and abs(dist(T[0], T[1]) - dist(T[2], T[0])) < 1e-9
assert all(dist(P7, v) > 0.5 for v in V)
f = Fig("nonagon", "A regular nonagon with vertices A1 to A9 in order clockwise. The segment from A1 to A4 is a side of two equilateral triangles: A1A4A7, shaded inside the nonagon, and its mirror image across A1A4, whose third vertex lies outside the nonagon",
        "The pair $A_1A_4$ is a side of two equilateral triangles, one on each side of it. One of them, $A_1A_4A_7$, has all three vertices on the nonagon.",
        (-1.4, 2.1, -1.3, 1.5), width=360)
f.poly(T1); f.poly(T2, "ff2")
for i in range(9): f.seg(V[i], V[(i + 1) % 9])
for i in range(3): f.seg(T1[i], T1[(i + 1) % 3], "key")
f.seg(V[3], P7, "key2"); f.seg(P7, V[0], "key2")
for i in range(9): f.point(V[i], "A" + "₁₂₃₄₅₆₇₈₉"[i], toward=(0, 0))
f.dot(P7)
keep(f)

# cube-tours (2008 UMD Part I 24): the two tours after the start 000, 100, 110.
Vc = list(itertools.product((0, 1), repeat=3))
def nb(u, w): return sum(a != b for a, b in zip(u, w)) == 1
def tours(path):
    if len(path) == 8: return [path] if nb(path[-1], path[0]) else []
    return [t for w in Vc if w not in path and nb(path[-1], w) for t in tours(path + [w])]
TT = tours([(0, 0, 0), (1, 0, 0), (1, 1, 0)])
assert len(TT) == 2 and len(tours([(0, 0, 0)])) == 12
f = Fig("cube-tours", "Two copies of a cube whose corners are labeled by coordinates from 000 to 111. On each, a closed tour through all eight corners is drawn with arrows starting at 000, going to 100 and then to 110. The first tour continues 010, 011, 111, 101, 001 and back to 000; the second continues 111, 101, 001, 011, 010 and back to 000",
        "The two tours that start $000\\to100\\to110$. The first goes on through $010$, the second through $111$.",
        (-0.9, 9.6, -0.9, 4.5), width=460)
for ox, path, role in ((0, TT[0], "key"), (5.0, TT[1], "key2")):
    Pc = lambda v: (ox + v[0] * 2.6 + v[2] * 1.3, v[1] * 2.6 + v[2] * 1.05)
    on_t = {frozenset((path[i], path[(i + 1) % 8])) for i in range(8)}
    for u in Vc:
        for w in Vc:
            if u < w and nb(u, w) and frozenset((u, w)) not in on_t: f.seg(Pc(u), Pc(w), "aux")
    for i in range(8):
        a, b = Pc(path[i]), Pc(path[(i + 1) % 8]); u = unit(sub(b, a))
        f.arrow(add(a, mul(u, 0.12)), sub(b, mul(u, 0.12)), role, head=9)
    for v in Vc: f.dot(Pc(v), r=4 if v == (0, 0, 0) else 3)
    off = {(0, 0, 0): (-14, 19), (1, 0, 0): (12, 19), (0, 1, 0): (-16, -7), (1, 1, 0): (-22, -8), (0, 0, 1): (-20, -8), (1, 0, 1): (14, 18), (0, 1, 1): (-12, -8), (1, 1, 1): (14, -7)}
    for v in Vc: num(f, Pc(v), "".join(map(str, v)), *off[v], size=15)
keep(f)

# pi-squares (2016 AMC 10B 14): the region under y = pi x, the unit squares in it, and one 3 x 3 square.
pi = math.pi
def fits(x, y, k): return x >= 1 and x + k <= 5 and y >= 0 and y + k <= pi * x
cnt = {k: sum(fits(x, y, k) for x in range(6) for y in range(17)) for k in range(1, 6)}
assert cnt == {1: 30, 2: 15, 3: 5, 4: 0, 5: 0}
col = [sum(fits(x, y, 1) for y in range(17)) for x in range(1, 5)]
assert col == [3, 6, 9, 12] and fits(2, 3, 3) and not fits(2, 4, 3)
f = Fig("pi-squares", "The region bounded by the line y equals pi x, the line y equals minus 0.1 and the line x equals 5.1, drawn over the integer grid. The unit squares that lie in the region are shaded: 3 in the column from x equals 1 to 2, then 6, 9 and 12 in the next columns. A 3 by 3 square with lower left corner (2, 3) is outlined; its upper left corner (2, 6) lies just under the line",
        "The unit squares inside the region, $3$, $6$, $9$ and $12$ in the four columns, and one $3\\times3$ square. A square fits when its upper left corner is under the line $y=\\pi x$.",
        (-1.0, 6.0, -1.6, 16.6), width=200)
for x in range(1, 5):
    for y in range(17):
        if fits(x, y, 1): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)])
for x in range(6): f.seg((x, -0.1), (x, min(pi * x, 15.9) if x else 0), "aux") if x else None
for y in range(16): f.seg((max(y / pi, 0), y), (5.1, y), "aux")
f.seg((-0.1 / pi, -0.1), (5.1, -0.1)); f.seg((5.1, -0.1), (5.1, 5.1 * pi)); f.seg((-0.1 / pi, -0.1), (5.1, 5.1 * pi))
rect(f, 2, 3, 5, 6, "key2")
for x, c in zip(range(1, 5), col): num(f, (x + 0.5, -0.1), str(c), 0, 19)
keep(f)

# checker-rect (1997 AIME 2): a rectangle is two vertical lines and two horizontal lines.
f = Fig("checker-rect", "The nine vertical and nine horizontal lines of an 8 by 8 checkerboard. Two of the vertical lines and two of the horizontal lines are drawn heavy, and the rectangle they bound is shaded",
        "A rectangle on the board is fixed by the two vertical lines and the two horizontal lines that contain its sides.",
        (-0.4, 8.4, -0.4, 8.4), width=260)
vx, hy = (2, 7), (1, 4)
f.poly([(vx[0], hy[0]), (vx[1], hy[0]), (vx[1], hy[1]), (vx[0], hy[1])])
for k in range(9):
    f.seg((k, 0), (k, 8), "key" if k in vx else "given")
    f.seg((0, k), (8, k), "key2" if k in hy else "given")
assert math.comb(9, 2) ** 2 == 1296 and sum(k * k for k in range(1, 9)) == 204
keep(f)

# digit-chain (2015 UMD Part I 17): an arrow a -> b for each two-digit multiple ab of 17 or 23.
mult = [n for n in range(10, 100) if n % 17 == 0 or n % 23 == 0]
assert mult == [17, 23, 34, 46, 51, 68, 69, 85, 92]
Ed = [(n // 10, n % 10) for n in mult]
assert len({b for a, b in Ed}) == len(Ed)          # each digit has at most one predecessor
cyc = [6, 9, 2, 3, 4]
pos = {d: add((0, 0), mul(deg(90 + 72 * i), 1.25)) for i, d in enumerate(cyc)}
pos[8] = (1.6, 2.2); pos[5] = (3.0, 2.2); pos[1] = (4.4, 2.2); pos[7] = (5.8, 2.2)
f = Fig("digit-chain", "Nine circles labeled with digits and an arrow from a to b for each two-digit multiple of 17 or 23 with digits a, b: 1 to 7, 2 to 3, 3 to 4, 4 to 6, 5 to 1, 6 to 8, 6 to 9, 8 to 5 and 9 to 2. The arrows 6 to 9, 9 to 2, 2 to 3, 3 to 4 and 4 to 6 form a loop, drawn in the book's color",
        "An arrow $a\\to b$ for each two-digit multiple of $17$ or $23$. No digit has two arrows coming in, so read backward from the last digit $1$ every step is forced.",
        (-1.7, 6.5, -1.4, 2.8), width=440)
for d, p_ in pos.items(): node(f, p_, str(d))
for a, b in Ed: arrow(f, pos[a], pos[b], "key" if a in cyc and b in cyc else "given")
keep(f)

# four-lines (2019 AMC 10A 14): one configuration for each possible number of crossing points.
def clip(p, u, box):
    """The part of the line p + t u inside the box (x0, x1, y0, y1)."""
    x0, x1, y0, y1 = box; lo, hi = -1e9, 1e9
    for c, d, a, b in ((p[0], u[0], x0, x1), (p[1], u[1], y0, y1)):
        if abs(d) < 1e-12: continue
        t1, t2 = sorted(((a - c) / d, (b - c) / d)); lo, hi = max(lo, t1), min(hi, t2)
    return pt(p, u, lo), pt(p, u, hi)
def crossings(L):
    P_ = []
    for (p, u), (q, w) in itertools.combinations(L, 2):
        den = u[0] * w[1] - u[1] * w[0]
        if abs(den) < 1e-12: continue
        t = ((q[0] - p[0]) * w[1] - (q[1] - p[1]) * w[0]) / den
        x = pt(p, u, t)
        if all(dist(x, y) > 1e-7 for y in P_): P_.append(x)
    return P_
c0 = (0.0, 0.0)
cases = [
    (0, [((0, y), deg(20)) for y in (-0.75, -0.25, 0.25, 0.75)]),
    (1, [(c0, deg(a)) for a in (0, 45, 90, 135)]),
    (3, [((0, y), deg(0)) for y in (-0.6, 0.0, 0.6)] + [(c0, deg(65))]),
    (4, [((0, y), deg(0)) for y in (-0.45, 0.45)] + [((x, 0), deg(70)) for x in (-0.5, 0.5)]),
    (5, [((0, y), deg(0)) for y in (-0.55, 0.55)] + [((0.15, -0.1), deg(60)), ((0.15, -0.1), deg(125))]),
    (6, [((-0.45, 0.28), deg(120)), ((-0.18, 0.4), deg(75)), ((0.42, 0.37), deg(165)), ((0.11, -0.26), deg(40))]),
]
f = Fig("four-lines", "Six square panels, each with four lines. Four parallel lines: 0 crossing points. Four lines through one point: 1. Three parallel lines and one more: 3. Two pairs of parallel lines: 4. A parallel pair and two lines that cross each other between them: 5. Four lines in general position: 6. Each panel is labeled with its number N",
        "Four lines and the number $N$ of points where two or more meet: one configuration for each possible value $0,1,3,4,5,6$.",
        (-1.3, 9.3, -4.3, 1.3), width=460)
h = 1.0
for i, (N, L) in enumerate(cases):
    cx, cy = (i % 3) * 3.6, -(i // 3) * 3.0
    box = (-h, h, -h, h)
    L2 = [(p, unit(u)) for p, u in L]
    P_ = [p for p in crossings(L2) if max(abs(p[0]), abs(p[1])) < h - 0.1]
    assert len(P_) == N == len(crossings(L2)), (N, len(P_))
    rect(f, cx - h, cy - h, cx + h, cy + h, "aux")
    for p, u in L2:
        a, b = clip(p, u, box); f.seg(add(a, (cx, cy)), add(b, (cx, cy)), "key")
    for p in P_: f.dot(add(p, (cx, cy)), r=4)
    x, y = f.X((cx, cy - h)); f.free(x, y + 24, f"N = {N}", size=17)
keep(f)

# divisor-graph (2019 AMC 12A 13): an edge joins two numbers when one is a proper divisor of the other.
Ev = [(a, b) for a in range(2, 10) for b in range(a + 1, 10) if b % a == 0]
assert Ev == [(2, 4), (2, 6), (2, 8), (3, 6), (3, 9), (4, 8)]
pv = {2: (0, 0), 4: (-1.3, 1.1), 8: (-1.3, -1.1), 6: (1.5, 0), 3: (3.0, 0), 9: (4.5, 0), 5: (6.0, 0.8), 7: (6.0, -0.8)}
f = Fig("divisor-graph", "Eight circles labeled 2 to 9. Segments join 2 and 4, 2 and 8, 4 and 8, which form a triangle drawn in the book's color, and 2 and 6, 3 and 6, 3 and 9. The circles 5 and 7 stand alone",
        "Two numbers are joined when one is a proper divisor of the other, so they need different colors. The triangle $2,4,8$ needs three colors; $5$ and $7$ are free.",
        (-2.0, 6.7, -1.8, 1.8), width=420)
for d, p_ in pv.items(): node(f, p_, str(d))
for a, b in Ev: link(f, pv[a], pv[b], "key" if {a, b} <= {2, 4, 8} else "given")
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
keep(board("c-squares", "Four 4 by 4 grids with a square of side 1, 2, 3 and 4 in the lower left corner; the captions are 16, 9, 4 and 1 positions", "One square of each size, with its number of positions.", *[dict(w=4, h=4, grid="aux", dom=[], fill=[(x, y) for x in range(n) for y in range(n)], lines=[([(0, 0), (n, 0), (n, n), (0, n), (0, 0)], "key")], cap=str((5 - n) ** 2)) for n in (1, 2, 3, 4)], k=20))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_01.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
