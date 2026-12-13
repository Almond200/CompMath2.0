#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.19 (Inverse Trigonometric Functions and Trigonometric Equations).

Principal values come from the library inverse functions (mpmath, 30 digits) and are compared with the stated closed
forms; identities are tested at many points; solutions are found by scanning the stated interval for sign changes on a
fine grid and refined by bisection, and equations whose sides only touch are checked at the touching points; sums of
solutions add the refined roots; families of solutions are listed by brute force over the integers. Letter answers are
decided by evaluating every choice. The Examples, which have no answer box, are checked against the stored live keys.
The shared end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_19.py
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
def roots(f, a, b, n=200000):
    """Sign changes of f on a grid of [a, b] (poles, where |f| jumps above 1, are skipped), refined by bisection."""
    out, x0, f0 = [], a, f(a)
    if f0 == 0: out.append(a)
    for i in range(1, n + 1):
        x1 = a + (b - a) * i / n; f1 = f(x1)
        if f1 == 0: out.append(x1)
        elif f0 != 0 and f0 * f1 < 0 and abs(f0) < 1 and abs(f1) < 1:
            lo, hi = x0, x1
            for _ in range(60):
                mid = (lo + hi) / 2
                if f(lo) * f(mid) <= 0: hi = mid
                else: lo = mid
            out.append((lo + hi) / 2)
        x0, f0 = x1, f1
    return out
asin_sin = lambda x: mp.asin(mp.sin(x))
acos_cos = lambda x: mp.acos(mp.cos(x))

# ---- Opening and A2.19.1 ----
assert near(asin_sin(2), mp.pi - 2); V["open-first"] = pi - 2
assert near(asin_sin(5 * mp.pi / 6), mp.pi / 6); V["c-arc"] = pi / 6
for th in [mp.pi + mp.mpf(k) / 20 * mp.pi / 2 for k in range(1, 20)]:              # third quadrant
    assert near(acos_cos(th), 2 * mp.pi - th) and not near(acos_cos(th), th)
assert key("2015-columbus-state-tournament-41") == "B"
for x in [mp.mpf(k) / 10 for k in range(-10, 11)]:
    y = mp.pi - mp.asin(x)
    assert mp.pi / 2 <= y <= 3 * mp.pi / 2 and near(mp.sin(y), x)
assert key("2015-columbus-state-tournament-42") == "B"
th = mp.mpf("5.3")                                                               # 3pi/2 < 5.3 < 5pi/2
LETTER["2006-columbus-state-tournament-46"] = (letter("2006-columbus-state-tournament-46", {"A": 5.3 - 3 * pi, "B": 5.3 - 5 * pi / 2, "C": 5.3 - 2 * pi, "D": 5.3 - 3 * pi / 2, "E": 5.3}, mp.atan(mp.tan(th))), 5.3 - 2 * pi)
V["p-col06"] = "C"
ys = [(mp.acos(3 * x - 1) / mp.pi + 1) ** 2 for x in [mp.mpf(2) / 3 * k / 3000 for k in range(3001)]]
assert near(min(ys), 1, 1e-20) and near(max(ys), 4, 1e-20); V["p-col09"] = "B"
LETTER["2009-columbus-state-tournament-20"] = ("B", "[1,4]")
assert near(asin_sin(10), 3 * mp.pi - 10); V["p-sin10"] = 3 * pi - 10
best = None
for m in range(2, 3000):
    n = Fraction(2013 * (m * m - 1), m)
    if n.denominator == 1:
        lo, hi = mp.mpf(1) / (m * int(n)), mp.mpf(m) / int(n)                    # where -1 <= log_m(nx) <= 1
        assert near(hi - lo, mp.mpf(1) / 2013)
        best = m + int(n) if best is None else min(best, m + int(n))
assert best == 5371; V["p-aime13"] = best % 1000

