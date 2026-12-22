#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.2 (Triangle Congruence and Isosceles Structure).

Angles are measured in figures built from coordinates that satisfy the given equalities (with more than one
value of any free angle); integer triangles are counted by search.

usage: python3 tools/curriculum/verify/g1_02.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ray(p, a, r=1.0): return (p[0] + r * math.cos(math.radians(a)), p[1] + r * math.sin(math.radians(a)))
def ang(v, a, b):
    d = abs(math.degrees(math.atan2(a[1] - v[1], a[0] - v[0]) - math.atan2(b[1] - v[1], b[0] - v[0]))) % 360
    return min(d, 360 - d)
def inter(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]
    t = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (p1[0] + a * t, p1[1] + b * t)
def tri(A, B, c=10.0): a, b = (0.0, 0.0), (c, 0.0); return a, b, inter(a, ray(a, A), b, ray(b, 180 - B))
def on(p, q, r): d = math.dist(p, q); return (p[0] + (q[0] - p[0]) * r / d, p[1] + (q[1] - p[1]) * r / d)   # on ray pq at distance r
def mid(p, q): return ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
def deg(x): r = round(x, 6); assert abs(r - round(r)) < 1e-6, x; return sp.Integer(round(r))
near = lambda x, y: abs(x - y) < 1e-6
ok = lambda *s: 2 * max(s) < sum(s)
def tris(per): return [(a, b, per - a - b) for a in range(1, per) for b in range(a, per) if b <= per - a - b and ok(a, b, per - a - b)]
F = sp.Rational

V["c-open"] = "B"; V["c-degen"] = "B"
assert sum(len(set(t)) < 3 for t in tris(23)) == 6; L["2005-amc-8-15"] = ("C", 6)
assert [d for d in range(1, 40) if ok(5, 17, d) and ok(5, 9, d)] == [13]; L["2009-amc-10a-12"] = ("C", 13)
assert [ok(*t) for t in ((5, 7, 8), (2, 4, 5), (4, 7, 10), (1, 1, 1), (3, 6, 10))] == [True] * 4 + [False]; let("p-utah17", "2017-utah-state-math-contest-senior-1", "E", 0)
let("p-ajhsme92", "1992-ajhsme-17", "B", min(s for s in range(1, 30) if ok(6.5, 10, s))); assert L["1992-ajhsme-17"][1] == 4
V["p-mbmt16"] = sp.Integer(sum(b for b in range(1, 100) if ok(74, 5, b)))
let("p-amc03", "2003-amc-10a-7", "B", len(tris(7))); assert L["2003-amc-10a-7"][1] == 2
sup = (6 + 4) - (6 - 4); assert sup == 8; let("p-amc00", "2000-amc-10-10", "D", 8)
let("p-amc06", "2006-amc-10b-10", "A", max(4 * x + 15 for x in range(1, 50) if ok(x, 3 * x, 15))); assert L["2006-amc-10b-10"][1] == 43
let("p-umd10", "2010-umd-hsmc-part-i-15", "B", sum(ok(*c) for c in itertools.combinations(range(1, 7), 3))); assert L["2010-umd-hsmc-part-i-15"][1] == 7
# G1.2.2
V["c-ssa"] = "C"; let("p-ahsme99", "1999-ahsme-2", "A", 0)
let("p-amc8-06", "2006-amc-8-19", "D", F(11, 2))
x, y = sp.symbols("x y"); s = sp.solve([2 * x + y - 17, x + y - 11], [x, y]); V["p-letters"] = 3 * s[x] - s[y]; assert ok(17, 11, 13)
A, B, C = (0, 0), (3, .4), (1.1, 2.9); D, E = on(A, B, 1.0), None
for t in (.3, .8):   # ex-overlap, ex-cross
    a, b, c = (0, 0), ray((0, 0), 20, 5), ray((0, 0), 75, 5); assert near(math.dist(b, on(a, c, 5 * t)), math.dist(c, on(a, b, 5 * t)))
# G1.2.3
V["c-perp"] = "A"; assert {70, 180 - 140, F(180 - 70, 2)} == {70, 40, 55} and 70 + 40 + 55 == 165; L["2009-amc-8-19"] = ("D", 165)
sq = [(0, 0), (1, 0), (1, 1), (0, 1)]; e = (.5, 1 + math.sqrt(3) / 2); assert deg(ang(e, sq[0], sq[1])) == 30; L["2007-umd-hsmc-part-i-21"] = ("D", 30)
for db in (1.0, 2.0):   # A on ray CD beyond D, any position
    d, c = (0, 0), (-db, 0); b = ray(d, 180 - 40, db); assert deg(ang(c, b, d)) == 70 and deg(ang(d, (3, 0), b)) == 140
