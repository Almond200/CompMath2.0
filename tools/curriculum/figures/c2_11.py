#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.11 (Graph Theory and Discrete Networks): the 3 by 3 grid graph colored by parity,
a plane drawing of K4 with its faces, and the splice of two closed trails. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.11-figures.js.

usage: python3 tools/curriculum/figures/c2_11.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.11"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.11-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def label(f, p, text, size=15, italic=False):
    x, y = f.X(p); f.free(x, y + 5, text, size=size, italic=italic)
def black(f, p): f.dot(p, r=7)
def white(f, p): f.circle(p, 0.13);

# --- grid: the 3 x 3 grid graph, colored by the parity of i + j --------------------------------------------
cells = [(i, j) for i in range(3) for j in range(3)]
edges = [(a, b) for a, b in itertools.combinations(cells, 2) if abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1]
assert len(edges) == 12 and all((a[0] + a[1]) % 2 != (b[0] + b[1]) % 2 for a, b in edges)
assert sum(1 for c in cells if (c[0] + c[1]) % 2 == 0) == 5
f = Fig("grid", "Nine points in a 3 by 3 square array, each joined to the points directly beside, above and below it by twelve segments. The four corners and the center are filled black; the four middles of the sides are open circles",
        "The grid graph of a $3\\times3$ board, colored by the parity of $i+j$: five black and four white vertices, and every edge joins two colors.",
        (-0.5, 2.5, -0.5, 2.5), width=240)
for a, b in edges:
    u = unit(sub(b, a)); f.seg(add(a, mul(u, 0.13)), sub(b, mul(u, 0.13)))
for c in cells:
    if (c[0] + c[1]) % 2 == 0: black(f, c)
    else: white(f, c)
keep(f)

# --- faces: K4 drawn as a triangle with a vertex inside -----------------------------------------------------
T = [(0.0, 0.0), (4.0, 0.0), (2.0, 3.4)]; O = (2.0, 1.25)
P = T + [O]
E4 = list(itertools.combinations(range(4), 2)); assert len(E4) == 6
# no two edges cross: segments meet only at shared ends
def cross(p1, p2, q1, q2):
    d = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return d(p1, p2, q1) * d(p1, p2, q2) < 0 and d(q1, q2, p1) * d(q1, q2, p2) < 0
assert not any(cross(P[a], P[b], P[c], P[d]) for (a, b), (c, d) in itertools.combinations(E4, 2) if not {a, b} & {c, d})
assert 4 - 6 + 4 == 2
f = Fig("faces", "A large triangle with a point inside it joined to the three corners. The three small triangles inside are labeled 1, 2 and 3, and the region outside the large triangle is labeled 4",
        "$K_4$ without crossings. Its four faces, the three inner triangles and the outer face, each have length $3$, and $V-E+F=4-6+4=2$.",
        (-0.8, 4.8, -0.9, 3.9), width=300)
for a, b in E4: f.seg(P[a], P[b])
for p in P: f.dot(p)
for k, (a, b) in enumerate([(0, 1), (1, 2), (2, 0)]):
    c = mul(add(add(P[a], P[b]), O), 1 / 3); label(f, c, str(k + 1))
label(f, (3.9, 2.6), "4")
keep(f)

# --- splice: two closed trails through u ------------------------------------------------------------------
hexa = [add((0.0, 0.0), mul(deg(90 + 60 * k), 1.6)) for k in range(6)]
u = hexa[0]
tri = [u, add(u, (-1.1, 1.5)), add(u, (1.1, 1.5))]
Ce = [(hexa[k], hexa[(k + 1) % 6]) for k in range(6)]
Cp = [(tri[k], tri[(k + 1) % 3]) for k in range(3)]
assert not set(map(frozenset, Ce)) & set(map(frozenset, Cp))   # no shared edge, only the vertex u
f = Fig("splice", "A hexagon drawn with solid lines and labeled C. At its top vertex u a triangle drawn with dashed lines is attached, labeled C prime; the hexagon and the triangle share only the vertex u",
        "Splicing: follow $C$ to $u$, go around $C'$, then finish $C$. The result is one closed trail that uses the edges of both.",
        (-2.4, 2.4, -2.1, 3.5), width=260)
for a, b in Ce: f.seg(a, b, "key")
for a, b in Cp: f.seg(a, b, "aux")
for p in hexa[1:] + tri[1:]: f.dot(p)
f.point(u, "u", at=0)
label(f, (0.0, -0.25), "C", italic=True)
label(f, (0.0, 2.3), "C′", italic=True)
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems of C2.11 ----
from collections import deque
def txt(f, p, text, dx=0, dy=0, size=15, italic=False):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size, italic=italic)
def small(f, p, text, r=0.24, size=15):
    f.circle(p, r); x, y = f.X(p); f.free(x, y + size * 0.34, text, size=size)