# ---- A2.19.2 ----
assert near(mp.sin(mp.acos(mp.mpf(-3) / 5)), mp.mpf(4) / 5); V["c-comp"] = R(4, 5)
for x in [mp.mpf(k) / 13 for k in range(-12, 13)]:
    assert near(mp.cos(mp.asin(x)), mp.sqrt(1 - x * x)) and near(mp.sin(mp.acos(x)), mp.sqrt(1 - x * x))
    assert near(mp.tan(mp.asin(x)), x / mp.sqrt(1 - x * x)) and near(mp.asin(x) + mp.acos(x), mp.pi / 2)
    assert near(mp.acos(-x), mp.pi - mp.acos(x))
for x in [mp.mpf(k) / 3 for k in range(-30, 31)]:
    assert near(mp.cos(mp.atan(x)), 1 / mp.sqrt(1 + x * x)) and near(mp.sin(mp.atan(x)), x / mp.sqrt(1 + x * x))
for a in [mp.mpf(k) / 4 for k in range(-20, 21)]:                                # the arctangent sum, every case
    for b in [mp.mpf(k) / 3 for k in range(-20, 21)]:
        if a * b == 1: continue
        k = 0 if a * b < 1 else (1 if a > 0 else -1)
        assert near(mp.atan(a) + mp.atan(b), mp.atan((a + b) / (1 - a * b)) + k * mp.pi)
for b_, c_ in ((1, 3), (2, 7), (5, 6)):
    t = mp.acos(mp.mpf(b_) / c_); assert near(mp.sin(2 * t), 2 * b_ * mp.sqrt(c_ * c_ - b_ * b_) / c_ ** 2)
assert key("2007-columbus-state-tournament-40") == "C"
assert near(mp.atan(2) + mp.atan(3), 3 * mp.pi / 4) and key("2015-utah-state-math-contest-senior-7") == "B"
n8 = [n for n in range(1, 1000) if near(mp.atan(mp.mpf(1) / 3) + mp.atan(mp.mpf(1) / 4) + mp.atan(mp.mpf(1) / 5) + mp.atan(mp.mpf(1) / n), mp.pi / 4)]
assert n8 == [47] and key("2008-aime-i-8") == "47"
for x in [mp.mpf(k) / 11 for k in range(-10, 11)]:
    assert near(mp.tan(mp.asin(x)), x / mp.sqrt(1 - x * x))
V["p-col05"] = "E"
LETTER["2005-columbus-state-tournament-37"] = ("E", "x/sqrt(1-x^2)")
x4 = mp.findroot(lambda x: mp.cos(mp.atan(x)) - x, (mp.mpf("0.1"), mp.mpf(1)), solver="bisect")
assert near(x4 ** 2, (mp.sqrt(5) - 1) / 2); V["p-hmmt04"] = (S(5) - 1) / 2
v19 = mp.cos(mp.acos(mp.mpf(2) / 3) + mp.atan(-mp.mpf(1) / 4))
LETTER["2019-utah-state-math-contest-senior-15"] = (letter("2019-utah-state-math-contest-senior-15", {"A": R(3, 2) - R(1, 4), "B": (8 * S(17) + S(5) * S(17)) / 51, "C": (S(5) * S(17) - 8 * S(17)) / 51, "D": (8 * S(17) - S(5) * S(17)) / 51}, v19), (8 * S(17) + S(5) * S(17)) / 51)
V["p-utah19"] = "B"
for x in [mp.mpf(k) / 7 for k in range(1, 60)]:
    assert near(mp.atan(x) + mp.atan(1 / (2 * x)), mp.atan(2 * x + 1 / x)) and not near(mp.atan(x) + mp.atan(1 / (2 * x)), mp.atan(x + 1 / (2 * x)))
V["p-col11"] = "E"
LETTER["2011-columbus-state-tournament-42"] = ("E", "arctan(2x+1/x)")
s20 = mp.atan(2020) + mp.fsum(mp.atan(j * j - j + 1) for j in range(0, 2021))
assert near(s20, 4041 * mp.pi / 4, 1e-20) and math.gcd(4041, 4) == 1; V["p-chmmc20"] = 4041 + 4
assert near(4 * mp.atan(mp.mpf(1) / 5) - mp.atan(mp.mpf(1) / 239), mp.pi / 4)
assert near(2 * mp.atan(mp.mpf(1) / 5), mp.atan(mp.mpf(5) / 12)) and near(4 * mp.atan(mp.mpf(1) / 5), mp.atan(mp.mpf(120) / 119))
assert 120 * 239 - 119 == 119 * 239 + 120 == 28561

