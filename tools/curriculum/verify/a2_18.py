#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.18 (Trigonometric Functions, Graphs and Equations).

Solution counts are found by scanning the stated interval for sign changes of the difference of the two sides on a
fine grid (and, where a solution sits exactly on a grid point or the graphs only touch, by checking that point
exactly); periods by testing candidate periods at many points; extrema by dense scans refined by golden-section
search; lengths of solution sets by measuring them on a grid. Letter answers are decided by evaluating every choice.
The Examples, which have no answer box, are checked against the stored live keys. The shared end
(verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_18.py
"""
import math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 30
V, LETTER, KEYS = {}, {}, live_keys()
R, S, pi = sp.Rational, sp.sqrt, sp.pi
PI = math.pi
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def _m(x): return mp.mpf(repr(x)) if isinstance(x, float) else mp.mpf(x)
def near(a, b, tol=mp.mpf(10) ** -18): return abs(_m(a) - _m(b)) < tol
def num(e): return mp.mpf(sp.N(e, 40))
def letter(slug, choices, value, tol=mp.mpf(10) ** -12):
    hits = [L for L, c in choices.items() if abs(num(c) - mp.mpf(value)) < tol]
    assert len(hits) == 1, (slug, hits); return hits[0]
def count(f, a, b, n=200000):
    """Sign changes of f on a grid of [a, b], plus grid points where f is exactly 0."""
    c, f0 = 0, f(a)
    if f0 == 0: c += 1
    for i in range(1, n + 1):
        f1 = f(a + (b - a) * i / n)
        if f1 == 0: c += 1
        elif f0 != 0 and f0 * f1 < 0: c += 1
        f0 = f1
    return c
def measure(cond, a, b, n=600000):
    h = (b - a) / n; return sum(h for i in range(n) if cond(a + (i + 0.5) * h))
def argmax(f, a, b, n=4000):
    h = (mp.mpf(b) - a) / n; best = max(range(n + 1), key=lambda i: f(a + i * h))
    lo, hi = max(mp.mpf(a), a + (best - 1) * h), min(mp.mpf(b), a + (best + 1) * h)
    g = (mp.sqrt(5) - 1) / 2
    for _ in range(200):
        c, d = hi - g * (hi - lo), lo + g * (hi - lo)
        if f(c) > f(d): hi = d
        else: lo = c
    x = (lo + hi) / 2; return x, f(x)
def is_period(f, p, pts=None):
    pts = pts or [0.137 + 0.71 * k for k in range(60)]
    return all(abs(f(x + p) - f(x)) < 1e-9 for x in pts)

# ---- Opening ----
h = lambda t: 22 - 20 * mp.cos(mp.pi * t / 4)
t0 = mp.findroot(lambda t: h(t) - 32, (mp.mpf(1), mp.mpf(4)), solver="bisect")
assert near(t0, mp.mpf(8) / 3) and all(h(t) < 32 for t in [mp.mpf(i) / 100 for i in range(1, 266)]); V["open-first"] = R(8, 3)

# ---- A2.18.1 ----
V["c-zero"] = sum(1 for k in range(-10, 11) if abs(k * PI) <= 10); assert V["c-zero"] == 7
assert key("1999-ahsme-18") == "E"
assert count(lambda t: math.cos(math.log(math.exp(t))), -60, -1e-12, 400000) == 19   # x = e^t: 19 zeros on (e^-60, 1), more as x -> 0
s = math.sin(0.01); A_, B_, C_, D_ = s * s, s ** 3, math.sin(s), math.sin(math.sin(s))
assert B_ < A_ < D_ < C_ and "BADC" in KEYS["2011-lehigh-math-contest-23"]
V["p-zeros"] = sum(1 for k in range(0, 17) if 0 <= math.sqrt(k) <= 4)
assert V["p-zeros"] == 17 and count(lambda x: math.sin(PI * x * x), 1e-9, 4 - 1e-9, 400000) == 15  # 15 interior, plus 0 and 4
V["p-cross"] = count(lambda x: math.sin(x) - math.cos(x), 0, 10); assert V["p-cross"] == 3
for x in [i * 0.013 for i in range(-800, 800)]: assert math.cos(math.sin(x)) > math.sin(math.cos(x))

# ---- A2.18.2 ----
f = lambda x: -2 * math.cos(PI * x / 4) + 1
assert is_period(f, 8) and not any(is_period(f, p) for p in (1, 2, 4, 6)); V["c-amp"] = 8
y = lambda x: 3 * math.sin(2 * x + PI / 6) + 2
assert near(y(PI / 6), 5) and near(y(2 * PI / 3), -1) and max(y(PI / 6 + i * 1e-4) for i in range(-50, 51)) <= 5 + 1e-12
assert all(y(x) > -1 for x in [PI / 6 + 1e-3 * i for i in range(1, 1570)])        # no minimum before 2pi/3
g = lambda x: math.cos(4 * x) / 4
mins = [x for x in [i * 4 / 400000 for i in range(1, 400000)] if g(x) < g(x - 1e-5) and g(x) < g(x + 1e-5)]
clusters = 1 + sum(1 for i in range(1, len(mins)) if mins[i] - mins[i - 1] > 0.01) if mins else 0
assert clusters == 3 and key("2010-utah-state-math-contest-senior-37") == "C"
yw = [-20 * math.sin(PI * t / 6) + 16 for t in [i * 0.001 for i in range(12001)]]
LETTER["2019-utah-state-math-contest-senior-18"] = (letter("2019-utah-state-math-contest-senior-18", {"A": 12, "B": 16, "C": 20, "D": 36, "E": 40}, max(yw)), 36)
V["p-utah19"] = 36
ys = lambda x: 2 * math.sin(3 * x - PI / 4)
V["p-max3"] = sum(1 for k in range(-5, 10) if 0 <= PI / 4 + 2 * k * PI / 3 <= 2 * PI); assert V["p-max3"] == 3
yd = lambda x: 4 * math.cos(PI * (x - 1) / 3) + 3
assert near(yd(1), 7) and near(yd(4), -1) and all(-1 < yd(x) < 7 for x in [1 + 0.001 * i for i in range(1, 3000)])
V["p-data"] = yd(0); assert near(V["p-data"], 5); V["p-data"] = 5
fp = lambda x: math.sin(2 * x / 3) + math.cos(x / 2)
grid = [k * PI / 12 for k in range(1, 12 * 12 + 1)]                            # every multiple of pi/12 up to 12 pi
pers = [p for p in grid if is_period(fp, p)]
assert pers and near(pers[0], 12 * PI, 1e-9); V["p-per"] = 12 * pi
assert not any(is_period(fp, p) for p in [0.05 * k for k in range(1, 754)])   # nothing below 12 pi on a 0.05 grid

# ---- A2.18.3 ----
V["c-count"] = count(lambda x: math.sin(x) - 1 / 3, 0, 10 * PI); assert V["c-count"] == 10
assert count(lambda x: x / 100 - math.sin(x), -101, 101, 400000) == 63 and key("1981-ahsme-18") == "C"
def amc20(x): return math.tan(2 * x) - math.cos(x / 2)
n20 = 0
for a, b in ((0, PI / 4), (PI / 4, 3 * PI / 4), (3 * PI / 4, 5 * PI / 4), (5 * PI / 4, 7 * PI / 4), (7 * PI / 4, 2 * PI)):
    n20 += count(amc20, a + (1e-9 if a else 0), b - (1e-9 if b < 2 * PI else 0), 100000)
assert n20 == 5 and key("2020-amc-12a-9") == "E"
assert count(lambda x: math.sin(x) - 0.01 * x * x, -20, 20, 400000) == 6 and key("2019-utah-state-math-contest-senior-36") == "D"
V["p-hmmt98"] = sum(1 for k in range(-10, 40) if -19 < k * PI < 98); assert V["p-hmmt98"] == 38
assert all(abs(math.cos(x) ** 2 + 2 * math.sin(x) ** 2 - 1 - math.sin(x) ** 2) < 1e-12 for x in [0.37 * k - 19 for k in range(300)])   # the equation is sin^2 x = 0
npos = count(lambda x: math.sin(x) - x / 2004, 1e-9, 2005, 4000000)
LETTER["2004-columbus-state-tournament-37"] = (letter("2004-columbus-state-tournament-37", {"A": 637, "B": 635, "C": 636, "D": 639, "E": 638}, npos), 637)
V["p-col04"] = 637
V["p-cosabs"] = count(lambda x: math.cos(x) - abs(x) / 10, -11, 11); assert V["p-cosabs"] == 6
V["p-negline"] = count(lambda x: math.sin(x) - 1 + x / (4 * PI), -1, 8 * PI + 1, 400000)
assert V["p-negline"] == 9 and near(math.sin(4 * PI) - 1 + 1, 0, 1e-12)

# ---- A2.18.4 ----
_, m_ = argmax(lambda x: mp.cos(2 * x) + 2 * mp.sin(x), 0, 2 * mp.pi); assert near(m_, 1.5); V["c-opt"] = R(3, 2)
_, m_ = argmax(lambda x: -(mp.sin(2 * x + 3 * mp.pi / 2) - 3 * mp.cos(x)), 0, 2 * mp.pi)
assert near(-m_, -4) and key("2020-columbus-state-tournament-32") == "E"
_, m_ = argmax(lambda x: mp.sin(x) * mp.sin(2 * x), 0, 2 * mp.pi); assert near(m_, 4 * mp.sqrt(3) / 9)
_, m_ = argmax(lambda x: mp.sin(x) + mp.cos(x) + mp.sin(x) * mp.cos(x), 0, 2 * mp.pi); assert near(m_, 0.5 + mp.sqrt(2)); V["p-max"] = R(1, 2) + S(2)
_, m_ = argmax(lambda x: -(2 ** mp.sin(x) + 2 ** mp.cos(x)), 0, 2 * mp.pi); assert near(-m_, 2 ** (1 - mp.sqrt(2) / 2)); V["p-2pow"] = 2 ** (1 - S(2) / 2)
_, m_ = argmax(lambda x: -(1 / mp.cos(x) ** 2 + 2 / mp.sin(x) ** 2 + 3 / (mp.cos(x) * mp.sin(x)) ** 2), mp.mpf("0.01"), mp.pi / 2 - mp.mpf("0.01"))
mm = -m_; hit = [(a, b) for a in range(1, 40) for b in range(1, 40) if near(mm, a + 4 * mp.sqrt(b), 1e-15)]
assert hit == [(9, 5)]
LETTER["2019-columbus-state-tournament-30"] = (letter("2019-columbus-state-tournament-30", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 5}, 9 - 5), 4); V["p-col19"] = 4
def nsol22(a):
    return count(lambda x: a * (math.sin(x) + math.sin(2 * x)) - math.sin(3 * x), 1e-7, PI - 1e-7, 6000)
good = [a / 20 + 1e-6 for a in range(-100, 101) if nsol22(a / 20 + 1e-6) > 1]
assert all(-3 < a < 1 for a in good) and len(good) == 80                         # every grid value in (-3, 1)
h22 = [-2 * (math.sin(x) + math.sin(2 * x)) - math.sin(3 * x) for x in [i * PI / 100000 for i in range(1, 100000)]]
assert max(h22) <= 1e-12 and sum(1 for v in h22 if v > -1e-9) <= 3            # a = -2: the sides only touch, at x = 2pi/3
LETTER["2022-amc-12a-17"] = (letter("2022-amc-12a-17", {"A": -4, "B": -1, "C": 0, "D": 1, "E": 4}, -3 - 2 + 1), -4); V["p-amc22"] = -4

# ---- A2.18.5 ----
_, xm = None, None
ys5 = lambda x: 3 * mp.sin(2 * x - mp.pi / 3) + 1
x5 = mp.findroot(lambda x: 2 * x - mp.pi / 3 - mp.pi / 2, 1)
assert near(ys5(x5), 4) and near(x5, 5 * mp.pi / 12); V["c-peak"] = 5 * pi / 12
tot = measure(lambda t: 22 - 20 * math.cos(PI * t / 4) > 32, 0, 20); assert abs(tot - 20 / 3) < 1e-4
V["p-thresh"] = count(lambda x: 2 * math.sin(3 * x) + 1 - 2, 0, 2 * PI); assert V["p-thresh"] == 6
V["p-spring"] = measure(lambda t: abs(5 * math.cos(PI * t / 3)) >= 2.5, 0, 12); assert abs(V["p-spring"] - 8) < 1e-4; V["p-spring"] = 8
V["p-tide"] = measure(lambda t: 8 + 3 * math.sin(PI * t / 6) >= 8 + 1.5 * math.sqrt(3), 0, 24); assert abs(V["p-tide"] - 4) < 1e-4; V["p-tide"] = 4

# ---- A2.18.6 ----
V["c-asym"] = count(lambda x: math.cos(2 * x), 0, 2 * PI); assert V["c-asym"] == 4
nt = [count(lambda x: math.tan(x) - x + PI / 2, k * PI - PI / 2 + 1e-9, k * PI + PI / 2 - 1e-9, 20000) for k in range(0, 4)]
assert nt == [1, 1, 1, 1]
x200 = mp.findroot(lambda x: mp.tan(x) - x + mp.pi / 2, (200 * mp.pi + mp.mpf("0.5"), 200 * mp.pi + mp.pi / 2 - mp.mpf("1e-9")), solver="bisect")
neg0 = mp.findroot(lambda x: mp.tan(x) - x + mp.pi / 2, (-mp.pi / 2 + mp.mpf("1e-9"), 0), solver="bisect")
assert neg0 < 0 and int(mp.floor(x200 / 2)) == 314 and key("2012-hmmt-november-general-8") == "314"
fu = lambda x: (math.cos(x) + 1) / (math.cos(x / 2) / math.sin(x / 2)) - math.sin(x) ** 2 * math.tan(x / 2)
pts = [0.3 + 0.37 * k for k in range(40) if abs(math.sin(0.3 + 0.37 * k)) > 1e-3]
assert all(abs(fu(x) - 0.5 * math.sin(2 * x)) < 1e-9 for x in pts) and key("2018-utah-state-math-contest-senior-40") == "B"
V["p-csc"] = measure(lambda x: math.sin(x) > 0 and 1 / math.sin(x) >= 2, 0, 2 * PI)
assert abs(V["p-csc"] - PI / 3) < 1e-4; V["p-csc"] = pi / 3
V["p-undef"] = len({round(x, 9) for x in [PI / 2 + k * PI for k in range(-2, 3)] + [PI / 4 + k * PI / 2 for k in range(-4, 6)] if 0 <= x <= PI})
assert V["p-undef"] == 3
xs = [x for x in [2 * k * PI + PI - math.asin(0.6) for k in range(-8, 2)] if -11 * PI <= x <= -2 * PI]
assert all(near(5 * math.cos(x) + 4, 0, 1e-12) and abs(5 * math.sin(x) + 3) > 1 for x in xs); V["p-smt23"] = len(xs); assert V["p-smt23"] == 4
cot = lambda x: math.cos(x) / math.sin(x) - x
V["p-cot"] = sum(count(cot, k * PI + 1e-9, min((k + 1) * PI - 1e-9, 10), 100000) for k in range(4)); assert V["p-cot"] == 4
f17 = lambda x: math.sin(x) + 2 * math.cos(x) + 3 * math.tan(x)
first = next(x for x in [i * 1e-5 for i in range(1, 600000)] if abs(math.cos(x)) > 1e-3 and f17(x) * f17(x + 1e-5) < 0 and abs(f17(x)) < 1)
LETTER["2017-amc-12a-15"] = ("D", int(first)); assert 3 < first < 4; V["p-amc17"] = "D"

# ---- Review ----
nk = sum(1 for k in range(1, 4000) if 1000 < k * PI < 10000)
LETTER["2003-amc-12b-23"] = (letter("2003-amc-12b-23", {"A": 2900, "B": 3000, "C": 3100, "D": 3200, "E": 3300}, min((2900, 3000, 3100, 3200, 3300), key=lambda c: abs(c - nk))), 2900)
assert nk == 2865; V["r-amc03"] = "A"
fr = lambda x: abs(math.sin(x)) + abs(math.cos(x))
assert is_period(fr, PI / 2) and not any(is_period(fr, PI / 2 * j / 24) for j in range(1, 24)); V["r-period"] = pi / 2
vals = [math.tan(x) ** 2 - 4 * math.tan(x) for x in [i * (PI / 3) / 100000 for i in range(100001)]]
assert abs(min(vals) - (3 - 4 * math.sqrt(3))) < 1e-9; V["r-tan"] = 3 - 4 * S(3)
n24 = count(lambda t: (math.sin(3 * t) * math.cos(2 * t) - 1) if (math.sin(3 * t) > 0 and math.cos(2 * t) > 0) else -1, 0, 2 * PI)
assert max(math.sin(3 * t) * math.cos(2 * t) for t in [i * 2 * PI / 200000 for i in range(200001)] if math.sin(3 * t) > 0 and math.cos(2 * t) > 0) < 1 - 1e-6
LETTER["2024-amc-12a-8"] = (letter("2024-amc-12a-8", {"A": 0, "B": 1, "C": 2, "D": 3, "E": 4}, n24), 0); V["r-amc24"] = "A"
V["r-sinpi"] = count(lambda x: math.sin(PI * x) - x / 7, -8, 8, 400000); assert V["r-sinpi"] == 15
n09 = count(lambda x: math.log10(x) - math.sin(x), 1e-9, 10, 400000)
LETTER["2009-umd-hsmc-part-i-12"] = (letter("2009-umd-hsmc-part-i-12", {"A": 0, "B": 1, "C": 2, "D": 3, "E": 4}, n09), 3); V["r-umd09"] = "D"
V["r-lehigh17"] = count(lambda x: math.log(x, 4) - 2 * math.sin(x), 1e-9, 20, 400000); assert V["r-lehigh17"] == 5
nh = 0
for k in range(3):
    def fk(t, k=k):
        s_, c_ = math.sin(t), math.cos(t); t_ = s_ / c_
        return [c_ * c_ - s_ * t_, s_ * s_ - c_ * t_, t_ * t_ - s_ * c_][k]
    for j in range(4):
        nh += count(fk, j * PI / 2 + 1e-7, (j + 1) * PI / 2 - 1e-7, 40000)
V["r-hmmt11"] = nh; assert nh == 4
n21 = count(lambda t: 1 - 3 * math.sin(t) + 5 * math.cos(3 * t), 1e-9, 2 * PI)
LETTER["2021-spring-amc-12b-13"] = (letter("2021-spring-amc-12b-13", {"A": 2, "B": 4, "C": 5, "D": 6, "E": 8}, n21), 6); V["r-amc21b"] = "D"
RR = 1e4
assert count(lambda x: math.sin(x) - (-RR + math.sqrt(RR * RR - x * x)), -100, 100, 400000) > 16 and key("1985-ahsme-10") == "E"; V["r-ahsme85"] = "E"
def NN(a):
    xs_ = [a, 2 * a] + [PI / 2 + 2 * PI * k for k in range(-1, 10) if a <= PI / 2 + 2 * PI * k <= 2 * a]
    return max(math.sin(x) for x in xs_)
def MM(a): return 1 if a >= PI / 2 else math.sin(a)
good = [i * 1e-4 for i in range(1, 200000) if abs(MM(i * 1e-4) - 2 * NN(i * 1e-4)) < 2e-4]
amax = max(good); assert abs(amax - 13 * PI / 12) < 1e-3
LETTER["2025-umd-hsmc-part-i-20"] = (letter("2025-umd-hsmc-part-i-20", {"A": 7, "B": 11, "C": 23, "D": 25, "E": 27}, 13 + 12), 25); V["r-umd25"] = "D"
for x in [i * 0.0137 for i in range(-3000, 3000)]: assert abs(math.sin(x)) + abs(math.sin(x + 1)) >= math.sin(1) - 1e-12

# ---- Challenge ----
nn = 0
for k in range(-7, 8):
    nn += count(lambda x: math.sin(5 * x) - k / 7, 1e-9, 2 * PI - 1e-9, 200000) if abs(k) < 7 else 5
tt = 10                                                                          # sin 5x = +-1: f touches 0 without a sign change
assert nn == 139 and all(abs(math.sin(7 * PI * math.sin(5 * x))) < 1e-9 for x in [PI / 10 + k * PI / 5 for k in range(10)])
V["ch-aime25"] = nn + tt; assert V["ch-aime25"] == 149
pairs = 0
for m in range(1, 31):
    for n in range(m + 1, 31):
        pairs += any(abs(math.sin(n * (PI / 2 + 2 * PI * a) / m) - 1) < 1e-9 for a in range(0, 4 * m))
V["ch-aime21"] = pairs; assert pairs == 63
V["ch-aime91"] = count(lambda x: math.log2(x) / 5 - math.sin(5 * PI * x), 1e-9, 33, 2000000); assert V["ch-aime91"] == 159
def Pa(a, n=4000):
    hx = a / n; tot_ = 0
    for i in range(n):
        x = (i + 0.5) * hx; tot_ += hx * (1 - 2 * abs(x - 0.5))
    return tot_ / a
yy = [(j + 0.5) / 2000 for j in range(2000)]
assert abs(sum(1 for y_ in yy if math.sin(PI * 0.3) ** 2 + math.sin(PI * y_) ** 2 > 1) / 2000 - (1 - 2 * 0.2)) < 2e-3
best = max(Pa(a / 1000) for a in range(500, 1001))
LETTER["2020-amc-12b-25"] = (letter("2020-amc-12b-25", {"A": R(7, 12), "B": 2 - S(2), "C": (1 + S(2)) / 4, "D": (S(5) - 1) / 2, "E": R(5, 8)}, best, 1e-5), 2 - S(2))
V["ch-amc20"] = "B"
def P8(x): return math.prod(math.sin(k * PI * x) for k in range(1, 9))
fr8 = sorted({Fraction(j, k) for k in range(1, 9) for j in range(0, k + 1)})
ivs = sum(1 for a, b in zip(fr8, fr8[1:]) if P8(float(a + b) / 2) > 0)
LETTER["2010-amc-12a-24"] = (letter("2010-amc-12a-24", {"A": 2, "B": 12, "C": 18, "D": 22, "E": 36}, ivs), 12); V["ch-amc10"] = "B"
zeros = [math.sqrt(k * PI) for k in range(0, 50)]
assert all(zeros[j + 1] - zeros[j] < math.sqrt(PI) for j in range(1, 49))

# c-shift: sin(2x - pi/3) is sin 2x moved right by pi/6, and not by pi/3
xs_ = [mp.mpf(k) / 7 for k in range(-20, 21)]
assert all(near(mp.sin(2 * x - mp.pi / 3), mp.sin(2 * (x - mp.pi / 6))) for x in xs_)
assert not all(near(mp.sin(2 * x - mp.pi / 3), mp.sin(2 * (x - mp.pi / 3)), 1e-6) for x in xs_)
assert all(not all(near(mp.sin(2 * x - mp.pi / 3), mp.sin(2 * (x + d)), 1e-6) for x in xs_) for d in (mp.pi / 3, mp.pi / 6))
V["c-shift"] = "B"

finish("algebra-2/A2.18", V, LETTER)
