#!/usr/bin/env python3
"""Independent verification of the Algebra III Prerequisites self-check
(js/data/curriculum/algebra-3/matter.js, items pre-*). Each answer is recomputed by search, exact
arithmetic or numerical roots, not by the argument the solution gives; then common.finish compares
the file's answers.

usage: python3 tools/curriculum/verify/a3_front.py
"""
import sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V = {}
x = sp.symbols("x", real=True)
V["pre-quad"] = sum(1 for k in range(-100, 101) if not sp.Poly(x**2 + k * x + k + 8, x).real_roots())
# 9^x - 4*3^x - 45 changes sign once on a fine grid from -10 to 10, at 2.
g = lambda t: 9.0**t - 4 * 3.0**t - 45
grid = np.linspace(-10, 10, 4002)
signs = [(a, b) for a, b in zip(grid, grid[1:]) if g(a) * g(b) < 0]
assert len(signs) == 1 and signs[0][0] < 2 < signs[0][1] and 9**2 - 4 * 3**2 - 45 == 0
V["pre-exp"] = 2
a, b = sp.symbols("a b")
V["pre-fe"] = sp.solve([a + 2 * b - 6, b + 2 * a - sp.Rational(3, 2)], [a, b])[a]
t = 1
for _ in range(9): t = 2 * t + 3
V["pre-rec"] = t
y = sp.symbols("y", positive=True)
h = y + 32 / y**2
V["pre-amgm"] = min(h.subs(y, r) for r in sp.solve(sp.diff(h, y), y))
V["pre-vieta"] = round(sum(r**3 for r in np.roots([1, -4, 5, -3])).real, 9)
assert abs(V["pre-vieta"] - 13) < 1e-6; V["pre-vieta"] = 13
V["pre-interp"] = sp.interpolate([(1, 2), (2, 4), (3, 6), (4, 14)], x).subs(x, 5)
s = sum(F(1, k * (k + 2)) for k in range(1, 9))
V["pre-partial"] = sp.Rational(s.numerator, s.denominator)
V["pre-trig"] = sum(1 for k in range(720) if abs(np.sin(3 * np.pi * k / 360) - np.sin(np.pi * k / 360)) < 1e-9)
# the grid holds every solution: sin 3x - sin x changes sign at each of its zeros, six times around the circle
z = np.linspace(0.001, 0.001 + 2 * np.pi, 100001); w = np.sin(3 * z) - np.sin(z)
assert int(np.sum(w[1:] * w[:-1] < 0)) == V["pre-trig"]
om = sp.Rational(-1, 2) + sp.sqrt(3) * sp.I / 2
V["pre-unity"] = sp.expand((1 - om + om**2)**6)

finish("algebra-3/front", V)