# ---- A2.19.3 ----
rs = roots(lambda x: 2 * math.sin(x) - 1, 0, 4 * PI)
assert len(rs) == 4 and abs(sum(rs) - 6 * PI) < 1e-9; V["c-sum"] = 6 * pi
fc = lambda x: math.cos(3 * x) - math.cos(x)                                    # = -2 sin 2x sin x: touches 0 at multiples of pi
cc = [k * PI / 2 for k in range(5)]
assert all(abs(fc(x)) < 1e-12 for x in cc)
assert all(abs(fc(x)) > 1e-7 for x in [k * 2 * PI / 200000 for k in range(200001)] if min(abs(x - c) for c in cc) > 1e-3)
rs = roots(lambda x: math.sin(x) - math.cos(3 * x), 0, 2 * PI)
LETTER["2019-umd-hsmc-part-i-14"] = (letter("2019-umd-hsmc-part-i-14", {"A": 5, "B": 6, "C": 7, "D": 8, "E": 9}, len(rs)), 6)
assert len(rs) == 6 and key("2019-umd-hsmc-part-i-14") == "B"
r21 = [r for r in roots(lambda x: math.sin(math.radians(x)) - math.sin(math.radians(x * x)), 1 + 1e-6, 30, 600000) if r > 1 + 1e-5]
x21 = r21[0]
assert abs(x21 - (-1 + math.sqrt(721)) / 2) < 1e-9 and math.ceil(x21) == 13 and key("2021-fall-amc-12a-19") == "B"
rs = roots(lambda x: math.tan(x) ** 2 - 9 * math.tan(x) + 1, 0, 2 * PI)
assert len(rs) == 4 and abs(sum(rs) - 3 * PI) < 1e-9 and key("1989-ahsme-28") == "D"
rs = roots(lambda x: math.sin(x) + math.sin(2 * x), -1e-3, 2 * PI + 1e-3)
LETTER["2018-utah-state-math-contest-senior-13"] = (letter("2018-utah-state-math-contest-senior-13", {"A": 5, "B": 4, "C": 3, "D": 2, "E": 0}, len(rs)), 5); V["p-utah18"] = "A"
rs = roots(lambda x: math.sin(x * x) ** 2 - 0.25, 0, 2, 400000)
assert len(rs) == 3 and all(abs(r - math.sqrt(c * PI / 6)) < 1e-9 for r, c in zip(rs, (1, 5, 7)))
assert all(near(mp.sqrt(c * mp.pi / 6), mp.sqrt(6 * c * mp.pi) / 6) for c in (1, 5, 7))
V["p-lehigh14"] = "sqrt(6pi)/6,sqrt(30pi)/6,sqrt(42pi)/6"
x23 = mp.findroot(lambda x: mp.cos(mp.pi * x / 180) + mp.cos(x), (mp.mpf("0.1"), mp.mpf("3.13")), solver="bisect")
assert all(math.cos(PI * x / 180) + math.cos(x) > 0 for x in [k * 1e-4 for k in range(1, int(float(x23) * 1e4) - 1)])
LETTER["2008-umd-hsmc-part-i-23"] = (letter("2008-umd-hsmc-part-i-23", {"A": 3, "B": pi - 3, "C": 180 - pi, "D": pi ** 2 / 180, "E": 180 * pi / (180 + pi)}, x23), 180 * pi / (180 + pi))
V["p-umd08"] = "E"
fam1 = {Fraction(4 * k + 1, 164) for k in range(0, 200) if Fraction(4 * k + 1, 164) < 2}
fam2 = {Fraction(4 * m - 1, 108) for m in range(1, 200) if Fraction(4 * m - 1, 108) < 2}
assert len(fam1) == 82 and len(fam2) == 54 and fam1 & fam2 == {Fraction(1, 4), Fraction(5, 4)}
assert all(near(mp.sin(14 * float(q) * mp.pi), mp.cos(68 * float(q) * mp.pi), 1e-9) for q in list(fam1 | fam2)[:60])
rs = roots(lambda x: math.sin(14 * x) - math.cos(68 * x), 0, 2 * PI, 2000000)
LETTER["2024-umd-hsmc-part-i-22"] = (letter("2024-umd-hsmc-part-i-22", {"A": 128, "B": 130, "C": 132, "D": 134, "E": 136}, len(fam1 | fam2)), 134)
assert len(rs) == 134; V["p-umd24"] = "D"