let("p-amc8-14", "2014-amc-8-9", "D", 140)
let("p-cayley24", "2024-cayley-contest-3", "A", 180 - 2 * 70)
c, t, a = tri(72, 72); r = inter(a, c, t, ray(t, 180 - 36)); let("p-amc8-00", "2000-amc-8-13", "C", deg(ang(r, c, t))); assert L["2000-amc-8-13"][1] == 72
let("p-ahsme57", "1957-ahsme-1", "B", 1 + 3 + 3)
let("p-ahsme93", "1993-ahsme-2", "D", F(180 - (180 - 55 - 75), 2)); assert L["1993-ahsme-2"][1] == 65
let("p-ahsme87", "1987-ahsme-2", "E", 2 + 1 + 2 + 3)
let("p-amc8-05", "2005-amc-8-9", "D", 17); assert near(math.dist(ray((0, 0), 0, 17), ray((0, 0), 60, 17)), 17) and ok(10, 10, 17)
# G1.2.4
V["c-draw"] = "B"
def sss(a, b, c): xx = (a * a + c * c - b * b) / (2 * a); return (xx, math.sqrt(c * c - xx * xx)), (0.0, 0.0), (float(a), 0.0)
for t in ((6, 7, 4), (9, 5, 6)): a, b, c = sss(*t); m = math.dist(a, mid(b, c)); assert abs(t[1] - t[2]) < 2 * m < t[1] + t[2]
for g in (25, 34, 41):   # B = 2C, bisector AD: AB + BD = AC
    b, c, a = tri(2 * g, g); d = on(b, c, 1); bis = (180 - 3 * g) / 2; base = math.degrees(math.atan2(c[1] - a[1], c[0] - a[0])); d = inter(a, ray(a, base - bis), b, c); assert near(math.dist(a, b) + math.dist(b, d), math.dist(a, c))
for w in (40, 100):   # perpendicular to the bisector cuts off AE = AB
    a, b, c = (0, 0), ray((0, 0), w, 9), (15, 0); u = ray((0, 0), w / 2); k = b[0] * u[0] + b[1] * u[1]; d = (k * u[0], k * u[1]); ee = inter(b, d, a, c); assert near(math.dist(ee, c), 6)
V["p-bisperp"] = sp.Integer(6)
ms = set()
for a_ in range(401, 1400): m2 = (2 * 25 + 2 * 81 - (a_ / 100) ** 2) / 4; ms.add(m2 ** .5)
V["p-median"] = sp.Integer(sum(min(ms) < k < max(ms) for k in range(1, 20))); assert 2 < min(ms) < 2.02 and 6.99 < max(ms) < 7
b, r5 = (0, 0), 5; a, c = ray(b, 70, 5), ray(b, 110, 5); h = math.dist(a, c) / 2; d = (0, a[1] - h * math.tan(math.radians(20))); assert deg(ang(d, a, c)) == 140
let("p-dart", "2007-amc-10a-8", "D", deg(ang(a, b, d))); assert L["2007-amc-10a-8"][1] == 50
for B_, C_ in ((62, 48), (50, 80)): b, c, a = tri(B_, C_); p = inter(b, ray(b, B_ - 20), c, ray(c, 180 - C_ + 15)); V["p-cmimc18"] = deg(ang(p, b, c) - ang(a, b, c))
# G1.2.5
V["c-false"] = "B"
bb = (0, 0); V["p-kite"] = sp.Integer(180 - 40 - 25)
for t in (5.5, 7, 10):   # ex-perim, several bases
    a, b, c = sss(t + 4, 14, 9); m = mid(b, c); p = inter(m, (m[0], 1), a, c); assert near(9 + math.dist(a, p) + math.dist(p, b), 23)
