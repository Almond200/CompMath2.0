#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.7 (Pell Equations, Norms and Structured Integer Sequences).

Every answer is recomputed by direct search (solutions of x^2 - Dy^2 = n by scanning x or y, units by
scanning boxes, fractions by scanning denominators), by running the recurrences of the problems as stated,
or by exact high-precision arithmetic, never by the chapter's seeds, trace recurrences or periods. The
theorems of the chapter are checked on small cases. The shared end (verify/common.py) compares the chapter
and the live keys; the archive Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/n3_07.py
"""
import math, sys
from decimal import Decimal, getcontext
from fractions import Fraction as F
from math import comb, gcd, isqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

getcontext().prec = 80
V, LETTER = {}, {}
def sq(n): return n >= 0 and isqrt(n) ** 2 == n
def R(D): return Decimal(D).sqrt()
def pos_sols(D, n, X):
    """Solutions of x^2 - Dy^2 = n in positive integers with x < X, by scanning x."""
    return [(x, isqrt((x * x - n) // D)) for x in range(1, X)
            if (x * x - n) % D == 0 and (x * x - n) // D > 0 and sq((x * x - n) // D)]
def units(D, top):
    """All x + y sqrt D with x^2 - Dy^2 = +-1 and 1 < x + y sqrt D < top, by scanning a box."""
    r = R(D); out = []
    for y in range(-int(top / r) - 2, int(top / r) + 3):            # |y| sqrt D <= (eta + |eta bar|) / 2 < top
        for s in (1, -1):
            v = D * y * y + s
            if v >= 0 and sq(v):
                for x in {isqrt(v), -isqrt(v)}:
                    if 1 < x + y * r < top: out.append((x, y))
    return sorted(set(out))
def seeds(D, n, eps, B=60):
    r = R(D); e = eps[0] + eps[1] * r
    return sorted((x, y) for x in range(-B, B + 1) for y in range(-B, B + 1)
                  if x * x - D * y * y == n and 1 <= x + y * r < e)
fib = [0, 1]
for _ in range(6000): fib.append(fib[-1] + fib[-2])

# ---------------- the theorems on small cases ----------------
for D in (2, 3, 5, 6, 7, 10, 13):                                  # norm 1, 3
    pts = [(a, b) for a in range(-6, 7) for b in range(-6, 7)]
    for a, b in pts[::7]:
        for c, d in pts[::5]:
            p = (a * c + D * b * d, a * d + b * c)
            assert p[0] ** 2 - D * p[1] ** 2 == (a * a - D * b * b) * (c * c - D * d * d)
            if (a, b) != (0, 0): assert a * a - D * b * b != 0
for D, eps in ((2, (3, 2)), (3, (2, 1)), (7, (8, 3))):            # norm 4: exactly one k per alpha
    r = R(D); e = eps[0] + eps[1] * r
    for al in (Decimal("0.01"), Decimal("1.5"), Decimal("4.4"), Decimal(10) ** 9):   # off the window ends
        ks = [k for k in range(-30, 30) if 1 <= al / e ** k < e]
        assert len(ks) == 1
for D in (2, 3, 5, 6, 7, 10, 13, 29, 34):                          # unitpos: units > 1 have x, y >= 1, monotone
    U = units(D, 10 ** 5)
    assert all(x >= 1 and y >= 1 for x, y in U)
    for sgn in (1, -1):
        same = [u for u in U if u[0] ** 2 - D * u[1] ** 2 == sgn]
        assert all(p[0] < q[0] and p[1] < q[1] for p, q in zip(same, same[1:]))
FUND = {}
for D in (2, 3, 5, 6, 7, 10, 13, 29, 34):                          # fund 1, 2
    U = units(D, 10 ** 5); e0 = U[0]
    one = [u for u in U if u[0] ** 2 - D * u[1] ** 2 == 1]; e1 = one[0]; FUND[D] = (e0, e1)
    pw = [(1, 0)]
    while True:
        a, b = pw[-1]; nxt = (a * e0[0] + D * b * e0[1], a * e0[1] + b * e0[0])
        if nxt[0] + nxt[1] * R(D) >= 10 ** 5: break
        pw.append(nxt)
    assert pw[1:] == U                                             # every unit in range is a power of the least
    if e0[0] ** 2 - D * e0[1] ** 2 == -1:
        assert e1 == (e0[0] ** 2 + D * e0[1] ** 2, 2 * e0[0] * e0[1])
    else: assert e1 == e0
assert FUND[2] == ((1, 1), (3, 2)) and FUND[34][1] == (35, 6) and FUND[34][0] == (35, 6)
assert FUND[29] == ((70, 13), (9801, 1820)) and FUND[13] == ((18, 5), (649, 180)) and FUND[10] == ((3, 1), (19, 6))
for D, n, eps in ((2, 7, (3, 2)), (2, -7, (3, 2)), (3, 13, (2, 1)), (7, 2, (8, 3)), (5, 4, (9, 4)), (2, 14, (3, 2))):
    S = seeds(D, n, eps); r = R(D); e = eps[0] + eps[1] * r          # seeds 2: the box holds them
    assert all(abs(x) < (e + abs(n)) / 2 and abs(y) * r < (e + abs(n)) / 2 for x, y in S)
    allp = [(x, y) for x in range(-400, 401) for y in range(-300, 301) if x * x - D * y * y == n]
    for x, y in allp:                                              # seeds 1, 3: each solution is +-seed * eps^k, once
        hits = 0
        for sx, sy in S:
            for sg in (1, -1):
                a, b = sg * sx, sg * sy
                for _ in range(6):
                    if (a, b) == (x, y): hits += 1
                    a, b = a * eps[0] + D * b * eps[1], a * eps[1] + b * eps[0]
                a, b = sg * sx, sg * sy
                for _ in range(6):
                    a, b = a * eps[0] - D * b * eps[1], -a * eps[1] + b * eps[0]
                    if (a, b) == (x, y): hits += 1
        assert hits == 1, (D, n, x, y, hits)
for (a, b), D in (((3, 2), 2), ((2, 1), 3), ((8, 3), 7)):            # trace 1, 2
    for sx, sy in ((1, 0), (3, 1), (4, 1)):
        xs, ys = [sx], [sy]
        for _ in range(400):
            x, y = xs[-1], ys[-1]; xs.append(a * x + D * b * y); ys.append(b * x + a * y)
        assert all(xs[k + 1] == 2 * a * xs[k] - xs[k - 1] and ys[k + 1] == 2 * a * ys[k] - ys[k - 1] for k in range(1, 400))
        for m in range(2, 30):                                     # the pair at 0 recurs, and then everything repeats
            p = next(p for p in range(1, 200) if (xs[p] - xs[0]) % m == 0 and (ys[p] - ys[0]) % m == 0)
            assert all((xs[k + p] - xs[k]) % m == 0 and (ys[k + p] - ys[k]) % m == 0 for k in range(400 - p))
seq = [F(3), F(5)]                                                 # inv 1: a_{n+1}a_{n-1} - a_n^2 = c
for _ in range(10): seq.append((seq[-1] ** 2 + 7) / seq[-2])
t = (seq[2] + seq[0]) / seq[1]
assert all(seq[n + 1] + seq[n - 1] == t * seq[n] for n in range(1, 11))
seq = [F(2), F(3)]                                                 # inv 2: (-1)^n c
for n in range(1, 11): seq.append((seq[-1] ** 2 + (-1) ** n * 2) / seq[-2])
t = (seq[2] - seq[0]) / seq[1]
assert all(seq[n + 1] - seq[n - 1] == t * seq[n] for n in range(1, 11))
for D in (2, 3, 7):                                                # approx 1, 2
    r = R(D)
    for y in range(1, 40):
        for x in range(1, 3 * y):
            N = x * x - D * y * y
            assert abs((Decimal(x) / y - r) - N / (y * (x + y * r))) < Decimal(10) ** -60
            if abs(Decimal(x) / y - r) < Decimal(1) / y ** 2: assert abs(N) < Decimal(x) / y + r
for m in range(1, 40):                                             # fibdiv 1, 2, 4
    for n in range(0, 40):
        assert fib[m + n] == fib[m] * fib[n + 1] + fib[m - 1] * fib[n]
        if n: assert gcd(fib[m], fib[n]) == fib[gcd(m, n)]
    assert fib[2 * m] == fib[m] * (2 * fib[m + 1] - fib[m]) and fib[2 * m + 1] == fib[m] ** 2 + fib[m + 1] ** 2
def zf(M): return next(k for k in range(1, 10 ** 5) if fib[k] % M == 0)
def pisano(M): return next(p for p in range(1, 10 ** 5) if fib[p] % M == 0 and fib[p + 1] % M == 1 % M)
for M in range(2, 120):                                            # fibdiv 3, 5
    z = zf(M); c = fib[z + 1] % M
    assert all((fib[n] % M == 0) == (n % z == 0) for n in range(1, 600))
    assert all((fib[z + n] - c * fib[n]) % M == 0 for n in range(200))
    assert (c * c - (-1) ** z) % M == 0
    o = next(o for o in (1, 2, 4) if pow(c, o, M) == 1 % M)
    assert pisano(M) == z * o
assert zf(27) == 36 and fib[37] % 27 == 26 and pisano(27) == 72 and zf(25) == 25 and fib[26] % 25 == 18

# ---------------- the opening and Section 1 ----------------
A = pos_sols(2, 7, 100)
assert A == [(3, 1), (5, 3), (13, 9), (27, 19), (75, 53)]
chainA = [(3, 1)]
while chainA[-1][0] < 100: x, y = chainA[-1]; chainA.append((3 * x + 4 * y, 2 * x + 3 * y))
assert [p for p in A if p in chainA] == [(3, 1), (13, 9), (75, 53)]
V["e-open"] = len(A)
x, y = 5 * 3 - 2 * 3 * 2, 3 * 3 - 5 * 2; assert (x, y) == (3, -1) and x * x - 2 * y * y == 7; V["c-open"] = y
# part 1 of unitpos: over all units of norm +1 or -1, x and y grow together
for D_ in [d for d in range(2, 60) if not sq(d)]:
    U_ = sorted((isqrt(D_ * y * y + n), y) for y in range(1, 400) for n in (1, -1) if D_ * y * y + n > 0 and sq(D_ * y * y + n))
    assert all(a[0] < b[0] and a[1] < b[1] for a, b in zip(U_, U_[1:]))
assert (4 * 2 + 3 * 1, 4 + 2) == (11, 6) and 11 ** 2 - 3 * 36 == 13 and (4 * 2 - 3, 2 - 4) == (5, -2)
x, y = 4 * 7 + 3 * 1 * 4, 4 * 4 + 1 * 7; assert x * x - 3 * y * y == 13; V["c-brahma"] = x
e = 3 + 2 * R(2); al = 41 + 29 * R(2)
k = next(k for k in range(10) if 1 <= al / e ** k < e); assert abs(al / e ** k - (1 + R(2))) < Decimal(10) ** -50
V["e-normalize"] = k
x, y = 3 * 2 + 5 * 1, 3 + 2; V["c-norm"] = x * x - 5 * y * y
x, y = 4, 1
for _ in range(3): x, y = 2 * x + 3 * y, x + 2 * y
assert x * x - 3 * y * y == 13; V["p-149"] = x
V["p-units2"] = len(units(2, 100))
# ---------------- Section 2 ----------------
def cf(D, n):
    a0 = isqrt(D); m, d, a, out = 0, 1, a0, [a0]
    for _ in range(n): m = d * a - m; d = (D - m * m) // d; a = (a0 + m) // d; out.append(a)
    return out
assert cf(7, 4) == [2, 1, 1, 1, 4] and cf(13, 5) == [3, 1, 1, 1, 1, 6] and cf(29, 5) == [5, 2, 1, 1, 2, 10]
assert cf(10, 2) == [3, 6, 6] and cf(34, 4) == [5, 1, 4, 1, 10]
S7 = [(x, y) for y in range(1, 10 ** 6) for x in [isqrt(7 * y * y + 1)] if x * x - 7 * y * y == 1 and x < 10 ** 6]
assert S7 == [(8, 3), (127, 48), (2024, 765), (32257, 12192), (514088, 194307)]; V["e-seven"] = len(S7)
y = next(y for y in range(1, 100) if sq(13 * y * y - 1)); assert y == 5 and 18 ** 2 - 13 * 25 == -1
V["c-thirteen"] = isqrt(13 * y * y - 1)
S3 = [(x, y) for y in range(1, 1000) for x in [isqrt(3 * y * y + 1)] if x * x - 3 * y * y == 1 and x < 1000]
S12 = [(x, y) for y in range(1, 1000) for x in [isqrt(12 * y * y + 1)] if x * x - 12 * y * y == 1]
assert S12[0] == (7, 2)
V["e-square"] = len([p for p in S3 if (p[0], p[1] // 2) not in S12 or p[1] % 2])
y = next(y for y in range(1, 100) if sq(10 * y * y + 1)); V["c-ten"] = isqrt(10 * y * y + 1)
y = next(y for y in range(1, 100) if sq(34 * y * y + 1)); V["e-34"] = isqrt(34 * y * y + 1)
assert not pos_sols(34, -1, 10 ** 6)
for a_, b_ in ((sp.Rational(5, 3), sp.Rational(1, 3)), (sp.Rational(3, 5), sp.Rational(1, 5))): assert a_ ** 2 - 34 * b_ ** 2 == -1
assert all(any((x * x - 34 * y * y + 1) % m == 0 for x in range(m) for y in range(m)) for m in range(2, 80))
assert all(not sq(29 * y * y + 1) and not sq(29 * y * y - 1) for y in range(1, 13)) and sq(29 * 13 ** 2 - 1)
V["p-29"] = next(isqrt(29 * y * y + 1) for y in range(1, 10 ** 4) if sq(29 * y * y + 1))
V["p-units5"] = len(units(5, 1000))
# ---------------- Section 3 ----------------
assert seeds(2, 7, (3, 2)) == [(3, -1), (3, 1)]
V["e-seeds7"] = len(seeds(2, 7, (3, 2)))
assert seeds(2, -7, (3, 2)) == [(-1, 2), (1, 2)]
V["c-neg7"] = len(seeds(2, -7, (3, 2)))
assert seeds(3, 13, (2, 1)) == [(4, -1), (5, -2)]
V["e-13"] = len(pos_sols(3, 13, 1000))
# c-chains: only (C) is always true. Two chains for n=7, D=2; conjugates (4,1), (4,-1) in different chains; a negative seed
assert len(seeds(2, 7, (3, 2))) == 2 and len(seeds(2, 7, (17, 12))) == 4 and len(seeds(3, 13, (7, 4))) == 4 and len(seeds(7, 2, (127, 48))) == 2
V["c-chains"] = "C"
assert seeds(7, 2, (8, 3)) == [(3, 1)]
V["p-gen7"] = len(pos_sols(7, 2, 10 ** 4))
V["p-neg7"] = len(pos_sols(2, -7, 1000))
# ---------------- Section 4 ----------------
P = [(1, 0)]
for _ in range(110): x, y = P[-1]; P.append((3 * x + 4 * y, 2 * x + 3 * y))
V["e-trace"] = P[100][0] % 100
assert [q[0] % 100 for q in P[:32]] == [1, 3, 17, 99, 77, 63, 1, 43, 57, 99, 37, 23, 1, 83, 97, 99, 97, 83, 1, 23, 37,
                                        99, 57, 43, 1, 63, 77, 99, 17, 3, 1, 3]   # the list in the solution
assert [p[0] for p in P[:6]] == [1, 3, 17, 99, 577, 3363]; V["c-trace"] = P[5][0]
k = next(k for k in range(1, 100) if P[k][1] % 13 == 0)
assert P[k][0] % 13 == 12; V["e-zero"] = k
assert next(p for p in range(1, 100) if (P[p][0] % 13, P[p][1] % 13) == (1, 0)) == 14          # the period modulo 13 in the solution
assert next(p for p in range(1, 100) if P[p][1] % 7 == 0) == 3
V["c-period"] = next(p for p in range(1, 100) if (P[p][0] % 7, P[p][1] % 7) == (1, 0))
r = sp.sqrt(sp.Integer(2))                                         # e-smt23: run the defining relation
Fs = [sp.Integer(2), sp.Integer(3)]
for n in range(1, 8): Fs.append(sp.nsimplify((Fs[n] ** 2 + (-1) ** n * 2) / Fs[n - 1]))
p_, q_ = sp.symbols("p q")
sol = sp.solve([Fs[2] - p_ * Fs[1] - q_ * Fs[0], Fs[3] - p_ * Fs[2] - q_ * Fs[1]], [p_, q_])
assert all(sp.simplify(Fs[n + 1] - sol[p_] * Fs[n] - sol[q_] * Fs[n - 1]) == 0 for n in range(1, 7))
rr = sp.Poly(sp.Symbol("u") ** 2 - sol[p_] * sp.Symbol("u") - sol[q_]).all_roots()
V["e-smt23"] = "sqrt(17)/2"; assert sp.simplify(abs(rr[0] - rr[1]) - sp.sqrt(17) / 2) == 0
S = [(x, y) for y in range(1, 10 ** 6) for x in [isqrt(2 * y * y + 7)] if x * x - 2 * y * y == 7 and x < 10 ** 6]
V["p-filter"] = len([1 for x, y in S if y % 3 == 0])
getcontext().prec = 1600                                           # p-bmt16: 708 digits, 10^-707 below an integer
big = (R(6) + R(7)) ** 1000; V["p-bmt16"] = int(big) % 100
assert big - int(big) > Decimal("0.999")
getcontext().prec = 80
# ---------------- Section 5 ----------------
r2 = R(2)
V["e-approx"] = len([1 for y in range(1, 1001) for x in range(1, 2 * y) if 0 < Decimal(x) / y - r2 < Decimal(1) / (2 * y * y)])
assert Decimal(7) / 5 < r2; V["c-sign"] = 49 - 50
V["p-below"] = len([1 for y in range(1, 1001) for x in range(1, 2 * y) if 0 < r2 - Decimal(x) / y < Decimal(1) / (y * y)])
def length98(x):
    s = [1000, x]
    while s[-1] >= 0: s.append(s[-2] - s[-1])
    return len(s)
L = max(length98(x) for x in range(1, 1001)); best = [x for x in range(1, 1001) if length98(x) == L]
assert len(best) == 1; V["p-aime98"] = best[0]
# ---------------- Section 6 ----------------
V["e-gcd"] = gcd(fib[2024], fib[1001])
V["c-z"] = zf(7)
V["e-pisano"] = pisano(7)
assert fib[10] == 55 and fib[11] == 89; V["c-doubling"] = 55 * (2 * 89 - 55); assert fib[20] == V["c-doubling"]
V["c-count12"] = sum(1 for n in range(1, 1001) if fib[n] % 12 == 0)
s = sum(F(fib[2 * n], fib[n]) for n in range(1, 11)); assert s == 319
LETTER["2024-amc-10b-23"] = ("B", 319); V["e-amc24"] = "B"
V["p-100"] = fib[2024] % 100
f0 = [1, 1]
for _ in range(98): f0.append(f0[-1] + f0[-2])
co = [0, 0, 0]
for v in f0: co[v % 3] += 1                                        # x^v = x^(v mod 3) modulo x^3 - 1
V["p-chmmc10"] = 2 * co[2] + co[1]
N = sum(comb(a, b) for a in range(100) for b in range(100) if (a + b) % 2 == 0 and a + b < 100)
V["p-pumac10"] = N % 144
a = [F(5, 2), F(2), F(5, 2)]                                       # p-chmmc17: exact terms first, then exponents
for n in range(2, 22): a.append(a[n] * a[n - 1] - a[n - 2])
c = [1, 0, 1]
for n in range(2, 3000): c.append(c[-1] + c[-2])
assert all(a[n] == 2 ** c[n] + F(1, 2 ** c[n]) for n in range(23))
lucky = [m for m in range(3000) if (pow(4, c[m], 13) + pow(2, c[m], 13) + 1) % 13 == 0]
assert all(((a[m].numerator + a[m].denominator) % 13 == 0) == (m in lucky) for m in range(23))
V["p-chmmc17"] = lucky[100]
g = [1, 1]
for i in range(2, 2012):
    n = i // 2
    g.append((g[2 * n - 1] ** 2 + g[2 * n - 2] ** 2) % 216 if i % 2 else (2 * g[2 * n - 1] * g[2 * n - 2] - g[2 * n - 2] ** 2) % 216)
G = [1, 1]
for i in range(2, 30):
    n = i // 2
    G.append(G[2 * n - 1] ** 2 + G[2 * n - 2] ** 2 if i % 2 else 2 * G[2 * n - 1] * G[2 * n - 2] - G[2 * n - 2] ** 2)
assert all(v > 0 for v in G)                                       # the terms are positive, as stated
V["p-pumac11"] = g[2011]
# ---------------- Review ----------------
def ok97(k):
    rr = F(k, 10000); cands = {F(1, n) for n in range(1, 60)} | {F(2, n) for n in range(1, 120)}
    d = min(abs(rr - q) for q in cands)
    return abs(rr - F(2, 7)) == d and sum(1 for q in cands if abs(rr - q) == d) == 1
assert not any(ok97(k) for k in list(range(0, 2400)) + list(range(3200, 10000, 7)))
V["r-aime97"] = sum(1 for k in range(2400, 3200) if ok97(k))
V["r-pell6"] = len(pos_sols(6, 1, 10 ** 4))
V["r-neg2"] = len(pos_sols(2, -1, 10 ** 4))
def a9(a1, a2):
    for _ in range(7): a1, a2 = a2, a1 + a2
    return a2
cnt = {}
for a1 in range(1, 800):
    for a2 in range(a1, 800):
        v = a9(a1, a2)
        if v <= 2000: cnt[v] = cnt.get(v, 0) + 1
V["r-aime02"] = min(k for k, v in cnt.items() if v > 1)
assert seeds(5, 4, (9, 4)) == [(2, 0), (3, 1), (7, 3)]
V["r-gen5"] = len(seeds(5, 4, (9, 4)))
V["r-z100"] = zf(100)
# ---------------- Challenge ----------------
best = None                                                        # h-amc22, from the statement
for s_ in range(1, 4000, 2):                                       # (r+1)^2 = 9/4 (s+1)^2 needs s odd
    r_ = 3 * (s_ + 1) // 2 - 1
    tot = (r_ + 1) ** 2 + (s_ + 1) ** 2 - (s_ + 1)                 # R and S share s+1 points on the y-axis
    if tot % 4 or not sq(tot // 4): continue
    t_ = isqrt(tot // 4) - 1
    for a_ in range(0, t_ + 1):                                    # T reaches a units into S, t-a into R
        if a_ <= s_ and t_ <= s_ and t_ - a_ <= r_ and \
           F((a_ + 1) * (t_ + 1), (s_ + 1) ** 2) == 27 * F((t_ - a_ + 1) * (t_ + 1), (r_ + 1) ** 2):
            if best is None or r_ + s_ + t_ < best: best = r_ + s_ + t_
assert best == 337; LETTER["2022-amc-10a-25"] = ("B", 337); V["h-amc22"] = "B"
def ok19(k):
    for a1 in range(29):
        for b1 in range(1, 29):
            A_, B_ = [0, a1], [1, b1]
            for n in range(1, k):
                A_.append((A_[n] + A_[n - 1] * pow(B_[n], 2019, 29)) % 29); B_.append(B_[n] * B_[n - 1] % 29)
            if A_[k] or B_[k] != 1: return False
    return True
V["h-cmimc19"] = next(k for k in range(1, 400) if ok19(k))
X, Y = [None, 1, 1], [None, 1, 1]                                  # h-hmmt12
for n in range(3, 2013):
    X.append((X[n - 1] * Y[n - 2] + X[n - 2] * Y[n - 1]) % 100); Y.append((Y[n - 1] * Y[n - 2] - X[n - 1] * X[n - 2]) % 100)
Xe, Ye = [None, 1, 1], [None, 1, 1]
for n in range(3, 26):
    Xe.append(Xe[n - 1] * Ye[n - 2] + Xe[n - 2] * Ye[n - 1]); Ye.append(Ye[n - 1] * Ye[n - 2] - Xe[n - 1] * Xe[n - 2])
I = sp.I
assert all(sp.expand((1 + I) ** fib[n]) == Ye[n] + I * Xe[n] for n in range(1, 26))   # w_n = (1+i)^(F_n)
sign = [0, 1, 1, 1, 0, -1, -1, -1][fib[2012] % 8]                  # sign of Im (1+i)^F
assert all((Xe[n] > 0) - (Xe[n] < 0) == [0, 1, 1, 1, 0, -1, -1, -1][fib[n] % 8] for n in range(1, 26))
assert sign != 0; V["h-hmmt12"] = (sign * X[2012]) % 100
best = 0                                                           # h-aime08, n below 2 million
for n in range(1, 2 * 10 ** 6):
    v = 4 * n * n - 1                                              # n^2 = 3m^2 + 3m + 1 iff 4n^2 - 1 = 3(2m+1)^2
    if v % 3 == 0 and sq(v // 3) and sq(2 * n + 79): best = n
V["h-aime08"] = best
a = [None, 3, 3]
for n in range(2, 2007):
    assert (a[n] ** 2 + 2007) % a[n - 1] == 0; a.append((a[n] ** 2 + 2007) // a[n - 1])
V["h-aime07"] = (a[2007] ** 2 + a[2006] ** 2) // (a[2007] * a[2006])

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-smt23", "2023-smt-general-25"), ("e-amc24", "2024-amc-10b-23")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert got == str(V[iid]).replace(" ", ""), (iid, LIVE[slug], V[iid])

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    s = [n for n in range(1, 400000) if isqrt(2 * n + 1)**2 == 2 * n + 1 and isqrt(3 * n + 1)**2 == 3 * n + 1]; return s[2]
V["p-own-two"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-threechains"] = sum(1 for y in range(1, 4000) if isqrt(9 + 10 * y * y) ** 2 == 9 + 10 * y * y and isqrt(9 + 10 * y * y) < 10 ** 4)
# isqrt(2 y^2) = x is the integer below y*sqrt(2); y*sqrt(2) < x + 1/100 is 2(100y)^2 < (100x + 1)^2
V["p-justover"] = next(y for y in range(1, 1000) if 2 * (100 * y) ** 2 < (100 * isqrt(2 * y * y) + 1) ** 2)

finish("number-theory-3/N3.7", V, LETTER)