# ---- A2.19.4 ----
rs = roots(lambda x: math.tan(x) - 2 * math.sin(x), -1e-3, 2 * PI - 1e-3)
assert len(rs) == 4; V["c-div"] = 4
f97 = lambda x: 2 * math.cos(x) ** 2 - 1 + math.cos(3 * x)
rs = roots(f97, 0, PI - 1e-3)                                                  # x = pi is a touching zero: checked directly
assert len(rs) == 2 and abs(f97(PI)) < 1e-12 and all(f97(x) / (PI - x) ** 2 > 1 for x in [PI - k * 1e-4 for k in range(1, 100)])
assert key("1997-umd-hsmc-part-i-18") == "C"
assert near(mp.cos(mp.pi / 5), (1 + mp.sqrt(5)) / 4) and near(mp.cos(3 * mp.pi / 5), (1 - mp.sqrt(5)) / 4)
g11 = lambda x: math.sin(3 * x) * (math.sin(3 * x) - math.cos(x)) - math.sin(x) * (math.sin(x) - math.cos(3 * x))
cands = [k * PI / 2 for k in range(4)] + [PI / 8 + k * PI / 2 for k in range(4)]
assert all(abs(g11(x)) < 1e-12 for x in cands)
sc = sorted(set(round(r, 6) for r in roots(g11, -1e-4, 2 * PI - 1e-4, 400000) + [PI / 8 + k * PI / 2 for k in range(4)]))
assert len(sc) == 8 and abs(sum(cands) - 13 * PI / 2) < 1e-9 and key("2011-umd-hsmc-part-i-23") == "D"
g21 = lambda x: 59 * (math.tan(x) + 1 / math.tan(x)) + 1 / math.cos(x) + 1 / math.sin(x) - 120
sols = []
for k in range(4):
    a, b = k * PI / 2 + 1e-7, (k + 1) * PI / 2 - 1e-7
    xs_ = [a + (b - a) * i / 200000 for i in range(200001)]
    for i in range(200000):
        if g21(xs_[i]) * g21(xs_[i + 1]) < 0: sols.append(xs_[i])
