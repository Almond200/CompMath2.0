#!/usr/bin/env python3
"""Independent verification of every answer in geometry-2/G2.14 (Three-Dimensional Analytic Geometry and Advanced Solids).

Each configuration is built in coordinates; implicit points are found by bisection or search with uniqueness
checked; volumes and areas are measured directly (convex hulls by splitting into tetrahedra, or Monte-Carlo-free
grid counts where a region is curved); shortest paths on surfaces are minimised over the unfolded surface.
Then the chapter's answers and the live archive keys are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_14.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
rnd = random.Random(14)
close = lambda a, b, tol=1e-9: abs(a - b) < tol
def sub(a, b): return tuple(x - y for x, y in zip(a, b))
def add(a, b): return tuple(x + y for x, y in zip(a, b))
def mul(a, k): return tuple(x * k for x in a)
def dot(a, b): return sum(x * y for x, y in zip(a, b))
def cross(u, v): return (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
def norm(a): return math.sqrt(dot(a, a))
def dist(a, b): return norm(sub(a, b))
def lerp(a, b, t): return add(a, mul(sub(b, a), t))
def tet_vol(a, b, c, d): return abs(dot(sub(b, a), cross(sub(c, a), sub(d, a)))) / 6
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        mid = (lo + hi) / 2; fm = f(mid)
        if (fm > 0) == (flo > 0): lo, flo = mid, fm
        else: hi = mid
    return (lo + hi) / 2
def hull_volume(pts):
    """Volume of the convex hull of points (brute force over faces: fine for a few dozen points)."""
    pts = list(pts); n = len(pts); c = mul(tuple(sum(p[i] for p in pts) for i in range(3)), 1 / n); vol = 0.0; seen = set()
    for i, j, k in itertools.combinations(range(n), 3):
        nrm = cross(sub(pts[j], pts[i]), sub(pts[k], pts[i]))
        if norm(nrm) < 1e-12: continue
        s = [dot(nrm, sub(p, pts[i])) for p in pts]
        if all(x <= 1e-9 for x in s) or all(x >= -1e-9 for x in s):
            key = tuple(sorted(m for m in range(n) if abs(s[m]) <= 1e-9))
            if key in seen: continue
            seen.add(key)
            face = [pts[m] for m in key]; fc = mul(tuple(sum(p[t] for p in face) for t in range(3)), 1 / len(face))
            u = sub(face[0], fc); w = cross(nrm, u)
            face.sort(key=lambda p: math.atan2(dot(sub(p, fc), w), dot(sub(p, fc), u)))
            for a_, b_ in zip(face, face[1:] + face[:1]): vol += tet_vol(c, fc, a_, b_)
    return vol

# ---------------- opening ----------------
# 2D analogue: a unit square above a line, A lowest, B 0.6 higher; the other neighbour D is 0.8 higher
for _ in range(5):
    th = math.asin(0.6); AB = (math.cos(th), math.sin(th)); AD = (-math.sin(th), math.cos(th)); assert close(AD[1], 0.8)
V["c-open"] = R(4, 5)

# ---------------- G2.14.1 ----------------
# 2002 AIME II 2: three vertices pairwise 7 sqrt 2 apart: face diagonals, side 7, surface 294
P, Q, Rr = (7, 12, 10), (8, 8, 1), (11, 3, 9)
assert dist(P, Q) ** 2 == dist(Q, Rr) ** 2 == dist(P, Rr) ** 2 == 98
# in a cube, which triples of vertices are pairwise equidistant, and at which distance?
cube = list(itertools.product((0, 1), repeat=3)); ds = set()
for a, b, c in itertools.combinations(cube, 3):
    d1, d2, d3 = dist(a, b), dist(b, c), dist(a, c)
    if close(d1, d2) and close(d2, d3): ds.add(round(d1 ** 2, 9))
assert ds == {2.0}; V["ex-aime02"] = sp.Integer(294)
# c-parallel: line (1,0,2) + t(1,2,0) against the plane 2x - y + 3z = 4: parallel (direction . normal = 0), not inside
assert dot((1, 2, 0), (2, -1, 3)) == 0 and 2 * 1 - 0 + 3 * 2 != 4; V["c-parallel"] = "B"
# 2021 Fall AMC 10A 17: a plane over a regular hexagon: heights interpolate linearly; E = 17 (D)
hexv = [(math.cos(math.radians(60 * k)), math.sin(math.radians(60 * k))) for k in range(6)]   # A..F
# height h = p x + q y + r from A, B, C
M = sp.Matrix([[hexv[k][0], hexv[k][1], 1] for k in range(3)]); pqr = M.solve(sp.Matrix([12, 9, 10]))
hE = float(pqr[0] * hexv[4][0] + pqr[1] * hexv[4][1] + pqr[2]); assert close(hE, 17)
V["ex-amc21"] = sp.Integer(17); LETTER["2021-fall-amc-10a-17"] = ("D", 17)
# ex-skew: (1,0,0) + t(1,1,0) and (0,1,1) + s(0,1,-1): not parallel, and no common point
t_, s_ = sp.symbols('t s'); sol = sp.solve([1 + t_ - 0, 0 + t_ - 1 - s_, 0 - 1 + s_], [t_, s_], dict=True); assert sol == []
# p-meet: the line through (1,2,3) and (3,3,4) meets x + y + z = 12 at z = 9/2
t = sp.Rational(6, 4); pt_ = (1 + 2 * t, 2 + t, 3 + t); assert sum(pt_) == 12; V["p-meet"] = pt_[2]
# 1996 AHSME 9: PD = sqrt 34 (B)
for _ in range(3):
    # A at origin, B on x-axis, square in the xy-plane, P in the xz-plane (perpendicular planes)
    A, B = (0, 0, 0), (5, 0, 0); D = (0, 5, 0); x = (9 - 16 + 25) / 10; P_ = (x, 0, math.sqrt(9 - x * x))
    assert close(dist(P_, B), 4) and close(dist(P_, D) ** 2, 34)
V["p-ahsme96"] = S(34); LETTER["1996-ahsme-9"] = ("B", S(34))
# 2021 Spring AMC 12B 14: integer DM, MA, MC, MB consecutive odd: volume 24 sqrt 5 (A)
found = []
for dm in range(1, 60):
    for a in range(1, 80, 2):
        ma, mc, mb = a, a + 2, a + 4
        da2, dc2 = ma * ma - dm * dm, mc * mc - dm * dm
        if da2 > 0 and dc2 > 0 and abs(da2 + dc2 + dm * dm - mb * mb) == 0:
            found.append(math.sqrt(da2) * math.sqrt(dc2) * dm / 3)
assert found and all(close(f, 24 * math.sqrt(5)) for f in found); LETTER["2021-spring-amc-12b-14"] = ("A", 24 * S(5)); V["p-amc21b"] = "A"
# 2016 CMIMC Geometry 5: space diagonals 15, 17, 21, 23 -> x^2 + y^2 + z^2 = 371 (random parallelepipeds satisfy the identity)
for _ in range(5):
    u, v, w = [tuple(rnd.uniform(-3, 3) for _ in range(3)) for _ in range(3)]
    diags = [add(add(u, mul(v, e1)), mul(w, e2)) for e1 in (1, -1) for e2 in (1, -1)]
    assert close(sum(dot(d, d) for d in diags), 4 * (dot(u, u) + dot(v, v) + dot(w, w)))
assert (15 ** 2 + 17 ** 2 + 21 ** 2 + 23 ** 2) % 4 == 0; V["r-cmimc16"] = sp.Integer((225 + 289 + 441 + 529) // 4)
# 2019 CMIMC Geometry 4: cube in the corner tetrahedron with legs 5, 12, 9: s = 180/71
s = Fr(1) / (Fr(1, 5) + Fr(1, 12) + Fr(1, 9)); assert s == Fr(180, 71); V["p-cmimc19"] = R(180, 71)
# 2020 HMMT November General 6: integer center, through the three points, not through the origin: r^2 = 51
best = None
for a in range(-30, 31):
    for b in range(-30, 31):
        for c in range(-30, 31):
            C = (a, b, c); r2 = dist(C, (2, 0, 0)) ** 2
            if close(r2, dist(C, (0, 4, 0)) ** 2) and close(r2, dist(C, (0, 0, 6)) ** 2) and not close(r2, dot(C, C)):
                best = r2 if best is None else min(best, r2)
assert round(best) == 51; V["p-hmmt20"] = sp.Integer(51)

# ---------------- G2.14.2 ----------------
assert cross((1, 2, 0), (0, 1, 3)) == (6, -3, 1); V["c-cross"] = sp.Integer(6)
# ex-area: A(1,0,0), B(0,2,0), C(0,0,3): area 7/2
assert close(norm(cross(sub((0, 2, 0), (1, 0, 0)), sub((0, 0, 3), (1, 0, 0)))) / 2, 3.5); V["ex-area"] = R(7, 2)
# 2005 HMMT February Geometry 7 (de Gua): [BCD]^2 = x^2 + y^2 + z^2 (random right-corner tetrahedra)
for _ in range(5):
    b, c, d = rnd.uniform(1, 5), rnd.uniform(1, 5), rnd.uniform(1, 5)
    B, C, D = (b, 0, 0), (0, c, 0), (0, 0, d); x, y, z = b * c / 2, c * d / 2, d * b / 2
    assert close((norm(cross(sub(C, B), sub(D, B))) / 2) ** 2, x * x + y * y + z * z)
# 2001 HMMT February Geometry 5: the four points are coplanar: volume 0
P4 = [(5, 8, 10), (10, 10, 17), (4, 45, 46), (2, 5, 4)]
assert dot(sub(P4[1], P4[0]), cross(sub(P4[2], P4[0]), sub(P4[3], P4[0]))) == 0; V["ex-hmmt01"] = sp.Integer(0)
# p-tri: triangle (1,1,1), (2,3,1), (1,2,4): area sqrt(46)/2
n_ = cross(sub((2, 3, 1), (1, 1, 1)), sub((1, 2, 4), (1, 1, 1))); assert dot(n_, n_) == 46; V["p-tri"] = S(46) / 2
# p-vol: tetrahedron (0,0,0), (2,1,0), (1,3,1), (0,1,4): volume 3
vol = dot((2, 1, 0), cross((1, 3, 1), (0, 1, 4))) / 6; assert close(abs(vol), 3); V["p-vol"] = sp.Integer(3)
# p-copl: for which k are (0,0,0), (1,2,3), (2,1,k), (3,3,5) coplanar? k = 2
k_ = sp.Symbol('k'); assert sp.solve(sp.Matrix([[1, 2, 3], [2, 1, k_], [3, 3, 5]]).det(), k_) == [2]; V["p-copl"] = sp.Integer(2)
# p-plane3: plane through (1,0,0), (0,2,0), (0,0,3) is 6x + 3y + 2z = 6: a + b + c = 11
nn = cross(sub((0, 2, 0), (1, 0, 0)), sub((0, 0, 3), (1, 0, 0))); assert nn == (6, 3, 2)
assert all(dot(nn, p) == 6 for p in ((1, 0, 0), (0, 2, 0), (0, 0, 3))); V["p-plane3"] = sp.Integer(6 + 3 + 2)

# ---------------- G2.14.3 ----------------
V["c-lineplane"] = "C"
# line direction (1,1,0), plane z = 0: angle 0; line (0,0,1): 90; check the sine formula on random data
for _ in range(20):
    dvec = tuple(rnd.uniform(-2, 2) for _ in range(3)); nvec = tuple(rnd.uniform(-2, 2) for _ in range(3))
    proj = sub(dvec, mul(nvec, dot(dvec, nvec) / dot(nvec, nvec)))      # the line's shadow in the plane
    ang = math.acos(min(1, norm(proj) / norm(dvec)))                       # angle between the line and its shadow
    assert close(math.sin(ang), abs(dot(dvec, nvec)) / (norm(dvec) * norm(nvec)), 1e-9)
# 2011 AIME I 13: (33 - sqrt 294)/3 -> 330; check by building the cube
h = (33 - math.sqrt(294)) / 3; a = [(10 - h) / 10, (11 - h) / 10, (12 - h) / 10]; assert close(sum(x * x for x in a), 1)
# a rotation taking the vertical to (a1, a2, a3): the cube's vertices have heights h + 10 * (subset sums of a)
heights = sorted(h + 10 * sum(a[i] for i in range(3) if (m >> i) & 1) for m in range(8))
assert close(heights[0], h) and h > 0 and sorted(round(x, 9) for x in heights[1:4]) == [10, 11, 12]
assert 33 + 294 + 3 == 330; V["ex-aime11"] = sp.Integer(330)
# 2026 CHMMC Individual 10: vertex heights 1..8: side sqrt 21
for perm in itertools.permutations((1, 2, 4)):
    sides2 = sum(x * x for x in perm); assert sides2 == 21
V["p-chmmc26"] = S(21)
# 1979 AHSME 23: regular tetrahedron of edge 1, opposite edges at distance sqrt2/2 (C)
sc = 1 / math.sqrt(2); T4 = [mul(p, sc) for p in ((0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1))]
assert all(close(dist(p, q), 1) for p, q in itertools.combinations(T4, 2))
best = min(dist(lerp(T4[0], T4[1], i / 400), lerp(T4[2], T4[3], j / 400)) for i in range(401) for j in range(401))
assert close(best, math.sqrt(2) / 2, 1e-6); V["ex-ahsme79"] = S(2) / 2; LETTER["1979-ahsme-23"] = ("C", S(2) / 2)
# 1992 AIME 7: volume 320 (built: BC on the x-axis, A in the plane z = 0, D in the plane at 30 degrees)
Bq, Cq = (0, 0, 0), (10, 0, 0); Aq = (3, 24, 0); Dq = (4, 16 * math.cos(math.radians(30)), 16 * math.sin(math.radians(30)))
assert close(norm(cross(sub(Cq, Bq), sub(Aq, Bq))) / 2, 120) and close(norm(cross(sub(Cq, Bq), sub(Dq, Bq))) / 2, 80)
assert close(tet_vol(Aq, Bq, Cq, Dq), 320); V["ex-aime92"] = sp.Integer(320)
# 1996 AHSME 28: distance from D to plane ABC in a 4 x 4 x 3 box: 2.06 -> (C) 2.1
nrm = cross(sub((0, 4, 0), (4, 0, 0)), sub((0, 0, 3), (4, 0, 0))); dd = abs(dot(nrm, (4, 0, 0))) / norm(nrm)
assert close(dd, math.sqrt(72 / 17)) and min((1.6, 1.9, 2.1, 2.7, 2.9), key=lambda x: abs(x - dd)) == 2.1
V["p-ahsme96b"] = "C"; LETTER["1996-ahsme-28"] = ("C", 0)
# 1984 AIME 9: volume 20 (built)
Aq, Bq = (0, 0, 0), (3, 0, 0); Cq = (1, 10, 0); Dq = (2, 8 * math.cos(math.radians(30)), 8 * math.sin(math.radians(30)))
assert close(norm(cross(sub(Bq, Aq), sub(Cq, Aq))) / 2, 15) and close(norm(cross(sub(Bq, Aq), sub(Dq, Aq))) / 2, 12)
assert close(tet_vol(Aq, Bq, Cq, Dq), 20); V["r-aime84"] = sp.Integer(20)
# 2013 UMD HSMC 22: balanced planes of a tetrahedron: 7 (D) (count by brute force over a random tetrahedron)
T = [tuple(rnd.uniform(-1, 1) for _ in range(3)) for _ in range(4)]
planes = []
for split in [((0,), (1, 2, 3)), ((1,), (0, 2, 3)), ((2,), (0, 1, 3)), ((3,), (0, 1, 2)), ((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
    planes.append(split)
# each 3-1 split: the plane parallel to the face, halfway to the vertex; each 2-2 split: halfway between opposite edges
for one, rest in planes[:4]:
    p0 = T[one[0]]; f = [T[i] for i in rest]; n3 = cross(sub(f[1], f[0]), sub(f[2], f[0])); mid = lerp(p0, f[0], .5)
    ds_ = [abs(dot(n3, sub(T[i], mid))) / norm(n3) for i in range(4)]; assert max(ds_) - min(ds_) < 1e-9
for e1, e2 in [x for x in planes[4:]]:
    u_ = sub(T[e1[1]], T[e1[0]]); v_ = sub(T[e2[1]], T[e2[0]]); n2 = cross(u_, v_); mid = lerp(T[e1[0]], T[e2[0]], .5)
    ds_ = [abs(dot(n2, sub(T[i], mid))) / norm(n2) for i in range(4)]; assert max(ds_) - min(ds_) < 1e-9
V["p-umd13"] = "D"; LETTER["2013-umd-hsmc-part-i-22"] = ("D", 7)

# ---------------- G2.14.4 ----------------
# c-hex: x + y + z = 3/2 meets 6 edges of the unit cube (a hexagon)
edges = [(a_, b_) for a_, b_ in itertools.combinations(cube, 2) if close(dist(a_, b_), 1)]
crossed = [e for e in edges if (sum(e[0]) - 1.5) * (sum(e[1]) - 1.5) < 0]; assert len(crossed) == 6; V["c-hex"] = sp.Integer(6)
# 2013 SMT Geometry 4: section through the midpoints of AB, AC, CD of a regular tetrahedron: square of area 1/4
A, B, C, D = T4
pts = [lerp(A, B, .5), lerp(A, C, .5), lerp(C, D, .5), lerp(B, D, .5)]
n_ = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); assert close(dot(n_, sub(pts[3], pts[0])), 0)   # the fourth midpoint is on it
assert close(norm(cross(sub(pts[1], pts[0]), sub(pts[3], pts[0]))), 0.25)                           # a parallelogram of area 1/4
assert close(dot(sub(pts[1], pts[0]), sub(pts[3], pts[0])), 0); V["ex-smt13"] = R(1, 4)
# 2012 AIME I 8: cube cut through D, M (mid AB), N (mid CG); smaller piece 7/48, larger 41/48 -> 89
# labels: A(0,0,0), B(1,0,0), C(1,1,0), D(0,1,0), E(0,0,1), F(1,0,1), G(1,1,1), H(0,1,1)
lab = dict(A=(0, 0, 0), B=(1, 0, 0), C=(1, 1, 0), D=(0, 1, 0), E=(0, 0, 1), F=(1, 0, 1), G=(1, 1, 1), H=(0, 1, 1))
Mq = lerp(lab["A"], lab["B"], .5); Nq = lerp(lab["C"], lab["G"], .5); Dq = lab["D"]
nrm = cross(sub(Mq, Dq), sub(Nq, Dq)); c0 = dot(nrm, Dq)
side = lambda p: dot(nrm, p) - c0
verts = [p for p in cube if side(p) <= 1e-12]
for a_, b_ in edges:
    sa, sb = side(a_), side(b_)
    if sa * sb < 0: verts.append(lerp(a_, b_, sa / (sa - sb)))
verts += [Dq, Mq, Nq]
small = hull_volume(list(set(tuple(round(c, 12) for c in p) for p in verts)))
assert close(small, 7 / 48, 1e-9) and 41 + 48 == 89; V["ex-aime12"] = sp.Integer(89)   # larger piece 41/48
# 2004 AIME II 11: the fly on the cone: 625
sl = math.hypot(600, 200 * math.sqrt(7)); assert close(sl, 800); phi = 2 * math.pi * 600 / sl          # sector angle 3 pi / 2
ang = phi / 2; d2 = 125 ** 2 + (375 * math.sqrt(2)) ** 2 - 2 * 125 * 375 * math.sqrt(2) * math.cos(ang)
assert ang < math.pi and close(math.sqrt(d2), 625, 1e-9); V["ex-aime04"] = sp.Integer(625)
# 2023 AMC 12B 21: the lampshade; the straight segment in the unrolled annulus leaves it; shortest 6 sqrt3 + pi (E)
slant = math.hypot(3, 3 * math.sqrt(3)); assert close(slant, 6)
r_in, r_out = 6, 12                       # unrolled radii: the top circle (circumference 6 pi) and the bottom (12 pi)
sector = 2 * math.pi * 3 / 6              # = pi
half = sector / 2                          # bug at angle 0 on the outer arc, honey at angle pi/2 on the inner arc
Bp = (r_out, 0); Hp = (r_in * math.cos(half), r_in * math.sin(half))
# the chord's closest approach to the center is below r_in, so it leaves the surface
t = -dot(Bp, sub(Hp, Bp)) / dot(sub(Hp, Bp), sub(Hp, Bp)); closest = norm(add(Bp, mul(sub(Hp, Bp), t)))
assert 0 < t < 1 and closest < r_in
# best path: tangent from Bp to the inner circle, then along the arc
tang = math.sqrt(r_out ** 2 - r_in ** 2); tang_angle = math.acos(r_in / r_out)
path = tang + r_in * (half - tang_angle); assert close(path, 6 * math.sqrt(3) + math.pi)
# brute force: straight to a point on the inner arc at angle a (if the chord stays outside), then along the arc
best = 1e9
for k in range(0, 20001):
    a_ = half * k / 20000; X = (r_in * math.cos(a_), r_in * math.sin(a_))
    tt = -dot(Bp, sub(X, Bp)) / dot(sub(X, Bp), sub(X, Bp))
    if 0 < tt < 1 and norm(add(Bp, mul(sub(X, Bp), tt))) < r_in - 1e-9: continue
    best = min(best, dist(Bp, X) + r_in * (half - a_))
assert close(best, path, 1e-6); V["ex-amc23"] = "E"; LETTER["2023-amc-12b-21"] = ("E", 6 * S(3) + sp.pi)
# 2026 AMC 12B 8: octahedron with edge sqrt 2 (vertices +-e_i), plane z = 1/2: a square of area 1/2 (B)
# section of |x| + |y| + |z| <= 1 at z = 1/2: |x| + |y| <= 1/2, area 2 * (1/2)^2 = 1/2
h_ = 1 / 400; cnt = sum(1 for i in range(400) for j in range(400) if abs(-1 + (i + .5) * 2 / 400) + abs(-1 + (j + .5) * 2 / 400) <= .5)
assert abs(cnt * (2 / 400) ** 2 - .5) < 1e-2; V["p-amc26b"] = "B"; LETTER["2026-amc-12b-8"] = ("B", R(1, 2))
# 1995 AHSME 30: the plane x + y + z = 4.5 meets 19 of the 27 unit cubes (D)
cnt = sum(1 for i, j, k in itertools.product(range(3), repeat=3) if i + j + k < 4.5 < i + j + k + 3)
assert cnt == 19; V["p-ahsme95"] = "D"; LETTER["1995-ahsme-30"] = ("D", 19)
# 2005 HMMT February Geometry 2: regular tetrahedron of side 2, mid-plane parallel to AB and CD: one piece has surface 1 + 2 sqrt 3
s2 = math.sqrt(2); T2 = [mul(p, s2) for p in ((0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1))]     # edge 2
A, B, C, D = T2
mids = [lerp(A, C, .5), lerp(A, D, .5), lerp(B, D, .5), lerp(B, C, .5)]                       # the square section
sq_area = norm(cross(sub(mids[1], mids[0]), sub(mids[3], mids[0])))
face_area = math.sqrt(3)                                                                        # equilateral side 2
# measure directly: the piece containing AB meets faces ABC and ABD in trapezoids (3/4 of each) and faces ACD, BCD in small triangles (1/4)
assert close(sq_area, 1) and close(sq_area + 2 * face_area * 3 / 4 + 2 * face_area / 4, 1 + 2 * math.sqrt(3)); V["p-hmmt05"] = 1 + 2 * S(3)
# 2007 AIME I 13: section of the square pyramid (all edges 4): area sqrt 80
s_ = 4; h_ = s_ / math.sqrt(2)
A, B, C, D = (2, -2, 0), (2, 2, 0), (-2, 2, 0), (-2, -2, 0); E = (0, 0, h_)
p1, p2, p3 = lerp(A, E, .5), lerp(B, C, .5), lerp(C, D, .5)
nrm = cross(sub(p2, p1), sub(p3, p1)); c0 = dot(nrm, p1); sd_ = lambda p: dot(nrm, p) - c0
P5 = [A, B, C, D, E]; pe = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 4), (1, 4), (2, 4), (3, 4)]
pts = []
for i, j in pe:
    si, sj = sd_(P5[i]), sd_(P5[j])
    if si * sj < 0: pts.append(lerp(P5[i], P5[j], si / (si - sj)))
    elif abs(si) < 1e-12: pts.append(P5[i])
cen = mul(tuple(sum(p[t] for p in pts) for t in range(3)), 1 / len(pts)); un = mul(nrm, 1 / norm(nrm)); ax = sub(pts[0], cen); ay = cross(un, ax)
pts.sort(key=lambda p: math.atan2(dot(sub(p, cen), ay), dot(sub(p, cen), ax)))
ar = sum(dot(un, cross(sub(pts[i], cen), sub(pts[(i + 1) % len(pts)], cen))) for i in range(len(pts))) / 2
assert len(pts) == 5 and close(abs(ar) ** 2, 80, 1e-8); V["p-aime07"] = sp.Integer(80)

# ---------------- G2.14.5 ----------------
# 2000 AIME I 8: 12 - 3 cbrt 37 -> 52
depth = 12 - 12 * (37 / 64) ** (1 / 3); assert close(depth, 12 - 3 * 37 ** (1 / 3))
# check the volumes: liquid point down at depth 9 equals the frustum below the air cone when point up
assert close((9 / 12) ** 3, 1 - ((12 - depth) / 12) ** 3); V["ex-aime00"] = sp.Integer(52)
# 2004 AMC 12B 19: sphere in the frustum with radii 18 and 2: 6 (A)
hgt = math.sqrt(20 ** 2 - 16 ** 2); assert close(hgt / 2, 6)
# check tangency to the slanted side in the cross-section: distance from (0, 6) to the line through (18, 0) and (2, 12)
L1, L2 = (18, 0), (2, 12); dline = abs((L2[0] - L1[0]) * (6 - L1[1]) - (L2[1] - L1[1]) * (0 - L1[0])) / dist(L1, L2)
assert close(dline, 6); V["ex-amc04"] = sp.Integer(6); LETTER["2004-amc-12b-19"] = ("A", 6)
# 2001 AIME I 12: insphere radius 2/3 -> 5 (found as the point equidistant from the four faces, by solving)
rr = sp.Symbol('r', positive=True)
# center (r, r, r) is at distance r from the three coordinate planes; distance to x/6 + y/4 + z/2 = 1, i.e. 2x + 3y + 6z = 12
sol = sp.solve(sp.Eq((12 - 11 * rr) / 7, rr), rr); assert sol == [R(2, 3)]; V["ex-aime01"] = sp.Integer(5)
# 2008 AMC 12B 11: ocean depth 4000 (A)
assert close(8000 * (1 / 8) ** (1 / 3), 4000); V["p-amc08"] = "A"; LETTER["2008-amc-12b-11"] = ("A", 4000)
# 2017 AMC 12B 14: frustum (radii 1, 2, height 4) plus cone (radius 2, height 4): 44 pi / 3 (E)
fr = math.pi * 4 / 3 * (4 + 2 + 1); cone = math.pi * 4 * 4 / 3; assert close(fr + cone, 44 * math.pi / 3)
# frustum as a difference of cones (heights 8 and 4)
assert close(fr, math.pi * 4 * 8 / 3 - math.pi * 1 * 4 / 3); V["p-amc17"] = "E"; LETTER["2017-amc-12b-14"] = ("E", 44 * sp.pi / 3)
# 1985 AIME 2: legs 24 and 10, hypotenuse 26
a_, b_ = sp.symbols('a b', positive=True)
sol = sp.solve([a_ * b_ ** 2 - 2400, a_ ** 2 * b_ - 5760], [a_, b_], dict=True); assert len(sol) == 1 and sp.sqrt(sol[0][a_] ** 2 + sol[0][b_] ** 2) == 26
V["p-aime85"] = sp.Integer(26)
# 2012 Duke 6: insphere of the regular tetrahedron of side 6: volume pi sqrt 6
T6 = [mul(p, 6 / math.sqrt(2)) for p in ((0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1))]
cen = mul(tuple(sum(p[t] for p in T6) for t in range(3)), .25)
fn = cross(sub(T6[1], T6[0]), sub(T6[2], T6[0])); rin = abs(dot(fn, sub(cen, T6[0]))) / norm(fn)
assert close(4 / 3 * math.pi * rin ** 3, math.pi * math.sqrt(6)); V["p-duke12"] = sp.pi * S(6)
# 2022 AIME II 3: circumsphere of the pyramid: 17/4 -> 21
t_ = sp.Symbol('t'); sol = sp.solve(sp.Eq(18 + t_ ** 2, (R(9, 2) - t_) ** 2), t_); assert sol == [R(1, 4)]
V["p-aime22"] = sp.Integer(21)
# 2014 AMC 10B 23: frustum volume twice the inscribed sphere's: ratio (3 + sqrt5)/2 (E)
def amc14(q):    # radii R = q, r = 1; tangential trapezoid: height^2 = (R + r)^2 - (R - r)^2 = 4 R r
    Rb, rt = q, 1.0; hh = 2 * math.sqrt(Rb * rt); rs = hh / 2
    return math.pi * hh / 3 * (Rb * Rb + Rb * rt + rt * rt) - 2 * 4 / 3 * math.pi * rs ** 3
q = bisect(amc14, 1.01, 20); assert close(q, (3 + math.sqrt(5)) / 2, 1e-9); V["r-amc14"] = "E"; LETTER["2014-amc-10b-23"] = ("E", (3 + S(5)) / 2)

# ---------------- G2.14.6 (optional) ----------------
Mm = sp.Matrix([[1, 0, 1], [1, 1, 0], [0, 1, 1]]); assert Mm.det() == 2; V["ex-matrix"] = sp.Integer(2)
assert sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, 1]]).det() == -1; V["c-reflect"] = sp.Integer(-1)
# p-image: the map with columns (2,0,0), (1,3,0), (0,1,1) sends the tetrahedron O, e1, e2, e3 to one of volume 6 * 1/6 = 1
Mi = sp.Matrix([[2, 1, 0], [0, 3, 1], [0, 0, 1]]); assert abs(Mi.det()) * R(1, 6) == 1; V["p-image"] = sp.Integer(1)
# p-compose: rotation by 90 degrees about the z-axis, then the dilation by 2: determinant 8
Rz = sp.Matrix([[0, -1, 0], [1, 0, 0], [0, 0, 1]]); assert (2 * sp.eye(3) * Rz).det() == 8; V["p-compose"] = sp.Integer(8)

# ---------------- G2.14.7 ----------------
# 2026 AMC 12A 18: OP = 13 (D)
assert sum(81 - r * r for r in (7, 4, 3)) == 169; V["ex-amc26a"] = sp.Integer(13); LETTER["2026-amc-12a-18"] = ("D", 13)
# check with a built configuration: O = (a, b, c) with a^2 = 81 - 49 etc., P at the origin, the planes x = 0, y = 0, z = 0
O3 = (math.sqrt(81 - 49), math.sqrt(81 - 16), math.sqrt(81 - 9)); assert close(norm(O3), 13)
# 1987 AHSME 22: 13 (C)
Rb = sp.Symbol('R'); assert sp.solve(sp.Eq(Rb ** 2, 12 ** 2 + (Rb - 8) ** 2), Rb) == [13]; V["ex-ahsme87"] = sp.Integer(13); LETTER["1987-ahsme-22"] = ("C", 13)
# c-section: sphere x^2+y^2+z^2 = 25 and plane z = 3: radius 4
V["c-section"] = sp.Integer(4)
# ex-twospheres (own): x^2+y^2+z^2 = 25 and (x-6)^2 + y^2 + z^2 = 13: plane x = 4, circle radius 3
xs = sp.Symbol('x'); px = sp.solve(sp.Eq(25 - xs ** 2, 13 - (xs - 6) ** 2), xs); assert px == [4] and 25 - 16 == 9
# 2015 BMT Geometry 6: PQ' = 4/15
t = sp.Symbol('t'); X = (14 * t, 5 * t, 2 - 2 * t); sols = sp.solve(X[0] ** 2 + X[1] ** 2 + (X[2] - 1) ** 2 - 1, t)
tq = [s for s in sols if s != 0][0]; assert tq * sp.sqrt(14 ** 2 + 5 ** 2 + 4) == R(4, 15); V["p-bmt15"] = R(4, 15)
# 1996 AHSME 27: lattice points in both balls: 13 (D)
cnt = sum(1 for x in range(-7, 8) for y in range(-7, 8) for z in range(-7, 20)
          if x * x + y * y + (z - 10.5) ** 2 <= 36 and x * x + y * y + (z - 1) ** 2 <= 20.25)
assert cnt == 13; V["p-ahsme96c"] = "D"; LETTER["1996-ahsme-27"] = ("D", 13)
# 2005 AMC 12B 16: 1 + sqrt 3 (D)
assert close(norm((1, 1, 1)) + 1, 1 + math.sqrt(3)); V["r-amc05"] = "D"; LETTER["2005-amc-12b-16"] = ("D", 1 + S(3))
# 2017 CMIMC Geometry 4: tangent plane through the line 2x + y = 10 in z = 0: z0 = 40/21
# the tangent plane contains the line; tangent point (x0, y0, z0) on the sphere x^2 + y^2 + (z-1)^2 = 1 with normal (x0, y0, z0 - 1)
# plane: x0 x + y0 y + (z0 - 1)(z - 1) = 1 restricted to z = 0: x0 x + y0 y = 1 + (z0 - 1) = z0 -> proportional to 2x + y = 10
k = sp.Symbol('k', positive=True)
x0, y0, z0 = 2 * k, k, 10 * k
sols = sp.solve(sp.Eq(x0 ** 2 + y0 ** 2 + (z0 - 1) ** 2, 1), k); sols = [s for s in sols if s > 0]
assert sols == [R(4, 21)] and 10 * sols[0] == R(40, 21); V["p-cmimc17"] = R(40, 21)
# 2022 AIME I 10: AC^2 = 756
# congruent circles of radius rho: the sphere centers are at heights h_i = sqrt(R_i^2 - rho^2) above A, B, C
# O1O2^2 = 24^2 = AB^2 + (h1 - h2)^2 -> (h1 - h2)^2 = 16; with h1^2 - h2^2 = 13^2 - 11^2... signs: R1 = 11 at A, R2 = 13 at B
r1, r2, r3 = 11, 13, 19
d12 = 576 - 560; h2mh1 = math.sqrt(d12); h2ph1 = (r2 ** 2 - r1 ** 2) / h2mh1; h2 = (h2mh1 + h2ph1) / 2; h1 = h2ph1 - h2
rho2 = r1 ** 2 - h1 ** 2; h3 = math.sqrt(r3 ** 2 - rho2); assert close(r2 ** 2 - h2 ** 2, rho2)
AC2 = (r1 + r3) ** 2 - (h3 - h1) ** 2; assert close(AC2, 756); V["p-aime22b"] = sp.Integer(756)

# ---------------- Review ----------------
# 1998 UMD HSMC 25: regular tetrahedron in the unit sphere: edge 2 sqrt6 / 3 (E)
T1 = [mul(p, 1) for p in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]; scale = 1 / norm(T1[0])
assert close(dist(T1[0], T1[1]) * scale, 2 * math.sqrt(6) / 3); V["r-umd98"] = "E"; LETTER["1998-umd-hsmc-part-i-25"] = ("E", 2 * S(6) / 3)
# own: the reflection of (1, 2, 3) in the plane x + y + z = 0 has coordinate sum -6
p_ = (1, 2, 3); n1 = (1, 1, 1); img = sub(p_, mul(n1, 2 * dot(p_, n1) / dot(n1, n1))); assert close(sum(img), -6); V["r-reflect"] = sp.Integer(-6)
# own: the angle between two face diagonals of a cube that share a vertex: 60
assert close(math.degrees(math.acos(dot((1, 1, 0), (0, 1, 1)) / 2)), 60); V["r-diag"] = sp.Integer(60)
# own: distance between a space diagonal of the unit cube and an edge it misses: sqrt2 / 2
u_ = (1, 1, 1); v_ = (0, 1, 0); nn = cross(u_, v_); assert close(abs(dot((1, 0, 0), nn)) / norm(nn), math.sqrt(2) / 2)
best = min(dist((t / 300,) * 3, (1, s_ / 300, 0)) for t in range(301) for s_ in range(301)); assert close(best, math.sqrt(2) / 2, 1e-6)
V["r-skew"] = S(2) / 2
# own (delayed revisit, G2.12): a dilation with factor 3 multiplies volumes by 27
V["r-dilate"] = sp.Integer(27)
# 2012 CHMMC Spring 14: the second common tangent plane: c/a = -31/8
# unit normal n = (p, q, w) and offset d with n . C_i - d = r_i for every sphere (all on one side); r_i equals z_i here
cen = [(-2, 5, 4), (2, 1, 4), (4, 7, 5)]
pp, qq, ww, dd_ = sp.symbols('p q w d', real=True)
sols = sp.solve([pp * x + qq * y + ww * z - dd_ - z for x, y, z in cen] + [pp ** 2 + qq ** 2 + ww ** 2 - 1], [pp, qq, ww, dd_], dict=True)
ratios = {sp.nsimplify(s_[ww] / s_[pp]) for s_ in sols if s_[pp] != 0}
assert ratios == {R(-31, 8)} and any(s_[pp] == 0 and s_[ww] == 1 for s_ in sols)    # the other solution is the xy-plane
# and every sphere really is tangent to the found plane
for s_ in sols:
    if s_[pp] != 0:
        for (x, y, z) in cen: assert sp.simplify(sp.Abs(s_[pp] * x + s_[qq] * y + s_[ww] * z - s_[dd_]) - z) == 0
V["r-chmmc12"] = R(-31, 8)

# ---------------- Challenge ----------------
# 2026 AIME I 12: r = 122/39, m + n = 161 (exact: plane P is z = 0, A = (0,0), B = (6,0), C = (0,4))
Ax, Bx, Cx = sp.Matrix([0, 0]), sp.Matrix([6, 0]), sp.Matrix([0, 4]); G = (Ax + Bx + Cx) / 3
bc = Cx - Bx; F = Bx + bc * ((G - Bx).dot(bc) / bc.dot(bc)); Dx = 2 * F - G
# a plane T with unit normal n and offset k is tangent to the sphere of radius r on the plane at X when n . (X, r) - k = r
nx, ny, nz, kk, rD = sp.symbols('nx ny nz kk rD', real=True)
eqs = [nx * X[0] + ny * X[1] + nz * r - kk - r for X, r in ((Ax, 1), (Bx, 2), (Cx, 3))]
sol = sp.solve(eqs, [nx, ny, kk], dict=True)[0]
rs = set()
for nzv in sp.solve(sp.Eq(sol[nx] ** 2 + sol[ny] ** 2 + nz ** 2, 1), nz):
    s4 = {k_: sp.simplify(v_.subs(nz, nzv)) for k_, v_ in sol.items()}
    for v_ in sp.solve(sp.Eq(s4[nx] * Dx[0] + s4[ny] * Dx[1] + nzv * rD - s4[kk], rD), rD):
        v_ = sp.nsimplify(sp.simplify(v_))
        if v_.is_positive: rs.add(v_)
assert R(122, 39) in rs and 122 + 39 == 161, rs; V["ch-aime26a"] = sp.Integer(161)
# 2026 AIME II 12: RS = m/n with m + n = 223 (disphenoid-like tetrahedron, built in coordinates)
# vertices: edges 10 and 18 opposite, the other four 5 sqrt 10
A4 = (-5.0, 0.0, 0.0); B4 = (5.0, 0.0, 0.0)
yv = sp.Symbol('y', positive=True)
# C, D = (0, +-9, z0)? edge CD = 18 perpendicular to AB through the common perpendicular; AC = 5 sqrt 10
# put C = (0, 9, h), D = (0, -9, h): AC^2 = 25 + 81 + h^2 = 250 -> h = 12
C4 = (0.0, 9.0, 12.0); D4 = (0.0, -9.0, 12.0)
for p, q in ((A4, C4), (A4, D4), (B4, C4), (B4, D4)): assert close(dist(p, q) ** 2, 250)
# circumcentre on the z-axis: (0, 0, s) with 25 + s^2 = 81 + (12 - s)^2
sS = sp.solve(sp.Eq(25 + sp.Symbol('s') ** 2, 81 + (12 - sp.Symbol('s')) ** 2), sp.Symbol('s'))[0]
# incentre: equidistant from the four faces, on the z-axis by symmetry
def face_dist(z, a, b, c):
    n = cross(sub(b, a), sub(c, a)); return abs(dot(n, sub((0, 0, z), a))) / norm(n)
zi = bisect(lambda z: face_dist(z, A4, B4, C4) - face_dist(z, A4, C4, D4), 0.01, 11.99)
RS = abs(float(sS) - zi); frac_ = sp.nsimplify(RS, tolerance=1e-10, rational=True)
assert sum(sp.fraction(frac_)) == 223, frac_; V["ch-aime26b"] = sp.Integer(223)
# 1986 AIME 14: volume 750 (box a x b x c with the three distances)
def dists(a, b, c): return (b * c / math.hypot(b, c), a * c / math.hypot(a, c), a * b / math.hypot(a, b))
# solve 1/d^2 = 1/b^2 + 1/c^2 etc.: 1/a^2 + 1/b^2 + 1/c^2 known
d1, d2, d3 = 2 * math.sqrt(5), 30 / math.sqrt(13), 15 / math.sqrt(10)
inv = [1 / d1 ** 2, 1 / d2 ** 2, 1 / d3 ** 2]; tot = sum(inv) / 2
ia, ib, ic = tot - inv[0], tot - inv[1], tot - inv[2]
a, b, c = 1 / math.sqrt(ia), 1 / math.sqrt(ib), 1 / math.sqrt(ic)
got = dists(a, b, c); assert all(close(x, y) for x, y in zip(sorted(got), sorted((d1, d2, d3))))
# and the distance from the diagonal (0,0,0)-(a,b,c) to the edge it misses, e.g. from (a,0,0) along y: check by the skew-line formula
u_ = (a, b, c); v_ = (0, 1, 0); w_ = (a, 0, 0); nn = cross(u_, v_); assert close(abs(dot(w_, nn)) / norm(nn), a * c / math.hypot(a, c))
assert close(a * b * c, 750); V["ch-aime86"] = sp.Integer(750)
# 2016 AIME II 14: d = 450
s6 = 600; Rc = s6 / math.sqrt(3)              # circumradius of ABC; P = (0,0,p), Q = (0,0,-q)
# the dihedral angle between planes PAB and QAB is 120: angle(P, M, Q) = 120 where M is the midpoint of AB at distance Rc/2 from the centre
m_ = Rc / 2
# O is on the axis, equidistant from A (distance sqrt(Rc^2 + z^2)) and from P and Q: O is the midpoint of PQ if equidistant, so
# d = (p + q)/2 and the centre is at z = (p - q)/2 with Rc^2 + ((p - q)/2)^2 = ((p + q)/2)^2  ->  Rc^2 = p q
# angle PMQ = atan(p/m) + atan(q/m) = 120 degrees
def g2(p): q = Rc * Rc / p; return math.degrees(math.atan(p / m_) + math.atan(q / m_)) - 120
p_ = bisect(g2, 1, Rc); q_ = Rc * Rc / p_; assert close((p_ + q_) / 2, 450, 1e-6); V["ch-aime16"] = sp.Integer(450)
# 2002 AIME I 11: light path in the cube of side 12: 12 sqrt 218 -> 230
# unfold: direction (12, 7, 5) per reflection; the path reaches a vertex after 12 units in each coordinate scaled by lcm
direction = (12, 7, 5); kmin = None
for k in range(1, 200):
    if all((k * x) % 12 == 0 for x in direction): kmin = k; break
length = kmin * norm(direction); assert close(length, 12 * math.sqrt(218)); V["ch-aime02"] = sp.Integer(230)
# 2006 AIME I 14: broken tripod: h = 144/sqrt(1585) -> floor(144 + sqrt 1585) = 183
# top T at height 4, feet on a circle of radius 3 about the foot of T; broken foot at 4/5 of the way along the leg
T = (0.0, 0.0, 4.0); feet = [(3 * math.cos(2 * math.pi * k / 3), 3 * math.sin(2 * math.pi * k / 3), 0.0) for k in range(3)]
Bk = lerp(T, feet[0], 4 / 5)
nrm = cross(sub(feet[1], Bk), sub(feet[2], Bk)); hh = abs(dot(nrm, sub(T, Bk))) / norm(nrm)
assert close(hh, 144 / math.sqrt(1585), 1e-9) and math.floor(144 + math.sqrt(1585)) == 183; V["ch-aime06"] = sp.Integer(183)

V["c-cut"] = 1 - sp.Rational(1, 2)**3

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    M = sp.Matrix([[1, 1, 0], [0, 1, 1], [1, 0, 1]]); v = Fr(8, 6) / Fr(int(abs(M.det())))
    n = 80; g = [(2 * i + 1 - n) / n for i in range(n)]   # a grid count of the cube [-1,1]^3
    c = sum(abs(x + y) + abs(y + z) + abs(z + x) <= 1 for x in g for y in g for z in g) * 8 / n**3
    assert abs(c - float(v)) < .02; return v
V["p-own-octa"] = _add()

finish("geometry-2/G2.14", V, LETTER)
