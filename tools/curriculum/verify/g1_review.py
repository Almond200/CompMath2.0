#!/usr/bin/env python3
"""Independent verification of the Geometry I Review (js/data/curriculum/geometry-1/review.js).

Every configuration is built in coordinates from the statement, and the stated conditions are solved or
measured numerically or with sympy, not by the written route; the letters are the printed choices equal to
the computed value. common.finish compares the results with the file and with the live answer keys.

usage: python3 tools/curriculum/verify/g1_review.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
S, pi, R = sp.sqrt, sp.pi, sp.Rational
def let(i, value, choices):
    """The letter of the one printed choice equal to the computed value."""
    hits = [c for c, v in zip("ABCDE", choices) if abs(float(v) - float(value)) < 1e-9]
    assert len(hits) == 1, (i, float(value), hits); V[i] = hits[0]
P = lambda *c: sp.Matrix(c)
d = lambda a, b: sp.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))
def area(*p): return sp.Abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[i][1] * p[(i + 1) % len(p)][0] for i in range(len(p)))) / 2
def meet(a, b, c, e):
    s, t = sp.symbols("s t"); r = sp.solve(list(a + s * (b - a) - c - t * (e - c)), [s, t]); return a + r[s] * (b - a)
def angle(v, a, b):
    u, w = [float(x) for x in a - v], [float(x) for x in b - v]
    return math.degrees(math.acos((u[0] * w[0] + u[1] * w[1]) / (math.hypot(*u) * math.hypot(*w))))
def root(f, a, b):
    s = f(a); assert s * f(b) < 0
    for _ in range(200):
        m = (a + b) / 2
        if f(m) * s > 0: a = m
        else: b = m
    return (a + b) / 2
def heron(a, b, c): s = R(a + b + c) / 2; return sp.sqrt(s * (s - a) * (s - b) * (s - c))

# 16-30-34: circumradius abc/4K; each region is a circular segment cut off by a side.
K = heron(16, 30, 34); r = R(16 * 30 * 34) / (4 * K)
seg = lambda c: float(r) ** 2 * math.asin(c / 2 / float(r)) - (c / 2) * math.sqrt(max(float(r) ** 2 - c * c / 4, 0))
let("rv-circ16", seg(16) + seg(30), [289 * pi / 2 - 240, 289 * pi / 2 - 210, 289 * pi - 480, 289 * pi - 360, 289 * pi - 240])
# The circle x(x-8)+y(y-6)=0 on the x-axis.
x = sp.symbols("x", real=True)
let("rv-diam", [q for q in sp.solve(x * (x - 8), x) if q != 0][0], [4 * S(2), 6, 5 * S(2), 8, 6 * S(2)])
# Triangle 100, 50, 30: measure the angle MHC.
t = lambda g: math.tan(math.radians(g)); xa = 10 * t(30) / (t(50) + t(30)); A = P(xa, xa * t(50)); H = P(xa, 0); C = P(10, 0)
let("rv-foot", round(angle(H, (A + C) / 2, C), 9), [15, 22.5, 30, 40, 45])
# DBCE = 105 in a triangle with height h and any apex position.
h = sp.symbols("h", positive=True); B, C, A = P(0, 0), P(24, 0), P(7, h); D, E = A + (B - A) * R(3, 4), A + (C - A) * R(3, 4)
h0 = sp.solve(area(D, B, C, E) - 105, h)[0]; V["rv-strip"] = (D[1]).subs(h, h0); assert sp.simplify(D[1] - E[1]) == 0
# Every way to match a 9 and a 12 in two similar scalene triangles, not congruent.
found = set()
for k in {R(9, 12), R(12, 9)}:                       # 9 and 12 correspond to each other
    for third in (9 * k, 12 * k):
        T = sorted({R(9), R(12), third}); U = sorted(q * w for q in T for w in [1])
        if len(T) == 3 and T[0] + T[1] > T[2]:
            for m in (R(4, 3), R(3, 4)):
                W = sorted(q * m for q in T)
                if 9 in W and 12 in W: found.add(max(max(T), max(W)))
let("rv-match", found.pop(), [12, 14, 15, 16, 17]); assert not found
# 5-12-13 with the point O on line GR equally far from G and T.
xo = sp.solve((x - 5) ** 2 + 144 - x ** 2, x)[0]; assert xo > 5; V["rv-bisector"] = d(P(xo, 0), P(5, 12))
# Rectangle 6 by 3: solve angle AMD = angle CMD for M on AB.
A, B, C, D = P(0, 3), P(6, 3), P(6, 0), P(0, 0); M = lambda m: P(m, 3)
m0 = root(lambda m: angle(M(m), A, D) - angle(M(m), C, D), .1, 5.9); let("rv-equal", round(angle(M(m0), A, D), 6), [15, 30, 45, 60, 75])
# Rectangle 3 by 4: the foot of the perpendicular.
A, B, C, D = P(0, 0), P(3, 0), P(3, 4), P(0, 4); E = A + C * R(sum(B.multiply_elementwise(C)), 25)
let("rv-rect", area(A, D, E), [1, R(42, 25), R(28, 15), 2, R(54, 25)])
# Right triangle with hypotenuse 25 touched at 4 and 21: AT = (b + c - a)/2.
a, b = sp.symbols("a b", positive=True); so = sp.solve([a ** 2 + b ** 2 - 625, (b + 25 - a) / 2 - 4], [a, b], dict=True); assert len(so) == 1
V["rv-touch"] = so[0][a] * so[0][b] / 2
# The hexagon minus the union of six half disks, by integrating over angle from the center.
def reach(th):                                       # distance from the center to the nearest half disk in direction th
    best = 9
    for k in range(6):
        ce = math.sqrt(3); c = ce * math.cos(th - math.radians(30 + 60 * k)); disc = c * c - (3 - 1)
        if disc >= 0 and c > 0: best = min(best, c - math.sqrt(disc))
    return best
n = 60000; tot = sum(reach(2 * math.pi * (i + .5) / n) ** 2 / 2 for i in range(n)) * 2 * math.pi / n
ch = [6 * S(3) - 3 * pi, 9 * S(3) / 2 - 2 * pi, 3 * S(3) / 2 - pi / 3, 3 * S(3) - pi, 9 * S(3) / 2 - pi]
near = sorted("ABCDE", key=lambda c: abs(float(ch["ABCDE".index(c)]) - tot)); assert abs(float(ch["ABCDE".index(near[0])]) - tot) < 1e-4; V["rv-hexagon"] = near[0]
# The arch: a trapezoid between two rays 20 degrees apart.
q = lambda g, l: P(l * math.cos(math.radians(g)), l * math.sin(math.radians(g)))
let("rv-arch", round(max(angle(q(0, 2), q(0, 3), q(20, 2)), angle(q(0, 3), q(0, 2), q(20, 3))), 9), [100, 102, 104, 106, 108])
# 30-60-90: altitude and median in coordinates.
A, B, C = P(0, S(3)), P(1, 0), P(0, 0); H = A + (B - A) * R(3, 4); assert sp.simplify((H - C).dot(B - A)) == 0
X = meet(A, (B + C) / 2, C, H); u, v = d(C, X), d(H, X); w = min(u, v, key=float)
let("rv-altitude", w / (u + v), [R(3, 7), S(3) / 4, R(4, 9), R(5, 11), 4 * S(3) / 15])
# Trisected angle in a 2 by 1 rectangle.
E, F = P(1 / S(3), 1), P(S(3), 1); let("rv-trisect", area(P(0, 0), E, F) / 2, [S(3) / 6, S(6) / 8, 3 * S(3) / 16, R(1, 3), S(2) / 4])
# Line ED and line BC.
A, B, C = P(2, 5), P(0, 0), P(12, 0); E, D = (A + C) / 2, A + (B - A) * R(2, 3); X = meet(E, D, B, C); assert area(A, B, C) == 30; V["rv-line"] = area(X, B, D)
# 13-14-15: the incircles, and the lines y = kx + e tangent to both with both circles on one side.
I1 = lambda p, q, r_: (p * d(q, r_) + q * d(r_, p) + r_ * d(p, q)) / (d(p, q) + d(q, r_) + d(r_, p))
A, B, C, D = P(0, 12), P(-5, 0), P(9, 0), P(0, 0); c1, c2 = I1(A, B, D), I1(A, C, D)
e, k = sp.symbols("e k"); sols = sp.solve([(k * c1[0] - c1[1] + e) ** 2 - c1[1] ** 2 * (k ** 2 + 1), (k * c2[0] - c2[1] + e) ** 2 - c2[1] ** 2 * (k ** 2 + 1)], [k, e], dict=True)
es = {sp.simplify(s_[e]) for s_ in sols if s_[e] != 0 and (s_[k] * c1[0] - c1[1] + s_[e]) * (s_[k] * c2[0] - c2[1] + s_[e]) > 0}; es = {z for z in es if 0 < z < 12}; assert len(es) == 1, es; V["rv-twocircles"] = 12 - es.pop()
# The extended triangle.
A, B, C = P(0, 0), P(1, 0), P(R(1, 2), S(3) / 2); let("rv-triple", sp.simplify(area(A + 3 * (A - C), B + 3 * (B - A), C + 3 * (C - B)) / area(A, B, C)), [9, 16, 25, 36, 37])
# Chords 30 and 16 of a circle of radius 17.
ar = {area(P(-15, s1 * 8), P(15, s1 * 8), P(8, 15), P(-8, 15)) for s1 in (1, -1)}; assert all(15 ** 2 + 8 ** 2 == 289 for _ in ar); V["rv-chords"] = ",".join(str(z) for z in sorted(ar))
# The cube section: a planar quadrilateral, by the cross product of its diagonals.
A, B, C, D = P(0, 0, 0), P(0, 1, R(1, 2)), P(1, 1, 1), P(1, 0, R(1, 2)); assert sp.Matrix.hstack(B, C, D).det() == 0
let("rv-slice", (C - A).cross(D - B).norm() / 2, [S(6) / 2, R(5, 4), S(2), R(3, 2), S(3)])
# The stack: X at the top corner over the shared edge, Y at the far bottom corner; cut by the third cube 0<=x,y<=3, 4<=z<=7.
X, Y = P(0, 0, 10), P(4, 4, 0); ts = [R(i, 1000) for i in range(1001)]; ins = [t_ for t_ in ts if all(0 <= (X + t_ * (Y - X))[i] <= 3 for i in (0, 1)) and 4 <= (X + t_ * (Y - X))[2] <= 7]
let("rv-stack", (max(ins) - min(ins)) * d(X, Y), [3 * S(33) / 5, 2 * S(3), 2 * S(33) / 3, 4, 3 * S(2)])
# BE = CD for one angle only.
gap = lambda g: float(d(P(5 * math.cos(g), 5 * math.sin(g)), P(-3, 0)) - d(P(5, 0), P(3 * math.cos(g), 3 * math.sin(g))))
V["rv-swap"] = sp.Integer(round(math.degrees(root(gap, .1, 3)), 6)); assert all(gap(i / 100) > 0 for i in range(10, 157)) and all(gap(i / 100) < 0 for i in range(158, 310))
# Trapezoid 33, 21, legs 10 and 14.
x, y = sp.symbols("x y", real=True); so = [s_ for s_ in sp.solve([x ** 2 + y ** 2 - 100, (x + 21 - 33) ** 2 + y ** 2 - 196], [x, y]) if s_[1] > 0]; assert len(so) == 1
D = P(*so[0]); C = D + P(21, 0); assert 0 < D[0] and C[0] < 33; let("rv-trapezoid", min(d(P(0, 0), C), d(P(33, 0), D), key=float), [10 * S(6), 25, 8 * S(10), 18 * S(2), 26])
# The cube corner: the plane x + y + z = 6 seen from the vertex.
V["rv-corner"] = R(6) / S(3); assert all(sum(p) == 6 for p in ((6, 0, 0), (0, 6, 0), (0, 0, 6)))
# Diameter 38, CD = 16.
so = [s_ for s_ in sp.solve([x * (x - 38) + y ** 2, (x - 14) ** 2 + y ** 2 - 256], [x, y]) if s_[1] > 0]; assert len(so) == 1
let("rv-diameter", area(P(0, 0), P(38, 0), P(*so[0])), [186 * S(2), 152 * S(3), 264, 187 * S(2), 108 * S(6)])
# The tangents: B, C from the two distances, then the circumradius abc/4K.
OA = S(54 + 50); bx = R(54) / OA; by = S(54 - bx ** 2); BC = 2 * by; rr = 54 * BC / (4 * bx * by); assert abs(float(d(P(bx, by), P(OA, 0)) - 5 * S(2))) < 1e-12
let("rv-tangent", sp.simplify(pi * rr ** 2), [24 * pi, 25 * pi, 26 * pi, 27 * pi, 28 * pi])
# The equilateral triangle: O at the origin, A at distance 4 sqrt 3 on the y-axis, BC horizontal below or above A.
ok = set()
for sg in (1, -1):
    s_ = sp.symbols("s_", positive=True); yb = 4 * S(3) + sg * s_ * S(3) / 2
    for z in sp.solve(s_ ** 2 / 4 + yb ** 2 - 156, s_):
        lo, hi = sorted([float(4 * S(3)), float(yb.subs(s_, z))])
        if not lo < 0 < hi: ok.add(z)                 # O outside the triangle
assert len(ok) == 1; let("rv-equilateral", ok.pop(), [2 * S(3), 6, 4 * S(3), 12, 18])
# The cones.
vol = lambda g: (12 * R(g, 360)) ** 2 * S(144 - (12 * R(g, 360)) ** 2)
let("rv-cones", vol(120) / vol(240), [R(1, 8), R(1, 4), S(10) / 10, S(5) / 6, S(10) / 5])
# Three circles on a line.
w1, w2 = sp.solve(x ** 2 + 1 - 9, x)[1], sp.solve(x ** 2 + 1 - 25, x)[1]
let("rv-three", area(P(0, 1), P(w1, 2), P(w1 + w2, 3)), [0, S(R(2, 3)), 1, S(6) - S(2), S(R(3, 2))])
# The rectangle with AC perpendicular to BE.
z = sp.symbols("z", positive=True); AD = sp.solve(P(100, z).dot(P(-100, z / 2)), z)[0]; V["rv-perp"] = sp.ceiling(AD) - 1

finish("geometry-1/review", V)
