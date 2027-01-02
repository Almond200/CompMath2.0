#!/usr/bin/env python3
"""Independent verification of the Calculus Review set (js/data/curriculum/calculus/review.js). Each answer is
recomputed by a scan, numerical integration, numerical roots or a fixed-seed simulation, not by the route of the
printed solution; then common.finish compares the file and the live keys.

usage: python3 tools/curriculum/verify/k1_review.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import numpy as np
import sympy as sp

random.seed(25); R, rt, pi = sp.Rational, sp.sqrt, sp.pi
V, LETTER = {}, {}
def grid(f, a, b, n=400001):
    x = np.linspace(a, b, n); y = f(x); return x, y
def low(f, a, b): x, y = grid(f, a, b); i = int(np.argmin(y)); return float(x[i]), float(y[i])
def near(v, exact, e=1e-6): assert abs(float(v) - float(exact)) < e, (float(v), float(exact)); return sp.sympify(exact)

V["rv-cmimc16"] = near(low(lambda a: a + 8 * a / (a - 18), 18.5, 200)[1], 50)                 # b from 18/a + 8/b = 1
V["rv-tele"] = near(mp.exp(mp.quad(lambda x: sum(1 / (x + k) for k in range(1, 10)), [0, 1])), 10)
V["rv-ahsme65"] = "B"; LETTER["1965-ahsme-34"] = ("B", near(low(lambda x: (4 * x * x + 8 * x + 13) / (6 * (1 + x)), 0, 100)[1], 2))
r = sorted(np.roots([64, -144, 92, -15]).real); assert abs(r[0] + r[2] - 2 * r[1]) < 1e-9; V["rv-ahsme67"] = "B"; LETTER["1967-ahsme-35"] = ("B", near(r[2] - r[0], 1))
best = min((1 + a) * (1 + b) * (1 + 64 / a / b) for a in np.linspace(.5, 20, 391) for b in np.linspace(.5, 20, 391)); V["rv-smt12g"] = -near(best, 125)
V["rv-leh02"] = near(low(lambda y: (y * y + 9 / y ** 2) / (3 / y - y), .01, 1.73)[1], 2 * rt(6))
def cut(m): a, b = sorted(np.roots([1, -m, m - 2]).real); return mp.quad(lambda x: 2 + m * (x - 1) - x * x, [a, b])
V["rv-line"] = near(min(cut(m / 20) for m in range(-60, 141)), R(4, 3))
X = np.linspace(-60, 60, 24001); ok = [A for A in np.arange(0, 4, .01) if np.all(6 * X + A * (X - 1) ** 2 >= -1e-9)]; V["rv-hmmt23"] = near(9 + min(ok), R(21, 2))
q = np.roots([1, 0, -3, 1]); V["rv-prodder"] = near(np.prod(3 * q ** 2 - 3).real, -81)
V["rv-aime83"] = near(low(lambda x: 9 * x * np.sin(x) + 4 / (x * np.sin(x)), .05, 3.1)[1], 12); V["rv-cubic"] = near(mp.quad(lambda x: abs(x ** 3 - 3 * x + 2), [-2, 1]), R(27, 4))
assert max(abs(q)) < 2 and max(abs(q.imag)) < 1e-9; V["rv-powersums"] = near(sum((t / 2) ** k for t in q.real for k in range(900)), 6)
V["rv-leh26"] = round(low(lambda x: -abs(np.sqrt(x * x + 4 * x + 8) - np.sqrt(x * x + 2 * x + 10)), -500, 500)[0], 1); assert V["rv-leh26"] == -4; V["rv-leh26"] = -4
V["rv-smt23g"] = near(-low(lambda t: -((5 + 4 * np.cos(t)) ** 2 + 7 * 16 * np.sin(t) ** 2) / (2 * (5 + 4 * np.cos(t)) ** 2 + 16 * np.sin(t) ** 2), 0, 2 * math.pi)[1], R(121, 34))
top = max(a + float(np.max(-(a * x ** 4 + x * x + a) / (x ** 3 + x))) for a in np.arange(.51, 6, .01) for x in [np.linspace(.05, 6, 5951)]); V["rv-umd22"] = "D"; LETTER["2022-umd-hsmc-part-i-21"] = ("D", near(top, -R(1, 2)))
V["rv-inverse"] = near(mp.quad(lambda y: mp.findroot(lambda t: t ** 3 + t - y, y / 2), [0, 1, 2]), R(5, 4))
g = np.linspace(.2, 4, 191); V["rv-col20"] = "C"; LETTER["2020-columbus-state-tournament-31"] = ("C", near(min((a + b) ** 3 + (b + 1 / a / b) ** 3 + (a + 1 / a / b) ** 3 for a in g for b in g), 24))
top = max(max((z.real for z in np.roots([1, a, b, c]) if abs(z.imag) < 1e-9), default=0) for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2) for c in (-2, -1, 0, 1, 2)); assert 2.5 <= top < 3; V["rv-ahsme81"] = "D"; LETTER["1981-ahsme-28"] = ("D", 0)
def third(a):                                                   # b > 0 with a b (a + b) = 17
    return (-a * a + np.sqrt(a ** 4 + 68 * a)) / (2 * a)
V["rv-smt14"] = near(low(lambda a: 1 / a + 1 / third(a) + 1 / (a + third(a)), .1, 30)[1], 5 / sp.cbrt(68))
x = sp.symbols("x"); c = sp.symbols("c0:5"); P = sum(c[i] * x ** i for i in range(5)); d = sp.diff(P, x)
S = sp.solve([P.subs(x, 1), P.subs(x, 2) - 3, P.subs(x, 3) - 3, d.subs(x, 2), d.subs(x, 3)], c); P = P.subs(S); V["rv-smt12"] = P.subs(x, 5); assert max(float(P.subs(x, k / 10)) for k in range(-50, 100)) <= 3
V["rv-coin"] = near(mp.quad(lambda p: 120 * p ** 3 * (1 - p) ** 7, [0, 1]), R(1, 11))
for n in range(1, 13):
    z = np.roots([1 / math.factorial(k) for k in range(n, -1, -1)]); assert n == 1 or min(abs(u - v) for i, u in enumerate(z) for v in z[:i]) > .1; assert sum(abs(z.imag) < 1e-8) == n % 2
def chance(c):                                                  # exact areas of the two winning cases
    below = min(max(6 * c - 3, 0), 1); return c * (1 - below) + (1 - c) * below
k = max(range(24001), key=lambda i: chance(i / 24000)); assert k == 13000; V["rv-amc18"] = "B"; LETTER["2018-amc-12a-24"] = ("B", R(13, 24))
def share(r):                                                   # the area of I inside the disk, by strips of constant height
    return 2 * mp.quad(lambda y: max(mp.sqrt(r * r - y * y) - (y ** 4 / 9 + 2015) ** mp.mpf(.25), 0), [0, r / 4, r / 2, .8 * r, .9 * r]) / r ** 2
a, b = share(4000), share(8000); assert a < b < math.pi / 3; near(2 * b - a, pi / 3, 1e-3); V["rv-hmmt15"] = pi / 3
V["rv-smt23"] = near(low(lambda t: 4 * np.cos(t) * np.sin(t) * (3 * np.cos(t) ** 2 + 10 * np.cos(t) * np.sin(t) + 6 * np.sin(t) ** 2) / (np.cos(t) ** 4 + 4 * np.sin(t) ** 4), 0, math.pi)[1], -1)
sys.exit(finish("calculus/review", V, LETTER))
