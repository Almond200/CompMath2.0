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
f = F("notch84", "The 3 by 3 by 3 cube without its corner cubes", "At each removed corner, $9$ edges of the unit cube are edges of the solid.", (-3, 3, -3.4, 3.4), 220); cubes(f, q); keep(f)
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
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    """Corners p000.. of an a by b by c box (x right, y back, z up), projected; the hidden corner is p010."""
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
def bs(n=""): w = lambda s_: " ".join("-".join(n + p for p in q.split("-")) for q in s_.split()); return w("000-100-101-001-000 100-110-111-101 111-011-001"), w("000-010-110 010-011")
hd = lambda Z: " ".join(k for k in Z)
vis, inv = bs()
Z = {"A": O, "p": (1.0, 0.0), "q": (2.0, 0.0), "B": (2.0, 1.0), "r": (1.0, 1.0), "t": (0.0, 1.0)}
keep(draw("c-open", "Two neighboring faces of the cube unfolded into a 1 by 2 rectangle with the straight way from A to B", "Two faces unfolded. The straight way from $A$ to $B$ is $\\sqrt5$.", Z, given="AqBtA", aux="pr", key="AB", lens="Aq=2; qB=1", hide="p q r t"))
Z = {}; sq = []; tg = []
for n, (x, y) in {"1": (0, 0), "2": (1, 0), "3": (2, 0), "4": (3, 0), "5": (1, 1), "6": (2, -1)}.items():
    for m_, (dx, dy) in zip("abcd", ((0, 0), (1, 0), (1, 1), (0, 1))): Z[m_ + n] = (float(x + dx), float(y + dy))
    sq.append("a%s-b%s-c%s-d%s-a%s" % ((n,) * 5)); tg.append((n, (x + .5, y + .5)))
for n, p in tg: Z["n" + n] = p
keep(draw("c-parts", "The net with the squares 1 to 4 in a strip, 5 above 2 and 6 below 3", "The strip becomes the walls, $5$ the lid and $6$ the floor.", Z, given=" ".join(sq), fill="-".join(k + "5" for k in "abcd") + " " + "-".join(k + "6" for k in "abcd"), names={"n" + n: n for n, _ in tg}, nodot=" ".join("n" + n for n, _ in tg), at={"n" + n: 0 for n, _ in tg}, hide=" ".join(k for k in Z if k[0] != "n")))
Z = bx(4.0, 6.0, 12.0)
keep(draw("p-xyz", "A box with edges X, Y and Z", "$XY=24$, $XZ=48$ and $YZ=72$.", Z, given=vis, aux=inv, lens="000-100=X; 100-110=Y; 000-001=Z", hide=hd(Z)))
Z = {**bx(15.0, 10.0, 8.0)}; k_ = []
for i, (x, y, z) in enumerate(((12, 0, 5), (0, 0, 5), (12, 0, 0), (0, 0, 0))):
    n = "abcd"[i]; Z.update(bx(3.0, 3.0, 3.0, x, y, z, n))
    k_.append("%s000-%s100-%s101-%s001-%s000" % ((n,) * 5))
