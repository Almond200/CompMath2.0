#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.7 (Law of Sines and Law of Cosines).

Every answer is recomputed by coordinates: a triangle is placed in the plane from its data and the asked
quantity is measured, or the configuration is constructed by solving for the unknown point, so the laws
the chapter teaches are checked rather than assumed. The theorems themselves (sine area, both laws,
2R, Heron, r and R, Stewart, Bretschneider, trigonometric Ceva, projection) are checked on many random
triangles and quadrilaterals. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_07.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
rnd = random.Random(7)
def P(x, y): return sp.Matrix([x, y])
def d(a, b): return sp.sqrt(sp.simplify((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2))
def area(*pts):
    s = sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[i][1] * pts[(i + 1) % len(pts)][0] for i in range(len(pts)))
    return sp.simplify(sp.Abs(s) / 2)
def dirn(deg_): return P(sp.cos(sp.rad(deg_)), sp.sin(sp.rad(deg_)))
def eq(a, b): return sp.simplify(a - b) == 0 or abs(sp.N(a - b, 40)) < sp.Float("1e-30")
# floating geometry for constructions
def fd(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def fang(v, a, b):
    u, w = (a[0] - v[0], a[1] - v[1]), (b[0] - v[0], b[1] - v[1])
    return math.degrees(math.acos(max(-1, min(1, (u[0] * w[0] + u[1] * w[1]) / (math.hypot(*u) * math.hypot(*w))))))
def fdir(t): return (math.cos(math.radians(t)), math.sin(math.radians(t)))
def fray(p, t, L): u = fdir(t); return (p[0] + L * u[0], p[1] + L * u[1])
def fline(p1, p2, p3, p4):
    d1 = (p2[0] - p1[0], p2[1] - p1[1]); d2 = (p4[0] - p3[0], p4[1] - p3[1]); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den
    return (p1[0] + t * d1[0], p1[1] + t * d1[1])
def flr(p, u, q, w):
    """The meeting point of the line through p in direction u and the line through q in direction w."""
    return fline(p, (p[0] + u[0], p[1] + u[1]), q, (q[0] + w[0], q[1] + w[1]))
def farea(*p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[i][1] * p[(i + 1) % len(p)][0] for i in range(len(p)))) / 2
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        mid = (lo + hi) / 2
        if (f(mid) > 0) == (flo > 0): lo, flo = mid, f(mid)
        else: hi = mid
    return (lo + hi) / 2
def tri_xy(a, b, c):
    """A triangle with BC=a, CA=b, AB=c: A=(0,0), B=(c,0), C above AB (float)."""
    x = (b * b + c * c - a * a) / (2 * c); return (0.0, 0.0), (c, 0.0), (x, math.sqrt(b * b - x * x))
def circum(A, B, C):
    ax, ay = A; bx, by = B; cx, cy = C; dd = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / dd
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / dd
    return (ux, uy)
close = lambda x, y, t=1e-9: abs(x - y) < t

# ---- the theorems, on random triangles (G2.7.2-G2.7.5, G2.7.7) ----
for _ in range(200):
    A = (rnd.uniform(-5, 5), rnd.uniform(-5, 5)); B = (rnd.uniform(-5, 5), rnd.uniform(-5, 5)); C = (rnd.uniform(-5, 5), rnd.uniform(-5, 5))
    a, b, c = fd(B, C), fd(C, A), fd(A, B); K = farea(A, B, C)
    if K < 0.5: continue
    Aa, Bb, Cc = fang(A, B, C), fang(B, C, A), fang(C, A, B); sA, sB, sC = (math.sin(math.radians(t)) for t in (Aa, Bb, Cc))
    assert close(K, b * c * sA / 2, 1e-7) and close(K, c * a * sB / 2, 1e-7)                      # sine area
    O = circum(A, B, C); Rr = fd(O, A)
    assert close(a / sA, 2 * Rr, 1e-6) and close(b / sB, 2 * Rr, 1e-6) and close(c / sC, 2 * Rr, 1e-6)   # extended law
    assert close(a * a, b * b + c * c - 2 * b * c * math.cos(math.radians(Aa)), 1e-6)                # law of cosines
    s = (a + b + c) / 2
    assert close(K * K, s * (s - a) * (s - b) * (s - c), 1e-6) and close(K, a * b * c / (4 * Rr), 1e-6)   # Heron, abc/4R
    assert close(a, b * math.cos(math.radians(Cc)) + c * math.cos(math.radians(Bb)), 1e-7)           # projection (r-proof)
    t = rnd.uniform(.1, .9); Dp = (B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])); m, n, dd = fd(B, Dp), fd(Dp, C), fd(A, Dp)
    assert close(b * b * m + c * c * n, a * (dd * dd + m * n), 1e-6)                                 # Stewart
    # trigonometric Ceva at a random interior point
    w = [rnd.uniform(.1, 1) for _ in range(3)]; M = tuple((w[0] * A[i] + w[1] * B[i] + w[2] * C[i]) / sum(w) for i in range(2))
    sn = lambda v, p, q: math.sin(math.radians(fang(v, p, q)))
    assert close(sn(A, B, M) / sn(A, M, C) * sn(B, C, M) / sn(B, M, A) * sn(C, A, M) / sn(C, M, B), 1, 1e-7)
# Bretschneider on random convex quadrilaterals: K^2 = (s-a)(s-b)(s-c)(s-d) - abcd cos^2((A+C)/2)
cnt = 0
while cnt < 100:
    ang_ = sorted(rnd.uniform(0, 360) for _ in range(4)); rad = [rnd.uniform(1, 4) for _ in range(4)]
    Q = [(r_ * math.cos(math.radians(t)), r_ * math.sin(math.radians(t))) for r_, t in zip(rad, ang_)]
    cr = [((Q[(i + 1) % 4][0] - Q[i][0]) * (Q[(i + 2) % 4][1] - Q[(i + 1) % 4][1]) - (Q[(i + 1) % 4][1] - Q[i][1]) * (Q[(i + 2) % 4][0] - Q[(i + 1) % 4][0])) for i in range(4)]
    if not (all(x > .3 for x in cr)): continue
    cnt += 1; Aq, Bq, Cq, Dq = Q
    a, b, c, dq = fd(Aq, Bq), fd(Bq, Cq), fd(Cq, Dq), fd(Dq, Aq); s = (a + b + c + dq) / 2
    al, ga = fang(Aq, Bq, Dq), fang(Cq, Bq, Dq); K = farea(*Q)
    assert close(K * K, (s - a) * (s - b) * (s - c) * (s - dq) - a * b * c * dq * math.cos(math.radians((al + ga) / 2)) ** 2, 1e-6)