def bfs(adj, s0):
    d = {s0: 0}; q = deque([s0])
    while q:
        u = q.popleft()
        for w in adj[u]:
            if w not in d: d[w] = d[u] + 1; q.append(w)
    return d
def sq(f, x0, y0, x1, y1, role="given"):
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
CV = list(itertools.product((0, 1), repeat=3))
cadj = {v: [w for w in CV if sum(a != b for a, b in zip(v, w)) == 1] for v in CV}
CP = lambda v: (v[0] * 3.0 + v[2] * 1.5, v[1] * 3.0 + v[2] * 1.2)

# strokes (own): the 4 x 4 dot grid; the eight odd vertices are ringed.
G4 = [(i, j) for i in range(4) for j in range(4)]
E4g = [(a, b) for a, b in itertools.combinations(G4, 2) if abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1]
deg4 = {v: sum(v in e for e in E4g) for v in G4}
odd4 = [v for v in G4 if deg4[v] % 2]
assert len(E4g) == 24 and len(odd4) == 8 and sorted(set(deg4.values())) == [2, 3, 4]
f = Fig("strokes", "A 4 by 4 array of dots joined by the 24 unit segments. Each dot is labeled with its degree: 2 at the corners, 4 at the four inner dots, and 3 at the eight other dots on the boundary, which are ringed",
        "The degrees of the $4\\times4$ grid. The eight ringed dots, in the middle of the sides, have odd degree $3$.",
        (-0.6, 3.6, -0.6, 3.6), width=260)
for a, b in E4g: f.seg(a, b)
for v in G4:
    f.dot(v)
    if v in odd4: f.circle(v, 0.17, "key")
    txt(f, v, str(deg4[v]), 13, -9, 13)
keep(f)

# doors (2025 HMMT February Combinatorics 5): the 11 x 11 grid, its 36 odd cells and the 20 doors left out.
n = 11
cells11 = [(r, c) for r in range(n) for c in range(n)]
doors = {frozenset((a, b)) for a in cells11 for b in cells11 if abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1}
assert len(doors) == 220
d11 = {v: sum(1 for d in doors if v in d) for v in cells11}
oddc = {v for v in cells11 if d11[v] == 3}; assert len(oddc) == 36
D = lambda a, b: frozenset((a, b))
top = [(0, c) for c in range(1, 10)]; right = [(r, 10) for r in range(1, 10)]
bottom = [(10, c) for c in range(9, 0, -1)]; left = [(r, 0) for r in range(9, 0, -1)]
cut = set()
for side, nxt, corner in ((top, right, (0, 10)), (bottom, left, (10, 0))):
    cut |= {D(side[k], side[k + 1]) for k in (0, 2, 4, 6)}
    cut |= {D(side[8], corner), D(corner, nxt[0])}
for side in (right, left): cut |= {D(side[k], side[k + 1]) for k in (1, 3, 5, 7)}
assert len(cut) == 20 and cut <= doors
rest = doors - cut
deg_r = {v: sum(1 for d in rest if v in d) for v in cells11}
assert all(x % 2 == 0 for x in deg_r.values()) and len(rest) == 200
used = [v for v in cells11 if deg_r[v]]; radj = {v: [w for d in rest if v in d for w in d if w != v] for v in used}
assert len(bfs(radj, used[0])) == len(used) == 119
f = Fig("doors", "An 11 by 11 grid of cells. The 36 cells along the sides, other than the corners, are shaded. Twenty doors, drawn as heavy bars on the walls between cells, are left out: on each side, doors between neighboring shaded cells in pairs, and at two opposite corners the two doors of the corner cell",
        "The $36$ shaded cells have three doors each, so each loses a door from the closed path. The $20$ heavy doors are the ones left out; every cell then has an even number of doors, and the other $200$ form one closed path.",
        (-0.4, 11.4, -0.4, 11.4), width=400)
for (r, c) in oddc: f.poly([(c, 10 - r), (c + 1, 10 - r), (c + 1, 11 - r), (c, 11 - r)], "ff")
for k in range(n + 1): f.seg((k, 0), (k, n), "aux" if 0 < k < n else "given"); f.seg((0, k), (n, k), "aux" if 0 < k < n else "given")
for d in cut:
    a, b = sorted(d)
    if a[0] == b[0]: x = max(a[1], b[1]); f.seg((x, 10 - a[0] + 0.12), (x, 11 - a[0] - 0.12), "key2")
    else: y = 10 - max(a[0], b[0]) + 1; f.seg((a[1] + 0.12, y), (a[1] + 0.88, y), "key2")