k_ += ["a100-a110-a111-a101", "a111-a011-a001", "b001-b011-b111-b101", "c100-c110-c111-c101"]
keep(draw("p-corner", "The 15 by 10 by 8 box with cubes of edge 3 marked at its corners", "Four of the eight corner cubes. Every edge is longer than two of them.", Z, given=vis, key=" ".join(k_), lens="000-100=15; 100-110=10; 000-001!=8", hide=hd(Z)))
Z = {**bx(30.0, 20.0, 10.0), **bx(28.0, 18.0, 9.0, 1.0, 1.0, 1.0, "i")}
keep(draw("p-lid", "The open box with walls 1 cm thick", "The space inside starts $1$ cm from each wall and from the bottom.", Z, given=vis, key="i001-i101-i111-i011-i001", aux="i001-i000-i100-i101 i000-i010-i110-i100 i010-i011 i110-i111", lens="000-100!=30; 100-110=20; 000-001=10", hide=hd(Z)))
def ring(n, r, z, a0, nm, k=.32): return {"%s%d" % (nm, i): (r * math.cos(math.radians(a0 + 360 * i / n)), z + k * r * math.sin(math.radians(a0 + 360 * i / n))) for i in range(n)}
Z = {**ring(5, 2, 0.0, -110, "a"), **ring(5, 2, 2.4, -110, "b"), "S": (0.0, 4.6), "T": (0.0, -2.2)}
fr = sorted(range(5), key=lambda i: Z["a%d" % i][1])[:4]; bk = [i for i in range(5) if i not in fr]; e_ = lambda s_, i: "%s%d-%s%d" % (s_, i, s_, (i + 1) % 5); fe = [i for i in range(5) if i in fr and (i + 1) % 5 in fr]
keep(draw("p-glue", "A pentagonal prism with a pentagonal pyramid glued to the top and to the bottom", "$15$ edges of the prism and $5$ new ones on each pyramid.", Z, given=" ".join(["a%d-b%d" % (i, i) for i in fr] + [e_(q, i) for q in "ab" for i in fe]), aux=" ".join(["a%d-b%d" % (i, i) for i in bk] + [e_(q, i) for q in "ab" for i in range(5) if i not in fe] + ["S-b%d T-a%d" % (i, i) for i in bk]), key=" ".join("S-b%d T-a%d" % (i, i) for i in fr), hide=hd(Z)))
def ell(c, r, k=.28): return arcp(O, 1, 180, 360), arcp(O, 1, 0, 180)
def el(c, r, k=.28): f = lambda a, b: [(c[0] + r * math.cos(math.radians(t)), c[1] + k * r * math.sin(math.radians(t))) for t in range(a, b + 1, 5)]; return f(180, 360), f(0, 180)
def full(c, r, role, k=.28): a, b = el(c, r, k); return [(a, role), (b, role)]
def half(c, r, role, k=.28): a, b = el(c, r, k); return [(a, role), (b, "aux")]
Z = {"T": O, "L": (-2.0, 5.0), "R": (2.0, 5.0), "l": (-1.0, 2.5), "r": (1.0, 2.5)}
keep(draw("c-scale", "A conical cup with its tip down, filled with water up to half its height", "The water is a cone half as large as the cup.", Z, given="LTR", curves=full((0.0, 5.0), 2, g) + half((0.0, 2.5), 1, "key"), key="lTr", hide=hd(Z)))
Z = {"a": (-3.0, 16.0), "b": (-3.0, 0.0), "c": (3.0, 0.0), "d": (3.0, 16.0), "e": (8.0, 6.0), "f": (20.0, 6.0), "m": (14.0, 6.0), "o": O}
keep(draw("p-bowl", "The soup can of radius 3 and height 16 and the hemispherical bowl", "The bowl holds as much as the can.", Z, given="ab cd", key="mf", curves=full((0.0, 16.0), 3, g) + half(O, 3, g) + full((14.0, 6.0), 6, "key") + [(arcp((14.0, 6.0), 6, 180, 360), "key")], aux="oc", lens="cd!=16; oc=3; mf=r", names={"m": "", "o": ""}, hide="a b c d e f"))
Z = {"T": (0.0, 0.0), "L": (-12.0, 18.0), "R": (12.0, 18.0), "M": (0.0, 18.0), "a": (20.0, 18.0), "b": (20.0, 0.0), "c": (68.0, 0.0), "d": (68.0, 18.0), "N": (44.0, 0.0), "u": (20.0, 1.5), "v": (68.0, 1.5)}
keep(draw("p-pour", "The full cone with radius 12 and height 18 and the cylinder with radius 24", "The water fills the wide cylinder only $1.5$ high.", Z, given="LTR ab cd", aux="MT Nc", curves=full((0.0, 18.0), 12, "key", .2) + full((44.0, 18.0), 24, g, .2) + half((44.0, 0.0), 24, g, .2) + full((44.0, 1.5), 24, "key", .2), lens="MR=12; MT!=18; Nc=24", names={"M": "", "N": ""}, hide="T L R a b c d u v", key="MR"))
Z = {"A": (0.0, 2.0), "L": (-1.0, 0.0), "R": (1.0, 0.0), "O": O}
keep(draw("p-half", "A cone over the equator of a sphere with height 2r", "The cone has the sphere's radius and the height $2r$.", Z, given="LAR", key="OA", circ=[("O", 1, g)], curves=half(O, 1, "key2"), lens="OA=2r; OR=r", names={"L": "", "R": "", "A": "", "O": ""}))
Z = {"A": (-1.0, 0.0), "B": (1.0, 0.0), "C": (1.0, 2.0), "D": (-1.0, 2.0), "T": (0.0, 2.0), "O": (0.0, 1.0)}
keep(draw("p-amc98", "A cylinder with an inscribed cone and sphere of the same radius and height", "The cone, the sphere and the cylinder with height $2r$, seen from the side.", Z, given="ABCDA", key="ATB", circ=[("O", 1, "key2")], lens="BC=2r", names={"O": "", "T": ""}, hide="A B C D"))
Z = bx(6.0, 6.0, 6.0)
keep(draw("p-cor6", "The corner of a cube with edge 6 cut off by the plane through the three neighbors", "The base is half a face, and the height is $6$.", Z, given=vis, aux=inv, key="001-100-110-001", key2="", fill="001-100-110", lens="000-100=6; 000-001=6", hide=hd(Z)))
assert near(d3((1, 0, 0), (0, 0, 1)), r2) and near(d3((1, 0, 0), (1, 1, 1)), r2) and near(d3((0, 1, 0), (0, 0, 1)), r2)
keep(draw("r-tetcube", "A cube with the regular tetrahedron on four of its corners, no two joined by an edge, and one of the four corner pieces outside it shaded", "The tetrahedron and one of the four corner pieces around it (shaded).", Z, given=vis, aux=inv + " 100-010 010-001 010-111", key="001-100-111-001", fill="001-100-101 101-111-100 101-001-111", hide=hd(Z)))
Z = {"A": (0.0, 12.0), "L": (-5.0, 0.0), "R": (5.0, 0.0), "O": O}
keep(draw("p-santa", "The cone with radius 5, height 12 and slant height 13", "The slant height is the hypotenuse, $13$.", Z, given="LA", key="AR", aux="AOR", curves=half(O, 5, g, .22), right="O:AR", lens="OR=5; AO!=12; AR=13", names={k: "" for k in "ALRO"}))
Z = {**bx(3.0, 2.0, 1.0)}; cv = []
cv += [(arcp((3.0 * i, 1.0 * k), .5, *a), "key") for i, k, a in ((0, 0, (0, 90)), (1, 0, (90, 180)), (1, 1, (180, 270)), (0, 1, (270, 360)))]
keep(draw("p-bees", "The 1 by 2 by 3 box with the regions near four of its corners on the front face", "On the front face, the regions of the bees touch and do not overlap.", Z, given=vis, aux=inv, curves=cv, lens="000-100=3; 100-110=2; 000-001=1", hide=hd(Z)))
Z = bx(4.0, 3.0, 12.0)
keep(draw("c-diag", "The box with edges 3, 4 and 12, the diagonal 5 of the bottom and the space diagonal", "The edge $12$ is perpendicular to the bottom, so also to the diagonal $5$.", Z, given=vis, aux=inv, key="000-111", key2="000-110", lens="000-100!=4; 100-110=3; 110-111=12", hide=hd(Z)))
Z = bx(5.0, 7.0, 3.6)
keep(draw("ex-140", "A box with edges a, b, c and its space diagonal 21", "Each edge length occurs four times. The space diagonal is $21$.", Z, given=vis, aux=inv, key="000-111", lens="000-100=a; 100-110=b; 000-001=c", hide=hd(Z)))
Z = {"P": (-19.0, 0.0), "A": O, "B": (31.0, 0.0), "Q": (118.0, 0.0)}
keep(draw("p-far", "The two spheres with centers 31 apart and the farthest points P and Q on the line of centers", "$PQ=19+31+87$. The small sphere is inside the large one.", Z, key="PQ", circ=[("A", 19, g), ("B", 87, g)], lens="AB=31; BQ=87", at={"P": 90, "Q": 0, "A": -110, "B": -80}))
a_ = r2; Z = {"A": O, "B": (3 * r2, 0.0), "C": (3 * r2, 3.0), "D": (0.0, 3.0), "O": (1.5 * r2, 1.5)}
for n, (sx, sz) in zip("pqrt", ((-1, -1), (1, -1), (1, 1), (-1, 1))): Z[n] = add(Z["O"], (sx * r2, sz * 1.0))
R = math.sqrt(3) - .5; assert near(dist(Z["O"], Z["p"]), math.sqrt(3))
keep(draw("p-27", "The section of the cube through two opposite edges with four corner spheres and the middle sphere", "The section through two opposite edges. The centers are $\\sqrt3$ apart.", Z, given="ABCDA", key="O-r", circ=[(n, .5, g) for n in "pqrt"] + [("O", R, "key")], lens="AB=3√2; BC=3; O-r=√3", names={k: "" for k in "Opqrt"}, hide="A B C D"))
Z = {**bx(3.0, 3.0, 3.0), **bx(3.0, 3.0, 3.0, n="b", sh=(5.6, 0.0)), **bx(3.0, 3.0, 3.0, n="c", sh=(11.2, 0.0))}; w = [bs(), bs("b"), bs("c")]
keep(draw("p-planes", "The three kinds of planes through at least three vertices of a cube", "A face, a rectangle through opposite edges and a triangle that cuts off a corner.", Z, given=" ".join(q[0] for q in w), aux=" ".join(q[1] for q in w), key="000-100-101-001-000 b000-b100-b111-b011-b000 c001-c100-c110-c001".replace("c001-c100-c110-c001", "c001-c100-c111-c001"), fill="000-100-101-001 b000-b100-b111-b011 c001-c100-c111", hide=hd(Z)))
Z = bx(2.0, 2.0, 2.0); Z["V"] = Z["101"]; Z["P"], Z["Q"], Z["R"] = mid(Z["101"], Z["001"]), mid(Z["101"], Z["100"]), mid(Z["101"], Z["111"])
keep(draw("p-dist3", "The cube with the midpoints P, Q, R of the three edges at the vertex V", "The corner piece $VPQR$ has three edges of length $1$ at $V$.", Z, given=vis, aux=inv, key="PQRP", fill="PQR", names={k: "" for k in "PQR"}, hide=" ".join(k for k in Z if len(k) > 1), at={"V": 40}))
Z = {"a": (-3.0, 12.0), "b": (-3.0, 0.0), "c": (3.0, 0.0), "d": (3.0, 12.0), "e": (8.0, 6.0), "f": (8.0, 0.0), "h": (20.0, 0.0), "i": (20.0, 6.0)}
keep(draw("p-cats", "Alex's can with diameter 6 and height 12 and Felicia's with diameter 12 and height 6", "Half the radius and twice the height.", Z, given="ab cd ef hi", curves=full((0.0, 12.0), 3, "key", .22) + half(O, 3, g, .22) + full((14.0, 6.0), 6, "key", .22) + half((14.0, 0.0), 6, g, .22), lens="ab=12; hi=6", hide=hd(Z)))
Z = {}; cv = []; gv = []
for i in range(4):
    x = 3.4 * i; Z.update({"l%d" % i: (x, 2.5), "m%d" % i: (x, -2.5), "u%d" % i: (x + 1.6, 2.5), "v%d" % i: (x + 1.6, -2.5)}); gv.append("l%d-u%d m%d-v%d" % ((i,) * 4)); f_ = lambda a, b, X: [(X + .7 * math.cos(math.radians(t)), 2.5 * math.sin(math.radians(t))) for t in range(a, b + 1, 5)]
    cv += [(f_(0, 360, x + 1.6), "key" if i < 3 else g), (f_(90, 270, x), "key" if i else g)]
