#!/usr/bin/env python3
"""Independent verification of the Combinatorics & Probability II Prerequisites self-check
(js/data/curriculum/combinatorics-2/matter.js, items pre-*). Each answer is recomputed by listing the
objects or outcomes (or, for the area question, by exact integration of the region), not by the
formula the solution quotes; then common.finish compares the file's answers.

usage: python3 tools/curriculum/verify/c2_front.py
"""
import itertools, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
people = [("W", i) for i in range(6)] + [("M", i) for i in range(5)]
V["pre-committee"] = sum(1 for c in itertools.combinations(people, 4) if any(p[0] == "M" for p in c))
V["pre-banana"] = len(set(itertools.permutations("BANANA")))
V["pre-stars"] = sum(1 for a, b, c in itertools.product(range(11), repeat=3) if a + b + c <= 10)
# Round table: fix person 0 (Ann) in seat 0 to remove rotations; Ben is person 1.
seatings = [(0,) + p for p in itertools.permutations(range(1, 6))]
V["pre-round"] = sum(1 for s in seatings if abs(s.index(0) - s.index(1)) not in (1, 5))
x = sp.symbols("x")
V["pre-coef"] = sp.Poly(sp.expand((2 * x - 1) ** 6), x).coeff_monomial(x**3)
V["pre-hockey"] = sum(sum(1 for _ in itertools.combinations(range(n), 3)) for n in range(3, 10))
rolls = [(a, b) for a in range(1, 7) for b in range(1, 7) if a + b == 8]
V["pre-dice"] = sp.Rational(sum(1 for r in rolls if 6 in r), len(rolls))
t, u = sp.symbols("t u")
V["pre-region"] = sp.integrate(sp.integrate(1, (u, 0, sp.Rational(1, 2) - t)), (t, 0, sp.Rational(1, 2)))
tot = sum(len(set(r)) for r in itertools.product(range(1, 7), repeat=3))
V["pre-distinct"] = sp.Rational(tot, 6**3)
def paths(a, b, avoid):
    return sum(1 for steps in set(itertools.permutations("R" * a + "U" * b))
               if avoid not in list(itertools.accumulate(((1, 0) if s == "R" else (0, 1) for s in steps), lambda p, q: (p[0] + q[0], p[1] + q[1]))))
V["pre-paths"] = paths(4, 3, (2, 1))

finish("combinatorics-2/front", V)
