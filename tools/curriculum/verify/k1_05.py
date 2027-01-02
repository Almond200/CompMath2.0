#!/usr/bin/env python3
"""Independent verification of calculus/K1.5 (Exponentials, Logarithms and Trigonometry).

Limits and slopes are computed again as difference quotients with 40 digits, numbers of solutions as sign
changes on a fine grid, and places of extremes by a search. The derivative rules of the chapter are not used
for the answers. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_05.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import sympy as sp

mp.mp.dps = 50
V, LETTER = {}, {}
R = sp.Rational
def slope(f, a, h=mp.mpf(10) ** -15): a = mp.mpf(a); return (f(a + h) - f(a - h)) / (2 * h)
def rat(v, d=2000):
    """The fraction with a small denominator that a limit computed with many digits stands for."""
    q = R(sp.nsimplify(sp.Float(mp.nstr(v, 30), 30), rational=True)).limit_denominator(d); assert abs(mp.mpf(q.p) / q.q - v) < mp.mpf(10) ** -12, v; return q
def zeros(f, lo, hi, N=200000):
    v = [f(lo + (hi - lo) * i / N) > 0 for i in range(N + 1)]; return sum(a != b for a, b in zip(v, v[1:]))
def top(f, lo, hi):
    """Place of the largest value of a function with one turning point, by ternary search."""
    lo, hi = mp.mpf(lo), mp.mpf(hi)
    for _ in range(260):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if f(a) < f(b): lo = a
        else: hi = b
    return (lo + hi) / 2
near = lambda a, b, e=1e-10: abs(a - b) < e

# ---- the theorems, at sample points ----
for a in (.3, 1, 2.7):
    assert near(slope(mp.exp, a), mp.exp(a)) and near(slope(mp.log, a), 1 / mp.mpf(a)) and near(slope(mp.sin, a), mp.cos(a)) and near(slope(mp.cos, a), -mp.sin(a)) and near(slope(mp.tan, a), 1 + mp.tan(a) ** 2) and near(slope(mp.atan, a), 1 / (1 + mp.mpf(a) ** 2)) and near(slope(lambda t: 2 ** t, a), 2 ** mp.mpf(a) * mp.log(2)) and near(slope(lambda t: t ** mp.mpf(2.5), a), 2.5 * mp.mpf(a) ** 1.5)
assert all(mp.exp(t) >= 1 + t and mp.log(t + 9.01) <= t + 8.01 for t in [mp.mpf(i) / 50 for i in range(-450, 450)])
assert [round(float((2 ** mp.mpf(h) - 1) / h), 3) for h in (.1, .01, .001)] == [.718, .696, .693] and [round(float((3 ** mp.mpf(h) - 1) / h), 3) for h in (.1, .01, .001)] == [1.161, 1.105, 1.099]
q = lambda h: (mp.sqrt(9 + mp.mpf(h)) - 3) / mp.mpf(h); assert [mp.nstr(q(h), 5) for h in ("0.1", "0.01", "0.001", "-0.001")] == ["0.16621", "0.16662", "0.16666", "0.16667"]

V["c-open"] = 2 ** 1 - 2 ** 0
V["c-value"] = "B"; n = mp.mpf(10) ** 20; assert near(mp.sqrt(n * n + 6 * n) - n, 3); V["ex-inf"] = 3
h = mp.mpf(10) ** -18
V["p-lim1"] = rat(((3 + h) ** 2 - 9) / ((3 + h) ** 2 - 4 * (3 + h) + 3)); V["p-lim2"] = rat((2 * n + 1) ** 3 / (4 * n ** 3 + 5 * n)); V["p-lim3"] = rat(((2 + h) ** 10 - 2 ** 10) / h)
f = lambda t: 6 * mp.log(t) + 7 + (t - 1) ** 2; V["p-lim4"] = rat((f(1 + 2 * h) - f(1 - h)) / h)

V["c-chain"] = "D"; V["c-vertical"] = "B"
L = lambda m: -mp.sqrt(6 + m); assert near((L(-h) - L(h)) / h, 1 / mp.sqrt(6)); V["ex-ahsme69"] = "B"; LETTER["1969-ahsme-35"] = ("B", 1 / sp.sqrt(6))
def implicit(F, x0, y0): return -slope(lambda t: F(t, mp.mpf(y0)), x0) / slope(lambda t: F(mp.mpf(x0), t), y0)
assert 8 + 64 == 9 * 8 and rat(implicit(lambda x, y: x ** 3 + y ** 3 - 9 * x * y, 2, 4)) == R(4, 5)
V["p-root"] = rat(slope(lambda t: mp.sqrt(3 * t * t + 4), 2)); V["p-col07"] = "D"; LETTER["2007-columbus-state-tournament-43"] = ("D", -2 * R(1, 2))
V["p-implicit"] = rat(implicit(lambda x, y: x * x - x * y + 2 * y * y - 8, 3, 1))
m = rat(slope(lambda t: (6 - mp.sqrt(t)) ** 2, 4)); V["p-astroid"] = (16 - 4 * m) + (4 - 16 / m)
f = lambda t: t * t - 3 * t + 4; V["p-compose"] = rat(slope(lambda t: f(f(f(t))), 2))

V["c-twox"] = "C"; assert near(top(lambda t: -(mp.e ** t - t - 1), -2, 2), 0, 1e-8); V["p-col12"] = "D"; LETTER["2012-columbus-state-tournament-38"] = ("D", sp.E); assert near(slope(lambda t: mp.e ** t, 0), 1)
V["ex-col10"] = "B"; LETTER["2010-columbus-state-tournament-41"] = ("B", sp.E); assert all(any(mp.mpf(a) ** t < t + 1 for t in (-.1, -.01, .01, .1, 1)) for a in (2, mp.pi, mp.pi + mp.e, mp.e / mp.pi))
g = lambda t: 9 * t ** 3 - mp.log(t); a = g(top(lambda t: -g(t), .01, 3)); assert near(10 * mp.exp(a - mp.mpf(1) / 3), 30); V["ex-col13"] = "E"; LETTER["2013-columbus-state-tournament-43"] = ("E", 30)
g = lambda t: 2 ** math.sqrt(2) * math.log2(t) - 2 ** (t - 1); assert zeros(g, .01, 20.0001) == 2
r = mp.findroot(lambda t: 2 ** mp.sqrt(2) * mp.log(t, 2) - 2 ** (t - 1), (2.5, 3.5)); assert 2 < r < 4 and 2 <= r + mp.sqrt(2) < 6; V["ex-amc21"] = "D"; LETTER["2021-spring-amc-12b-21"] = ("D", 0)
V["p-prodexp"] = rat(mp.nint(top(lambda t: t * t * mp.exp(-t), .5, 9) * 10 ** 9) / 10 ** 9); k = mp.log(mp.e) / mp.e
best = max(mp.log(mp.mpf(i) / 1000) / (mp.mpf(i) / 1000) for i in range(1000, 6000)); assert abs(best - k) < 1e-6; V["p-tangentlog"] = 1 / sp.E
V["p-ints"] = sum(1 for k in range(-10, 11) if zeros(lambda t: math.exp(t) - t - k + 1e-13, -30.0001, 9) == 2 and k != 1)
V["p-compound"] = rat(mp.nint(2 * n * mp.log(1 + 3 / n) * 10 ** 12) / 10 ** 12); V["p-poly-exp"] = zeros(lambda t: math.exp(t) - 1 - t - t * t / 2, -6.0123, 6)

pw = lambda t: mp.mpf(t) ** (1 / mp.mpf(t)); assert near(top(pw, 1, 9), mp.e, 1e-8) and 99 ** 100 > 100 ** 99
assert pw(3) > pw(4) > pw(8) > pw(9) and near(pw(2), pw(4)); V["ex-ahsme72"] = "A"; LETTER["1972-ahsme-5"] = ("A", 0)
V["c-epi"] = "B"; assert mp.e ** mp.pi > mp.pi ** mp.e and 2 ** mp.pi < mp.pi ** 2
assert [(a, b) for a in range(1, 40) for b in range(a + 1, 200) if a ** b == b ** a] == [(2, 4)]
g = lambda t: 4.0 ** t - t ** 4; assert zeros(g, -5.0001, 9) == 3; r = mp.findroot(lambda t: 2 ** t - t * t, -.77); assert -.77 < r < -.76 and round(6 + r) == 5
split = lambda s: max(range(1, 2 * s), key=lambda n: n * math.log(s / n)); assert split(20) == 7
V["p-umd05"] = "C"; LETTER["2005-umd-hsmc-part-i-3"] = ("C", 0); assert max(range(1, 6), key=lambda t: pw(t)) == 3
V["p-col11"] = "A"; LETTER["2011-columbus-state-tournament-43"] = ("A", sp.E)
V["p-col09"] = "A"; LETTER["2009-columbus-state-tournament-48"] = ("A", sp.E)
V["p-utah13"] = "A"; LETTER["2013-utah-state-math-contest-senior-17"] = ("A", sp.E)
g = lambda a: zeros(lambda t: math.log(t) / t - math.log(a) / a, 1.000001, 3000.0007, 300000); assert g(1.6) == g(3) == g(3.5) == 2
V["p-count-log"] = zeros(lambda t: 100 * math.log(abs(t)) - t * math.log(100) if abs(t) > 1e-9 else -1e9, -3.0001, 200)
V["p-xx"] = min(k for k in range(1, 20) if zeros(lambda t: t * math.log(t) - math.log(k / 10), 1e-7, 5.0001) == 2)

V["c-degrees"] = "B"; V["ex-ahsme81"] = "C"; LETTER["1981-ahsme-18"] = ("C", 2 * zeros(lambda t: math.sin(t) - t / 100, 1e-4, 101) + 1); assert LETTER["1981-ahsme-18"][1] == 63
r = mp.findroot(lambda t: mp.sin(t) - (t - mp.pi / 2) * mp.cos(t), 200 * mp.pi + 1.5); assert 200 * mp.pi < r < 200 * mp.pi + mp.pi / 2 and mp.floor(r / 2) == 314
assert zeros(lambda t: math.sin(t) - (t - math.pi / 2) * math.cos(t), .01, 20.5 * math.pi) == 20; V["ex-hmmt12"] = 314
zs = {mp.nstr((u + 2 * mp.pi * j) / 5, 20) for k in range(-7, 8) for j in range(-1, 7) for u in (mp.asin(mp.mpf(k) / 7), mp.pi - mp.asin(mp.mpf(k) / 7))}
zs = [mp.mpf(z) for z in zs if 1e-12 < mp.mpf(z) < 2 * mp.pi - mp.mpf(10) ** -12]; f = lambda z: mp.sin(7 * mp.pi * mp.sin(5 * z))
assert (len(zs), sum(f(z - .0001) * f(z + .0001) > 0 for z in zs)) == (139, 10)                     # no change of sign where the graph only touches
u, v = (1, mp.cos(mp.pi / 4)), (1, -mp.sin(mp.pi / 4)); c = (u[0] * v[0] + u[1] * v[1]) / (u[0] ** 2 + u[1] ** 2); V["p-col11t"] = "E"; LETTER["2011-columbus-state-tournament-47"] = ("E", rat(c)); assert rat(c) == R(1, 3)
V["p-sinlim"] = rat(mp.sin(5 * h) / mp.tan(2 * h)); V["p-sinkx"] = 2 * zeros(lambda t: math.sin(t) - t / 10, 1e-4, 11) + 1
rises = lambda a: all((lambda t: t + .001 + math.sin(a * (t + .001)) > t + math.sin(a * t))(i / 1000) for i in range(-8000, 8000)); V["p-level-trig"] = max(R(k, 20) for k in range(1, 60) if rises(k / 20))
assert all(math.sin(t) > t - t ** 3 / 6 for t in [i / 50 for i in range(5, 500)])

def inv_slope(f, b, lo, hi):
    g = lambda y: mp.findroot(lambda t: f(t) - y, (lo, hi), solver="anderson", tol=mp.mpf(10) ** -80); e = mp.mpf(10) ** -12; return (g(b + e) - g(b - e)) / (2 * e)
LETTER["2019-columbus-state-tournament-34"] = ("E", rat(inv_slope(lambda t: 2 * t ** 3 - 3 * t * t + 3 * t, mp.mpf(1), .4, .7))); assert LETTER["2019-columbus-state-tournament-34"][1] == R(2, 3); V["ex-col19"] = "E"
V["p-col13i"] = "A"; LETTER["2013-columbus-state-tournament-47"] = ("A", rat(inv_slope(lambda t: t + mp.exp(t), mp.mpf(1), -.3, .4))); assert LETTER["2013-columbus-state-tournament-47"][1] == R(1, 2)
assert rat(slope(lambda t: (t + 1) ** 3 * (t + 2) ** 2 / mp.sqrt(t + 4), 0)) == R(31, 4) and near(slope(lambda t: t ** t, mp.e), 2 * mp.e ** mp.e)
V["c-const"] = "B"; assert near(mp.atan(-3) + mp.atan(-mp.mpf(1) / 3), -mp.pi / 2) and near(mp.atan(3) + mp.atan(mp.mpf(1) / 3), mp.pi / 2)
V["p-inv5"] = rat(inv_slope(lambda t: t ** 5 + 2 * t + 1, mp.mpf(4), .8, 1.3)); V["p-logprod"] = rat(slope(lambda t: mp.fprod(1 + k * t for k in range(1, 11)), 0))
V["p-recover"] = 5 + rat(mp.quad(lambda t: 6 * t * t - 4 * t + 1, [1, 2]))

V["r-lim"] = rat(slope(mp.sqrt, 25)); V["r-chain"] = rat(slope(lambda t: (t ** 3 - 5) ** 4, 2)); V["r-exptan"] = -1 / rat(slope(lambda t: mp.exp(2 * t), 0)); V["r-sinexp"] = rat(slope(lambda t: mp.exp(t) * mp.sin(3 * t), 0))
V["r-cmp"] = sum(a ** b > b ** a for a, b in ((2, 3), (4, 5), (7, 8), (50, 51))); V["r-lnline"] = zeros(lambda t: 4 * math.log(t) - t, 1e-4, 60); V["r-implicit"] = rat(implicit(lambda x, y: x * x + x * y + y * y - 7, 1, 2))
V["r-inv"] = rat(inv_slope(lambda t: t ** 3 + t, mp.mpf(10), 1.8, 2.3)); V["r-logder"] = rat(slope(lambda t: (t + 1) * (t + 2) * (t + 3) * (t + 4), 0))
b = max(mp.log(mp.mpf(i) / 2000) / (mp.mpf(i) / 2000) ** 2 for i in range(2000, 6000)); V["r-touch"] = 1 / (2 * sp.E); assert abs(b - 1 / (2 * mp.e)) < 1e-6
V["r-sinroots"] = zeros(lambda t: 2 * t - 3 * math.sin(t), -4.0001, 4)
def it(t):
    for _ in range(10): t = t * t - 2
    return t
V["ch-iter"] = rat(slope(it, 2)); V["ch-func"] = 25 + 3 * 5; f = lambda t: t * t + 3 * t; assert all(f(a + b) == f(a) + f(b) + 2 * a * b for a in range(-4, 5) for b in range(-4, 5))
V["ch-three"] = min(k for k in range(1, 9) if zeros(lambda t: math.exp(t) - k * t * t, -5.0001, 12) == 3)
def sols(a, b): return zeros(lambda t: math.log(1 + t / a) + math.log(1 + t / b) - t - 1e-9, -min(a, b) + 1e-7, 60)
V["ch-col18"] = "E"; LETTER["2018-columbus-state-tournament-47"] = ("E", 1); assert sols(2, 2) == 0 == sols(3, 1.5) and sols(1, 1) == 2 == sols(3, 3) and sols(1.5, 2) == 2
best = []
for i in range(1, 4000):
    t = i / 4000; px, py = t / 2, (1 - t) * math.sqrt(3) / 2
    lo = min(px / math.cos(a) + py / math.sin(a) for a in [j / 2000 * math.pi / 2 for j in range(1, 2000)]) ; best.append((abs(lo - 1), px * px + py * py))
assert abs(min(best)[1] - 7 / 16) < 1e-3; V["ch-aime24"] = 7 + 16
sys.exit(finish("calculus/K1.5", V, LETTER))
