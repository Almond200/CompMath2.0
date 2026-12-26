#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.8 (Advanced Digits, Bases and Carry Problems).

Every answer is recomputed by direct search over the numbers, digit strings or bases the problem names
(reversals by string reversal, digit sums by summing digits, rotations by rotating strings), never by the
chapter's column equations, carry counts or order arguments. The theorems of the chapter are checked on
small cases. The shared end (verify/common.py) compares the chapter and the live keys; the archive Examples,
which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/n3_08.py
"""
import math, random, sys
from fractions import Fraction as F
from itertools import permutations, product
from math import comb, factorial, gcd
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def S(n, b=10):
    s = 0
    while n: s += n % b; n //= b
    return s
def rev(n): return int(str(n)[::-1])
def digits(n, b):
    out = []
    while n: out.append(n % b); n //= b
    return out[::-1] or [0]
def cnt_rev(L, T): return sum(1 for n in range(10 ** (L - 1), 10 ** L) if n + rev(n) == T)
def A(n):
    s, sg = 0, 1
    while n: s += sg * (n % 10); n //= 10; sg = -sg
    return s
def is_pal(s): return s == s[::-1]

# ---------------- theorems on small cases ----------------
random.seed(8)
for _ in range(3000):                                              # column: carries <= k - 1; carrysum parts 1, 2
    b = random.randint(2, 12); k = random.randint(2, 6)
    xs = [random.randint(0, b ** 5) for _ in range(k)]
    c, cs, j = 0, [], 0
    while j < 8:
        sig = sum(x // b ** j % b for x in xs); c = (sig + c) // b; cs.append(c); j += 1
    assert max(cs) <= k - 1
    if b == 10:
        z = sum(xs)
        assert sum(S(x) for x in xs) - S(z) == 9 * sum(cs)
        assert sum(A(x) for x in xs) - A(z) == 11 * sum((-1) ** i * cs[i] for i in range(len(cs)))
for n in range(1, 20000):                                          # carrysum part 3
    t = len(str(n)) - len(str(n).rstrip("9"))
    assert S(n + 1) == S(n) + 1 - 9 * t
for b, k in ((2, 6), (3, 4), (10, 3), (4, 4)):                     # rotate parts 1, 2, 4
    M = b ** k - 1; words = list(product(range(b), repeat=k)); prim = 0
    for w in words:
        W = sum(d * b ** (k - 1 - i) for i, d in enumerate(w))
        r1 = w[1:] + w[:1]; R1 = sum(d * b ** (k - 1 - i) for i, d in enumerate(r1))
        assert R1 == b * W - M * w[0]
        per = next(r for r in range(1, k + 1) if w[r:] + w[:r] == w)
        if 0 < W < M:
            m = M // gcd(W, M); assert per == next(r for r in range(1, k + 1) if (b ** r - 1) % m == 0)
        prim += per == k
    mu = {1: 1, 2: -1, 3: -1, 4: 0, 6: 1}
    assert prim == sum(mu[k // d] * b ** d for d in range(1, k + 1) if k % d == 0)
for n in range(1, 3000):                                           # states part 3 for 101 and 25
    s = str(n).zfill(8); blocks = [int(s[i:i + 2]) for i in range(0, 8, 2)][::-1]
    assert n % 101 == sum((-1) ** i * x for i, x in enumerate(blocks)) % 101
    assert (n % 25 == 0) == (int(s[-2:]) % 25 == 0)
for b in range(2, 40):                                             # base parts 3, 4
    for n in range(2, 60):
        term = any(b ** t % n == 0 for t in range(1, 12))
        assert term == all(b % p == 0 for p in range(2, n + 1) if n % p == 0 and all(p % q for q in range(2, p)))
    P = [3, 0, 7, 2]; val = sum(d * b ** (3 - i) for i, d in enumerate(P))
    if b > 1: assert (val - sum(P)) % (b - 1) == 0
    assert (val - (2 - 7 + 0 - 3)) % (b + 1) == 0

# ---------------- opening and section 1 ----------------
V["e-open"] = cnt_rev(4, 11110); V["c-open"] = cnt_rev(4, 11010)
V["c-carry"] = (7 * 999) // 1000
odd = [n for n in range(1000, 10000) if all(int(c) % 2 for c in str(n))]; so = set(odd)
V["e-odd"] = sum(1 for x in odd if 11110 - x in so)
cnt = 0                                                            # e-aime24: rows abc, def
for a, b, c in product(range(10), repeat=3):
    d, e, f = None, None, None
    for d_, e_, f_ in product(range(10), repeat=3):
        if 100 * a + 10 * b + c + 100 * d_ + 10 * e_ + f_ == 999 and (10 * a + d_) + (10 * b + e_) + (10 * c + f_) == 99: cnt += 1
V["e-aime24"] = cnt
ev = [n for n in range(1000, 10000) if all(int(c) % 2 == 0 for c in str(n))]; se = set(ev)
V["p-even"] = sum(1 for x in ev if 13332 - x in se)
best = 0
for a, b, c in product(range(1, 10), repeat=3):
    ns = [n for n in range(1, 12) if int(str(c) * (2 * n)) - int(str(b) * n) == int(str(a) * n) ** 2]
    if len(ns) >= 2: best = max(best, a + b + c)
V["p-amc18"] = best; LETTER["2018-amc-10a-25"] = ("D", 18)

# ---------------- section 2 ----------------
V["e-bmt21"] = sum(1 for n in range(100, 1000) if is_pal(str(n + rev(n))))
V["c-mid"] = cnt_rev(5, 99999); V["e-mid"] = cnt_rev(5, 121121)
xs = [int("".join(p)) - int("".join(p[::-1])) for p in permutations("123456789", 4)]
xs = [x for x in xs if 100 <= x <= 999]; V["p-arml10"] = max(xs) - min(xs)
V["p-rev4"] = cnt_rev(4, 9988); V["p-rev6"] = cnt_rev(6, 1222221)
V["p-duke15"] = next(n for n in range(1, 10 ** 6) if 9 * n == rev(n))

# ---------------- section 3 ----------------
V["c-alt"] = A(5097) + A(3958) - A(9055)
V["e-aime15"] = next(n for n in range(1, 10 ** 5) if S(n) == 20 and S(n + 864) == 20)
k = int("9" * 13 + "8" + "999"); assert S(k) == 152 and str(k).endswith("8999"); V["c-trail"] = S(k + 1)
# c-digit: S(n+1)-S(n) is always 1 mod 9; the other three statements fail
assert all((S(n + 1) - S(n)) % 9 == 1 for n in range(1, 10 ** 5)) and S(108) != S(99) and S(10) != S(9) + 1 and S(10) != 2 * S(5); V["c-digit"] = "B"
n, s = 1, 1
while True:                                                        # e-eleven, by direct digit sums
    s2 = S(n + 1)
    if s % 11 == 0 and s2 % 11 == 0: break
    n, s = n + 1, s2
V["e-eleven"] = n
vals = set()                                                       # p-smt19: k with S(k) = 152 ending in t nines
for t in range(0, 17):
    rest = 152 - 9 * t
    if rest < 1: continue
    if rest <= 8: head = str(rest)
    else: q, r = divmod(rest - 8, 9); head = (str(r) if r else "") + "9" * q + "8"
    kk = int(head + "9" * t); assert S(kk) == 152 and len(str(kk)) - len(str(kk).rstrip("9")) == t
    if S(kk + 1) % 5 == 0: vals.add(S(kk + 1))
V["p-smt19"] = max(vals) - min(vals)
T = {abs(S(x + 2) - S(x)) for x in range(1, 10 ** 5)}             # p-aime99
assert T == {2} | {9 * C - 2 for C in range(1, 6)}
assert all(abs(S(10 ** C + 1) - S(10 ** C - 1)) == 9 * C - 2 for C in range(1, 260))
V["p-aime99"] = len({2} | {9 * C - 2 for C in range(1, 260) if 9 * C - 2 <= 1999})
V["p-amc07"] = sum(1 for n in range(1, 2007) if n + S(n) + S(S(n)) == 2007); LETTER["2007-amc-10a-25"] = ("D", 4)
V["p-hmmt02"] = sum(1 for n in range(1, 2003) if S(n, 2) == S(n + 1, 2))

# ---------------- section 4 ----------------
def rots(w): return {w[r:] + w[:r] for r in range(len(w))}
V["e-cyclic"] = sum(1 for n in range(1, 100) if str(n * 142857) in rots("142857"))
V["c-thirteen"] = sum(1 for n in range(1, 13) if str(n * 76923).zfill(6) in rots("076923"))
V["c-period"] = next(r for r in range(1, 41) if (10 ** r - 1) % 41 == 0)
prim = sum(1 for w in range(10 ** 6) if (lambda s: (s + s).find(s, 1) == 6)(f"{w:06d}"))
assert prim % 6 == 0; V["e-primitive"] = prim // 6
V["p-front"] = next(N for N in range(1, 10 ** 7) if N % 10 == 4 and int("4" + str(N)[:-1]) == 4 * N)
w17 = str(10 ** 16 // 17).zfill(16); assert w17 == "0588235294117647"
V["p-rot17"] = sum(1 for k in range(1, 17) if str(k * int(w17)).zfill(16) in rots(w17))
V["p-necklace"] = sum(1 for w in range(2 ** 12) if (lambda s: (s + s).find(s, 1) == 12)(format(w, "012b")))

# ---------------- section 5 ----------------
V["e-pal7"] = sum(1 for a in range(1, 10) for b in range(10) for c in range(10) if int(f"{a}{b}{c}{c}{b}{a}") % 7 == 0)
V["c-pal11"] = sum(1 for n in range(1000, 10000) if is_pal(str(n)) and n % 11 == 0)
V["e-smt20"] = next(m for m in range(2020, 10 ** 8, 2020) if len(set(str(m))) == len(str(m)))
V["p-25"] = sum(1 for n in range(1000, 10000) if n % 25 == 0 and len(set(str(n))) == 4)
V["p-aime13"] = sum(1 for n in range(10000, 100000) if n % 5 == 0 and str(n)[0] == str(n)[-1] and S(n) % 5 == 0)
V["p-hmmt11"] = sum(1 for x in range(122, 1331) if x % 5 == 0 and digits(x, 11)[-1] > digits(x, 11)[0])
V["p-aime03"] = sum(1 for n in range(1000, 10000) if n // 1000 + n // 100 % 10 == n // 10 % 10 + n % 10)
V["p-bmt24"] = max(int("".join(p), 6) for p in permutations("12345") if int("".join(p), 6) % 43 == 0)

# ---------------- section 6 ----------------
V["c-121"] = next(b for b in range(3, 100) if b * b + 2 * b + 1 == 144)
v2024 = lambda b: 2 * b ** 3 + 2 * b + 4
assert all(v2024(b) % (b + 1) == 0 for b in range(5, 5000))
V["e-poly"] = sum(1 for b in range(5, 5000) if v2024(b) % (b - 1) == 0)
def f26(n):
    ds = [int(c) for c in str(n)]; b = max(ds) + 1
    return sum(d * b ** (len(ds) - 1 - i) for i, d in enumerate(ds))
V["e-aime26"] = sum(1 for n in range(1, 1000) if f26(n) == n)
def pal_b(n, b): d = digits(n, b); return d == d[::-1]
V["p-arml14"] = next(N for N in range(21, 10 ** 5) if pal_b(N, 20) and pal_b(N, 14))
V["p-aime23"] = max(n for n in range(1, 1000) if pal_b(n, 10) and pal_b(n, 8))
bs = [b for b in range(7, 200) if (b + 2) * (b + 5) * (b + 6) == 3 * b ** 3 + b * b + 4 * b + 6]
assert bs == [9]; V["p-ahsme67"] = int("".join(map(str, digits(3 * 9 + 13, 9)))); LETTER["1967-ahsme-16"] = ("B", 44)
V["p-smt13"] = sum(1 for b in range(2, 101) if any((x + F(y, b)) / F(x, y) == int((x + F(y, b)) / F(x, y))
                                                    for x in range(1, b) for y in range(1, b)))
N10 = factorial(10)
def primes_of(k): return [p for p in (2, 3, 5, 7) if k % p == 0]
tot = F(0)
for kdiv in range(2, N10 + 1):
    if N10 % kdiv: continue
    ps = primes_of(kdiv); val = F(1)
    for p in ps: val *= F(p, p - 1)
    if kdiv in (6, 60, 70):                                        # the closed form against a long partial sum
        ns = [1]
        for p in ps: ns = [x * p ** e for x in ns for e in range(60) if x * p ** e <= 10 ** 9]
        part = sum(F(1, x) for x in ns)
        assert 0 < val - part < F(1, 10 ** 5), (kdiv, float(val), float(part))
    tot += val
V["p-gim24"] = tot.numerator + tot.denominator

# ---------------- review ----------------
V["r-arml09"] = sum(1 for a in range(10) for b in range(10) if math.isqrt(abs(9 * (a - b))) ** 2 == abs(9 * (a - b)))
reach = {n - S(n) for n in range(1, 20000)}
V["r-lehigh06"] = next(k for k in range(9, 10 ** 5, 9) if k not in reach and k + 9 not in reach)
n, run = 1, 0
while True:
    run = run + 1 if S(n) % 11 else 0
    if run == 38: break
    n += 1
V["r-pumac19"] = n - 37
V["r-rev999"] = cnt_rev(6, 999999)
V["r-pal5"] = sum(1 for n in range(10000, 100000) if is_pal(str(n)) and n % 11 == 0)
V["r-six"] = next(N for N in range(1, 10 ** 7) if N % 10 == 6 and int("6" + str(N)[:-1]) == 4 * N)

# ---------------- challenge ----------------
sums = {}
for p in permutations(range(1, 10)):
    s_ = 100 * (p[0] + p[3] + p[6]) + 10 * (p[1] + p[4] + p[7]) + p[2] + p[5] + p[8]
    if s_ % 10 == 0: sums[s_] = sums.get(s_, 0) + 1
m = min(sums); V["h-aime16"] = abs(m - sums[m])
a85, b85 = int("8" * 1985), int("5" * 1985)
V["h-ahsme85"] = S(9 * a85 * b85); LETTER["1985-ahsme-29"] = ("C", 17865)
V["h-hmmt16"] = next(n for n in range(3, 60)
                     if (int("".join(str(2 ** (10 * i)) for i in range(1, n + 1))) - 2 ** (10 * n)) % 2 ** 170 == 0)
Nf = sum((-1) ** (j + 1) * factorial(16 * j) for j in range(1, 126))
assert Nf > 0
fs, i = [], 1
while Nf:
    fs.append(Nf % (i + 1)); Nf //= i + 1; i += 1                  # f_i = digit of i! (mixed radix)
V["h-aime00"] = sum((-1) ** j * f for j, f in enumerate(fs))
def s_b(m_, b): return S(m_, b)
for _ in range(300):                                               # the identity behind h-hmmt23, on random n
    nn = random.randint(1, 10 ** 12)
    X = sum(s_b(nn // 23 ** i, 20) for i in range(1, 12)); Y = sum(s_b(nn // 20 ** j, 23) for j in range(1, 12))
    assert s_b(nn, 20) - s_b(nn, 23) == 22 * X - 19 * Y
V["h-hmmt23"] = 22 * 103 - 19 * 115

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-aime24", "2024-aime-ii-3"), ("e-bmt21", "2021-bmt-discrete-math-5"), ("e-aime15", "2015-aime-i-8"),
                  ("e-smt20", "2020-smt-discrete-4"), ("e-aime26", "2026-aime-ii-4")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert got == str(V[iid]).replace(" ", ""), (iid, LIVE[slug], V[iid])
assert (V["e-open"], V["e-odd"], V["e-mid"], V["e-eleven"], V["e-cyclic"], V["e-primitive"], V["e-pal7"], V["e-poly"]) == \
       (81, 625, 64, 2899999, 6, 166485, 140, 2)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    t = [int("".join(d[6:])) for d in permutations("123456789") if int("".join(d[:3])) + int("".join(d[3:6])) == int("".join(d[6:]))]
    assert all(sum(map(int, str(x))) == 18 for x in t); return max(t)
V["p-own-nine"] = _add()

finish("number-theory-3/N3.8", V, LETTER)