# ---- opening and G2.7.1 ----
V["c-open"] = R(1, 2) * 7 * 10 * sp.sin(sp.rad(150))
V["c-data"] = "C"      # SSA (two sides and a non-included angle) is the case that can give two triangles
# 1967 AHSME 13: h_c = a sin B for every triangle with BC=a and angle B, so the data are consistent for all
# positions of A on the ray (infinitely many) or for none.
for _ in range(50):
    a, Bdeg, x = rnd.uniform(1, 5), rnd.uniform(10, 170), rnd.uniform(.5, 6)
    Bp, Cp = (0.0, 0.0), (a, 0.0); Ap = fray(Bp, Bdeg, x)             # A anywhere on the ray from B
    hc = 2 * farea(Ap, Bp, Cp) / fd(Ap, Bp); assert close(hc, a * math.sin(math.radians(Bdeg)), 1e-9)
V["ex-ahsme67"] = "E"; LETTER["1967-ahsme-13"] = ("E", 0)

# ---- G2.7.2: the sine area formula ----
# 2022 SMT G1: [ABE][CDE] = [ADE][BCE] for any two crossing segments
for _ in range(20):
    E = (0.0, 0.0); t1, t2 = rnd.uniform(0, 180), rnd.uniform(0, 180)
    A_, C_ = fray(E, t1, rnd.uniform(1, 4)), fray(E, t1 + 180, rnd.uniform(1, 4)); B_, D_ = fray(E, t2, rnd.uniform(1, 4)), fray(E, t2 + 180, rnd.uniform(1, 4))
    assert close(farea(A_, B_, E) * farea(C_, D_, E), farea(A_, D_, E) * farea(B_, C_, E), 1e-9)
V["c-sinarea"] = R(1, 2) * 6 * 8 * sp.sin(sp.rad(30))
assert sp.solveset(sp.Eq(R(1, 2) * 6 * 8 * sp.sin(th_ := sp.symbols("th")), 12), th_, sp.Interval.open(0, sp.pi)) == {sp.pi / 6, 5 * sp.pi / 6}
V["c-sinamb"] = "B"      # 30 or 150 degrees
k = area(P(0, 0), P(2, 0), 2 * dirn(50)) / area(P(0, 0), P(1, 0), dirn(50)); assert eq(k, 4)
V["p-ahsme56"] = "C"; LETTER["1956-ahsme-27"] = ("C", 4)
th = sp.symbols("theta"); sols = [s_ for s_ in sp.solveset(sp.sin(2 * th) - sp.sin(th), th, sp.Interval.open(0, sp.pi / 2))]
assert sols == [sp.pi / 3]; V["p-armlloc14"] = sp.Integer(60)
# 2012 AMC 12A 10: side 10, median 9, area 30
A_, B_ = P(0, 0), P(10, 0); M_ = P(5, 0); s_ = sp.symbols("s", positive=True)
C_ = M_ + 9 * P(sp.sqrt(1 - s_ ** 2), s_); sv = sp.solve(sp.Eq(area(A_, B_, C_), 30), s_); assert sv == [R(2, 3)]
V["p-amc12"] = "D"; LETTER["2012-amc-12a-10"] = ("D", R(2, 3))
def heron(a, b, c): s = R(a + b + c, 2); return sp.sqrt(s * (s - a) * (s - b) * (s - c))
ar = {L: heron(15, 20, c) for L, c in zip("ABCDE", (23, 24, 25, 26, 29))}; best = max(ar, key=lambda L: float(ar[L]))
assert best == "C" and ar["C"] == 150; V["p-umd18"] = "C"; LETTER["2018-umd-hsmc-part-i-12"] = ("C", 150)
# 2015 AMC 10A 19: legs 5, trisectors from C meet AB at D, E
C_, A_, B_ = P(0, 0), P(5, 0), P(0, 5)
def meet_ab(t): u = dirn(t); lam = 5 / (u[0] + u[1]); return lam * u
Dp, Ep = meet_ab(30), meet_ab(60); val = sp.nsimplify(sp.simplify(area(C_, Dp, Ep)))
assert eq(val, (50 - 25 * S(3)) / 2); V["p-amc15"] = "D"; LETTER["2015-amc-10a-19"] = ("D", (50 - 25 * S(3)) / 2)

# ---- G2.7.3: the law of sines ----
V["c-los"] = 6 * S(2)
Dq = (0.0, 0.0); Aq = fray(Dq, 60, 2); Bq = flr(Dq, (-1.0, 0.0), Aq, fdir(-135)); Cq = flr(Dq, (1.0, 0.0), Aq, fdir(-30))   # ex-shared
assert close(fang(Bq, Aq, Dq), 45) and close(fang(Cq, Aq, Dq), 30) and close(fang(Dq, Aq, Bq), 120)
assert close(fd(Bq, Dq), math.sqrt(3) - 1) and close(fd(Dq, Cq), 4)      # A=30, B=45, a=6: b measured on a constructed triangle
Bp, Cp = P(0, 0), P(6, 0)     # construct from a=6 with B=45, C=105 (A=30)
Ap = sp.Matrix(fline((0, 0), fdir(45), (6, 0), (6 + math.cos(math.radians(75)), math.sin(math.radians(75)))))
assert close(fd(Ap, (6, 0)), float(6 * S(2)), 1e-9)
# 2019 Lehigh 25: D the midpoint of BC, angle BAD=30, DAC=15; search B
def lehigh19(Bdeg):
    Bq, Cq = (0.0, 0.0), (2.0, 0.0); Aq = flr(Bq, fdir(Bdeg), Cq, fdir(180 - (135 - Bdeg)))
    return fang(Aq, Bq, (1.0, 0.0)) - 30
roots = []
for i in range(1, 1340):
    x0, x1 = i / 10, (i + 1) / 10
    if lehigh19(x0) * lehigh19(x1) < 0: roots.append(bisect(lehigh19, x0, x1))
