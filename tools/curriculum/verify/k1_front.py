#!/usr/bin/env python3
"""Independent verification of the Calculus Prerequisites self-check
(js/data/curriculum/calculus/matter.js, items pre-*). Each answer is recomputed by expansion, a scan, numerical
roots or counting, not by the argument the solution gives; then common.finish compares the file's answers.

usage: python3 tools/curriculum/verify/k1_front.py
"""
import math, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V = {}
h, a, x = sp.symbols("h a x")
V["pre-binom"] = sp.Poly(sp.prod([2 + h] * 5), h).coeff_monomial(h)
c = [k for k in range(-50, 51) if sp.rem(x**3 - 6 * x**2 + k * x - 6, x - 1, x) == 0]; assert len(c) == 1
V["pre-factor"] = max(sp.roots(x**3 - 6 * x**2 + c[0] * x - 6, x))
v = sum(1 / r for r in np.roots([1, -4, 5, -3])); assert abs(v - 5 / 3) < 1e-9; V["pre-vieta"] = sp.Rational(5, 3)
t = np.linspace(-50, 50, 1000001); m = [k / 10 for k in range(1, 100) if abs(np.min(t * t - k / 10 * t + 4)) < 1e-9]; assert m == [4]; V["pre-touch"] = 4
t = np.linspace(.01, 50, 1000001); v = np.min(4 * t + 9 / t); assert abs(v - 12) < 1e-6; V["pre-amgm"] = 12
v = math.log2(3) * math.log(16, 3); assert abs(v - 4) < 1e-12; V["pre-log"] = 4
t = [s for s in np.linspace(0, math.pi, 2000001) if abs(math.sin(s) + math.cos(s) - 1.2) < 1e-6]; assert t and all(abs(math.sin(2 * s) - .44) < 1e-5 for s in t); V["pre-trig"] = sp.Rational(11, 25)
v = sum(6 * F(-1, 3)**k for k in range(60)); assert abs(v - F(9, 2)) < F(1, 10**20); V["pre-series"] = sp.Rational(9, 2)
v = sum(F(k, 6) for k in range(1, 7) if k % 2 == 0); V["pre-expect"] = int(v)
n = 1000; v = sum(1 for i in range(n) for j in range(n) if 2 * (i + j + 1) < n) / n**2; assert abs(v - 1 / 8) < 1e-3; V["pre-geoprob"] = sp.Rational(1, 8)
sys.exit(finish("calculus/front", V, {}))