keep(f)

# icosa (2023 AMC 10A 25): vertices of the icosahedron by distance from R.
phi = (1 + 5 ** 0.5) / 2
IV = [p_ for a in (-1, 1) for b in (-phi, phi) for p_ in ((0, a, b), (a, b, 0), (b, 0, a))]
iadj = {i: [j for j in range(12) if j != i and abs(sum((IV[i][k] - IV[j][k]) ** 2 for k in range(3)) - 4) < 1e-9] for i in range(12)}
di = bfs(iadj, 0)
assert all(len(iadj[i]) == 5 for i in range(12)) and sorted(di.values()) == [0] + [1] * 5 + [2] * 5 + [3]
N1 = [deg(90 + 72 * k) for k in range(5)]; N2 = [mul(deg(126 + 72 * k), 2.0) for k in range(5)]
dr = {("R",): None}
Ed = [((0, 0), q) for q in N1] + [(N1[k], N1[(k + 1) % 5]) for k in range(5)] + [(N1[k], N2[k]) for k in range(5)] + [(N1[(k + 1) % 5], N2[k]) for k in range(5)] + [(N2[k], N2[(k + 1) % 5]) for k in range(5)]
dg = {}
for a, b in Ed: dg[a] = dg.get(a, 0) + 1; dg[b] = dg.get(b, 0) + 1
assert all(dg[q] == 5 for q in [(0, 0)] + N1) and all(dg[q] == 4 for q in N2)   # each outer vertex has one more edge, to the opposite vertex
f = Fig("icosa", "A drawing of the icosahedron flattened around the vertex R, at the center, labeled 0. The five vertices around it, joined in a pentagon, are labeled 1. The five vertices of a larger pentagon outside are labeled 2; each is joined to two of the inner five. A dashed edge leaves each outer vertex toward the twelfth vertex, opposite R, which is not drawn",
        "The icosahedron opened out around $R$, each vertex labeled with its distance from $R$. The dashed edges lead to the opposite vertex, at distance $3$, which is not drawn.",
        (-2.6, 2.6, -2.5, 2.7), width=300)
for a, b in Ed:
    u = unit(sub(b, a)); f.seg(add(a, mul(u, 0.24)), sub(b, mul(u, 0.24)))
for q in N2: f.seg(mul(q, 1 + 0.24 / 2), mul(q, 1.27), "aux")
small(f, (0, 0), "0")
for q in N1: small(f, q, "1")
for q in N2: small(f, q, "2")
keep(f)

# rhombic (2023 AMC 10A 18): the rhombic dodecahedron, degree-3 vertices filled, degree-4 open.
cube8 = [v for v in itertools.product((-1, 1), repeat=3)]
octa6 = [tuple(2 * s_ if k == i else 0 for k in range(3)) for i in range(3) for s_ in (-1, 1)]
RV = cube8 + octa6
Er = [(o, c) for o in octa6 for c in cube8 if sum(o[k] * c[k] for k in range(3)) == 2]
faces = []
for o1, o2 in itertools.combinations(octa6, 2):
    if sum(o1[k] * o2[k] for k in range(3)) == 0:
        cs = [c for c in cube8 if (o1, c) in Er and (o2, c) in Er]; assert len(cs) == 2
        faces.append((o1, cs[0], o2, cs[1]))
dgr = {v: sum(v in e for e in Er) for v in RV}
assert len(faces) == 12 and len(Er) == 24 and len(RV) == 14 and sorted(dgr.values()).count(3) == 8 and len(RV) - len(Er) + len(faces) == 2
ay, ax = math.radians(28), math.radians(18)
def rot(v):
    x, y, z = v; x, z = x * math.cos(ay) + z * math.sin(ay), -x * math.sin(ay) + z * math.cos(ay)
    y, z = y * math.cos(ax) - z * math.sin(ax), y * math.sin(ax) + z * math.cos(ax)
    return (x, y, z)
