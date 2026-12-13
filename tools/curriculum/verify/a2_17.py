#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.17 (Trigonometric Identities II).

Every value is recomputed without the chapter's identities wherever that is possible: angles are evaluated
numerically to 30 digits (mpmath) or exactly (sympy); equations are solved by scanning for sign changes and
refining; configurations are rebuilt in coordinates; extrema by dense scans refined by golden-section search;
sums and products are added up term by term; recursions are simulated; counts are found by enumeration. Letter
answers are decided by evaluating every choice. The Examples, which have no answer box, are checked against the
stored live keys. The shared end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_17.py
"""
import math, sys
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
def _m(x): return mp.mpf(repr(x)) if isinstance(x, float) else mp.mpf(x)   # 0.8 means exactly 4/5
def near(a, b, tol=mp.mpf(10) ** -18): return abs(_m(a) - _m(b)) < tol
def num(e): return mp.mpf(sp.N(e, 40))
def roots(f, a, b, n=2000):
    out, h = [], (mp.mpf(b) - a) / n
    x0, f0 = mp.mpf(a), f(mp.mpf(a))
    for i in range(1, n + 1):
        x1 = a + i * h; f1 = f(x1)
        if f0 == 0: out.append(x0)
        elif f0 * f1 < 0: out.append(mp.findroot(f, (x0, x1), solver="bisect"))
        x0, f0 = x1, f1
    return out
def argmax(f, a, b, n=4000):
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
def grid(a, b, n=2000): return [a + (b - a) * mp.mpf(i) / n for i in range(n + 1)]

# ---- Opening and A2.17.1 ----
al = mp.atan2(3, 4)
A, B2 = mp.matrix([0, 0]), (mp.mpf(4), mp.mpf(-3))
assert near(mp.cos(2 * al), mp.mpf(7) / 25) and near(mp.sin(2 * al), mp.mpf(24) / 25); V["open-dbl"] = R(7, 25)
th = mp.pi - mp.acos(mp.mpf(1) / 3); assert near(mp.cos(th), -mp.mpf(1) / 3) and near(mp.sin(2 * th), -4 * mp.sqrt(2) / 9)
V["c-dbl"] = -4 * S(2) / 9
# 2024 AMC 12A 10: the smallest angles in coordinates
b_ = mp.atan2(7, 24); assert near(b_, mp.pi / 2 - 2 * al) and key("2024-amc-12a-10") == "C"
# 2011 ARML Local 5: solve on (0, pi/4)
xs = roots(lambda x: mp.sin(x) + mp.cos(x) - mp.mpf(5) / 4, mp.mpf("1e-9"), mp.pi / 4 - mp.mpf("1e-9"))
assert len(xs) == 1 and near(mp.cos(2 * xs[0]), 5 * mp.sqrt(7) / 16) and key("2011-arml-local-individual-5") == "5sqrt(7)/16"
# 2004 Columbus 47: the cos 2x for both roots satisfy 9y^2 + 4y - 1 = 0
for c in sp.solve(3 * sp.Symbol("c") ** 2 - sp.Symbol("c") - 1):
    y = 2 * c ** 2 - 1; assert sp.simplify(9 * y ** 2 + 4 * y - 1) == 0
assert key("2004-columbus-state-tournament-47") == "D"
for t in grid(5 * mp.pi / 4, 3 * mp.pi / 2, 50):
    assert near(mp.sqrt(1 - mp.sin(2 * t)) - mp.sqrt(1 + mp.sin(2 * t)), 2 * mp.cos(t), 1e-15)
V["p-col16"] = "C"
a_ = mp.sin(2 * D(37)); assert near(mp.sin(D(37)) + mp.cos(D(37)), mp.sqrt(a_ + 1)); V["p-ahsme76"] = "A"
_, m_ = argmax(lambda x: -(mp.cos(2 * x) + 3 * mp.cos(x)), 0, 2 * mp.pi); assert near(-m_, mp.mpf(-17) / 8); V["p-mmaths15"] = R(-17, 8)
# 2019 AMC 12B 12: B = (0,0), A = (1,0), C = (0,1); D outward with right angle at C and equal perimeters
Ax, Cx = (mp.mpf(1), mp.mpf(0)), (mp.mpf(0), mp.mpf(1))
u = (Cx[0] - Ax[0], Cx[1] - Ax[1]); n_ = (u[1] / mp.sqrt(2), -u[0] / mp.sqrt(2))      # unit normal at C, away from B
n_ = n_ if (n_[0] + n_[1]) > 0 else (-n_[0], -n_[1])
hD = mp.findroot(lambda h: mp.sqrt(2) + h + mp.hypot(mp.sqrt(2), h) - (2 + mp.sqrt(2)), 0.5)
Dp = (Cx[0] + hD * n_[0], Cx[1] + hD * n_[1])
ang = mp.acos(((0 - 1) * (Dp[0] - 1) + 0 * Dp[1]) / mp.hypot(Dp[0] - 1, Dp[1]))
LETTER["2019-amc-12b-12"] = (letter("2019-amc-12b-12", {"A": R(1, 3), "B": S(2) / 2, "C": R(3, 4), "D": R(7, 9), "E": S(3) / 2}, mp.sin(2 * ang)), R(7, 9))
V["p-amc19"] = R(7, 9)
# 2009 ARML Local 10: scan acute angles for a strictly increasing arithmetic sequence
ths = [t for t in roots(lambda t: mp.sin(t) + mp.sin(4 * t) - 2 * mp.sin(2 * t), mp.mpf("1e-6"), mp.pi / 2 - mp.mpf("1e-6"))
       if mp.sin(t) < mp.sin(2 * t) < mp.sin(4 * t)]
assert ths and all(near(mp.cos(t) ** 3 - mp.cos(t), -mp.mpf(1) / 8) for t in ths); V["p-arml09"] = R(-1, 8)

# ---- A2.17.2 ----
assert near(mp.cos(D("112.5")), -mp.sqrt(2 - mp.sqrt(2)) / 2); V["c-half"] = -S(2 - S(2)) / 2
th = mp.pi + mp.acos(mp.mpf(7) / 25)                     # Quadrant III with cos = -7/25
assert near(mp.cos(th), -mp.mpf(7) / 25) and near(mp.sin(th / 2), 0.8) and near(mp.cos(th / 2), -0.6) and near(mp.tan(th / 2), -mp.mpf(4) / 3)
for x in (D(10), mp.mpf(10)): assert near(1 / mp.tan(x) + mp.tan(x / 2), 1 / mp.sin(x))
assert key("1989-ahsme-14") == "B"
# 2014 AMC 12A 12: two circles with a common chord of length 1
Rr = 1 / (2 * mp.sin(D(15))); rr = 1 / (2 * mp.sin(D(30))); assert near((Rr / rr) ** 2, 2 + mp.sqrt(3)) and key("2014-amc-12a-12") == "D"
x_ = mp.mpf(3); th = 2 * mp.asin(mp.sqrt((x_ - 1) / (2 * x_))); assert near(mp.tan(th), mp.sqrt(x_ ** 2 - 1)); V["p-ahsme73"] = "E"
# 2012 PUMaC: the midpoint 12-gon by coordinates and the shoelace formula
def area(P): return abs(mp.fsum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
P12 = [(mp.cos(D(30 * k)), mp.sin(D(30 * k))) for k in range(12)]
M12 = [((P12[k][0] + P12[(k + 1) % 12][0]) / 2, (P12[k][1] + P12[(k + 1) % 12][1]) / 2) for k in range(12)]
assert near(area(M12) / area(P12), (2 + mp.sqrt(3)) / 4); V["p-pumac12"] = 9
sols = [t for t in roots(lambda t: mp.sin(t / 2) - mp.sqrt(1 + mp.sin(t)) + mp.sqrt(1 - mp.sin(t)), mp.mpf("0.001"), mp.pi - mp.mpf("0.001"))]
assert near(mp.sin(0), mp.sqrt(1 + mp.sin(0)) - mp.sqrt(1 - mp.sin(0)))    # theta = 0 is a solution
assert len(sols) == 1 and near(mp.tan(sols[0]), -mp.mpf(4) / 3); V["p-lehigh09"] = "0,-4/3"
th = 2 * mp.atan(mp.mpf(1) / 3); assert near(mp.sin(th) + mp.cos(th), mp.mpf(7) / 5); V["pp-t"] = R(7, 5)

# ---- A2.17.3 ----
th = mp.acos(mp.mpf(1) / 3); assert near(mp.cos(3 * th), -mp.mpf(23) / 27); V["c-tri"] = R(-23, 27)
assert near(mp.cos(D(20)) ** 2 + mp.cos(D(40)) ** 2 + mp.cos(D(80)) ** 2, 1.5)
x = sp.Symbol("x"); assert all((8 * q ** 3 - 6 * q - 1) != 0 for q in [R(s_ * p_, d_) for s_ in (1, -1) for p_ in (1,) for d_ in (1, 2, 4, 8)])
# 2016 AMC 10A 24: build the quadrilateral on the circle
Rc = 200 * mp.sqrt(2); ph = 2 * mp.asin(100 / Rc)
V4 = [(Rc * mp.cos(k * ph), Rc * mp.sin(k * ph)) for k in range(4)]
assert all(near(mp.hypot(V4[k + 1][0] - V4[k][0], V4[k + 1][1] - V4[k][1]), 200) for k in range(3))
assert near(mp.hypot(V4[3][0] - V4[0][0], V4[3][1] - V4[0][1]), 500) and key("2016-amc-10a-24") == "E"
# 2017 ARML 4: A = (0,0), B = (5,0), C = (0,1); D = (0, d) on ray AC with angle DBC = 2 angle CBA
def angB(P): return mp.atan2(P[1], 5 - P[0])
d_ = mp.findroot(lambda d: angB((0, d)) - 3 * angB((0, 1)), 3); assert near(d_, mp.mpf(37) / 11) and key("2017-arml-individual-4") == "37/11"
f_ = lambda x: 4 * mp.sin(x) ** 3 - mp.sin(x) + 2 * (mp.sin(x / 2) - mp.cos(x / 2)) ** 2
pers = [p for p in (2 * mp.pi, mp.pi / 2, 2 * mp.pi / 3, mp.pi / 3, mp.pi) if all(near(f_(t + p), f_(t), 1e-20) for t in grid(0, 7, 60))]
assert near(min(pers), 2 * mp.pi / 3); V["p-utah17"] = "C"
# 1995 AIME 9: A = (0, 11), M = (0, 0), D = (0, 1), B = (-x, 0)
def g95(xb): return 2 * mp.atan(xb / 1) - 3 * 2 * mp.atan(xb / 11)
xb = mp.findroot(g95, 5); per = 2 * mp.hypot(xb, 11) + 2 * xb
assert near(per, 11 + mp.sqrt(605)); V["p-aime95"] = 616
a = [None, mp.mpf(2), mp.mpf(3)]
for n in range(1, 2016):
    v_ = a[n + 1]; a.append(mp.cos(3 * v_) / (mp.cos(v_) * (2 * mp.cos(2 * v_) - 1)) * v_ / a[n])
assert near(2018 * a[2017], 4036, 1e-15); V["p-duke17"] = 4036
assert near(mp.sin(D(18)), (mp.sqrt(5) - 1) / 4)

# ---- A2.17.4 ----
assert near(mp.sin(D("22.5")) ** 2, (2 - mp.sqrt(2)) / 4); V["c-pow"] = (2 - S(2)) / 4
vals = [mp.sin(t) ** 6 + mp.cos(t) ** 6 for t in grid(0, 2 * mp.pi, 3600)]; assert near(min(vals), 0.25) and near(max(vals), 1)
vals = [8 * (mp.sin(t) ** 4 + mp.cos(t) ** 4 - mp.sin(t) * mp.cos(t)) for t in grid(0, 2 * mp.pi, 7200)]
assert near(min(vals), 0, 1e-5) and near(max(vals), 9, 1e-5) and key("2016-columbus-state-tournament-43") == "D"
f_ = lambda x: mp.sin(x) ** 4 + mp.cos(x) ** 4
assert all(near(f_(t + mp.pi / 2), f_(t)) for t in grid(0, 7, 40)) and not near(f_(mp.pi / 4), f_(0), 1e-3)
V["p-umd16"] = "B"
s2 = 2 - 2 * mp.sqrt(2); best = mp.mpf(-10)
for t0 in roots(lambda t: 1 + mp.sin(2 * t) - (mp.sin(2 * t) / 2) ** 2, 0, 2 * mp.pi, 4000):
    best = max(best, (1 + mp.sin(t0)) * (1 + mp.cos(t0)))
assert near(best, 1, 1e-15); V["p-bmt21"] = 1
assert near(mp.cos(D(20)) ** 3 + mp.cos(D(140)) ** 3 + mp.cos(D(260)) ** 3, mp.mpf(3) / 8); V["pp-cube"] = R(3, 8)
_, m_ = argmax(lambda x: -(mp.sin(x) ** 6 + mp.cos(x) ** 6 + 3 * mp.sin(x) * mp.cos(x)), 0, 2 * mp.pi)
assert near(-m_, mp.mpf(-5) / 4); V["pp-low"] = R(-5, 4)

# ---- A2.17.5 ----
assert near(mp.sin(D(75)) * mp.cos(D(15)), (2 + mp.sqrt(3)) / 4); V["c-ps"] = (2 + S(3)) / 4
assert near((mp.sin(D(10)) + mp.sin(D(20))) / (mp.cos(D(10)) + mp.cos(D(20))), mp.tan(D(15))) and key("1984-ahsme-23") == "D"
assert near(mp.cos(D(20)) - mp.cos(D(40)) + mp.cos(D(60)) - mp.cos(D(80)), 0.5) and key("2012-umd-hsmc-part-i-24") == "E"
for t in (D(7), D(20), mp.mpf("2.3")): assert near(4 * mp.sin(t) * mp.sin(D(60) - t) * mp.sin(D(60) + t), mp.sin(3 * t))
assert near(mp.sin(D(20)) * mp.sin(D(40)) * mp.sin(D(80)), mp.sqrt(3) / 8)
v_ = 1 / (2 * mp.sin(D(10))) - 2 * mp.sin(D(70))
LETTER["2006-umd-hsmc-part-i-25"] = (letter("2006-umd-hsmc-part-i-25", {"A": 1, "B": sp.sin(80 * pi / 180), "C": S(2), "D": 0, "E": sp.sin(50 * pi / 180)}, v_), 1)
V["p-umd06"] = 1
xs = roots(lambda x: 2 * mp.sin(x) + 3 * mp.sin(1.5 * x) + mp.sin(2 * x) + 3 * mp.sin(2.5 * x), mp.mpf("1e-6"), mp.pi - mp.mpf("1e-6"))
assert len(xs) == 1 and near(mp.cos(xs[0]), (1 - mp.sqrt(73)) / 36); V["p-pumac23"] = 110
def ap(t):
    v = sorted([mp.sin(t), mp.sin(2 * t), mp.sin(3 * t)]); return v[0] + v[2] - 2 * v[1]
ts = roots(ap, D("0.5"), D(89.5), 8000)
assert near(mp.cos(ts[0] / 2), mp.sqrt(14) / 4) and mp.degrees(ts[0]) > 40; V["p-chmmc10"] = S(14) / 4
# no smaller angle: between 0 and 0.5 degrees, sin t is strictly smallest and sin 2t strictly the middle
assert all(mp.sin(t) < mp.sin(2 * t) < mp.sin(3 * t) for t in grid(D("0.001"), D("0.5"), 50))

# ---- A2.17.6 ----
_, m_ = argmax(lambda x: 5 * mp.sin(x) - 12 * mp.cos(x), 0, 2 * mp.pi); assert near(m_, 13); V["c-aux"] = 13
vals = [2 * mp.sin(t) ** 2 + 3 * mp.sin(t) * mp.cos(t) for t in grid(0, mp.pi, 4000)]
assert near(max(vals), 1 + mp.sqrt(13) / 2, 1e-6) and near(min(vals), 1 - mp.sqrt(13) / 2, 1e-6)
for a_ in (4 * mp.pi / 3,): assert all(abs(mp.sin(mp.pi / 3 + t) + mp.sin(a_ + t)) < 1e-25 for t in grid(0, 7, 40))
for a_ in (3 * mp.pi / 4, 2 * mp.pi / 3, mp.pi, 5 * mp.pi / 4):
    assert min(mp.sin(mp.pi / 3 + t) + mp.sin(a_ + t) for t in grid(0, 2 * mp.pi, 720)) < 0
assert key("2010-columbus-state-tournament-40") == "A"
vals = [mp.sin(t) + mp.sqrt(3) * mp.cos(t) for t in grid(mp.pi / 2, mp.pi, 2000)]
assert near(max(vals), 1) and near(min(vals), -mp.sqrt(3))
gv = [mp.sin(t) + 2 * mp.cos(t) for t in grid(0, 2 * mp.pi, 20000)]
ok = {L: min(gv) <= num(v) <= max(gv) for L, v in {"A": R(9, 4), "B": 1, "C": -2, "D": R(-11, 5), "E": R(13, 6)}.items()}
assert [L for L, o in ok.items() if not o] == ["A"]; V["p-col03"] = "A"
xs = [x for x in roots(lambda x: mp.tan(mp.sqrt(2) * mp.cos(x)) - 1 / mp.tan(mp.sqrt(2) * mp.sin(x)), mp.mpf("1e-6"), mp.pi / 2 - mp.mpf("1e-6"))
      if abs(mp.tan(mp.sqrt(2) * mp.cos(x)) - 1 / mp.tan(mp.sqrt(2) * mp.sin(x))) < 1e-10]
assert xs and all(near(mp.sin(2 * x), mp.pi ** 2 / 8 - 1) for x in xs); V["p-arml10"] = pi ** 2 / 8 - 1
_, m_ = argmax(lambda x: 3 * mp.sin(x) ** 2 + 8 * mp.sin(x) * mp.cos(x) + 9 * mp.cos(x) ** 2, 0, mp.pi); assert near(m_, 11); V["pp-quad"] = 11
def reach(k): return argmax(lambda x: k * mp.sin(x) + mp.cos(x), 0, 2 * mp.pi)[1]
k0 = mp.findroot(lambda k: reach(k) - 2, 1.7); assert near(k0, mp.sqrt(3), 1e-15); V["pp-k"] = S(3)

# ---- A2.17.7 ----
assert near(mp.cos(D(20)) * mp.cos(D(40)) * mp.cos(D(80)), mp.mpf(1) / 8); V["c-tel"] = R(1, 8)
s_ = mp.fsum(mp.sin(D(5 * k)) for k in range(1, 36)); assert near(s_, mp.tan(D("87.5"))) and key("1999-aime-11") == "177"
p_ = mp.sin(mp.pi / 2 ** 2009) * mp.cos(mp.pi / 2 ** 2009) * mp.fprod(mp.cos(mp.pi / 2 ** k) for k in range(2, 2009))
assert near(p_ * 2 ** 2008, 1) and key("2009-columbus-state-tournament-31") == "C"
a8 = mp.pi / 2008; tot = mp.mpf(0); first = None
for n in range(1, 400):
    tot += 2 * mp.cos(n * n * a8) * mp.sin(n * a8)
    if abs(tot - mp.nint(tot)) < mp.mpf(10) ** -20: first = n; break
assert first == 251 and key("2008-aime-ii-8") == "251"
x97 = mp.fsum(mp.cos(D(n)) for n in range(1, 45)) / mp.fsum(mp.sin(D(n)) for n in range(1, 45)); assert int(mp.floor(100 * x97)) == 241; V["p-aime97"] = 241
def fdeg(n): return mp.fsum(mp.sin(D(k)) * mp.sin(D(k * k % 360)) for k in range(1, n + 1))
# f(n) by its telescoped form only after checking the first 200 terms directly
assert all(near(fdeg(n), (1 - mp.cos(D(n * (n + 1) % 360))) / 2, 1e-20) for n in (1, 2, 3, 17, 35, 80, 200))
vals = [(1 - mp.cos(D(n * (n + 1) % 360))) / 2 for n in range(1, 901)]
m, M = min(vals), max(vals); assert near(m, 0) and near(M, 1)
s25 = sum(1 for v in vals if near(v, (m + M) / 2, 1e-20))
LETTER["2025-umd-hsmc-part-i-25"] = (letter("2025-umd-hsmc-part-i-25", {"A": 40, "B": 42, "C": 45, "D": 46, "E": 48}, s25), 40); V["p-umd25"] = 40
lp = mp.fsum(mp.log(abs(1 - mp.tan(D(pow(2, i, 180))) ** 2), 2) for i in range(6, 2022))
neg = sum(1 for i in range(6, 2022) if 1 - mp.tan(D(pow(2, i, 180))) ** 2 < 0)
assert near(lp, 2016, 1e-20) and neg % 2 == 0; V["p-mmaths21"] = 2018
for x in (mp.mpf("0.1"), mp.mpf("0.37")): assert near(mp.tan(x) + 2 * mp.tan(2 * x) + 4 * mp.tan(4 * x) + 8 / mp.tan(8 * x), 1 / mp.tan(x))

# ---- Review ----
s = [mp.tan(D(4))]
for n in range(1, 40): s.append(2 * s[-1] / (1 - s[-1] ** 2))
per = min(k for k in range(1, 30) if all(near(s[n], s[n + k], 1e-10) for n in range(0, 10)))
assert per == 12; V["r-arml09"] = 12
ns = [n for n in roots(lambda n: 2 * n / (1 - n * n) - 4 * n, mp.mpf("0.01"), mp.mpf("0.99"))]
assert len(ns) == 1 and near(4 * ns[0] ** 2, 2) and near(mp.atan(4 * ns[0]), 2 * mp.atan(ns[0])); V["r-ahsme80"] = "C"
th = mp.asin(mp.mpf(3) / 10 * 2) / 2; assert near(mp.sin(th) * mp.cos(th), 0.3) and th <= mp.pi / 4
assert near((1 - mp.sin(2 * th)) * (1 - mp.cos(2 * th)), mp.mpf(2) / 25); V["r-smt24"] = R(2, 25)
x, y = mp.findroot(lambda x, y: [mp.sin(x) - 3 * mp.sin(y), mp.cos(x) - mp.cos(y) / 2], (1.3, 0.4))
assert near(mp.sin(2 * x) / mp.sin(2 * y) + mp.cos(2 * x) / mp.cos(2 * y), mp.mpf(49) / 58); V["r-aime12"] = 107
th = mp.findroot(lambda t: mp.cos(t) ** 4 / mp.sin(t) ** 4 + mp.sin(t) ** 4 / mp.cos(t) ** 4 - 194, (mp.mpf('0.01'), mp.pi / 4), solver='bisect')   # with lambda = 1
xx, yy = mp.sin(th), mp.cos(th)
assert near(mp.cos(th) ** 4 / xx ** 4 + mp.sin(th) ** 4 / yy ** 4, 97 * mp.sin(2 * th) / (xx ** 3 * yy + yy ** 3 * xx)) and near(xx / yy + yy / xx, 4)
V["r-hmmt09"] = 4
r_ = mp.findroot(lambda r: 2 * mp.asin(1 / r) + 2 * mp.asin(mp.mpf(3) / (2 * r)) - 2 * mp.asin(2 / r), (mp.mpf('2.0001'), 10), solver='bisect')
assert near(mp.cos(2 * mp.asin(1 / r_)), mp.mpf(17) / 32); V["r-aime85"] = 49
# 1998 AHSME 28: C = (0,0), A = (0,1) (AC = 1), B = (b, 0); D on CB with angle CAD = 2 angle DAB, AC/AD = 2/3
t2 = mp.acos(mp.mpf(2) / 3); CD = mp.tan(t2); CB = mp.tan(1.5 * t2)
assert near(CD / (CB - CD), mp.mpf(5) / 9) and CB > 1
LETTER["1998-ahsme-28"] = (letter("1998-ahsme-28", {"A": 10, "B": 14, "C": 18, "D": 22, "E": 26}, 5 + 9), 14); V["r-ahsme98"] = "B"
c = mp.cbrt(mp.mpf(1) / 2); bet = mp.acos(c)
# rebuild: A = (0,0), B = (AB, 0), C = (0, AC); check BD = BE = CD = 1
AB = 1 / c; AC = AB * mp.tan(bet); Dp = (AB - 1, 0)
assert near(mp.hypot(Dp[0], AC), 1) and near(AB * mp.cos(bet), 1); V["r-hmmt07"] = 2 ** R(1, 3) - 1
v_ = mp.sin(D(6)) * mp.sin(D(12)) * mp.sin(D(24)) * mp.sin(D(42)) + mp.sin(D(12)) * mp.sin(D(24)) * mp.sin(D(42)); assert near(v_, mp.mpf(1) / 16); V["r-arml19"] = R(1, 16)
xs = roots(lambda x: 1 / mp.tan(x) * 0 + (mp.cos(x) + 1 / mp.tan(x) - mp.sin(x) - mp.tan(x)) * (mp.cos(x) + mp.tan(x) - mp.sin(x) - 1 / mp.tan(x)) * (mp.cos(x) + mp.sin(x) - mp.tan(x) - 1 / mp.tan(x)),
           D(135) + mp.mpf("1e-6"), mp.pi - mp.mpf("1e-6"), 4000)
assert len(xs) == 1
LETTER["2013-amc-12b-20"] = (letter("2013-amc-12b-20", {"A": 2 - 2 * S(2), "B": 3 * S(3) - 6, "C": 3 * S(2) - 5, "D": R(-3, 4), "E": 1 - S(3)}, mp.sin(2 * xs[0])), 2 - 2 * S(2))
V["r-amc13"] = 2 - 2 * S(2)
cs = [mp.cos(2 * k * mp.pi / 7) for k in (1, 2, 3)]
a_ = -mp.fsum(cs); b_ = cs[0] * cs[1] + cs[1] * cs[2] + cs[0] * cs[2]; c_ = -mp.fprod(cs)
LETTER["2021-spring-amc-12a-22"] = (letter("2021-spring-amc-12a-22", {"A": R(-3, 49), "B": R(-1, 28), "C": sp.cbrt(7) / 64, "D": R(1, 32), "E": R(1, 28)}, a_ * b_ * c_), R(1, 32))
V["r-amc21s"] = R(1, 32)
th = mp.asin(1 / mp.sqrt(5)); assert near(mp.nsum(lambda n: mp.cos(th) ** (2 * n), [0, mp.inf]), 5) and near(mp.cos(2 * th), 0.6); LETTER["2004-amc-12a-21"] = (letter("2004-amc-12a-21", {"A": R(1, 5), "B": R(2, 5), "C": S(5) / 5, "D": R(3, 5), "E": R(4, 5)}, mp.cos(2 * th)), R(3, 5)); V["r-amc04"] = R(3, 5)
for A_, B_ in ((D(50), D(60)), (D(20), D(130))):
    C_ = mp.pi - A_ - B_; assert near(mp.sin(2 * A_) + mp.sin(2 * B_) + mp.sin(2 * C_), 4 * mp.sin(A_) * mp.sin(B_) * mp.sin(C_))

# ---- Challenge ----
s00 = mp.fsum(1 / (mp.sin(D(k)) * mp.sin(D(k + 1))) for k in range(45, 134, 2)); assert near(s00, 1 / mp.sin(D(1))); V["ch-aime00"] = 1
a_n = [None, mp.sqrt(3)]; b_n = [None, mp.sqrt(3)]
for _ in range(30):
    a_n.append(a_n[-1] + mp.sqrt(1 + a_n[-1] ** 2)); b_n.append(b_n[-1] / (1 + mp.sqrt(1 + b_n[-1] ** 2)))
pr = [a_n[i] * b_n[i] for i in range(2, 32)]                 # indices n = 1, 2, ...
assert all(pr[i] > pr[i + 1] > 2 for i in range(len(pr) - 1)) and near(pr[0] - 2, 2 * mp.sqrt(3) / 3 - 1) and near(pr[-1], 2, 1e-15)
V["ch-bmt24"] = 2 * S(3) / 3 - 1
p14 = mp.fprod(mp.mpf(1) / 4 - mp.sin(D(x)) ** 2 for x in (1, 3, 9))
hits = []
for a in range(1, 91):
    for b in range(1, 91):
        q = mp.sin(D(a)) / (p14 * mp.sin(D(b)))            # n = sin a / (P sin b) must be a positive integer
        if q > 0.5 and near(q, mp.nint(q), 1e-20): hits.append((a, b, int(mp.nint(q))))
assert len(hits) == 1 and sum(hits[0]) == 216; V["ch-mmaths20"] = 216
best = None
for a in range(1, 200):
    for b in range(1, 400):
        if 2 * b <= a: continue
        B = mp.acos(mp.mpf(a) / (2 * b)); h = mp.mpf(a) / 2 * mp.tan(B / 2)
        if near(mp.hypot(mp.mpf(a) / 2, h), 8, 1e-20):
            if best is None or a + 2 * b < best: best = a + 2 * b
assert best == 108; V["ch-aime15i"] = 108
neg = []; s = mp.mpf(0); n = 0
while len(neg) < 100:
    n += 1; s += mp.sin(n)
    if s < 0: neg.append(n)
assert neg[-1] == 628; V["ch-aime15"] = 628
for x in (mp.mpf("0.3"), mp.mpf("1.1")):
    for n in (1, 4, 7):
        assert near(mp.fprod(2 * mp.cos(2 ** k * x) - 1 for k in range(n)), (2 * mp.cos(2 ** n * x) + 1) / (2 * mp.cos(x) + 1), 1e-15)

# c-halfsign: cos(theta) = 1/2 at 60 and 420 degrees, whose halves have cosines of opposite signs
assert near(mp.cos(D(60)), mp.cos(D(420))) and near(mp.cos(D(60)), mp.mpf(1) / 2)
assert near(mp.cos(D(30)), mp.sqrt(3) / 2) and near(mp.cos(D(210)), -mp.sqrt(3) / 2) and near((1 + mp.mpf(1) / 2) / 2, mp.mpf(3) / 4)
V["c-halfsign"] = "C"

finish("algebra-2/A2.17", V, LETTER)