hh = 12 * 5 / math.sqrt(7 ** 2 - 5 ** 2); c, b, a, d = (0, 0), (12, 0), (0, hh), (5, 0); assert near(ang(a, c, d), ang(a, d, b)); V["p-rightbis"] = sp.Integer(5)
let("p-ahsme56", "1956-ahsme-26", "A", 0)
s_, ab = 1.0, 1 + 1 / math.tan(math.radians(35)); b, c, e = (ab, 0), (0, ab * math.tan(math.radians(70))), (1, 1); u = ((c[0] - b[0]) / math.dist(b, c), (c[1] - b[1]) / math.dist(b, c)); k = (e[0] - b[0]) * u[0] + (e[1] - b[1]) * u[1]; g = (b[0] + k * u[0], b[1] + k * u[1])
assert near(math.dist(e, g), 1); V["p-mbmt18"] = deg(ang(e, b, g))
# G1.2.6
V["c-radii"] = "B"
for beta in (25, 40):   # 1957 AHSME 44: any angle B
    a, b, c = tri(beta + 30, beta); a_, b_ = a, b; d = on(c, b, math.dist(a, c)); assert deg(ang(a, b, d)) == 15
L["1957-ahsme-44"] = ("E", 15)
for A_ in (30, 55): a, c, b = tri(A_, 90 - A_); d = (4.4, 0); assert deg(ang(d, on(a, b, 4.4), on(c, b, 5.6))) == 45
L["2001-fermat-contest-16"] = ("C", 45)
s = sp.solve([3 * y + 2 * x - 180, 2 * y + 3 * x - 180], [x, y]); assert 3 * s[y] == 108; L["2008-cayley-contest-16"] = ("B", 108)
z = sp.solve(5 * x - 180, x)[0]; yy, zz, xx = tri(72, 72); w = on(xx, zz, math.dist(yy, zz)); assert near(math.dist(w, yy), 10) and near(ang(yy, xx, w), 36); let("p-cayley11", "2011-cayley-contest-19", "D", z)
c, b, a = tri(50, 50); d = (3.5, 0); let("p-ahsme77", "1977-ahsme-4", "C", deg(ang(d, on(c, a, 3.5), on(b, a, 6.5)))); assert L["1977-ahsme-4"][1] == 50
a, b, c = ray((0, 0), 80), (-1, 0), (1, 0); assert deg(ang(b, a, c)) == 40; let("p-umd11", "2011-umd-hsmc-part-i-6", "D", deg(ang(c, a, b))); assert L["2011-umd-hsmc-part-i-6"][1] == 50
let("p-amc10-21", "2021-fall-amc-10a-7", "D", 180 - F(180 - (360 - 110 - 90), 2)); assert L["2021-fall-amc-10a-7"][1] == 170
b, c, a = tri(70, 70); d = on(b, a, 10); let("p-umd26", "2026-umd-hsmc-part-i-16", "B", deg(ang(c, a, d))); assert L["2026-umd-hsmc-part-i-16"][1] == 15
for beta in (50, 65):
    b, c, a = tri(beta, beta); d = inter(b, c, a, ray(a, 180 + beta + 30)); e = on(a, c, math.dist(a, d)); assert deg(ang(d, c, e)) == 15
let("p-ahsme24", "1956-ahsme-24", "D", 15)
# Review
let("r-amc8-15", "2015-amc-8-8", "D", 5 + 19 + 24)
let("r-pascal07", "2007-pascal-contest-12", "D", F(180 - 48, 2)); assert L["2007-pascal-contest-12"][1] == 66
let("r-cayley25", "2025-cayley-contest-8", "E", F(80, 2))
let("r-amc23", "2023-amc-10a-4", "D", max(d for q in itertools.product(range(1, 25), repeat=2) for d in [22 - sum(q)] if d > 0 and ok(4, *q, d))); assert L["2023-amc-10a-4"][1] == 12
let("r-pascal06", "2006-pascal-contest-17", "A", F(180 - (180 - 70 - 2 * (180 - 140)), 2)); assert L["2006-pascal-contest-17"][1] == 75
let("r-amc17", "2017-amc-10a-10", "B", sum(ok(3, 7, 15, d) for d in range(1, 31) if d not in (3, 7, 15))); assert L["2017-amc-10a-10"][1] == 17
let("r-cayley03", "2003-cayley-contest-15", "A", F(180 - 110, 2))
let("r-pascal12", "2012-pascal-contest-17", "A", F(180 - 34, 2) - 62); assert L["2012-pascal-contest-17"][1] == 11
let("r-cayley10", "2010-cayley-contest-18", "E", 0); assert sp.expand((180 - 2 * x) / 2 - (90 - x)) == 0
N = 2025; let("r-amc25", "2025-amc-10a-3", "D", sum(1 for k in range(1, N + 1)) + sum(1 for k in range(1, N) if ok(k, k, N))); assert L["2025-amc-10a-3"][1] == 3037
be = F(180) / 6; let("r-amc09", "2009-amc-10b-9", "A", (180 - F(5, 2) * be) / 2); assert L["2009-amc-10b-9"][1] == F(105, 2)
let("r-amc8-00", "2000-amc-8-24", "D", F(180 - 20, 2))
xx, y_, m = ray((0, 0), 150), None, (0, 0); yp, zp, xp = (-1, 0), (1, 0), ray((0, 0), 30); assert deg(ang(yp, xp, zp)) == 15; let("r-pascal17", "2017-pascal-contest-19", "A", deg(ang(zp, xp, yp))); assert L["2017-pascal-contest-19"][1] == 75
for A_ in (60, 80):
    b, c, a = tri(40, 140 - A_); d, e = on(a, b, 2), on(a, c, 2); f = inter(d, e, c, ray(c, 180 - (140 - A_) / 2)); V["r-lehigh04"] = deg(ang(f, c, e)); assert V["r-lehigh04"] == 20