pr = lambda v: rot(v)[:2]
def visible(fc):
    a, b, c = (rot(v) for v in fc[:3]); n_ = ((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
    ctr = [sum(rot(v)[k] for v in fc) / 4 for k in range(3)]
    if sum(n_[k] * ctr[k] for k in range(3)) < 0: n_ = tuple(-x for x in n_)
    return n_[2] > 1e-9
vis_e = {frozenset(e) for fc in faces if visible(fc) for e in zip(fc, fc[1:] + fc[:1])}
vis_v = {v for e in vis_e for v in e}
assert sum(1 for fc in faces if visible(fc)) == 6
f = Fig("rhombic", "A rhombic dodecahedron in perspective. Visible edges are solid, hidden edges dashed. At each visible vertex where three edges meet there is a filled dot; at each visible vertex where four edges meet, an open circle",
        "A rhombic dodecahedron; hidden edges are dashed. Filled dots: vertices where three edges meet. Open circles: vertices where four meet.",
        (-2.6, 2.6, -2.6, 2.6), width=280)
for o, c in Er: f.seg(pr(o), pr(c), "given" if frozenset((o, c)) in vis_e else "aux")
for v in vis_v:
    if dgr[v] == 3: f.dot(pr(v), r=5)
    else: f.circle(pr(v), 6 / f.s); f.poly([add(pr(v), mul(deg(a_), 4.8 / f.s)) for a_ in range(0, 360, 15)], "ff")
keep(f)

# cube-layers (2011 SMT General 9, 2006 HMMT February Combinatorics 3): distances on the cube and the merged walk.
dc = bfs(cadj, (0, 0, 0))
mult = {(a, b): sum(1 for w in cadj[v] if dc[w] == b) for v in CV for a in [dc[v]] for b in range(4) if any(dc[w] == b for w in cadj[v])}
assert mult == {(0, 1): 3, (1, 0): 1, (1, 2): 2, (2, 1): 2, (2, 3): 1, (3, 2): 3}
f = Fig("cube-layers", "Above: a cube with each vertex labeled by its distance from the start: 0, three vertices 1, three vertices 2, and 3 at the opposite corner. Below: four circles 0, 1, 2, 3 in a row; arrows to the right are labeled 3, 2, 1 and arrows to the left 1, 2, 3",
        "Above: the vertices of the cube by distance from the start. Below: the merged walk; each arrow carries the number of edges from one vertex of a layer to the next layer.",
        (-1.0, 7.2, -2.9, 5.4), width=330)
for v in CV:
    for w in cadj[v]:
        if v < w: f.seg(CP(v), CP(w))
off = {(0, 0, 0): (-12, 18), (1, 0, 0): (8, 19), (0, 1, 0): (-12, -6), (0, 0, 1): (10, 17), (1, 1, 0): (11, 17), (1, 0, 1): (14, 5), (0, 1, 1): (-6, -9), (1, 1, 1): (6, -9)}
for v in CV:
    f.dot(CP(v)); x_, y_ = f.X(CP(v)); f.free(x_ + off[v][0], y_ + off[v][1], str(dc[v]), size=15)
L = [(-0.3 + 2.25 * k, -1.7) for k in range(4)]
for k in range(4): small(f, L[k], str(k), r=0.42, size=20)
def edge_(f, a, b, bend):
    u = unit(sub(b, a)); o_ = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, 0.48)), o_), add(sub(b, mul(u, 0.48)), o_), "key", head=9)
for k in range(3):
    edge_(f, L[k], L[k + 1], 0.16); txt(f, (L[k][0] + 1.125, L[k][1] + 0.4), str(mult[k, k + 1]), 0, 5, 14)
    edge_(f, L[k + 1], L[k], 0.16); txt(f, (L[k][0] + 1.125, L[k][1] - 0.52), str(mult[k + 1, k]), 0, 5, 14)
keep(f)

# cube-path (2015 AMC 10B 20): one of Erin's paths, from 000 to 111.
path = [(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0), (0, 1, 1), (0, 0, 1), (1, 0, 1), (1, 1, 1)]
assert len(set(path)) == 8 and all(b in cadj[a] for a, b in zip(path, path[1:])) and path[-1] not in cadj[path[0]]
f = Fig("cube-path", "A cube with its corners labeled by three bits. A heavy path runs 000, 100, 110, 010, 011, 001, 101, 111, visiting every corner once and ending at 111, opposite the start",
        "One of Erin's paths, with the corners labeled by three bits. It ends at $111$, opposite the start, which is not joined to $000$.",
        (-1.6, 6.4, -1.2, 5.7), width=300)
pe = {frozenset(e) for e in zip(path, path[1:])}
for v in CV:
    for w in cadj[v]:
        if v < w: f.seg(CP(v), CP(w), "key" if frozenset((v, w)) in pe else "aux")
