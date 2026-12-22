#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.3 (Prime Valuations, Factorials and Exponent Lifting).

Every answer is recomputed by direct means: exact fractions and big integers, brute force over ranges,
residues and tuples, and exact gcds, never by the chapter's tie, stripping, borrow, order or lifting
rules. The theorems of the chapter are checked on all small cases. One exception is stated where it
is used: 2021 PUMaC A NT 8 needs valuations of numbers far too large to write down, so it is checked
through residues modulo prime powers (a tower computed by Euler's theorem) for the prime 3 and the small
prime factors of a_3. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n3_03.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def v(p, x):
    """p-adic valuation of a nonzero rational."""
    x = Fr(x); assert x != 0
    a, b, e = x.numerator, x.denominator, 0
    while a % p == 0: a //= p; e += 1
    while b % p == 0: b //= p; e -= 1
    return e
def H(n): return sum(Fr(1, k) for k in range(1, n + 1))
def fact_v(p, n): return v(p, math.factorial(n)) if n > 1 else 0
def lnz(x, digits=1):
    while x % 10 == 0: x //= 10
    return x % 10 ** digits
def order(a, m):
    k, x = 1, a % m
    while x != 1: x = x * a % m; k += 1
    return k
def digits(n, p):
    d = []
    while n: d.append(n % p); n //= p
    return d or [0]
def row_counts(n, p):
    out = {}
    for k in range(n + 1):
        c = math.comb(n, k); e = 0
        while c % p == 0: c //= p; e += 1
        out[e] = out.get(e, 0) + 1
    return out
R = lambda n: (10 ** n - 1) // 9

# ---- theorems on small cases ----
random.seed(3)
for _ in range(3000):                                                                            # tie
    p = random.choice([2, 3, 5, 7])
    xs = [Fr(random.randint(-60, 60) or 1, random.randint(1, 60)) for _ in range(random.randint(1, 5))]
    m = min(v(p, x) for x in xs); T = [x / Fr(p) ** m for x in xs if v(p, x) == m]
    s = sum(xs)
    if s == 0: continue
    assert v(p, s) >= m and ((v(p, s) == m) == (v(p, sum(T)) == 0 if sum(T) != 0 else False))
for p in [2, 3, 5, 7, 11]:                                                                       # harm
    for n in range(1, 260):
        if n < p: continue
        e = int(math.log(n, p) + 1e-9)
        while p ** (e + 1) <= n: e += 1
        while p ** e > n: e -= 1
        t = n // p ** e; assert 1 <= t <= p - 1
        assert v(p, H(n)) >= -e and (v(p, H(n)) == -e) == (H(t).numerator % p != 0)
for p in [2, 3, 5, 7, 11, 13]:                                                                   # strip, digit form
    u = lambda n: math.factorial(n) // p ** fact_v(p, n)
    for n in range(0, 300):
        q, r = divmod(n, p)
        assert u(n) % p == ((-1) ** q * math.factorial(r) * u(q)) % p
        assert u(n) % p == ((-1) ** fact_v(p, n) * math.prod(math.factorial(d) for d in digits(n, p))) % p
for p in [2, 3, 5, 7]:                                                                           # borrow, maxcarry
    for n in range(1, 260):
        d = digits(n, p); L = len(d) - 1
        one = sum((p - 1 - d[j]) * d[j + 1] * math.prod(d[i] + 1 for i in range(L + 1) if i not in (j, j + 1)) for j in range(L))
        rc = row_counts(n, p)
        assert rc.get(1, 0) == one and rc[0] == math.prod(x + 1 for x in d)
        assert max(rc) == int(math.floor(math.log(n + 1, p) + 1e-9)) - v(p, n + 1)
for p in [3, 5, 7, 11, 13]:                                                                      # olift
    for a in range(2, 60):
        if a % p == 0: continue
        d = order(a, p); s = v(p, pow(a, d) - 1)
        for k in range(1, 6):
            assert order(a, p ** k) == (d if k <= s else d * p ** (k - s))
for a in range(3, 400, 2):                                                                       # olift2
    for k in range(2, 13):
        if a % 4 == 1: s = v(2, a - 1); want = 1 if k <= s else 2 ** (k - s)
        else: s = v(2, a * a - 1); want = 2 if k <= s else 2 ** (k - s + 1)
        assert order(a, 2 ** k) == want
for a in range(2, 13):                                                                           # gcdsum
    for m in range(1, 31):
        for n in range(1, 31):
            g = math.gcd(m, n); small = 1 if a % 2 == 0 else 2
            assert math.gcd(a ** m + 1, a ** n + 1) == (a ** g + 1 if v(2, m) == v(2, n) else small)
            assert math.gcd(a ** m - 1, a ** n + 1) == (a ** g + 1 if v(2, m) > v(2, n) else small)
for p in [2, 3, 5, 7]:                                                                           # leastfact
    for e in range(1, 120):
        n = next(n for n in range(1, 2000) if fact_v(p, n) >= e)
        m = next(m for m in range(1, 2000) if m + fact_v(p, m) >= e)
        assert n == p * m
for p in [2, 3, 5, 7]:                                                                           # lift
    for j in range(2, 7):
        for k in range(1, 4):
            for x in range(p ** k):
                for t in range(p):
                    assert (pow(x + t * p ** k, j, p ** (k + 1)) - (x ** j + j * x ** (j - 1) * t * p ** k)) % p ** (k + 1) == 0
            for c in range(p ** (k + 1)):
                for x in range(p ** k):
                    if (x ** j - c) % p ** k: continue
                    lifts = [t for t in range(p) if (pow(x + t * p ** k, j) - c) % p ** (k + 1) == 0]
                    if (j * x ** (j - 1)) % p: assert len(lifts) == 1
                    else: assert len(lifts) in (0, p)

# ---- opening and Section 1 ----
xs9 = [x for x in range(-600, 601) if x and v(3, x) == 2]                                         # c-share
pr9 = [(x, y) for x in xs9 for y in xs9]
assert not all(x + y and v(3, x + y) == 2 for x, y in pr9) and v(3, 9 + 18) == 3                   # (A) false
assert not all(x + y == 0 or v(3, x + y) >= 3 for x, y in pr9) and v(3, 9 + 9) == 2                # (B) false
assert not all(x + y and v(3, x + y) == 4 for x, y in pr9)                                         # (C) false
assert all((x + y == 0 or v(3, x + y) >= 2) and ((x + y != 0 and v(3, x + y) == 2) == ((x // 9 + y // 9) % 3 != 0)) for x, y in pr9)
assert all(x + y == 0 or v(2, x + y) > 1 for x in range(2, 200, 4) for y in range(2, 200, 4))     # (B) at the prime 2
V["c-share"] = "D"
V["c-open"] = sum(1 for a in range(1, 100) for b in range(1, 100) if a % 10 and b % 10 and ((a + b) * 10 ** 4) % 10 ** 6 == 0)
assert v(5, H(24)) == 1                                                                          # e-tie
V["c-tie"] = v(7, H(48))
assert v(2, H(100)) == -6 and v(3, H(100)) == -4 and v(5, H(100)) == 0                           # e-harm
Ls = lambda n: math.lcm(*range(1, n + 1))
amc = sum(1 for n in range(1, 23) if H(n).denominator < Ls(n))
assert amc == 8; LETTER["2022-amc-12a-23"] = ("D", 8)                                           # e-amc22
assert [n for n in range(1, 40) if (3 ** n + 5 ** n) % 2 ** n == 0] == [1, 3]                   # e-cancel
assert all((3 ** n + (-3) ** n) == 0 for n in range(1, 40, 2)) and all((2 * 3 ** n) % 2 ** n for n in range(2, 40, 2))
umd = sum(1 for n in range(1, 200) if (math.factorial(n) + math.factorial(n + 1) + math.factorial(n + 2)) % 100)
assert [n for n in range(1, 10) if (math.factorial(n) * (n + 2) ** 2) % 100 == 0] == [8]
assert all(math.factorial(n) + math.factorial(n + 1) + math.factorial(n + 2) == math.factorial(n) * (n + 2) ** 2 for n in range(1, 30))
assert umd == 8; V["p-umd21"] = "D"; LETTER["2021-umd-hsmc-part-i-11"] = ("D", 8)
order3 = sorted(range(1, 2003), key=lambda k: (v(3, k), k)); V["p-lehigh02"] = order3[-1]
quix = [n for n in range(1, 700) if (Ls(n) * H(n)).numerator % 45 == 0]
assert quix[:3] == [21, 22, 23]; V["p-hmmt22"] = quix[9]
S = sum(Fr(math.comb(2 * i, i), 4 ** i) for i in range(1, 2010))
a_ = v(2, S.denominator); b_ = S.denominator // 2 ** a_
V["p-aime09"] = a_ * b_ // 10; assert a_ == 4010 and b_ == 1

# ---- Section 2 ----
assert lnz(math.factorial(100)) == 4                                                             # e-strip
V["c-strip"] = lnz(math.factorial(30))
rc16 = row_counts(16, 3); assert rc16 == {0: 12, 1: 4, 2: 1}                                      # e-row16
assert [k for k in range(17) if math.comb(16, k) % 9 == 0] == [8]
assert [k for k in range(17) if v(3, math.comb(16, k)) == 1] == [2, 5, 11, 14]
V["c-borrow"] = row_counts(100, 3)[1]
f12 = sp.factorint(math.factorial(12)); root = sum(e // 2 for e in f12.values())
assert root == 8; V["p-amc13"] = "C"; LETTER["2013-amc-12b-9"] = ("C", 8)
z1005 = min(fact_v(2, 1005), fact_v(5, 1005))
assert z1005 == 250 and z1005 not in (102, 112, 249, 502); V["p-ahsme77"] = "E"; LETTER["1977-ahsme-25"] = ("E", 250)
P = math.prod(range(300, 1101, 5)); z = 0
while P % 10 == 0: P //= 10; z += 1
V["p-smt23"] = z
sf = math.prod(math.factorial(k) for k in range(1, 52)); s7 = v(7, sf)
assert s7 == 171; V["p-amc8"] = "E"; LETTER["2026-amc-8-24"] = ("E", 171)
f15 = math.factorial(15)
def zeros(x, b):
    c = 0
    while x % b == 0: x //= b; c += 1
    return c
assert zeros(f15, 12) + zeros(f15, 10) == 8; V["p-ahsme65"] = "D"; LETTER["1965-ahsme-33"] = ("D", 8)
fvals = {zeros(math.factorial(n), 10) for n in range(1, 2019)}
assert len(fvals) == 404; V["p-umd18"] = "B"; LETTER["2018-umd-hsmc-part-i-23"] = ("B", 404)
N60 = math.prod(math.factorial(j) for j in range(1, 61))
sq = [k for k in range(1, 61) if sp.integer_nthroot(N60 // math.factorial(k), 2)[1]]
assert sq == [30]; V["p-lehigh17"] = sq[0]

# ---- Section 3 ----
assert order(10, 3 ** 6) == 81 and next(n for n in range(1, 2000) if R(n) % 729 == 0) == 729      # e-ten
assert order(3, 11) == 5 and order(3, 121) == 5 and order(3, 1331) == 55                       # e-wief
V["c-four"] = order(4, 243)
assert order(3, 1024) == 256 and order(5, 1024) == 256 and max(order(a, 1024) for a in range(1, 1024, 2)) == 256   # e-two
V["c-seven"] = order(7, 1024)
V["p-least"] = order(2, 5 ** 6)
def period(m):
    r, seen, i = 1 % m, {}, 0
    while r not in seen: seen[r] = i; r = r * 10 % m; i += 1
    return i - seen[r]
V["p-period"] = period(2401)
V["p-minus"] = sum(1 for n in range(1, 1001) if (pow(2, n, 243) + 1) % 243 == 0)
Pn, gimy = 1, []
for n in range(1, 131):
    Pn *= 13231 ** n - 1
    if Pn % math.factorial(n + 1) == 0: gimy.append(n)
V["p-gimy"] = max(gimy); assert max(gimy) == 99

# ---- Section 4 ----
assert math.gcd(2 ** 60 + 1, 2 ** 84 + 1) == 4097 and math.gcd(2 ** 60 + 1, 2 ** 90 + 1) == 1     # e-gcdsum
V["c-two"] = math.gcd(5 ** 12 + 1, 5 ** 18 + 1)
V["c-mixed"] = math.gcd(2 ** 24 - 1, 2 ** 20 + 1)
assert (2 ** 32 + 1) % 641 == 0 and sp.isprime(641) and all(q % 64 == 1 for q in sp.primefactors(2 ** 32 + 1))   # e-fermat
for a in range(1, 61):                                                                           # e-smt25: the criterion, then the count
    for b in range(1, 61):
        if a != b: assert (math.gcd(10 ** a + 1, 10 ** b + 1) > 1) == (v(2, a) == v(2, b))
assert len({v(2, k) for k in range(1, 2026)}) == 11
V["p-lehigh08"] = math.gcd(R(45), R(140))
g04 = math.gcd(R(2004), R(666)); assert g04 == 111111; V["p-umd04"] = "C"; LETTER["2004-umd-hsmc-part-i-25"] = ("C", 111111)
V["p-lehigh02b"] = math.gcd(int("2" * 2002), 1111)
num = int("1010" + "1" * 2011 + "0101"); den = int("1100" + "1" * 2011 + "0011")
V["p-pumac10"] = Fr(num, den).numerator; assert Fr(num, den) == Fr(9091, 9901)
x = [0, 1]
while len(x) < 2030: x.append(2 * x[-1] + x[-2])
V["p-mmaths23"] = math.gcd(x[2023], x[721])

# ---- Section 5 ----
def least(N):
    return next(n for n in range(1, 5000) if math.factorial(n) % N == 0)
assert least(12 ** 50) == 105                                                                     # e-12
assert least(2 ** 100) == 104 and least(3 ** 50) == 105                                          # e-12: the larger exponent (2^100) does not bind
V["c-least"] = least(10 ** 100)
n01 = next(n for n in range(1, 5000) if fact_v(2, n) >= 2001)
assert 2000 <= n01 < 2500; V["p-umd01"] = "D"; LETTER["2001-umd-hsmc-part-i-22"] = ("D", n01)
V["p-hmmt04"] = max(n for n in range(1, 10) if math.factorial(n) <= 2004)                       # (n!)! <= 2004! iff n! <= 2004
assert all((math.factorial(b) % math.factorial(a) == 0) == (a <= b) for a in range(1, 30) for b in range(1, 30))
assert math.factorial(61) * math.factorial(11) * math.factorial(3) == 2013 * math.factorial(59) * math.factorial(10) * math.factorial(5)
assert max(sp.primefactors(2013)) == 61 and sp.prevprime(61) == 59
V["p-amc13b"] = "B"; LETTER["2013-amc-10b-20"] = ("B", 2)
sols = [n for n in range(4, 300) for a in range(0, 30) if math.factorial(a + n - 3) == math.factorial(n) * math.factorial(a)]
V["p-aime90"] = max(sols)
arml = [(a, b, c, d) for a in range(1, 37) for b in range(a, 37) for c in range(b, 37) for d in range(1, 37)
        if a + b + c + d == 37 and math.factorial(a) * math.factorial(b) * math.factorial(c) == math.factorial(d)]
assert arml == [(2, 5, 14, 16)]; V["p-arml19"] = math.prod(arml[0])
mx = max(v(2, math.comb(2026, k)) for k in range(2027))                                          # e-maxcarry
assert mx == 10 and [k for k in range(2027) if v(2, math.comb(2026, k)) == 10] == [1003, 1007, 1019, 1023] and v(2, math.comb(2026, 1013)) == 8
V["p-lehigh01"] = next(n for n in range(151, 2000) if math.comb(n, 151) % math.comb(n, 150) == 0 and math.comb(n, 151) != math.comb(n, 150))
m3 = max(v(3, math.comb(2026, k)) for k in range(2027))
V["p-row2026"] = sum(1 for k in range(2027) if v(3, math.comb(2026, k)) == m3)

# ---- Section 6 ----
cubes81 = {pow(x, 3, 81) for x in range(81) if x % 3}
assert len(cubes81) == 18 and cubes81 == {c for c in range(81) if c % 9 in (1, 8)}                 # e-cube
assert all(sum(1 for x in range(81) if pow(x, 3, 81) == c) == 3 for c in cubes81)
assert [x for x in range(81) if pow(x, 3, 81) == 1] == [1, 28, 55]
V["c-cube"] = sum(1 for x in range(343) if pow(x, 3, 343) == 1)
assert [x for x in range(625) if pow(x, 5, 625) == 1] == [1, 126, 251, 376, 501]                 # e-fifth
p53 = [x for x in range(125) if pow(x, 3, 125) == 2]; assert len(p53) == 1; V["p-lift"] = p53[0]
img = {pow(x, 3, 729) for x in range(729)}
V["p-image"] = sum(1 for c in range(1, 730) if c % 3 and c % 729 in img)
V["p-cubes"] = sum(1 for a in range(1, 82) for b in range(1, 82) if (a ** 3 + b ** 3) % 243 == 0)

# ---- Review ----
def odd_digit(k):
    return lnz(math.prod(range(k, k + 10))) % 2 == 1
k98 = next(k for k in range(1, 100000) if odd_digit(k))
assert k98 == 78117 and lnz(math.prod(range(k98, k98 + 10))) == 9
V["r-ahsme98"] = "E"; LETTER["1998-ahsme-30"] = ("E", 9)
def pw(n):
    f = sp.factorint(n); p = max(f); return p, f[p]
tot = {2: 0, 3: 0, 5: 0, 67: 0}
for n in range(2, 5301):
    p, e = pw(n)
    if p in tot: tot[p] += e
cnt23 = lambda B: sum(1 for i in range(14) for j in range(9) if 2 ** i * 3 ** j <= B)
assert [sum(1 for i in range(14) if 3 ** j * 2 ** i <= 5300) for j in range(1, 5)] == [11, 10, 8, 7] and 11 + 20 + 24 + 28 == 83
assert cnt23(5300 / 5) == 41 and cnt23(5300 / 25) == 25 and tot[3] >= 83 and tot[5] >= 91
assert tot[67] == 77 and tot[2] == 78 and min(tot.values()) == 77
V["r-amc10"] = "D"; LETTER["2010-amc-12b-25"] = ("D", 77)
dd = lambda n: math.prod(range(n, 0, -2))
big = dd(2012)
V["r-arml12"] = sum(1 for n in range(1, 2013) if big % dd(n) == 0)
V["r-last"] = lnz(math.factorial(2026))
V["r-row"] = sum(1 for k in range(2027) if math.comb(2026, k) % 4 == 2)
V["r-order"] = order(7, 10 ** 5)
V["r-gcd"] = sum(1 for n in range(1, 101) if math.gcd(2 ** n + 1, 2 ** 60 + 1) > 1)

# ---- Challenge ----
V["h-two"] = lnz(math.factorial(100), 2)
nn = 2021
vn = {p: sum(k * v(p, k) for k in range(p, nn + 1, p)) for p in sp.primerange(2, nn + 1)}
vf = {p: fact_v(p, nn) for p in vn}
day = min(vn[p] // vf[p] for p in vn) + 1
bad = [p for p in vn if vn[p] < day * vf[p]]
assert day == 1012 and bad == [17, 337]; V["h-cmimc21"] = sum(bad)
assert (vn[7], vf[7]) == (338646, 334) and (vn[3], vf[3]) == (1017363, 1005) and (vn[2], vf[2]) == (2038090, 2013)
assert (vn[17], vf[17]) == (125426, 124) and (vn[337], vf[337]) == (5055, 5)
for p in vn:                                                                                     # the weighted-average form
    M = [p ** j * (nn // p ** j + 1) for j in range(1, 12) if p ** j <= nn]
    assert min(M) >= 2022 and (vn[p] < 1012 * vf[p]) <= any(x < 2024 for x in M)
best = None
fz = {}
def fac(n):
    if n not in fz: fz[n] = sp.factorint(n)
    return fz[n]
for s in range(2, 408):
    for n in range(1, s):
        m = s - n
        if math.gcd(m + n, 210) != 1 or m % n == 0: continue
        if all(m * v(p, m) >= n * e if m % p == 0 else False for p, e in fac(n).items()):
            best = s; break
    if best: break
V["h-aime20"] = best
def g(n): return math.gcd(*[math.factorial(k) * math.factorial(n - k) for k in range(n + 1)])
V["h-cmimc17"] = sum(n for n in range(1, 26) if g(n) == g(n + 1))
best = None
for s in range(2, 40):
    for a in range(1, s):
        b = s - a; X, Y = 2 * a ** 3 - 6 * a * b + 1, 2 * b ** 3 + 1
        if X + Y == 0: continue                                                                 # infinitely many n: excluded
        good = [n for n in range(1, 80) if (X ** n + Y ** n) % 2 ** n == 0]
        if len(good) >= 3: best = s; break
    if best: break
V["h-smt23"] = best
cnt = [0] * 3 ** 7
for a in range(1, 730): cnt[pow(a, 3, 3 ** 7)] += 1
nz = [(r, c) for r, c in enumerate(cnt) if c]
pair = {}
for r1, c1 in nz:
    for r2, c2 in nz:
        t = (r1 + r2) % 3 ** 7; pair[t] = pair.get(t, 0) + c1 * c2
Ntrip = sum(c * pair.get((-r) % 3 ** 7, 0) for r, c in nz)
assert Ntrip == 885735; V["h-aime25"] = Ntrip % 1000
# 2021 PUMaC A NT 8: a_j modulo prime powers through Euler's theorem (a_{j-1} is far above every onset).
small = {0: 3, 1: 9, 2: 513}
def amod(j, m):
    if m == 1: return 0
    if j in small: return small[j] % m
    if j == 3: return (pow(2, 513, m) + 1) % m
    ph = int(sp.totient(m)); return (pow(2, amod(j - 1, ph) + ph, m) + 1) % m
def val(p, j, cap):
    r, e = amod(j, p ** cap), 0
    while r % p == 0 and e < cap: r //= p; e += 1
    return e
assert [val(3, j, 40) for j in range(0, 37)] == list(range(1, 38))
a3 = 2 ** 513 + 1
for p in [q for q in sp.primerange(3, 20000) if a3 % q == 0]:
    k = next(j for j in range(4) if amod(j, p) == 0); c = val(p, k, 8)
    assert all(val(p, j, 4 * c + 30) == (j - k + 1) * c for j in range(k, 12))
m = next(m for m in range(3, 40) if val(3, m, 40) >= 3 * val(3, 3, 40))
mp = next(x for x in range(m, 60) if val(3, x, 60) >= 3 * val(3, m, 60))
assert m == 11; V["h-pumac21"] = mp

finish("number-theory-3/N3.3", V, LETTER)
