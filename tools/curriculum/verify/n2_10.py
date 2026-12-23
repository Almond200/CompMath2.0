#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.10 (Periodic Decimals, Bases and Residue Structure).

Every answer is recomputed by direct search: decimals and base-b expansions are produced by long
division with exact integers, base representations by repeated division, and carries by simulating
column addition. The chapter's theorems (preperiod and period of a/q in base b, the period of a
product, the digit-sum and alternating-sum tests, the carry count, the block formula and rotation by
multiplication) are checked on many cases against the same direct computations. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_10.py
"""
import math, sys, itertools, random
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
random.seed(10)

def expand(a, q, b=10, n=None):
    """Digits after the point of a/q (0 <= a < q) in base b by long division, with the preperiod t and the
    period d found from the first repeated remainder (d = 0 when the expansion terminates)."""
    seen, digits, r = {}, [], a % q
    while r and r not in seen:
        seen[r] = len(digits); r *= b; digits.append(r // q); r %= q
    if r == 0: return digits, len(digits), 0
    t = seen[r]; return digits, t, len(digits) - t
def digit(a, q, k, b=10):           # k-th digit after the point, by exact integer division
    return (a * b ** k // q) % b
def todigits(n, b):
    out = []
    while n: out.append(n % b); n //= b
    return out[::-1] or [0]
def fromdigits(ds, b): return sum(d * b ** i for i, d in enumerate(reversed(ds)))
def s(n, b=10): return sum(todigits(n, b))
def carries(x, y, b):
    c = cnt = 0
    while x or y or c:
        t = x % b + y % b + c; c = 1 if t >= b else 0; cnt += c; x //= b; y //= b
    return cnt
def order(b, m):
    if m == 1: return 1
    k, p = 1, b % m
    while p != 1: p = p * b % m; k += 1
    return k
def letter(value, choices):
    hits = [L for L, c in zip("ABCDE", choices) if c == value]
    assert len(hits) == 1, (value, choices); return hits[0]

# ---- theorems, against long division
for b in (2, 3, 6, 7, 10, 12, 16):
    fb = sp.factorint(b)
    for q in range(2, 300):
        fq = sp.factorint(q)
        q1 = math.prod(p ** e for p, e in fq.items() if b % p == 0); q2 = q // q1
        tt = max([-(-e // fb[p]) for p, e in fq.items() if b % p == 0] or [0])
        for a in range(1, q, max(1, q // 25)):
            if math.gcd(a, q) != 1: continue
            _, t, d = expand(a, q, b)
            assert t == tt and d == (0 if q2 == 1 else order(b, q2)), (b, q, a)
            if q1 == 1: assert (b ** d - 1) * Fr(a, q) == int((b ** d - 1) * Fr(a, q))   # a/q = B/(b^d-1)
for m in range(3, 200):
    for n in range(3, 200):
        if math.gcd(m, n) == 1 and math.gcd(m * n, 10) == 1: assert order(10, m * n) == math.lcm(order(10, m), order(10, n))
for b in range(2, 30):              # digit sum (m | b-1) and alternating sum (m | b+1), and only those
    for m in range(2, 40):
        same = all(n % m == s(n, b) % m for n in range(1, 3000))
        assert same == ((b - 1) % m == 0)
        alt = lambda n: sum(d * (-1) ** i for i, d in enumerate(reversed(todigits(n, b))))
        assert all((n - alt(n)) % m == 0 for n in range(1, 3000)) == ((b + 1) % m == 0)
for b in (2, 3, 7, 10, 16):         # carries: s(x) + s(y) - s(x+y) = (b-1) * carries
    for _ in range(3000):
        x, y = random.randrange(10 ** 8), random.randrange(10 ** 8)
        assert s(x, b) + s(y, b) - s(x + y, b) == (b - 1) * carries(x, y, b)
for q in (7, 17, 19, 13, 41):       # rotating the block of a/q is multiplying by 10 modulo q
    d = order(10, q)
    for a in range(1, q):
        B = a * (10 ** d - 1) // q; Bs = str(B).zfill(d)
        rot = int(Bs[1:] + Bs[0]); assert rot == (10 * B) % (10 ** d - 1) == (10 * a % q) * (10 ** d - 1) // q
assert sorted(int(str(142857 * k)) for k in range(1, 7)) == sorted(int("142857"[i:] + "142857"[:i]) for i in range(6))

# ---- opening and N2.10.1
V["open-period"] = expand(1, 27)[2]
V["c-long13"] = expand(1, 13)[2]
V["c-pre"] = expand(1, 96)[1]

# c-term: in lowest terms, which denominator has no prime but 2 and 5?
def _terminates(fr):
    q = fr.denominator
    for pr in (2, 5):
        while q % pr == 0: q //= pr
    return q == 1
_term = [_terminates(Fr(*t)) for t in ((7, 30), (21, 150), (1, 24), (5, 12))]
assert _term.count(True) == 1 and Fr(21, 150) == Fr(7, 50)
V["c-term"] = "ABCD"[_term.index(True)]
S = [n for n in range(2, 1000) if (99 * Fr(1, n)).denominator == 1 and (lambda B: B[0] != B[1])(str(99 // n).zfill(2))]
assert S == [11, 33, 99]
LETTER["2013-amc-12a-10"] = (letter(sum(S), [11, 44, 110, 143, 155]), sum(S))
n16 = [n for n in range(1, 1000) if expand(1, n)[1:] == (0, 6) and expand(1, n + 6)[1:] == (0, 4)]
assert n16 == [297]
LETTER["2016-amc-12b-22"] = ("B", 297)
x15 = Fr(123456789, 2 ** 26 * 5 ** 4); k15 = next(k for k in range(200) if (x15 * 10 ** k).denominator == 1)
LETTER["2015-amc-12a-15"] = (letter(k15, [4, 22, 26, 30, 104]), k15)
dens = {Fr(10 * a + b, 99).denominator for a in range(10) for b in range(10) if (a, b) not in ((0, 0), (9, 9))}
V["p-amc02"] = letter(len(dens), [3, 4, 5, 8, 9]); LETTER["2002-amc-12a-20"] = (V["p-amc02"], len(dens))
x20 = Fr(1, 20 ** 20); z20 = next(k for k in range(100) if digit(1, 20 ** 20, k + 1) != 0)
assert digit(1, 20 ** 20, z20 + 1) == 9
V["p-amc20"] = letter(z20, [23, 24, 25, 26, 27]); LETTER["2020-amc-10b-12"] = (V["p-amc20"], z20)
V["p-lehigh99"] = digit(1, 1999, 36)
V["p-2023"] = expand(1, 2023)[2]

# ---- N2.10.2
V["c-base"] = fromdigits([1, 2, 3, 4, 5, 4, 3, 2, 1], 6) % 7
N21 = fromdigits([2, 7, 0, 0, 6, 0, 0, 0, 0, 5, 2], 9) % 5
LETTER["2021-fall-amc-10a-12"] = (letter(N21, [0, 1, 2, 3, 4]), N21)
xs = [x for x in range(3, 500) if fromdigits([int(c) for c in "201020112012"], x) % (x - 1) == 0]
assert xs == [3, 4, 5, 7, 13]; V["ex-smt12"] = sum(xs)
def rule_ok(b):
    def R(n):
        tot, sg = 0, 1
        while n: tot += sg * (n % b ** 2); sg = -sg; n //= b ** 2
        return tot
    tests = list(range(1, 20000)) + [random.randrange(b ** 9) for _ in range(3000)]
    return all((n % 17 == 0) == (R(n) % 17 == 0) for n in tests)
bs = [b for b in range(2, 60) if rule_ok(b)][:5]
assert bs == [4, 13, 21, 30, 38]; V["ex-pumac18"] = sum(bs)
V["p-aime25"] = sum(b for b in range(10, 10 ** 5) if (9 * b + 7) % (b + 7) == 0)
def mod_geo(r, n, m):             # (1 + r + ... + r^(n-1)) mod m, by doubling
    if n == 0: return 0
    if n % 2: return (1 + r * mod_geo(r, n - 1, m)) % m
    h = mod_geo(r, n // 2, m); return h * (1 + pow(r, n // 2, m)) % m
cnt16 = [b for b in range(7, 40000) if (2 * b ** 3 + b + 6) * mod_geo(pow(b, 4, b - 1), 2016, b - 1) % (b - 1) == 0]
assert max(cnt16) == 18145; V["p-mbmt16"] = len(cnt16)
best = max(int("".join(map(str, p))) for p in itertools.permutations(range(1, 9), 6) if int("".join(map(str, p))) % 99 == 0)
V["p-gimy22"] = best
K = sum(1 for b in range(5, 2025) if fromdigits([2, 0, 2, 4], b) % 16 == 0)
V["p-amc24"] = letter(s(K), [16, 17, 18, 20, 21]); LETTER["2024-amc-10a-18"] = (V["p-amc24"], s(K))

# ---- N2.10.3
V["c-carry"] = carries(3876, 5249, 10); assert s(3876) + s(5249) - s(9125) == 9 * V["c-carry"]
assert carries(4987, 5136, 10) == 4 and s(4987) + s(5136) - s(10123) == 36     # the figure
abc = [n for n in range(100, 1000) if (lambda a, b, c: fromdigits([b, c, a], 9) == n and max(a, b, c) < 9)(*map(int, str(n)))]
assert abc == [227]
f15 = todigits(math.factorial(15), 8)
assert "".join(map(str, f15)).startswith("230167356") and len(f15) == 14 and f15[-2:] == [0, 0]
mm19 = "".join(map(str, f15[9:12])); assert mm19 == "540"
tot = 0; acc = 0
for _ in range(100): tot += carries(acc, 7, 2); acc += 7
LETTER["2023-umd-hsmc-part-i-24"] = (letter(tot, [280, 289, 291, 294, 297]), tot)
mid = [b for a in range(1, 10) for b in range(10) for c in range(1, 10) if 100 * a + 10 * b + c == fromdigits([c, b, a], 14)]
V["p-umd19"] = letter(mid[0], [1, 3, 6, 7, 9]); assert len(set(mid)) == 1; LETTER["2019-umd-hsmc-part-i-17"] = (V["p-umd19"], mid[0])
V["p-aime20"] = next(N for N in range(1, 10 ** 5) if len(todigits(N, 11)) == 3 and len(todigits(N, 8)) == 4
                     and todigits(N, 8)[0] == 1 and todigits(N, 8)[1:] == [todigits(N, 11)[i] for i in (1, 2, 0)])
V["p-aime18"] = next(n for n in range(1, 10 ** 5) if (lambda d14, d15, d6: len(d14) == 3 and len(d15) == 3 and len(d6) == 4
                      and d15 == [d14[0], d14[2], d14[1]] and d6 == [d14[0], d14[2], d14[0], d14[2]])(todigits(n, 14), todigits(n, 15), todigits(n, 6)))
mids = {todigits(N, 7)[1] for N in range(49, 343) if todigits(N, 9) == todigits(N, 7)[::-1]}
assert len(mids) == 1; m68 = mids.pop()
V["p-ahsme68"] = letter(m68, [0, 1, 3, 4, 5]); LETTER["1968-ahsme-33"] = (V["p-ahsme68"], m68)
n17 = int("1" * 1238 + "9999"); assert s(n17) == 1274 and s(n17 + 1) == 1239
assert [c for c in (1, 3, 12, 1239, 1265) if (1274 + 1 - c) % 9 == 0] == [1239]
V["p-amc17"] = "D"; LETTER["2017-amc-10a-20"] = ("D", 1239)
doubles = []
for k in range(1, 9):              # the base-10 reading has k digits and is 2N < 2 * 7^k; k <= 8 by size
    for N in range(7 ** (k - 1), 7 ** k):
        if int("".join(map(str, todigits(N, 7)))) == 2 * N: doubles.append(N)
assert 51 in doubles; V["p-aime01"] = max(doubles)
assert all(10 ** (k - 1) >= 2 * 7 ** k for k in range(9, 40))

# ---- N2.10.4
V["c-block"] = sp.Rational(3 * 8 + 6, 63)
sols = [(n, d) for d in range(10) for n in range(1, 810) if Fr(n, 810) == Fr(100 * d + 25, 999)]
assert sols == [(750, 9)]
def rot(n): t = str(n); return int(t[-1] + t[:-1])
assert next(n for n in range(6, 10 ** 7, 10) if rot(n) == 4 * n) == 153846
ab = [(a, b, c) for a in range(10) for b in range(10) for c in range(10) if Fr(10 * a + b, 99) + Fr(100 * a + 10 * b + c, 999) == Fr(33, 37)]
assert ab == [(4, 4, 7)]
c22 = sum(1 for a in range(1, 10) for b in range(1, 10) for c in range(1, 10) if Fr(100 * a + 10 * b + c, 999) == Fr(a + b + c, 27))
V["p-amc22"] = letter(c22, [9, 10, 11, 13, 14]); LETTER["2022-amc-10a-17"] = (V["p-amc22"], c22)
ab21 = [10 * a + b for a in range(10) for b in range(10) if 66 * (1 + Fr(10 * a + b, 99)) - 66 * (1 + Fr(10 * a + b, 100)) == Fr(1, 2)]
V["p-amc21s"] = letter(ab21[0], [15, 30, 45, 60, 75]); assert len(ab21) == 1; LETTER["2021-spring-amc-10a-8"] = (V["p-amc21s"], ab21[0])
V["p-aime06"] = sum(Fr(100 * a + 10 * b + c, 999) for a, b, c in itertools.permutations(range(10), 3))
assert V["p-aime06"] == 360; V["p-aime06"] = 360
V["p-triple"] = next(n for n in range(1, 10 ** 7) if str(n)[0] == "1" and len(str(n)) > 1 and int(str(n)[1:] + "1") == 3 * n)

# ---- N2.10.5
V["c-base6"] = expand(1, 12, 6)[1]; assert expand(1, 12, 6)[2] == 0
k19 = [k for k in range(4, 100) if Fr(2 * k + 3, k * k - 1) == Fr(7, 51)]
LETTER["2019-amc-10a-18"] = (letter(k19[0], [13, 14, 15, 16, 17]), k19[0])
RR = [(r1, r2) for r1 in range(8, 60) for r2 in range(6, 60)
      if Fr(3 * r1 + 7, r1 * r1 - 1) == Fr(2 * r2 + 5, r2 * r2 - 1) and Fr(7 * r1 + 3, r1 * r1 - 1) == Fr(5 * r2 + 2, r2 * r2 - 1)]
assert RR == [(11, 8)]; LETTER["1966-ahsme-39"] = (letter(19, [24, 22, 21, 20, 19]), 19); V["p-ahsme66"] = "E"
six = [q for q in range(2, 10 ** 6 + 1) if 999999 % q == 0 and expand(1, q)[1:] == (0, 6)]
assert len(six) == 53 and sp.divisor_count(999999) == 64 and all(math.gcd(q, 10) == 1 for q in six)
V["p-smt24"] = min(a + b for a in range(2, 200) for b in range(2, 200) if a != b and Fr(4, a - 1) + Fr(7, b - 1) == 1 and a > 4 and b > 7)
assert min(q for q in range(2, 5000) if expand(1, q, 2)[1:] == (0, 10)) == 11                 # ex-two
V["p-pre12"] = expand(1, 360, 12)[1]; assert expand(1, 360, 12)[2] == 4
abcd = [(a, b, c, d) for a in range(1, 8) for b in range(1, 8) for c in range(1, 8) for d in range(1, 8)
        if a * 8 + b + Fr(c, 8) + Fr(d, 64) == b * 12 + b + Fr(b, 12) + Fr(a, 144)]
assert len(abcd) == 1; V["p-aime17"] = int("".join(map(str, abcd[0][:3])))

# ---- review
F70 = Fr(4, 10) + Fr(81, 990); LETTER["1970-ahsme-10"] = (letter(F70.denominator - F70.numerator, [13, 14, 29, 57, 126]), 57)
V["r-ahsme70"] = LETTER["1970-ahsme-10"][0]
sys.set_int_max_str_digits(0)
n0 = 7 ** (7 ** 7); t = sum(map(int, str(n0)))
while t >= 10: t = s(t)
V["r-umd26"] = letter(t, [1, 3, 5, 7, 9]); LETTER["2026-umd-hsmc-part-i-11"] = (V["r-umd26"], t)
c13 = sum(1 for b in range(2, 3000) if todigits(2013, b)[-1] == 3)
V["r-amc13a"] = letter(c13, [6, 9, 13, 16, 18]); LETTER["2013-amc-10a-19"] = (V["r-amc13a"], c13)
AB = [A + A + 1 for A in range(2, 40) if A > 3 and A + 1 > 4 and A + A + 1 > 9
      and fromdigits([1, 3, 2], A) + fromdigits([4, 3], A + 1) == fromdigits([6, 9], 2 * A + 1)]
V["r-amc12"] = letter(AB[0], [9, 11, 13, 15, 17]); assert len(AB) == 1; LETTER["2012-amc-12b-11"] = (V["r-amc12"], AB[0])
nd = [(n, d) for n in range(5, 100) for d in range(n) if fromdigits([3, 2, d], n) == 263 and fromdigits([3, 2, 4], n) == fromdigits([1, 1, d, 1], 6) and d < 6]
V["r-amc21b"] = letter(sum(nd[0]), [10, 11, 13, 15, 16]); assert len(nd) == 1; LETTER["2021-spring-amc-10b-13"] = (V["r-amc21b"], sum(nd[0]))
V["r-aime15"] = next(m for m in range(17, 10 ** 6, 17) if s(m) == 17)
num_ = (2 ** 289 + 1) // (2 ** 17 + 1); assert num_ * (2 ** 17 + 1) == 2 ** 289 + 1
V["r-amc20"] = letter(bin(num_).count("1"), [117, 136, 137, 273, 306]); LETTER["2020-amc-10a-21"] = (V["r-amc20"], bin(num_).count("1"))
prod = Fr(1)
for n in range(4, 100): prod *= Fr(n * n + 3 * n + 3, n ** 3 - 1)   # 0.(133)_n = (n^2 + 3n + 3)/(n^3 - 1)
for n in range(4, 30): assert Fr(fromdigits([1, 3, 3], n), n ** 3 - 1) == Fr(n * n + 3 * n + 3, n ** 3 - 1)
nn = next(k for k in range(1, 200) if (prod * math.factorial(k)).denominator == 1)
m04 = prod * math.factorial(nn); V["r-amc04"] = letter(int(m04), [98, 101, 132, 798, 962]); LETTER["2004-amc-12a-25"] = (V["r-amc04"], int(m04))
c13b = sum(1 for N in range(100, 1000) if (int("".join(map(str, todigits(N, 5)))) + int("".join(map(str, todigits(N, 6))))) % 100 == 2 * N % 100)
V["r-amc13b"] = letter(c13b, [5, 10, 15, 20, 25]); LETTER["2013-amc-10b-25"] = (V["r-amc13b"], c13b)
V["r-digit"] = digit(3, 14, 2026)

# ---- challenge
def bn(n):           # least b with: for every N, m | s_b(N) implies m | N, for all 2 <= m <= n
    def good(b):
        for m in range(2, n + 1):
            for N in range(1, 4 * b * b):
                if s(N, b) % m == 0 and N % m: return False
        return True
    return next(b for b in range(2, 10 ** 6) if good(b))
for n in range(2, 7): assert bn(n) == math.lcm(*range(1, n + 1)) + 1
V["ch-pumac17"] = round(Fr(math.lcm(*range(1, 37)) + 1, math.lcm(*range(1, 26)) + 1))
def f3(n): return fromdigits(todigits(n, 2), 3)
vals = {f3(a + b) - f3(a) - f3(b) for a in range(1, 2 ** 12) for b in range(1, 2 ** 12)}
V["ch-chmmc26"] = sum(1 for v in vals if 1 <= v <= 2026)
nums = {Fr(k, 999).numerator for k in range(1, 999)}
V["ch-aime92"] = len(nums)
dg = expand(1, 99 ** 2)[0]; t, d = expand(1, 99 ** 2)[1:]; assert t == 0
V["ch-amc14"] = letter(sum(dg[:d]), [874, 883, 887, 891, 892]); LETTER["2014-amc-12a-23"] = (V["ch-amc14"], sum(dg[:d]))
V["ch-cmimc18"] = max(expand(1, q, 16)[2] for q in range(1, 71))
V["ch-aime03"] = next(n for n in range(2, 1000) if any("251" in str(m * 10 ** (2 * n + 6) // n).zfill(2 * n + 6) for m in range(1, n) if math.gcd(m, n) == 1))

# ---- intermediate numbers quoted in the solutions
assert (pow(10, 4, 289), pow(10, 8, 289), pow(10, 16, 289)) == (174, 220, 137) and order(10, 289) == 272 and order(10, 17) == 16
assert pow(10, 35, 1999) == 410 and 390625 % 1999 == 820
assert expand(1, 297)[0][:6] == [0, 0, 3, 3, 6, 7] and expand(1, 303)[1:] == (0, 4) and expand(1, 21)[1:] == (0, 6)
assert expand(1, 28)[1:] == (2, 6) and [digit(1, 96, k) for k in range(1, 8)] == [0, 1, 0, 4, 1, 6, 6]
assert 857241 == 99 * 8659 and 5 ** 20 == 95367431640625
assert todigits(700, 2) == [1, 0, 1, 0, 1, 1, 1, 1, 0, 0] and todigits(2026, 3) == [2, 2, 1, 0, 0, 0, 1]
assert fromdigits([1, 1, 5, 5], 8) == 621 and fromdigits([6, 3, 0], 7) == 315 and 99 * 962 == 95238 == 15873 * 6
assert [10 ** i - 2 * 7 ** i for i in range(5)] == [-1, -4, 2, 314, 5198]
assert str(8 * 999999 // 13) == "615384" and 4 * 153846 == 615384 and 3 * 142857 == 428571
assert 1023 // 11 == 93 and todigits(93, 2) == [1, 0, 1, 1, 1, 0, 1] and order(2, 11) == 10
assert (pow(2, 33, 67), pow(2, 22, 67), pow(2, 6, 67)) == (66, 37, 64) and order(16, 67) == 33
assert sorted(p for p in range(3, 70, 2) if math.gcd(p, 2) == 1 and order(2, p) % 2 and any(p == r ** k for r in sp.primerange(3, 70) for k in (1, 2))) == [7, 23, 31, 47, 49]
assert Fr(32, 127) > Fr(251, 1000) and Fr(32, 127) < Fr(252, 1000)
assert sum(int(c) for k in range(100) if k != 98 for c in f"{k:02d}") == 883
S99 = sum(k * 100 ** (98 - k) for k in range(99)); assert 9801 * (S99 + 1) == 10 ** 198 - 1

# N2.10.5's first Example: 5/12 in base two by long division
r_, ds_ = 5, []
for _ in range(8): r_ *= 2; ds_.append(r_ // 12); r_ %= 12
assert ds_ == [0, 1, 1, 0, 1, 0, 1, 0]
if "--dry" in sys.argv:
    for k, v in V.items(): print(k, v)
    for k, v in LETTER.items(): print(k, v)
else: finish("number-theory-2/N2.10", V, LETTER)