keep(draw("p-yule", "Four slices of the log lying apart, with the new circles at the cuts", "Each cut makes two new circles (blue).", Z, given=" ".join(gv), curves=cv, hide=hd(Z)))
Z = {"A": (0.0, 4.0), "L": (-2.0, 0.0), "R": (2.0, 0.0), "l": (-1.0, 2.0), "r": (1.0, 2.0), "O": O, "M": (0.0, 2.0)}
keep(draw("p-kiss", "The cone with height 4 and radius 2 with the top half of its height bitten off", "The bite is a cone half as large.", Z, given="Ll Rr", key2="lAr", aux="AO OR", curves=half(O, 2, g, .22) + full((0.0, 2.0), 1, "key", .22), lens="MO=2; AM=2; OR=2", names={"O": "", "M": ""}, hide="A L R l r"))
Z = bx(100.0, 100.0, 100.0); Z.update({"a": (230.0, 100.0), "b": (230.0, 0.0), "c": (430.0, 0.0), "d": (430.0, 100.0), "N": (330.0, 0.0)})
keep(draw("p-drain", "The cube with edge 100 and the cylinder with radius 100", "The same volume spread over a larger area.", Z, given=vis + " ab cd", aux=inv + " Nc", curves=full((330.0, 100.0), 100, g, .24) + half((330.0, 0.0), 100, g, .24), lens="000-100=100; Nc=100", names={"N": ""}, hide=" ".join(k for k in Z if k != "N")))
Z = {k: cube(tuple(3.0 * t for t in p), .5, 28) for k, p in {"X": (1, 0, 0), "x": (-1, 0, 0), "Y": (0, 1, 0), "y": (0, -1, 0), "Z": (0, 0, 1), "z": (0, 0, -1)}.items()}
Z.update(bx(2.0, 2.0, 2.0, -1.0, -1.0, -1.0, "c", f=lambda p: cube(p, .5, 28))); wv, wi = bs("c")
Z.update({"s" + k: mul(Z[k], 1 / 3) for k in "XxYyZz"})
oe = lambda n: (" ".join("%sy-%s%s" % (n, n, k) for k in "XZxz") + " " + "-".join(n + k for k in "XZxzX"), " ".join("%sY-%s%s" % (n, n, k) for k in "XZxz"))
def octv(Z, n):
    """Visible and hidden edges of the octahedron: the back vertex is hidden where its edges are inside the outline."""
    return oe(n)
