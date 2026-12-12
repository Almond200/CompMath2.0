#!/usr/bin/env python3
"""Independent verification of the Algebra II Review (js/data/curriculum/algebra-2/review.js).
Each answer is recomputed without the written solution's shortcuts: by solving numerically or exactly,
by exhaustive search, or by iterating a recurrence; then the file's answers and the live keys are
compared (common.finish). A multiple-choice answer is checked against the value of its choice.

usage: python3 tools/curriculum/verify/a2_review.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import numpy as np
import sympy as sp

mp.mp.dps = 40
V, LETTER = {}, {}
x = sp.symbols("x")

# Columbus 2009: maximize x - y over a fine grid of y, with tan x = 3 tan y.
ys = np.linspace(0, math.pi / 2 - 1e-6, 200001)
best = float(np.max(np.arctan(3 * np.tan(ys)) - ys))
assert abs(best - math.pi / 6) < 1e-9
V["rv-columbus09"] = sp.pi / 6; LETTER["2009-columbus-state-tournament-39"] = ("A", sp.pi / 6)

# GMY 2023: the product of log_x(2x) at x = 2^2, ..., 2^11, numerically.
V["rv-gmy23"] = sp.nsimplify(float(mp.fprod(mp.log(2 * 2**k) / mp.log(2**k) for k in range(2, 12))))

# UMD 1999: compare logarithms of the three numbers.
la, lb, lc = 1999 * math.log(2), 2 * math.log(1999), math.log2(1999) * math.log(10)
order = "".join(n for _, n in sorted([(la, "a"), (lb, "b"), (lc, "c")]))
assert order == "bca"
V["rv-umd99"] = "B"

# Utah 2015: iterate f(n^2) = 2 f(n) + 1 from f(2) = 3.
n, f = 2, 3
while n < 256: n, f = n * n, 2 * f + 1
V["rv-utah15"] = f; LETTER["2015-utah-state-math-contest-senior-13"] = ("E", 31)

# Idempotent maps on a 4-element set, by exhaustive search.
V["rv-idem"] = sum(1 for g in itertools.product(range(4), repeat=4) if all(g[g[i]] == g[i] for i in range(4)))

# MMATHS 2014: solve x * (x * 2x) = 2x directly and add the roots.
star = lambda a, b: a - 1 / (a * b)
sols = sp.solve(sp.together(star(x, star(x, 2 * x)) - 2 * x), x)
sols = [s for s in sols if s != 0 and sp.simplify(x * star(x, 2 * x)).subs(x, s) != 0]
assert len(sols) == 3
V["rv-mmaths14"] = sp.simplify(sum(sols))

# Cauchy-Schwarz: maximize numerically over a grid, then compare with sqrt(3^2+4^2+12^2).
X, Y = np.meshgrid(np.linspace(0, 2 * math.pi, 1201), np.linspace(0, 2 * math.pi, 1201))
grid = np.max(3 * np.sin(X) * np.cos(Y) + 4 * np.sin(X) * np.sin(Y) + 12 * np.cos(X))
assert abs(grid - 13) < 1e-3 and grid <= 13 + 1e-12
V["rv-cs"] = 13

# PUMaC 2009: iterate the nested radical, then find its minimal polynomial.
y = mp.mpf(3)
for _ in range(200): y = mp.sqrt(3 + y)
mpoly = sp.minimal_polynomial(sp.nsimplify(y, [sp.sqrt(13)]), x)
V["rv-pumac09"] = mpoly.subs(x, 5)

# PUMaC 2019 B2: solve 3^x = 27x numerically (both solutions) and evaluate the expression.
vals = set()
for x0 in (0.05, 4.5):
    r = mp.findroot(lambda t: 3**t - 27 * t, x0)
    vals.add(round(float(mp.log(3**(3**r), 3) - 27 * mp.log(r, 3)), 9))
assert len(vals) == 1
V["rv-pumac19b"] = int(vals.pop())

# The turn: iterate the two recurrences ten times.
a, b = sp.Integer(1), sp.Integer(0)
for _ in range(10): a, b = sp.expand(a - sp.sqrt(3) * b), sp.expand(sp.sqrt(3) * a + b)
V["rv-turn"] = a

# Utah 2016: numeric roots of z^8 + 4z^4 + 16 in the open first quadrant.
roots = np.roots([1, 0, 0, 0, 4, 0, 0, 0, 16])
prod = np.prod([r for r in roots if r.real > 1e-9 and r.imag > 1e-9])
assert abs(prod - 2j) < 1e-9
V["rv-utah16"] = "E"

# PUMaC 2019 A2: real roots of f^4(x) = 0, by high-precision root finding on the expanded degree-16 polynomial.
fx = lambda t: t**2 + 4 * t + 2
P = sp.Poly(sp.expand(fx(fx(fx(fx(x))))), x)
rr = [mp.re(r) for r in mp.polyroots([int(c) for c in P.all_coeffs()], maxsteps=400, extraprec=400) if abs(mp.im(r)) < mp.mpf(10) ** -20]
assert len(rr) == 2
rdiff = max(rr) - min(rr)
assert abs(rdiff - mp.mpf(2) ** (mp.mpf(17) / 16)) < mp.mpf(10) ** -25
V["rv-pumac19"] = 2 + 17 + 16

# UMD 2006: count solutions of sin x = x/100. Positive roots by sign changes on a fine grid of (0, 100], then mirror.
G = np.linspace(1e-6, 100, 4_000_001)
H = np.sin(G) - G / 100
pos = int(np.sum(np.sign(H[1:]) != np.sign(H[:-1])))
V["rv-umd06"] = 2 * pos + 1; LETTER["2006-umd-hsmc-part-i-18"] = ("D", 63)

# AMC 12B 2004 #17: find a by requiring three positive roots with product 2^5; scan a and solve for b numerically.
def ok_a(av):
    for bv in np.linspace(-2000, 2000, 4001):
        r = np.roots([8, 4 * av, 2 * bv, av])
        if all(abs(z.imag) < 1e-9 and z.real > 0 for z in r) and abs(np.prod(r.real) - 32) < 1e-6:
            return True
    return False
cands = [av for av in (-256, -64, -8, 64, 256) if ok_a(av)]
assert cands == [-256]
V["rv-amc04"] = -256; LETTER["2004-amc-12b-17"] = ("A", -256)

# PUMaC 2012 A5: polynomial division for n = 2013, 2014, ...
g = sp.Poly(x**4 + x**2 + 1, x)
n = 2013
while not sp.rem(sp.Poly((x**6 + x**4)**n - x**(4 * n) - x**6, x), g).is_zero: n += 1
V["rv-pumac12"] = n

# AHSME 1991: evaluate f at sec^2 theta by solving x/(x-1) = sec^2 theta for x, at several theta.
for th in (0.3, 0.7, 1.2):
    s = 1 / math.cos(th) ** 2
    xv = s / (s - 1)
    assert abs(xv / (xv - 1) - s) < 1e-12 and abs(1 / xv - math.sin(th) ** 2) < 1e-12
V["rv-ahsme91"] = "A"

# SMT 2023: sum the real roots of each quadratic in 2^x numerically, then exponentiate.
N = mp.mpf(0)
for k in range(2, 2024):
    for w in (1 + mp.mpf(1) / k, 1 - mp.mpf(1) / k):
        assert abs(w * w - 2 * w + 1 - mp.mpf(1) / k**2) < mp.mpf(10) ** -30
        N += mp.log(w, 2)
V["rv-smt23"] = sp.nsimplify(float(2**N), tolerance=1e-12, rational=True)
assert V["rv-smt23"] == sp.Rational(1012, 2023)

# PUMaC 2012 A7: iterate the floor recurrence exactly.
from math import isqrt
an = 1
for _ in range(2011):
    s2 = isqrt(4 * an)                                   # floor(2 sqrt(a))
    an += (s2 + 1) // 2                                  # floor(sqrt(a) + 1/2) for a not a square of a half-integer
V["rv-floor"] = an % 10000

# AHSME 1972: f(g(x)) / f(x) at several x.
for xv in (-0.9, -0.3, 0.2, 0.7):
    fv = lambda t: math.log10((1 + t) / (1 - t))
    assert abs(fv((3 * xv + xv**3) / (1 + 3 * xv**2)) - 3 * fv(xv)) < 1e-12
V["rv-ahsme72"] = "C"

# AMC 12B 2020 #17: search over real cube roots rho and multiplicity patterns (m, k1, k2) with m + k1 + k2 = 5.
w3 = sp.Rational(-1, 2) + sp.sqrt(3) * sp.I / 2
found = set()
for m in range(0, 6):
    for k1 in range(0, 6 - m):
        k2 = 5 - m - k1
        if 0 in (m, k1, k2): continue
        rho = sp.Symbol("rho", real=True)
        poly = sp.expand((x - rho)**m * (x - rho * w3)**k1 * (x - rho * w3**2)**k2)
        coeffs = sp.Poly(poly, x).all_coeffs()
        for rv in sp.solve(sp.Eq(coeffs[-1], 2020), rho):
            if rv.is_real and all(sp.im(sp.simplify(c.subs(rho, rv))) == 0 for c in coeffs):
                found.add((m, k1, k2))
V["rv-amc20"] = len(found); LETTER["2020-amc-12b-17"] = ("C", 2)

# ARML 2010: find alpha numerically from the sum of the roots, then build T.
al = mp.findroot(lambda t: mp.sin(t)**2 + mp.cos(t)**2 - 1 / mp.sin(t)**2 + 1, 0.7)
rts = [mp.sin(al)**2, mp.cos(al)**2, -1 / mp.sin(al)**2]
V["rv-arml10"] = sp.nsimplify(float(mp.fprod(5 - r for r in rts)), rational=True)

# SMT 2014: search a in [0, 4) on a fine grid for sin(ax+b) = sin(29x) at x = 0..40, with b in {0, pi}.
found = []
ks = np.arange(1, 6)
for bb in (0.0, math.pi):                                 # sin b = 0 (x = 0), and only b mod 2 pi matters
    grid = np.arange(0, 4, 1e-5)
    err = np.max(np.abs(np.sin(np.outer(grid, ks) + bb) - np.sin(29 * ks)), axis=1)
    bm = mp.pi if bb else mp.mpf(0)
    for av in grid[err < 1e-3]:
        r = mp.findroot(lambda t: mp.sin(t + bm) - mp.sin(29), av)
        if 0 <= r < 4 and all(abs(mp.sin(r * k + bm) - mp.sin(29 * k)) < mp.mpf(10) ** -25 for k in range(0, 41)):
            found.append(r)
best = min(found)
assert abs(best - (10 * mp.pi - 29)) < mp.mpf(10) ** -25
V["rv-smt14"] = 10 * sp.pi - 29

# UMD 2023: solve the triangle numerically (law of sines with B = C + 90 degrees) and take the area.
C = mp.findroot(lambda c: 2 * mp.sin(c) - mp.sin(c + mp.pi / 2), 0.4)
A = mp.pi - (C + mp.pi / 2) - C
area = sp.nsimplify(float(mp.sin(A)), rational=True)          # area = (1/2)(1)(2) sin A
V["rv-umd23"] = area; LETTER["2023-umd-hsmc-part-i-23"] = ("E", sp.Rational(3, 5))

# AMC 12A 2019 #23: iterate the operations numerically.
L = lambda t: mp.log(t, 7)
an = mp.mpf(3) ** (1 / L(2))
for k in range(4, 2020):
    h = mp.mpf(k) ** (1 / L(k - 1))
    an = h ** L(an)
V["rv-amc19"] = int(mp.nint(L(an))); LETTER["2019-amc-12a-23"] = ("D", 11)

# HMMT 1998: solve for the rational function with sympy, as a linear system in f(x), f(1/x).
u, v = sp.symbols("u v")
sol = sp.solve([3 * v + 2 * u / x - x**2, 3 * u + 2 * x * v - 1 / x**2], [u, v])
fx_ = sp.simplify(sol[u])
assert sp.simplify(3 * fx_.subs(x, 1 / x) + 2 * fx_ / x - x**2) == 0
V["rv-hmmt98"] = fx_.subs(x, -2)

# AIME II 2025 #4: the product numerically, in high precision.
Pr = mp.fprod((k * k - 1) * mp.log(5) / mp.log(k) / ((k * k - 4) * mp.log(5) / mp.log(k + 1)) for k in range(4, 64))
q = sp.nsimplify(float(Pr), rational=True)
V["rv-aime25"] = q.p + q.q

# AMC 12B 2010 #24: measure the solution set numerically on a fine grid around the poles.
Z = np.linspace(2000, 2030, 3_000_001)
with np.errstate(divide="ignore"):
    lhs = 1 / (Z - 2009) + 1 / (Z - 2010) + 1 / (Z - 2011)
length = np.sum(lhs >= 1) * (Z[1] - Z[0])
assert abs(length - 3) < 1e-3
V["rv-amc10"] = 3; LETTER["2010-amc-12b-24"] = ("C", 3)

# AMC 12A 2024 #23: the sum numerically.
t2 = {k: mp.tan(k * mp.pi / 16) ** 2 for k in (1, 3, 5, 7)}
ssum = t2[1] * t2[3] + t2[1] * t2[5] + t2[3] * t2[7] + t2[5] * t2[7]
V["rv-amc24"] = int(mp.nint(ssum)); assert abs(ssum - 68) < 1e-30
LETTER["2024-amc-12a-23"] = ("B", 68)

# AIME 1988 #13: polynomial remainder of a x^17 + b x^16 + 1 by x^2 - x - 1, solved for integers a, b.
A_, B_ = sp.symbols("A B")
rem = sp.Poly(sp.rem(A_ * x**17 + B_ * x**16 + 1, x**2 - x - 1, x), x)
sol = sp.solve(rem.all_coeffs(), [A_, B_])
V["rv-aime88"] = sol[A_]

finish("algebra-2/review", V, LETTER)