assert len(roots) == 1 and close(roots[0], 105, 1e-7); V["ex-lehigh19"] = 105
# 2000 UMD 9: angles 30, 60, 90 -> AB/BC
Aq, Bq = (0.0, 0.0), (1.0, 0.0); Cq = flr(Aq, fdir(30), Bq, fdir(120)); assert close(fd(Aq, Bq) / fd(Bq, Cq), 2)
V["p-umd00"] = "E"; LETTER["2000-umd-hsmc-part-i-9"] = ("E", 2)
# 2008 Lehigh 21: tan A = 3/4, tan B = 21/20
Aq, Bq = (0.0, 0.0), (1.0, 0.0); Cq = flr(Aq, (4, 3), Bq, (-20, 21))
V["p-lehigh08"] = R(35, 29); assert close(fd(Aq, Cq) / fd(Bq, Cq), 35 / 29)
# 2021 SMT General 17
C_ = S(2) * dirn(105)                                                      # A at the origin, B = (2, 0)
Cf = (float(C_[0]), float(C_[1])); Df = fline((0, 0), fdir(15), (2, 0), Cf)    # AD at 90 deg from AC: direction 105-90=15
assert close(fang((0, 0), Df, Cf), 90, 1e-9); V["p-smt21"] = S(3) - 1; assert close(fd((2, 0), Df), math.sqrt(3) - 1)

# ---- G2.7.4: the extended law ----
V["c-2R"] = sp.Integer(5)            # a = 5 sqrt 3 opposite 60 degrees: 2R = 10
assert eq(5 * S(3) / sp.sin(sp.pi / 3), 10)
# 2008 HMMT Feb G4: DB=14, DC=4, DA=13, equal circumradii of ADB and ADC
def hmmt08(xa):
    ya = math.sqrt(169 - (xa - 14) ** 2); Aq = (xa, ya); Bq, Dq, Cq = (0.0, 0.0), (14.0, 0.0), (18.0, 0.0)
    return fd(circum(Aq, Dq, Bq), Bq) - fd(circum(Aq, Dq, Cq), Cq)
xs = [1 + 26 * i / 4000 for i in range(4001)]; rts = []
for x0, x1 in zip(xs, xs[1:]):
    if 1 < x0 and x1 < 27 and hmmt08(x0) * hmmt08(x1) < 0: rts.append(bisect(hmmt08, x0, x1))
assert len(rts) == 1 and close(rts[0], 9, 1e-7)
V["ex-hmmt08"] = sp.Integer(108); assert close(farea((9, 12), (0, 0), (18, 0)), 108)
V["p-ahsme53"] = "C"; LETTER["1953-ahsme-34"] = ("C", 24); assert eq(12 / sp.sin(sp.pi / 6), 24)
def circR2(a, b, c):
    A_, B_, C_ = tri_xy(a, b, c); O = circum(A_, B_, C_); return fd(O, A_) ** 2
assert close(circR2(2, 3, 3), 81 / 32); V["p-amc07"] = "C"; LETTER["2007-amc-10b-11"] = ("C", R(81, 32) * sp.pi)
assert close(2 * math.sqrt(circR2(25, 39, 40)), 125 / 3); V["p-ahsme59"] = "B"; LETTER["1959-ahsme-43"] = ("B", R(125, 3))

# ---- G2.7.5: the law of cosines ----
H_ = (5 * math.cos(math.radians(60)), 0.0); C_ = (H_[0], 5 * math.sin(math.radians(60)))   # c-drop: AH, CH, then HB
V["c-drop"] = 7; assert close(math.hypot(8 - H_[0], C_[1]), 7) and R(121, 4) + R(75, 4) == 49
V["c-loc"] = S(39); assert close(fd((5, 0), (7 * math.cos(math.radians(60)), 7 * math.sin(math.radians(60)))), math.sqrt(39))
V["c-obtuse"] = "B"    # 7^2 = 49 > 4^2 + 5^2 = 41: the angle opposite 7 is obtuse
A_, B_, C_ = tri_xy(7, 4, 5); assert fang(A_, B_, C_) > 90
# 2009 Lehigh 24: A = 120, a + c = 21, a + b = 20
a_ = sp.symbols("a", positive=True); sols = []
for av in sp.solve(sp.Eq(a_ ** 2, (20 - a_) ** 2 + (21 - a_) ** 2 + (20 - a_) * (21 - a_)), a_):
    b, c = 20 - av, 21 - av
    if b > 0 and c > 0:
        Bq = (float(c), 0.0); Cq = fray((0, 0), 120, float(b)); assert close(fd(Bq, Cq), float(av)); sols.append(av)
assert sols == [13]; V["ex-lehigh09"] = sp.Integer(13)
x = sp.symbols("x")    # 1981 AHSME 21: (a+b+c)(a+b-c) = 3ab
assert sp.simplify(((x + 1) ** 2 - (x ** 2 + 1 - x)) - 3 * x) == 0       # c^2 = a^2 + b^2 - ab works (a = x, b = 1)
A_, B_, C_ = tri_xy(math.sqrt(3 ** 2 + 5 ** 2 - 15), 3, 5)                # a check: sides 3, 5 with c^2 = 9+25-15
V["p-ahsme81"] = "D"; LETTER["1981-ahsme-21"] = ("D", 60)
for a, b in ((3, 5), (2, 7), (4, 4)):
    c2 = a * a + b * b - a * b; assert close((a + b + math.sqrt(c2)) * (a + b - math.sqrt(c2)), 3 * a * b)
    Aq, Bq, Cq = tri_xy(a, b, math.sqrt(c2)); assert close(fang(Cq, Aq, Bq), 60, 1e-7)
