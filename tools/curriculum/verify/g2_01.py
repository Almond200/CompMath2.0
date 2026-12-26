#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.1 (Polygons).

Every answer is recomputed from exact coordinates (sympy), by search over the stated range, or by
counting configurations directly; the theorems are checked on many instances. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_01.py
"""
import itertools, math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S = sp.sqrt; R = sp.Rational; pi = sp.pi
def Pt(r, deg): return sp.Matrix([r * sp.cos(sp.rad(deg)), r * sp.sin(sp.rad(deg))])
def reg(n, r=1, start=90): return [Pt(r, start + sp.Integer(360) * k / n) for k in range(n)]
def area(pts):
    s = 0
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        s += a[0] * b[1] - a[1] * b[0]
    return sp.nsimplify(sp.simplify(sp.Abs(s) / 2))
def d(a, b): return sp.sqrt(sp.simplify((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2))
def ang(v, a, b):
    u, w = a - v, b - v
    return math.degrees(math.acos(float(u.dot(w) / (u.norm() * w.norm()))))
def inter(p1, p2, p3, p4):
    t, u = sp.symbols("t u"); s_ = sp.solve(list(p1 + t * (p2 - p1) - p3 - u * (p4 - p3)), [t, u], dict=True)[0]
    return sp.simplify(p1 + s_[t] * (p2 - p1))
def eq(a, b): return sp.simplify(a - b) == 0 or abs(sp.N(a - b, 50)) < sp.Float('1e-40')
def walk(sides, turn):
    pts = [sp.Matrix([0, 0])]
    for i, L in enumerate(sides): pts.append(pts[-1] + L * sp.Matrix([sp.cos(sp.rad(turn * i)), sp.sin(sp.rad(turn * i))]))
    return pts

# ---- G2.1.1: area = half perimeter times apothem; R^2 - a^2 = (s/2)^2 ----
for n in range(3, 13):
    pts = reg(n, 1); s_ = d(pts[0], pts[1]); a_ = sp.cos(pi / n)
    assert eq(area(pts), n * s_ * a_ / 2) and eq(1 - a_ ** 2, s_ ** 2 / 4)
V["c-open"] = sp.Integer(12 - 2) * 180 / 12
Ro = 1 / sp.sin(pi / 8); assert eq(Ro * sp.cos(pi / 8), 1 + S(2)) and eq(d(*reg(8, Ro)[:2]), 2)   # c-apothem: a real octagon
V["c-apothem"] = (1 + S(2)) ** 2 + 1; assert eq(V["c-apothem"], Ro ** 2) and eq(V["c-apothem"], 4 + 2 * S(2))
assert eq(area(reg(6, 4)), 24 * S(3)) and eq(sp.cos(pi / 6) * 4, 2 * S(3))                     # ex-hex4
assert eq(sp.cos(pi / 6) ** 2, R(3, 4)); V["p-utah11"] = "E"; LETTER["2011-utah-state-math-contest-junior-15"] = ("E", R(3, 4))
def annulus(n, s_=2): r_ = s_ / (2 * sp.sin(pi / n)); a_ = s_ / (2 * sp.tan(pi / n)); return sp.simplify(pi * (r_ ** 2 - a_ ** 2))
assert eq(annulus(5), annulus(7)) and eq(annulus(5), pi); V["p-amc09"] = "C"; LETTER["2009-amc-12a-19"] = ("C", 0)
sides = {n: sp.simplify(d(*reg(n, 1)[:2]) ** 2) for n in (12, 13, 15, 18, 20)}
assert [n for n, v in sides.items() if eq(v, 2 - S(3))] == [12]
assert eq(R(1, 4) + (1 - S(3) / 2) ** 2, 2 - S(3))                                              # the 30-60-90 route in the solution
assert all(float(sides[a]) > float(sides[b]) for a, b in ((12, 13), (13, 15), (15, 18), (18, 20)))   # more sides, shorter side
V["p-columbus12"] = "E"; LETTER["2012-columbus-state-tournament-26"] = ("E", 12)

# ---- G2.1.2: angles ----
for n in range(3, 20):
    pts = reg(n, 1); assert abs(ang(pts[1], pts[0], pts[2]) - (n - 2) * 180 / n) < 1e-9
assert [n for n in range(8, 5000) if sp.Integer(n - 7) * 180 / n == 178] == [630]            # ex-hmmt23
pts = reg(12, 1); assert abs(ang(pts[6], pts[0], pts[7]) - 5 * 180 / 12) < 1e-9               # inscribed angle on n-7 steps
V["c-sides"] = 360 // 24
assert [n for n in range(2, 400, 2) if (n // 2) * 150 + (n // 2) * 190 == (n - 2) * 180] == [36]
V["p-amc26"] = "A"; LETTER["2026-amc-10a-4"] = ("A", 36)
assert max(n for n in range(3, 2000) if (sp.Integer(n - 2) * 180 / n).is_integer) == 360
V["p-umd19"] = "B"; LETTER["2019-umd-hsmc-part-i-7"] = ("B", 360)
assert sum(1 for n in range(3, 1000) if (sp.Integer(n - 2) * 180 / n).is_integer) == 22
V["p-ahsme93"] = "D"; LETTER["1993-ahsme-15"] = ("D", 22)

# ---- G2.1.3: hexagons ----
for s_ in (1, 2, R(5, 3)):
    h = reg(6, s_); assert eq(area(h), 3 * S(3) / 2 * s_ ** 2) and eq(d(h[0], h[2]), s_ * S(3)) and eq(d(h[0], h[3]), 2 * s_)
V["c-hexdiag"] = 2 * S(3)
s_, y = sp.symbols("s y", positive=True)                                                          # ex-hmmt23f
A, B, C, D = [sp.Matrix([s_ * sp.cos(sp.rad(t)), s_ * sp.sin(sp.rad(t))]) for t in (180, 120, 60, 0)]
sol = sp.solve([sp.Eq((C - B)[0] * (B[1] - y) / 2, 20), sp.Eq((D - A)[0] * y / 2, 23)], [s_, y], dict=True)
assert [sp.simplify(3 * S(3) / 2 * so[s_] ** 2) for so in sol] == [189]
h = reg(6, 1)
ov = [inter(h[i], h[(i + 2) % 6], h[(i + 1) % 6], h[(i + 5) % 6]) for i in range(6)]
V["p-bmt15"] = sp.nsimplify(sp.simplify(area(ov) / area(h)))
mid = [(h[i] + h[(i + 1) % 6]) / 2 for i in range(6)]
assert eq(area(mid) / area(h), R(3, 4)); V["p-ahsme96"] = "D"; LETTER["1996-ahsme-19"] = ("D", R(3, 4))
h2 = reg(6, 2); O = sp.zeros(2, 1); Pq = inter(h2[0], h2[2], O, h2[1])                          # A, B, C = h2[0], h2[1], h2[2]
V["p-bmt14"] = area([O, Pq, h2[2], h2[3]])

# ---- G2.1.4: shared angle ----
A_, B_, C_ = sp.Matrix([0, 0]), sp.Matrix([5, 0]), sp.Matrix([1, 3])
for k1, k2 in ((R(2, 5), R(3, 4)), (R(7, 3), R(1, 2)), (-R(1, 2), R(3, 2))):                   # negative k1: supplementary angle
    Dd, Ee = A_ + k1 * (B_ - A_), A_ + k2 * (C_ - A_)
    assert eq(area([A_, Dd, Ee]) / area([A_, B_, C_]), abs(k1 * k2))
A_, B_, C_ = sp.Matrix([0, 0]), sp.Matrix([4, 0]), sp.Matrix([1, 3])                           # ex-lehigh17, as in the figure
Dd = B_ + 2 * (C_ - B_); Ee = C_ + 3 * (A_ - C_); Ff = A_ + 4 * (B_ - A_)
assert eq(area([Dd, Ee, Ff]) / area([A_, B_, C_]), 18)
V["c-shared"] = R(1, 3) * R(1, 2) * 30
A_, B_, C_ = sp.Matrix([0, 0]), sp.Matrix([10, 0]), sp.Matrix([3, 7]); Ee = (A_ + C_) / 2; Dd = B_ + R(3, 10) * (A_ - B_)
V["p-lehigh14b"] = area([B_, Ee, Dd]) / area([A_, B_, C_])
AE = sp.Symbol("AE", positive=True)
assert sp.solve(sp.Eq(R(12, 10) * AE, R(36, 10) ** 2), AE) == [R(108, 10)]
V["p-ahsme59"] = "D"; LETTER["1959-ahsme-10"] = ("D", R(108, 10))
k = sp.Symbol("k", positive=True); V["p-reverse"] = sp.solve(sp.Eq(R(2, 3) * k * 36, 18), k)[0]

# ---- G2.1.5: dodecagons ----
for s_ in (1, 2):
    assert eq(area(reg(12, s_ / (2 * sp.sin(pi / 12)))), (6 + 3 * S(3)) * s_ ** 2)            # hexagon + 6 squares + 6 triangles
assert eq(area(reg(12, 1)), 3); LETTER["1962-ahsme-18"] = ("A", 3); V["c-dodec"] = 360 - 120 - 90 - 90
assert eq(pi * 16 - area(reg(12, 4)), 16 * pi - 48); V["p-pumac15"] = 16 + 48
d12 = reg(12, 1); s1 = d(d12[0], d12[1]); mids = [(d12[i] + d12[(i + 1) % 12]) / 2 for i in range(12)]
ap = mids[0].norm(); h_eq = S(3) / 2 * s1
Bout = [m * (ap + h_eq) / ap for m in mids]; Cin = [m * (ap - h_eq) / ap for m in mids]
assert eq(d(Bout[0], d12[0]), s1) and eq(d(Cin[0], d12[0]), s1)                                  # the apexes are equilateral
V["p-smt23g"] = sp.nsimplify(sp.simplify(area(Bout) / area(Cin)))

# ---- G2.1.6: octagons ----
xleg = sp.Symbol("x", positive=True); xs = sp.solve(sp.Eq(2 * xleg + xleg * S(2), 2000), xleg)[0]
assert eq(xs * S(2), 2000 * (S(2) - 1)); LETTER["2001-amc-10-20"] = ("B", 2000 * (S(2) - 1))
o = reg(8, 1)
assert eq(area([o[0], o[2], o[4], o[6]]) / area(o), S(2) / 2); V["p-amc20"] = "B"; LETTER["2020-amc-12a-14"] = ("B", S(2) / 2)
assert eq(area([o[0], o[1], o[4], o[5]]) / area(o), R(1, 2)); V["p-amc03"] = "D"; LETTER["2003-amc-10b-23"] = ("D", R(1, 2))
rot = lambda v, c, t: c + sp.Matrix([[sp.cos(t), -sp.sin(t)], [sp.sin(t), sp.cos(t)]]) * (v - c)
Aa, Bb, Cc = o[0], o[1], o[2]
Pin = [p for p in (rot(Bb, Aa, sp.rad(60)), rot(Bb, Aa, -sp.rad(60))) if float(p.norm()) < 0.95][0]
V["p-lehigh09"] = R(225, 2); assert abs(ang(Pin, Aa, Cc) - 112.5) < 1e-9
mo = [(o[i] + o[(i + 1) % 8]) / 2 for i in range(8)]
assert eq(area(mo) / area(o), R(1, 2) + S(2) / 4); V["p-umd01"] = "D"; LETTER["2001-umd-hsmc-part-i-25"] = ("D", R(1, 2) + S(2) / 4)

# ---- G2.1.7: pentagons and equiangular polygons ----
phi = (1 + S(5)) / 2
p5 = reg(5, 1); assert eq(d(p5[0], p5[2]) / d(p5[0], p5[1]), phi); V["c-golden"] = 2 / phi; assert eq(2 / phi, S(5) - 1)
P5 = reg(5, 1); A5, B5, C5, D5, E5 = P5; Pq = inter(A5, C5, B5, E5); Qq = inter(A5, D5, B5, E5); sd = d(A5, B5)   # c-similar, ex-pentagram
assert abs(ang(A5, B5, Pq) - 36) < 1e-9 and abs(ang(B5, A5, Pq) - 36) < 1e-9; V["c-similar"] = "A"
phi = (1 + S(5)) / 2
assert eq(d(B5, Pq) / sd, 1 / phi) and eq(d(Pq, Qq) / sd, 1 / phi ** 2) and eq(d(Qq, E5) / sd, 1 / phi)
A5, B5, C5, D5, E5 = p5[0], p5[4], p5[3], p5[2], p5[1]          # A top, then clockwise B, C, D, E as in the 2015 figure
G = inter(A5, C5, E5, B5); F = inter(A5, D5, E5, B5); H = inter(A5, C5, B5, D5); J = inter(A5, D5, E5, C5)
kk = 1 / d(A5, G)
assert eq(d(F, G) * kk, 1 / phi) and eq(d(J, H) * kk, 1) and eq(d(C5, D5) * kk, phi)          # ex-amc15
LETTER["2015-amc-10b-22"] = ("D", 1 + S(5))
diag = d(A5, C5); inner = d(F, G)
assert eq(inner, diag / phi ** 3); V["p-lehigh24"] = sp.nsimplify(sp.simplify(5 * R(1, 5) / phi ** 3))
for l1, l2 in ((R(1, 5), R(1, 5)), (R(3, 20), R(1, 4))):                                          # 2013 AMC 12B 16
    l3, l4, l5 = sp.symbols("l3 l4 l5"); pts = walk([l1, l2, l3, l4, l5], 72)
    so = sp.solve(list(pts[-1]) + [l1 + l2 + l3 + l4 + l5 - 1], [l3, l4, l5], dict=True)[0]
    sides5 = [l1, l2, so[l3], so[l4], so[l5]]; assert all(v > 0 for v in sides5)
    pv = [p_.subs(so) for p_ in pts[:5]]
    legs = 0
    for i5 in range(5):                                       # tip over side i5: where the lines of sides i5-1 and i5+1 meet
        a1, a2 = pv[(i5 - 1) % 5], pv[i5]; b1, b2 = pv[(i5 + 1) % 5], pv[(i5 + 2) % 5]
        tip = inter(a1, a2, b1, b2); legs += d(tip, pv[i5]) + d(tip, pv[(i5 + 1) % 5])
        assert abs(float(d(tip, pv[i5]) - phi * d(pv[i5], pv[(i5 + 1) % 5]))) < 1e-12           # each tip is a golden triangle: legs phi * L
    assert abs(float(legs) - 1 / math.cos(math.radians(72))) < 1e-12 and abs(float(legs - 2 * phi)) < 1e-12
V["p-amc13"] = "A"; LETTER["2013-amc-12b-16"] = ("A", 0)
A5, B5, C5, D5, E5 = reg(5, 1, 90)[0], reg(5, 1, 90)[4], reg(5, 1, 90)[3], reg(5, 1, 90)[2], reg(5, 1, 90)[1]
tt = sp.Symbol("tt"); F = B5 + tt * (C5 - B5); Gg = sp.Matrix([-F[0], F[1]])                    # symmetric about the axis through A
ts = [v for v in sp.solve(sp.Eq((F - A5).dot(F - A5), (F - Gg).dot(F - Gg)), tt) if 0 < float(v) < 1]
F = F.subs(tt, ts[0]); assert abs(ang(F, A5, B5) - 48) < 1e-9; V["p-smt18"] = 48
ef, fa = sp.symbols("ef fa"); pts = walk([1, 4, 2, 4, ef, fa], 60); so = sp.solve(list(pts[-1]), [ef, fa], dict=True)[0]
assert so == {ef: 1, fa: 5} and eq(area([p.subs(so) for p in pts[:6]]), R(43, 4) * S(3)); LETTER["1999-ahsme-23"] = ("E", R(43, 4) * S(3))

# ---- G2.1.8: incidence and regions ----
def regions_by_insertion(lines):
    """Count regions of the plane cut by lines (a, b, c) meaning ax + by = c, adding one line at a time."""
    reg_ = 1
    for i, L in enumerate(lines):
        pts_ = set()
        for M in lines[:i]:
            det = L[0] * M[1] - L[1] * M[0]
            if det != 0: pts_.add((Fr(L[2] * M[1] - L[1] * M[2], det), Fr(L[0] * M[2] - L[2] * M[0], det)))
        reg_ += len(pts_) + 1
    return reg_
general = [(1, 0, 0), (0, 1, 0), (1, 1, 3), (1, -2, 5)]
conc = [(1, 0, 0), (0, 1, 0), (1, 1, 0), (1, -2, 5)]
assert regions_by_insertion(general) == 11 and regions_by_insertion(conc) == 10                 # ex-lines
five = [(1, 0, 0), (0, 1, 0), (1, 1, 0), (1, -2, 5), (2, 1, 7)]
pts5 = set()
for L, M in itertools.combinations(five, 2):
    det = L[0] * M[1] - L[1] * M[0]
    pts5.add((Fr(L[2] * M[1] - L[1] * M[2], det), Fr(L[0] * M[2] - L[2] * M[0], det)))
V["c-concurrent"] = len(pts5); assert V["c-concurrent"] == math.comb(5, 2) - math.comb(3, 2) + 1
nine = [(1, k, k * k) for k in range(9)]                                                           # tangent lines to a parabola: general position
assert regions_by_insertion(nine) == 1 + 9 + math.comb(9, 2); V["p-lehigh05"] = regions_by_insertion(nine)
V["p-amc02b"] = "D"; LETTER["2002-amc-10b-18"] = ("D", 2 * math.comb(4, 2))
def region_counts(n):
    out = set()
    for parts in sp.utilities.iterables.partitions(n):
        sizes = [kk for kk, m in parts.items() for _ in range(m)]
        out.add(1 + n + sum(a * b for a, b in itertools.combinations(sizes, 2)))
    return out
assert region_counts(2) == {3, 4}; V["p-hmmt16"] = min(n for n in range(1, 10) if len(region_counts(n)) >= 4)
for n in range(3, 10):                                                                            # bounded regions = total - 2n unbounded
    assert regions_by_insertion([(1, kk, kk * kk) for kk in range(n)]) - 2 * n == math.comb(n - 1, 2)
V["p-pumac14"] = math.comb(13, 2)
for arr in ([(1, 0, 0), (1, 0, 1), (0, 1, 0), (1, 1, 5)], [(1, 0, 0), (0, 1, 0), (1, 1, 0), (1, -1, 0), (1, 2, 7)],
            [(1, 0, 0), (1, 0, 1), (1, 0, 2), (0, 1, 0), (0, 1, 1)], [(1, 0, 0), (0, 1, 0), (1, 1, 0), (1, 2, 3), (2, 1, 3), (1, -3, 4)]):
    nn = len(arr); assert regions_by_insertion(arr) - 2 * nn <= math.comb(nn - 1, 2)          # degenerate: never more bounded regions
    assert regions_by_insertion(arr) <= 1 + nn + math.comb(nn, 2)

# ---- review ----
assert [n for n in range(3, 40) if 144 + 2 * sp.Integer(n - 2) * 180 / n == 360] == [5]; V["r-ahsme94"] = "A"; LETTER["1994-ahsme-26"] = ("A", 5)
h7 = reg(6, sp.sqrt(R(50, 3))); assert eq(area(h7), 25 * S(3)) and eq(d(h7[0], h7[2]) ** 2, 50)
V["r-amc06"] = "C"; LETTER["2006-amc-12b-16"] = ("C", 25 * S(3))
assert max(kk for kk in range(7) if kk * 90 < 360) == 3; V["r-ahsme99b"] = "B"; LETTER["1999-ahsme-7"] = ("B", 3)
pts = walk([1] * 5, 36)
s__, th = sp.symbols("s th", real=True)
Gp = pts[5] + s__ * sp.Matrix([sp.cos(th), sp.sin(th)]); Hp = Gp + s__ * sp.Matrix([sp.cos(th + pi / 3), sp.sin(th + pi / 3)])
Ap = Hp + s__ * sp.Matrix([sp.cos(th + 2 * pi / 3), sp.sin(th + 2 * pi / 3)])
sol = sp.nsolve([Ap[0], Ap[1]], [s__, th], [1.2, 3.0])
Hn = Hp.subs({s__: sol[0], th: sol[1]}).evalf()
assert abs(ang(pts[0], pts[2], Hn) - 114) < 1e-6; V["r-lehigh14"] = 114
o2 = reg(8, 2 / (2 * sp.sin(pi / 8))); assert eq(area([o2[0], o2[3], o2[6]]), 4 + 3 * S(2))
V["r-amc02"] = "C"; LETTER["2002-amc-10b-17"] = ("C", 4 + 3 * S(2))
assert sp.fraction(sp.Rational(84) * R(7, 13) * R(13, 15))[1] == 5; V["r-utah16"] = "B"; LETTER["2016-utah-state-math-contest-junior-40"] = ("B", 5)
V["r-lehigh99"] = 4 * math.comb(8, 2)
q18 = reg(18, 1, 90); Oo = sp.zeros(2, 1)
Pm = (q18[0] + q18[2]) / 2; Qm = (q18[3] + Oo) / 2; assert abs(ang(Pm, Oo, Qm) - 30) < 1e-9; V["r-pumac09"] = 30
Zm = q18[0] / 2                                                                                   # the midpoint of OA: 1/2 from O, P and Q
assert all(eq(d(Zm, X_), R(1, 2)) for X_ in (Oo, Pm, Qm)) and abs(ang(Zm, Oo, Qm) - 60) < 1e-9
pts = walk([1, S(2) / 2] * 4, 45); assert eq(pts[-1].norm(), 0) and eq(area(pts[:8]), R(7, 2))
V["r-amc05"] = "A"; LETTER["2005-amc-10a-20"] = ("A", R(7, 2))
h = reg(6, 1); V["r-smt13"] = area([(h[0] + h[1]) / 2, (h[2] + h[3]) / 2, (h[4] + h[5]) / 2]) / area(h)
assert [n for n in (8, 10, 12, 15, 18) if eq(area(reg(n, 1)), 3)] == [12]; V["r-ahsme61"] = "C"; LETTER["1961-ahsme-32"] = ("C", 12)
V["r-umd01"] = V.pop("p-umd01")
o8 = reg(8, 1 / sp.sin(pi / 8)); ap8 = ((o8[0] + o8[1]) / 2).norm(); assert eq(ap8, 1 + S(2)) and eq(o8[0].norm() ** 2, 4 + 2 * S(2))
assert eq((3 + 2 * S(2)) / (4 + 2 * S(2)), R(1, 2) + S(2) / 4) and eq((3 + 2 * S(2)) * (4 - 2 * S(2)), 4 + 2 * S(2))

# ---- challenge ----
d12 = reg(12, 1); lines = [(d12[i], d12[(i + 5) % 12]) for i in range(12)]
small = [inter(*lines[i], *lines[(i + 1) % 12]) for i in range(12)]
V["ch-pumac08"] = sp.nsimplify(sp.simplify(area(small) / area(d12)))
Nf = (d12[0] + d12[5]) / 2; Mf = (d12[0] + d12[1]) / 2                                            # ON = AM: the inner apothem is half the outer side
assert eq(Nf.norm(), d(d12[0], Mf)) and eq(Nf.norm(), d(d12[0], d12[1]) / 2)
d12u = reg(12, 1 / (2 * sp.sin(pi / 12))); assert eq(((d12u[0] + d12u[1]) / 2).norm(), 1 + S(3) / 2)
assert eq((R(1, 2) / (1 + S(3) / 2)) ** 2, 7 - 4 * S(3))
B_, C_ = sp.Matrix([0, 0]), sp.Matrix([1, 0]); A_ = sp.Matrix([R(1, 2), S(3) / 2]); E_, D_ = sp.Matrix([0, -1]), sp.Matrix([1, -1])
dd = [D_, E_]; rm = sp.Matrix([[sp.cos(pi / 6), -sp.sin(pi / 6)], [sp.sin(pi / 6), sp.cos(pi / 6)]])
for _ in range(10): dd.append(sp.simplify(dd[-1] + rm * (dd[-1] - dd[-2])))
assert sum(p[1] for p in dd) / 12 < -1                                                              # the dodecagon lies below DE: no overlap
F_, N_ = dd[2], dd[10]
def circR(a, b, c): return sp.simplify(d(a, b) * d(b, c) * d(c, a) / (4 * area([a, b, c])))
V["ch-hmmt22"] = sp.nsimplify(sp.simplify(pi * circR(A_, F_, N_) ** 2))
assert all(eq(d(D_, X_) ** 2, 2 + S(3)) for X_ in (A_, F_, N_)) and eq((1 + S(3) / 2) ** 2 + R(1, 4), 2 + S(3))
r = sp.Symbol("r", positive=True); pts = walk([1, r, 1, r, 1, r], 60)
rs = sp.solve(sp.Eq(area([pts[0], pts[2], pts[4]]), R(7, 10) * area(pts[:6])), r)
assert eq(sum(rs), 6) and all(v > 0 for v in rs); V["ch-amc10"] = "E"; LETTER["2010-amc-10a-19"] = ("E", 6)
s1_, s2_ = sp.sqrt(4 * 192), sp.sqrt(4 * 324)                                                        # 2021 AMC 10A 21: triangle sides
x = sp.symbols("x1:7", positive=True)
cons = [x[5] + x[0] + x[1] - s1_, x[1] + x[2] + x[3] - s1_, x[3] + x[4] + x[5] - s1_,
        x[0] + x[1] + x[2] - s2_, x[2] + x[3] + x[4] - s2_, x[4] + x[5] + x[0] - s2_]
gen = sp.solve(cons, x, dict=True)[0]
per = sp.simplify(sum(xi.subs(gen) for xi in x)); assert eq(per, 36 + 16 * S(3))
sample = {x[4]: 10, x[5]: 5}
real = [sp.simplify(xi.subs(gen).subs(sample)) for xi in x]; assert all(v > 0 for v in real)
pts = walk(real, 60); assert eq(pts[-1].norm(), 0)                                                    # a real equiangular hexagon exists
V["ch-amc21"] = "C"; LETTER["2021-spring-amc-10a-21"] = ("C", 36 + 16 + 3)
a_, b_, c_ = sp.symbols("a b c", positive=True)
def pentagons(av, bv, cv):
    Ap_, Bp_, Cp_ = sp.Matrix([0, 0]), sp.Matrix([12, 0]), sp.Matrix([6, 6 * S(3)]); Oc = (Ap_ + Bp_ + Cp_) / 3
    A1 = Ap_ + av * (Cp_ - Ap_) / 12; A2 = Ap_ + av * (Bp_ - Ap_) / 12
    B1 = Bp_ + bv * (Ap_ - Bp_) / 12; B2 = Bp_ + bv * (Cp_ - Bp_) / 12
    C1 = Cp_ + cv * (Bp_ - Cp_) / 12; C2 = Cp_ + cv * (Ap_ - Cp_) / 12
    A3, B3, C3 = (A1 + A2) / 2, (B1 + B2) / 2, (C1 + C2) / 2
    return area([Oc, A3, A2, B1, B3]), area([Oc, B3, B2, C1, C3]), area([Oc, C3, C2, A1, A3])
def sarea(pts):                                                                                    # signed area: no absolute value
    return sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[i][1] * pts[(i + 1) % len(pts)][0] for i in range(len(pts))) / 2
def pent_signed(av, bv, cv):
    Ap_, Bp_, Cp_ = sp.Matrix([0, 0]), sp.Matrix([12, 0]), sp.Matrix([6, 6 * S(3)]); Oc = (Ap_ + Bp_ + Cp_) / 3
    A1 = Ap_ + av * (Cp_ - Ap_) / 12; A2 = Ap_ + av * (Bp_ - Ap_) / 12
    B1 = Bp_ + bv * (Ap_ - Bp_) / 12; B2 = Bp_ + bv * (Cp_ - Bp_) / 12
    C1 = Cp_ + cv * (Bp_ - Cp_) / 12; C2 = Cp_ + cv * (Ap_ - Cp_) / 12
    A3, B3, C3 = (A1 + A2) / 2, (B1 + B2) / 2, (C1 + C2) / 2
    return [sp.expand(sarea(q)) for q in ([Oc, A3, A2, B1, B3], [Oc, B3, B2, C1, C3], [Oc, C3, C2, A1, A3])]
pa, pb, pc = pent_signed(a_, b_, c_); tot = sp.expand(pa + pb + pc)
assert sp.simplify(tot - (36 * S(3) - S(3) / 4 * (a_ ** 2 + b_ ** 2 + c_ ** 2))) == 0                  # the pentagons fill the hexagon
eqs = [a_ ** 2 + b_ ** 2 + c_ ** 2 - 72, 18 * pa - 5 * tot, 18 * pb - 6 * tot]
found = set()
for st in itertools.product((1, 3, 5), repeat=3):
    try: so = sp.nsolve(eqs, [a_, b_, c_], st, prec=40)
    except Exception: continue
    if all(0 < float(v) < 6 for v in so): found.add(round(float(so[0] * so[1] * so[2]), 20))
assert len(found) == 1 and abs(found.pop() - 64 * math.sqrt(3)) < 1e-12; V["ch-smt23"] = 64 * S(3)
# exactly: the pentagon areas force a^2 + b^2 = 56, b^2 + c^2 = 48, c^2 + a^2 = 40, so (a, b, c) = (2 sqrt 6, 4 sqrt 2, 4)
assert eq(sp.sqrt(24 * 32 * 16), 64 * S(3))
diags = [(i, j) for i in range(8) for j in range(i + 2, 8) if not (i == 0 and j == 7)]
assert len(diags) == 20
def cross(p, q): a, b = p; c, e = q; return len({a, b, c, e}) == 4 and ((a < c < b) != (a < e < b))
pr = Fr(sum(1 for p, q in itertools.combinations(diags, 2) if cross(p, q)), math.comb(20, 2))
V["ch-pumac21"] = pr.numerator + pr.denominator

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}
import math as _m; assert abs(1 / _m.tan(_m.pi / 8) * 2 - (2 + 2 * _m.sqrt(2))) < 1e-9; V["c-width"] = 2 + 2*sp.sqrt(2)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_a = 1 / (4 * 2002 * math.tan(math.pi / 2002)); assert min((abs(_a - 1 / d), l) for l, d in zip("ABCDE", (2, 3, 6, 12, 24)))[1] == "D"; V["p-umd02"] = "D"; LETTER["2002-umd-hsmc-part-i-13"] = ("D", Fr(1, 12))

finish("geometry-2/G2.1", V, LETTER)