offb = {(0, 0, 0): (-20, 18), (1, 0, 0): (12, 19), (0, 1, 0): (-22, -6), (0, 0, 1): (14, 17), (1, 1, 0): (20, 15), (1, 0, 1): (24, 5), (0, 1, 1): (-6, -10), (1, 1, 1): (10, -10)}
for v in CV:
    f.dot(CP(v), r=4.2 if v in (path[0], path[-1]) else 3.4); x_, y_ = f.X(CP(v)); f.free(x_ + offb[v][0], y_ + offb[v][1], "".join(map(str, v)), size=14)
keep(f)

# roads (2022 PUMaC A Combinatorics 1): the shape every network has.
f = Fig("roads", "Three circles for the cities in a row, joined by two roads. The middle city has one more road, to a village, drawn as a dot; each end city has two roads to villages",
        "Every valid network has this shape: the three cities form a path, the middle city has one village and each end city has two.",
        (-1.0, 7.0, -1.6, 1.3), width=320)
Cc = [(0, 0), (3, 0), (6, 0)]
vil = [(3, -1.2), (-0.8, -1.1), (0.8, -1.1), (5.2, -1.1), (6.8, -1.1)]
owner = [1, 0, 0, 2, 2]
f.seg(add(Cc[0], (0.3, 0)), sub(Cc[1], (0.3, 0)), "key"); f.seg(add(Cc[1], (0.3, 0)), sub(Cc[2], (0.3, 0)), "key")
for v_, o in zip(vil, owner):
    u = unit(sub(v_, Cc[o])); f.seg(add(Cc[o], mul(u, 0.3)), v_); f.dot(v_)
for c in Cc: small(f, c, "C", r=0.3, size=17)
degs = [2 + 0, 0, 0]
assert [owner.count(k) + (2 if k == 1 else 1) for k in range(3)] == [3, 3, 3] and 7 == len(vil) + 2
keep(f)

# pentagon (2011 AMC 10A 22): the diagonals of ABCDE form the 5-cycle A, C, E, B, D.
Pp = {ch: deg(90 + 72 * k) for k, ch in enumerate("ABCDE")}
diag = [("A", "C"), ("C", "E"), ("E", "B"), ("B", "D"), ("D", "A")]
assert {frozenset(d) for d in diag} == {frozenset((a, b)) for a, b in itertools.combinations("ABCDE", 2)} - {frozenset((x, "ABCDE"[("ABCDE".index(x) + 1) % 5])) for x in "ABCDE"}
f = Fig("pentagon", "A convex pentagon ABCDE with dashed sides. Its five diagonals, drawn heavy, form a five-pointed star that is the cycle A, C, E, B, D",
        "The diagonals of $ABCDE$ (heavy) form a single cycle $A,C,E,B,D$ of length $5$; the sides (dashed) carry no condition.",
        (-1.4, 1.4, -1.3, 1.4), width=240)
for k in range(5): f.seg(Pp["ABCDE"[k]], Pp["ABCDE"[(k + 1) % 5]], "aux")
for a, b in diag: f.seg(Pp[a], Pp[b], "key")
for ch, q in Pp.items(): f.point(q, ch, toward=(0, 0))
keep(f)

# ring3 (2019 HMMT November General 7): the ring of eight cities around the center, numbered from Gondor's capital.
ring = [(0, 2), (1, 2), (2, 2), (2, 1), (2, 0), (1, 0), (0, 0), (0, 1)]
assert ring[0] == (0, 2) and ring[4] == (2, 0) and all(abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1 for a, b in zip(ring, ring[1:] + ring[:1]))
arcs_ = [(a, b) for a in range(1, 5) for b in range(4, 8)]
assert len(arcs_) == 16 and len([1 for a, b in arcs_ if not (a, b) == (1, 7)]) == 15
f = Fig("ring3", "A 3 by 3 grid of cities joined by grid lines. The eight cities around the center are numbered 0 to 7 going clockwise from the top left city, Gondor's capital, labeled 0, so that the bottom right city, Mordor's capital, is 4. The two capitals are larger dots, and the ring is drawn heavy",
        "The eight outer cities form a ring around the center, numbered clockwise from Gondor's capital $0$; Mordor's capital is $4$.",
        (-0.7, 2.7, -0.7, 2.7), width=220)
for i in range(3): f.seg((i, 0), (i, 2), "aux"); f.seg((0, i), (2, i), "aux")
for a, b in zip(ring, ring[1:] + ring[:1]): f.seg(a, b, "key")
f.dot((1, 1))
for k, q in enumerate(ring):
    f.dot(q, r=6 if k in (0, 4) else 3.4)
    out = sub(q, (1, 1)); out = unit(out); x_, y_ = f.X(q); f.free(x_ + 17 * out[0], y_ - 17 * out[1] + 5, str(k), size=15)