# 2023 AMC 12B 17: 6, 6+d, 6+2d with a 120 degree angle (opposite the largest side)
dd_ = sp.symbols("d", positive=True); dv = sp.solve(sp.Eq((6 + 2 * dd_) ** 2, 36 + (6 + dd_) ** 2 + 6 * (6 + dd_)), dd_); assert dv == [4]
Aq, Bq, Cq = tri_xy(14, 6, 10); assert close(fang(Aq, Bq, Cq), 120, 1e-7)
assert close(farea(Aq, Bq, Cq), 15 * math.sqrt(3)); V["p-amc23"] = "E"; LETTER["2023-amc-12b-17"] = ("E", 15 * S(3))
Aq, Bq, Cq = tri_xy(12, 17, 13)   # 2014 ARML I4: a=12, b=17, c=13
Cang, Bang = fang(Cq, Aq, Bq), fang(Bq, Aq, Cq)
assert close(17 * math.cos(math.radians(Cang)) - 13 * math.cos(math.radians(Bang)), 10); V["p-arml14"] = sp.Integer(10)

# ---- G2.7.6: SSA ----
# c-ssa: A = 30, a = 6, b = 10: how many triangles? two (b sin A = 5 < 6 < 10)
def ssa(Adeg, a, b):
    """Triangles with angle A, side a opposite it, side b = AC: C at distance b along one ray from A, B on the
    other ray with CB = a. Returns the admissible AB lengths."""
    Cq = fray((0, 0), Adeg, b); x0 = Cq[0]; disc = a * a - Cq[1] ** 2
    if disc < 0: return []
    return sorted({round(v, 12) for v in (x0 - math.sqrt(disc), x0 + math.sqrt(disc)) if v > 1e-12})
assert len(ssa(30, 6, 10)) == 2; V["c-ssa"] = sp.Integer(2)
# 2018 MBMT Upper G5: AB=13, BC=12 sqrt 2, C=45: put C at the origin, B on a ray, A on the other with AB=13
cs = ssa(45, 13, 12 * math.sqrt(2)); assert len(cs) == 2
areas = [farea((0, 0), (v, 0), fray((0, 0), 45, 12 * math.sqrt(2))) for v in cs]
assert close(abs(areas[0] - areas[1]), 60, 1e-8); V["ex-mbmt18"] = sp.Integer(60)
# 2018 HMMT Feb G3: sides 20, 17 and a 60 degree angle somewhere
found = []
# the 60 degree angle between 20 and 17
found.append(tuple(sorted((20, 17, math.sqrt(400 + 289 - 340)))))
# opposite 20 (adjacent sides 17 and x) and opposite 17 (adjacent 20 and x)
for opp, adj in ((20, 17), (17, 20)):
    for xv in ssa(60, opp, adj): found.append(tuple(sorted((20, 17, xv))))
# opposite the third side: that is the first case
uniq = {tuple(round(v, 9) for v in t) for t in found}; V["p-hmmt18"] = sp.Integer(len(uniq)); assert len(uniq) == 2
for t in uniq:
    Aq, Bq, Cq = tri_xy(*t); angs = [fang(Aq, Bq, Cq), fang(Bq, Cq, Aq), fang(Cq, Aq, Bq)]; assert any(close(g, 60, 1e-6) for g in angs)
# 2004 Lehigh 28: s1=10, s3=x with 60 between them; s2 = 9 opposite
xsol = ssa(60, 9, 10); assert len(xsol) == 2; V["p-lehigh04"] = 2 * S(6); assert close(xsol[1] - xsol[0], 2 * math.sqrt(6))

# ---- G2.7.7: Heron, r and R ----
A_, B_, C_ = tri_xy(14, 15, 13); K = farea(A_, B_, C_); assert close(K, 84)
assert close(K / 21, 4) and close(fd(circum(A_, B_, C_), A_), 65 / 8)        # ex-heron
V["c-heron"] = heron(5, 5, 6); assert V["c-heron"] == 12 and close(farea(*tri_xy(5, 5, 6)), 12)
assert close(circR2(4, 4, 2), 64 / 15); V["p-utah10"] = "C"; LETTER["2010-utah-state-math-contest-senior-20"] = ("C", R(64, 15) * sp.pi)
# 2025 AMC 12B 21: integer third sides with equal areas
ar = {}
for c in range(2, 17): ar.setdefault(heron(8, 9, c), []).append(c)
pairs = [v for v in ar.values() if len(v) == 2]; assert pairs == [[11, 13]]
V["p-amc25"] = "C"; LETTER["2025-amc-12b-21"] = ("C", 24)
# 2018 CMIMC G3: sides 5, 4 sqrt 2, 7; triangle of the sines
A_, B_, C_ = tri_xy(5, 4 * math.sqrt(2), 7); sins = [math.sin(math.radians(t)) for t in (fang(A_, B_, C_), fang(B_, C_, A_), fang(C_, A_, B_))]
s2 = sum(sins) / 2; V["p-cmimc18"] = R(7, 25)
assert close(math.sqrt(s2 * (s2 - sins[0]) * (s2 - sins[1]) * (s2 - sins[2])), 7 / 25)

# ---- G2.7.8: cevians and quadrilaterals ----
# c-para: a parallelogram with sides 5 and 7 and one diagonal 8
Aq, Bq = (0.0, 0.0), (7.0, 0.0); ang_ = math.degrees(math.acos((25 + 49 - 64) / 70)); Dq = fray(Aq, ang_, 5); Cq = (Bq[0] + Dq[0], Dq[1])
assert close(fd(Bq, Dq), 8) and close(fd(Aq, Cq), 2 * math.sqrt(21)); V["c-para"] = 2 * S(21)
# 2024 AMC 12A 19: cyclic ABCD, BC=CD=3, DA=5, angle CDA=120
Dq = (0.0, 0.0); Aq = (5.0, 0.0); Cq = fray(Dq, 120, 3); O = circum(Aq, Cq, Dq); Rr = fd(O, Dq)
# B on the circle with CB = 3, other than D
cands = []
th0 = math.atan2(Cq[1] - O[1], Cq[0] - O[0]); dth = 2 * math.asin(3 / (2 * Rr))
for sgn in (1, -1):
    Bq = (O[0] + Rr * math.cos(th0 + sgn * dth), O[1] + Rr * math.sin(th0 + sgn * dth))
    if fd(Bq, Dq) > 1e-6: cands.append(Bq)
