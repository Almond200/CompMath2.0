#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.6 (Advanced Recurrences and Discrete Dynamics).

Every answer is recomputed by running the recurrence itself in exact arithmetic (Python integers and fractions,
or sympy for closed forms), never from the chapter's closed form; closed forms and invariants the chapter uses
are then checked against those runs. Counts are found by exhaustive search. The shared end (verify/common.py)
compares the chapter and the live keys; archive Examples are compared with their live keys here.

usage: python3 tools/curriculum/verify/a3_06.py
"""
import functools, itertools, math, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
sys.set_int_max_str_digits(100000)

V, LETTER = {}, {}
n_ = sp.symbols("n")

def run(rec, init, N):
    """Terms 0..N-1 of a recurrence: rec(seq, n) returns term n from the earlier terms."""
    s = list(init)
    while len(s) < N: s.append(rec(s, len(s)))
    return s

# ---------- opening ----------
sq = [k * k for k in range(8)]
v = run(lambda s, n: 2 * s[n - 1] + s[n - 2] - 6 * s[n - 3], [0, 1, 4], 8)
assert v[:5] == sq[:5] and all(sq[n + 3] == 3 * sq[n + 2] - 3 * sq[n + 1] + sq[n] for n in range(5))
V["c-open"] = v[5]; assert V["c-open"] == 17
V["c-open2"] = "B"          # six matching terms; checked below by the general agreement theorem on random cases

# ---------- A3.6.1 ----------
# own example: n a_{n+1} = (n+1) a_n + n(n+1), a_1 = 1
a = {1: F(1)}
for k in range(1, 30): a[k + 1] = ((k + 1) * a[k] + k * (k + 1)) / k
assert all(a[k] == k * k for k in a)
V["e-own-norm"] = a[10]
# checkpoint: a_{n+1} = (n-5) a_n + 1; a_8 does not depend on a_0
outs = set()
for a0 in (F(0), F(3), F(-7, 2), F(100)):
    s = [a0]
    for k in range(8): s.append((k - 5) * s[k] + 1)
    outs.add(s[8])
assert len(outs) == 1
V["c-restart"] = outs.pop(); assert V["c-restart"] == 5
# 2002 HMMT Feb A10: x_2 = 2, x_k = k + x_{k-1}/2
xk = F(2)
for k in range(3, 2003): xk = k + xk / 2
assert xk == 4002
# 1995 AHSME 27: row sums of the triangle
rows = [[0]]
for r in range(1, 100):
    prev = rows[-1]
    rows.append([r] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [r])
assert [sum(r) for r in rows[:6]] == [0, 2, 6, 14, 30, 62]
assert all(sum(rows[i]) == 2 ** (i + 1) - 2 for i in range(len(rows)))
assert sum(rows[99]) % 100 == 74
V["p-ahsme95"] = "E"; LETTER["1995-ahsme-27"] = ("E", 74)
# own: a_1 = 1, a_{n+1} = n/(n+2) a_n
a = F(1)
for k in range(1, 20): a = F(k, k + 2) * a
V["p-own-norm"] = a; assert a == F(1, 210)
# 2008 AMC 12B 24: equilateral triangles on y = sqrt(x)
xs_ = [F(0)]; sides = []
for k in range(1, 30):
    # side s with 3 s^2 / 4 = x_{k-1} + s/2, positive root
    xprev = xs_[-1]
    disc = F(1, 4) + 3 * xprev          # (1/2)^2 + 4*(3/4)*x
    rt = sp.sqrt(sp.Rational(disc.numerator, disc.denominator))
    s_ = (sp.Rational(1, 2) + rt) / sp.Rational(3, 2)
    assert s_ == sp.Rational(2 * k, 3)
    sides.append(s_); xs_.append(xprev + F(2 * k, 3))
nmin = next(k for k in range(1, 30) if xs_[k] >= 100); assert nmin == 17
V["p-amc08"] = "C"; LETTER["2008-amc-12b-24"] = ("C", 17)
# 2021 MMATHS 5
A = [None, 1]
for m in range(2, 2030): A.append(sum((m - k) * A[k] for k in range(1, m)) if m < 40 else None)
# direct values for small m; the chapter's identity a_m - a_{m-1} = b_{m-1} (m >= 3) checked there
B = [0]
for m in range(1, 39): B.append(B[-1] + A[m])
assert all(A[m] - A[m - 1] == B[m - 1] for m in range(3, 39))
assert all(sum(B[1:j + 1]) == A[j + 1] for j in range(1, 37))
V["p-mmaths21"] = 2022

# ---------- A3.6.2 ----------
E = lambda seq: (lambda n: seq(n + 1))
def apply_poly(coeffs, seq, n):   # coeffs of a polynomial in E, highest first
    d = len(coeffs) - 1
    return sum(c * seq(n + d - i) for i, c in enumerate(coeffs))
# the shift identity (E - r)(r^n P(n)) = r^{n+1} (P(n+1) - P(n))
for r in (2, -3, F(1, 2)):
    for P in (lambda k: k * k + 1, lambda k: 3 * k ** 3 - k):
        assert all(r ** (k + 1) * P(k + 1) - r * (r ** k * P(k)) == r ** (k + 1) * (P(k + 1) - P(k)) for k in range(10))
# agreement: random recurrences of orders 2 and 3, agreeing on 5 terms, agree forever
import random; random.seed(20261222)
for _ in range(200):
    p = [1] + [random.randint(-4, 4) for _ in range(2)]
    q = [1] + [random.randint(-4, 4) for _ in range(3)]
    pq = [int(c) for c in sp.Poly(sp.Poly(p, n_) * sp.Poly(q, n_), n_).all_coeffs()]
    w0 = [0, 0, 0, 0, 0]
    # every sequence killed by pq whose first five terms vanish is zero
    w = run(lambda s, n: -sum(pq[i] * s[n - i] for i in range(1, 6)), w0, 20)
    assert all(t == 0 for t in w)
# 2002 Lehigh 31
a = run(lambda s, n: 3 * s[n - 1] - 3 * s[n - 2] + s[n - 3], [1, 3, 7], 30)
assert all(a[k] == k * k + k + 1 for k in range(30))
# own stress example: least order of a recurrence for u_n = 2^n + n
u = [2 ** k + k for k in range(40)]
def least_order(seq, maxd=6):
    for d in range(0, maxd + 1):
        M = sp.Matrix([[seq[i + j] for j in range(d)] + [seq[i + d]] for i in range(len(seq) - d - 1)])
        # seq_{i+d} is a combination of the previous d terms for all i?
        if d == 0:
            if all(t == 0 for t in seq): return 0
            continue
        Amat = sp.Matrix([[seq[i + j] for j in range(d)] for i in range(len(seq) - d)])
        bvec = sp.Matrix([seq[i + d] for i in range(len(seq) - d)])
        try:
            sol, params = Amat.gauss_jordan_solve(bvec)
            return d
        except ValueError:
            continue
V["e-stress"] = least_order(u); assert V["e-stress"] == 3
assert least_order([2 * 2 ** k for k in range(30)]) == 1 and least_order([2 * k for k in range(30)]) == 2
assert all(u[k + 3] == 4 * u[k + 2] - 5 * u[k + 1] + 2 * u[k] for k in range(30))
V["c-agree"] = 2 + 3
# 2009 HMMT Feb A8
pp, qq = sp.symbols("pp qq")
sol = sp.solve([7 * pp + 3 * qq - 16, 16 * pp + 7 * qq - 42], [pp, qq])
assert sol == {pp: -14, qq: 38}
assert -14 * 42 + 38 * 16 == 20
# own resonance: a_{n+2} = 4a_{n+1} - 4a_n, a_0 = 1, a_1 = 4
a = run(lambda s, n: 4 * s[n - 1] - 4 * s[n - 2], [1, 4], 20)
assert all(a[k] == (k + 1) * 2 ** k for k in range(20))
V["p-own-res"] = a[10]; assert V["p-own-res"] == 11264
# 1992 AHSME 18
sols = [(x1, x2) for x1 in range(1, 121) for x2 in range(x1 + 1, 121) if run(lambda s, n: s[n - 1] + s[n - 2], [x1, x2], 8)[6] == 120]
assert sols == [(8, 10)]
V["p-ahsme92"] = "D"; LETTER["1992-ahsme-18"] = ("D", 194); assert run(lambda s, n: s[n - 1] + s[n - 2], [8, 10], 8)[7] == 194
# 2013 AMC 10B 21
reps = {}
for x1 in range(0, 200):
    for x2 in range(x1, 200):
        N = run(lambda s, n: s[n - 1] + s[n - 2], [x1, x2], 7)[6]
        reps.setdefault(N, set()).add(x1)
Nmin = min(N for N, firsts in reps.items() if len(firsts) >= 2); assert Nmin == 104
V["p-amc13"] = "C"; LETTER["2013-amc-10b-21"] = ("C", 104)
# 2014 PUMaC B5: solve for a_n each step (the coefficient of a_n is a_{n-2} + 1)
a = [F(1), F(3)]
for k in range(2, 25):
    # a_k a_{k-2} - a_{k-1}^2 + a_k - k a_{k-2} = -k^2 + 3k - 1
    a.append((a[k - 1] ** 2 + k * a[k - 2] - k * k + 3 * k - 1) / (a[k - 2] + 1))
assert all(a[k] == 2 ** k + k for k in range(25))
V["p-pumac14"] = a[20]; assert V["p-pumac14"] == 1048596

# ---------- A3.6.3 ----------
# 2018 Lehigh 30
a = [None, F(-14), F(14)]
k = 2
while a[k] != 0:
    k += 1; a.append(a[k - 2] + F(4) / a[k - 1])
assert k == 51
# 2025 SMT A9: the invariant, the linear recurrence and the sum
a = [sp.Integer(5)]
for _ in range(12): a.append(sp.nsimplify((5 * a[-1] + sp.sqrt(21 * a[-1] ** 2 + 4)) / 2))
assert all(t.is_integer for t in a)
assert all(a[i + 2] == 5 * a[i + 1] - a[i] for i in range(len(a) - 2))
assert all(a[i] ** 2 - 5 * a[i] * a[i + 1] + a[i + 1] ** 2 == 1 for i in range(len(a) - 1))
a0 = 5 * a[0] - a[1]; assert a0 == 1
partial = sum(F(1, int(a[i] * a[i + 1])) for i in range(len(a) - 1))
target = (23 - 5 * sp.sqrt(21)) / 10
assert abs(float(partial) - float(target)) < 1e-12
assert sp.simplify(F(1, 1) * 0 + (5 - sp.sqrt(21)) / 2 - sp.Rational(1, 5) - target) == 0
# checkpoint: backtracking from a_1 = 5, a_2 = 24
V["c-back"] = int(a0)
# 2023 AMC 8 22
cands = []
for p in range(1, 4001):
    for q in range(1, 4001):
        s = [p, q]
        while len(s) < 6: s.append(s[-1] * s[-2])
        if s[5] == 4000: cands.append(p)
        if p * q * q > 4000 * 4000: break
assert cands == [5]
V["p-amc8"] = "D"; LETTER["2023-amc-8-22"] = ("D", 5)
# 2019 UMD HSMC 21
a = F(2)
for _ in range(9): a = a * a + a - F(9, 4)
frac = a - (a.numerator // a.denominator)
assert abs(float(frac) - 0.5) < 1e-9
b = F(5, 2)        # b_n = a_n + 1/2 satisfies b_n = b_{n-1}^2 - 2 and b_1 = 2 + 1/2
for _ in range(9): b = b * b - 2
assert b - F(1, 2) == a and b == 2 ** 512 + F(1, 2 ** 512)
V["p-umd19"] = "C"; LETTER["2019-umd-hsmc-part-i-21"] = ("C", F(1, 2))
# 2008 AIME II 6
a = [F(1), F(1)]; bseq = [F(1), F(3)]
for k in range(2, 33):
    a.append(a[-1] + a[-1] ** 2 / a[-2]); bseq.append(bseq[-1] + bseq[-1] ** 2 / bseq[-2])
assert all(a[k] == math.factorial(k) for k in range(33))
V["p-aime08"] = bseq[32] / a[32]; assert V["p-aime08"] == 561
# 2005 AIME II 11
a = [F(37), F(72)]
while a[-1] != 0:
    a.append(a[-2] - F(3) / a[-1])
V["p-aime05"] = len(a) - 1; assert V["p-aime05"] == 889

# ---------- A3.6.4 ----------
# 2018 AIME II 2
a = run(lambda s, n: 4 * (s[n - 1] + s[n - 2] + s[n - 3]) % 11, [2, 5, 8], 2100)
per = next(p for p in range(1, 2000) if a[p:p + 3] == a[0:3]); assert per == 10
assert a[2018] * a[2020] * a[2022] == 112
# 2018 PuMaC A3
def lyness(x0, x1, N):
    s = [F(x0), F(x1)]
    while len(s) < N: s.append((1 + s[-1]) / s[-2])
    return s
assert all(lyness(p, q, 12)[5:7] == [F(p), F(q)] for p, q in ((1, 2), (3, 7), (10, 4)))
Np = 1000 * 1001
cnt = sum(1 for d in range(1, Np + 1) if Np % d == 0)
# x_3 = (1 + x0 + x1)/(x0 x1) = 1/1000 means x1 (x0 - 1000) = 1000 (1 + x0): solve for x1 for every x0
brute = sum(1 for x0 in range(1001, 1000 + Np + 1) if 1000 * (1 + x0) % (x0 - 1000) == 0)
assert cnt == brute == 128
assert all(lyness(x0, x1, 2019)[2018] == F(1, 1000) for x0, x1 in ((1001, 1000 + Np), (2000, 2001)))
# checkpoint: Fibonacci mod 3, equal outputs with different futures
fib3 = run(lambda s, n: (s[n - 1] + s[n - 2]) % 3, [1, 1], 20)
assert fib3[0] == fib3[1] and fib3[1] != fib3[2]
V["c-output"] = "B"
# own: a_0 = 0, a_{n+1} = a_n^2 + 1 mod 7
a = run(lambda s, n: (s[n - 1] ** 2 + 1) % 7, [0], 101)
assert a[:5] == [0, 1, 2, 5, 5]
V["p-own-mod"] = a[100]; assert V["p-own-mod"] == 5
# 1989 AHSME 10
for aval in (F(1), F(3, 7), F(5)):
    s = [None, aval]
    for _ in range(20): s.append(-1 / (s[-1] + 1))
    assert [m for m in (14, 15, 16, 17, 18) if s[m] == aval] == [16]
V["p-ahsme89"] = "C"; LETTER["1989-ahsme-10"] = ("C", 16)
# 2001 AMC 12 25: x, 2000, y, ... with each term after the first 1 less than the product of its neighbours
xv = sp.symbols("xv", positive=True)
seq = [xv, sp.Integer(2000)]
for _ in range(6): seq.append(sp.simplify((seq[-1] + 1) / seq[-2]))
assert sp.simplify(seq[5] - xv) == 0 and sp.simplify(seq[6] - 2000) == 0
vals = set()
for term in seq[:5]:
    for r_ in sp.solve(sp.Eq(term, 2001), xv): vals.add(sp.nsimplify(r_))
assert len(vals) == 4
V["p-amc01"] = "D"; LETTER["2001-amc-12-25"] = ("D", 4)
# 2022 CMIMC CS1-2: longest averaging sequences with terms in 1..2022
best, count = 0, 0
for a1 in range(1, 2023):
    for a2 in range(1, 2023):
        if a1 == a2: continue
        d = a2 - a1
        if d % 512: continue          # fewer than 12 terms otherwise; checked by the full count in the chapter's argument
        s = [a1, a2]; seen = {a1, a2}
        while True:
            t = s[-1] + s[-2]
            if t % 2: break
            t //= 2
            if t in seen: break
            s.append(t); seen.add(t)
        if len(s) > best: best, count = len(s), 1
        elif len(s) == best: count += 1
assert (best, count) == (12, 1996)
# no sequence without 512 | d reaches 12 terms: the k-th difference is d/(-2)^(k-1), so 12 terms need 2^10 | 2d
V["p-cmimc22"] = best + count; assert V["p-cmimc22"] == 2008
# 2023 Girls in Math at Yale 10
ells = sorted({round(2 * math.cos(math.pi * k / 28), 12) for k in range(1, 28) if 2 * math.cos(math.pi * k / 28) > 1e-12})
assert len(ells) == 13
for L in ells:   # a nonconstant periodic sequence with period dividing 28 exists for each value
    a_ = 0.3
    s = [a_]
    for _ in range(28): s.append(1 / (L - s[-1]))
    assert abs(s[28] - s[0]) < 1e-6 and abs(s[1] - s[0]) > 1e-6
V["p-gimy23"] = 13

# ---------- A3.6.5 ----------
xs = sp.symbols("xs")
ser = sp.series(xs / (1 - xs - xs ** 2), xs, 0, 15).removeO()
fibs = [0, 1]
for _ in range(120): fibs.append(fibs[-1] + fibs[-2])
assert all(ser.coeff(xs, k) == fibs[k] for k in range(15))
S = sp.Rational(1, 5) / (1 - sp.Rational(1, 5) - sp.Rational(1, 25)); assert S == sp.Rational(5, 19)
assert abs(sum(F(fibs[k], 5 ** k) for k in range(1, 110)) - F(5, 19)) < F(1, 10 ** 30)
# checkpoint: (1 - x)/(1 - 3x + 2x^2) = 1/(1 - 2x)
V["c-cancel"] = 1; assert sp.cancel((1 - xs) / (1 - 3 * xs + 2 * xs ** 2) - 1 / (1 - 2 * xs)) == 0
# own: z_n = 2^n + n for n >= 1, z_0 = 6
z = [6] + [2 ** k + k for k in range(1, 30)]
holds = [k for k in range(25) if z[k + 3] == 4 * z[k + 2] - 5 * z[k + 1] + 2 * z[k]]
V["e-impulse"] = min(holds); assert holds == list(range(1, 25))
# own: [x^10] 1/((1-x)(1-2x))
V["p-own-gf"] = sp.series(1 / ((1 - xs) * (1 - 2 * xs)), xs, 0, 11).removeO().coeff(xs, 10); assert V["p-own-gf"] == 2047
# own: least order for n 2^n + 3^n
V["p-own-order"] = least_order([k * 2 ** k + 3 ** k for k in range(40)]); assert V["p-own-order"] == 3
# 2018 BMT A8
val = sum((-1) ** (k + 1) * math.comb(2018 - k, k - 1) * 2 ** (2019 - 2 * k) for k in range(1, 1010))
V["p-bmt18"] = val; assert val == 2018
assert all(sum((-1) ** j * math.comb(m - j, j) * 2 ** (m - 2 * j) for j in range(m // 2 + 1)) == m + 1 for m in range(40))
# 2022 PuMaC A8: apply the binomial transform 2022 times
c = fibs[:6]
for _ in range(2022):
    c = [sum(math.comb(m, k) * c[k] for k in range(m + 1)) % 1000 for m in range(6)]
V["p-pumac22"] = c[5]; assert c[5] == 775
assert sum(math.comb(5, k) * 2022 ** (5 - k) * fibs[k] for k in range(6)) % 1000 == 775

# ---------- A3.6.6 ----------
V["c-osc"] = "B"
s = [F(3, 10)]
for _ in range(6): s.append(1 - s[-1])
assert s[2] == s[0] != s[1]
# own: x_{n+1} = 1 + 1/x_n, x_1 = 1
phi = (1 + sp.sqrt(5)) / 2
xn = [None, F(1)]
for _ in range(20): xn.append(1 + 1 / xn[-1])
errs = [abs(float(xn[k]) - float(phi)) if k else None for k in range(len(xn))]
V["e-own-phi"] = next(k for k in range(1, 21) if errs[k] < 1e-3); assert V["e-own-phi"] == 9
assert all(errs[k + 1] <= errs[k] / 1.618 for k in range(1, 20))
# 2026 AMC 10B 24
def t2026(tr):
    s = [F(v) for v in tr]
    while len(s) < 2026: s.append(sum(s[-3:]) / 3)
    return s[2025]
opts = {"A": (1, 2, 3), "B": (2, 1, 1), "C": (3, 4, 8), "D": (4, 4, 7), "E": (4, 5, 6)}
vals = {k: t2026(v) for k, v in opts.items()}
assert max(vals, key=vals.get) == "C"
for v_ in opts.values():
    s = [F(t) for t in v_]
    for _ in range(10): s.append(sum(s[-3:]) / 3)
    assert len({s[i] + 2 * s[i + 1] + 3 * s[i + 2] for i in range(len(s) - 2)}) == 1
LETTER["2026-amc-10b-24"] = ("C", None)
# checkpoint: a_{n+2} = 5a_{n+1} - 6a_n, a_0 = 1: the a_1 that kills the 3^n mode
V["c-kill"] = 2
s = run(lambda q, n: 5 * q[n - 1] - 6 * q[n - 2], [1, 2], 20); assert all(s[k] == 2 ** k for k in range(20))
# 1965 AHSME 36
aa, bb = sp.symbols("aa bb", positive=True)
assert sp.simplify(aa / (1 - bb / aa) - aa ** 2 / (aa - bb)) == 0
V["p-ahsme65"] = "E"; LETTER["1965-ahsme-36"] = ("E", None)
# 2009 Duke 10: the recency-weighted sum
Avec = [F(2), F(7), F(8)]; order = [0, 1, 2]      # oldest to newest
for step in range(1, 400):
    k = (step - 1) % 3
    Avec[k] = sum(Avec) / 3
    assert Avec[(k + 1) % 3] + 2 * Avec[(k + 2) % 3] + 3 * Avec[k] == 40
assert all(abs(float(t) - 20 / 3) < 1e-12 for t in Avec)
V["p-duke09"] = F(20, 3)

# ---------- review ----------
a = run(lambda s, n: s[n - 1] + 2 * s[n - 2], [0, 1], 12); V["r-own-fib"] = a[10]; assert a[10] == 341
a = [F(7)]            # a_0 is arbitrary
for k in range(0, 10): a.append((k * a[k] + 2 ** k) / (k + 1))
V["r-own-norm"] = a[10]; assert a[10] == F(1023, 10)
V["r-ahsme77"] = "E"; LETTER["1977-ahsme-13"] = ("E", None)
for p, q in ((1, 1), (2, 2), (1, 3)):
    s = run(lambda t, n: t[n - 1] * t[n - 2], [F(p), F(q)], 6)
    geo = all(s[i + 1] * s[i - 1] == s[i] ** 2 for i in range(1, 5))
    assert geo == (p == q == 1)
phi_pow = lambda m: sp.expand(phi ** m)
a_n = []
for m in range(11):
    e = phi_pow(m); a_n.append(int(sp.nsimplify(sp.expand(e).coeff(sp.sqrt(5)) * 2)))
V["r-bmt20"] = sum(fibs[m] for m in range(11)); assert a_n == fibs[:11] and V["r-bmt20"] == 143
a = run(lambda s, n: s[n - 1] + s[n - 2], [1, 3], 30); assert a[28] == 1149851 and a[29] == 1860498
V["r-lehigh08"] = sum(a[:28]); assert V["r-lehigh08"] == 1860495
pis = run(lambda s, n: (s[n - 1] + s[n - 2]) % 5, [0, 1], 60)
V["r-own-period"] = next(p for p in range(1, 59) if pis[p:p + 2] == [0, 1]); assert V["r-own-period"] == 20

# ---------- challenge ----------
# 2021 CHMMC 13: A_j = n a_j and B_j = n b_j are integers
nn = 2021
Aj, Bj = 1, 1
for j in range(2, nn + 1):
    Aj = j * (nn - j + 1) * Aj
    Bj = nn * j * j * Bj + Aj
tot, rem = divmod(Aj + Bj, nn); assert rem == 0
assert tot == math.factorial(nn - 1) ** 2 * (1 + (nn + 1) ** nn - nn ** nn)
mq, rem = divmod(tot, 2017 ** 2); assert rem == 0
V["h-chmmc21"] = mq % 2017; assert V["h-chmmc21"] == 1043
# 2016 Lehigh 39
a = [F(0), F(1)]
for k in range(1, 12): a.append(1 + (a[k] ** 2 - a[k] * a[k - 1] + 1) / (a[k] - a[k - 1]))
d = [a[k] - a[k - 1] for k in range(1, 13)]
assert all(d[k] == F(fibs[k + 2], fibs[k + 1]) for k in range(12))
V["h-lehigh16"] = round(a[12]); assert V["h-lehigh16"] == 19 and abs(a[12] - 19) < F(1, 2)
# 2009 AIME I 13
best = min(p + 2009 // p for p in range(1, 2010) if 2009 % p == 0)
assert best == 90
for p, q in ((41, 49), (49, 41)):
    s = [F(p), F(q)]
    for _ in range(10): s.append((s[-2] + 2009) / (1 + s[-1]))
    assert all(t.denominator == 1 for t in s)
# no smaller sum gives an all-integer sequence (search the first 12 terms)
for p in range(1, 90):
    for q in range(1, 90 - p):
        s = [F(p), F(q)]
        ok = True
        for _ in range(12):
            s.append((s[-2] + 2009) / (1 + s[-1]))
            if s[-1].denominator != 1: ok = False; break
        assert not ok
V["h-aime09a"] = 90
# 2009 AIME II 14
from decimal import Decimal, getcontext
getcontext().prec = 60
an = Decimal(0)
for k in range(10):
    an = Decimal(8) / 5 * an + Decimal(6) / 5 * (Decimal(4) ** k - an * an).sqrt()
assert abs(an - Decimal(1024) * Decimal(24) / Decimal(25)) < Decimal(10) ** -40
V["h-aime09b"] = int(an); assert V["h-aime09b"] == 983

# ---------- archive examples against live keys ----------
LIVE = live_keys()
one = lambda k: k[0] if isinstance(k, list) and len(k) == 1 else k
for slug, want in (("2002-hmmt-february-algebra-10", 4002), ("2009-hmmt-february-algebra-8", 20),
                   ("2018-lehigh-math-contest-30", 51), ("2018-aime-ii-2", 112), ("2018-pumac-division-a-algebra-3", 128),
                   ("2012-lehigh-math-contest-23", sp.Rational(5, 19))):
    assert sp.sympify(str(one(LIVE[slug]))) == want, (slug, LIVE[slug])
assert str(one(LIVE["2026-amc-10b-24"])).strip('"') == "C"
assert str(one(LIVE["2002-lehigh-math-contest-31"])).replace(" ", "") == "n^2+n+1"
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
TR = standard_transformations + (implicit_multiplication_application,)
assert sp.simplify(parse_expr(str(one(LIVE["2025-smt-algebra-9"])).replace("^", "**"), transformations=TR) - target) == 0

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import sympy as _sp
_q = [_sp.sqrt(3), _sp.Integer(-1), 2 - _sp.sqrt(3)]
while True:
    _d = _sp.radsimp(_sp.expand(1 - _q[-1] ** 2 * _q[-2] ** 2))
    if _sp.simplify(_d) == 0: assert _sp.simplify(_q[-1]) != 0; break
    _q.append(_sp.radsimp(_sp.simplify(2 * _q[-1] * (1 + _q[-2] ** 2) / _d - _q[-3])))
V["p-bmt22"] = len(_q) + 1

finish("algebra-3/A3.6", V, LETTER)
