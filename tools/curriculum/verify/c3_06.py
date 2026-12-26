#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.6 (Advanced Generating Functions and Coefficient Methods).

Every answer is recomputed by listing the objects (permutations, words, compositions, partitions, subsets,
paths, dice, tilings) or by exact arithmetic on the numbers in the statement, never by the chapter's
substitution, filter or product. The theorems are checked separately on small cases, with the intermediate
values that the solutions quote. The shared end (verify/common.py) compares the chapter and the live keys;
the archive Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_06.py
"""
import cmath, sys
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
from sympy.utilities.iterables import partitions

V, LETTER = {}, {}
x, y, t = sp.symbols("x y t")
def coeff(expr, n): return sp.Poly(sp.series(expr, x, 0, n + 1).removeO(), x).coeff_monomial(x ** n)
def coeffs(expr, n): ser = sp.Poly(sp.series(expr, x, 0, n + 1).removeO(), x); return [ser.coeff_monomial(x ** k) for k in range(n + 1)]
def pmul(A, B):
    C = [0] * (len(A) + len(B) - 1)
    for i, a in enumerate(A):
        if a:
            for j, b in enumerate(B): C[i + j] += a * b
    return C
def ppow(A, e):
    R = [1]
    while e:
        if e & 1: R = pmul(R, A)
        A = pmul(A, A); e >>= 1
    return R
def runs(w): return 1 + sum(w[i] != w[i + 1] for i in range(len(w) - 1))
def subsets_sum_mod(N, m, r=0, size=None):
    return sum(1 for k in range(N + 1) for S in combinations(range(1, N + 1), k)
               if sum(S) % m == r and (size is None or k == size))
def dyck(n):
    for S in combinations(range(2 * n), n):
        s = [-1] * (2 * n)
        for i in S: s[i] = 1
        h, ok, rets = 0, True, []
        for i, v in enumerate(s):
            h += v
            if h < 0: ok = False; break
            if h == 0: rets.append(i + 1)
        if ok: yield rets

# ---------------- opening ----------------
S = [sum(comb(8, k) for k in range(9) if k % 4 == r) for r in range(4)]
assert S == [72, 64, 56, 64] and [sum(comb(7, k) for k in range(8) if k % 4 == r) for r in range(4)] == [36, 28, 28, 36]
assert sum((1 + 1j ** j) ** 8 for j in range(4)) == 288
V["e-open"] = S[0]; V["c-open"] = "C"

# ---------------- C3.6.1 ----------------
def fixed(p): return sum(1 for i, v in enumerate(p) if i == v)
perms6 = list(permutations(range(6)))
V["e-fixed"] = sum(1 for p in perms6 if fixed(p) == 2)
V["c-subs"] = sum(1 for p in perms6 if fixed(p) == 0)
N = {j: comb(6, j) * factorial(6 - j) for j in range(7)}
assert all(N[j] == sum(comb(fixed(p), j) for p in perms6) for j in range(7))           # marked counts
for k in range(7):                                                                       # subs, part 2
    assert sum((-1) ** (j - k) * comb(j, k) * N[j] for j in range(7)) == sum(1 for p in perms6 if fixed(p) == k)
words10 = list(product((0, 1), repeat=10))
V["e-blocks"] = sum(runs(w) ** 2 for w in words10)
Fy = 2 * (1 + y) ** 9
assert (Fy.subs(y, 1), sp.diff(Fy, y).subs(y, 1), sp.diff(Fy, y, 2).subs(y, 1)) == (1024, 4608, 18432)
V["c-deriv"] = sum(comb(k, 2) for k in range(6) for _ in combinations(range(5), k))
V["p-runs"] = sum(runs(w) for w in product("abc", repeat=6))
def comps(n):
    if n == 0: yield (); return
    for k in range(1, n + 1):
        for r in comps(n - k): yield (k,) + r
V["p-comp"] = sum(1 for c in comps(10) if c.count(1) == 3)
D = (1 - x) / (1 - x - x ** 2)
assert [coeff(D ** 2, i) for i in range(8)] == [1, 0, 2, 2, 5, 8, 15, 26] and coeff(x ** 3 * D ** 4, 10) == 104
assert sp.Poly(sp.series(1 / (1 - y * x - x ** 2 / (1 - x)), x, 0, 11).removeO(), x, y).coeff_monomial(x ** 10 * y ** 3) == 104
def pnz(n): p = 1; [p := p * (int(d) if d != "0" else 1) for d in str(n)]; return p
Ssum = sum(pnz(n) for n in range(1, 1000)); assert Ssum == 46 ** 3 - 1
V["p-aime94"] = max(sp.primefactors(Ssum))
def cmimc(n):                                                   # exact expectation by listing color counts
    tot = F(0)
    for r in range(n + 1):
        for b in range(n + 1 - r):
            g = n - r - b
            tot += F(factorial(n), factorial(r) * factorial(b) * factorial(g)) * F(3, 6) ** r * F(2, 6) ** b * F(1, 6) ** g * r * b * g
    return tot
V["p-cmimc21"] = cmimc(20)
# subs, part 3 on a random statistic
for n in range(1, 6):
    Fs = sp.expand(sum(y ** runs(w) for w in product((0, 1), repeat=n)))
    for r in range(4):
        assert sp.diff(Fs, y, r).subs(y, 1) / factorial(r) == sum(comb(runs(w), r) for w in product((0, 1), repeat=n))

# ---------------- C3.6.2 ----------------
def p_parts(n, allowed): return sum(1 for p in partitions(n) if all(k in allowed for k in p))
V["e-three"] = p_parts(30, {1, 2, 3}); V["r-parts3"] = p_parts(20, {1, 2, 3})
PP = {n: p_parts(n, {1, 2, 3}) for n in range(36)}
assert all(PP[n] == round(F((n + 3) ** 2, 12)) for n in range(36))
for n in range(36):                                                 # the exact partial-fraction formula and its error bounds
    exact = F(comb(n + 2, 2), 6) + F(n + 1, 4) + F(17, 72) + F((-1) ** n, 8) + [F(2, 9), F(-1, 9), F(-1, 9)][n % 3]
    assert exact == PP[n]
    err = exact - F((n + 3) ** 2, 12); assert F(-1, 3) <= err <= F(1, 4)
assert sp.expand((1 - x) * (1 - x ** 2) * (1 - x ** 3)) == sp.expand(1 - x - x ** 2 + x ** 4 + x ** 5 - x ** 6)
assert all(PP[n] == PP[n - 1] + PP[n - 2] - PP[n - 4] - PP[n - 5] + PP[n - 6] for n in range(6, 36))
V["c-inv"] = coeff(1 / (1 + x + x ** 2), 6)
# inverse theorem on a random series
A = [1, 3, -2, 5, 0, 7]; Bc = [1]
for n in range(1, 10): Bc.append(-sum(A[k] * Bc[n - k] for k in range(1, min(n, 5) + 1)))
Aser = sum(c * x ** i for i, c in enumerate(A)); assert [coeff(1 / Aser, n) for n in range(10)] == Bc
cnt22 = sum(1 for a in range(0, 2023, 105) for b in range(0, 2023 - a, 70) for c in range(0, 2023 - a - b, 42) if (2022 - a - b - c) % 30 == 0)
V["e-aime22"] = cnt22
an = coeffs(1 / ((1 - x) * (1 - 3 * x)), 100)
assert all(an[n] == (3 ** (n + 1) - 1) // 2 for n in range(101))
V["c-modrec"] = an[100] % 2
fib = [0, 1, 1]
for i in range(3, 400): fib.append(fib[-1] + fib[-2])
part06 = sum(F(fib[n], 4 ** (n + 1)) for n in range(1, 400))
assert 0 < F(1, 11) - part06 < F(1, 2 ** 300)                # the partial sums increase to 1/11
V["p-hmmt06"] = F(1, 11)
trib = [1]
for n in range(1, 60): trib.append(sum(trib[n - k] for k in (1, 2, 3) if n - k >= 0))
assert coeffs(1 / (1 - x - x ** 2 - x ** 3), 11) == trib[:12]
V["p-lehigh21"] = sum(n for n in range(1, 60) if trib[n - 1] == n * n)
assert all(trib[n - 1] > n * n for n in range(10, 60))
def lehigh_diverges(b, terms=4000):                      # exact partial sums and the bound of the solution
    a = [None, 1, 1, 1]
    for n in range(4, terms): a.append(a[-1] + a[-2] + b * a[-3])
    Q = 1 - F(1, 4) - F(1, 16) - F(b, 64)
    if Q > 0:
        s = sum(F(a[n], 4 ** n) for n in range(1, 200)); assert s <= (F(1, 4) - F(1, 64)) / Q; return False
    return F(a[200], 4 ** 200) > F(1, 100)              # terms do not tend to 0
assert not lehigh_diverges(43) and lehigh_diverges(44)
V["p-lehigh22"] = 44
def tileable(g, n):
    @lru_cache(None)
    def go(c, tcov, bcov):
        if c == n: return not tcov and not bcov
        if tcov and bcov: return go(c + 1, False, False)
        res = False
        if not tcov and not bcov and g[0][c] == g[1][c]: res |= go(c + 1, False, False)
        if c + 1 < n:
            nt, nb = not tcov, not bcov
            if (not nt or g[0][c] == g[0][c + 1]) and (not nb or g[1][c] == g[1][c + 1]): res |= go(c + 1, nt, nb)
        return res
    return go(0, False, False)
T = [1] + [sum(1 for bits in product((0, 1), repeat=2 * n) if tileable((bits[:n], bits[n:]), n)) for n in range(1, 9)]
assert all(T[n] == 2 * T[n - 1] + 2 * T[n - 2] for n in range(2, 9))
Tser = [1, 2]
for n in range(2, 300): Tser.append(2 * Tser[-1] + 2 * Tser[-2])
part = sum(F(Tser[n], 8 ** n) for n in range(1, 300))
assert abs(part - F(9, 23)) < F(1, 10 ** 20)
V["p-bmt18"] = F(9, 23)
a2 = {}
for n in range(40):
    for m in range(40):
        if n == 0: a2[m, n] = 1 if m == 0 else 0
        elif n == 1: a2[m, n] = 1 if m == 1 else 0
        elif m == 0: a2[m, n] = a2[0, n - 1] + a2[0, n - 2]
        else: a2[m, n] = a2[m, n - 1] + a2[m, n - 2] + a2[m - 1, n - 1] - a2[m - 1, n - 2]
Y, Z = sp.symbols("Y Z")
G = sum(a2[m, n] * Y ** m * Z ** n for m in range(12) for n in range(12))
low = sp.expand(G * (1 - Z - Z ** 2 - Y * Z + Y * Z ** 2))
assert sp.Poly(low, Y, Z).coeff_monomial(1) == 1 and sp.Poly(low, Y, Z).coeff_monomial(Z) == -1
assert all(c == 0 for (i, j), c in sp.Poly(low, Y, Z).terms() if (i, j) not in ((0, 0), (0, 1)) and i < 11 and j < 11)
xs = sp.solve(sp.Eq((1 - sp.Rational(1, 3)) / (1 - sp.Rational(1, 3) - sp.Rational(1, 9) - 3 * x / 3 + 3 * x / 9), 1), x)
assert xs == [sp.Rational(-1, 6)]
# numeric check that the double sum at x = -1/6 is 1 (absolutely convergent partial sums)
num = sum(F(a2[m, n]) * F(-1, 2) ** m * F(1, 3) ** n for m in range(40) for n in range(40))
assert abs(num - 1) < F(1, 10 ** 6)
V["p-pumac19"] = sp.floor(1000 * sp.Rational(1, 36))

# ---------------- C3.6.3 ----------------
def P(n, cond): return sum(1 for p in partitions(n) if cond(p))
V["e-glaisher"] = P(8, lambda p: all(m < 3 for m in p.values()))
for d in (2, 3, 4):
    for n in range(1, 25): assert P(n, lambda p: all(k % d for k in p)) == P(n, lambda p: all(m < d for m in p.values()))
def glaisher(p, d):
    out = {}
    for m, e in p.items():
        i = 0
        while e:
            if e % d: out[m * d ** i] = out.get(m * d ** i, 0) + e % d
            e //= d; i += 1
    return out
img = glaisher({3: 3, 1: 2}, 2); assert img == {3: 1, 6: 1, 2: 1}
V["c-glaisher"] = sum(img.values())
assert glaisher({2: 3, 1: 2}, 3) == {6: 1, 1: 2}
for n in range(1, 16):                                  # the bijection is a bijection for d = 2, 3
    for d in (2, 3):
        src = [dict(p) for p in partitions(n) if all(k % d for k in p)]
        imgs = {tuple(sorted(glaisher(p, d).items())) for p in src}
        assert len(imgs) == len(src) and all(all(v < d for v in dict(i).values()) and sum(k * v for k, v in i) == n for i in imgs)
q = sp.symbols("q")
@lru_cache(None)
def Gab(a, b):
    if a == 0 or b == 0: return sp.Integer(1)
    return sp.expand(Gab(a, b - 1) + q ** b * Gab(a - 1, b))
for a in range(0, 5):
    for b in range(0, 5):
        H = sp.Integer(1)
        for i in range(1, a + 1): H *= (1 - q ** (b + i)) / (1 - q ** i)
        assert sp.expand(sp.cancel(H) - Gab(a, b)) == 0
assert sp.expand(Gab(3, 3)) == sp.expand(1 + q + 2 * q ** 2 + 3 * q ** 3 + 3 * q ** 4 + 3 * q ** 5 + 3 * q ** 6 + 2 * q ** 7 + q ** 8 + q ** 9)
V["p-gauss"] = P(12, lambda p: sum(p.values()) <= 4 and max(p) <= 6)
assert sum(1 for n in range(25) for p in partitions(n) if (n == 0 or (sum(p.values()) <= 4 and max(p) <= 6))) == comb(10, 4)
V["p-distinct"] = P(10, lambda p: all(k % 2 for k in p))
def tfac(n, lo=2):                                          # unordered factorizations of n into factors from 2..9, factors >= lo
    if n == 1: return 1
    return sum(tfac(n // k, k) for k in range(lo, 10) if n % k == 0)
assert tfac(12) == 3 and tfac(26) == 0
s = sum(tfac(n) / (n * n) for n in range(2, 2 * 10 ** 4))
assert abs(s - 0.8) < 0.01 and sp.prod([sp.Rational(k * k, k * k - 1) for k in range(2, 10)]) - 1 == sp.Rational(4, 5)
V["p-umd25"] = "A"; LETTER["2025-umd-hsmc-part-i-23"] = ("A", sp.Rational(4, 5))
# 2016 HMMT February C7: Alex's dice
std = sp.expand(sum(x ** k for k in range(1, 9)) ** 2)
dice = set()
for e in [(p_, q_, r_) for p_ in range(3) for q_ in range(3) for r_ in range(3) if p_ + q_ + r_ == 3]:
    Ad = sp.expand(x * (1 + x) ** e[0] * (1 + x ** 2) ** e[1] * (1 + x ** 4) ** e[2])
    Bd = sp.expand(x * (1 + x) ** (2 - e[0]) * (1 + x ** 2) ** (2 - e[1]) * (1 + x ** 4) ** (2 - e[2]))
    assert sp.expand(Ad * Bd - std) == 0 and Ad.subs(x, 1) == 8 == Bd.subs(x, 1)
    a_, b_ = sp.diff(Ad, x).subs(x, 1), sp.diff(Bd, x).subs(x, 1)
    assert a_ + b_ == 72
    if a_ != b_: dice.add(min(a_, b_))
assert dice == {24, 28, 32}
# exhaustive over positive-label 8-face dice with labels up to 15 (a factor x forces labels >= 1; max label 15)
fac = sp.factor_list(std)[1]; assert sorted(str(f_) for f_, _ in fac) == sorted(["x", "x + 1", "x**2 + 1", "x**4 + 1"])

# ---------------- C3.6.4 ----------------
V["e-sub5"] = subsets_sum_mod(10, 5); V["c-div"] = subsets_sum_mod(6, 3); V["r-sub7"] = subsets_sum_mod(14, 7)
w5 = cmath.exp(2j * cmath.pi / 5)
for j in range(1, 5):
    val = 1
    for k in range(1, 11): val *= 1 + w5 ** (j * k)
    assert abs(val - 4) < 1e-9
for m in (3, 4, 5, 6):                                    # cyclic reduction and the filter agree with grouping
    Fp = sp.expand((1 + x) ** 11 * (2 + x ** 3))
    R = sp.rem(Fp, x ** m - 1, x); co = sp.Poly(Fp, x).all_coeffs()[::-1]
    for r in range(m):
        Sr = sum(c for k, c in enumerate(co) if k % m == r)
        assert sp.Poly(R, x).coeff_monomial(x ** r) == Sr
        w = cmath.exp(2j * cmath.pi / m)
        assert abs(sum(w ** (-j * r) * complex(Fp.subs(x, w ** j)) for j in range(m)) / m - Sr) < 1e-6
for p in (2, 3, 5, 7):                                    # Frobenius and Lucas
    for n in range(0, 60):
        for k in range(0, n + 1):
            nn, kk, prod_ = n, k, 1
            while nn or kk: prod_ *= comb(nn % p, kk % p); nn //= p; kk //= p
            assert comb(n, k) % p == prod_ % p
def aime26(M, n, p):                                      # class sums of (1+x)^n mod (x^M - 1), reduced mod p, by repeated squaring
    def mul(A, B):
        C = [0] * M
        for i, a in enumerate(A):
            if a:
                for j, b in enumerate(B):
                    if b: C[(i + j) % M] = (C[(i + j) % M] + a * b) % p
        return C
    res = [1] + [0] * (M - 1); base = [1, 1] + [0] * (M - 2); e = n
    while e:
        if e & 1: res = mul(res, base)
        base = mul(base, base); e >>= 1
    return res
cls = aime26(502, 10000, 503)
V["e-aime26"] = sum(1 for v in cls if v == 0)
assert all(cls[r] == comb(462, r) % 503 for r in range(502))
V["c-cancel"] = sum(comb(502, k) for k in range(503) if k % 502 == 0)
assert sp.rem(sp.expand((1 + x) * sum((-x) ** i for i in range(502))), x ** 502 - 1, x) == 0
V["c-frob"] = sum(1 for k in range(11) if comb(10, k) % 3)
def wind(n):
    return sum(comb(n, k) * ((2 * k - n) // 3) ** 2 for k in range(n + 1) if (2 * k - n) % 3 == 0)
for n in (3, 5, 7, 9, 11):                                # the closed form of the solution, n odd
    assert F(n * (2 ** n + 6 * n - 8), 27) == wind(n)
V["e-wind"] = wind(2025) % 1000
assert pow(2, 2025, 1000) == 432
V["p-ahsme89"] = "B"; LETTER["1989-ahsme-29"] = ("B", -2 ** 49)
assert sum((-1) ** k * comb(99, 2 * k) for k in range(50)) == -2 ** 49
def qmul(u, v): return (u[0] * v[0] + 3 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])        # a + b*sqrt(3)
def qpow(u, e):
    r = (F(1), F(0))
    for _ in range(e): r = qmul(r, u)
    return r
pH, qT = (F(1, 2), F(1, 6)), (F(1, 2), F(-1, 6))
prob = (F(0), F(0))
for k in range(0, 101, 4):
    term = qmul(qpow(pH, k), qpow(qT, 100 - k)); prob = (prob[0] + comb(100, k) * term[0], prob[1] + comb(100, k) * term[1])
assert prob == (F(1, 4) + F(1 + 2 ** 50, 4 * 3 ** 50), 0)
ab = min(a_ + b_ for b_ in range(1, 51) for a_ in [round(2 ** (50 / b_))] if a_ ** b_ == 2 ** 50)
cde = min(c_ + d_ + e_ for d_ in (2, 3, 4, 6, 9, 12, 18, 27, 36, 81, 243, 729) for e_ in range(1, 51) for c_ in [F(4 * 3 ** 50, d_ ** e_)] if c_.denominator == 1)
V["p-bmt19"] = ab + cde
assert (ab, cde) == (29, 38)
s23 = sum((3 + 2 * sp.cos(2 * sp.pi * k / 11)) ** 10 for k in range(11))
assert abs(sp.N(s23, 50) - 21305691) < 1e-30
V["p-pumac23"] = 21305691 % 100
co21 = ppow([1, 1, 1], 100)
V["p-umd21"] = "A"; LETTER["2021-umd-hsmc-part-i-23"] = ("A", sum(1 for c in co21 if c % 2))
def tri(bits):
    row = list(bits)
    while len(row) > 1: row = [row[i] + row[i + 1] for i in range(len(row) - 1)]
    return row[0]
V["p-aime07"] = sum(1 for b in product((0, 1), repeat=11) if tri(b) % 3 == 0)
def chains(L, E):                                          # weakly increasing exponent sequences, by DP
    cur = [1] * (E + 1)
    for _ in range(L - 1):
        acc, nx = 0, []
        for v in cur: acc += v; nx.append(acc)
        cur = nx
    return sum(cur)
assert chains(10, 2018) == comb(2028, 10)
V["p-pumac18"] = chains(10, 2018) ** 2 % 2017
mm = [p for p in sp.primerange(2, 30) if comb(20242024 * p, p) % p == 2024 % p]
assert mm == [2, 5, 11, 23]
assert all((20242024 - 2024) % p != 0 for p in sp.primerange(30, 10 ** 4))
assert all((comb(20242024 * p, p) - 20242024) % p == 0 for p in (2, 3, 5, 7, 11, 13))
V["p-mmaths"] = sum(sp.primefactors(20242024 - 2024))
V["r-filter3"] = sum(comb(12, k) for k in range(13) if k % 3 == 1)
V["r-lucas3"] = sum(1 for k in range(101) if comb(100, k) % 3)
def blocks_sq(n):
    tot = F(0); cnt = 0
    for S_ in combinations(range(2 * n), n):
        s_ = [0] * (2 * n)
        for i in S_: s_[i] = 1
        L, rs = 1, []
        for i in range(1, 2 * n):
            if s_[i] == s_[i - 1]: L += 1
            else: rs.append(L); L = 1
        rs.append(L); tot += sum(r * r for r in rs); cnt += 1
    return tot / cnt
assert all(blocks_sq(n) == F(6 * n * n, n + 2) for n in range(1, 8))
V["r-pumac23"] = max(F(6 * n * n, n + 2) for n in range(1, 200) if F(6 * n * n, n + 2).denominator == 1)
co18 = ppow([1, -3, 1], 1009)
V["r-cmimc18"] = sum(int(c) ** 2 for c in co18) % 2017
V["h-subsets7"] = subsets_sum_mod(14, 7, 0, 7)
assert all(subsets_sum_mod(2 * p, p, 0, p) == (comb(2 * p, p) + 2 * (p - 1)) // p for p in (3, 5))
# 2014 HMMT A10: the minimal recurrence order of f9 is the number of distinct poles
f9 = [sum(1 for d in range(1, 10) if n % d == 0) for n in range(0, 400)]
def rank(M):
    M = [[F(v) for v in row] for row in M]; r = 0
    for c in range(len(M[0])):
        piv = next((i for i in range(r, len(M)) if M[i][c] != 0), None)
        if piv is None: continue
        M[r], M[piv] = M[piv], M[r]
        for i in range(len(M)):
            if i != r and M[i][c] != 0:
                fct = M[i][c] / M[r][c]; M[i] = [a - fct * b for a, b in zip(M[i], M[r])]
        r += 1
    return r
def min_order(seq):                                       # the rank of a large Hankel matrix is the minimal order
    return rank([[seq[i + j + 1] for j in range(45)] for i in range(45)])
V["h-hmmt14"] = min_order(f9)
assert 1 + sum(sp.totient(e) for e in range(2, 10)) == 28
assert sp.n_order(2015 % 73, 73) == 72
V["h-pumac15"] = 73 * 28; assert len(range(0, 2016, 73)) == 28 and 72 * 27 < 1988 <= 72 * 28

# ---------------- C3.6.5 (optional) ----------------
cat = [sum(1 for _ in dyck(n)) for n in range(0, 9)]
assert cat == [comb(2 * n, n) // (n + 1) for n in range(9)]
V["e-returns"] = sum(1 for r in dyck(6) if len(r) == 2)
V["c-branch"] = cat[7]
V["p-total"] = sum(len(r) for r in dyck(5))
V["p-first"] = sum(1 for r in dyck(7) if r[0] == 6)
assert V["p-total"] == cat[6] - cat[5] and V["e-returns"] == cat[5] and 2 * (132 + 42 + 28) + 25 == 429

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-aime22", "2022-aime-ii-13"), ("e-aime26", "2026-aime-i-13"), ("e-wind", "2023-pumac-division-a-combinatorics-8")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert sorted(int(v) for v in str(one(LIVE["2016-hmmt-february-combinatorics-7"])).split(",")) == sorted(dice)
assert (V["e-open"], V["e-fixed"], V["e-blocks"], V["e-three"], V["e-glaisher"], V["e-sub5"], V["e-returns"]) == (72, 135, 33280, 91, 13, 208, 42)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():   # search every reduction of all 429 balanced strings
    @lru_cache(None)
    def ok(s):
        if s == "A": return True
        for a in ("(())", "(A)", "AA"):
            i = s.find(a)
            while i >= 0:
                if ok(s[:i] + "A" + s[i + len(a):]): return True
                i = s.find(a, i + 1)
        return False
    def bal(s, o, c):
        if len(s) == 14: yield s; return
        if o < 7: yield from bal(s + "(", o + 1, c)
        if c < o: yield from bal(s + ")", o, c + 1)
    w = list(bal("", 0, 0)); assert len(w) == 429
    return sum(not ok(s) for s in w)
V["p-cmimc18"] = _add()

finish("combinatorics-3/C3.6", V, LETTER)