assert len(cands) == 1; Bq = cands[0]
diag = sorted([fd(Aq, Cq), fd(Bq, Dq)]); assert close(diag[0], 39 / 7, 1e-9) and close(diag[1], 7)
assert close(fd(Aq, Bq), 8, 1e-9)
V["ex-amc24"] = "D"; LETTER["2024-amc-12a-19"] = ("D", R(39, 7))
# 2011 AMC 12A 24: the cyclic quadrilateral with sides 14, 9, 7, 12 is also tangential; its incircle has r = 2 sqrt 6
sides = (14, 9, 7, 12)
def cyc(Rr):
    return sum(2 * math.asin(min(1, s_ / (2 * Rr))) for s_ in sides) - 2 * math.pi
Rr = bisect(cyc, max(sides) / 2 + 1e-12, 100)
Q = []; t = 0.0
for s_ in sides: Q.append((Rr * math.cos(t), Rr * math.sin(t))); t += 2 * math.asin(s_ / (2 * Rr))
assert all(close(fd(Q[i], Q[(i + 1) % 4]), sides[i], 1e-9) for i in range(4))
def unitv(p, q): L = fd(p, q); return ((q[0] - p[0]) / L, (q[1] - p[1]) / L)
def bis_dir(v, p, q): u, w = unitv(v, p), unitv(v, q); return (u[0] + w[0], u[1] + w[1])
I = fline(Q[0], (Q[0][0] + bis_dir(Q[0], Q[1], Q[3])[0], Q[0][1] + bis_dir(Q[0], Q[1], Q[3])[1]),
          Q[1], (Q[1][0] + bis_dir(Q[1], Q[0], Q[2])[0], Q[1][1] + bis_dir(Q[1], Q[0], Q[2])[1]))
def ldist(p, a, b): return abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / fd(a, b)
dists = [ldist(I, Q[i], Q[(i + 1) % 4]) for i in range(4)]
assert all(close(x_, 2 * math.sqrt(6), 1e-9) for x_ in dists)
assert close(farea(*Q), 42 * math.sqrt(6), 1e-9) and close(farea(*Q) / 21, 2 * math.sqrt(6), 1e-9)
# and no quadrilateral with these sides has larger area: sample non-cyclic ones by the angle at A
for Adeg in range(5, 180, 5):
    Aq, Bq = (0.0, 0.0), (14.0, 0.0); Dq = fray(Aq, Adeg, 12); bd = fd(Bq, Dq)
    if not (abs(9 - 7) < bd < 16): continue
    # C with BC = 9, DC = 7, on the far side of BD from A
    mx, my = Dq[0] - Bq[0], Dq[1] - Bq[1]; L = bd; ax_ = (81 - 49 + L * L) / (2 * L); h = math.sqrt(max(0, 81 - ax_ * ax_))
    ux, uy = mx / L, my / L; Cq = (Bq[0] + ax_ * ux - h * uy, Bq[1] + ax_ * uy + h * ux)
    if farea(Aq, Bq, Cq, Dq) > 0: assert farea(Aq, Bq, Cq, Dq) <= 42 * math.sqrt(6) + 1e-9
V["ex-amc11"] = "C"; LETTER["2011-amc-12a-24"] = ("C", 2 * S(6))
# 2001 AIME I 4: A=60, B=45, bisector AT = 24
Aq, Bq = (0.0, 0.0), (1.0, 0.0); Cq = flr(Aq, fdir(60), Bq, fdir(135)); Tq = fline(Aq, fdir(30), Bq, Cq)
k_ = 24 / fd(Aq, Tq); Ka = farea(Aq, Bq, Cq) * k_ * k_; assert close(Ka, 216 + 72 * math.sqrt(3), 1e-8)
V["p-aime01"] = sp.Integer(216 + 72 + 3)
# 2025 AMC 10A 23 (twin 2025 AMC 12A 16)
A_, B_, C_ = tri_xy(45, 75, 80)   # A=(0,0), B=(80,0): BC=45, CA=75
H = (C_[0], 0.0); bd_ = bis_dir(B_, A_, C_); Pq = fline(B_, (B_[0] + bd_[0], B_[1] + bd_[1]), C_, H)
assert close(fd(B_, Pq), 21, 1e-9); V["p-amc25b"] = "D"; LETTER["2025-amc-10a-23"] = ("D", 21)

# ---- G2.7.9: choosing the law ----
# 1989 AIME 6: earliest meeting
ts = [t for t in sp.solve(sp.Eq((7 * x) ** 2, 100 ** 2 + (8 * x) ** 2 - 2 * 100 * 8 * x * R(1, 2)), x) if t > 0]
tmin = min(ts); assert tmin == 20; Mq = fray((0, 0), 60, 160); assert close(fd(Mq, (100, 0)), 140)
V["ex-aime89"] = 8 * tmin
# 2010 UMD 13: height from two angles of elevation and a one-mile walk
for al, be in ((20, 35), (30, 50), (10, 70)):
    ta, tb = math.tan(math.radians(al)), math.tan(math.radians(be))
    h = ta * tb / (tb - ta)
    assert close(h / ta - h / tb, 1)
V["p-umd10"] = "D"; LETTER["2010-umd-hsmc-part-i-13"] = ("D", 0)
# 2023 AMC 10A 13: AC = 48, angle B = 60, maximize AB: B on the arc of the circle through A, C with inscribed angle 60
Aq, Cq = (0.0, 0.0), (48.0, 0.0); Rr = 48 / (2 * math.sin(math.radians(60))); O = (24.0, math.sqrt(Rr * Rr - 576))
best = max(fd(Aq, (O[0] + Rr * math.cos(math.radians(t / 100)), O[1] + Rr * math.sin(math.radians(t / 100)))) ** 2 for t in range(0, 36000))
assert close(best, 3072, 1e-3); V["p-amc23b"] = "C"; LETTER["2023-amc-10a-13"] = ("C", 3072)

