#!/usr/bin/env python3
"""Figures for geometry-1/G1.9 (Solid Geometry and Integrated Foundations), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_09.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.9")
r2, r3, r5 = math.sqrt(2), math.sqrt(3), math.sqrt(5)
KX, KY, K = .42, .3, .28           # how far one step back goes to the right and up; how flat a level circle looks
def P(p): return (p[0] + KX * p[1], p[2] + KY * p[1])
def add3(a, b): return tuple(x + y for x, y in zip(a, b))
def d3(a, b): return math.dist(a, b)
def m3(a, b, t=.5): return tuple(x + (y - x) * t for x, y in zip(a, b))
def s3(f, a, b, role="given"): f.seg(P(a), P(b), role)
def at(f, p, name, d): f.dot(p); f.tag(p, name, at=d)
def p3(f, p, name, d): at(f, P(p), name, d)
def box(f, a, b, c, o=(0, 0, 0), role="given", hide="aux"):
    """The box with one corner at o and edges a (right), b (back), c (up); the three edges at the hidden corner are dashed."""
    V = [(o[0] + i * a, o[1] + j * b, o[2] + k * c) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; h = (o[0], o[1] + b, o[2])
    for i, u in enumerate(V):
        for v in V[i + 1:]:
            if sum(abs(x - y) > 1e-9 for x, y in zip(u, v)) == 1: s3(f, u, v, hide if h in (u, v) else role)
def face(f, *p): f.poly([P(q) for q in p], "ff")
def oval(f, c, r, role="given", back="aux", k=K):
    q = lambda t: (c[0] + r * math.cos(math.radians(t)), c[1] + k * r * math.sin(math.radians(t)))
    f.curve([q(180 + 3 * i) for i in range(61)], role)
    if back: f.curve([q(3 * i) for i in range(61)], back)
def cyl(f, c, r, h, role="given"):
    oval(f, c, r, role); oval(f, (c[0], c[1] + h), r, role, role); f.seg((c[0] - r, c[1]), (c[0] - r, c[1] + h), role); f.seg((c[0] + r, c[1]), (c[0] + r, c[1] + h), role)
def cone(f, c, r, h, role="given"):
    """Base circle at c, apex h above it (below it if h is negative)."""
    oval(f, c, r, role, "aux" if h > 0 else role); a = (c[0], c[1] + h); f.seg((c[0] - r, c[1]), a, role); f.seg((c[0] + r, c[1]), a, role)
def F(name, title, cap, b, w): return Fig(name, title, cap, b, width=w)
S32 = r3 / 2
def cubes(f, cells, o=(0, 0), shade=(), k=1.0):
    """Unit cubes seen from in front and above; hidden parts are left out. x runs down to the right, y down to the left."""
    cells = set(cells); pr = lambda x, y, z: (o[0] + k * (x - y) * S32, o[1] + k * (z - (x + y) / 2)); T = {}
    for (x, y, z) in cells:
        for n, (dx, dy, dz) in enumerate(((0, 0, 1), (1, 0, 0), (0, 1, 0))):
            if (x + dx, y + dy, z + dz) in cells: continue
            q = [[(x, y, z + 1), (x + 1, y, z + 1), (x + 1, y + 1, z + 1), (x, y + 1, z + 1)], [(x + 1, y, z), (x + 1, y + 1, z), (x + 1, y + 1, z + 1), (x + 1, y, z + 1)], [(x, y + 1, z), (x + 1, y + 1, z), (x + 1, y + 1, z + 1), (x, y + 1, z + 1)]][n]
            i = [0, 1][n > 0]                                       # the diagonal along the triangular grid
            for t in ((q[i], q[i + 1], q[(i + 2) % 4]), (q[i], q[(i + 2) % 4], q[(i + 3) % 4])):
                w = [pr(*v) for v in t]
                if max(dist(w[a], w[a - 1]) for a in range(3)) > 1.01 * k: t = None; break
            if t is None: i = 1 - i
            for t in ((q[i], q[i + 1], q[(i + 2) % 4]), (q[i], q[(i + 2) % 4], q[(i + 3) % 4])):
                w = [pr(*v) for v in t]; assert max(dist(w[a], w[a - 1]) for a in range(3)) < 1.01 * k
                key = tuple(round(sum(c[j] for c in w) * 50 / k) for j in (0, 1)); depth = sum(sum(v) for v in t)
                if key not in T or T[key][0] < depth: T[key] = (depth, (x, y, z, n), w)
    E = {}
    for dep, fid, w in T.values():
        if fid[:3] in shade or fid in shade: f.poly(w, "ff")
        for a in range(3):
            e = tuple(sorted((tuple(round(c, 5) for c in w[a]), tuple(round(c, 5) for c in w[a - 1])))); E.setdefault(e, []).append(fid)
    for (a, b), ids in E.items():
        if len(ids) == 1 or ids[0] != ids[1]: f.seg(a, b)
def exposed(cells): c = set(cells); return sum((x + a, y + b, z + d) not in c for x, y, z in c for a, b, d in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)))
def grid(f, cells, s=1, o=(0, 0)):
    E = set()
    for x, y in cells:
        for e in (((x, y), (x + 1, y)), ((x, y + 1), (x + 1, y + 1)), ((x, y), (x, y + 1)), ((x + 1, y), (x + 1, y + 1))): E.add(e)
    for a, b in E: f.seg(add(o, mul(a, s)), add(o, mul(b, s)))
def sector(f, c, r, a1, a2, role="key"): arc(f, c, r, a1, a2, role); f.seg(c, ray(c, a1, r), role); f.seg(c, ray(c, a2, r), role)

# G1.9.1
f = F("parts", "A box with length, width and height marked, and a net of it made of six rectangles", "A box and one of its nets.", (-.4, 9.6, -.6, 4.6), 400); box(f, 2.4, 1.6, 1.5, (0, 0, 1)); f.length((0, 1), (2.4, 1), "a", -1, True); f.length(P((2.4, 0, 1)), P((2.4, 1.6, 1)), "b", -1, True); f.length((0, 1), (0, 2.5), "c", 1, True)
a, b, c = 2.4 * .8, 1.6 * .8, 1.5 * .8; X0 = 5.6
for (x, y, w, h) in ((0, 0, a, b), (0, b, a, c), (0, b + c, a, b), (a, b, b, c), (-b, b, b, c), (0, -c, a, c)): polygon(f, [(X0 + x, 1.1 + y), (X0 + x + w, 1.1 + y), (X0 + x + w, 1.1 + y + h), (X0 + x, 1.1 + y + h)])
keep(f)
f = F("layers", "A box cut into layers of unit cubes, next to a cylinder with a base of area B and height h", "Volume as base area times height.", (-.5, 8.4, -.8, 3.9), 360); a, b, c = 4, 2, 3; box(f, a, b, c)
for k in (1, 2): f.seg(P((0, 0, k)), P((a, 0, k))); f.seg(P((a, 0, k)), P((a, b, k)))
f.length((0, 0), (0, 3), "h", 1, True); cyl(f, (7, .2), 1.1, 3); put(f, (7, .2), "B", italic=True); keep(f)
f = F("cross", "The cross net of a cube with faces 1 to 4 in a column and 5 and 6 beside face 2; faces 1 and 3 and faces 2 and 4 are opposite", "In a straight strip, opposite faces are two apart.", (-.4, 3.4, -.4, 4.4), 190); grid(f, [(1, 0), (1, 1), (1, 2), (1, 3), (0, 2), (2, 2)])
for (x, y), t in {(1, 3): "1", (1, 2): "2", (1, 1): "3", (1, 0): "4", (0, 2): "5", (2, 2): "6"}.items(): put(f, (x + .5, y + .5), t)
keep(f)
f = F("net95", "The staircase net with faces x, A, B, C, D, E", "The strips $xA$, $BC$ and $DE$ of the staircase.", (-.4, 4.4, -.4, 3.4), 230); C95 = {(0, 0): "x", (1, 0): "A", (1, 1): "B", (2, 1): "C", (2, 2): "D", (3, 2): "E"}; grid(f, list(C95))
for (x, y), t in C95.items(): put(f, (x + .5, y + .5), t, italic=True)
keep(f)
f = F("box05", "A box with edges a, b, c", "Top $ab=120$, front $ac=96$, side $bc=80$.", (-.4, 4.9, -.5, 3), 260); box(f, 3.6, 2.4, 2); put(f, P((1.8, 1.2, 2)), "120"); put(f, (1.8, 1), "96"); put(f, P((3.6, 1.2, 1)), "80"); f.length((0, 0), (3.6, 0), "a", -1, True); f.length((3.6, 0), P((3.6, 2.4, 0)), "b", -1, True); f.length((0, 0), (0, 2), "c", 1, True); keep(f)
f = F("jars", "Two jars of the same volume, the second one wider and lower", "The same volume in a wider jar.", (-.2, 7.4, -.6, 4.6), 290); cyl(f, (1.2, 0), 1, 4); cyl(f, (4.9, 0), 1.25, 2.56); assert close(4, 1.25 ** 2 * 2.56); f.length((.2, 0), (.2, 4), "h", 1, True); f.length((3.65, 0), (3.65, 2.56), "?", 1); keep(f)
f = F("prism22", "The folded prism: a right triangle with legs 8 and 6 as base and length 8", "The folded prism.", (-1, 12, -1, 10), 270); B, J, G = (0, 0, 0), (0, 0, 8), (6, 0, 0); 
for u, v in ((B, J), (J, G), (G, B)): s3(f, u, v, "key")
for u in (J, G): s3(f, u, (u[0], 8, u[2]))
s3(f, (6, 8, 0), (0, 8, 8)); s3(f, B, (0, 8, 0), "aux"); s3(f, (0, 8, 0), (0, 8, 8), "aux"); s3(f, (0, 8, 0), (6, 8, 0), "aux"); f.length((0, 0), (0, 8), "8", 1); f.length((0, 0), (6, 0), "6", -1); f.length(P(G), P((6, 8, 0)), "8", -1); keep(f)
f = F("sheet57", "A 10 by 14 sheet with a square of side x cut from each corner", "The dashed rectangle is the bottom of the box.", (-1.5, 15.5, -1.5, 11.5), 360); x = 2; polygon(f, [(x, 0), (14 - x, 0), (14 - x, x), (14, x), (14, 10 - x), (14 - x, 10 - x), (14 - x, 10), (x, 10), (x, 10 - x), (0, 10 - x), (0, x), (x, x)]); polygon(f, [(x, x), (14 - x, x), (14 - x, 10 - x), (x, 10 - x)], "aux"); f.length((x, 0), (x, x), "x", 1, True); f.length((0, x), (x, x), "x", -1, True); f.length((x, x), (12, x), "14 − 2x", 1); f.length((12, x), (12, 8), "10 − 2x", 1); keep(f)
f = F("tank", "The aquarium from the front: water up to 40 and the brick on the bottom", "The brick pushes water up.", (-14, 112, -8, 56), 300); path(f, [(0, 50), (0, 0), (100, 0), (100, 50)]); f.seg((0, 40), (100, 40), "key"); f.poly([(0, 0), (100, 0), (100, 40), (0, 40)]); polygon(f, [(30, 0), (70, 0), (70, 10), (30, 10)], "key2"); f.length((0, 0), (0, 40), "40", 1); f.length((0, 0), (100, 0), "100", -1); keep(f)
f = F("cut90", "A box corner cut off by a slice that meets three edges; the cut is a triangle", "One new triangle at the corner.", (-.4, 5, -.4, 3.8), 230); a, b, c = 3.6, 2.4, 2.4; V = (a, 0, c); q = [(a - .9, 0, c), (a, .9, c), (a, 0, c - .9)]
s3(f, (0, 0, 0), (a, 0, 0)); s3(f, (0, 0, 0), (0, 0, c)); s3(f, (0, 0, c), q[0]); s3(f, q[2], (a, 0, 0)); s3(f, q[1], (a, b, c)); s3(f, (0, 0, c), (0, b, c)); s3(f, (0, b, c), (a, b, c)); s3(f, (a, b, c), (a, b, 0)); s3(f, (a, 0, 0), (a, b, 0))
for u, v in ((0, 1), (1, 2), (2, 0)): s3(f, q[u], q[v], "key")
face(f, *q); keep(f)

# G1.9.2
f = F("thirds", "A cube cut into three equal pyramids that share the vertex O; one of them is marked", "Three equal pyramids with the common vertex $O$.", (-.4, 5, -.5, 4.4), 230); s = 3; box(f, s, s, s); O = (0, 0, 0); far = [(s, 0, 0), (s, s, 0), (s, s, s), (s, 0, s)]
for v in far: s3(f, O, v, "key")
for i in range(4): s3(f, far[i], far[i - 1], "key")
p3(f, O, "O", 215); keep(f)
def pyr(f, a, h, role="given"):
    V = [(0, 0, 0), (a, 0, 0), (a, a, 0), (0, a, 0)]; T = (a / 2, a / 2, h)
    for i in range(4): s3(f, V[i], V[(i + 1) % 4], "aux" if i in (2, 3) else role); s3(f, V[i], T, "aux" if i == 3 else role)
    return V, T, (a / 2, a / 2, 0)
f = F("slant", "A pyramid on a square base with side 6, its height 4 and its slant height 5", "Height $4$, half side $3$, slant height $5$.", (-1, 9.6, -1.2, 6.6), 390); V, T, M = pyr(f, 6, 4); N = (3, 0, 0); assert close(d3(T, N), 5); s3(f, T, M, "key"); s3(f, M, N, "key"); s3(f, T, N, "key"); f.length(P(M), P(T), "4", -1); f.length(P(N), P(M), "3", -1); f.length(P(N), P(T), "5", 1); keep(f)
f = F("conenet", "A cone with radius r and slant height s, and its side unrolled into a sector of radius s with arc 2 pi r", "The side of a cone is a sector.", (-1.8, 7.6, -1.2, 3.6), 370); r_, h_ = 1.2, 2.6; s_ = math.hypot(r_, h_); cone(f, (0, 0), r_, h_); f.seg((0, 0), (r_, 0), "aux"); f.length((0, 0), (r_, 0), "r", 1, True); f.length((r_, 0), (0, h_), "s", -1, True); w = 360 * r_ / s_; c = (4.9, 2.7); sector(f, c, s_, 270 - w / 2, 270 + w / 2); f.length(c, ray(c, 270 - w / 2, s_), "s", -1, True); put(f, ray(c, 270, s_ + .35), "2πr"); keep(f)
f = F("caval", "Side view of a hemisphere of radius r beside a cylinder with a cone taken out, both cut at height t", "At the height $t$ both slices have the area $\\pi(r^2-t^2)$.", (-2.4, 6.6, -.7, 2.6), 380); arc(f, (0, 0), 2, 0, 180); f.seg((-2, 0), (2, 0)); t = 1.1; w = math.sqrt(4 - t * t); f.seg((-w, t), (w, t), "key"); f.seg((0, 0), (0, t), "aux"); f.seg((0, 0), (w, t), "aux"); f.length((0, 0), (0, t), "t", 1, True); f.length((0, 0), (w, t), "r", -1, True)
c = 4.4; polygon(f, [(c - 2, 0), (c + 2, 0), (c + 2, 2), (c - 2, 2)]); f.seg((c, 0), (c - 2, 2)); f.seg((c, 0), (c + 2, 2)); f.seg((c - 2, t), (c - t, t), "key"); f.seg((c + t, t), (c + 2, t), "key"); f.seg((c - t, t), (c + t, t), "aux"); assert close(w * w, 4 - t * t); keep(f)
f = F("cone20", "A cone with slant height 4 and base radius 3", "The rolled-up cone.", (-4, 4, -1.4, 3.4), 280); cone(f, (0, 0), 3, math.sqrt(7)); f.seg((0, 0), (3, 0), "aux"); f.seg((0, 0), (0, math.sqrt(7)), "aux"); f.length((0, 0), (3, 0), "3", 1); f.length((3, 0), (0, math.sqrt(7)), "4", -1); f.length((0, 0), (0, math.sqrt(7)), "h", 1, True); keep(f)
f = F("ice03", "An ice cream cone from the side: a circle of radius r above a triangle with height h", "A ball on a cone with the same diameter.", (-1.6, 1.6, -3.4, 1.4), 190); f.circle((0, 0), 1); f.seg((-1, 0), (0, -3)); f.seg((1, 0), (0, -3)); f.seg((-1, 0), (1, 0), "aux"); f.seg((0, 0), (0, -3), "aux"); f.length((0, 0), (1, 0), "r", 1, True); f.length((0, 0), (0, -3), "h", 1, True); keep(f)
f = F("umd14", "A square pyramid with all edges 1, and the triangle made of a side edge, the height and half a diagonal", "The height ends at the center of the square.", (-.3, 1.7, -.3, 1.2), 380); V, T, M = pyr(f, 1, r2 / 2); assert close(d3(T, V[0]), 1); s3(f, V[1], M, "key"); s3(f, M, T, "key"); s3(f, V[1], T, "key"); f.length(P(M), P(T), "h", 1, True); keep(f)
f = F("corner", "The corner of a box cut off: a tetrahedron with three edges at right angles at A", "At $A$ all angles are right.", (-.6, 4, -.6, 4.6), 200); A, B, C, D = (0, 0, 0), (2, 0, 0), (0, 3, 0), (0, 0, 4); assert close(d3(B, C), math.sqrt(13)) and close(d3(B, D), 2 * r5) and close(d3(C, D), 5); s3(f, A, B, "key"); s3(f, A, C, "aux"); s3(f, A, D, "key"); s3(f, B, C); s3(f, C, D); s3(f, B, D); p3(f, A, "A", 200); p3(f, B, "B", -40); p3(f, C, "C", 20); p3(f, D, "D", 90); f.length((0, 0), (2, 0), "2", -1); f.length((0, 0), (0, 4), "4", 1); keep(f)
f = F("six", "A cube with a point O inside, joined to the four corners of the right face", "The pyramid over the right face, with its apex at $O$.", (-.4, 4.6, -.4, 4.3), 220); s = 3; O = (1, 1.2, .8); R = [(s, 0, 0), (s, s, 0), (s, s, s), (s, 0, s)]; face(f, *R); box(f, s, s, s); [s3(f, O, r, "key") for r in R]; p3(f, O, "O", 180); keep(f)
f = F("oct15", "The octahedron on the centers of the faces of a 4 by 5 by 3 box, cut by its middle rhombus", "Two pyramids on the middle rhombus.", (-.5, 6.8, -.6, 5), 270); a, b, c = 4, 5, 3; box(f, a, b, c, hide="aux"); R = [(a / 2, 0, c / 2), (a, b / 2, c / 2), (a / 2, b, c / 2), (0, b / 2, c / 2)]; T, U = (a / 2, b / 2, c), (a / 2, b / 2, 0)
for i in range(4): s3(f, R[i], R[i - 1], "key2"); s3(f, R[i], T, "key"); s3(f, R[i], U, "key")
face(f, *R); keep(f)
f = F("wedge18", "Half of the box: a wedge with the rectangle BCHE as bottom and the edge FG on top, and the point M in the middle of FG", "The wedge between the plane $BCHE$ and the edge $FG$.", (-.5, 4.2, -.5, 2.9), 270); W = dict(A=(0, 0, 0), B=(3, 0, 0), C=(3, 1.6, 0), D=(0, 1.6, 0), E=(0, 0, 2), F=(3, 0, 2), G=(3, 1.6, 2), H=(0, 1.6, 2)); M = m3(W["F"], W["G"])
for u, v in ("BC", "CH", "HE", "EB"): s3(f, W[u], W[v], "key")
for u, v in ("BF", "FE", "FG", "GH", "CG"): s3(f, W[u], W[v])
for u in "BCHE": s3(f, W[u], M, "aux")
for u, d in dict(B=-60, C=-20, E=180, F=-20, G=60, H=110).items(): p3(f, W[u], u, d)
p3(f, M, "M", 0); keep(f)
f = F("near17", "All points within 3 of a segment AB, from the side: a cylinder with half a ball at each end", "A cylinder and two half balls.", (-3.6, 13.6, -3.5, 3.5), 310); A, B = (0, 0), (10, 0); f.seg((0, 3), (10, 3)); f.seg((0, -3), (10, -3)); arc(f, A, 3, 90, 270); arc(f, B, 3, -90, 90); f.seg((0, -3), (0, 3), "aux"); f.seg((10, -3), (10, 3), "aux"); f.seg(A, B, "key"); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.length((0, 0), (0, 3), "3", -1); keep(f)
f = F("ice13", "A cone with radius 1 and slant height 3 with half a ball on top", "Slant height $3$.", (-1.6, 1.8, -3.2, 1.3), 150); arc(f, (0, 0), 1, 0, 180); f.seg((-1, 0), (0, -2 * r2)); f.seg((1, 0), (0, -2 * r2)); f.seg((-1, 0), (1, 0), "aux"); f.seg((0, 0), (0, -2 * r2), "aux"); f.length((0, 0), (1, 0), "1", 1); f.length((1, 0), (0, -2 * r2), "3", 1); keep(f)
f = F("cay03", "A square pyramid with height h, half a side and the height of a side face", "$h$, half a side and the height of a face.", (-.8, 9.6, -1, 8.4), 330); V, T, M = pyr(f, 6, 6 * 40 / (12 * math.sqrt(10))); N = (3, 0, 0); s3(f, T, M, "key"); s3(f, M, N, "key"); s3(f, T, N, "key"); f.length(P(M), P(T), "h", -1, True); keep(f)

# G1.9.3
f = F("space", "A box with the diagonal of its bottom and its space diagonal, which form a right triangle with a vertical edge", "Two right triangles in a box.", (-.6, 6, -.7, 4), 280); a, b, c = 4, 3, 2.5; box(f, a, b, c); A, B, C, D = (0, 0, 0), (a, 0, 0), (a, b, 0), (a, b, c); s3(f, A, C, "key2"); s3(f, A, D, "key"); p3(f, A, "A", 200); p3(f, B, "B", -60); p3(f, C, "C", -20); p3(f, D, "D", 30); f.length((0, 0), (a, 0), "a", -1, True); f.length(P(B), P(C), "b", -1, True); f.length(P(C), P(D), "c", -1, True); assert close(d3(A, D) ** 2, a * a + b * b + c * c); keep(f)
f = F("nest07", "The section through four opposite corners of the inner cube: a rectangle inside a circle", "The inner cube cut along two parallel face diagonals.", (-1.3, 1.3, -1.3, 1.3), 190); s = 2 / r3; w = s * r2; f.circle((0, 0), 1); polygon(f, [(-w / 2, -s / 2), (w / 2, -s / 2), (w / 2, s / 2), (-w / 2, s / 2)]); f.seg((-w / 2, -s / 2), (w / 2, s / 2), "key"); assert close(math.hypot(w, s), 2); f.length((-w / 2, -s / 2), (w / 2, -s / 2), "s√2", 1); f.length((w / 2, -s / 2), (w / 2, s / 2), "s", 1, True); keep(f)
f = F("balls22", "Two spheres that touch each other and stand on a plane, from the side", "Two of the spheres from the side.", (-7, 24, -1.5, 18), 270); r, R = 6, 8; d = 2 * math.sqrt(r * R); A, B = (0, r), (d, R); assert close(dist(A, B), r + R); f.seg((-7, 0), (d + 9, 0)); f.circle(A, r); f.circle(B, R); f.seg(A, B, "key"); f.seg(A, (0, 0), "aux"); f.seg(B, (d, 0), "aux"); f.seg(A, (d, r), "aux"); f.right((d, r), A, B, 8); f.length((0, 0), A, "r", 1, True); f.length((d, 0), (d, r), "r", -1, True); f.point((0, 0), "P", at=-90); f.point((d, 0), "Q", at=-90); keep(f)
f = F("face03", "A box with the centers of three faces that meet at a corner, joined to a triangle", "The centers of the top, the front and the right face.", (-.5, 5.6, -.5, 4.4), 250); a, b, c = 4, 3, 3; box(f, a, b, c); X, Y, Z = (a / 2, b / 2, c), (a / 2, 0, c / 2), (a, b / 2, c / 2)
for u, v in ((X, Y), (Y, Z), (Z, X)): s3(f, u, v, "key"); assert close(4 * d3(u, v) ** 2, sum((2 * abs(p - q)) ** 2 for p, q in zip(u, v)))
p3(f, X, "X", 90); p3(f, Y, "Y", 200); p3(f, Z, "Z", 0); keep(f)
f = F("eight09", "The centers of the eight spheres are the corners of a cube, and the small sphere sits at the middle of its space diagonal", "The eight centers and the center of the middle sphere.", (-.5, 4.6, -.5, 4.3), 220); s = 3; box(f, s, s, s); A, D = (0, 0, 0), (s, s, s); s3(f, A, D, "key"); M = m3(A, D); f.circle(P(M), .55, "key2"); p3(f, A, "A", 200); p3(f, D, "B", 40); f.dot(P(M)); keep(f)
f = F("pyr19", "The pyramid with side edge 219, and the right triangle made of the height, half a diagonal and a side edge", "The height and half a diagonal.", (-.3, 1.7, -.3, 1.1), 400); V, T, M = pyr(f, 1, 147 / 230); s3(f, V[1], M, "key"); s3(f, M, T, "key"); s3(f, V[1], T, "key"); f.length(P(V[1]), P(T), "219", -1); f.length(P(M), P(T), "h", 1, True); keep(f)
f = F("bees13", "The ways of the two bees during the first steps: one goes north, east, up, the other south, west", "Bee $A$ climbs, and bee $B$ stays on the ground.", (-3.2, 3.6, -2.2, 3.4), 270); a = [(0, 0, 0), (0, 1, 0), (1, 1, 0), (1, 1, 1), (1, 2, 1), (2, 2, 1), (2, 2, 2)]; b = [(0, 0, 0), (0, -1, 0), (-1, -1, 0), (-1, -2, 0), (-2, -2, 0)]
for i in range(6): s3(f, a[i], a[i + 1], "key")
for i in range(4): s3(f, b[i], b[i + 1], "key2")
f.dot(P(a[0])); p3(f, a[6], "A", 60); p3(f, b[4], "B", 200); f.tag(P(a[0]), "S", at=150); keep(f)
S_, Mm = (0, 0, 0), None; HM = 45; f = F("fold11", "The two corners of the sheet folded up to the point S above H on the middle line MN", "$SM=60$, $SN=20\\sqrt7$ and $MN=80$.", (-70, 175, -20, 80), 330); hh = math.sqrt(3600 - HM * HM); M, N, H, Sx = (0, 0, 0), (80, 0, 0), (45, 0, 0), (45, 0, hh); D, C = (80, -60, 0), (80, 60, 0); assert close(d3(Sx, D), 80) and close(d3(Sx, M), 60)
for u, v in ((M, D), (D, C), (Sx, D), (Sx, M)): s3(f, u, v)
s3(f, M, C, "aux"); s3(f, Sx, C); s3(f, M, N, "key"); s3(f, Sx, H, "key"); s3(f, Sx, N, "key"); p3(f, M, "M", 180); p3(f, N, "N", 0); p3(f, H, "H", -100); p3(f, Sx, "S", 90); p3(f, D, "D", -120); p3(f, C, "C", 30); keep(f)
f = F("ang08", "A cube with a face diagonal and a space diagonal from the vertex A", "Edge, face diagonal and space diagonal from one corner.", (-.5, 4.6, -.5, 4.3), 220); s = 3; box(f, s, s, s); A = (0, 0, 0); s3(f, A, (s, 0, s), "key2"); s3(f, A, (s, s, s), "key"); s3(f, (s, 0, s), (s, s, s), "key2"); p3(f, A, "A", 200); p3(f, (s, 0, s), "B", -20); p3(f, (s, s, s), "C", 40); keep(f)

# G1.9.4
def cube(f, s, names="", dirs=None):
    box(f, s, s, s); V = dict(zip("ABCDEFGH", [(0, 0, 0), (s, 0, 0), (s, s, 0), (0, s, 0), (0, 0, s), (s, 0, s), (s, s, s), (0, s, s)])); return V
D8 = dict(A=215, B=-45, C=-10, D=150, E=180, F=-30, G=45, H=110)
f = F("sec3", "A cube with edge 4 cut through P on AB, Q on AD and the vertex E; the section is a triangle", "The section $PQE$.", (-.7, 6.3, -.8, 5.9), 260); V = cube(f, 4); p, q_, e = (2, 0, 0), (0, 2, 0), V["E"]; face(f, p, q_, e)
for u, v in ((p, q_), (q_, e), (e, p)): s3(f, u, v, "key")
for n in "ABCDEFGH": p3(f, V[n], n, D8[n])
p3(f, p, "P", -90); p3(f, q_, "Q", 0); assert close(d3(p, q_), 2 * r2) and close(d3(p, e), 2 * r5); keep(f)
f = F("pent", "A cube with edge 6 cut through the midpoints P of AB and Q of AD and the vertex G; the section is a pentagon PRGTQ", "The line $PQ$ meets the lines $CB$ and $CD$ at $X$ and $Y$.", (-4.6, 13, -2.6, 8.8), 330); V = cube(f, 6); p, q_, g_ = (3, 0, 0), (0, 3, 0), V["G"]; X, Y = (6, -3, 0), (-3, 6, 0); R, T = (6, 0, 2), (0, 6, 2)
n = [(q_[1] - p[1]) * (g_[2] - p[2]) - (q_[2] - p[2]) * (g_[1] - p[1]), (q_[2] - p[2]) * (g_[0] - p[0]) - (q_[0] - p[0]) * (g_[2] - p[2]), (q_[0] - p[0]) * (g_[1] - p[1]) - (q_[1] - p[1]) * (g_[0] - p[0])]
for z in (X, Y, R, T): assert close(sum(a * (b - c) for a, b, c in zip(n, z, p)), 0)
five = [p, R, g_, T, q_]; face(f, *five)
for i in range(5): s3(f, five[i], five[i - 1], "key")
for u, v in ((p, X), (V["B"], X), (R, X), (q_, Y), (V["D"], Y), (T, Y)): s3(f, u, v, "aux")
for m, z, d in (("A", V["A"], 215), ("B", V["B"], -20), ("C", V["C"], -10), ("G", g_, 45), ("P", p, -100), ("Q", q_, 150), ("R", R, 0), ("T", T, 100), ("X", X, -60), ("Y", Y, 180), ("D", V["D"], -75)): p3(f, z, m, d)
keep(f)
f = F("hexa05", "A cube cut through the midpoints of six edges; the section is a regular hexagon", "The section is a regular hexagon.", (-.6, 6.2, -.6, 5.8), 230); V = cube(f, 4); six = [(2, 0, 0), (4, 2, 0), (4, 4, 2), (2, 4, 4), (0, 2, 4), (0, 0, 2)]; face(f, *six)
for i in range(6): s3(f, six[i], six[i - 1], "key"); assert close(d3(six[i], six[i - 1]), 2 * r2) and close(d3(six[i], (2, 2, 2)), 2 * r2)
keep(f)
f = F("shadow", "The cube seen along a space diagonal: a regular hexagon with the triangle of three face diagonals", "The view from above. The triangle has side $8\\sqrt2$.", (-1.2, 1.2, -1.2, 1.2), 200); H = [deg(90 + 60 * i) for i in range(6)]; polygon(f, H)
for i in (0, 2, 4): f.seg((0, 0), H[i + 1])
polygon(f, [H[1], H[3], H[5]], "key"); f.length(H[1], H[5], "8√2", 1); keep(f)
f = F("cyl01", "Section through the axis: a rectangle with width 2r and height 2r inside a triangle with base 10 and height 12", "The section through the axis.", (-6.4, 6.4, -1, 12.8), 290); r = 30 / 11; A, B, C = (0, 12), (-5, 0), (5, 0); polygon(f, [A, B, C]); polygon(f, [(-r, 0), (r, 0), (r, 2 * r), (-r, 2 * r)], "key"); assert close(12 * (1 - r / 5), 2 * r); f.seg(A, (0, 0), "aux"); f.length((0, 0), (5, 0), "5", -1); f.length((0, 2 * r), (r, 2 * r), "r", 1, True); f.point(A, "A", at=90); f.point((0, 2 * r), "D", at=135); f.point((0, 0), "M", at=-90); keep(f)
f = F("tank55", "A circle of radius 3 with a chord of length 4 at distance square root of 5 from the center", "The cross-section of the tank, with the lower position of the oil.", (-3.5, 3.5, -3.4, 3.4), 200); f.circle((0, 0), 3); f.seg((-2, -r5), (2, -r5), "key"); f.seg((0, 0), (0, -r5), "aux"); f.seg((0, 0), (2, -r5), "aux"); f.right((0, -r5), (0, 0), (2, -r5), 8); f.dot((0, 0)); f.length((0, 0), (2, -r5), "3", 1); f.length((0, -r5), (2, -r5), "2", -1); keep(f)
f = F("tank08", "A circle of radius 4 with the part below a chord at distance 2 from the center shaded", "The water is a segment of the circle.", (-4.5, 4.5, -4.5, 4.5), 200); f.circle((0, 0), 4); w = 2 * r3; f.poly([ray((0, 0), 210 + 2 * i, 4) for i in range(61)]); f.seg((-w, -2), (w, -2), "key"); f.seg((0, 0), (-w, -2), "aux"); f.seg((0, 0), (w, -2), "aux"); f.seg((0, 0), (0, -2), "aux"); f.dot((0, 0)); f.length((0, 0), (w, -2), "4", 1); f.length((0, 0), (0, -2), "2", -1); keep(f)
f = F("insph", "Section through the axis of a cone with height 4 and radius 3: the inscribed circle of a triangle with sides 5, 5, 6", "The sphere becomes the incircle.", (-3.8, 3.8, -.8, 4.6), 230); polygon(f, [(0, 4), (-3, 0), (3, 0)]); f.circle((0, 1.5), 1.5, "key"); f.seg((0, 4), (0, 0), "aux"); assert close(12, 1.5 * 8); f.length((0, 0), (3, 0), "3", -1); f.length((3, 0), (0, 4), "5", -1); keep(f)
f = F("scoop", "Section of a cone with opening radius 5 and height 10 and a circle centered at the middle of the opening", "Half of the scoop is below the opening.", (-5.8, 5.8, -10.6, 5), 240); r = 2 * r5; f.seg((-5, 0), (5, 0), "aux"); f.seg((-5, 0), (0, -10)); f.seg((5, 0), (0, -10)); f.circle((0, 0), r, "key"); h = foot((0, 0), (5, 0), (0, -10)); assert close(norm(h), r); f.seg((0, 0), h, "key2"); f.seg((0, 0), (0, -10), "aux"); f.right(h, (0, 0), (5, 0), 8); f.length((0, 0), (0, -10), "10", 1); f.dot((0, 0)); keep(f)
f = F("cubecone", "Section through the axis of the cone and a diagonal of the cube's base: a rectangle s root 2 wide and s high in a triangle", "Cut along a diagonal of the bottom face.", (-1.3, 1.3, -.25, 2.2), 190); s = 2 * (r2 - 1); w = s / r2; polygon(f, [(0, 2), (-1, 0), (1, 0)]); polygon(f, [(-w, 0), (w, 0), (w, s), (-w, s)], "key"); assert close(1 - s / 2, w); f.length((-w, 0), (w, 0), "s√2", -1); f.length((-w, 0), (-w, s), "s", -1, True); keep(f)
f = F("insc18", "Section of the sphere of radius 6 with the inscribed cone: center O, a base chord of half length 3", "The section through the axis.", (-6.8, 6.8, -6.8, 6.8), 250); z = -3 * r3; f.circle((0, 0), 6); A, B, C = (0, 6), (-3, z), (3, z); polygon(f, [A, B, C], "key"); f.seg(A, (0, z), "aux"); f.seg((0, 0), C, "aux"); f.point((0, 0), "O", at=180); f.length((0, 0), C, "6", 1); f.length((0, z), C, "3", 1); assert close(norm(C), 6); keep(f)
f = F("mid12", "The tetrahedron with legs 1, 2, 3 at A and the rectangle EFGH of midpoints", "$EF\\parallel DA\\parallel HG$ and $FG\\parallel BC\\parallel EH$.", (-.6, 3.2, -.6, 3.6), 230); A, B, C, D = (0, 0, 0), (2, 0, 0), (0, 3, 0), (0, 0, 3); E_, F_, G_, H_ = m3(B, D), m3(A, B), m3(A, C), m3(D, C); s3(f, A, B); s3(f, A, D); s3(f, A, C, "aux"); s3(f, B, C); s3(f, B, D); s3(f, C, D); m = [E_, F_, G_, H_]; face(f, *m)
for i in range(4): s3(f, m[i], m[i - 1], "key")
for n, z, d in (("A", A, 210), ("B", B, -45), ("C", C, 10), ("D", D, 90), ("E", E_, 20), ("F", F_, -90), ("G", G_, 160), ("H", H_, 40)): p3(f, z, n, d)
keep(f)
f = F("oct35", "An octahedron with the midpoints M and N of two edges that share no vertex", "Half diagonals $OA$, $OB$ and $OD$ at right angles.", (-3.9, 3.9, -3.3, 3.3), 250); u = 2 * r2; A, C, D, F_, B, E_ = (-u, 0, 0), (u, 0, 0), (0, -u, 0), (0, u, 0), (0, 0, u), (0, 0, -u); M, N = m3(A, B), m3(D, E_); assert close(d3(A, B), 4) and close(d3(M, N), 2 * r3)
for z in (A, C, D): s3(f, z, B); s3(f, z, E_)
s3(f, A, D); s3(f, D, C)
for z in (A, C, B, E_): s3(f, z, F_, "aux")
s3(f, M, N, "key")
for n, z, d in (("A", A, 180), ("B", B, 90), ("C", C, 0), ("D", D, -20), ("E", E_, -90), ("F", F_, 30), ("M", M, 140), ("N", N, -10)): p3(f, z, n, d)
keep(f)
f = F("oct21", "The octahedron cut halfway between two opposite faces; the section is a regular hexagon through six midpoints", "The section passes through six midpoints.", (-3.9, 3.9, -3.3, 3.3), 250); W = dict(a=(-u, 0, 0), c=(u, 0, 0), d=(0, -u, 0), f=(0, u, 0), b=(0, 0, u), e=(0, 0, -u))
for i, j, ro in (("a", "b", "given"), ("c", "b", "given"), ("d", "b", "given"), ("a", "e", "given"), ("c", "e", "given"), ("d", "e", "given"), ("a", "d", "given"), ("d", "c", "given"), ("a", "f", "aux"), ("c", "f", "aux"), ("b", "f", "aux"), ("e", "f", "aux")): s3(f, W[i], W[j], ro)
six = [m3(W[i], W[j]) for i, j in ("ab", "bd", "dc", "ce", "ef", "fa")]; assert all(close(d3(six[i], six[i - 1]), 2) for i in range(6)) and all(close(d3(z, (0, 0, 0)), 2) for z in six); face(f, *six)
for i in range(6): s3(f, six[i], six[i - 1], "key")
keep(f)
f = F("pyr18", "The pyramid with vertex E above A, and the triangle PQR", "$P$ and $Q$ at height $2$, $R$ at height $4$.", (-.9, 5.3, -.9, 6.8), 230); A, B, C, D, E_ = (0, 0, 0), (3, 0, 0), (3, 3, 0), (0, 3, 0), (0, 0, 6); p, q_, R = m3(B, E_, 1 / 3), m3(D, E_, 1 / 3), m3(C, E_, 2 / 3); assert close(d3(p, q_), 2 * r2) and close(d3(p, R), d3(q_, R)); face(f, p, q_, R)
for i, j, ro in ((A, B, "given"), (B, C, "given"), (C, D, "aux"), (D, A, "aux"), (A, E_, "given"), (B, E_, "given"), (C, E_, "given"), (D, E_, "aux")): s3(f, i, j, ro)
for i, j in ((p, q_), (q_, R), (R, p)): s3(f, i, j, "key")
for n, z, d in (("A", A, 210), ("B", B, -45), ("C", C, 0), ("D", D, 20), ("E", E_, 90), ("P", p, -140), ("Q", q_, 170), ("R", R, 40)): p3(f, z, n, d)
keep(f)
f = F("pris25", "The prism with the lines A'C and AN crossing at K in the face ACC'A'", "$K$ is where $AN$ meets $A'C$.", (-1, 13.4, -1.2, 9.6), 290); A, C, B = (0, 0, 0), (10, 0, 0), (5, 7.4, 0); up = lambda z: (z[0], z[1], 6); A1, C1, B1 = up(A), up(C), up(B); M, N = m3(A, B, 5 / 9), m3(A1, C1, .8); K_ = m3(A1, C, 4 / 9); assert close(d3(K_, m3(A, N, 5 / 9)), 0)
for i, j, ro in ((A, C, "given"), (A, B, "aux"), (B, C, "aux"), (A, A1, "given"), (C, C1, "given"), (B, B1, "aux"), (A1, C1, "given"), (A1, B1, "given"), (B1, C1, "given")): s3(f, i, j, ro)
s3(f, A1, C, "key"); s3(f, A, N, "key"); s3(f, M, K_, "key2"); s3(f, B, N, "key2")
for n, z, d in (("A", A, 200), ("C", C, -20), ("B", B, 0), ("A′", A1, 180), ("C′", C1, 0), ("M", M, 100), ("N", N, 90), ("K", K_, -80)): p3(f, z, n, d)
keep(f)

# G1.9.5
f = F("scale", "Cubes with edges 1, 2 and 3 built from unit cubes", "Edges $1$, $2$, $3$; volumes $1$, $8$, $27$.", (-1.2, 10.4, -3.3, 3.3), 380); cubes(f, [(0, 0, 0)], (0, -.5)); cubes(f, [(x, y, z) for x in range(2) for y in range(2) for z in range(2)], (3, 0)); cubes(f, [(x, y, z) for x in range(3) for y in range(3) for z in range(3)], (7.4, 0)); keep(f)
f = F("trap25", "Side view of the container with its sides extended to a point: widths 1, 2, 3 at equal steps", "Widths $1$, $2$, $3$ at equal steps from the tip.", (-2, 2, -.4, 3.3), 230); f.seg((-.5, 1), (-1.5, 3), "key"); f.seg((.5, 1), (1.5, 3), "key"); f.seg((-.5, 1), (.5, 1), "key"); f.seg((-1, 2), (1, 2), "aux"); f.seg((-1.5, 3), (1.5, 3)); f.seg((-.5, 1), (0, 0), "aux"); f.seg((.5, 1), (0, 0), "aux"); put(f, (0, 1.25), "1"); put(f, (0, 2.25), "2"); put(f, (0, 2.7), "3"); keep(f)
f = F("silo", "A cylinder with radius 3 and height 5 with a cone of height h on top", "A cylinder with a cone on top.", (-4.4, 4.4, -1.3, 9.6), 230); oval(f, (0, 0), 3); f.seg((-3, 0), (-3, 5)); f.seg((3, 0), (3, 5)); oval(f, (0, 5), 3); f.seg((-3, 5), (0, 9)); f.seg((3, 5), (0, 9)); f.seg((0, 5), (0, 9), "aux"); f.length((3, 0), (3, 5), "5", -1); f.length((0, 5), (0, 9), "h", -1, True); f.seg((0, 0), (3, 0), "aux"); f.length((0, 0), (3, 0), "3", 1); keep(f)
f = F("slices", "A cone cut by two planes at one third and two thirds of its height", "Three similar cones with the common tip.", (-3.6, 3.6, -1, 5), 200); cone(f, (0, 0), 3, 4.5); oval(f, (0, 1.5), 2, "key"); oval(f, (0, 3), 1, "key"); keep(f)
f = F("lamp", "Light from the center of the lamp in side view: radius 7 after 24, and radius 21 after 72", "Two similar triangles.", (-24, 24, -5, 52), 210); k = .6; L = (0, 72 * k); f.seg((-7, 48 * k), (-7, 80 * k)); f.seg((7, 48 * k), (7, 80 * k)); f.seg(L, (-21, 0), "key"); f.seg(L, (21, 0), "key"); f.seg((-23, 0), (23, 0)); f.seg(L, (0, 0), "aux"); f.seg((-7, 48 * k), (7, 48 * k), "aux"); f.point(L, "L", at=90); f.length((0, 48 * k), (7, 48 * k), "7", -1); f.length((0, 0), (21, 0), "?", -1); keep(f)
f = F("cones13", "Section through the axis of the cone with the two spheres of radii r and 2r", "The section through the axis.", (-3.4, 3.4, -.8, 8.5), 250); w = 2 * r2; f.seg((0, 0), (-w, 8)); f.seg((0, 0), (w, 8)); f.seg((-w, 8), (w, 8)); f.circle((0, 3), 1, "key"); f.circle((0, 6), 2, "key"); h1, h2 = foot((0, 3), (0, 0), (w, 8)), foot((0, 6), (0, 0), (w, 8)); assert close(dist(h1, (0, 3)), 1) and close(dist(h2, (0, 6)), 2); f.seg((0, 0), (0, 6), "aux"); f.seg((0, 3), h1, "key2"); f.seg((0, 6), h2, "key2"); f.point((0, 3), "P", at=180); f.point((0, 6), "Q", at=180); f.point((0, 0), "V", at=-90); keep(f)
f = F("dual", "A tetrahedron with G, the center of a face, at two thirds of the way from a vertex to the midpoint of the opposite side", "$E$ and $F$ are two thirds of the way from $A$ to $M$ and $N$.", (-.6, 7, -.6, 6), 260); B, C, D = (0, 0, 0), (6, 0, 0), (3, 3 * r3, 0); G = (3, r3, 0); A = (3, r3, 2 * math.sqrt(6)); assert close(d3(A, B), 6); M, N = m3(B, C), m3(C, D); E_, F_ = m3(A, M, 2 / 3), m3(A, N, 2 / 3); assert close(d3(E_, F_), 2)
for i, j, ro in ((B, C, "given"), (C, D, "given"), (B, D, "aux"), (A, B, "given"), (A, C, "given"), (A, D, "given")): s3(f, i, j, ro)
s3(f, A, M, "aux"); s3(f, A, N, "aux"); s3(f, M, N, "key2"); s3(f, E_, F_, "key")
for n, z, d in (("A", A, 90), ("B", B, 200), ("C", C, -30), ("D", D, 10), ("M", M, -90), ("N", N, -10), ("E", E_, 180), ("F", F_, 20)): p3(f, z, n, d)
keep(f)
f = F("cut00", "The two halves of the cube cut by the slanted plane: in each half one piece is a frustum", "The slanted plane in the cube, with the middle level.", (-.6, 6.2, -.6, 5.8), 250); V = cube(f, 4); six = [(2, 0, 0), (4, 2, 0), (4, 4, 2), (2, 4, 4), (0, 2, 4), (0, 0, 2)]
for i in range(6): s3(f, six[i], six[i - 1], "key")
lev = [(0, 0, 2), (4, 0, 2), (4, 4, 2), (0, 4, 2)]
for i in range(4): s3(f, lev[i], lev[i - 1], "key2")
s3(f, (0, 0, 2), (4, 4, 2), "aux"); keep(f)

# G1.9.6
f = F("nets", "Two nets of a 3 by 4 by 5 box: beside the straight path the rectangles are 7 by 5 and 8 by 4", "The front with the top, and the front with the right side.", (-.8, 16.2, -1, 8), 400)
def rect(f, x, y, w, h, role="given"): polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], role)
rect(f, 0, 0, 5, 4); rect(f, 0, 4, 5, 3); f.seg((0, 0), (5, 7), "key"); f.point((0, 0), "A", at=215); f.point((5, 7), "G", at=40); f.length((0, 0), (5, 0), "5", -1); f.length((5, 0), (5, 4), "4", -1); f.length((5, 4), (5, 7), "3", -1)
rect(f, 7.2, 1.2, 5, 4); rect(f, 12.2, 1.2, 3, 4); f.seg((7.2, 1.2), (15.2, 5.2), "key"); f.point((7.2, 1.2), "A", at=215); f.point((15.2, 5.2), "G", at=40); f.length((7.2, 1.2), (12.2, 1.2), "5", -1); f.length((12.2, 1.2), (15.2, 1.2), "3", -1); f.length((15.2, 1.2), (15.2, 5.2), "4", -1); keep(f)
f = F("box345", "The box 5 by 3 by 4 with A at the front bottom left and G at the back top right", "From $A$ to $G$ on the surface.", (-.8, 7.4, -.9, 5.8), 250); box(f, 5, 3, 4); s3(f, (0, 0, 0), (5 * 4 / 7, 0, 4), "key"); s3(f, (5 * 4 / 7, 0, 4), (5, 3, 4), "key"); p3(f, (0, 0, 0), "A", 200); p3(f, (5, 3, 4), "G", 40); f.length((0, 0), (5, 0), "5", -1); f.length((5, 0), P((5, 3, 0)), "3", -1); f.length((0, 0), (0, 4), "4", 1); keep(f)
f = F("hat19", "The unrolled hat: a sector of radius 3 and 240 degrees, with a segment between points 120 degrees apart", "The unrolled hat.", (-3.6, 3.6, -3.6, 2.4), 230); O = (0, 0); sector(f, O, 3, 150, 390); A, B = ray(O, 150, 3), ray(O, 270, 3); f.seg(A, B, "key2"); f.seg(O, B, "aux"); assert close(dist(A, B), 3 * r3); f.point(A, "A", at=150); f.point(B, "B", at=-90); f.point(O, "V", at=90); f.length(O, B, "3", 1); mark(f, O, A, B, "120°"); keep(f)
f = F("tet01", "Two faces of the tetrahedron unfolded into a rhombus with the midpoints M and N of opposite sides", "Two faces side by side.", (-.4, 1.9, -.35, 1.2), 230); A, B, C, D = (0, 0), (1, 0), (.5, r3 / 2), (1.5, r3 / 2); polygon(f, [A, B, D, C]); f.seg(B, C, "aux"); M, N = lerp(A, C, .5), lerp(B, D, .5); assert close(dist(M, N), 1); f.seg(M, N, "key"); f.point(M, "M", at=180); f.point(N, "N", at=0); keep(f)
f = F("can20", "The side of the can unrolled into a square with side 2 pi and its diagonal", "The unrolled side.", (-1.5, 7.8, -1.5, 7), 190); w = 2 * math.pi; rect(f, 0, 0, w, w); f.seg((0, 0), (w, w), "key"); f.length((0, 0), (w, 0), "2π", -1); f.length((w, 0), (w, w), "2π", -1); keep(f)
f = F("tower13", "The staircase unrolled: a right triangle with legs 20 pi and 25", "The unrolled staircase.", (-6, 78, -10, 34), 290); w = 20 * math.pi; polygon(f, [(0, 0), (w, 0), (w, 25)]); f.seg((0, 0), (w, 25), "key"); f.right((w, 0), (0, 0), (w, 25), 8); f.length((0, 0), (w, 0), "20π", -1); f.length((w, 0), (w, 25), "25", -1); keep(f)
f = F("cube13", "Top, right and front face of the cube unfolded around the right face, with the straight segment from M to N", "Top and front face, joined to the right face.", (-2, 27, -3, 26), 270); a = 12; rect(f, 0, 0, a, a); rect(f, 0, a, a, a); rect(f, a, 0, a, a); M, N = (0, 18), (15, 0); assert close(dist(M, N), math.sqrt(549)); f.seg(M, N, "key"); f.point(M, "M", at=180); f.point(N, "N", at=-90); put(f, (6, 21), "top"); put(f, (4, 4), "right"); put(f, (20, 8), "front"); keep(f)
f = F("step14", "The faces of the steps unfolded into a strip 4 high, with a segment 3 across and 4 up", "Four faces, one above the other.", (-.7, 6.7, -.8, 4.7), 260)
for k in range(5): f.seg((0, k), (6, k))
f.seg((0, 0), (0, 4)); f.seg((6, 0), (6, 4)); f.seg((0, 0), (3, 4), "key"); f.point((0, 0), "A", at=215); f.point((3, 4), "B", at=80); f.length((6, 0), (6, 4), "4", -1); keep(f)
f = F("oct24", "Two faces of the octahedron that share an edge, unfolded into a rhombus", "Two faces side by side.", (-1.5, 1.5, -2.1, 2.1), 170); A, B, C, D = (0, r3), (-1, 0), (0, -r3), (1, 0); polygon(f, [A, B, C, D]); f.seg(B, D, "aux"); f.seg(A, C, "key"); f.point(A, "A", at=90); f.point(C, "C", at=-90); f.length(A, D, "2", 1); keep(f)
f = F("cone15", "The unrolled cone: a sector of radius 1 and 270 degrees with a segment between points 135 degrees apart", "The unrolled cone.", (-1.3, 1.3, -1.3, 1.3), 200); sector(f, O, 1, 0, 270); A, B = ray(O, 0, 1), ray(O, 135, 1); f.seg(A, B, "key2"); f.seg(O, B, "aux"); assert close(dist(A, B) ** 2, 2 + r2); f.point(A, "P", at=0); f.point(B, "Q", at=135); mark(f, O, A, B, "135°", r=18); keep(f)
f = F("stripe", "One half of the unrolled silo with the stripe as a parallelogram with horizontal width 3", "One turn of the stripe, unrolled.", (-4, 34, -2, 22), 270); w, h = 24, 16; rect(f, 0, 0, w, h, "aux"); polygon(f, [(0, 0), (3, 0), (w + 3, h), (w, h)], "key"); f.poly([(0, 0), (3, 0), (w + 3, h), (w, h)]); f.length((0, 0), (3, 0), "3", -1); f.length((0, 0), (0, h), "40", 1); keep(f)
f = F("wind05", "The unrolled cylinder twice: one turn down by 4, then one turn down by 2", "Each turn is one copy of the unrolled side.", (-1.5, 14, -1, 7), 340); w = 2 * math.pi; rect(f, 0, 0, w, 6); rect(f, w, 0, w, 6); f.seg((0, 6), (w, 2), "key"); f.seg((w, 2), (2 * w, 0), "key"); f.dot((0, 6)); f.dot((w, 2)); f.dot((2 * w, 0)); f.length((0, 0), (w, 0), "4π", 1); f.length((0, 0), (0, 6), "6", 1); f.length((w, 0), (w, 2), "2", 1); keep(f)
f = F("fan16", "Two neighboring parts of the unrolled cone: the segment P1P3 crosses AP2 at its midpoint", "$P_1P_3$ halves $AP_2$.", (-1.2, 1.2, -1.25, .3), 230); sector(f, O, 1, 210, 330); A, B, C = ray(O, 210, 1), ray(O, 270, 1), ray(O, 330, 1); f.seg(O, B, "aux"); f.seg(A, C, "key2"); assert close(dist(lerp(A, C, .5), lerp(O, B, .5)), 0); f.point(O, "A", at=90); f.point(A, "P₁", at=200); f.point(B, "P₂", at=-90); f.point(C, "P₃", at=-20); keep(f)
f = F("wrap18", "The sheet with the base of the box in the middle; its half diagonal is w/2 + h + w/2", "Half a diagonal of the sheet: $\\tfrac w2$, then $h$, then $\\tfrac w2$.", (-3.2, 3.2, -3.2, 3.2), 230); w, h = 1.7, 1.0; L = w / 2 + h + w / 2; c = L / r2; rect(f, -c, -c, 2 * c, 2 * c); q = w / r2; polygon(f, [(q, 0), (0, q), (-q, 0), (0, -q)], "key"); f.seg((0, 0), (c, c), "key2"); m, n = mul((1, 1), w / 2 / r2), mul((1, 1), (w / 2 + h) / r2); f.dot(m); f.dot(n); f.dot((0, 0)); f.dot((c, c)); f.length(m, n, "h", 1, True); keep(f)

# G1.9.7
L4 = [(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 1, 0), (0, 0, 1)]; assert exposed([(0, 0, 0), (1, 0, 0), (2, 0, 0)]) == 14 and exposed(L4) == 30 - 8
f = F("stack", "Three cubes in a row, and five cubes in a corner arrangement", "Three cubes with $14$ free faces, and five cubes with $22$.", (-1.1, 8, -2.7, 2.2), 330); cubes(f, [(0, 0, 0), (1, 0, 0), (2, 0, 0)], (0, .5)); cubes(f, L4, (5.3, .3)); keep(f)
n3 = [(x, y, z) for x in range(3) for y in range(3) for z in range(3)]
f = F("paint", "A 3 by 3 by 3 cube with its corner cubes shaded and the face centers marked", "Corners with three painted faces are shaded.", (-3, 3, -3.4, 3.4), 220); cubes(f, n3, shade={c for c in n3 if all(v in (0, 2) for v in c)}); keep(f)
f = F("noc97", "The 3 by 3 by 3 cube without its corner cubes", "Three faces lost, three faces gained at each corner.", (-3, 3, -3.4, 3.4), 220); q = [c for c in n3 if not all(v in (0, 2) for v in c)]; assert exposed(q) == 54; cubes(f, q); keep(f)
f = F("pyr89", "A pyramid of 14 cubes in three square layers of 1, 4 and 9 cubes", "Layers of $1$, $4$ and $9$ cubes.", (-3, 3, -3.4, 3.4), 220); q = [(x, y, z) for z in range(3) for x in range(3 - z) for y in range(3 - z)]; assert len(q) == 14 and exposed(q) - 9 == 33; cubes(f, q); keep(f)
f = F("views03", "Four cubes that have the front view and the side view of the problem", "Four cubes are enough.", (-2, 2, -2.4, 2), 170); V4 = [(0, 0, 0), (0, 0, 1), (1, 0, 0), (0, 1, 0)]; cubes(f, V4, (0, 0)); keep(f)
f = F("tun20", "A 5 by 5 by 5 cube with a hole in the middle of each face", "A tunnel through the middle of each face.", (-4.8, 4.8, -5.4, 5.4), 260); q = [(x, y, z) for x in range(5) for y in range(5) for z in range(5) if sum(v == 2 for v in (x, y, z)) < 2]; assert exposed(q) == 192; cubes(f, q); keep(f)
f = F("two00", "A small cube glued to the top of a large one", "Only the sides of the small cube are new.", (-.4, 3.4, -.4, 4.2), 170); box(f, 2, 2, 2)
o = (.5, .5, 2)
for i, j in (((0, 0, 0), (1, 0, 0)), ((1, 0, 0), (1, 1, 0)), ((0, 0, 1), (1, 0, 1)), ((1, 0, 1), (1, 1, 1)), ((1, 1, 1), (0, 1, 1)), ((0, 1, 1), (0, 0, 1)), ((0, 0, 0), (0, 0, 1)), ((1, 0, 0), (1, 0, 1)), ((1, 1, 0), (1, 1, 1))): s3(f, add3(i, o), add3(j, o), "key")
keep(f)

# Review and Challenge
f = F("leash", "Top face of the cube with center P and the four side faces unfolded; the part within distance 2 of P", "The unfolded cube with the circle of radius $2$ around the post.", (-3.3, 3.3, -3.3, 3.3), 240); rect(f, -1, -1, 2, 2, "key")
for (x, y) in ((1, -1), (-3, -1), (-1, 1), (-1, -3)): rect(f, x, y, 2, 2)
f.circle((0, 0), 2, "aux"); arc(f, (0, 0), 2, 60, 120, "key2"); f.seg((0, 0), (1, r3), "aux"); f.seg((0, 0), (-1, r3), "aux"); f.point((0, 0), "P", at=-90); f.length((0, 0), (1, r3), "2", -1); keep(f)
f = F("inner26", "Section of one box: the wood is 1 thick, the inside is a minus 1 deep and b minus 2 wide", "One box cut parallel to its open edge.", (-1.4, 9.4, -1.4, 7.4), 240); path(f, [(0, 6), (0, 0), (8, 0), (8, 6), (7, 6), (7, 1), (1, 1), (1, 6), (0, 6)]); f.length((0, 0), (0, 6), "a", 1, True); f.length((0, 0), (8, 0), "b", -1, True); f.length((1, 1), (7, 1), "b − 2", 1); f.length((1, 1), (1, 6), "a − 1", -1); keep(f)
f = F("proj17", "The cube seen along the diagonal AC of its bottom: a rectangle with A in the middle of the lower side, and the triangle to the two upper corners", "The view along $AC$.", (-.95, .95, -.25, 1.25), 230); w = r2 / 2; rect(f, -w, 0, 2 * w, 1); f.seg((0, 0), (0, 1), "aux"); polygon(f, [(0, 0), (-w, 1), (w, 1)], "key"); f.point((0, 0), "A, C", at=-90); f.point((-w, 1), "P", at=120); f.point((w, 1), "Q", at=60); f.length((-w, 0), (-w, 1), "1", 1); keep(f)
f = F("cay20", "The tetrahedron with three right angles at G, and K the midpoint of FM", "$K$ is the midpoint of $FM$.", (-.5, 4.2, -.6, 3), 260); G, F_, M, Pp = (0, 0, 0), (2.6, 0, 0), (0, 2.6, 0), (0, 0, 2.6 / r2); K_ = m3(F_, M); assert close(d3(G, K_), d3(G, Pp))
for i, j, ro in ((G, F_, "given"), (G, M, "aux"), (G, Pp, "given"), (F_, M, "given"), (Pp, F_, "given"), (Pp, M, "given")): s3(f, i, j, ro)
s3(f, G, K_, "key"); s3(f, Pp, K_, "key"); s3(f, G, m3(Pp, K_), "key2")
for n, z, d in (("G", G, 200), ("F", F_, -45), ("M", M, 20), ("P", Pp, 90), ("K", K_, -10)): p3(f, z, n, d)
keep(f)
f = F("cones06", "Vertical section through the common axis and the axis of one cone, with the center O of the sphere", "The section through the axis of one cone.", (-20, 118, -10, 128), 260); D_ = 100 / r3; R = 12 * D_ / 18; Oo = (D_, 120 - R); h = foot(Oo, (50, 0), (0, 120)); assert close(dist(Oo, h), R); f.seg((0, 120), (50, 0)); f.seg((0, 120), (0, 0), "aux"); f.seg((-15, 0), (112, 0)); f.seg((-6, 105.6), (0, 120)); f.circle(Oo, R, "key"); f.seg((D_, 0), Oo, "aux"); f.seg(Oo, h, "key2"); f.right(h, Oo, (0, 120), 8); f.point(Oo, "O", at=0); f.point(h, "T", at=200); f.point((0, 120), "V", at=120); f.point((0, 0), "C", at=-90); f.point((D_, 0), "M", at=-90); f.length((0, 0), (0, 120), "120", 1); keep(f)
f = F("path91", "The net with front 6 wide and 2 high and the side 3", "Two ways to unfold.", (-.6, 12.4, -.9, 5.8), 330); rect(f, 0, 0, 6, 2); rect(f, 0, 2, 6, 3); f.seg((0, 0), (6, 5), "key"); f.length((0, 0), (6, 0), "6", -1); f.length((6, 0), (6, 2), "2", -1); f.length((6, 2), (6, 5), "3", -1); f.dot((0, 0)); f.dot((6, 5)); keep(f)
f = F("half4", "A cube with edge 4 cut by the plane through the edge AB and the midpoints of two edges; the section is a rectangle", "The section through $AB$, $R$ and $T$.", (-.8, 6.3, -.9, 5.8), 240); V = cube(f, 4); R, T = (4, 4, 2), (0, 4, 2); q = [V["A"], V["B"], R, T]; face(f, *q)
for i in range(4): s3(f, q[i], q[i - 1], "key")
for n, z, d in (("A", V["A"], 200), ("B", V["B"], -45), ("R", R, 0), ("T", T, 150)): p3(f, z, n, d)
assert close(d3(V["B"], R), 2 * r5); keep(f)
done()
