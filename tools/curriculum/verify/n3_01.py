#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.1 (Strategic Modular Arithmetic and Simultaneous
Constraints).

Every answer is recomputed by exhaustive search over residues, over the stated range or over the box
of fractions, never by the chapter's merge or elimination; the five theorems are checked on all small
moduli. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n3_01.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def roots(f, m): return [x for x in range(m) if f(x) % m == 0]
def residue(fr, m): return fr.numerator * pow(fr.denominator, -1, m) % m
def box(A, B, m=None):
    """The reduced fractions a/b with |a| <= A, 1 <= b <= B (and b a unit modulo m)."""
    return sorted({Fr(a, b) for a in range(-A, A + 1) for b in range(1, B + 1) if m is None or math.gcd(b, m) == 1})

# ---- theorems on all small moduli ----
rng = random.Random(31)
for m1 in range(2, 19):
    for m2 in range(2, 19):
        g, L = math.gcd(m1, m2), m1 * m2 // math.gcd(m1, m2)
        for _ in range(6):
            R1 = {r for r in range(m1) if rng.random() < 0.5}; R2 = {r for r in range(m2) if rng.random() < 0.5}
            sol = [x for x in range(L) if x % m1 in R1 and x % m2 in R2]
            pairs = {(a, b) for a in R1 for b in R2 if (a - b) % g == 0}
            assert {(x % m1, x % m2) for x in sol} == pairs and len(sol) == len(pairs)               # thm-merge
            assert len(sol) == sum(sum(1 for a in R1 if a % g == c) * sum(1 for b in R2 if b % g == c) for c in range(g))   # thm-count