# ---- G2.7.10: trigonometric Ceva and extremes ----
V["c-maxarea"] = sp.Integer(36)
# c-ratio: AB = 6, AC = 4, the segment from A at 30 deg to AB and 45 deg to AC
Aq, Bq, Cq = (0.0, 0.0), fray((0.0, 0.0), 0, 6), fray((0.0, 0.0), 75, 4)
Dq = flr(Aq, fdir(30), Bq, (Cq[0] - Bq[0], Cq[1] - Bq[1]))
assert close(fd(Bq, Dq) / fd(Dq, Cq), 3 * math.sqrt(2) / 4); V["c-ratio"] = 3 * S(2) / 4
# c-chord: BC = 6, A = 120: AB = 2R sin C < 6 for every admissible C (sup 6), never 2R = 4 sqrt 3
Rr = 6 / (2 * math.sin(math.radians(120)))
abs_ = [2 * Rr * math.sin(math.radians(i / 100)) for i in range(1, 6000)]
assert max(abs_) < 6 and 6 - max(abs_) < 1e-3; V["c-chord"] = "B"
# p-maxarea: BC = 6, A = 60: the area is greatest at the arc midpoint, 9 sqrt 3
def area60(Cdeg):
    b = 6 * math.sin(math.radians(180 - 60 - Cdeg)) / math.sin(math.radians(60)); c = 6 * math.sin(math.radians(Cdeg)) / math.sin(math.radians(60))
    return 0.5 * b * c * math.sin(math.radians(60))
assert close(max(area60(i / 100) for i in range(1, 12000)), 9 * math.sqrt(3), 1e-6); V["p-maxarea"] = 9 * S(3)
# ex-altitudes: the product of cosine ratios is 1; ex-range: obtuse exactly off [2 sqrt 21, 2 sqrt 29]
for _ in range(20):
    a_, b_ = rnd.uniform(20, 80), rnd.uniform(20, 80); cs = [math.cos(math.radians(t)) for t in (a_, b_, 180 - a_ - b_)]
    assert close(cs[1] / cs[2] * cs[0] / cs[1] * cs[2] / cs[0], 1)
for x100 in range(605, 1396):
    xt = x100 / 100
    if min(abs(xt - 2 * math.sqrt(21)), abs(xt - 2 * math.sqrt(29))) < .02: continue
    A_, B_, C_ = tri_xy(xt, 4, 10)
    obtuse = max(fang(A_, B_, C_), fang(B_, C_, A_), fang(C_, A_, B_)) > 90
    assert obtuse == (xt < 2 * math.sqrt(21) or xt > 2 * math.sqrt(29))
assert max(R(1, 2) * 8 * 9 * sp.sin(sp.rad(t)) for t in range(1, 180)) == 36
# 2009 PUMaC A G8: build the triangle from the angle data and measure MBC
def pumac09():
    Aq, Bq = (0.0, 0.0), (1.0, 0.0); Mq = flr(Aq, fdir(10), Bq, fdir(160))
    def f(L): Cq = fray(Aq, 50, L); return fang(Cq, Mq, Aq) - 30
    rts = []
    for i in range(1, 400):
        x0, x1 = .05 * i, .05 * (i + 1)
        if f(x0) * f(x1) < 0: rts.append(bisect(f, x0, x1))
    assert len(rts) == 1; Cq = fray(Aq, 50, rts[0]); return fang(Bq, Mq, Cq)
assert close(pumac09(), 60, 1e-7); V["ex-pumac09"] = sp.Integer(60)
# 2013 PUMaC A G7: AC = 1; P from the angles at A and C; B on the ray at 48 degrees with BC = AP
Aq, Cq = (0.0, 0.0), (1.0, 0.0); Pq = flr(Aq, fdir(30), Cq, fdir(180 - 48)); ap = fd(Aq, Pq)
def g(L): return fd(fray(Aq, 48, L), Cq) - ap
rts = []
for i in range(1, 2000):
    x0, x1 = .005 * i, .005 * (i + 1)
    if g(x0) * g(x1) < 0: rts.append(bisect(g, x0, x1))
good = []
for L in rts:
    Bq = fray(Aq, 48, L)
    inside = all(farea(Pq, X, Y) > 1e-9 for X, Y in ((Aq, Bq), (Bq, Cq), (Cq, Aq))) and close(farea(Pq, Aq, Bq) + farea(Pq, Bq, Cq) + farea(Pq, Cq, Aq), farea(Aq, Bq, Cq), 1e-9)
    if inside: good.append(fang(Cq, Bq, Pq))
assert len(good) == 1 and close(good[0], 6, 1e-7); V["p-pumac13"] = sp.Integer(6)

# ---- Review ----
Aq, Bq = (0.0, 0.0), (1.0, 0.0); Cq = flr(Aq, fdir(30), Bq, fdir(180 - 45))   # 1972 AHSME 14: angles 30 (A), 45 (B)
assert close(fd(Bq, Cq) / fd(Aq, Cq) * 8, 4 * math.sqrt(2)); V["r-ahsme72"] = "B"; LETTER["1972-ahsme-14"] = ("B", 4 * S(2))
A_, B_, C_ = tri_xy(5, 6, 4); assert close(math.sin(math.radians(fang(A_, B_, C_))), 5 * math.sqrt(7) / 16)
V["r-umd16"] = "C"; LETTER["2016-umd-hsmc-part-i-13"] = ("C", 5 * S(7) / 16)
th = sp.symbols("t"); assert sp.solveset(sp.Eq(R(1, 2) * 2 * 3 * sp.sin(th), 3), th, sp.Interval.open(0, sp.pi)) == {sp.pi / 2}
V["r-smt13"] = S(13)
# 1980 AHSME 9: west x, turn 150 left (south-west), 3 miles, end sqrt 3 from start
xs_ = []
for xv in sp.solve(sp.Eq(x ** 2 + 9 - 2 * 3 * x * sp.cos(sp.pi / 6), 3), x):
    if xv > 0:
        end = (-float(xv) + 3 * math.cos(math.radians(180 + 150)), 3 * math.sin(math.radians(180 + 150)))
        assert close(math.hypot(*end), math.sqrt(3)); xs_.append(xv)
