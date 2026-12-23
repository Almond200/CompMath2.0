#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in number-theory-1's front matter
(js/data/curriculum/number-theory-1/matter.js). Each answer is found by search or exact arithmetic; then the
file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/n1_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, R = {}, sp.Rational
one = lambda s: (lambda l: l[0] if len(l) == 1 else 1 / 0)(list(s))
V["pre-divide"] = one(n for n in range(2010) if 41 * n == 2009)
V["pre-remainder"] = one(r for r in range(37) for q in range(30) if 37 * q + r == 1000)
V["pre-lowest"] = R(84, 126)
V["pre-fraction"] = R(5, 12) + R(7, 18)
V["pre-power"] = 2**7 - 5**3
V["pre-squares"] = 51 * 51 - 49 * 49
V["pre-equation"] = one(x for x in range(-99, 100) if 7 * x - 12 == 3 * x + 20)
V["pre-system"] = one(a * b for a in range(21) for b in range(21) if a + b == 20 and a - b == 6)
V["pre-sum"] = sum(range(41))
V["pre-count"] = sum(3 * n + 5 < 50 for n in range(1, 50))
finish("number-theory-1/front", V)