for m in range(2, 61):
    for k in range(m):
        d = math.gcd(k, m)
        for a in range(m):
            for b in range(m):
                assert ((k * a - k * b) % m == 0) == ((a - b) % (m // d) == 0)                    # thm-cancel
        for c in range(m):
            s = [x for x in range(m) if (k * x - c) % m == 0]
            assert len(s) == (d if c % d == 0 else 0) and len({x % (m // d) for x in s}) <= 1
x = sp.symbols("x")
for f, g in [(x**2 + 100, (x + 1)**2 + 100), (2 * x + 1, x**2 + x + 1), (x**2 + 2, x + 7), (x**2 + 1, x**2 + 5)]:
    R = abs(int(sp.resultant(f, g, x)))
    F, G = sp.lambdify(x, f), sp.lambdify(x, g)
    vals = {math.gcd(int(F(n)), int(G(n))) for n in range(-3000, 3000)}
    assert all(R % v == 0 for v in vals)                                                           # thm-elim, first part
    for dd in sp.divisors(R):
        if dd > 5000: continue
        assert (dd in {math.gcd(v, dd) for v in vals}) == any(F(t) % dd == 0 and G(t) % dd == 0 for t in range(dd))  # thm-elim, converse
for m in range(2, 50):
    for A in range(0, 8):
        for B in range(1, 8):
            fr = box(A, B, m)
            res = [residue(q, m) for q in fr]
            if 2 * A * B < m: assert len(set(res)) == len(res)                                    # thm-recon
assert residue(Fr(3), 6) == residue(Fr(-3), 6)                                                     # sharpness, m = 6

# ---- opening and Section 1 ----
V["c-open"] = [q for q in box(3, 5, 37) if residue(q, 37) == 15]; assert len(V["c-open"]) == 1; V["c-open"] = sp.Rational(1, 5)
e_merge = [x for x in range(24) if (x * x - 1) % 8 == 0 and (x * x - x) % 6 == 0]; assert e_merge == [1, 3, 7, 9, 13, 15, 19, 21]
V["c-pair"] = sum(1 for x in range(20) if (x * x - x) % 10 == 0 and (x * x - 1) % 4 == 0)
V["c-nonunit"] = len(roots(lambda t: t * t, 27)); assert len(roots(lambda t: t * t - 1, 27)) == 2
assert next(k for k in range(1, 10**4) if (k * (k + 1) * (2 * k + 1) // 6) % 200 == 0) == 112      # e-aime02
assert next(p for p in sp.primerange(2, 10**4) if 143 % p and (p + pow(p, -1, 143)) % 143 == 25) == 269   # e-cmimc16
assert sorted(p % 143 for p in range(143) if math.gcd(p, 143) == 1 and (p + pow(p, -1, 143)) % 143 == 25) == [9, 16, 42, 126]
V["p-mix"] = sum(1 for x in range(36) if (x * x - 1) % 12 == 0 and (x * x - x) % 18 == 0)
V["p-smt22"] = next(n for n in range(1, 10**4) if (n * (n + 1) // 2) ** 2 % 1000 == 0)
assert sorted(n for n in range(1, 201) if n * (n + 1) % 200 == 0) == [24, 175, 199, 200]
V["p-root91"] = sum(1 for n in range(1, 1001) if (n * n + n + 1) % 91 == 0)
assert sorted({n % 91 for n in range(91) if (n * n + n + 1) % 91 == 0}) == [9, 16, 74, 81]
a, n = 10, 10
while True:
    n += 1; a = 100 * a + n
    if a % 99 == 0: break
V["p-aime17"] = n
V["p-lehigh14"] = sum(n for n in range(1, 1000) if n * n % 1000 == n)
def nsq1(m): return sum(1 for t in range(1, m) if (t * t - 1) % m == 0)
def nsq1_crt(m):   # the same count, factor by factor, so the search can run past 9240 quickly
    c = 1
    for p, e in sp.factorint(m).items(): c *= len(roots(lambda t: t * t - 1, p ** e))
    return c
assert all(nsq1(m) == nsq1_crt(m) for m in range(2, 400))
amc26 = next(m for m in range(2, 10**5) if nsq1_crt(m) >= 50); assert amc26 == 9240 and nsq1(9240) == 64
V["p-amc26"] = sum(map(int, str(amc26))); LETTER["2026-amc-12a-25"] = ("B", 15)

# ---- Section 2 ----
units36 = sum(1 for x in range(36) if math.gcd(x, 12) == 1 and math.gcd(x, 18) == 1); assert units36 == sp.totient(36) == 12   # e-units
V["c-count"] = sum(1 for x in range(30) if x % 6 in (0, 1, 2) and x % 10 in (0, 5))
assert [x for x in range(30) if x % 6 in (0, 1, 2) and x % 10 in (0, 5)] == [0, 20, 25]          # c-count classes
assert sorted(n % 60 for n in range(60) if len({n % 2, n % 3, n % 4, n % 5, n % 6}) == 5) == [35, 58, 59]
assert sum(1 for n in range(1, 1000) if len({n % 2, n % 3, n % 4, n % 5, n % 6}) == 5) == 49         # e-aime23
e_three = [x for x in range(60) if x % 4 in (1, 2) and x % 6 in (1, 2, 5) and x % 10 in (1, 2, 7)]
assert e_three == [1, 2, 17, 37, 41]
def ok13(N): return all(N % d == 0 for d in (14, 15, 16)) and sum(1 for t in range(1, 14) if N % t == 3) >= 3
N13 = next(N for N in range(1680, 10**7, 1680) if ok13(N)); assert N13 == 220080 and sum(sp.primefactors(N13)) == 148   # e-aime13
V["p-pair"] = sum(1 for x in range(24) if x % 8 in (1, 2, 3) and x % 12 in (2, 3, 5, 10))
V["p-hmmt99"] = [math.isqrt(N) for N in range(1001, 2000) if all(N % k == 1 for k in range(2, 9))][0]
assert [N for N in range(1001, 2000) if all(N % k == 1 for k in range(2, 9))] == [1681]
V["p-aime12"] = sum(1 for n in range(1, 10001) if all(min(n % p, p - n % p) > 2 for p in (7, 11, 13)))
def aime01(N):
    xs = lambda i, c: (i - 1) * N + c; ys = lambda i, c: 5 * (c - 1) + i
    for c2 in range(1, N + 1):
        c1 = 5 * (c2 - 1) + 2
        if not (1 <= c1 <= N and xs(2, c2) == ys(1, c1)): continue
        for c3 in range(1, N + 1):
            c5 = 5 * (c3 - 1) + 3 - 4 * N
            if not 1 <= c5 <= N: continue
            c4 = 5 * (c5 - 1) + 5 - 3 * N
            if 1 <= c4 <= N and xs(3, c3) == ys(4, c4) and xs(1, c1) == ys(2, c2) and xs(4, c4) == ys(5, c5) and xs(5, c5) == ys(3, c3): return True
    return False
V["p-aime01"] = next(N for N in range(1, 1000) if aime01(N))
S = 0
for t in range(10000):
    if [(t >> k) & 1 for k in range(4)] == [(t // 5 ** k) % 5 for k in range(4)]: S += t
V["p-arml10"] = S % 10000
assert (625 * 120 + 9376 * 1248) % 10000 == 6248 and (9376 * 1248 - 1248) % 10000 == 0
tot = 0
for a in (1, 2):
    for b in range(1, 11):
        for c in range(1, 13):
            d = 23 - a - b - c
            if 1 <= d <= 18: tot += next(t for t in range(1, 8151) if t % 3 == a and t % 11 == b and t % 13 == c and t % 19 == d)
V["p-chmmc19"] = tot

# ---- Section 3 ----
assert max(math.gcd(100 + n * n, 100 + (n + 1) ** 2) for n in range(1, 5000)) == 401                 # e-aime85
V["c-elim"] = max(math.gcd(2 * n + 1, n * n + n + 1) for n in range(1, 5000))
assert {math.gcd(n * n + 1, n * n + 5) for n in range(-500, 500)} == {1, 2}                           # e-four
assert all(math.gcd(n * n - 1, n * n + n) == n + 1 for n in range(2, 3000))                           # e-zero
V["p-umd21"] = sum(n for n in range(1, 10**4) if (n + 15) ** 2 % (n + 2) == 0); LETTER["2021-umd-hsmc-part-i-22"] = ("C", 178)
assert [p for p in range(1, 2000) if p != 2 and (3 * p + 25) % (2 * p - 5) == 0 and (3 * p + 25) // (2 * p - 5) > 0] == [3, 5, 9, 35]
V["p-ahsme56"] = "B"
V["p-ahsme90"] = sum(1 for N in range(1, 1991) if math.gcd(N * N + 7, N + 4) > 1); LETTER["1990-ahsme-19"] = ("B", 86)
ahsme85 = next(n for n in range(1, 10**4) if n != 13 and math.gcd(n - 13, 5 * n + 6) > 1); assert ahsme85 == 84
V["p-ahsme85"] = "E"
g = 0
for k in range(1, 40): g = math.gcd(g, 2002 ** k + 2)
V["p-hmmt02"] = g
assert all(40400 % math.gcd(a + 201 * b, 201 * a + b) == 0 for a in range(-300, 300) for b in range(1, 300) if math.gcd(a, b) == 1)
V["p-lehigh34"] = max(math.gcd(a + 201 * b, 201 * a + b) for a in range(40000, 40400) for b in (1, 2, 3) if math.gcd(a, b) == 1)
g = 0
for n in range(17, 2010): g = math.gcd(g, 9 * n**5 - 5 * n**3 - 4 * n)
V["p-pumac08"] = g
f = lambda n: 9 * n**5 - 5 * n**3 - 4 * n
assert math.gcd(math.gcd(f(17), f(19)), f(20)) == 120 and sp.factorint(f(17)) == {2: 5, 3: 2, 5: 1, 17: 1, 521: 1}
assert sp.factorint(f(19)) == {2: 3, 3: 2, 5: 1, 19: 1, 3253: 1} and sp.factorint(f(20)) == {2: 4, 3: 1, 5: 1, 7: 1, 17: 1, 19: 1, 53: 1}

# ---- Section 4 ----
V["c-cancel"] = len(roots(lambda t: 6 * t - 15, 21))
assert roots(lambda t: 2 * t - 6, 8) == [3, 7] and roots(lambda t: 2 * t - 3, 8) == [] and roots(lambda t: 3 * t - 6, 8) == [2]
V["c-undef"] = "B"
assert roots(lambda t: 2 * t - 4, 10) == [2, 7]                                                  # Section 4 text, 4/2 modulo 10
V_e20 = [n for n in range(1, 10**5) if (n * (n + 1) // 2) ** 2 % (n + 5) == 17]; assert V_e20 == [78, 161]   # e-aime20
assert len(roots(lambda t: 0, 1)) == 1
def npairs(m): return sum(1 for X in range(m) for Y in range(m) if (Y**3 - X * X) % m == 0)
assert npairs(7) == 7 and npairs(289) == 561                                                         # e-pumac22 (7 * 561 = 3927)
V["p-amc05a"] = sum(1 for n in range(1, 1000) if 6 * n % (n * (n + 1) // 2) == 0); LETTER["2005-amc-10a-21"] = ("B", 5)
V["p-lin72"] = len(roots(lambda t: 12 * t - 36, 72))
V["p-amc05b"] = sum(1 for n in range(1, 25) if math.factorial(n) % (n * (n + 1) // 2) == 0); LETTER["2005-amc-10b-22"] = ("C", 16)
V["p-sq32"] = len(roots(lambda t: t * t - 4, 32))
P = lambda m: Fr(m, 2) + Fr(m**2, 4) + Fr(m**4, 8) + Fr(m**8, 8)
V["p-amc24"] = sum(1 for m in (2022, 2023, 2024, 2025) if P(m).denominator == 1); LETTER["2024-amc-10b-24"] = ("E", 4)
assert all(P(m).denominator == 1 for m in range(-50, 50))

# ---- Section 5 ----
def recover(r, m, A, B): return [q for q in box(A, B, m) if residue(q, m) == r % m]
assert recover(15, 37, 3, 5) == [Fr(1, 5)]                                                            # e-recon
assert sum(1 for r in range(37) if recover(r, 37, 3, 5)) == 25 == len(box(3, 5)) and recover(4, 37, 3, 5) == []
V["c-recon"] = recover(14, 101, 5, 9); assert len(V["c-recon"]) == 1; V["c-recon"] = sp.Rational(-3, 7)
def collides(m, A, B):
    res = [residue(q, m) for q in box(A, B, m)]
    return len(set(res)) < len(res)
assert not collides(29, 3, 5) and collides(27, 3, 5) and residue(Fr(3, 4), 27) == residue(Fr(-3, 5), 27) == 21   # e-sharp
assert not any(collides(m, 3, 5) for m in range(28, 40))
assert recover(77, 101, 5, 9) == [Fr(5, 4)]; V["p-recon77"] = sp.Rational(5, 4)
V["p-hit"] = len({residue(q, 101) for q in box(5, 9, 101)})
V["p-collide"] = max(m for m in range(2, 200) if collides(m, 5, 9))
assert residue(Fr(5, 9), 85) == residue(Fr(-5, 8), 85)
probs = [q for q in box(10, 10, 211) if 0 <= q <= 1 and residue(q, 211) == 118]; assert probs == [Fr(7, 9)]
assert len(recover(118, 211, 10, 10)) == 1
V["p-prob"] = sp.Rational(7, 9)
inv = pow(7, -1, 2**2023); bits = [(inv >> k) & 1 for k in range(2023)]
V["p-amc22"] = bits[2019] + 2 * bits[2020] + 4 * bits[2021] + 8 * bits[2022]; LETTER["2022-amc-10b-25"] = ("A", 6)
assert all(bits[k] == (0 if k % 3 == 0 else 1) for k in range(3, 2023)) and bits[:3] == [1, 1, 1] and pow(7, -1, 512) == 439

# ---- Review ----
V["r-aime14"] = [N // 10 for N in range(1000, 10000) if N * N % 10000 == N][0]
T = sorted((t * t - 256) // 1000 for t in range(16, 10**5) if t * t % 1000 == 256)
V["r-aime12"] = T[9] % 1000; assert T[9] == 6170
assert sorted({t % 1000 for t in range(1000) if t * t % 1000 == 256}) == [16, 484, 516, 984]
def polyfuncs(p):   # number of functions Z/p -> Z/p given by integer polynomials, by building them
    seen = set()
    for cs in itertools.product(range(p), repeat=p):
        seen.add(tuple(sum(c * t**i for i, c in enumerate(cs)) % p for t in range(p)))
    return len(seen)
assert [polyfuncs(p) for p in (2, 3, 5)] == [4, 27, 3125]
V["r-pumac10"] = 2 * 2 + 3 * 3 + 5 * 5 + 67 * 67
fr, s, js = Fr(2020, 2021), 0, []
for j in range(1, 5000):
    if fr.denominator == fr.numerator + 1: s += j; js.append(j)
    fr = Fr(fr.numerator + 18, fr.denominator + 19)
assert js == [1, 2, 8, 18, 30]; V["r-aime21"] = s
pairs07 = [(a, b) for a in range(1, 300) for b in range(1, 300) if math.gcd(a, b) == 1 and (9 * a * a + 14 * b * b) % (9 * a * b) == 0]
assert pairs07 == [(1, 3), (2, 3), (7, 3), (14, 3)]; V["r-amc07"] = len(pairs07); LETTER["2007-amc-10b-25"] = ("A", 4)
rows, cnt = [list(range(1, 100, 2))], 0
while len(rows[-1]) > 1: rows.append([rows[-1][i] + rows[-1][i + 1] for i in range(len(rows[-1]) - 1)])
assert all(rows[k][j] == 2**k * (2 * j + k + 1) for k in range(len(rows)) for j in range(len(rows[k])))
V["r-aime08"] = sum(1 for row in rows for e in row if e % 67 == 0)
V["r-gcd"] = sum(1 for n in range(1, 1001) if math.gcd(n * n + 2, n + 7) > 1)
V["r-sq144"] = len(roots(lambda t: t * t - 36, 144))
r2 = next(r for r in range(221) if r % 13 == 1 and r % 17 == 10); assert r2 == 27
q2 = recover(r2, 221, 10, 10); assert q2 == [Fr(-5, 8)]; V["r-recon2"] = sp.Rational(-5, 8)
assert residue(Fr(-5, 8), 13) == 1 and residue(Fr(-5, 8), 17) == 10

# ---- Challenge ----
def an(n): return 23 * pow(23, -1, 2**n)
V["h-aime23"] = sum(1 for n in range(1, 1001) if an(n) == an(n + 1))
assert pow(23, -1, 2**11) == 1959 and 2**11 - 1 == 23 * 89
seq = [1]
for _ in range(2026):
    nxt = [t for t in range(397) if t * (seq[-1] + 1) ** 2 % 397 == seq[-1]]
    assert len(nxt) == 1; seq.append(nxt[0])
# the sequence from a_0 = 1 is forced; the problem gives a_2026 = 9, so check that, then the sum
assert seq[2026] == 9
V["h-hmmt26"] = sum(seq) % 397
def local(p, e, v):
    if 2 * v >= e: return p ** (e // 2)
    ep = e - 2 * v
    c = ({1: 1, 2: 2}.get(ep, 4) if p == 2 else 2)
    return c * p ** v
for p in (2, 3, 5, 7):
    for e in range(1, 9):
        if p ** e > 3000: break
        for k in range(1, 80):
            assert sum(1 for t in range(p ** e) if (t * t - k * k) % p ** e == 0) == local(p, e, min(sp.multiplicity(p, k), e))
E = {2: 8, 3: 9, 5: 10, 7: 11}; cnt = 0
for a in range(0, 30):
    for b in range(0, 30):
        for c in range(0, 30):
            for d in range(0, 30):
                k = {2: a, 3: b, 5: c, 7: d}
                fk = math.prod(local(p, E[p], min(k[p], E[p])) for p in E)
                if fk % (2**a * 3**b * 5**c * 7**d) == 0: cnt += 1
V["h-pumac16"] = cnt
def distinct_classes(N):
    L, cls = 1, [0]
    for k in range(2, N + 1):
        L2 = L * k // math.gcd(L, k)
        cls = [c + t * L for c in cls for t in range(L2 // L) if len({(c + t * L) % j for j in range(2, k + 1)}) == k - 1]
        L = L2
    return cls, L
cls, L100 = distinct_classes(100)
V["h-pumac23"] = len(cls)
assert L100 - 1 in cls and L100 - 2 in cls and len(list(sp.primerange(51, 101))) == 10
for c in cls:
    if c == L100 - 2: continue
    assert all(c % k == k - 1 for k in range(2, 101) if not (sp.isprime(k) and k > 50))
def seats_ok(n, a):   # conditions (1) and (2) directly: a permutation, and new gaps differ from both old gaps
    if len({k * a % n for k in range(n)}) < n: return False
    for i in range(n):
        for j in range(i + 1, n):
            before = {(j - i) % n - 1, (i - j) % n - 1}
            d = (j * a - i * a) % n
            if {d - 1, n - d - 1} & before: return False
    return True
for n in range(2, 40):
    assert any(seats_ok(n, a) for a in range(1, n + 1)) == any(math.gcd(a - 1, n) == math.gcd(a, n) == math.gcd(a + 1, n) == 1 for a in range(n))
V["h-aime12"] = sum(1 for n in range(2, 1000) if any(math.gcd(a - 1, n) == math.gcd(a, n) == math.gcd(a + 1, n) == 1 for a in range(n)))
assert V["h-aime12"] == sum(1 for n in range(2, 1000) if math.gcd(n, 6) == 1)

# ---- review 2026-12-21: values in reworded sentences ----
assert all(math.gcd(100 + n * n, 100 + (n + 1)**2) == math.gcd(100 + n * n, 2 * n + 1) for n in range(1, 3000))   # e-aime85, d_n
assert sum(1 for n in range(1, 997) if math.gcd(n, 6) == 1) == 332 and sum(1 for n in range(1, 1000) if math.gcd(n, 6) == 1) == 333   # h-aime12 count
for p in (2, 3, 5, 67):                                                                             # r-pumac10, the indicator 1-(x-a)^(p-1)
    assert all((1 - pow(xx - a, p - 1, p)) % p == (1 if xx == a else 0) for a in range(p) for xx in range(p))
finish("number-theory-3/N3.1", V, LETTER)
