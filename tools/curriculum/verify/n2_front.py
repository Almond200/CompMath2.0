#!/usr/bin/env python3
"""Independent verification of the Number Theory II Prerequisites self-check
(js/data/curriculum/number-theory-2/matter.js, items pre-*). Each answer is recomputed by direct search
or by exact arithmetic, not by the formula the solution quotes; then common.finish compares the file's
answers.

usage: python3 tools/curriculum/verify/n2_front.py
"""
import sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish

V = {}
V["pre-gcd"] = max(d for d in range(1, 1002) if 2431 % d == 0 and 1001 % d == 0)
V["pre-lincong"] = next(x for x in range(1, 100) if (7 * x - 3) % 10 == 0)
V["pre-tau"] = sum(1 for d in range(1, 721) if 720 % d == 0)
f = 1
for k in range(2, 201):
    f *= k
s = str(f)
V["pre-zeros"] = len(s) - len(s.rstrip("0"))
V["pre-units"] = int(str(7**2026)[-1])
n, digits = 2026, ""
while n:
    digits = str(n % 5) + digits
    n //= 5
V["pre-base"] = digits
# 0.1363636...: the value is the limit of the partial decimals; 0.1 + 0.0363636... = 1/10 + 36/990.
partial = [F(int("1" + "36" * k), 10 ** (1 + 2 * k)) for k in range(1, 30)]
V["pre-decimal"] = F(1, 10) + F(36, 990)
assert abs(partial[-1] - V["pre-decimal"]) < F(1, 10**50)
V["pre-sqmod"] = sum(1 for x in range(-46, 47) for y in range(-46, 47) if x * x + y * y == 2027)
V["pre-lindio"] = sum(1 for x in range(1, 34) for y in range(1, 21) if 3 * x + 5 * y == 100)
V["pre-factor"] = sum(1 for x in range(1, 200) for y in range(1, 200) if x * y == 2 * x + 3 * y)

finish("number-theory-2/front", V)
