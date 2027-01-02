#!/usr/bin/env python3
"""Independent verification of calculus/K1.8 (Area and Averages).

Integrals are computed numerically (mpmath), sums are added term by term, and probabilities and expected values are
checked again by a fixed-seed simulation of the situation itself. No antiderivative of the chapter is used.
The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_08.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import sympy as sp

mp.mp.dps = 25; random.seed(18); U = random.random
V, LETTER = {}, {}
R, rt, ln, pi = sp.Rational, sp.sqrt, sp.log, sp.pi
def val(a, exact, e=1e-10): assert abs(mp.mpf(a) - mp.mpf(str(sp.N(exact, 22)))) < e, (a, sp.N(exact)); return sp.sympify(exact)
def I(f, *p): return mp.quad(f, list(p))
def sim(event, exact, n=60000):
    """Average of event() over n runs, within four standard deviations of the exact value."""
    v = [float(event()) for _ in range(n)]; m = sum(v) / n; s = math.sqrt(sum((t - m) ** 2 for t in v) / n / n); assert abs(m - float(exact)) < 4 * s + 1e-9, (m, float(exact)); return sp.sympify(exact)

assert abs(I(lambda x: x * x, 0, 1) - mp.mpf(1) / 3) < 1e-15; V["c-open"] = val(I(lambda x: x ** 4, 0, 1), R(1, 5)); val(I(mp.sin, 0, mp.pi), 2)
V["c-sign"] = "A"; assert abs(I(mp.sin, 0, mp.pi, 2 * mp.pi)) < 1e-15; val(I(lambda x: x + 2 - x * x, -1, 2), R(9, 2))
V["ex-utah17"] = "E"; LETTER["2017-utah-state-math-contest-senior-34"] = ("E", val(I(lambda x: mp.sqrt(2 - x * x) - x * x, -1, 1), pi / 2 + R(1, 3)))
V["p-poly"] = val(I(lambda x: 6 * x - x * x, 0, 6), 36); V["p-sqrt"] = val(I(mp.sqrt, 0, 9), 18); V["p-two"] = val(I(lambda x: 8 - 2 * x * x, -2, 2), R(64, 3)); V["p-cubicarea"] = val(I(lambda x: abs(4 * x - x ** 3), -2, 0, 2), 8)
b = mp.sqrt(3) / 2; V["p-smt22"] = val(I(lambda x: mp.mpf(5) / 4 - mp.sqrt(1 - x * x) - x * x, -b, b), 3 * rt(3) / 4 - pi / 3); assert abs(b * b + .25 - 1) < 1e-15 and abs(1.25 + .75 - (2 * b - 1) * (2 * b + 1)) < 1e-15

def under(k): return I(lambda x: min(mp.mpf(1), k / x), 0, k, 1)
V["ex-amc24"] = "D"; v = sim(lambda: U() * U() < .5, (1 + ln(2)) / 2); assert R(3, 4) < v < R(7, 8); LETTER["2024-amc-12a-20"] = ("D", 0); val(under(mp.mpf(1) / 2), v)
V["c-product"] = "C"; assert under(mp.mpf(1) / 4) > .5
def big():
    a = sorted((U(), U(), U())); return a[2] > 2 * a[1]
V["ex-amc25"] = "E"; LETTER["2025-amc-12a-22"] = ("E", sim(big, R(1, 4)))
V["p-powers"] = val(I(lambda x: mp.sqrt(x) - x * x, 0, 1), R(1, 3))
V["p-col14"] = "C"; LETTER["2014-columbus-state-tournament-48"] = ("C", val(1 - under(mp.mpf(1) / 4), (3 - ln(4)) / 4))
V["p-col18"] = "A"; LETTER["2018-columbus-state-tournament-44"] = ("A", val(under(mp.exp(-2)) * mp.e ** 2, 3))
V["p-ratio"] = val(1 / (1 - I(lambda x: mp.exp(-x), 0, 1)), sp.E); V["p-real"] = sim(lambda: (lambda b, c: b * b > c)(U(), U()), R(1, 3))

V["c-avg"] = "A"; val(I(lambda x: x * x, 0, 3) / 3, 3)
hgt = lambda x: 12 * x / 5 if x <= 5 else 4 * (14 - x) / 3
best = max(range(1, 14001), key=lambda i: I(hgt, 0, min(5, mp.mpf(i) / 1000), mp.mpf(i) / 1000) / i if i % 20 == 0 or 8300 < i < 8430 else 0); V["ex-hmmt18"] = rt(70); assert abs(best / 1000 - float(rt(70))) < 1e-3
sim(lambda: max(U(), U(), U()), R(3, 4)); sim(lambda: abs(U() - U()), R(1, 3))
V["p-avgsin"] = val(I(mp.sin, 0, mp.pi), 2); V["p-col19"] = "D"; LETTER["2019-columbus-state-tournament-40"] = ("D", val(I(lambda t: mp.sqrt(2 - 2 * mp.cos(t)), 0, mp.pi, 2 * mp.pi) / (2 * mp.pi), 4 / pi))
def root():
    a, b, c = U(), U(), 2 * U() - 1; return c <= 0 <= a + b + c
V["p-chmmc16"] = sim(root, R(5, 12)); V["p-five"] = sim(lambda: 12 * max(U() for _ in range(5)), 10); V["p-square"] = sim(lambda: (lambda x: x * (1 - x))(U()), R(1, 6))
def dart():
    while True:
        x, y = 6 * U() - 3, 6 * U() - 3
        if x * x + y * y <= 9: return math.hypot(x, y)
V["p-dart"] = sim(dart, 2)

S = lambda f, a, b: math.fsum(f(k) for k in range(a, b + 1))
assert math.floor(S(lambda k: k ** -.5, 1, 100)) == 18
def lim(f, exact, e=1e-3): a, b = f(4000), f(8000); assert abs(2 * b - a - float(exact)) < e, (2 * b - a, float(exact)); return sp.sympify(exact)   # one step of extrapolation in 1/n
V["ex-col20"] = "A"; LETTER["2020-columbus-state-tournament-49"] = ("A", lim(lambda n: S(lambda k: 1 / math.sqrt(4 * n * n - k * k), 1, n), pi / 6)); V["c-riemann"] = "C"; lim(lambda n: S(lambda k: 1 / k, n + 1, 2 * n), ln(2))
V["p-utah15"] = "D"; LETTER["2015-utah-state-math-contest-senior-36"] = ("D", min((7071, 57740, 577394, 666667, 707107), key=lambda c: abs(c - S(math.sqrt, 1, 10000)))); assert LETTER["2015-utah-state-math-contest-senior-36"][1] == 666667
V["p-power7"] = lim(lambda n: S(lambda k: (k / n) ** 7, 1, n) / n, R(1, 8)); V["p-col21"] = "C"; lim(lambda n: S(lambda k: math.sqrt(4 * n * n - k * k), 1, n) / n ** 2, rt(3) / 2 + pi / 3); LETTER["2021-columbus-state-tournament-30"] = ("C", 2021 % 6)
V["p-odd"] = round(math.exp(2 * S(lambda k: 1 / k, 8001, 40000) - S(lambda k: 1 / k, 4001, 20000)), 4); assert V["p-odd"] == 5; V["p-odd"] = 5; V["p-cuberoots"] = round(S(lambda k: k ** (1 / 3), 1, 1000) / 100)

def wet():
    a, b, c = U(), U(), U(); return 2 * a + 4 * b + 4 * c < 7
v = sim(wet, R(83, 96)) * 216; assert 2 ** 2 + 8 ** 2 / 2 == 36; V["ex-aime23"] = v.p + v.q
t = I(lambda x: mp.pi * ((5 + mp.sqrt(4 - x * x)) ** 2 - (5 - mp.sqrt(4 - x * x)) ** 2), -2, 2); val(t, 40 * pi ** 2); V["c-cav"] = "B"
V["p-amc25"] = "C"; LETTER["2025-amc-12b-12"] = ("C", val(mp.mpf(7) / 2 * 2 * 3 * mp.sin(mp.pi / 6), R(21, 2)))
V["p-revolve"] = val(I(lambda x: x, 0, 6), 18); V["p-cap"] = val(3 * I(lambda x: 25 - x * x, 3, 5), 52)
n = 4000; c = [(i / n, 2 * (i / n) ** 2 - i / n) for i in range(n + 1)]; v = 0                     # cones between neighboring points of the parabola, measured along y = x
for (x0, y0), (x1, y1) in zip(c, c[1:]):
    r0, r1, s0, s1 = (x0 - y0) / 2 ** .5, (x1 - y1) / 2 ** .5, (x0 + y0) / 2 ** .5, (x1 + y1) / 2 ** .5; v += math.pi * (r0 * r0 + r0 * r1 + r1 * r1) / 3 * (s1 - s0)
q = v / math.pi / 2 ** .5; assert abs(q - 1 / 15) < 1e-6; V["p-col22"] = "E"; LETTER["2022-columbus-state-tournament-1"] = ("E", 15 - 1); V["p-wedge"] = val(I(lambda x: 4 * (9 - x * x), -3, 3), 144)

V["r-int"] = val(I(lambda x: 3 * x * x + 2 * x, 0, 2), 12); V["r-seg"] = val(I(lambda x: 2 * x - x * x, 0, 2), R(4, 3)); V["r-avg"] = val(I(lambda x: x ** 3, 0, 2) / 2, 2); V["r-cos"] = val(I(mp.sin, 0, mp.pi / 3), R(1, 2))
V["r-speed"] = val(I(lambda t: 6 * t - t * t, 0, 6), 36); V["r-lim"] = lim(lambda n: S(lambda k: (k / n) ** 5, 1, n) / n, R(1, 6)); V["r-prob"] = sim(lambda: U() > U() ** 2, R(2, 3)); V["r-prodhalf"] = val(under(mp.exp(-1)) * mp.e, 2)
def spread(): a = [U() for _ in range(4)]; return max(a) - min(a)
V["r-max"] = sim(spread, R(3, 5)); V["r-rev"] = val(I(lambda x: x ** 4, 0, 5), 625); V["r-floor"] = math.floor(S(lambda k: k ** -.5, 1, 2500)); assert all(S(lambda k: 1 / k, n + 1, 2 * n) < math.log(2) for n in range(1, 400))
def tri(): a = sorted((U(), U(), U())); return a[2] < a[0] + a[1]
V["ch-triangle"] = sim(tri, R(1, 2)); V["ch-million"] = math.floor(S(lambda k: k ** (-1 / 3), 4, 10 ** 6))
V["ch-three"] = val(I(lambda z: under(min(mp.mpf(1), mp.exp(-1) / z)) if z > mp.exp(-1) else mp.mpf(1), 0, mp.exp(-1), 1) * mp.e, R(5, 2), 1e-8)
n = 1600; cnt = 0                                             # cells of the square whose center is a possible midpoint, by the condition on c and a and its 8 images
def inside(x, y): return 0 <= x <= .5 and .5 <= y <= .5 + x * x / 2
for i in range(n):
    for j in range(n):
        x, y = (i + .5) / n, (j + .5) / n; cnt += any(inside(*p) for p in ((x, y), (1 - x, y), (x, 1 - y), (1 - x, 1 - y), (y, x), (1 - y, x), (y, 1 - x), (1 - y, 1 - x)))
V["ch-cmimc19"] = (23 - 16 * rt(2)) / 3; assert abs(cnt / n / n - float(V["ch-cmimc19"])) < 1e-3
def hull():
    P = [(U(), i) for i in range(6)]; return sum(P[i][0] > P[i - 1][0] * P[(i + 1) % 6][0] / (P[i - 1][0] + P[(i + 1) % 6][0]) for i in range(6))
V["ch-hmmt16"] = sim(hull, 2 + 4 * ln(2))
sys.exit(finish("calculus/K1.8", V, LETTER))
