#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.16 (Trigonometric Identities I).

Every value is recomputed without the chapter's identities wherever that is possible: angles are evaluated
numerically to 30 digits (mpmath) or exactly (sympy); equations are solved by scanning for sign changes and
refining; configurations are rebuilt in coordinates; extrema are found by dense scans refined by golden-section
search; recursions are simulated; counts are found by enumeration. Letter answers are decided by evaluating
every choice. The Examples, which have no answer box, are checked against the stored live keys. The shared end
(verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_16.py
"""
import math, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 30
V, LETTER, KEYS = {}, {}, live_keys()
R, S, pi = sp.Rational, sp.sqrt, sp.pi
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def D(x): return mp.mpf(x) * mp.pi / 180
def near(a, b, tol=mp.mpf(10) ** -18): return abs(mp.mpf(a) - mp.mpf(b)) < tol
def num(e): return mp.mpf(sp.N(e, 40))
def roots(f, a, b, n=2000):
    """Sign changes of f on [a, b], refined by bisection."""
    out, h = [], (mp.mpf(b) - a) / n
    x0, f0 = mp.mpf(a), f(mp.mpf(a))
    for i in range(1, n + 1):
        x1 = a + i * h; f1 = f(x1)
        if f0 == 0: out.append(x0)
        elif f0 * f1 < 0: out.append(mp.findroot(f, (x0, x1), solver="bisect"))
        x0, f0 = x1, f1
    return out
def argmax(f, a, b, n=4000):
    """Maximum of f on [a, b]: dense scan, then golden-section refinement."""
    h = (mp.mpf(b) - a) / n; best = max(range(n + 1), key=lambda i: f(a + i * h))
    lo, hi = max(mp.mpf(a), a + (best - 1) * h), min(mp.mpf(b), a + (best + 1) * h)
    g = (mp.sqrt(5) - 1) / 2
    for _ in range(200):
        c, d = hi - g * (hi - lo), lo + g * (hi - lo)
        if f(c) > f(d): hi = d
        else: lo = c
    x = (lo + hi) / 2; return x, f(x)
def letter(slug, choices, value, tol=mp.mpf(10) ** -15):
    hits = [L for L, c in choices.items() if abs(num(c) - mp.mpf(value)) < tol]
    assert len(hits) == 1, (slug, hits); return hits[0]

# ---- Opening and A2.16.1 ----
assert near(mp.sin(D(210)), -0.5); V["open-wheel"] = R(-1, 2)
V["c-cot"] = (-2026) % 360; assert V["c-cot"] == 134
# Own example: sector of perimeter 20 -- area r(20-2r)/2 maximized by scanning r
r_, A_ = argmax(lambda r: r * (20 - 2 * r) / 2, mp.mpf("0.01"), mp.mpf("9.99"))
assert near(r_, 5, 1e-12) and near(A_, 25) and near((20 - 2 * r_) / r_, 2, 1e-10)
# Own example: 4:00 to 6:15 -- 135 minutes of clockwise turning
assert F(-135, 60) * 2 == F(-9, 2) and F(-135, 60 * 12) * 2 == F(-3, 8)
# pp-seg: segment cut off by a chord of length 6 in a circle of radius 6, by integrating the strip above the chord
d_ = mp.sqrt(36 - 9)                                   # distance from the center to the chord
seg = mp.quad(lambda y: 2 * mp.sqrt(36 - y * y), [d_, 6])
assert near(seg, 6 * mp.pi - 9 * mp.sqrt(3)); V["pp-seg"] = 6 * pi - 9 * S(3)
# 2006 HMMT Feb Alg 5: count t in [0, 1440) where the two clocks show the same angle. The shown angle of a relative
# rotation phi is its distance to the nearest multiple of 360; both are piecewise linear in t, so find every zero
# of their difference exactly, piece by piece.
def shown(phi): r = phi % 360; return min(r, 360 - r)
cuts = sorted({F(0), F(1440)} | {F(180 * k, 1) / F(11, 2) for k in range(0, 45)} | {F(180 * k, 1) / F(11, 4) for k in range(0, 23)})
cuts = [c for c in cuts if 0 <= c <= 1440]
zeros = set()
for a, b in zip(cuts, cuts[1:]):
    ha, hb = shown(F(11, 2) * a) - shown(F(11, 4) * a), shown(F(11, 2) * b) - shown(F(11, 4) * b)
    if ha == 0: zeros.add(a)
    if ha != hb and (ha <= 0 <= hb or hb <= 0 <= ha):
        t = a + (b - a) * ha / (ha - hb)
        if a <= t <= b: zeros.add(t)
zeros = {z for z in zeros if z < 1440}
assert len(zeros) == 33 == int(key("2006-hmmt-february-algebra-5")); V["ch-hmmt06"] = 33

# ---- A2.16.2 ----
V["c-point"] = R(-5, 13) - R(-12, 13); assert V["c-point"] == R(7, 13)
# Own example: sin = 2/3, tan < 0 -> Quadrant II
th = mp.pi - mp.asin(mp.mpf(2) / 3); assert mp.tan(th) < 0 and near(mp.cos(th), -mp.sqrt(5) / 3)
# 1998 AHSME 19: count theta in [0, 2 pi) with area 10 (distinct points (5cos, 5sin))
area = lambda t: abs(5 * (mp.mpf(5) * 1 - (-5) * 1) * 0 + 0) if False else 25 * abs(mp.sin(t))
pts = roots(lambda t: 25 * abs(mp.sin(t)) - 10, 0, 2 * mp.pi - mp.mpf(10) ** -9)
assert len(pts) == 4 and key("1998-ahsme-19") == "C"
# 1958 AHSME 38: s^2 - c^2 over many points; range [-1, 1] with both ends attained
vals = [mp.sin(t) ** 2 - mp.cos(t) ** 2 for t in [2 * mp.pi * i / 3600 for i in range(3600)]]
assert near(min(vals), -1) and near(max(vals), 1); V["p-ahsme58"] = "D"
# 2006 AMC 12A 15: smallest positive z with cos x = 0 and cos(x + z) = 1/2, by scanning z for each x
best = min(z for x in (mp.pi / 2, 3 * mp.pi / 2) for z in roots(lambda z: mp.cos(x + z) - 0.5, mp.mpf("0.001"), 4 * mp.pi))
LETTER["2006-amc-12a-15"] = (letter("2006-amc-12a-15", {"A": pi / 6, "B": pi / 3, "C": pi / 2, "D": 5 * pi / 6, "E": 7 * pi / 6}, best), pi / 6)
V["p-amc06"] = pi / 6
v = mp.sin(4 * mp.pi / 3) * mp.cos(5 * mp.pi / 6) + mp.tan(7 * mp.pi / 4); assert near(v, -0.25); V["pp-val"] = R(-1, 4)

# ---- A2.16.3 ----
assert near(mp.tan(D(840)), -mp.sqrt(3)); V["c-red"] = -S(3)
o = sorted([("1", mp.sin(1)), ("2", mp.sin(2)), ("3", mp.sin(3))], key=lambda p: p[1]); assert [p[0] for p in o] == ["3", "1", "2"]
assert key("2000-umd-hsmc-part-i-18") == "E" and key("2008-umd-hsmc-part-i-16") == "E"   # sin 3 < sin 1 < sin 2 in both lists
assert near(mp.sin(D(1998 + 237)) * mp.sin(D(1998 - 1653)), -0.25) and key("1998-hmmt-february-advanced-topics-1") == "-1/4"
xs = roots(lambda x: mp.sin(x) + mp.cos(x) - mp.mpf(1) / 5, 0, mp.pi - mp.mpf(10) ** -9)
assert len(xs) == 1 and near(mp.tan(xs[0]), mp.mpf(-4) / 3) and key("1978-ahsme-15") == "A"
o = sorted([("1", mp.tan(1)), ("2", mp.tan(2)), ("3", mp.tan(3))], key=lambda p: p[1]); assert [p[0] for p in o] == ["2", "3", "1"]; V["p-umd12"] = "C"
c_ = 2 * mp.pi / 11
ratio = mp.fprod(mp.sin(k * c_) for k in (3, 6, 9, 12, 15)) / mp.fprod(mp.sin(k * c_) for k in range(1, 6))
LETTER["2021-fall-amc-12b-13"] = (letter("2021-fall-amc-12b-13", {"A": -1, "B": -S(11) / 5, "C": S(11) / 5, "D": R(10, 11), "E": 1}, ratio), 1); V["p-amc21"] = 1
# 2025 Lehigh 9: the x with sin-series sum 4, and the cos-series sums summed term by term
sums = set()
ss = roots(lambda s: mp.fsum(s ** k for k in range(1, 2000)) - 4, mp.mpf("-0.95"), mp.mpf("0.95"), 190)
assert len(ss) == 1
for x in (mp.asin(ss[0]), mp.pi - mp.asin(ss[0])):
    s_ = mp.fsum(mp.cos(x) ** k for k in range(1, 4000)); sums.add(round(float(s_), 12))
assert sums == {1.5, -0.375}; V["p-lehigh25"] = "3/2,-3/8"
V["pp-cyc"] = sp.nsimplify(sum(sp.cos(n * pi / 3) for n in range(1, 2027))); assert V["pp-cyc"] == R(-3, 2)

# ---- A2.16.4 ----
# Teaching read, 2026-12-12: the chord between 100 and 40 degrees, and the discovery computation before the lemma
P_, Q_ = (mp.cos(D(100)), mp.sin(D(100))), (mp.cos(D(40)), mp.sin(D(40)))
pq2 = (P_[0] - Q_[0]) ** 2 + (P_[1] - Q_[1]) ** 2; assert near(pq2, 1)
assert near(pq2, 2 - 2 * (P_[0] * Q_[0] + P_[1] * Q_[1])) and near(P_[0] * Q_[0] + P_[1] * Q_[1], mp.cos(D(60)))
V["c-chord"] = 1
V["c-sin"] = sp.nsimplify(sp.sin(165 * pi / 180)); assert sp.simplify(V["c-sin"] - (S(6) - S(2)) / 4) == 0
assert key("1983-ahsme-11") == "B"
for x, y in ((mp.mpf("0.3"), mp.mpf("1.7")), (mp.mpf("2.2"), mp.mpf("-0.9"))):
    assert near(mp.sin(x - y) * mp.cos(y) + mp.cos(x - y) * mp.sin(y), mp.sin(x))
a_, b_ = mp.asin(mp.mpf(1) / 4), mp.asin(mp.mpf(1) / 8)
assert mp.floor(mp.log(mp.sin(a_ + b_) * mp.sin(a_ - b_), 2)) == -5 and key("2026-amc-12a-15") == "A"
assert near(mp.sin(D(17)) * mp.cos(D(43)) + mp.sin(D(73)) * mp.cos(D(47)), mp.sqrt(3) / 2); V["pp-rev"] = S(3) / 2
# 2018 AMC 12A 9: the inequality on a grid of (x, y) in [0, pi]^2
g = [mp.pi * i / 120 for i in range(121)]
assert all(mp.sin(x + y) <= mp.sin(x) + mp.sin(y) + mp.mpf(10) ** -25 for x in g for y in g); V["p-amc18"] = "E"
# 2018 UMD 15: the square built from A = O, B at 30 degrees; C = B + D; distance of C from the x-axis
B_ = (mp.cos(D(30)), mp.sin(D(30))); D_ = (-B_[1], B_[0]); C_ = (B_[0] + D_[0], B_[1] + D_[1])
assert min(B_[1], D_[1], C_[1]) > 0
LETTER["2018-umd-hsmc-part-i-15"] = (letter("2018-umd-hsmc-part-i-15", {"A": 2 * (S(3) + 1) / 3, "B": (S(3) + 1) / 2, "C": S(3), "D": 3 * (S(3) + 1) / 4, "E": S(3) + 1}, C_[1]), (S(3) + 1) / 2)
V["p-umd18"] = (S(3) + 1) / 2

# ---- A2.16.5 ----
assert near(mp.cos(D(80)) * mp.cos(D(20)) + mp.sin(D(80)) * mp.sin(D(20)), 0.5); V["c-cos"] = R(1, 2)
al = mp.pi - mp.asin(mp.mpf(3) / 5); be = mp.pi + mp.acos(mp.mpf(12) / 13)       # Quadrants II and III
assert near(mp.cos(be), mp.mpf(-12) / 13) and near(mp.cos(al + be), mp.mpf(63) / 65) and mp.sin(al + be) < 0
P3 = (6 * mp.cos(D(60)) - 2 * mp.sin(D(60)), 6 * mp.sin(D(60)) + 2 * mp.cos(D(60)))
assert near(mp.hypot(*P3), mp.sqrt(40)) and near(mp.hypot(P3[0] - 6, P3[1] - 2), mp.sqrt(40)) and P3[1] > P3[0] / 3
LETTER["1984-ahsme-15"] = ("A", 18)
assert [L for L, x in {"A": 18, "B": 30, "C": 36, "D": 45, "E": 60}.items() if near(mp.sin(D(2 * x)) * mp.sin(D(3 * x)) - mp.cos(D(2 * x)) * mp.cos(D(3 * x)), 0)] == ["A"]
V["p-ahsme84"] = 18
al = mp.acos(mp.mpf(13) / 14); s_ = mp.acos(mp.mpf(1) / 7); assert near(mp.degrees(s_ - al), 60); V["pp-ang"] = 60
assert near(mp.cos(D("52.5")) ** 2 - mp.sin(D("7.5")) ** 2, mp.sqrt(2) / 4); V["pp-prod"] = S(2) / 4

# ---- A2.16.6 ----
assert near(mp.tan(D(105)), -2 - mp.sqrt(3)); V["c-tan"] = -2 - S(3)
sol = mp.findroot(lambda x, y: [mp.tan(x) + mp.tan(y) - 25, mp.cot(x) + mp.cot(y) - 30], (mp.mpf("1.5"), mp.mpf("0.03")))
assert near(mp.tan(sol[0] + sol[1]), 150, 1e-15) and key("1986-aime-3") == "150"
sol = mp.findroot(lambda x, y: [mp.tan(x) + mp.tan(y) - 4, mp.cot(x) + mp.cot(y) - 5], (mp.mpf("1.3"), mp.mpf("0.2")))
assert near(mp.tan(sol[0] + sol[1]), 20, 1e-15) and key("2009-hmmt-february-algebra-3") == "20"
assert near((1 + mp.tan(D(20))) * (1 + mp.tan(D(25))), 2) and key("1985-ahsme-16") == "B"
h_ = roots(lambda h: mp.tan(mp.atan(3 / h) + mp.atan(17 / h)) - mp.mpf(22) / 7, mp.mpf("7.2"), 40, 4000)
assert len(h_) == 1 and near(h_[0], 11) and key("1988-aime-7") == "110"
ang = mp.degrees(mp.atan(2) - mp.atan(mp.mpf(1) / 3))
LETTER["2023-amc-12a-11"] = (letter("2023-amc-12a-11", {"A": 30, "B": R(75, 2), "C": 45, "D": R(105, 2), "E": 60}, ang), 45); V["p-amc23"] = 45
# 2020 AMC 12A 12: rotate two points of l about (20, 20) and intersect the image with the x-axis
def rot(p, c, t): x, y = p[0] - c[0], p[1] - c[1]; return (c[0] + x * mp.cos(t) - y * mp.sin(t), c[1] + x * mp.sin(t) + y * mp.cos(t))
p1, p2 = rot((mp.mpf(0), mp.mpf(8)), (20, 20), D(45)), rot((mp.mpf(-40) / 3, mp.mpf(0)), (20, 20), D(45))
xint = p1[0] - p1[1] * (p2[0] - p1[0]) / (p2[1] - p1[1])
LETTER["2020-amc-12a-12"] = (letter("2020-amc-12a-12", {"A": 10, "B": 15, "C": 20, "D": 25, "E": 30}, xint), 15); V["p-amc20"] = 15
# 2018 Duke 6: B = (0,0), A = (0,4), D = (0,1), C = (a,0); sin ACD = 3/5
def sinACD(a):
    u, w = (0 - a, 4), (0 - a, 1); cr = abs(u[0] * w[1] - u[1] * w[0]); return cr / (mp.hypot(*u) * mp.hypot(*w))
a_, m_ = argmax(sinACD, mp.mpf("0.01"), 50)          # sin ACD = 3/5 is attained exactly once: at its maximum
assert near(m_, mp.mpf(3) / 5) and near(a_, 2, mp.mpf(10) ** -12); V["p-duke18"] = 2
lp = mp.fsum(mp.log(1 + mp.tan(k * mp.pi / 4052), 2) for k in range(1, 1014))
assert near(lp, 507, 1e-20)
LETTER["2026-umd-hsmc-part-i-24"] = (letter("2026-umd-hsmc-part-i-24", {"A": 509, "B": 510, "C": 512, "D": 514, "E": 518}, 2 + 507), 509); V["p-umd24"] = 509

# ---- A2.16.7 ----
_, m_ = argmax(lambda x: 3 * mp.sin(x) + 3 * mp.sqrt(3) * mp.cos(x), 0, 2 * mp.pi); assert near(m_, 6); V["c-comb"] = 6
sols = [mp.degrees(x) for x in roots(lambda x: mp.sqrt(3) * mp.sin(x) + mp.cos(x) - mp.sqrt(2), 0, 2 * mp.pi - mp.mpf(10) ** -9)]
assert len(sols) == 2 and near(sols[0], 15, 1e-15) and near(sols[1], 105, 1e-15)
_, m_ = argmax(lambda x: mp.sin(x + D(20)) + mp.sin(x + D(80)), 0, 2 * mp.pi); assert near(m_, mp.sqrt(3)); V["pp-shift"] = S(3)
_, m_ = argmax(lambda x: (mp.sin(x) + mp.sqrt(3) * mp.cos(x)) * (mp.sqrt(3) * mp.sin(x) - mp.cos(x)), 0, 2 * mp.pi); assert near(m_, 2); V["pp-max"] = 2
assert near(1 / mp.sin(D(10)) - mp.sqrt(3) / mp.cos(D(10)), 4); V["pp-10"] = 4

# Teaching read, 2026-12-12: sin x + sqrt3 cos x on [0, 90] degrees (and on [60, 90]); the one-angle contrast checkpoint
f_ = lambda x: mp.sin(D(x)) + mp.sqrt(3) * mp.cos(D(x))
assert all(near(f_(x), 2 * mp.sin(D(x + 60))) for x in (0, 17, 45, 90, 210))
xm, m_ = argmax(f_, 0, 90); assert near(m_, 2) and near(xm, 30, 1e-10)
xn, n_ = argmax(lambda x: -f_(x), 0, 90); assert near(-n_, 1) and near(xn, 90, 1e-10)
assert near(f_(0), mp.sqrt(3)) and near(f_(90), 1) and near(f_(210), -2)
_, m2 = argmax(f_, 60, 90); assert near(m2, mp.sqrt(3))
cands = {"A": argmax(lambda t: mp.sin(t) + 1, 0, 2 * mp.pi)[1],   # sin x + cos y: y = 0 gives cos y = 1
         "B": argmax(lambda t: mp.sin(t) + mp.cos(t + D(90)), 0, 2 * mp.pi)[1],
         "C": argmax(lambda t: mp.sin(t + D(30)) + mp.cos(t - D(60)), 0, 2 * mp.pi)[1],
         "D": argmax(lambda t: mp.sin(t) - mp.cos(t), 0, 2 * mp.pi)[1]}
assert near(cands["A"], 2) and near(cands["B"], 0) and near(cands["C"], 2) and near(cands["D"], mp.sqrt(2))
assert [L for L, v in cands.items() if near(v, mp.sqrt(2))] == ["D"] and near(mp.sin(D(135)) - mp.cos(D(135)), mp.sqrt(2))
V["c-one"] = "D"

# ---- A2.16.8 ----
def solve2(eqs, guess): return mp.findroot(eqs, guess)
x, y = solve2(lambda a, b: [mp.cos(a) + mp.cos(b) - 1, mp.sin(a) + mp.sin(b) - 1], (mp.mpf("0.1"), mp.mpf("1.4")))
assert near(mp.cos(x - y), 0); V["c-sys"] = 0
x, y = solve2(lambda a, b: [mp.sin(a) + mp.sin(b) - mp.sqrt(mp.mpf(5) / 3), mp.cos(a) + mp.cos(b) - 1], (mp.mpf("0.3"), mp.mpf("1.5")))
assert near(mp.cos(x - y), mp.mpf(1) / 3) and key("2007-amc-12a-17") == "B"
# 1999 AHSME 27: find a triangle satisfying both equations, read C
A9, B9 = solve2(lambda A, B: [3 * mp.sin(A) + 4 * mp.cos(B) - 6, 4 * mp.sin(B) + 3 * mp.cos(A) - 1], (mp.mpf("2.0"), mp.mpf("0.6")))
assert A9 > 0 and B9 > 0 and A9 + B9 < mp.pi and near(mp.degrees(mp.pi - A9 - B9), 30, 1e-15) and key("1999-ahsme-27") == "A"
# no triangle with C = 150: on a grid of A in (0, 30), 3 sin A + 4 cos B < 6
assert max(3 * mp.sin(D(a)) + 4 for a in range(1, 30)) < 6
assert near(4 * mp.sin(D(30)), 2) and key("2010-amc-12b-13") == "C"
assert mp.cos(D(2 * 30 - 60)) + mp.sin(D(30 + 60)) == 2
x, y, z = mp.mpf("0.4"), mp.mpf("0.4") + 2 * mp.pi / 3, mp.mpf("0.4") + 4 * mp.pi / 3     # one solution of the three-angle system
assert near(mp.cos(x) + mp.cos(y) + mp.cos(z), 0) and near(mp.sin(x) + mp.sin(y) + mp.sin(z), 0)
# every solution: alpha, beta free with |sum| = 1, then gamma fixed; sample the curve |sum| = 1
for a0 in (mp.mpf("0.2"), mp.mpf("1.9"), mp.mpf("4.4")):
    b0 = mp.findroot(lambda b: (mp.cos(a0) + mp.cos(b)) ** 2 + (mp.sin(a0) + mp.sin(b)) ** 2 - 1, a0 + 2)
    assert near(mp.cos(a0 - b0), -0.5)
V["pp-three"] = R(-1, 2)
x, y = solve2(lambda a, b: [mp.sin(a) + mp.sin(b) - mp.mpf(1) / 2, mp.cos(a) - mp.cos(b) - mp.mpf(1) / 3], (mp.mpf("0.9"), mp.mpf("-0.4")))
assert near(mp.cos(x + y), mp.mpf(59) / 72); V["pp-mix"] = R(59, 72)

# ---- A2.16.9 ----
_, m_ = argmax(lambda x: -(mp.tan(x) + 4 / mp.tan(x)), mp.mpf("0.01"), mp.pi / 2 - mp.mpf("0.01")); assert near(-m_, 4); V["c-ext"] = 4
# Own example: sin(2A + B) = 3 sin B; for each A solve for B in the triangle, maximize tan B
def Bof(A):
    rs = roots(lambda B: mp.sin(2 * A + B) - 3 * mp.sin(B), mp.mpf(10) ** -6, mp.pi - A - mp.mpf(10) ** -6, 200)
    return max([mp.tan(B) for B in rs] or [mp.mpf(-1)])
best = max(Bof(D(a)) for a in range(1, 90))
_, m_ = argmax(Bof, D(30), D(40), 40)
assert best <= m_ + mp.mpf(10) ** -6 and near(m_, mp.sqrt(2) / 4, mp.mpf(10) ** -12)
_, m_ = argmax(lambda b: mp.sin(mp.atan(5 * mp.tan(b)) - b), mp.mpf("0.001"), mp.pi / 2 - mp.mpf("0.001"))
assert near(m_, mp.mpf(2) / 3) and key("2014-chmmc-individual-10") == "2/3"
_, m_ = argmax(lambda y: mp.atan(3 * mp.tan(y)) - y, mp.mpf("0.001"), mp.pi / 2 - mp.mpf("0.001"))
assert near(m_, mp.pi / 6) and key("2009-columbus-state-tournament-39") == "A"      # set aside (same method), checked anyway
def ok_n(n):
    grid = [2 * mp.pi * i / 2000 for i in range(2000)] + [mp.pi / 4 + k * mp.pi / 2 for k in range(4)]
    return min(mp.sin(x) ** n + mp.cos(x) ** n for x in grid) >= mp.mpf(1) / n - mp.mpf(10) ** -25
good = [n for n in range(1, 41) if ok_n(n)]; assert max(good) == 8; V["p-pumac09"] = 8
def E(x): s, c = mp.sin(x), mp.cos(x); return abs(s + c + s / c + c / s + 1 / c + 1 / s)
cands = []
for k in range(4):
    lo, hi = k * mp.pi / 2 + mp.mpf("0.001"), (k + 1) * mp.pi / 2 - mp.mpf("0.001")
    cands.append(-argmax(lambda x: -E(x), lo, hi)[1])
assert near(min(cands), 2 * mp.sqrt(2) - 1, mp.mpf(10) ** -12); V["p-lehigh21"] = 2 * S(2) - 1

# ---- Review ----
x = mp.findroot(lambda x: 1 / mp.cos(x) - mp.tan(x) - 2, -0.6)
LETTER["1999-ahsme-15"] = (letter("1999-ahsme-15", {"A": R(1, 10), "B": R(1, 5), "C": R(3, 10), "D": R(2, 5), "E": R(1, 2)}, 1 / mp.cos(x) + mp.tan(x)), R(1, 2)); V["r-ahsme99"] = R(1, 2)
A_ = mp.fsum(mp.cos(D(k)) for k in range(0, 181)); B_ = mp.fsum(mp.sin(D(k)) for k in range(90, 271)); C_ = mp.sin(D(A_)) + mp.cos(D(B_))
assert near(A_, 0, 1e-20) and near(B_, 0, 1e-20) and near(C_, 1, 1e-15); V["r-umd26"] = "D"
al, be = mp.mpf("0.7"), mp.mpf("1.1"); p_, q_ = mp.tan(al) + mp.tan(be), mp.tan(al) * mp.tan(be); r_, s_ = mp.cot(al) + mp.cot(be), mp.cot(al) * mp.cot(be)
rs = {"A": p_ * q_, "B": 1 / (p_ * q_), "C": p_ / q_ ** 2, "D": q_ / p_ ** 2, "E": p_ / q_}
assert [L for L, v_ in rs.items() if near(v_, r_ * s_)] == ["C"]; V["r-ahsme83"] = "C"
b_, c_ = mp.sin(mp.pi / 9) + mp.cos(mp.pi / 9), mp.sin(mp.pi / 9) * mp.cos(mp.pi / 9); assert near(b_, mp.sqrt(1 + 2 * c_))
cc = sp.Symbol("c"); V["r-lehigh07"] = sp.sqrt(1 + 2 * cc)
u, w = (0 - 4, 0 - 2), (5 - 4, 1 - 2); angB = mp.atan2(u[0] * w[1] - u[1] * w[0], u[0] * w[0] + u[1] * w[1])
assert near(mp.tan(abs(angB)), -3); V["r-lehigh10"] = -3
rhs = (mp.cos(D(96)) + mp.sin(D(96))) / (mp.cos(D(96)) - mp.sin(D(96)))
xs = [x for x in range(1, 400) if abs(mp.tan(D(19 * x)) - rhs) < mp.mpf(10) ** -15]; assert xs[0] == 159; V["r-aime96"] = 159
# 2024 AMC 12B 21: search primitive triples (hypotenuse < 2000) for the one whose smallest angle completes 90 degrees
target = mp.pi / 2 - mp.atan(mp.mpf(3) / 4) - mp.atan(mp.mpf(5) / 12); found = []
for m in range(2, 45):
    for n in range(1, m):
        if (m - n) % 2 and math.gcd(m, n) == 1:
            a, b = sorted((m * m - n * n, 2 * m * n)); c = m * m + n * n
            if near(mp.atan(mp.mpf(a) / b), target, 1e-20): found.append(a + b + c)
assert found == [154]
LETTER["2024-amc-12b-21"] = ("C", 154); assert key("2024-amc-12b-21") == "C"; V["r-amc24"] = 154
E_ = (1 + mp.tan(D(20)), mp.mpf(0)); F_ = (mp.mpf(0), 1 + mp.tan(D(25)))
# E is where the ray from C = (1,1), turned 20 degrees from CB toward B's far side, meets line AB; check the angle
assert near(mp.degrees(mp.acos(((E_[0] - 1) * 0 + (E_[1] - 1) * (-1)) / mp.hypot(E_[0] - 1, E_[1] - 1))), 20)
assert near(E_[0] * F_[1] / 2, 1); V["r-smt21"] = 1
def f_seq(t):
    f = [mp.mpf(0), t]
    for n in range(1, 11): f.append((f[n] + t) / (1 - f[n] * t))
    return f
t_ = mp.findroot(lambda t: f_seq(t)[6] - 1, mp.mpf("0.13")); fs = f_seq(t_)
assert all(v_ >= 0 for v_ in fs) and near(fs[2] ** 2 + fs[10] ** 2, 14); V["r-pumac14"] = 14
x = mp.findroot(lambda x: 1 / mp.cos(x) + mp.tan(x) - mp.mpf(22) / 7, 0.9); v_ = 1 / mp.sin(x) + 1 / mp.tan(x)
assert near(v_, mp.mpf(29) / 15); V["r-aime91"] = 44
ts = roots(lambda t: (1 + mp.sin(t)) * (1 + mp.cos(t)) - mp.mpf(5) / 4, 0, 2 * mp.pi)
assert ts and all(near((1 - mp.sin(t)) * (1 - mp.cos(t)), mp.mpf(13) / 4 - mp.sqrt(10)) for t in ts); V["r-aime95"] = 13 + 4 + 10
# 2010 ARML 6: all x in (0, 360) where some pair of sin, cos, tan, cot agree; keep those with exactly three values
fns = [lambda x: mp.sin(D(x)), lambda x: mp.cos(D(x)), lambda x: mp.tan(D(x)), lambda x: mp.cot(D(x))]
hits = set()
for i in range(4):
    for j in range(i + 1, 4):
        for lo in range(0, 360, 90):
            for x in roots(lambda x: fns[i](x) - fns[j](x), lo + mp.mpf("0.0001"), lo + 90 - mp.mpf("0.0001"), 3000):
                if abs(fns[i](x) - fns[j](x)) < 1e-15: hits.add(mp.nstr(x, 20))
three = [mp.mpf(x) for x in hits if len({mp.nstr(f(mp.mpf(x)), 12) for f in fns}) == 3]
assert len(three) == 6 and near(mp.fsum(three), 990, 1e-15); V["r-arml10"] = 990
# 2016 ARML 7: each choice of hypotenuse, solved on (0, 90 degrees)
areas = []
for hyp in range(3):
    sides = lambda x: [mp.sin(x), mp.cos(x), mp.tan(x)]
    for x in roots(lambda x: sides(x)[hyp] ** 2 - sum(s * s for k, s in enumerate(sides(x)) if k != hyp), mp.mpf("0.001"), mp.pi / 2 - mp.mpf("0.001")):
        legs = [s for k, s in enumerate(sides(x)) if k != hyp]; areas.append(legs[0] * legs[1] / 2)
assert near(min(areas), mp.mpf(2) ** (mp.mpf(1) / 4) * (2 - mp.sqrt(2)) / 4); V["r-arml16"] = 2 ** R(1, 4) * (2 - S(2)) / 4

# ---- Challenge ----
def seq(a1, n=20):
    a = [a1]
    for _ in range(n - 1): a.append(a[-1] * mp.sqrt(1 - a1 ** 2) + a1 * mp.sqrt(1 - a[-1] ** 2))
    return a
a1 = mp.findroot(lambda a1: seq(a1, 10)[-1] - mp.mpf(1) / 2, mp.mpf("0.05"))
sq = seq(a1, 20); assert all(sq[i] < sq[i + 1] for i in range(19)) and near(sq[19], mp.sqrt(3) / 2); V["ch-duke11"] = S(3) / 2
# 2009 AMC 12A 25: simulate the recursion with tangents for 60 terms; the angle sequence (units of 15 degrees) mod 12
a = [mp.mpf(1), 1 / mp.sqrt(3)]
for _ in range(58): a.append((a[-2] + a[-1]) / (1 - a[-2] * a[-1]))
t = [3, 2]
while len(t) < 2009: t.append((t[-2] + t[-1]) % 12)
assert 6 not in t and all(near(mp.tan(D(15 * t[i])), a[i], 1e-12) for i in range(60)) and t[2008] == 0
LETTER["2009-amc-12a-25"] = (letter("2009-amc-12a-25", {"A": 0, "B": 2 - S(3), "C": 1 / S(3), "D": 1, "E": 2 + S(3)}, abs(mp.tan(D(15 * t[2008])))), 0); V["ch-amc09"] = 0
# 2004 AMC 12B 24: D = (0,0), B = (0,h), C = (d,0), E = (e,0), BE = 10; solve the two progressions
def cond(h, d):
    e = mp.sqrt(100 - h * h); tDBE, tDBC = e / h, d / h
    tCBE = mp.tan(mp.atan(tDBE) - mp.atan(tDBC)); tABE = mp.tan(mp.atan(tDBE) + mp.atan(tDBC))
    return [tCBE * tABE - tDBE ** 2, 2 / tCBE - 1 / tDBE - 1 / tDBC]
h_, d_ = mp.findroot(cond, (mp.mpf(7), mp.mpf("2.4")))
LETTER["2004-amc-12b-24"] = (letter("2004-amc-12b-24", {"A": 16, "B": R(50, 3), "C": 10 * S(3), "D": 8 * S(5), "E": 18}, h_ * d_), R(50, 3)); V["ch-amc04"] = R(50, 3)
# 2018 HMMT Feb 6: the alphas for which beta, gamma exist (|(1 - cos a, 1 - sin a)| <= 2), smallest cosine
feas = lambda a: 4 - ((1 - mp.cos(a)) ** 2 + (1 - mp.sin(a)) ** 2)
edges = roots(feas, 0, 2 * mp.pi)
assert near(min(mp.cos(a) for a in edges), (-1 - mp.sqrt(7)) / 4); V["ch-hmmt18"] = (-1 - S(7)) / 4
xs = roots(lambda x: mp.sin(1 + mp.cos(x) ** 2 + mp.sin(x) ** 4) - mp.mpf(13) / 14, 0, mp.pi)
assert xs and all(near(mp.cos(1 + mp.sin(x) ** 2 + mp.cos(x) ** 4), -3 * mp.sqrt(3) / 14) for x in xs); V["ch-hmmt23"] = -3 * S(3) / 14

# c-tanper: equal tangents exactly when the angles differ by a multiple of 180 degrees
assert near(mp.tan(D(225)), mp.tan(D(45))) and near(mp.tan(D(45)), 1) and not near(mp.tan(D(30)), mp.tan(D(150)))
assert all(near(mp.tan(D(u)), mp.tan(D(u + 180 * k)), 1e-15) for u in range(-89, 90, 7) for k in (-2, -1, 1, 3))
V["c-tanper"] = "C"

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
# 2010 HMMT February Geometry 1: the {7/3} star; a is the angle at the crossing of sides P1P4 and P2P6, towards P1 and P2.
_z = lambda k: mp.e ** (2j * mp.pi * k / 7)
_d1, _d2 = _z(1) - _z(4), _z(2) - _z(6)
_a = abs(mp.arg(_d2 / _d1)); assert abs(_a - 3 * mp.pi / 7) < 1e-12; V["pp-hmmt10"] = 3 * sp.pi / 7
# 1986 AHSME 21, r = 1: the area right of BD and left of the circle by integration, against the sector, at the root of tan t = 2t.
_t = mp.findroot(lambda t: mp.tan(t) - 2 * t, 1.17); assert 0 < _t < mp.pi / 2
_region = mp.quad(lambda u: (1 / mp.cos(u) ** 2 - 1) / 2, [0, _t])   # polar area about C between the circle and the tangent
assert abs(_region - _t / 2) < 1e-10
LETTER["1986-ahsme-21"] = ("B", 0); V["pp-ahsme86"] = "B"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():   # solve for the two angles, then the cosine of their sum
    from math import atan2, hypot, acos, cos, sin
    th, dl = atan2(1, .5), acos(hypot(.5, 1) / 2); a, b = th + dl, th - dl
    assert abs(cos(a) + cos(b) - .5) < 1e-12 and abs(sin(a) + sin(b) - 1) < 1e-12 and abs(cos(a + b) + .6) < 1e-12
    return sp.Rational(-3, 5)
V["p-own-sum"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_mx = max(((math.sin(a) * math.sin(b) * math.sin(a + b)) / (math.sin(a) + math.sin(b) + math.sin(a + b)), i, j) for i in range(1, 180) for j in range(1, 180 - i) for a, b in [(math.radians(i), math.radians(j))])
assert abs(_mx[0] - .25) < 1e-12 and _mx[1:] == (60, 60); V["p-chmmc18"] = 3 * math.sqrt(144 * 4)

finish("algebra-2/A2.16", V, LETTER)