keep(f)

# nonagon (2016 HMMT November Theme 9): the three equilateral triangles.
Pn = [deg(90 - 40 * k) for k in range(9)]
tris = [[k, k + 3, k + 6] for k in range(3)]
for t in tris: assert all(abs(dist(Pn[t[i]], Pn[t[(i + 1) % 3]]) - 3 ** 0.5) < 1e-9 for i in range(3))
f = Fig("nonagon", "A regular nonagon with vertices numbered 0 to 8. Three equilateral triangles are drawn inside: 0, 3, 6 in the book's color, 1, 4, 7 in the second color, and 2, 5, 8 dashed",
        "The three equilateral triangles of the nonagon: $T_0$ (heavy), $T_1$ (second color) and $T_2$ (dashed). Each needs three colors, and neighbors on the nonagon must differ too.",
        (-1.45, 1.45, -1.4, 1.45), width=260)
for k in range(9): f.seg(Pn[k], Pn[(k + 1) % 9])
for t, role in zip(tris, ("key", "key2", "aux")):
    for i in range(3): f.seg(Pn[t[i]], Pn[t[(i + 1) % 3]], role)
for k, q in enumerate(Pn): f.dot(q); x_, y_ = f.X(q); f.free(x_ + 18 * q[0], y_ - 18 * q[1] + 5, str(k), size=15)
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
Z = bx(1, 1, 1)
keep(draw("p-ahsme57", "A cube with a closed way along eight of its edges that visits every vertex once", "The way $000,001,011,010,110,111,101,100$ and back to $000$.", Z, given=vis, aux=inv, key="000-001-011-010-110-111-101-100-000", names={k: "" for k in Z}))
P = {"V": (0, 1.25), "W": (0, -1.25), "~a": (-1.1, -.12), "~b": (.35, -.3), "~c": (1.1, .12), "~d": (-.35, .3)}
Ov, Oi = "V-~a V-~b V-~c W-~a W-~b W-~c ~a-~b-~c", "~c-~d-~a V-~d W-~d"
keep(draw("c-octa3", "The octahedron with top V; the triangle of V and two neighboring vertices of the middle square is thick", "One of the four triangles at $V$. It can be walked in two directions.", P, given=Ov, aux=Oi, key="V-~a-~b-V", names={k: k.strip("~abcd") for k in P} | {"W": ""}))
keep(draw("p-octa", "The octahedron with the opposite vertices V and W and the four vertices of the middle square between them", "The start $V$, the opposite vertex $W$ and the four vertices of the equator.", P, given=Ov, aux=Oi, key="~a-~b-~c", key2="", names={k: k.strip("~abcd") for k in P}))
def cyc_(n, c, r, nm): return {f"~{nm}{i}": add(c, mul(deg(90 - 360 * i / n), r)) for i in range(n)}
P = {}; e = []; x = 0
for ti, tp in enumerate(((9,), (6, 3), (5, 4), (3, 3, 3))):
    c0 = (3.0 * (ti % 2), -3.0 * (ti // 2))
    pos = {1: [(0, 0)], 2: [(-.55, 0), (.75, 0)], 3: [(-.75, .5), (.75, .5), (0, -.7)]}[len(tp)]
    for j, n in enumerate(tp):
        r = {1: 1.1, 2: .6 if n > 4 else .45, 3: .5}[len(tp)]; q = cyc_(n, add(c0, pos[j]), r, f"{ti}{j}"); P |= q; ks = list(q); e.append("-".join(ks + ks[:1]))
assert len(e) == 1 + 2 + 2 + 3 and len(P) == 36
keep(draw("p-hmmt00", "The four graphs with nine vertices of degree 2: a cycle of nine; cycles of six and three; cycles of five and four; three triangles", "The four possible complements: $9$, $6+3$, $5+4$ and $3+3+3$.", P, given=" ".join(e), names={k: "" for k in P}))
P = {f"~{i}": deg(90 - 60 * i) for i in range(6)}
keep(draw("c-k6", "The complete graph on six vertices with three edges dashed that join opposite vertices", "The three dashed edges are deleted. Every vertex keeps $4$ edges.", P, given=" ".join(f"~{i}-~{j}" for i in range(6) for j in range(i) if i - j != 3), aux="~0-~3 ~1-~4 ~2-~5", names={k: "" for k in P}))
P = {f"~{i}": deg(-90 - 18 * i) for i in range(1, 21)}
keep(draw("p-hmmt22", "Twenty rooms in a circle; from room 10 the route goes clockwise to 12, across to 2, clockwise to 5, across to 15 and clockwise to 20", "A route from room $10$ to room $20$ with two moves across.", {k: deg(90 - 18 * int(k[1:])) for k in P}, circ=[(O, 1, g)], key="~10-~11-~12-~2-~3-~4-~5-~15-~16-~17-~18-~19-~20", names={k: (k[1:] if k[1:] in ("10", "20", "12", "2", "5", "15") else "") for k in P}))
keep(board("r-cheese", "The three layers of the cheese as 3 by 3 boards colored like a chessboard; the corners are shaded and the center of the middle layer is not", "The three layers. The corners are shaded, and the center C is not.", *[dict(w=3, h=3, fill=[(x, y) for x in range(3) for y in range(3) if (x + y + z) % 2 == 0], text={(1, 1): "C"} if z == 1 else {}, cap=("bottom", "middle", "top")[z]) for z in range(3)], k=32))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
def gr_(n, vs, es, r=1.0, c=(0.0, 0.0), a0=90): return {n + v: add(c, mul(deg(a0 - 360 * i / len(vs)), r)) for i, v in enumerate(vs)}, " ".join("%s-%s" % (n + a, n + b) for a, b in es)
V = {"%d%d%d" % (i, j, k): cube((2.0 * i, 2.0 * j, 2.0 * k), .5, 35) for i in (0, 1) for j in (0, 1) for k in (0, 1)}; ce = [(a, b) for a in V for b in V if a < b and sum(x != y for x, y in zip(a, b)) == 1]; assert len(ce) == 12
keep(draw("open-shake", "The cube as a graph with 8 vertices of degree 3 and 12 edges", "One such meeting: eight people, three handshakes each, $12$ edges.", V, given=" ".join("%s-%s" % e for e in ce), names={k: "" for k in V}))
P1, e1 = gr_("p", "abcdef", ("ad", "be", "cf")); P2, e2 = gr_("q", "abcdef", ("ab", "bc", "cd", "de", "ef", "fa"), c=(3.0, 0.0)); P3, e3 = gr_("r", "abcdef", ("ac", "ce", "ea", "bd", "df", "fb"), c=(6.0, 0.0)); Z = {**P1, **P2, **P3}
keep(draw("ex-amc12a", "Six people with one friend each, and with two friends each in a cycle of six or in two triangles", "Degree $1$: three pairs. Degree $2$: one cycle of six or two triangles.", Z, key=" ".join((e1, e2, e3)), names={k: "" for k in Z}, width=430))
Z = cyc("ABCDE", (90, 18, -54, -126, 162)); es = "DA DB DC DE CB CE"; assert [sum(v in e for e in es.split()) for v in "ABCDE"] == [1, 2, 3, 4, 2]
keep(draw("p-cmimc20", "The games as a graph on A, B, C, D, E with the degrees 1, 2, 3, 4 and 2", "Each edge is a game. $E$ has two.", Z, key=es))
Z = cyc(["%d" % i for i in range(1, 8)], [90 - 360 * i / 7 for i in range(7)]); co_ = [1, 2, 1, 2, 1, 2, 3]
assert all(co_[i] != co_[(i + 1) % 7] for i in range(7))
keep(draw("c-chrom", "A cycle of length 7 with the colors 1, 2, 1, 2, 1, 2, 3", "The numbers are the colors.", Z, given="-".join(str(i % 7 + 1) for i in range(8)), names={str(i + 1): str(co_[i]) for i in range(7)}, nodot=""))
keep(board("ex-hmmt03", "The 5 by 7 room colored like a chessboard, with the empty chair in the middle", "$18$ dark chairs and $17$ light ones. The empty chair in the middle is a light one.", dict(w=7, h=5, fill=[(x, y) for x in range(7) for y in range(5) if (x + y) % 2 == 0], dots={(3.5, 2.5): None}))); assert (3 + 2) % 2 == 1
Z = {k: cube((2.0 * int(k[0]), 2.0 * int(k[1]), 2.0 * int(k[2])), .5, 35) for k in V}
keep(draw("p-hmmt20", "A cube with a red face and a blue face opposite each other", "One of the six colorings with both colors: the top is red and the bottom is blue.", Z, key="001-101-111-011-001", key2="000-100-110-010-000", aux="000-001 100-101 110-111 010-011", names={k: ("R" if k[2] == "1" else "B") for k in Z}))
Z = {k: v for k, v in cyc("ABCD", (90, 210, 330, 0)).items()}; Z["D"] = (0.0, 0.0)
keep(draw("c-k4", "The complete graph with vertices A, B, C, D and the two walks of length 2 from A to B", "From $A$ to $B$ in two steps: over $C$ or over $D$.", Z, given="AB CD", key="ACB", key2="ADB", at={"D": -90}))
ev = ("123", "231", "312"); od = ("132", "213", "321"); Z = {**{p: (0.0, 2.0 - i) for i, p in enumerate(ev)}, **{p: (2.6, 2.0 - i) for i, p in enumerate(od)}}; assert all(sum(a == b for a, b in zip(p, q)) == 1 for p in ev for q in od)
keep(draw("p-pumac12", "The six permutations with each even one joined to each odd one", "Left the even permutations, right the odd ones. Every left one is joined to every right one.", Z, key=" ".join("%s-%s" % (p, q) for p in ev for q in od), at={**{p: 180 for p in ev}, **{p: 0 for p in od}}))
Z = cyc("ABCDE", (90, 18, -54, -126, 162), 2.0); ab = "AB BC CD DE EA AC BD CE DA EB"; f_ = lambda a, b: (lerp(Z[a], Z[b], .07), lerp(Z[a], Z[b], .93)); W = dict(Z)
for i, w in enumerate(ab.split()): W["s%d" % i], W["t%d" % i] = f_(*w)
assert all(sum(w[0] == v for w in ab.split()) == 2 for v in "ABCDE")
keep(draw("p-amc12b", "Five teams around a table, each with arrows to the two teams that it beats", "Each arrow goes from the winner to the loser. Each of the five also beats the sixth team.", W, arrows=" ".join("s%d-t%d" % (i, i) for i in range(10)), hide=" ".join(k for k in W if len(k) == 2)))
Z = {**cyc(["o%d" % i for i in range(5)], [90 - 72 * i for i in range(5)], 2.0), **cyc(["i%d" % i for i in range(5)], [90 - 72 * i for i in range(5)], 1.0)}; es = [("o%d" % i, "o%d" % ((i + 1) % 5)) for i in range(5)] + [("i%d" % i, "i%d" % ((i + 2) % 5)) for i in range(5)] + [("o%d" % i, "i%d" % i) for i in range(5)]
nb = {v: {b if a == v else a for a, b in es if v in (a, b)} for v in Z}; assert all(len(nb[v]) == 3 for v in Z) and all(u in nb[v] or nb[u] & nb[v] for u in Z for v in Z if u != v)
keep(draw("r-umd05", "The Petersen graph: ten islands with three bridges each", "The Petersen graph. From each of the ten islands every other one is at most two bridges away.", Z, key=" ".join("%s-%s" % e for e in es), names={k: "" for k in Z}))
Z = {}; ks = []
for j, sizes in enumerate(((9,), (6, 3), (5, 4), (3, 3, 3))):
    x = 0.0
    for q, n in enumerate(sizes):
        r = .3 * n / 3 ** .75 * .9; r = {9: .95, 6: .72, 5: .65, 4: .55, 3: .45}[n]; nm = ["v%d_%d_%d" % (j, q, i) for i in range(n)]; cx = [0.0, 2.9, 7.2, 11.0][j] + (x + r if len(sizes) > 1 else .95) - (0 if len(sizes) == 1 else .4); x += 2 * r + .4
        Z.update(cyc(nm, [90 + 360 * i / n for i in range(n)], r, (cx, 0.0))); ks.append("-".join(nm + nm[:1]))
keep(draw("r-aime12", "The four ways to split nine people into cycles: 9, 6 + 3, 5 + 4 and 3 + 3 + 3", "The four shapes: $9$, $6+3$, $5+4$ and $3+3+3$.", Z, key=" ".join(ks), names={k: "" for k in Z}, width=460))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
P7 = {"V": (0, 1.25), "W": (0, -1.25), "A": (-1.1, -.12), "B": (.35, -.3), "C": (1.1, .12), "D": (-.35, .3)}
keep(draw("p-hmmt07", "The octahedron with its twelve edges in two colors, each color a closed way through all six vertices", "The cycles $V,A,W,B,C,D$ and $V,B,A,D,W,C$ use all twelve edges.", P7, key="V-A-W-B-C-D-V", key2="V-B-A-D-W-C-V", at={"V": 90, "W": -90, "A": 180, "B": -40, "C": 0, "D": 135}))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/c2_11.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