tans = sorted(round(math.tan(x / 2), 3) for x in sols)
assert tans == [-3.0, -2.0] and key("2021-columbus-state-tournament-22") == "A"
assert 17 / 12 > math.sqrt(2)
rs = roots(lambda x: 5 * math.cos(x) + 2 * math.sin(x) ** 2 - 4, 1e-9, 2 * PI)
assert abs(rs[0] - PI / 3) < 1e-9; V["p-lehigh19"] = pi / 3
rs = roots(lambda x: math.cos(x) + math.cos(2 * x) + math.cos(3 * x) + math.cos(4 * x), 0, 2 * PI)
LETTER["2008-umd-hsmc-part-i-25"] = (letter("2008-umd-hsmc-part-i-25", {"A": 1, "B": 3, "C": 5, "D": 7, "E": 9}, len(rs)), 7); V["p-umd08b"] = "D"
f26 = lambda x: math.sin(x) + math.sin(2 * x) + math.sin(3 * x) - 1 - math.cos(x) - math.cos(2 * x)
c26 = [2 * PI / 3, 4 * PI / 3, PI / 2, 3 * PI / 2, PI / 6, 5 * PI / 6]
assert all(abs(f26(x)) < 1e-12 for x in c26) and len(roots(f26, -1e-6, 2 * PI + 1e-6)) == 6
LETTER["2026-amc-12a-19"] = (letter("2026-amc-12a-19", {"A": 1, "B": 2, "C": 4, "D": 6, "E": 8}, 6), 6); V["p-amc26"] = "D"
f18 = lambda x: 2 ** (math.sin(x) ** 4 - math.cos(x) ** 2) - 2 ** (math.cos(x) ** 4 - math.sin(x) ** 2) - math.cos(2 * x)
assert all((f18(x) > 0) == (math.cos(2 * x) < 0) for x in [0.0137 * k for k in range(1, 500)] if abs(math.cos(2 * x)) > 1e-6)
n18 = sum(1 for k in range(0, 2000) if PI / 4 + k * PI / 2 <= 2018)
LETTER["2018-columbus-state-tournament-50"] = (letter("2018-columbus-state-tournament-50", {"A": 1286, "B": 1285, "C": 1284, "D": 1283, "E": 1282}, n18), 1285); V["p-col18"] = "B"
f11 = lambda u: math.sin(u) + 2 * math.cos(3 * u) * math.sin(2 * u)
us = roots(f11, 1e-9, 2011 * PI / 5 + 0.3, 4000000)
assert len([u for u in us if u <= 2011 * PI / 5 + 1e-6]) == 2011 and abs(us[2010] - 2011 * PI / 5) < 1e-8
assert key("2011-smt-algebra-4") == "e^(2011pi/5)"
P = lambda x: 16 * x ** 3 - 21 * x
rs = roots(lambda t: P(math.sin(t)) - P(math.cos(t)), -PI / 2 + 1e-7, PI / 2 - 1e-7)
vals = sorted({round(math.tan(t) ** 2, 9) for t in rs})
assert len(vals) == 3 and abs(sum(vals) - 231 / 25) < 1e-7; V["p-cmimc20"] = R(231, 25)

# ---- A2.19.5 ----
assert near(mp.degrees(mp.atan(abs((-2 - 3) / mp.mpf(1 + 3 * -2)))), 45); V["c-lines"] = 45
assert near(mp.atan2(-2 * mp.sqrt(3), -2) + 2 * mp.pi, 4 * mp.pi / 3)
assert near(mp.acos((-2 - 2 * mp.sqrt(3)) / (4 * mp.sqrt(2))), 11 * mp.pi / 12)
tw = [t for t in roots(lambda t: 22 - 20 * math.cos(PI * t / 4) - 30, 0, 16)]
b = mp.acos(-mp.mpf(2) / 5)
assert len(tw) == 4 and all(abs(t - float(e)) < 1e-9 for t, e in zip(tw, (4 * b / mp.pi, 8 - 4 * b / mp.pi, 8 + 4 * b / mp.pi, 16 - 4 * b / mp.pi)))
for th_ in [k * PI / 40 for k in range(1, 20)]:                                   # the zigzag path has length 100 / cos(theta)
    seg = 30 / math.sin(th_); n_ = 100 / (seg * math.cos(th_)); assert abs(n_ * seg - 100 / math.cos(th_)) < 1e-9
LETTER["2023-amc-12a-15"] = (letter("2023-amc-12a-15", {"A": sp.acos(R(5, 6)), "B": sp.acos(R(4, 5)), "C": sp.acos(R(3, 10)), "D": sp.asin(R(4, 5)), "E": sp.asin(R(5, 6))}, mp.acos(mp.mpf(100) / 120)), sp.acos(R(5, 6)))
assert key("2023-amc-12a-15") == "A"
th1 = mp.findroot(lambda t: mp.acos((4 * mp.cos(t) + 3 * mp.sin(t)) / 5) - t, (mp.mpf("0.01"), mp.mpf("0.6")), solver="bisect")
assert near(mp.tan(th1), mp.mpf(1) / 3); V["p-hmmt01"] = R(1, 3)
ms = sorted(m for m in [mp.mpf(k) / 3 for k in range(-30, 31)] if 1 + 2 * m != 0 and near(abs((m - 2) / (1 + 2 * m)), 1))
assert [float(m) for m in ms] == [-3.0, 1 / 3]; V["p-slopes"] = "-3,1/3"
sC = mp.mpf(10) * mp.sin(mp.pi / 6) / 6
Cs = [mp.asin(sC), mp.pi - mp.asin(sC)]
for C in Cs:                                                                     # each candidate gives a real triangle with these sides
    B = mp.pi - mp.pi / 6 - C; assert B > 0
    assert near(6 / mp.sin(mp.pi / 6), 10 / mp.sin(C)) and near(6 / mp.sin(mp.pi / 6), (6 / mp.sin(mp.pi / 6)) * mp.sin(B) / mp.sin(B))
