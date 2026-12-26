#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.6 (Advanced Diophantine Equations and Integer Bounds).

Every answer is recomputed by direct search over boxes large enough to hold every solution (the chapter's
bounds prove that nothing lies outside them), by exact rational arithmetic, or by dynamic programming over
representable amounts, never by the chapter's parametrizations, divisor counts or descent. The theorems of
the chapter are checked on all small cases. The shared end (verify/common.py) compares the chapter and the
live keys; the archive Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/n3_06.py
"""
import itertools, math, sys
from fractions import Fraction as F
from math import gcd, isqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

V, LETTER = {}, {}
def sq(n): return n >= 0 and isqrt(n) ** 2 == n
def rep(gens, N):
    R = [False] * (N + 1); R[0] = True
    for n in range(1, N + 1): R[n] = any(n >= g and R[n - g] for g in gens)
    return R
def frob(gens, N=4000):
    R = rep(gens, N); non = [n for n in range(1, N + 1) if not R[n]]
    assert all(R[N - 200:])                                        # the tail is full, so the search is complete
    return max(non), len(non)
def recip_pairs(m, n, lim=None):
    """Unordered {x,y} with 1/x+1/y=m/n, by search: x<=y forces n/m < x <= 2n/m."""
    out = []
    for x in range(n // m + 1, 2 * n // m + 1):
        r = F(m, n) - F(1, x)
        if r > 0 and r.numerator == 1 and r.denominator >= x: out.append((x, r.denominator))
    return out

# ---------------- the theorems on small cases ----------------
for a in range(1, 13):                                             # lin
    for b in range(1, 13):
        g = gcd(a, b)
        for n in range(g, 120, g):
            pos = [(x, (n - a * x) // b) for x in range(1, n) if n - a * x > 0 and (n - a * x) % b == 0]
            x0 = next(x for x in range(-b, b) if (n - a * x) % b == 0); y0 = (n - a * x0) // b
            ap, bp = a // g, b // g
            ts = [t for t in range(-300, 300) if (1 - x0) / bp <= t <= (y0 - 1) / ap]
            assert sorted((x0 + bp * t, y0 - ap * t) for t in ts) == pos
            for m in range(2, 7):
                for r in range(m):
                    cls = [t for t in range(0, 6 * m * bp) if (x0 + bp * t) % m == r]
                    h = gcd(bp, m)
                    if (r - x0) % h: assert not cls
                    else: assert cls and all((u - cls[0]) % (m // h) == 0 for u in cls) and len(cls) == 6 * bp * h
for m in range(1, 7):                                              # recip
    for n in range(1, 80):
        if gcd(m, n) != 1: continue
        ordered = sorted((x, n * x // (m * x - n)) for x in range(1, n * n + n + 2)
                         if m * x > n and (n * x) % (m * x - n) == 0)
        divs = [d for d in sp.divisors(n * n) if (d + n) % m == 0]
        assert all(((n * n // d) + n) % m == 0 for d in divs)
        assert ordered == sorted(((d + n) // m, (n * n // d + n) // m) for d in divs)
        un = recip_pairs(m, n)
        diag = any(x == y for x, y in un)
        assert diag == ((2 * n) % m == 0) == (m <= 2)                # the diagonal needs m | 2n, so m = 1 or 2
        if m >= 3: assert 2 * len(un) == len(divs)
def tri120(P):
    S = set()
    for x in range(1, P):
        for y in range(x, P - x):
            z2 = x * x + x * y + y * y; z = isqrt(z2)
            if z * z == z2 and gcd(x, y) == 1 and x + y + z <= P: S.add((x, y, z))
    return S
T300 = tri120(300); seen = {}
for m in range(2, 40):                                             # eis
    for n in range(1, m):
        if gcd(m, n) != 1: continue
        x, y, z = m * m - n * n, 2 * m * n + n * n, m * m + m * n + n * n
        assert x * x + x * y + y * y == z * z
        g = gcd(gcd(x, y), z); assert g == (3 if (m - n) % 3 == 0 else 1)
        t = F(n, m); X = (1 - t * t) / (1 + t + t * t); Y = t * (2 + t) / (1 + t + t * t)
        assert X * X + X * Y + Y * Y == 1 and Y == t * (X + 1)
        if g == 1:
            key = (min(x, y), max(x, y), z)
            assert key not in seen; seen[key] = (m, n)
            assert x + y + z == (2 * m + n) * (m + n)
assert {k for k in seen if sum(k) <= 300} == T300
for k in range(1, 12):                                             # jump
    sols = [(x, y) for x in range(1, 400) for y in range(x, 400) if x * x + y * y + 1 == k * x * y]
    assert (k == 3) == bool(sols)
    for x, y in sols:
        if x < y: assert 1 <= k * x - y <= x
chain = [(1, 1)]
while chain[-1][1] < 400: x, y = chain[-1]; chain.append((y, 3 * y - x))
assert [p for p in chain if p[1] < 400] == [(x, y) for x in range(1, 400) for y in range(x, 400)
                                           if x * x + y * y + 1 == 3 * x * y]
for gens in [(6, 7, 11), (6, 9, 10), (9, 10, 14), (8, 11, 13), (5, 8, 9), (7, 10, 12), (4, 9), (10, 14, 19)]:
    a = gens[0]; R = rep(gens, 3000)                               # apery
    mr = [min(n for n in range(3001) if R[n] and n % a == r) for r in range(a)]
    assert all(R[n] == (n >= mr[n % a]) for n in range(3001))
    big, cnt = frob(gens)
    assert big == max(mr) - a and cnt == sum(v // a for v in mr)
R = rep((12, 18, 20), 600); R2 = rep((6, 9, 10), 300)
assert all(R[2 * k] == R2[k] for k in range(300)) and not any(R[n] for n in range(1, 600, 2))

# ---------------- the opening ----------------
pairs = [(x, y) for x in range(1, 1001) for y in range(x, 1001) if x * x + y * y + 1 == 3 * x * y]
V["e-open"] = len(pairs)
assert (233, 610) in pairs; nb = (610, 3 * 610 - 233); assert nb[0] ** 2 + nb[1] ** 2 + 1 == 3 * nb[0] * nb[1]
V["c-open"] = nb[1]

# ---------------- §1 linear families ----------------
V["e-smt23"] = min(x + y for x in range(1, 50) for y in range(1, 50) if 43 * x + 47 * y == 2023)
def lin_sols(a, b, N): return [(x, (N - a * x) // b) for x in range(1, N) if N - a * x > 0 and (N - a * x) % b == 0]
V["c-lin"] = len(lin_sols(7, 11, 1000))
S = [p for p in lin_sols(7, 12, 1000) if p[0] % 5 == 3]
assert not any(p[0] % 5 == 3 and p[1] % 5 == 3 for p in lin_sols(7, 12, 1000))
V["e-band"] = len(S)
V["c-xy"] = sum(1 for x, y in S if x > y)
V["p-first"] = next(N for N in range(1000, 5000) if sum(1 for x, y in lin_sols(7, 12, N) if x % 5 == 3) >= 3)
V["c-3var"] = sum(1 for y in range(1, 30) for z in range(1, 30) if 30 - 2 * y - 3 * z >= 1)
amc26 = min(a + b for a in range(1, 102) for b in range(1, 80) if 20 * a + 26 * b == 2026)
assert amc26 == 80; V["p-amc26"] = "B"; LETTER["2026-amc-12b-9"] = ("B", 80)
best = 0
for a in range(6):
    for b in range(14):
        for c in range(34):
            for d in range(85):
                r = 3375 - 625 * a - 250 * b - 100 * c - 40 * d
                if r >= 0 and r % 16 == 0: best = max(best, a + b + c + d + r // 16)
V["p-hmmt15"] = best
def cnt09(N): return sum(1 for x in range(1, N // 4 + 1) for y in range(1, N // 3 + 1)
                         if N - 4 * x - 3 * y >= 2 and (N - 4 * x - 3 * y) % 2 == 0)
V["p-aime09"] = (cnt09(2009) - cnt09(2000)) % 1000

# ---------------- §2 factorization and reciprocal pairs ----------------
for a in range(7):
    for b in range(7):
        k5 = len(recip_pairs(3, 2 ** a * 5 ** b))
        assert k5 == ((2 * a * b + a + b + 1) // 2 if (a + b) % 2 else a * b + (a + b) // 2)
        k7 = len(recip_pairs(3, 2 ** a * 7 ** b))
        assert k7 == ((a + 1) * (2 * b + 1) // 2 if a % 2 else a * (2 * b + 1) // 2)
assert sorted(recip_pairs(3, 10)) == [(4, 20), (5, 10)]
V["e-egypt"] = len(recip_pairs(3, 2000))
V["c-egypt200"] = len(recip_pairs(3, 200))
V["e-seven"] = len(recip_pairs(3, 392))
V["c-m1"] = len(recip_pairs(1, 12))
V["p-five"] = len(recip_pairs(5, 2 ** 6 * 3 ** 4))
V["r-two"] = len(recip_pairs(2, 675))
# MBMT 2017: ordered (x,y,z) with 1/x+1/y+1/z = 2018/2017; sum of x+y+z over them, mod 1000
r = F(2018, 2017); base = []
for x in range(1, 4):
    r1 = r - F(1, x)
    if r1 <= 0: continue
    for y in range(x, int(2 / r1) + 2):
        r2 = r1 - F(1, y)
        if r2 > 0 and r2.numerator == 1 and r2.denominator >= y: base.append((x, y, r2.denominator))
T = {p for s in base for p in itertools.permutations(s)}
V["p-mbmt17"] = sum(sum(t) for t in T) % 1000
def chm_ok(a):
    for b in range(1, 20000):
        num = b * b - 2026 * a
        if num > 0 and (2026 * b * b) % num == 0: return True
    return False
V["p-chmmc26"] = next(a for a in range(1, 50) if chm_ok(a))
assert not chm_ok(1) and not chm_ok(2)                             # 1 and 2 fail in the searched range
N = 2 * 10 ** 6; c = 0                                             # (3x+7y)(x+3y) = 2,000,000 over the integers
for u in sp.divisors(N):
    for U in (u, -u):
        W = N // U
        if (3 * U - 7 * W) % 2 == 0 and (3 * W - U) % 2 == 0: c += 1
assert c == 84; V["p-umd18"] = "D"; LETTER["2018-umd-hsmc-part-i-25"] = ("D", 84)
ah = sum(1 for m in range(-200, 200) for n in range(-200, 200) if m * n >= 0 and m ** 3 + n ** 3 + 99 * m * n == 33 ** 3)
assert ah == 35; V["p-ahsme99"] = "D"; LETTER["1999-ahsme-30"] = ("D", 35)
for p in sp.primerange(2, 100):
    if any(sq(b ** 4 - p ** 3) and b ** 4 > p ** 3 for b in range(1, 3000)): V["p-cmimc17"] = p; break

# ---------------- §3 quadratic forms ----------------
P100 = tri120(100)
V["e-120count"] = len(P100)
naive = sum(1 for m in range(2, 20) for n in range(1, m) if gcd(m, n) == 1
            and (m * m - n * n) + (2 * m * n + n * n) + (m * m + m * n + n * n) <= 100)
assert naive != len(P100)                                          # forgetting the factor 3 gives a different count
x, y, z = 25 - 4, 20 + 4, 25 + 10 + 4; g = gcd(gcd(x, y), z); assert g == 3
assert (x // g, y // g, z // g) == (7, 8, 13) and (7, 8, 13) in P100
V["c-52"] = z // g
X2 = {(x, y, isqrt(x * x + 2 * y * y)) for x in range(1, 101) for y in range(1, 101)
      if sq(x * x + 2 * y * y) and isqrt(x * x + 2 * y * y) <= 100 and gcd(x, y) == 1}
par = [(abs(m * m - 2 * n * n), 2 * m * n, m * m + 2 * n * n) for m in range(1, 11, 2) for n in range(1, 8)
       if gcd(m, n) == 1 and m * m + 2 * n * n <= 100]
assert len(par) == len(set(par)) and set(par) == X2                # each triple once
V["p-x2y2"] = len(X2)
for a in range(-100, 101):
    for b in range(a, 101):
        cc = -a - b
        if a * b + b * cc + cc * a == -2011: V["p-aime11"] = abs(a) + abs(b) + abs(cc)

# ---------------- §4 bounding and descent ----------------
bestp = None
for a in range(1, 101):
    for b in range(a, 101):
        if ((a + b) * (a + b + 1)) % (a * b) == 0 and (bestp is None or (b, a) > (bestp[1], bestp[0])): bestp = (a, b)
V["e-hmmt17"] = "(%d,%d)" % bestp
P2 = [(x, y) for x in range(1, 1001) for y in range(x, 1001) if (x * x + y * y + 2) % (x * y) == 0]
assert {(x * x + y * y + 2) // (x * y) for x, y in P2} == {4}
V["p-k2"] = len(P2)
M = set()
for x in range(1, 1001):
    for y in range(x, 1001):
        D = 9 * x * x * y * y - 4 * (x * x + y * y)
        if D >= 0 and sq(D):
            r = isqrt(D)
            for zz in ((3 * x * y + r) // 2, (3 * x * y - r) // 2):
                if (3 * x * y + r) % 2 == 0 and y <= zz <= 1000 and x * x + y * y + zz * zz == 3 * x * y * zz: M.add((x, y, zz))
V["e-markov"] = len(M)
assert 13 ** 2 + 34 ** 2 + 1325 ** 2 == 3 * 13 * 34 * 1325   # e-markov names (13,34,1325) as leaving the box
# c-markov: the other root in the first variable of (2,29,169), found by solving the quadratic, not by 3yz - x
ck = sp.symbols("ck"); assert 4 + 29 ** 2 + 169 ** 2 == 3 * 2 * 29 * 169
nz = [int(r) for r in sp.solve(ck ** 2 - 3 * 29 * 169 * ck + 29 ** 2 + 169 ** 2, ck) if r != 2]
assert len(nz) == 1 and nz[0] > 1000 and (nz[0], 29, 169) not in M
V["c-markov"] = nz[0]
V["p-hmmt09"] = sum(1 for t in itertools.product(range(1, 11), repeat=5) if sum(t) <= 10 and math.prod(t) <= sum(t))
gim = set()
def rec(rem, prod, tup):
    if rem == 0: gim.add(tup); return
    for k in range(max(2, -(-rem.denominator // rem.numerator)), 2025):
        if prod * k > 2024: break
        rec(rem - F(1, k), prod * k, tup + (k,))
rec(F(1), 1, ())
gim.add((1,))                                                      # the one-term tuple (1), product 1
V["p-gimy"] = len(gim)

# ---------------- §5 Frobenius ----------------
V["e-6711"], V["c-gaps"] = frob((6, 7, 11))
V["p-8"] = frob((8, 11, 13))[0]
V["r-frob"] = frob((9, 10, 14))[0]
# c-cert: the student's attainable table for 5, 7, 9 fails the certificate; the true least table and gap
T = rep((5, 7, 9), 400); stud = [0, 21, 7, 18, 9]
assert all(T[m] for m in stud)                                     # every entry is payable
least = [min(n for n in range(400) if T[n] and n % 5 == r) for r in range(5)]
assert least == [0, 16, 7, 18, 9] and stud[2] + 9 < stud[1]        # (B)'s failing inequality
assert frob((5, 7, 9))[0] == 13 and 21 - 5 != 13 and 21 != 13      # (A) and (C) give 16 and 21
V["c-cert"] = "B"
R = rep((12, 18, 20), 3000)
assert all(R[n] == (n % 2 == 0 and rep((6, 9, 10), 1500)[n // 2]) for n in range(3001))
V["e-common"] = max(n for n in range(0, 3001, 2) if not R[n])
oc = [n for n in range(9, 400, 2) if not sp.isprime(n)]
S2 = {a + b for a in oc for b in oc}
assert all(n in S2 for n in range(40, 400, 2))
V["p-aime84"] = max(n for n in range(2, 400, 2) if n not in S2)
def Sg(a, b, N): return {a * m + b * n for m in range(N // a + 1) for n in range(N // b + 1) if a * m + b * n <= N}
A = Sg(18, 32, 3000)
V["p-bmt13"] = sum(x for x in range(1, 3000) if A <= Sg(3, x, 3000))

# ---------------- §6 exponential equations ----------------
pw = [(a, b) for a in range(1, 200) for b in range(1, 130) if 2 ** a + 1 == 3 ** b]
assert pw == [(1, 1), (3, 2)]; V["e-pow"] = max(3 ** b for a, b in pw)
sg = [(a, b) for a in range(1, 200) for b in range(1, 130) if 2 ** a - 1 == 3 ** b]
assert sg == [(2, 1)]; V["c-sign"] = sg[0][0]
def v2(n): return (n & -n).bit_length() - 1
assert all(v2(3 ** n - 1) < n for n in range(5, 400))
V["e-v2"] = sum(n for n in range(1, 400) if (3 ** n - 1) % 2 ** n == 0)
assert all(v2(17 ** n - 1) < n for n in range(9, 400))
V["p-17"] = sum(n for n in range(1, 400) if (17 ** n - 1) % 2 ** n == 0)
assert all(v2(17 ** n + 1) == 1 for n in range(1, 400))
V["c-plus"] = max(k for k in range(1, 20) if (17 ** 1 + 1) % 2 ** k == 0)
cm = [n for n in range(0, 300) if sq((n - 1) * 2 ** n + 1)]
cm += [n for n in range(-60, 0) if (lambda v: v.denominator == 1 and sq(v.numerator))(F(n - 1) * F(2) ** n + 1)]
V["e-cmimc18"] = ",".join(str(n) for n in sorted(cm))
um = [n for n in range(0, 5000) if sq(4 ** 37 + 4 ** 1000 + 4 ** n)]
assert max(um) == 1962; V["p-umd10"] = "C"; LETTER["2010-umd-hsmc-part-i-25"] = ("C", 1962)
xs = [1]                                                           # x = y = 1: 1^2 = 1^0
assert all(y ** (y - 1) != 1 for y in range(2, 50))
for x in range(2, 400):
    for y in range(x + 1, 400000):
        if (x + y) * math.log(x) < (y - x) * math.log(y) - 1e-9 and y > 10 * x + 100: break
        if abs((x + y) * math.log(x) - (y - x) * math.log(y)) < 1e-7 and x ** (x + y) == y ** (y - x):
            xs.append(x); break
    if len(xs) == 5: break
V["p-pumac25"] = sum(xs)

# ---------------- review ----------------
V["r-aime10"] = sum(1 for a3 in range(3) for a2 in range(100) for a1 in range(100) if 0 <= 2010 - 1000 * a3 - 100 * a2 - 10 * a1 <= 99)
am = sum(1 for a in range(1, 3000) for b in range(1, 3000) if a * b + 63 == 20 * math.lcm(a, b) + 12 * gcd(a, b))
assert am == 2; V["r-amc18"] = "B"; LETTER["2018-amc-10b-23"] = ("B", 2)
best = 0
for b in range(1, 20000):
    a = b + 60
    if sq(a * b) and not sq(a + b + 2 * isqrt(a * b)): best = max(best, a + b)
V["r-aime03"] = best
W = list(range(2, 24)) + list(range(25, 29)) + [43, 47]            # a witness set for SMT 2021 NT 9
assert math.prod(F(n - 1, n) for n in W) == F(72, 2021) and len(W) == 28
for k in range(2, 28):                                             # k distinct integers > 1 give a product at least
    assert math.prod(F(n - 1, n) for n in range(2, k + 2)) > F(72, 2021)   # that of 2..k+1, which is too big
V["r-smt21"] = len(W)

# ---------------- challenge ----------------
S16 = {n for n in range(1, 51) for a in range(1, 2 * n + 1) for b in range(a + 1, 2 * n + 1) if a * a + b * b == n * (a + b)}
V["h-cmimc16"] = len(S16)
V["h-smt22"] = sum(1 for x in range(2, 201, 2) for y in range(2, 201, 2) for z in range(2, 201, 2) if x * x + 2 * y * y + z * z == x * y * z)
ns = {1000 - 111 * c - 11 * b + 2 * b + 3 * c for c in range(10) for b in range((1000 - 111 * c) // 11 + 1)}
V["h-aime04"] = len(ns)
bm = [(p, q, r) for p in range(40) for q in range(25) for r in range(80) if sq(3 ** p * 21 ** q + 9 * 2 ** r)]
assert sorted(bm) == sorted([(0, 0, 5), (3, 0, 0), (3, 1, 0), (1, 1, 1), (2, 1, 2), (2, 0, 3), (4, 0, 4), (0, 2, 5), (4, 2, 8)])
for t in range(42):                                                # the BMT congruence obstructions
    if pow(3, t, 49) == 2:                                         # 3^t - 7^q = 2: then q = 1 mod 3, and 43 kills it
        assert t == 26
        for q in range(126):
            if q % 3 == 1: assert (pow(3, t, 43) - pow(7, q, 43) - 2) % 43
    if pow(3, t, 49) == 45:                                        # 7^q - 3^t = 4: 13 forces q = 1 mod 12, 9 forces q = 2 mod 3
        assert t == 31
        for q in range(36):
            assert not ((pow(7, q, 13) - pow(3, t, 13) - 4) % 13 == 0 and pow(7, q, 9) == 4)
assert sp.n_order(2, 49) == 21 and (2 ** 21 - 1) % 127 == 0
V["h-bmt25"] = sum(100 * p + 10 * q + r for p, q, r in bm)
def f_brute(b, c):
    best = 10 ** 9
    for zz in range(1, 1000 // c + 2):
        for yy in range(1, 200):
            if yy + zz >= best: break
            sums = sorted({j * b + k * c for j in range(yy + 1) for k in range(zz + 1) if j * b + k * c <= 1000})
            xx = 1000 - sums[-1]
            for s, t in zip(sums, sums[1:]): xx = max(xx, t - s - 1)
            best = min(best, max(xx, 1) + yy + zz)
    return best
def f_form(b, c):
    y0 = max(1, -(-c // b) - 1); return b - 1 + y0 + -(-(1001 - b * (1 + y0)) // c)
for c in range(3, 92):
    for b in range(2, c):
        y0 = max(1, -(-c // b) - 1)
        assert b * (1 + y0) >= c and b - 1 + y0 <= c - 1 and ((b - 1 + y0 == c - 1) == (b == c - 1) or c <= 3)
        if c in (5, 8, 11, 12, 20, 40, 60, 87, 88, 89): assert f_form(b, c) == f_brute(b, c), (b, c)
    if c <= 10: assert all(f_form(b, c) >= 100 for b in range(2, c))
    if 12 <= c <= 86: assert c + -(-1001 // c) - 2 <= 96
cs = [c for c in range(3, 92) if any(f_form(b, c) == 97 for b in range(2, c))]
assert cs[:3] == [11, 88, 89]
V["h-aime22"] = sum(cs[:3])

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-smt23", "2023-smt-general-7"), ("e-hmmt17", "2017-hmmt-february-algebra-and-number-theory-8"),
                  ("e-cmimc18", "2018-cmimc-number-theory-2")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert got == str(V[iid]).replace(" ", ""), (iid, LIVE[slug], V[iid])

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-z91"] = sum(1 for x in range(1, 91) for y in range(x, 91) if x * x + x * y + y * y == 91 ** 2)

finish("number-theory-3/N3.6", V, LETTER)