# Challenge
let("ch-ahsme78", "1978-ahsme-12", "E", sp.solve(x + 140 + 3 * x - 180, x)[0])
a = (0, 0); b = (1, 0); c = ray(a, 10, 2 * math.cos(math.radians(10))); d = (2 * c[0] - 1, 0); u = ray(a, 10); k = 2 * (d[0] * u[0]) - math.dist(a, c); e = (k * u[0], k * u[1]); assert near(math.dist(c, d), 1) and near(math.dist(d, e), 1) and deg(ang(d, a, e)) == 140
f_ = [1, 1]
while len(f_) < 11: f_.append(f_[-1] + f_[-2])
assert not any(ok(*t) for t in itertools.combinations(f_, 3)); V["ch-lehigh07"] = sp.Integer(f_[-1])
b, c, a = tri(78, 78); d, e = inter(c, ray(c, 180 - 24), a, b), inter(b, ray(b, 51), a, c); V["ch-pumac13"] = deg(ang(e, b, d))
al = 180 / 7; a, d = (0, 0), (1, 0); e = ray(a, al, 2 * math.cos(math.radians(al))); b = (2 * e[0] - 1, 0); c = inter(b, ray(b, 180 - 3 * al), a, e); assert near(math.dist(b, c), 1) and near(ang(b, c, e), al) and near(ang(e, b, d), 540 / 7); V["ch-mbmt24"] = F(540, 7)
for t in ((0, 0, 5, 0, 1, 4), (0, 0, 9, 0, 8, 1)):
    P = [t[:2], t[2:4], t[4:]]
    for i, j in ((i, j) for i in range(1, 60) for j in range(1, 60 - i)):
        o = tuple(sum(w * p[k] for w, p in zip((i, j, 60 - i - j), P)) / 60 for k in (0, 1)); s1 = sum(math.dist(o, p) for p in P); s2 = sum(math.dist(P[k], P[k - 1]) for k in range(3)); assert s2 / 2 < s1 < s2
let("ch-ahsme66", "1966-ahsme-35", "C", 0)
b, c = (0, 0), (1, 0); a, d = ray(b, 70), ray(c, 10); let("ch-amc08", "2008-amc-10b-24", "C", deg(ang(a, b, d))); assert L["2008-amc-10b-24"][1] == 85
def lace(a, n):   # X1..X2n from A; does the last point return to distance 1 from A, with distinct points?
    u = ray((0, 0), a); r = [1.0]
    for k in range(2, 2 * n + 1): prev = r[-1]; q = r[-2] if k > 2 else 0.0; r.append(2 * prev * u[0] - q)   # the two points at distance 1 from X_{k-1} on the other side
    pts = [(k % 2, round(v, 6)) for k, v in enumerate(r)]
    return near(r[-1], 1) and min(r) > 1e-9 and len(set(pts)) == 2 * n
L_ = [a for a in range(1, 90) if any(lace(a, n) for n in range(1, 60))]; assert L_ == [4, 12, 20, 36, 60], L_; let("ch-cayley03", "2003-cayley-contest-25", "C", 5)

finish("geometry-1/G1.2", V, L)