keep(draw("p-oct27", "The cube with an octahedron inside it and a larger one around it", "The corners of the cube are the centers of the faces of the large octahedron.", Z, given=wv, aux=wi + " " + oe("")[1], key2=oe("")[0], key=oe("s")[0] + " " + oe("s")[1], hide=hd(Z)))
Z = {"a": O, "b": (3.0, 0.0), "c": (3.0, 2.0), "d": (0.0, 2.0), "e": (3.0, 3.6), "f": (5.4, 3.6), "h": (5.4, 2.0), "P": (.5, 1.2), "Q": (4.9, 3.0)}
Z["Q"] = (4.4, 3.3); x_ = meet(Z["P"], Z["Q"], Z["c"], Z["d"]); y_ = meet(Z["P"], Z["Q"], Z["c"], Z["e"]); assert x_[0] < 3 < y_[0] + 1e-6; Z["i"], Z["j"] = x_, y_
keep(draw("c-net", "Two faces of a net with a straight segment PQ that leaves the net", "Between the two faces the segment is outside the net.", Z, given="abcda cefhc", key="Pi jQ", aux="ij", hide=" ".join(k for k in Z if k not in "PQ")))
def cubes(L, n0="u", sh=O):
    """Unit cubes of a set, drawn from the outside: only the visible faces, back to front."""
    Z, e, fl = {}, set(), []; S = set(L)
    def nm(p):
        q = add(cube(p, .5, 32), sh); k = n0 + "%d_%d_%d" % p; Z[k] = q; return k
    for x, y, z in L:
        for d, c in (((1, 0, 0), ((1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1))), ((0, -1, 0), ((0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1))), ((0, 0, 1), ((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1)))):
            if (x + d[0], y + d[1], z + d[2]) in S: continue
            k = [nm((x + i, y + j, z + l)) for i, j, l in c]; fl.append("-".join(k)); e |= {tuple(sorted((k[i], k[(i + 1) % 4]))) for i in range(4)}
    return Z, " ".join("%s-%s" % q for q in sorted(e)), fl