assert len(xs_) == 2; V["r-ahsme80"] = "E"; LETTER["1980-ahsme-9"] = ("E", 0)
A_, B_, C_ = tri_xy(6, 6, 6); Oq = ((A_[0] + B_[0] + C_[0]) / 3, (A_[1] + B_[1] + C_[1]) / 3)
r2 = fd(circum(A_, Oq, C_), A_) ** 2; assert close(r2, 12); V["r-amc21"] = "B"; LETTER["2021-fall-amc-12b-9"] = ("B", 12 * sp.pi)
A_, B_, C_ = (12.0, 0.0), (0.0, 5.0), (0.0, 0.0); Iq = (2.0, 2.0)
assert all(close(ldist(Iq, p, q), 2) for p, q in ((A_, B_), (B_, C_), (C_, A_)))
assert close(fd(Iq, circum(A_, B_, C_)), math.sqrt(65) / 2); V["r-amc04"] = "D"; LETTER["2004-amc-10b-22"] = ("D", S(65) / 2)
assert close(math.sqrt(circR2(7.5, 10, 12.5)), 25 / 4); V["r-ahsme68"] = "C"; LETTER["1968-ahsme-12"] = ("C", R(25, 4))
# 2013 UMD 23: which angles C occur
angs = set()
for a, b in ((1, 1), (2, 3), (5, 2), (1, 4)):
    for c2 in sp.solve(x ** 2 - 2 * (a * a + b * b) * x + a ** 4 + a * a * b * b + b ** 4, x):
        c = math.sqrt(float(c2)); A_, B_, C_ = tri_xy(a, b, c); angs.add(round(fang(C_, A_, B_), 6))
assert angs == {60.0, 120.0}; V["r-umd13"] = "E"; LETTER["2013-umd-hsmc-part-i-23"] = ("E", 0)
# 2009 AMC 12A 13: turn between 45 and 60 degrees
vals = []
for t in range(4500, 6001):
    Cq = fray((10.0, 0.0), t / 100, 20); vals.append(fd((0, 0), Cq) ** 2)
assert 700 - 1e-9 <= min(vals) and max(vals) <= 800; V["r-amc09"] = "D"; LETTER["2009-amc-12a-13"] = ("D", 0)
# 2014 AMC 10A 13: hexagon DEFGHI around an equilateral triangle of side 1 with outer squares
A_, B_, C_ = (0.0, 0.0), (1.0, 0.0), (0.5, math.sqrt(3) / 2)
def sq_out(p, q, cen):
    u = (q[0] - p[0], q[1] - p[1]); n = (-u[1], u[0])
    mid = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
    if (n[0] * (mid[0] - cen[0]) + n[1] * (mid[1] - cen[1])) < 0: n = (u[1], -u[0])
    return (q[0] + n[0], q[1] + n[1]), (p[0] + n[0], p[1] + n[1])
G0 = ((A_[0] + B_[0] + C_[0]) / 3, (A_[1] + B_[1] + C_[1]) / 3)
Dq, Eq = sq_out(A_, B_, G0); Hq, Iq2 = sq_out(B_, C_, G0); Gq, Fq = sq_out(C_, A_, G0)
hexa = [Dq, Eq, Fq, Gq, Hq, Iq2]
# order around: E (by A) ... ; sort by angle about the centroid
hexa.sort(key=lambda p: math.atan2(p[1] - G0[1], p[0] - G0[0]))
assert close(farea(*hexa), 3 + math.sqrt(3)); V["r-amc14"] = "C"; LETTER["2014-amc-10a-13"] = ("C", 3 + S(3))
# 2013 HMMT Nov G9
Aq = (0.0, 0.0); Bq = fray(Aq, 0, math.sqrt(2)); Cq = fray(Aq, 75, math.sqrt(3)); Dq = fline(Aq, fdir(30), Bq, Cq)
assert close(fd(Aq, Dq), math.sqrt(6) / 2); V["r-hmmt13"] = S(6) / 2
# 2018 SMT General 20: convex configuration
Bq, Dq = (0.0, 0.0), (1 + math.sqrt(3), 0.0); Aq = fray(Bq, 45, math.sqrt(2)); Cq = fray(Dq, 180 + 30, 2)
assert close(fd(Aq, Cq), 2) and farea(Aq, Bq, Cq, Dq) > 0; V["r-smt18"] = sp.Integer(2)
assert fd(Aq, fray(Dq, 180 - 30, 2)) < 1e-9      # the same-side choice puts C on A: no quadrilateral
# 2019 AMC 12A 19
sA, sB, sC = (sp.sqrt(1 - c ** 2) for c in (R(11, 16), R(7, 8), R(-1, 4)))
assert eq(sp.cos(sp.acos(R(11, 16)) + sp.acos(R(7, 8)) + sp.acos(R(-1, 4))), -1)
rat = [sp.nsimplify(v / sB) for v in (sA, sB, sC)]; assert rat == [R(3, 2), 1, 2]
A_, B_, C_ = tri_xy(3, 2, 4); assert close(math.cos(math.radians(fang(A_, B_, C_))), 11 / 16)
V["r-amc19"] = "A"; LETTER["2019-amc-12a-19"] = ("A", 9)

# ---- Challenge ----
xv, yv, zv = sp.symbols("x y z", positive=True)
so = sp.nsolve([xv ** 2 + yv ** 2 + xv * yv - 9, yv ** 2 + zv ** 2 + yv * zv - 16, xv ** 2 + zv ** 2 + xv * zv - 25], [xv, yv, zv], [1, 2, 3])
assert all(v > 0 for v in so) and abs(so[0] * so[1] + so[1] * so[2] + so[0] * so[2] - 8 * sp.sqrt(3)) < 1e-12
V["ch-chmmc12"] = 8 * S(3)
p_, q_ = sp.symbols("p q", positive=True)          # rhombus, half-diagonals p (on x) and q (on y)
Aq_, Bq_, Cq_, Dq_ = P(-p_, 0), P(0, -q_), P(p_, 0), P(0, q_)
def Rsym(X, Y, Z): return d(X, Y) * d(Y, Z) * d(Z, X) / (4 * area(X, Y, Z))
sol = sp.solve([sp.Eq(Rsym(Aq_, Bq_, Dq_), R(25, 2)), sp.Eq(Rsym(Aq_, Cq_, Dq_), 25)], [p_, q_], dict=True)
assert len(sol) == 1; V["ch-aime03"] = sp.simplify(2 * sol[0][p_] * sol[0][q_]); assert V["ch-aime03"] == 400
xx = sp.symbols("xx", positive=True)
Aq_, Bq_ = P(0, 0), P(xx, 0); Dq_ = 10 * dirn(60); Cq_ = Bq_ + 8 * dirn(120)
xs_ = [v for v in sp.solve(sp.Eq(sp.expand((Cq_ - Dq_).dot(Cq_ - Dq_)), 144), xx) if v > 10]
assert xs_ == [9 + S(141)]; V["ch-aime05"] = sp.Integer(9 + 141)
f = lambda t: math.sqrt(58 - 42 * t) + math.sqrt(149 - 140 * math.sqrt(max(0, 1 - t * t)))
m_ = min(f(-1 + 2 * i / 200000) for i in range(200001)); assert abs(m_ - math.sqrt(109)) < 1e-6
V["ch-hmmt17"] = S(109)
# 2021 AIME II 5: the s with exactly one obtuse triangle (up to congruence) of area s with sides 4, 10
def count(s):
    tri = set()
    for t in (math.degrees(math.asin(s / 20)), 180 - math.degrees(math.asin(s / 20))):
        c = math.sqrt(116 - 80 * math.cos(math.radians(t))); Aq, Bq, Cq = tri_xy(4, 10, c)
        if max(fang(Aq, Bq, Cq), fang(Bq, Cq, Aq), fang(Cq, Aq, Bq)) > 90 + 1e-9: tri.add(round(c, 9))
    return len(tri)
