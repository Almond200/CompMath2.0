#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.11 (Number-Theoretic Synthesis).

Every answer is recomputed by direct search with exact integers: counts by running through the
range, least values by searching upward, divisor conditions by listing divisors, residues with pow().
Where a direct search over the stated range is too long (huge exponents or divisor sets), the search
runs over the exponent vectors instead, which is the same set. The two theorems (counting in blocks,
least integer with exponent conditions) are checked on random cases. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_11.py
"""
import math, sys, itertools, random
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
random.seed(11)

def order(b, m):
    k, x = 1, b % m
    while x != 1: x = x * b % m; k += 1
    return k
def letter(value, choices):
    assert choices.count(value) == 1, (value, choices)
    return "ABCDE"[choices.index(value)]
def v(p, n):
    k = 0
    while n % p == 0: n //= p; k += 1
    return k
def leg(p, n):
    s, q = 0, p
    while q <= n: s += n // q; q *= p
    return s
def is_cube(n): r = round(n ** (1 / 3)); return any((r + d) ** 3 == n for d in (-1, 0, 1))

# ---- theorems
for _ in range(200):                                    # counting in blocks
    m = random.randint(2, 60); good = set(random.sample(range(m), random.randint(0, m))); N = random.randint(1, 500)
    assert sum(1 for n in range(1, N + 1) if n % m in good) == len(good) * (N // m) + sum(1 for n in range(1, N % m + 1) if n % m in good)
for _ in range(100):                                    # least integer with exponent conditions (exponents mod 2 and 3)
    a2, a3, b2, b3 = (random.randint(0, 1) for _ in range(4))
    best = next(n for n in range(1, 10 ** 5) if all((v(p, n) - (a2 if p == 2 else b2 if p == 3 else 0)) % 2 == 0 and (v(p, n) - (a3 if p == 2 else b3 if p == 3 else 0)) % 3 == 0 for p in sp.primefactors(n) + [2, 3]))
    e2 = next(e for e in range(6) if e % 2 == a2 and e % 3 == a3); e3 = next(e for e in range(6) if e % 2 == b2 and e % 3 == b3)
    assert best == 2 ** e2 * 3 ** e3

# ---- opening and N2.11.1
V["open-synth"] = sum(1 for n in range(1, 1001) if math.gcd(n, 30) == 1)
assert 1000 - 500 - 333 - 200 + 166 + 100 + 66 - 33 == 266
V["c-crt"] = sum(1 for n in range(1, 2027) if math.gcd(n, 30) == 1 and n % 7 == 1)
assert [n for n in range(1, 137) if n % 7 == 1 and math.gcd(n, 30) == 1] == [1, 29, 43, 71, 113, 127]
mb = [n for n in range(1, 2000) if math.gcd(n, 30) == 1][199]; assert mb == 749
V["ex-mbmt16"] = mb
f12 = math.factorial(12); V["ex-hmmt13"] = sum(1 for d in sp.divisors(f12) if d % 3 == 1)
assert sp.factorint(f12) == {2: 10, 3: 5, 5: 2, 7: 1, 11: 1}
def ok23(x): L = math.lcm(math.gcd(x, 1734), math.gcd(x + 17, x + 1732)); return 2023 % L == 0
assert all(ok23(x) == (x % 2 == 1 and x % 3 != 0 and x % 5 != 3 and (x + 17) % 49 != 0) for x in range(1, 20000))
blk = sum(1 for x in range(1470) if ok23(x)); assert blk == 384 and 210 * 2023 == 1470 * 289 and not ok23(0)
N23 = 289 * blk; assert sp.factorint(N23) == {2: 7, 3: 1, 17: 2}
V["ex-bmt23"] = sum(p * e for p, e in sp.factorint(N23).items())
V["p-aime07"] = sum(1 for n in range(1, 1000) if n * n % 24 == 0)
V["p-aime20"] = sum(1 for m in sp.divisors(20 ** 20) if (20 ** 20) % (m * m) == 0)
hv = [(r, c) for r in range(1, 142) for c in range(1, 92) if 91 * (r - 1) + c == 141 * (c - 1) + r]
assert hv == [(1 + 14 * t, 1 + 9 * t) for t in range(11)]
V["p-amc25"] = letter(len(hv), [7, 10, 11, 12, 19]); LETTER["2025-amc-10b-23"] = (V["p-amc25"], len(hv))
cnt = {}                                                # divisors of 2010^2010 ending in 2, over exponent vectors
r4 = lambda lo: [sum(1 for e in range(lo, 2011) if e % 4 == r) for r in range(4)]
A, B, D = r4(1), r4(0), r4(0)
N10 = sum(A[a] * B[b] * D[d] for a in range(4) for b in range(4) for d in range(4) if pow(2, a, 5) * pow(3, b, 5) * pow(67, d, 5) % 5 == 2)
assert all(pow(2, a, 10) * pow(3, b, 10) * pow(67, d, 10) % 10 == 2 for a in range(1, 9) for b in range(4) for d in range(4) if (a + 3 * b + d) % 4 == 1)
assert N10 == 2032170803 == 503 * (2010 * 2011 - 2009)
V["p-pumac10"] = N10 % 2010

# ---- N2.11.2
V["c-pow"] = next(n for n in range(2, 10 ** 4) if n % 6 == 0 and sp.sqrt(n // 2).is_integer and is_cube(n // 3))
V["ex-aime84"] = next(n for n in range(15, 10 ** 6, 15) if set(str(n)) <= {"8", "0"}) // 15
P = 1
for k in range(2, 17): P *= math.factorial(k)
m23 = next(m for m in range(1, 10 ** 5) if sp.sqrt(m * P).is_integer)
LETTER["2023-amc-10b-15"] = (letter(m23, [30, 30030, 70, 1430, 1001]), m23)
def hasz(x): return "0" in str(x)
n00 = next(n for n in range(1, 20) if all(hasz(d) or hasz(10 ** n // d) for d in sp.divisors(10 ** n)))
assert n00 == 8 and not any(hasz(2 ** n) or hasz(5 ** n) for n in range(1, 8))
c26 = [n for n in range(101, 10 ** 6, 101) if "2026" in str(n)]; assert c26[:3] == [202606, 420261, 952026]
V["p-hmmt26"] = c26[1]
s85 = [(t, u) for t in range(1, 50) for u in range(1, 3000) if u * u - t ** 4 == 19]; assert s85 == [(3, 10)]
V["p-aime85"] = 10 ** 3 - 3 ** 5
def sets_with_sum(k, total, lo):                       # k distinct integers >= lo with the given sum
    if k == 0:
        if total == 0: yield ()
        return
    for x in range(lo, total // k + 1):
        for rest in sets_with_sum(k - 1, total - x, x + 1): yield (x,) + rest
best = next(S for S in range(21, 200) if any(all(sp.isprime(S - x) for x in c) for c in sets_with_sum(6, S, 1)))
assert best == 74 and all(sum(list(sp.primerange(2, p + 1))[-6:]) < 5 * (p + 1) for p in sp.primerange(13, 72))
assert all(6 * p - 42 < 5 * (p + 1) for p in range(2, 47))
V["p-pumac23"] = best
b10 = min(x * x + y * y for x in range(2, 40) for y in range(1, 60) if y * (y + 1) % (x * (x + 1)) == 0 and all(y % t and (y + 1) % t for t in (x, x + 1)))
assert next(x for x in range(2, 100) if len(sp.factorint(x)) > 1 and len(sp.factorint(x + 1)) > 1) == 14
V["p-pumac10a"] = b10

# ---- N2.11.3
V["c-lte"] = "ABCD"[[2, 3, 4, 5].index(v(2, 3 ** 20 - 1))]
assert v(2, 3 - 1) + v(2, 20) == 3 and v(2, 3 ** 2 - 1) + v(2, 20) == 5   # the two tempting wrong choices
f90 = math.factorial(90); z = v(10, f90); assert z == 21 and leg(2, 90) == 86
def U(k): return math.prod(j for j in range(1, k + 1) if j % 5) % 25
assert (U(90), U(18), U(15), pow(2, 21, 25)) == (1, 4, 24, 2)
n90 = (f90 // 10 ** z) % 100; LETTER["2010-amc-10a-24"] = (letter(n90, [12, 32, 48, 52, 68]), n90)
PF = math.prod(math.factorial(k) for k in range(1, 10))
assert [leg(p, 0) + sum(v(p, math.factorial(k)) for k in range(1, 10)) for p in (2, 3, 5, 7)] == [30, 13, 5, 3]
sq = sum(1 for d in sp.divisors(PF) if sp.sqrt(d).is_integer); LETTER["2003-amc-12a-23"] = (letter(sq, [504, 672, 864, 936, 1008]), sq)
ok17 = [n for n in range(1, 2017) if sum(Fr(n ** k, math.factorial(k)) for k in range(7)).denominator == 1]
assert all(n % 30 in (0, 24) for n in ok17)
V["ex-aime17"] = len(ok17)
c20 = 0
for a in range(0, 12):
    for b in range(0, 8):
        for c in range(1, 8):
            for d in range(0, 4):
                n = 2 ** a * 3 ** b * 5 ** c * 7 ** d
                if math.lcm(120, n) == 5 * math.gcd(math.factorial(10), n): c20 += 1
V["p-amc20"] = letter(c20, [12, 24, 36, 48, 72]); LETTER["2020-amc-12a-21"] = (V["p-amc20"], c20)
f13 = math.factorial(13); S13 = sum(m for m in sp.divisors(f13) if sp.sqrt(f13 // m).is_integer)
fa = sp.factorint(S13); assert fa == {2: 1, 3: 2, 5: 1, 7: 3, 11: 1, 13: 4}
V["p-aime23"] = sum(fa.values())
V["p-aime02"] = sum(2 ** n * 3 ** m for n in range(60) for m in range(60) if 6 * n > 2 ** n * 3 ** m or 6 * m > 2 ** n * 3 ** m)
L17 = math.lcm(*range(1, 18)); h = sum(L17 // k for k in range(1, 18)); assert Fr(h, L17) == sum(Fr(1, k) for k in range(1, 18)) and (L17 // 17) == 720720
V["p-amc22"] = letter(h % 17, [1, 3, 5, 7, 9]); LETTER["2022-amc-10a-19"] = (V["p-amc22"], h % 17)

# ---- N2.11.4
V["c-repair"] = sum(1 for x in range(10) if 6 * x % 10 == 4)
s15 = [p for p in sp.primerange(2, 10 ** 6) if is_cube(16 * p + 1)]; assert s15 == [307]
s18 = [b for b in range(8, 1000) if sp.sqrt(3 * b + 6).is_integer and is_cube(2 * b + 7)]; assert s18 == [10, 361]
# the nonnegative problem by the interval description, checked against a direct search on a smaller analogue
def gap_formula(a):                                     # coefficients a, a+1, a+2, nonnegative: largest n not representable
    s = max(s for s in range(a) if (a + 2) * s + 1 < a * (s + 1)); return a * (s + 1) - 1
for a in range(3, 40, 2):
    top = (a + 2) * a + 10; ok = set()
    for x in range(top // a + 1):
        for y in range(top // (a + 1) + 1):
            for zz in range(top // (a + 2) + 1): ok.add(a * x + (a + 1) * y + (a + 2) * zz)
    assert max(n for n in range(top) if n not in ok) == gap_formula(a)
g08 = gap_formula(2008); assert g08 == 2016031
V["ex-pumac08"] = g08 + 6027
V["p-odd"] = [p for p in sp.primerange(2, 500) if any((a * a + 1) % p == 0 for a in range(p)) and p % 4 != 1][0]
assert [p for p in sp.primerange(2, 500) if any((a * a + 1) % p == 0 for a in range(p)) and p % 4 != 1] == [2]
vals = [2 ** 606 - 1, 2 ** 606 + 1, 2 ** 607 - 1, 2 ** 607 + 1, 2 ** 607 + 3 ** 607]
good = [i for i, x in enumerate(vals) if all(x % p for p in (2, 3, 5, 7))]; assert len(good) == 1
V["p-amc22b"] = "ABCDE"[good[0]]; LETTER["2022-amc-10b-17"] = (V["p-amc22b"], None)
s05 = [(10 * a + b, 10 * b + a) for a in range(1, 10) for b in range(1, 10) if a > b and sp.sqrt((10 * a + b) ** 2 - (10 * b + a) ** 2).is_integer]
assert s05 == [(65, 56)]
t05 = 65 + 56 + math.isqrt(65 ** 2 - 56 ** 2); V["p-amc05"] = letter(t05, [88, 112, 116, 144, 154]); LETTER["2005-amc-10b-24"] = (V["p-amc05"], t05)
def ok24(N): s = str(N); return all(int(s[:i] + "1" + s[i + 1:]) % 7 == 0 for i in range(4))
N24 = max(N for N in range(1000, 10000) if ok24(N)); assert N24 == 5694
V["p-aime24"] = N24 // 1000 + N24 % 1000

# ---- N2.11.5
V["c-period"] = order(10, 41); assert 99999 == 9 * 41 * 271
p26 = pow(2, 2026, 1000); assert p26 == 864 and 2 ** 26 == 67108864 and pow(2, 26, 125) == 114
V["ex-power"] = p26
nn = [n for n in range(1, 400) if math.prod(n * e + 1 for e in sp.factorint(n).values()) == 325]; assert nn == [12, 81]
V["ex-bmt21"] = sum(nn)
per6 = [p for p in sp.primerange(7, 10 ** 6) if pow(10, 6, p) == 1 and pow(10, 2, p) != 1 and pow(10, 3, p) != 1]; assert all(order(10, p) == 6 for p in per6); assert per6 == [7, 13]
def f(n): return n * (n + 1) // 2
b19 = [n for n in range(1, 50) if f(n) <= 1000 and sum(sp.factorint(f(n)).values()) == 2]; assert b19 == [3, 4, 5, 6, 10, 13, 22, 37]
V["p-bmt19"] = len(b19)
V["p-aime04"] = sum({int("".join(str(d - i) for i in range(4))) % 37 for d in range(3, 10)})
V["p-period4"] = min(q for q in range(2, 10 ** 4) if math.gcd(q, 10) == 1 and pow(10, 4, q) == 1 % q and pow(10, 2, q) != 1 % q and pow(10, 1, q) != 1 % q); assert order(10, 101) == 4
# base -4: the largest 2013-digit value, by comparing against a greedy search on short lengths
def neg4_max(L):
    return max(sum(d * (-4) ** k for k, d in enumerate(ds)) for ds in itertools.product(range(4), repeat=L) if ds[-1])
for L in (1, 3, 5): assert neg4_max(L) == sum(3 * 16 ** k for k in range((L + 1) // 2))
NH = sum(3 * 16 ** k for k in range(1007)); V["p-hmmt13"] = NH % 210

# ---- review
V["r-bmt16"] = sum(1 for n in range(1, 2017) if (n % 3 == 0 or n % 7 == 0) and n % 21)
r66 = sum(1 for n in range(1, 1000) if n % 5 and n % 7); V["r-ahsme66"] = letter(r66, [688, 686, 684, 658, 630]); LETTER["1966-ahsme-29"] = (V["r-ahsme66"], r66)
tw = [(n + 2) * n % 36 for n in sp.primerange(2026, 50000) if sp.isprime(n + 2)]; assert len(set(tw)) == 1
V["r-mbmt25"] = tw[0]
r23 = sum(1 for N in range(100, 1000) if N % 7 == 0 and int(str(N)[::-1]) % 5 == 0); V["r-amc23"] = letter(r23, [13, 14, 15, 16, 17]); LETTER["2023-amc-10a-12"] = (V["r-amc23"], r23)
V["r-aime12"] = sum(1 for a in range(1, 10) for b in range(10) for c in range(1, 10) if (100 * a + 10 * b + c) % 4 == 0 and (100 * c + 10 * b + a) % 4 == 0)
sq2 = {"16", "25", "36", "49", "64", "81"}
def chains(s):
    out = [s]
    for t in sq2:
        if t[0] == s[-1]: out += chains(s + t[1])
    return out
allc = [c for d in "123456789" for c in chains(d) if len(c) > 1]; N01 = max(int(c) for c in allc); assert N01 == 81649
V["r-aime01"] = int(str(N01)[:3])
s07 = [(a, b, c) for a in range(1, 10) for b in range(10) for c in range(10) for n in range(1, 40) if 3 * (100 * a + 10 * b + c) == 3 * n * n + 2 * n + 1 and 3 * (100 * a + 10 * c + b) == 3 * n * n + 2 * (2 * n + 1)]
assert s07 == [(1, 7, 8)]
V["r-amc07"] = letter(sum(s07[0]), [10, 13, 16, 18, 21]); LETTER["2007-amc-12b-18"] = (V["r-amc07"], sum(s07[0]))
V["r-smt24"] = sum(1 for A in range(1, 120) for B in range(1, 140) if math.gcd(A, 60) == 1 and math.gcd(B, 70) == 1 and (Fr(A, 60) + Fr(B, 70)).denominator < 420)
V["r-crt"] = next(n for n in range(1, 10 ** 4) if n % 4 == 1 and n % 9 == 2 and n % 25 == 3)
F = math.factorial(2026); k = 0
while F % 12 == 0: F //= 12; k += 1
assert (leg(2, 2026), leg(3, 2026)) == (2018, 1010)
V["r-val"] = k

# ---- challenge
pos = lambda k: (k * (k + 1) // 2 - 1) % 2000
V["ch-aime93"] = min(k for k in range(1, 1993) if pos(k) == pos(1993))
assert next(k for k in range(1, 4000) if k % 32 == 9 and k % 125 == 6) == 3881
cnt = {1: 1}
for q in (7, 11, 13, 17):
    new = {}
    for r, c in cnt.items():
        for e in range(18): x = r * pow(q, e, 12) % 12; new[x] = new.get(x, 0) + c
    cnt = new
assert cnt[5] == 26244
V["ch-aime26"] = cnt[5] % 1000
p24 = next(p for p in sp.primerange(2, 200) if any((n ** 4 + 1) % (p * p) == 0 for n in range(p * p))); assert p24 == 17
roots = sorted(m for m in range(1, 289) if (m ** 4 + 1) % 289 == 0); assert roots == [110, 134, 155, 179]
assert sorted(m for m in range(17) if (m ** 4 + 1) % 17 == 0) == [2, 8, 9, 15] and 8 ** 4 + 1 == 14 * 289 + 51
V["ch-aime24"] = roots[0]
res = [(p, q) for p in sp.primerange(2, 201) for q in sp.primerange(2, 201) if (q ** p - 1) % p == 0 and sp.sqrt((q ** p - 1) // p).is_integer]
assert res == [(2, 3), (2, 17)]
assert (1 + 37 + 37 ** 2) // 3 == 469 and ((101 ** 5 - 1) // 100) // 5 == 21020201 and 4584 ** 2 < 21020201 < 4585 ** 2 and ((197 ** 7 - 1) // 196 // 7) % 8 == 5
V["ch-pumac19"] = sum(p + q for p, q in res)
ks = [k for k in range(1, 70) if sp.totient(sp.divisor_sigma(2 ** k)) == 2 ** k]; assert ks == [1, 3, 7, 15, 31]
V["ch-pumac09"] = max(ks)
def ok02(n):                                            # n elements containing 1 and 2002, all = 1 mod n-1
    if 2001 % (n - 1): return False
    return len(range(1, 2003, n - 1)) >= n
V["ch-aime02"] = max(n for n in range(2, 2003) if ok02(n))
S = [1 + 29 * j for j in range(29)] + [2002]; T = sum(S); assert len(set(S)) == 30 and all((T - x) % 29 == 0 for x in S)

if "--dry" in sys.argv:
    for k, val in V.items(): print(k, val)
    for k, val in LETTER.items(): print(k, val)
else: finish("number-theory-2/N2.11", V, LETTER)
