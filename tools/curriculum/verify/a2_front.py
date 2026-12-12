#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in algebra-2's front matter
(js/data/curriculum/algebra-2/matter.js). Each answer is recomputed by solving the problem directly
(the roots found and substituted, the integers counted), not by the formula the solution uses; then the
file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/a2_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
x, y = sp.symbols("x y")
# x + 1/x = 5: find both roots and evaluate x^2 + 1/x^2 at each.
vals = {sp.simplify(r**2 + 1 / r**2) for r in sp.solve(x + 1 / x - 5, x)}
assert len(vals) == 1
V["pre-recip"] = vals.pop()
# The linear system.
s = sp.solve([3 * x + 2 * y - 12, x - y + 1], [x, y])
V["pre-system"] = s[x] * s[y]
# 1/(sqrt3 - sqrt2) = sqrt a + sqrt b: search small a, b.
t = 1 / (sp.sqrt(3) - sp.sqrt(2))
pairs = [(a, b) for a in range(1, 20) for b in range(a, 20) if abs(sp.N(sp.sqrt(a) + sp.sqrt(b) - t, 30)) < 1e-20]
assert pairs == [(2, 3)], pairs
V["pre-rational"] = sum(pairs[0])
# r^2 + s^2 from the roots themselves.
r1, r2 = sp.solve(x**2 - 7 * x + 3, x)
V["pre-vieta"] = sp.expand(r1**2 + r2**2)
# Exactly one real root: scan k = 1..20 and count distinct real roots.
ks = [k for k in range(1, 21) if len({r for r in sp.solve(x**2 + k * x + 9, x) if r.is_real}) == 1]
assert ks == [6], ks
V["pre-double"] = ks[0]
# Integers with (x-2)(x-7) < 0.
V["pre-sign"] = sum(1 for n in range(-100, 101) if (n - 2) * (n - 7) < 0)
# |x - 3| = 2x: solve both cases and keep the true solutions.
cands = sp.solve(x - 3 - 2 * x, x) + sp.solve(3 - x - 2 * x, x)
sols = [c for c in cands if abs(c - 3) == 2 * c]
assert sols == [1], sols
V["pre-abs"] = sols[0]
# The geometric series, summed as a limit.
n = sp.symbols("n", integer=True)
V["pre-series"] = sp.summation(sp.Rational(1, 3)**n, (n, 0, sp.oo))
# Remainder by long division.
V["pre-remainder"] = sp.rem(x**3 - 2 * x + 5, x - 2, x)
# 30-60-90 triangle with hypotenuse 10: legs 10 sin 30 and 10 cos 30; the longer one.
V["pre-special"] = max(10 * sp.sin(sp.pi / 6), 10 * sp.cos(sp.pi / 6))

finish("algebra-2/front", V)