Z1, e1, _ = cubes([(i, 0, 0) for i in range(4)]); Z2, e2, _ = cubes([(i, 0, k) for i in range(2) for k in range(2)], "v", (6.0, 0.0))
keep(draw("c-stack", "Four unit cubes in a row and in a 2 by 2 block", "Three glued pairs and four glued pairs.", {**Z1, **Z2}, given=e1 + " " + e2, hide=hd({**Z1, **Z2})))
Z, e, fl = cubes([(i, j, k) for i in range(4) for j in range(4) for k in range(4)])
keep(draw("ex-red", "The cube cut into 4 by 4 by 4 unit cubes with its red outside", "Drawn for $n=4$. The outside is red, and all faces inside are bare.", Z, given=e, fill2=" ".join(fl), hide=hd(Z)))
Z, e, fl = cubes([(i, j, k) for i in range(6) for j in range(6) for k in range(3)])
keep(draw("p-663", "The 6 by 6 by 3 prism cut into unit cubes", "Under the painted layer a $4\\times4\\times1$ block is left.", Z, given=e, hide=hd(Z)))
def clean(n, faces): Z, e, fl = cubes([(i, j, k) for i in range(n) for j in range(n) for k in range(n)]); return Z, e, fl
Z, e, fl = clean(5, 0); f1 = [f for f in fl if all(1 <= v <= 4 for v in []) ]
mid_ = []
for f in fl:
    c = [tuple(map(int, k[1:].split("_"))) for k in f.split("-")]; free = [i for i in range(3) if len({p[i] for p in c}) > 1]
    if all(min(p[i] for p in c) >= 1 and max(p[i] for p in c) <= 4 for i in free): mid_.append(f)
keep(draw("p-n20", "The cube with edge 5 with the squares of the one-face cubes marked", "Drawn for $n=5$: each face has $(n-2)^2$ cubes with one black face.", Z, given=e, fill=" ".join(mid_), hide=hd(Z))); assert len(mid_) == 27
Z = {}; cs = []
for k in range(5):
    for i in range(5 - k):
        for j in range(8 - k): cs.append((i + k / 2 + .5, j + k / 2 + .5, k))
cir = [((j, i), .5, g) for i, j, k in cs if k == 0] + [((j, i), .5, "key") for i, j, k in cs if k == 1]
keep(draw("p-oranges", "The first layer of 5 by 8 oranges and the second layer of 4 by 7 seen from above", "The second layer (blue) rests in the pockets of the first.", {"o": (0.5, 0.5)}, circ=cir, hide="o"))
Z, e, fl = cubes([(i, j, k) for i in range(3) for j in range(3) for k in range(3)]); wh = ["-".join("u%d_%d_%d" % p for p in q) for q in (((1, 0, 1), (2, 0, 1), (2, 0, 2), (1, 0, 2)), ((3, 1, 1), (3, 2, 1), (3, 2, 2), (3, 1, 2)), ((1, 1, 3), (2, 1, 3), (2, 2, 3), (1, 2, 3)))]
keep(draw("p-white", "The 3 by 3 by 3 cube with white cubes in the middle of its faces", "A cube in the middle of a face shows one square.", Z, given=e, fill=" ".join(wh), hide=hd(Z)))
keep(draw("p-red10", "The 3 by 3 by 3 cube with the middle cubes of its faces marked", "In the middle of a face a cube shows one face, on an edge two and at a corner three.", Z, given=e, fill=" ".join(wh), hide=hd(Z)))
co_ = ["-".join("u%d_%d_%d" % p for p in q) for q in (((2, 0, 2), (3, 0, 2), (3, 0, 3), (2, 0, 3)), ((3, 0, 2), (3, 1, 2), (3, 1, 3), (3, 0, 3)), ((2, 0, 3), (3, 0, 3), (3, 1, 3), (2, 1, 3)))]; ed_ = ["-".join("u%d_%d_%d" % p for p in q) for q in (((1, 0, 2), (2, 0, 2), (2, 0, 3), (1, 0, 3)), ((1, 0, 3), (2, 0, 3), (2, 1, 3), (1, 1, 3)))]
keep(draw("p-dice", "The 3 by 3 by 3 cube of dice with a corner die and an edge die marked", "A corner die shows three faces and an edge die two.", Z, given=e, fill2=" ".join(co_), fill=" ".join(ed_), hide=hd(Z)))
Z = {}; gv, av = [], []; z = 0.0
for a in range(7, 0, -1):
    n = "t%d" % a; Z.update(bx(float(a), float(a), float(a), 0.0, 0.0, z, n)); v_, i_ = bs(n); z += a
    gv.append(v_)