V["p-ssa"] = int(mp.nint(mp.degrees(Cs[0] + Cs[1]))); assert V["p-ssa"] == 180
tt = roots(lambda t: 8 + 3 * math.sin(PI * t / 6) - 9, 0, 24)
assert len(tt) == 4 and abs(sum(tt) - 36) < 1e-9; V["p-tide2"] = 36

# ---- Review ----
assert near(acos_cos(-7), 7 - 2 * mp.pi); V["r-arccos"] = 7 - 2 * pi
c3 = [k * PI / 2 for k in range(5) if abs(math.cos(k * PI / 2)) > 1e-9]
assert all(abs(math.tan(3 * x) - math.tan(x)) < 1e-12 for x in c3) and len(c3) == 3
assert len([r for r in roots(lambda x: math.tan(3 * x) - math.tan(x), 1e-6, 2 * PI - 1e-6, 400000) if abs(math.cos(r)) > 1e-4 and abs(math.cos(3 * r)) > 1e-4]) == 1  # only pi inside
V["r-tan3"] = 3
for x in [mp.mpf(k) / 9 for k in range(-8, 9) if k]:
    assert near(mp.cot(mp.asin(x)), mp.sqrt(1 - x * x) / x)
V["r-col08"] = "A"; LETTER["2008-columbus-state-tournament-29"] = ("A", "sqrt(1-x^2)/x")
s22 = mp.fsum(mp.atan(1 / (1 + mp.mpf(sum(2 * k for k in range(1, n + 1))))) for n in range(1, 24))
assert near(mp.cot(s22), mp.mpf(25) / 23); V["r-smt22"] = R(25, 23)
assert near(mp.degrees(mp.atan(mp.tan(mp.radians(65)) - 2 * mp.tan(mp.radians(40)))), 25); V["r-hmmt08"] = 25
rs = roots(lambda x: math.sin(PI / 2 * math.cos(x)) - math.cos(PI / 2 * math.sin(x)), -1e-3, PI)
assert all(abs(math.sin(PI / 2 * math.cos(x)) - math.cos(PI / 2 * math.sin(x))) < 1e-12 for x in (0, PI / 2))
gg = [math.cos(PI / 2 * math.sin(x)) - math.sin(PI / 2 * math.cos(x)) for x in [k * PI / 100000 for k in range(100001)]]
assert all(v < 0 for v in gg[1:50000]) and all(v > 0 for v in gg[50001:])         # zero only at 0 (touching) and pi/2
LETTER["2021-spring-amc-12a-19"] = (letter("2021-spring-amc-12a-19", {"A": 0, "B": 1, "C": 2, "D": 3, "E": 4}, 2), 2); V["r-amc21s"] = "C"
def F(n):
    s = {Fraction(2 * k, n - 1) for k in range(0, n) if Fraction(2 * k, n - 1) <= 1}
    s |= {Fraction(2 * k + 1, n + 1) for k in range(0, n + 1) if Fraction(2 * k + 1, n + 1) <= 1}
    return len(s)
assert all(F(n) == n + 1 - (n % 4 == 1) for n in range(2, 400))
for n in (2, 3, 5, 6, 9):                                                         # the families are all the solutions
    assert len({round(r, 7) for r in roots(lambda x: math.sin(n * x) - math.sin(x), -1e-4, PI + 1e-4, 200000)} | {round(PI / 2, 7)} if n % 4 == 1 else {round(r, 7) for r in roots(lambda x: math.sin(n * x) - math.sin(x), -1e-4, PI + 1e-4, 200000)}) == F(n)
