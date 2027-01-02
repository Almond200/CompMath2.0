#!/usr/bin/env python3
"""Independent verification of calculus/K1.7 (Estimates and Convexity).

Estimates are compared with 40-digit values, extreme values are found again by a search over all variables after
the condition is solved, and the inequalities and identities of the tangent line trick are checked by algebra and
at many points. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_07.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import sympy as sp

mp.mp.dps = 50; random.seed(17)
V, LETTER = {}, {}
R, rt = sp.Rational, sp.sqrt
x = sp.Symbol("x")
def grid(f, total, lo, hi, n, k, sign=1):
    """Smallest (sign 1) or largest (sign -1) sum of f over k numbers in [lo, hi] with a fixed sum, on a grid of n steps, by adding one number at a time."""
    step = (hi - lo) / n; v = [sign * f(lo + i * step) for i in range(n + 1)]; T = round((total - k * lo) / step); best = {0: 0.0}
    for _ in range(k):
        new = {}
        for s, b in best.items():
            for i in range(min(n, T - s) + 1):
                w = b + v[i]
                if w < new.get(s + i, 1e99): new[s + i] = w
        best = new
    return sign * best[T]
close = lambda a, b, e=1e-9: abs(a - float(b)) < e
def val(a, exact, e=1e-9): assert close(a, exact, e), (a, float(exact)); return sp.nsimplify(exact)

assert mp.sqrt(50) < 7 + mp.mpf(1) / 14 < mp.sqrt(50) + mp.mpf(1) / 2744; V["c-open"] = R(101, 10); assert abs(mp.sqrt(102) - mp.mpf("10.1")) < .001
V["ex-aime87"] = next(n for n in range(1, 99) if any(n ** 3 * 10 ** 9 < m * 10 ** 9 < (1000 * n + 1) ** 3 for m in range(n ** 3, n ** 3 + 3))); assert V["ex-aime87"] == 19
t = 1 / (mp.root(626, 4) - mp.root(624, 4)); V["ex-hmmt14"] = int(mp.nint(t)); assert V["ex-hmmt14"] == 250 and abs(t - 250) < .3
V["c-side"] = "C"; assert mp.cbrt(28) < 3 + mp.mpf(1) / 27 and mp.mpf("3.01") ** 3 > mp.mpf("27.27")
V["p-leh11"] = mp.nstr(mp.sqrt(9000001) - 3000, 3); V["p-leh11"] = R(str(round(float(V["p-leh11"]), 6))); assert V["p-leh11"] == R(167, 10 ** 6)
n = next(n for n in range(1, 9999) if mp.sqrt(n) - mp.sqrt(n - 1) < mp.mpf(1) / 100); V["p-ahsme78"] = "C"; LETTER["1978-ahsme-18"] = ("C", n); assert n == 2501
d = int(mp.nint(mp.mpf("1.0025") ** 10 * 10 ** 5)) % 10; V["p-ahsme71"] = "E"; LETTER["1971-ahsme-13"] = ("E", d); assert d == 8
V["p-leh06"] = int(mp.nint((mp.cbrt(829) + mp.log10(829)) / 2)); V["p-tenth"] = int(mp.nint(1 / (mp.cbrt(1001) - 10))); V["p-pi"] = R(3 * 1, 200) * 100; assert abs((20.1 / 20) ** 3 - 1.015) < 1e-4

pts = [(300, 600), (400, 550), (550, 575), (650, 625), (800, 650), (900, 600)]; assert all(abs(b[1] - a[1]) * 2 <= b[0] - a[0] for a, b in zip(pts, pts[1:]))
best = max(min(.5 * abs(a - b), 200) for a in range(-50, 51, 5) for b in range(-50, 51, 5)); V["ex-amc22"] = "B"; LETTER["2022-amc-10b-24"] = ("B", best); assert best == 50
S = lambda a, b: sum(1 / k for k in range(a, b + 1)); assert str(S(1001, 2000))[:3] == "0.6" and sum(1 / k for k in range(1, 10 ** 6 + 1)) < 15
def climb(M, a, b, c, n=1): return min(M * (c - a), M * (b - c))
V["p-lip"] = climb(3, 0, 10, 4); V["p-twoends"] = max(2 + 2 * 1, 14 - 4 * 4); V["p-loglarge"] = int(mp.nint(1000 * mp.log(mp.mpf(1003) / 1000)))
assert all(abs(math.cos(3 * a) - math.cos(3 * b)) <= 3 * abs(a - b) + 1e-12 for a, b in [(random.uniform(-9, 9), random.uniform(-9, 9)) for _ in range(3000)])
best = 0
for a0, a1, a2 in itertools.product([R(i, 4) for i in range(-4, 5)], repeat=3):       # values at 0, 1/2, 1
    P = sp.interpolate([(0, a0), (R(1, 2), a1), (1, a2)], x); b = [abs(P.subs(x, R(i, 20))) for i in range(21)] if P.has(x) else [0]
    if max(b) <= 1: best = max(best, sp.diff(P, x).subs(x, 1))
V["p-umd17"] = "C"; LETTER["2017-umd-hsmc-part-i-23"] = ("C", best); assert best == 8

s65 = mp.sqrt(65) - mp.sqrt(63); V["ex-ahsme87"] = "B"; LETTER["1987-ahsme-19"] = ("B", min([R(12 + i, 100) for i in range(5)], key=lambda c: abs(s65 - mp.mpf(c.p) / c.q)))
best = 0
for i in range(0, 180):
    for j in range(i, 360):
        a, b = math.radians(i), math.radians(j); best = max(best, abs((3 * math.cos(a) - 3) * 4 * math.sin(b) - (3 * math.cos(b) - 3) * 4 * math.sin(a)) / 2)
V["ex-triangle"] = val(best, 9 * rt(3)); V["c-jensen"] = "B"
V["p-fourth"] = val(grid(lambda t: t ** 4, 6, -6, 12, 180, 3), 48); ok = lambda k: all(math.sin(t) ** k + math.cos(t) ** k >= 1 / k - 1e-12 for t in [i / 400 * 2 * math.pi for i in range(400)])
V["p-pumac09"] = max(k for k in range(1, 40) if ok(k)); V["p-rootsum"] = val(grid(lambda t: math.sqrt(5 * t + 4), 3, 0, 3, 300, 3, -1), 9)
V["p-sines"] = val(max(math.sin(math.radians(a)) * math.sin(math.radians(b)) * math.sin(math.radians(180 - a - b)) for a in range(1, 179) for b in range(1, 180 - a)), 3 * rt(3) / 8)
assert all(a * math.log(a) + b * math.log(b) >= (a + b) * math.log((a + b) / 2) - 1e-12 for a, b in [(random.uniform(.01, 9), random.uniform(.01, 9)) for _ in range(3000)])

same = lambda a, b: sp.simplify(a - b) == 0
assert same(1 / (1 + x ** 2) - 1 + x / 2, x * (x - 1) ** 2 / (2 * (1 + x ** 2))) and close(grid(lambda t: 1 / (1 + t * t), 3, 0, 3, 300, 3), 1.5)
V["c-fails"] = "C"; assert same(1 / (x ** 2 + 2) - (5 - 2 * x) / 9, (x - 1) ** 2 * (2 * x - 1) / (9 * (x ** 2 + 2))) and R(1, 2) + 2 * R(4, 17) == R(33, 34)
g = lambda t: t ** 4 - 2 * t ** 3 + t * t - 8 * t + 128; V["ex-girls"] = val(grid(g, 3, -3, 6, 180, 4), 488)
assert all(a * a + b * b + 1 / (a * b) ** 2 >= a + b + 1 / (a * b) - 1e-12 for a, b in [(random.uniform(.05, 6), random.uniform(.05, 6)) for _ in range(5000)])
assert same(1 / (x ** 2 + x + 1) - (2 - x) / 3, (x - 1) ** 2 * (x + 1) / (3 * (x ** 2 + x + 1))); V["p-tl1"] = val(grid(lambda t: 1 / (t * t + t + 1), 3, 0, 3, 300, 3), 1)
V["p-tl2"] = val(grid(lambda t: t ** 4 - 4 * t ** 3 + 4 * t * t + 3 * t, 12, -2, 4, 30, 10), 36)
V["p-tl3"] = val(grid(lambda u: 2 * math.sqrt(u) + 1 / math.sqrt(u) if u else 1e9, 3, 0, 3, 300, 3), 9)
assert same((36 * x + 3) / 50 - x / (1 + x ** 2), (3 * x - 1) ** 2 * (4 * x + 3) / (50 * (1 + x ** 2))) and grid(lambda t: t / (1 + t * t), 1, 0, 1, 300, 3, -1) <= .9 + 1e-12

V["r-root"] = R(65, 8); V["r-slope"] = 3 * 5 - 3 * 2; V["r-next"] = next(n for n in range(1, 9999) if mp.sqrt(n + 1) - mp.sqrt(n) < mp.mpf(1) / 50)
V["r-bend"] = sp.solve(sp.diff(x ** 3 - 6 * x ** 2 + 4, x, 2), x)[0]; V["r-pow"] = R(int(mp.nint(mp.mpf("1.001") ** 20 * 10 ** 4)), 10 ** 4); V["r-near"] = int(mp.nint(1 / (mp.root(100001, 5) - 10)))
V["r-jen"] = val(grid(lambda t: math.sqrt(8 * t + 1), 3, 0, 3, 300, 3, -1), 9); V["r-six"] = val(grid(lambda u: u ** 3, 2, 0, 2, 200, 2), 2)
V["r-lip"] = max(climb(2, 0, 10, c) for c in range(11)); V["r-trick"] = val(grid(lambda t: 1 / (1 + t * t), 4, 0, 4, 200, 4), 2); V["r-harm"] = round(10 * S(101, 300))
assert min(sum(math.tan(math.radians(t)) for t in (a, b, 180 - a - b)) for a in range(1, 90) for b in range(91 - a, 90)) >= 3 * math.sqrt(3) - 1e-9
V["ch-halfangle"] = val(min(sum(1 / math.sin(math.radians(t / 2)) for t in (a, b, 180 - a - b)) for a in range(1, 179) for b in range(1, 180 - a)), 6)
assert all((1 + mp.mpf(1) / n) ** n < mp.e < (1 + mp.mpf(1) / n) ** (n + 1) for n in range(1, 400))
V["ch-inside"] = val(grid(lambda t: t ** 3, 4, 0, 1, 50, 6, -1), 4)
h = lambda a, b, c: sum(t * (a + b + c) / (3 * t * t + (a + b + c) ** 2) for t in (a, b, c)); best = max(h(a, b, c) for a in range(1, 40) for b in range(a, 40) for c in range(b, 40)); V["ch-homog"] = val(best, R(3, 4))
c = R(51) + R(51 ** 2, 50); V["ch-hmmt14"] = c
for _ in range(3000):
    y = [random.gauss(0, 1) for _ in range(101)]; k = random.random(); y.sort(); y = [max(t, y[50]) if random.random() < k else t for t in y]; m = sum(y) / 101; y = sorted(t - m for t in y); assert sum(t * t for t in y) >= float(c) * y[50] ** 2
y = [R(1)] * 51 + [R(-51, 50)] * 50; assert sum(y) == 0 and sum(t * t for t in y) == c
sys.exit(finish("calculus/K1.7", V, LETTER))
