#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in algebra-1's front matter
(js/data/curriculum/algebra-1/matter.js). Each answer is found by search or exact arithmetic; then the
file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/a1_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, R = {}, sp.Rational
one = lambda s: (lambda l: l[0] if len(l) == 1 else 1 / 0)(list(s))
V["pre-order"] = sp.sympify("30-4*5+12/3")
V["pre-fraction"] = R(5, 6) - R(3, 8)
V["pre-divide"] = one(n for n in range(1, 100) if n * R(3, 4) == 12)
V["pre-negative"] = -4 * 3 - (-7) * 2
V["pre-percent"] = R(80 * 85, 100)
V["pre-ratio"] = one(a for a in range(1, 40) if R(a, 40 - a) == R(3, 5))
V["pre-average"] = one(n for n in range(100) if R(5 + 8 + 10 + n, 4) == 9)
V["pre-divisors"] = sum(36 % n == 0 for n in range(1, 37))
V["pre-rectangle"] = one(2 * (6 + b) for b in range(1, 55) if 6 * b == 54)
V["pre-speed"] = R(45, 30) * 50
finish("algebra-1/front", V)
