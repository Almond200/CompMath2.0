#!/usr/bin/env python3
"""Independent verification of the Combinatorics & Probability III Prerequisites self-check
(js/data/curriculum/combinatorics-3/matter.js, items pre-*). Each answer is recomputed by listing the
objects or outcomes, or by solving the first-step equations exactly, not by the formula the solution
quotes; then common.finish compares the file's answers.

usage: python3 tools/curriculum/verify/c3_front.py
"""
import itertools, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish

V = {}
V["pre-derange"] = sum(1 for p in itertools.permutations(range(5)) if all(p[i] != i for i in range(5)))
V["pre-onto"] = sum(1 for f in itertools.product(range(3), repeat=5) if len(set(f)) == 3)
V["pre-ident"] = sum(len(c) for k in range(11) for c in itertools.combinations(range(10), k))

# Bracelets: arrangements of 6 distinct beads on a hexagon, up to the 12 rotations and flips.
def images(p):
    n = len(p)
    for r in range(n):
        rot = p[r:] + p[:r]
        yield rot
        yield rot[::-1]
V["pre-bracelet"] = len({min(images(p)) for p in itertools.permutations(range(6))})

# Domino tilings of 2 x 8: fill cells column by column.
def tilings(n):
    from functools import lru_cache
    @lru_cache(None)
    def go(col, mask):  # mask: which cells of this column are already filled
        if col == n:
            return 1 if mask == 0 else 0
        if mask == 3:
            return go(col + 1, 0)
        total = 0
        if mask == 0:
            total += go(col + 1, 0)       # vertical domino
            total += go(col + 1, 3)       # two horizontal dominoes
        else:
            total += go(col + 1, 3 - mask)  # the empty cell takes a horizontal domino
        return total
    return go(0, 0)
V["pre-tile"] = tilings(8)

V["pre-paths"] = sum(1 for s in set(itertools.permutations("RRRRUUUU"))
                     if all(s[:i].count("U") <= s[:i].count("R") for i in range(9)))
V["pre-coins"] = sum(1 for a in range(11) for b in range(6) for c in range(3) if a + 2 * b + 5 * c == 10)
# Bayes: list outcomes (coin, face) with weights.
outcomes = [("fair", "H", F(1, 4)), ("fair", "T", F(1, 4)), ("two", "H", F(1, 4)), ("two", "H", F(1, 4))]
heads = sum(w for c, f, w in outcomes if f == "H")
V["pre-bayes"] = sum(w for c, f, w in outcomes if f == "H" and c == "two") / heads
# Expected tosses to HH: sum over n of P(T > n), from the exact distribution of the waiting time.
def p_not_yet(n):
    # number of length-n strings with no HH, over 2^n
    a, b = 1, 0  # strings ending in T or empty / ending in H
    for _ in range(n):
        a, b = a + b, a
    return F(a + b, 2**n)
V["pre-wait"] = sum(p_not_yet(n) for n in range(400))
V["pre-wait"] = round(V["pre-wait"])
# A 3-regular graph on 10 vertices: the Petersen graph, counted.
outer = [(i, (i + 1) % 5) for i in range(5)]
spokes = [(i, i + 5) for i in range(5)]
inner = [(5 + i, 5 + (i + 2) % 5) for i in range(5)]
edges = outer + spokes + inner
deg = [sum(v in e for e in edges) for v in range(10)]
assert all(d == 3 for d in deg)
V["pre-handshake"] = len(edges)

finish("combinatorics-3/front", V)
