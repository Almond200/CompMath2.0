#!/usr/bin/env python3
"""Independent verification of the Number Theory III Prerequisites self-check
(js/data/curriculum/number-theory-3/matter.js, items pre-*). Each answer is recomputed by direct search
or by exact arithmetic, not by the formula the solution quotes; then common.finish compares the file's
answers.

usage: python3 tools/curriculum/verify/n3_front.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish

V = {}
V["pre-crt"] = next(x for x in range(1, 141) if x % 5 == 2 and x % 7 == 3 and x % 4 == 3)
V["pre-order"] = next(k for k in range(1, 41) if pow(2, k, 41) == 1)
V["pre-euler"] = int(str(3**2026)[-2:])
V["pre-wilson"] = math.factorial(15) % 17
V["pre-phi"] = sum(1 for k in range(1, 361) if math.gcd(k, 360) == 1)
c = math.comb(2026, 1013)
V["pre-kummer"] = (c & -c).bit_length() - 1
V["pre-sqrt"] = ", ".join(str(x) for x in range(13) if x * x % 13 == 10)
V["pre-twosq"] = sum(1 for a in range(1, 9) for b in range(1, 9) if a * a + b * b == 65)
V["pre-pell"] = next(x for x in range(2, 10**4) if any(x * x - 7 * y * y == 1 for y in range(1, x)))
# 1/41: the repeating block of the decimal is the least k with 10^k = 1 (mod 41), read off long division.
r, seen, k = 1, {}, 0
while r not in seen:
    seen[r] = k; r = r * 10 % 41; k += 1
V["pre-period"] = k - seen[r]

finish("number-theory-3/front", V)
