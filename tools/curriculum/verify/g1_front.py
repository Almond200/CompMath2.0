#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in geometry-1's front matter
(js/data/curriculum/geometry-1/matter.js). Each answer is found by search or by solving the stated
condition; then the file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/g1_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
x = sp.symbols("x", real=True)
one = lambda s: (lambda l: l[0] if len(l) == 1 else 1 / 0)(list(s))
V["pre-linear"] = one(n for n in range(-100, 100) if 5 * n - 6 == 3 * n + 20)
V["pre-ratio"] = one(4 * k for k in range(1, 42) if k + 2 * k + 4 * k == 42)
V["pre-system"] = one(a for a in range(25) for b in range(25) if a + b == 24 and a - b == 6)
V["pre-root"] = sp.sqrt(48) + sp.sqrt(27)
V["pre-square"] = one(s for s in sp.solve((x + 1) ** 2 - x ** 2 - 25, x) if s > 0)
V["pre-proportion"] = one(n for n in range(1, 100) if 5 * n == 3 * (n + 6))
V["pre-angles"] = one(n for n in range(180) if n + 47 + 68 == 180)
V["pre-area"] = sp.Rational(14 * 9, 2)
r = one(s for s in sp.solve(2 * x - 18, x)); V["pre-circle"] = sp.pi * r ** 2
V["pre-volume"] = sum(a * b for i, a in enumerate((3, 4, 5)) for j, b in enumerate((3, 4, 5)) if i != j)
finish("geometry-1/front", V)
