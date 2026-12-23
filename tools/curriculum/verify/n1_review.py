#!/usr/bin/env python3
"""Independent verification of the Number Theory I Review (js/data/curriculum/number-theory-1/review.js).

The stated conditions are searched directly, not by the written route; the letters are the printed choices equal to
the computed value. common.finish compares the results with the file and with the live answer keys.

usage: python3 tools/curriculum/verify/n1_review.py
"""
import itertools, math, sys
from fractions import Fraction as Q
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, R = {}, range
def let(i, value, choices):
    """The letter of the one printed choice equal to the computed value."""
    hits = [c for c, v in zip("ABCDE", choices) if v == value]; assert len(hits) == 1, (i, value, hits); V[i] = hits[0]
def only(it): g = list(it); assert len(g) == 1, g[:9]; return g[0]
issq = lambda n: n >= 0 and math.isqrt(n)**2 == n; pal = lambda n: str(n) == str(n)[::-1]; ds = lambda n: sum(map(int, str(n)))
tau = lambda n: sum(n % d == 0 for d in R(1, n + 1))

let("rv-odometer", only(ds(x) for x in R(100, 1000) if x + 32 > 999 and pal(x) and pal(x + 32)), (20, 21, 22, 23, 24)); let("rv-ones", str(int("1" * 24) // 1111).count("0"), (10, 11, 12, 13, 15))
L = [2, 5, 24, 60, 240]; let("rv-largest", sum(n for n in R(100, 1000) if n not in L and math.lcm(*L, n) in L + [n]), (960, 1680, 2160, 2280, 2400))
V["rv-stops"] = sum(10**9 * n % 420 == 0 for n in R(1, 1001)); V["rv-root"] = sum(issq(12 * n) for n in R(1, 201))
def dg(n, b): return dg(n // b, b) + [n % b] if n >= b else [n]
V["rv-numeral"] = only(b for b in R(7, 60) for s in [dg(5 * b + 6 + 3 * b + 4, b)] if len(s) == 3 and s[:2] == [1, 0])
s = sum(Q(1, 10**k) + Q(1, 10**(2 * k)) for k in R(1, 60)); f = s.limit_denominator(1000); assert abs(s - f) < Q(1, 10**50); V["rv-stripes"] = f.numerator + f.denominator
V["rv-fours"] = sum(str(n + 1).count("4") > str(n).count("4") for n in R(1, 10000)); V["rv-boxes"] = sum(9 * x + 15 * y == 300 for x in R(1, 40) for y in R(1, 25)); let("rv-sum", min(a + b for a in R(1, 102) for b in R(1, 80) if 20 * a + 26 * b == 2026), (71, 80, 83, 86, 88))
V["rv-tram"] = len(set(R(3, 361, 10)) & set(R(9, 361, 14))); assert not set(R(3, 9999, 10)) & set(R(10, 9999, 14)); let("rv-divide", only(n for n in R(17, 273436) if 273436 % n == 16 and 272760 % n == 15) // 10, R(5)); V["rv-twenty"] = next(n for n in R(18, 9999, 18) if tau(n) == 20); assert next(n for n in R(1, 999) if tau(n) == 20) == 240
rest = set([1, *R(45, 2008)]); assert 2007 - len(rest) == 43 and not any(a * b in rest - {a, b} for a in rest if a < 50 for b in rest if a < b); V["rv-erase"] = "A"; V["rv-factorial"] = max(k for k in R(60) if math.factorial(60) % 24**k == 0)
assert all((2 * p + 2) % 12 == 0 for p in R(5, 5000) if sp.isprime(p) and sp.isprime(p + 2)); let("rv-digit", int("".join(map(str, R(1, 1000)))[1982]), (2, 3, 5, 7, 8)); V["rv-cycle"] = 12**60 % 40
P = list(sp.primerange(2, 700)); sq = [(p, q, p + q) for p in P for q in P if sp.isprime(p + q) and issq(q * (q - p) - 27 * p)]; V["rv-three"] = ",".join(map(str, only(sq)))
V["rv-halves"] = sum((n // 100 + n % 100)**2 == n for n in R(1000, 10000)); V["rv-skipped"] = len(set(R(1, 101)) - {n // 3 + n // 5 for n in R(1, 400)}); pairs = lambda n: sum(n % d == 0 for d in R(1, n + 1))
V["rv-tuples"] = sum(pairs(70 // c) * pairs(72 // e) for c in R(1, 71) if 70 % c == 0 for e in R(1, 72) if 72 % e == 0 and 71 % (c * e) == 0); V["rv-rectangle"] = min(2 * (a + b) for a in R(1, 2100) for b in R(a, 2100) if abs(a * b - 2 * a - 2 * b) == 2020)
V["rv-percent"] = next(n for n in R(1, 9999) if 100 * n % 78 == 0 and 100 * n % 116 == 0) % 1000; let("rv-family", sum(n not in (1, 4) and issq(n + 2112) and issq(4 * n + 2112) for n in R(1, 200000)), (8, 7, 6, 5, 4))
V["rv-powers"] = 4999 - len({a**k for a in R(2, 71) for k in R(2, 13) if a**k <= 5000}); let("rv-ages", only({d * d + t * t + h * h for d in R(1, 60) for h in R(1, 90) for t in [2 * h - 3 * d] if t > 0 and 2 * h**3 == 3 * d**3 + t**3 and math.gcd(d, t, h) == 1}), (42, 46, 122, 290, 326))
E = {16, 25, 36, 49, 64, 81}; let("rv-squarish", sum("0" not in str(n * n) and {n * n // 10**4, n * n // 100 % 100, n * n % 100} <= E for n in R(317, 1000)), (0, 2, 3, 8, 9))
def area(u, v): p = [(u, v), (v, u), (-v, u), (-v, -u), (v, -u)]; return Q(abs(sum(a * d - b * c for (a, b), (c, d) in zip(p, p[1:] + p[:1]))), 2)
V["rv-pentagon"] = only(u + v for u in R(2, 452) for v in R(1, u) if area(u, v) == 451); V["rv-quadruples"] = sum(b * c - a * (b + c - a) == 93 for a in R(1, 500) for b in R(a + 1, min(a + 94, 500)) for c in R(b + 1, 500 - b + a))
finish("number-theory-1/review", V, {"rv-twins"})