tot = sum(n + 1 - (n % 4 == 1) for n in range(2, 2008))
LETTER["2007-amc-12a-24"] = (letter("2007-amc-12a-24", {"A": 2014524, "B": 2015028, "C": 2015033, "D": 2016532, "E": 2017033}, tot), 2016532); V["r-amc07"] = "D"
tot25 = mp.mpf(0)
for k in range(1, 4):
    c = mp.mpf(10) ** (k * mp.pi)
    for y in ((-1 + mp.sqrt(1 + 4 * c)) / 2, (-1 - mp.sqrt(1 + 4 * c)) / 2):
        assert abs(y) >= 2 and abs(mp.sin(mp.log10(y * y + y))) < mp.mpf(10) ** -20; tot25 += 1 / y
assert near(tot25 + mp.fsum(mp.mpf(10) ** (-k * mp.pi) for k in range(4, 40)), 1 / (mp.mpf(10) ** mp.pi - 1))
assert all(abs(math.sin(math.log10(1 / x + 1 / x ** 2))) > 1e-9 for x in [k / 1e4 for k in range(-5000, 5001) if k] if abs(x) < 1e-3 or 1 / x + 1 / x ** 2 < 1000)
V["r-bmt25"] = 1 / (10 ** pi - 1)
pts = set()
for x in [2 * PI * i / 400000 for i in range(-400000, 400001)]:
    pass
def edge_solutions():
    out = set()
    for top in (True, False):
        for sgn in (1, -1):
            yv = (lambda x: 2 * PI - abs(x)) if top else (lambda x: abs(x) - 2 * PI)
            g = lambda x: (x * x - yv(x)) / PI
            xs_ = [sgn * 2 * PI * i / 200000 for i in range(200001)]
            for i in range(200000):
                a_, b_ = g(xs_[i]), g(xs_[i + 1])
                for k in range(math.ceil(min(a_, b_) - 1e-12), math.floor(max(a_, b_) + 1e-12) + 1):
                    if min(a_, b_) - 1e-12 <= k <= max(a_, b_) + 1e-12:
                        lo, hi = xs_[i], xs_[i + 1]
                        for _ in range(60):
                            mid = (lo + hi) / 2
                            if (g(lo) - k) * (g(mid) - k) <= 0: hi = mid
                            else: lo = mid
                        out.add((round((lo + hi) / 2, 6), top))
    return out
V["r-pumac22"] = len(edge_solutions()); assert V["r-pumac22"] == 52
p23 = mp.acos(mp.mpf(7) / 8) / mp.pi
cnt = sum(1 for i in range(200000) if 8 + 8 * math.cos(PI * (i + 0.5) / 200000) < 1) / 200000
assert abs(cnt - float(p23)) < 1e-5
LETTER["2023-amc-12b-20"] = (letter("2023-amc-12b-20", {"A": R(1, 6), "B": R(1, 5), "C": S(3) / 8, "D": sp.atan(R(1, 2)) / pi, "E": 2 * sp.asin(R(1, 4)) / pi}, p23), 2 * sp.asin(R(1, 4)) / pi)
V["r-amc23b"] = "E"
for x in [mp.mpf(k) / 7 for k in range(-6, 60)]:
    assert near(mp.atan(x) + mp.atan((1 - x) / (1 + x)), mp.pi / 4)
for x in [mp.mpf(k) / 10 for k in range(0, 11)]:
    assert near(2 * mp.asin(x), mp.acos(1 - 2 * x * x))
assert near(-2 * mp.asin(-mp.mpf(1) / 2), mp.acos(mp.mpf(1) / 2)) and not near(2 * mp.asin(-mp.mpf(1) / 2), mp.acos(mp.mpf(1) / 2))