Z = {}; gv = []; z = 0.0
for a in range(7, 0, -1): Z.update({"%s%d" % (q, a): p for q, p in zip("abcd", ((-a / 2, z), (a / 2, z), (a / 2, z + a), (-a / 2, z + a)))}); gv.append("a%d-b%d-c%d-d%d-a%d" % ((a,) * 5)); z += a
keep(draw("p-towerc", "The tower of seven cubes with edges 7 down to 1, seen from the side", "The tower from the side. From above one sees a $7\\times7$ square.", Z, given=" ".join(gv), lens="a7-b7=7", hide=hd(Z)))
Z, e, fl = cubes([(i, j, k) for i in range(11) for j in range(11) for k in range(11)])
keep(draw("p-see", "The 11 by 11 by 11 cube with three faces in view", "Three faces in view. The cubes on the three common edges show more than one face.", Z, given=e, hide=hd(Z)))
Z = {"a": O, "b": (10.0, 0.0), "c": (10.0, 10.0), "d": (0.0, 10.0)}; t = (10 - 5 * r2) / 2; Z.update({"p": (t, t), "q": (10 - t, t), "r": (10 - t, 10 - t), "t": (t, 10 - t)}); assert near(dist(Z["p"], Z["q"]) ** 2, 50)
keep(draw("r-green", "A face with the white square centered on it and the border around it", "Each face has $100$ square feet, and the border takes $50$.", Z, given="abcda", key="pqrtp", lens="ab!=10", hide=hd(Z)))
Z = {"T": (0.0, -12.0), "L": (-9.0, 0.0), "R": (9.0, 0.0), "M": O}
keep(draw("r-iris", "The hemisphere of ice cream on the cone with height 12", "The cone has the height $12$ and the radius $r$.", Z, given="LTR", aux="MT MR", curves=[(arcp(O, 9, 0, 180), "key")] + half(O, 9, g, .2), lens="MR!=r; MT=12", names={"M": ""}, hide="T L R"))
Z = {"000": O}; Z = bx(3.0, 3.0, 3.0)
keep(draw("r-42", "A cube with one edge and the four edges that are in no plane with it", "The blue edge and the $4$ edges (orange) that neither meet it nor are parallel to it.", Z, given=vis, aux=inv, key="000-100", key2="110-111 010-011 101-111 001-011", hide=hd(Z)))
# ---- regular solids (2026-12-24) ----
def solids(a, k_, d_):
    c_ = lambda p: cube(p, k_, d_); C_ = {"%d%d%d" % (i, j, k): (a * i, a * j, a * k) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
    T = {"A": C_["000"], "B": C_["110"], "C": C_["101"], "D": C_["011"]}; assert all(near(d3(T[p], T[q]), a * r2) for p in T for q in T if p < q)
    h = a / 2; N = {"n": (h, 0, h), "s": (h, a, h), "w": (0, h, h), "e": (a, h, h), "u": (h, h, a), "l": (h, h, 0)}
    return c_, C_, T, N
c_, C_, T, N = solids(4.0, .46, 32); Z = {k: c_(p) for k, p in C_.items()}; Z.update({"q" + k: c_(p) for k, p in C_.items()})
S_ = (6.6, 0.0); Z = {k: c_(p) for k, p in C_.items()}; Z.update({"x" + k: add(c_(p), S_) for k, p in C_.items()}); Z.update({k: add(c_(p), S_) for k, p in N.items()})
xw = lambda t: " ".join("-".join("x" + p for p in q.split("-")) for q in t.split())
keep(draw("tetcube", "Two cubes: in the first, face diagonals form a regular tetrahedron; in the second, the centers of the faces are the vertices of a regular octahedron", "Left: a regular tetrahedron on four corners of a cube. Right: a regular octahedron on the centers of the six faces.", Z, given=vis + " " + xw(vis), aux=inv + " " + xw(inv), key="000-101-011-000 000-110-101 110-011 u-n-l-e-u u-w-l n-w n-e u-s-l s-w s-e", hide=" ".join(Z), width=460))
c_, C_, T, N = solids(4.0, .46, 32); Z = {k: c_(p) for k, p in C_.items()}; Z.update({k: c_(p) for k, p in N.items()})
for p, q, r_, t_, n in (("000", "101", "100", "001", "n"), ("011", "110", "010", "111", "s"), ("000", "011", "001", "010", "w"), ("101", "110", "100", "111", "e"), ("101", "011", "001", "111", "u"), ("000", "110", "100", "010", "l")):
    assert m3(C_[p], C_[q]) == m3(C_[r_], C_[t_]) == N[n]
keep(draw("p-amc11t", "A cube with both diagonals of each face; one of each pair belongs to the first tetrahedron and the other to the second", "The two tetrahedra have different colors. Their edges cross at the centers of the faces.", Z, given=vis, aux=inv, key="000-101-011-000 000-110-101 110-011", key2="100-001-010-100 100-111-001 111-010", names={k: "" for k in N}, hide=" ".join(C_), width=340))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
def pre_(n, w): return " ".join("-".join(n + q for q in x.split("-")) for x in w.split())
Z = {**bx(1.0, 1.0, 1.0, n="a"), **bx(r2, r2, r2, n="b", sh=(2.4, 0.0))}
keep(draw("p-cube8", "A cube with edge 1 and a cube with edge root 2", "The surface area is doubled when the edge is $\\sqrt2$ times as long.", Z, given=pre_("a", vis), key=pre_("b", vis), aux=pre_("a", inv) + " " + pre_("b", inv), lens="a000-a100!=1; b000-b100!=√2", hide=hd(Z)))
Z = bx(6.0, 2.0, 8.0)
keep(draw("p-ratio", "A box with edges 2, 6 and 8", "The box with $k=2$: the volume is $2\\cdot6\\cdot8=96$.", Z, given=vis, aux=inv, lens="000-100!=6; 100-110!=2; 000-001+=8", hide=hd(Z)))
Z = {"a": (-10.0, 0.0), "b": (10.0, 0.0), "c": (10.0, 12.1), "d": (-10.0, 12.1), "e": (17.0, 0.0), "f": (39.0, 0.0), "h": (39.0, 10.0), "i": (17.0, 10.0)}; assert near(100 * 12.1, 121 * 10)
keep(draw("p-ten", "Two cylinders with equal volume: the wider one is lower", "Drawn to scale: the radii are $10$ and $11$, and the heights are $12.1$ and $10$.", Z, given="ad bc", key="ei fh", curves=full((0.0, 12.1), 10, g) + half(O, 10, g) + full((28.0, 10.0), 11, "key") + half((28.0, 0.0), 11, "key"), hide=hd(Z)))
Z = bx(2.0, 5.0, 3.0, f=lambda p: cube(p, .5, 32))
keep(draw("p-two25", "The box with edges 2, 5 and 3 with two adjacent faces shaded", "The two shaded faces share the edge $5$: $5\\cdot2+5\\cdot3=25$.", Z, given=vis, aux=inv, key="101-111", fill="001-101-111-011", fill2="100-110-111-101", lens="000-100!=2; 100-110!=5; 000-001+=3", hide=hd(Z)))
Z = {"a": (-3.0, 0.0), "b": (3.0, 0.0), "c": (3.0, .5), "d": (-3.0, .5), "M": (0.0, .5), "R": (3.0, .5), "S": (6.4, 1.0), "T": (7.9, 1.0)}
keep(draw("p-coin", "The coin, a flat cylinder of radius 3 and height one half, and the ball of radius 3/2", "The flat coin and the ball have equal volumes.", Z, given="ad bc", key="ST", curves=full((0.0, .5), 3, g) + half(O, 3, g), circ=[("S", 1.5, "key")], aux="MR", lens="MR=3; ST=r", names={"M": "", "S": ""}, hide="a b c d R T"))
r_ = math.sqrt(3 / (2 * math.pi)); assert near(4 * math.pi * r_ ** 2, 6); Z = {**bx(1.0, 1.0, 1.0), "S": (2.6, .6), "T": (2.6 + r_, .6)}
keep(draw("p-lehigh", "A cube and a sphere with the same surface area", "Equal surfaces, drawn to scale.", Z, given=vis, aux=inv, circ=[("S", r_, "key")], curves=half((2.6, .6), r_, "key"), hide=hd(Z)))
Z = bx(3.0, 4.0, 12.0, f=lambda p: cube(p, .6, 32)); Z["O"] = Z["000"]
keep(draw("p-dist", "A box with edges 3, 4 and 12 and its space diagonal from the origin", "The distance is the space diagonal of a $3\\times4\\times12$ box.", Z, given=vis, aux=inv, key="000-111", lens="000-100!=3; 100-110!=4; 000-001+=12", names={"O": "O", "111": "(3, 4, 12)"}, hide=" ".join(k for k in Z if k not in ("O", "111")), at={"O": 215, "111": 40}))
Z = bx(2.0, 1.0, .25, f=lambda p: cube(p, .6, 32)); assert near(d3((0, 0, 0), (2, 1, .25)), 9 / 4)
keep(draw("p-box13", "The box with edges 2, 1 and one quarter and its space diagonal", "The box has the edges $2$, $1$ and $\\frac14$.", Z, given=vis, aux=inv, key="000-111", lens="000-100!=2; 100-110!=1", hide=hd(Z)))
Z = {**bx(8.0, 4.0, 2.0, n="a"), **bx(4.0, 4.0, 4.0, n="b", sh=(12.6, 0.0))}
keep(draw("p-248", "The 2 by 4 by 8 prism and the cube with edge 4", "Both have the volume $64$.", Z, given=pre_("a", vis), key=pre_("b", vis), aux=pre_("a", inv) + " " + pre_("b", inv), lens="a000-a100!=8; a100-a110!=4; a000-a001+=2; b000-b100!=4", hide=hd(Z)))
T3 = {"A": (0, 0, 0), "B": (1, 0, 0), "C": (.5, s / 2, 0), "D": (.5, s / 6, math.sqrt(2 / 3))}; assert all(near(d3(T3[p], T3[q]), 1) for p in T3 for q in T3 if p < q); Z = {k: cube(p, .5, 40) for k, p in T3.items()}
Z.update({k.lower(): lerp(Z["D"], Z[k], .5) for k in "ABC"}); Z["H"] = cube((.5, s / 6, 0), .5, 40)
keep(draw("p-tetra8", "A regular tetrahedron ABCD with a tetrahedron half as large at the corner D", "The small tetrahedron has edge $\\frac12$, and half of the height $DH$.", Z, given="ABDA BCD", aux="AC DH", key="abDa bcD ac", hide="a b c", at={"D": 90, "H": -90}))
Z, e, fl = cubes([(i, j, k) for i in range(3) for j in range(3) for k in range(3)]); n_ = lambda *q: "-".join("u%d_%d_%d" % p for p in q)
big = [n_((1, 0, 1), (3, 0, 1), (3, 0, 3), (1, 0, 3), (1, 0, 1)), n_((3, 0, 1), (3, 2, 1), (3, 2, 3), (3, 0, 3)), n_((1, 0, 3), (1, 2, 3), (3, 2, 3))]
inn = {tuple(sorted(q)) for q in (("u2_0_1", "u2_0_2"), ("u2_0_2", "u2_0_3"), ("u1_0_2", "u2_0_2"), ("u2_0_2", "u3_0_2"), ("u3_1_1", "u3_1_2"), ("u3_1_2", "u3_1_3"), ("u3_0_2", "u3_1_2"), ("u3_1_2", "u3_2_2"), ("u2_0_3", "u2_1_3"), ("u2_1_3", "u2_2_3"), ("u1_1_3", "u2_1_3"), ("u2_1_3", "u3_1_3"))}
e = " ".join(x for x in e.split() if tuple(sorted(x.split("-"))) not in inn)
keep(draw("p-cut3", "The cube with edge 3 with one cube of edge 2 in a corner and unit cubes around it", "One cube with edge $2$ and $19$ unit cubes.", Z, given=e, key=" ".join(big), fill=n_((1, 0, 1), (3, 0, 1), (3, 0, 3), (1, 0, 3)) + " " + n_((3, 0, 1), (3, 2, 1), (3, 2, 3), (3, 0, 3)) + " " + n_((1, 0, 3), (3, 0, 3), (3, 2, 3), (1, 2, 3)), hide=hd(Z)))
Z = bx(3.0, 2.4, 1.8)
keep(draw("r-areas", "A box with edges a, b and c", "The three areas are $ab$, $bc$ and $ca$.", Z, given=vis, aux=inv, lens="000-100!=a; 100-110!=b; 000-001+=c", hide=hd(Z)))
Z = {"O": O, "x": (37.0, 0.0), "z": (0.0, 31.0), "P": (5 * r2, 10.0), "M": (5 * r2, 5.0), "N": (15 * r2, 15.0)}; assert near(dist(Z["P"], Z["M"]), 5) and near(dist(Z["P"], Z["N"]), 15)
keep(draw("r-room", "A vertical section through the corner edge and the centers of the two spheres of radius 5 and 15, both through P", "The section through the edge between the walls and both centers. $P$ is on both spheres.", Z, given="Ox Oz", key="MP", key2="NP", circ=[("M", 5, "key"), ("N", 15, "key2")], names={"M": "", "N": "", "O": ""}, hide="x z O", lens="MP!=5; NP!=15", at={"P": 110}))
# ---- end of the figure pass ----
done()