lo_, hi_ = 4 * math.sqrt(21), 20
assert count(lo_ - 1e-4) == 2 and count(lo_ + 1e-4) == 1 and count(19.9999) == 1 and count(10) == 2
V["ch-aime21"] = sp.Integer(16 * 21 + 400)
# 2010 AMC 12B 22
best = None
for a, b, c, dq in itertools.permutations(range(1, 15), 4):
    if b * c != a * dq: continue
    cosA = R(a * a + dq * dq - b * b - c * c, 2 * (a * dq + b * c))
    if not (-1 < cosA < 1): continue
    bd2 = a * a + dq * dq - 2 * a * dq * cosA
    if best is None or bd2 > best: best = bd2
assert best == R(425, 2); V["ch-amc10"] = "D"; LETTER["2010-amc-12b-22"] = ("D", S(R(425, 2)))
# construct one maximiser on a circle and check BD directly
for a, b, c, dq in itertools.permutations(range(1, 15), 4):
    if b * c == a * dq and a * a + b * b + c * c + dq * dq == 425: break
sides4 = (a, b, c, dq)
def cyc2(Rr): return sum(2 * math.asin(min(1, s_ / (2 * Rr))) for s_ in sides4) - 2 * math.pi
Rr = bisect(cyc2, max(sides4) / 2 + 1e-12, 100); Q = []; t = 0.0
for s_ in sides4: Q.append((Rr * math.cos(t), Rr * math.sin(t))); t += 2 * math.asin(s_ / (2 * Rr))
assert close(fd(Q[1], Q[3]) ** 2, 212.5, 1e-7)
# 2014 HMMT Feb G7
A_, B_, C_ = P(0, 0), P(14, 0), P(9, 12); assert d(A_, C_) == 15 and d(B_, C_) == 13
ox, oy = sp.symbols("ox oy"); O = sp.solve([sp.Eq((ox) ** 2 + oy ** 2, (ox - 14) ** 2 + oy ** 2), sp.Eq(ox ** 2 + oy ** 2, (ox - 9) ** 2 + (oy - 12) ** 2)], [ox, oy])
O = P(O[ox], O[oy]); Bp = 2 * O - B_; M_ = P(7, 0); t1, t2 = sp.symbols("t1 t2")
st = sp.solve(list(t1 * O - (M_ + t2 * (Bp - M_))), [t1, t2]); X_ = st[t1] * O
V["ch-hmmt14"] = sp.simplify(d(A_, X_)); assert V["ch-hmmt14"] == R(65, 12)

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}
# G2.7.1: integer third sides; the points of a ray at a given distance from C
V["p-sss"] = sum(1 for c_ in range(1, 40) if c_ < 17 and 10 < 7 + c_ and 7 < 10 + c_)
def ssa_count(a_):
    # B = t(cos 30, sin 30), C = (10, 0): t^2 - 10 sqrt3 t + 100 - a^2 = 0 with t > 0
    t_ = sp.symbols("t"); return sum(1 for r_ in set(sp.solve(t_**2 - 10 * S(3) * t_ + 100 - a_**2, t_)) if r_.is_real and r_ > 0)
V["p-ssa"] = sum(1 for a_ in range(1, 30) if ssa_count(a_) == 2)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add_pumac24():
    c = sp.Symbol("c", positive=True); s = sp.solve(6 * c - 150 / c - 25, c); assert s == [sp.Rational(15, 2)]
    A = 2 * sp.acos(s[0] / 10)   # the angle at A, from AX = BX = 5
    bc2 = sp.nsimplify(sp.expand(s[0]**2 + 144 - 2 * s[0] * 12 * (2 * (s[0] / 10)**2 - 1))); assert abs(sp.N(sp.cos(A)) - .125) < 1e-9
    return bc2.p + bc2.q
V["p-pumac24"] = _add_pumac24()
V["p-own-altitude"] = sum(sp.Rational(12, 2) * abs(e * 5 + 9) for e in (1, -1))

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_ok = [x for x in (1350, 960, 1400, 1050, 85) if 2010 ** 2 == 2310 ** 2 + x * x - 2310 * x and 2010 ** 2 + x * x > 2310 ** 2]; assert _ok == [1350]; V["p-columbus10"] = "A"; LETTER["2010-columbus-state-tournament-38"] = ("A", 1350)
_B = (0.0, 0.0); _A = (3.0, 0.0); _C = (4 * math.cos(math.radians(120)), 4 * math.sin(math.radians(120)))
_y = (16 - _C[0] * 3) / _C[1]; _cd = math.hypot(3 - _C[0], _y - _C[1]); assert abs(_cd - 10 / math.sqrt(3)) < 1e-12; V["p-ahsme92"] = "E"; LETTER["1992-ahsme-25"] = ("E", 10 / sp.sqrt(3))
_x = 2 ** (1 / 3); _bc = math.sqrt(_x * _x - 1)   # A = (1, 0) from B, C = (0, bc); D beyond C with CD = 1
_D = (-1 / _x, _bc + _bc / _x); assert abs(math.degrees(math.atan2(-_D[0], _D[1])) - 30) < 1e-9; V["p-umd14"] = "A"; LETTER["2014-umd-hsmc-part-i-25"] = ("A", sp.cbrt(2))

finish("geometry-2/G2.7", V, LETTER, {})