# ---- Challenge ----
rs = roots(lambda x: math.asin(max(-1, min(1, math.sin(6 * x)))) - math.acos(max(-1, min(1, math.cos(x)))), -1e-4, PI, 400000)
assert sorted(round(r, 6) for r in rs) == sorted(round(v, 6) for v in (0, PI / 7, 2 * PI / 5, 3 * PI / 7))
LETTER["2009-amc-12b-24"] = (letter("2009-amc-12b-24", {"A": 3, "B": 4, "C": 5, "D": 6, "E": 7}, len(rs)), 4); V["ch-amc09"] = "B"
xs14 = [m * PI for m in (1, 19, 53, 1007)]
assert all(abs(2 * math.cos(2 * x) * (math.cos(2 * x) - math.cos(2014 * PI * PI / x)) - math.cos(4 * x) + 1) < 1e-6 for x in xs14)
brute = [m for m in range(1, 8057) if 4028 % m == 0 and (4028 // m) % 2 == m % 2]   # x = m pi / 2 with cos 2x = cos(4028 pi / m)
assert sorted(m // 2 for m in brute) == [1, 19, 53, 1007]
LETTER["2014-amc-12b-25"] = (letter("2014-amc-12b-25", {"A": pi, "B": 810 * pi, "C": 1008 * pi, "D": 1080 * pi, "E": 1800 * pi}, mp.pi * 1080), 1080 * pi); V["ch-amc14"] = "D"
f06 = lambda x: math.cos(math.radians(3 * x)) ** 3 + math.cos(math.radians(5 * x)) ** 3 - 8 * math.cos(math.radians(4 * x)) ** 3 * math.cos(math.radians(x)) ** 3
c06 = [150, 126, 162, 198, 112.5, 157.5]
assert all(abs(f06(x)) < 1e-12 for x in c06)
grid = [100 + k / 1000 for k in range(1, 100000)]
near0 = sorted({round(x, 1) for x in grid if abs(f06(x)) < 1e-6})
assert {round(x) for x in near0} <= {round(c) for c in c06} | {112, 113, 157, 158}
V["ch-aime06"] = int(sum(c06)); assert V["ch-aime06"] == 906
def fails(xd):
    s_, c_ = math.sin(math.radians(xd)) ** 2, math.cos(math.radians(xd)) ** 2; m_ = math.sin(math.radians(xd)) * math.cos(math.radians(xd))
    a = sorted((s_, c_, m_)); return a[2] >= a[0] + a[1]
p03 = sum(1 for i in range(900000) if fails((i + 0.5) / 10000)) / 900000
assert abs(p03 - math.degrees(math.atan(2)) / 90) < 1e-5; V["ch-aime03"] = 2 + 90
x09 = mp.findroot(lambda x: 6 * mp.atan(x) + 4 * mp.atan(3 * x) - mp.pi, (mp.mpf("0.01"), mp.mpf(1)), solver="bisect")
assert near(x09 ** 2, (15 - 8 * mp.sqrt(3)) / 33); V["ch-arml09"] = (15 - 8 * S(3)) / 33
def term(k):
    a = mp.mpf(2) ** k
    return mp.acos((2 * a * a - 6 * a + 5) / mp.sqrt((a * a - 4 * a + 5) * (4 * a * a - 8 * a + 5)))
assert near(mp.fsum(term(k) for k in range(1, 21)), mp.pi / 2 - mp.atan(1 / (mp.mpf(2) ** 21 - 2)), mp.mpf(10) ** -12)   # the partial sums
S20 = mp.fsum(term(k) for k in range(1, 90))
assert near(S20, mp.pi / 2, mp.mpf(10) ** -12) and int(mp.floor(100 * S20)) == 157; V["ch-bmt20"] = 157

# c-sinC: the angles in (0, 180) degrees with sine 1/2 are exactly 30 and 150; both occur in triangles
dg = lambda x: mp.mpf(x) * mp.pi / 180
assert [a for a in range(1, 180) if near(mp.sin(dg(a)), mp.mpf(1) / 2, 1e-20)] == [30, 150]
assert 30 + 60 + 90 == 180 == 150 + 15 + 15 and not near(mp.sin(dg(-30)), mp.mpf(1) / 2, 1e-6)
assert near(mp.asin(mp.mpf(1) / 2), dg(30))
V["c-sinC"] = "B"

finish("algebra-2/A2.19", V, LETTER)
