#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in combinatorics-1's front matter
(js/data/curriculum/combinatorics-1/matter.js). Each answer is found by search or exact arithmetic; then the
file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/c1_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, R = {}, sp.Rational
one = lambda s: (lambda l: l[0] if len(l) == 1 else 1 / 0)(list(s))
x, y = sp.symbols("x y")
V["pre-cancel"] = R(12 * 11 * 10, 6)
V["pre-fraction"] = R(1, 6) + R(3, 8)
V["pre-product"] = R(5, 9) * R(4, 8)
V["pre-percent"] = R(35, 100) * 80
V["pre-sum"] = sum(range(20))
V["pre-factor"] = sum(n % 7 == 0 for n in range(1, 101))
V["pre-square"] = sp.expand((2 * x + 3 * y)**2).coeff(x, 1).coeff(y, 1)
V["pre-equation"] = one(n for n in range(-99, 100) if 4 * n + 3 * n == 168)
V["pre-inequality"] = sum(-3 <= n < 5 for n in range(-99, 100))
V["pre-area"] = 1 - R(1, 2) * R(1, 3)**2
finish("combinatorics-1/front", V)
