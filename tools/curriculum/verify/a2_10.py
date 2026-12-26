#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.10 (Recursive Sequences).

Every answer is recomputed by running the recurrence itself (exact fractions or integers, high-precision
decimals for limits), never from the closed form the chapter derives; closed forms and fixed points are
then checked against those runs. Counting models (the Tower of Hanoi, passing a ball, the recursive
Fibonacci calls) are checked by exhaustive search or by simulation. The Examples, which have no answer
box, are checked against the stored live keys here. The shared end (verify/common.py) compares the
chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_10.py
"""
import functools, itertools, math, sys
from collections import deque
from decimal import Decimal as D, getcontext
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

getcontext().prec = 120
V, LETTER, KEYS = {}, {}, live_keys()
n_ = sp.symbols("n", integer=True)
R = sp.Rational
def it(f, x0, steps):
    xs = [x0]
    for _ in range(steps): xs.append(f(xs[-1]))
    return xs
def live(slug):
    k = KEYS[slug]; return k[0] if isinstance(k, list) and len(k) == 1 else k
def near(x, v, tol=D(10) ** -60): return abs(D(x) - D(str(sp.N(v, 110)))) < tol

# ---- opening and A2.10.1 ----
a = it(lambda t: 2 * t + 1, 1, 9); V["open-double"] = a[9]; assert all(a[k] == 2 ** (k + 1) - 1 for k in range(10))
a = [None, 1]
for k in range(1, 5): a.append(a[-1] + 3 ** k)
V["c-diff"] = a[5]; assert a[5] == 121 == (3 ** 5 - 1) // 2
a = {1: 5}
for k in range(1, 1000): a[k + 1] = a[k] + 4 * k - 1
assert a[1000] == 1997006 == int(live("2016-lehigh-math-contest-15"))
assert all(a[k] == 2 * k * k - 3 * k + 6 for k in range(1, 50))
a = [Fr(1)]
for _ in range(9): a.append(1 + 1 / a[-1])
F = [0, 1]
for _ in range(40): F.append(F[-1] + F[-2])
assert all(a[k] == Fr(F[k + 2], F[k + 1]) for k in range(10))
assert math.prod(a[1:10]) == 89 == int(live("2020-girls-in-math-at-yale-individual-6"))
a = Fr(1)
for k in range(1, 15): a = a - Fr(2, k + 2) + Fr(4, k + 1) - Fr(2, k)
V["p-chmmc15"] = sp.Rational(a.numerator, a.denominator); assert a == Fr(1, 120)
a = [0, 1]
for k in range(99): a.append(2 * a[-1] - a[-2] + 1)
V["p-umd26"] = a[100]; LETTER["2026-umd-hsmc-part-i-21"] = ("D", 5050)

# ---- A2.10.2 ----
c = sp.symbols("c"); V["c-fixed"] = sp.solve(sp.Eq(c, 3 * c - 4), c)[0]
x = 827391
for _ in range(12): x = (x - 1) / 2
assert x == 201 and live("2011-umd-hsmc-part-i-17") == "C"
best = None
for a0 in range(5, 5000):
    s = [Fr(a0)]
    for _ in range(10): s.append(s[-1] / 2 + 2)
    if all(t.denominator == 1 and t > 0 for t in s) and all(s[i] > s[i + 1] for i in range(10)): best = a0; break
assert best == 1028 and sum(map(int, str(best))) == 11 and live("2026-amc-10a-18") == "D"
k_ = sp.symbols("k", integer=True, nonnegative=True); y = sp.Function("y")
sol = sp.rsolve(y(k_ + 1) - 7 * y(k_) - 4, y(k_), {y(0): 1})
s = [1]
for _ in range(30): s.append(7 * s[-1] + 4)
assert all(sol.subs(k_, i) == s[i] for i in range(31))
V["p-lehigh26"] = sp.limit(sol / 7 ** k_, k_, sp.oo); assert V["p-lehigh26"] == R(5, 3)
def lasts(xv, days=300):
    t = Fr(10)
    for _ in range(days):
        if t < xv: return False
        t = Fr(11, 10) * (t - xv)
    return True
assert lasts(Fr(10, 11)) and not lasts(Fr(10, 11) + Fr(1, 10 ** 6))
V["p-smt13"] = R(10, 11)
pos, turns, tgt = Fr(0), [], 2
for _ in range(80):
    pos = pos + Fr(3, 4) * (tgt - pos); turns.append(pos); tgt = 2 - tgt
assert abs(turns[-1] - turns[-2]) - Fr(6, 5) < Fr(1, 10 ** 30) and abs(turns[-1] - turns[-2]) - Fr(6, 5) > -Fr(1, 10 ** 30)
V["p-amc19"] = R(6, 5); LETTER["2019-amc-10b-18"] = ("C", R(6, 5))

# ---- A2.10.3 ----
a = [0]
for k in range(5): a.append(2 * a[-1] + 2 ** (k + 1))
V["c-normal"] = a[5]; assert all(a[k] == k * 2 ** k for k in range(6))
# 2017 PUMaC A4: the least a_1 keeping a_n = 11 a_{n-1} - n positive for 60 terms (bisection on exact fractions)
def stays(a1, N=60):
    t = a1
    for m in range(2, N):
        t = 11 * t - m
        if t <= 0: return False
    return True
assert stays(Fr(21, 100)) and not stays(Fr(21, 100) - Fr(1, 10 ** 40))
assert all(Fr(m, 10) + Fr(11, 100) == 11 * (Fr(m - 1, 10) + Fr(11, 100)) - m for m in range(2, 40))
assert 21 + 100 == int(live("2017-pumac-division-a-algebra-4"))
S, a = 1, {1: 1}
for m in range(2, 60): a[m] = m * S; S += a[m]
assert all(a[m] == m * math.factorial(m) // 2 for m in range(2, 60))
assert sp.sympify(live("2026-hmmt-november-theme-4")) == 1013 * sp.factorial(2026)
f = 2010
for t in range(2010): f = 2 ** t - f
V["p-pumac10"] = f % 100; assert f == (2 ** 2010 - 1) // 3 + 2010
a = {1: Fr(1), 2: Fr(2015)}
for m in range(3, 20): a[m] = m * a[m - 1] ** 2 / (a[m - 1] + m * a[m - 2])
V["p-pumac15"] = min(k for k in range(2, 20) if a[k] < a[k - 1])
a = {1: Fr(2)}
for m in range(2, 101): a[m] = (m - 1) * (a[m - 1] + 1) / m + 1
assert all(a[m] == m + Fr(1, m) for m in a)
V["p-amc24"] = math.floor(sum(t * t for t in a.values())); LETTER["2024-amc-12a-21"] = ("B", 338551)

# ---- A2.10.4 ----
a = [2, 5]
for _ in range(3): a.append(5 * a[-1] - 6 * a[-2])
V["c-char"] = a[4]; assert all(a[k] == 2 ** k + 3 ** k for k in range(5))
a = [1, 4]
for _ in range(4): a.append(4 * a[-1] - 4 * a[-2])
V["c-repeat"] = a[5]; assert all(a[k] == (k + 1) * 2 ** k for k in range(6))
phi, psi = (1 + sp.sqrt(5)) / 2, (1 - sp.sqrt(5)) / 2
assert all(sp.simplify((phi ** k - psi ** k) / sp.sqrt(5) - F[k]) == 0 for k in range(15))
assert all(round(float(phi ** k / sp.sqrt(5))) == F[k] for k in range(40))
a = {1: Fr(0), 2: Fr(1)}
for m in range(3, 2012): a[m] = (11 * a[m - 1] - 5 * a[m - 2] + 20) / 6
assert round(a[2011]) == 40086 == int(live("2011-pumac-division-a-algebra-6")) and a[2011] - 40086 == 114 * Fr(5, 6) ** 2010
# 2007 HMMT A7: a_n = A 2^n + B (-3)^n; positivity for 60 terms forces a_1 = 2
for a1 in (Fr(2) - Fr(1, 10 ** 20), Fr(2) + Fr(1, 10 ** 20)):
    s = [Fr(1), a1]
    for _ in range(200): s.append(6 * s[-2] - s[-1])
    assert min(s) < 0
s = [1, 2]
for _ in range(60): s.append(6 * s[-2] - s[-1])
assert all(s[k] == 2 ** k for k in range(60)) and live("2007-hmmt-february-algebra-7") == "2^2007"
x = [1, 0]
for _ in range(4): x.append(-6 * x[-1] - 9 * x[-2])
V["p-utah12"] = x[5]; LETTER["2012-utah-state-math-contest-senior-29"] = ("A", 972)
kk, P = sp.symbols("kk P", positive=True)
s97 = sp.solve([P - 39 - 60 * kk, 123 - 60 - kk * P], [kk, P], dict=True)
assert len(s97) == 1 and s97[0][kk] == R(3, 4)
V["p-ahsme97"] = s97[0][P]; LETTER["1997-ahsme-14"] = ("B", 84)
ra, rb = 3 + 2 * sp.sqrt(2), 3 - 2 * sp.sqrt(2)
Rn = [1, 3]
for _ in range(12345): Rn.append(6 * Rn[-1] - Rn[-2])
assert all(sp.expand((ra ** k + rb ** k) / 2) == Rn[k] for k in range(12))
V["p-ahsme90"] = Rn[12345] % 10; LETTER["1990-ahsme-30"] = ("E", 9)
# 1990 AIME 15: realise a, b, x, y and compute a x^5 + b y^5 directly
t = sp.symbols("t"); xr, yr = sp.solve(t ** 2 + 14 * t - 38, t)
A_, B_ = sp.symbols("A_ B_"); ab = sp.solve([A_ * xr + B_ * yr - 3, A_ * xr ** 2 + B_ * yr ** 2 - 7], [A_, B_])
pw = lambda m: sp.simplify(ab[A_] * xr ** m + ab[B_] * yr ** m)
assert [pw(3), pw(4)] == [16, 42]
V["p-aime90"] = pw(5)

# ---- A2.10.5 ----
x = it(lambda t: t / (1 + t), Fr(1), 9); V["c-recip"] = sp.Rational(1, x[9].denominator); assert x[9] == Fr(1, 10)
a = {1: Fr(1), 2: Fr(3, 7)}
for m in range(3, 2020): a[m] = a[m - 2] * a[m - 1] / (2 * a[m - 2] - a[m - 1])
assert a[2019].numerator + a[2019].denominator == 8078 and live("2019-amc-10a-15") == "E"
a = it(lambda t: (4 * t - 2) / (t + 1), Fr(3), 20)
for m in range(1, 21):
    tn = 2 * Fr(3, 2) ** (m - 1); assert a[m - 1] == (2 * tn - 1) / (tn - 1) and a[m - 1] > 2
for a_ in range(1, 20):
    x = it(lambda t: t / (1 + a_ * t), Fr(1), 673)
    if x[673] == Fr(1, 2020): V["p-col19"] = a_
LETTER["2019-columbus-state-tournament-27"] = ("B", 3)
x = D(4)
for _ in range(100): x = x + 2 * (x - 1).sqrt() + 1
V["p-mbmt22"] = 10004 + 200 * sp.sqrt(3); assert near(x, V["p-mbmt22"], D(10) ** -90)
a = it(lambda t: t * t - 2, Fr(5, 2), 6)
assert all(a[m - 1] == 2 ** (2 ** (m - 1)) + Fr(1, 2 ** (2 ** (m - 1))) for m in range(1, 7))
E2022 = 2 ** 2022
V["p-umd23"] = pow(2, E2022, 10); LETTER["2023-umd-hsmc-part-i-22"] = ("D", 6)

# ---- A2.10.6 ----
def hanoi(nd):   # breadth-first search over the 3^n states (peg of each disc, smallest first)
    start, goal = (0,) * nd, (2,) * nd
    dist, q = {start: 0}, deque([start])
    while q:
        st = q.popleft()
        for i in range(nd):
            if any(st[j] == st[i] for j in range(i)): continue    # a smaller disc sits on top of disc i
            for p in range(3):
                if p == st[i] or any(st[j] == p for j in range(i)): continue
                nx = st[:i] + (p,) + st[i + 1:]
                if nx not in dist: dist[nx] = dist[st] + 1; q.append(nx)
    return dist[goal]
assert [hanoi(k) for k in range(1, 7)] == [2 ** k - 1 for k in range(1, 7)]
cnt = lambda nn: sum(1 for seq in itertools.product(range(3), repeat=nn) if functools.reduce(lambda p, ch: [q for q in range(4) if q != p][ch], seq, 0) == 0)
assert [cnt(k) for k in range(9)] == [(3 ** k + 3 * (-1) ** k) // 4 for k in range(9)] and cnt(6) == 183
a = it(lambda t: 3 * t - 2, 3, 4); V["c-model"] = a[4]; assert all(a[k] == 2 * 3 ** k + 1 for k in range(5))
calls = [0]
def fib(m):
    calls[0] += 1
    return 1 if m < 2 else fib(m - 1) + fib(m - 2)
fib(10); V["p-cmimc18"] = calls[0] - 1
row, rows = [1], [[1]]
for _ in range(29): row = [1] + [row[i] + row[i + 1] + 1 for i in range(len(row) - 1)] + [1]; rows.append(row)
assert all(sum(rows[k - 1]) == 2 ** k - k for k in range(1, 31))
row = [1]
for _ in range(2022): row = [1] + [(row[i] + row[i + 1] + 1) % 10 for i in range(len(row) - 1)] + [1]
assert len(row) == 2023
V["p-amc23"] = sum(row) % 10; LETTER["2023-amc-12a-20"] = ("C", 5)

# ---- A2.10.7 ----
x = it(lambda t: t / 2 + 3, D(0), 400); V["c-conv"] = 6; assert near(x[-1], 6)
x = it(lambda t: 1 / t, Fr(2), 10); assert x[::2] == [Fr(2)] * 6 and x[1::2] == [Fr(1, 2)] * 5; V["c-osc"] = "C"
assert it(lambda t: t * t, Fr(1, 2), 6)[-1] == Fr(1, 2 ** 64) and it(lambda t: t * t, Fr(-1), 3)[-1] == 1
s = [Fr(1), Fr(9)]
for _ in range(400): s.append((s[-1] + s[-2]) / 2)
assert all(s[k + 1] + s[k] / 2 == Fr(19, 2) for k in range(400)) and abs(s[-1] - Fr(19, 3)) < Fr(1, 10 ** 100)
assert all((s[k] > Fr(19, 3)) == (k % 2 == 1) for k in range(400)) and live("2016-utah-state-math-contest-senior-40") == "B"
x = it(lambda t: 2 * t * (1 - t), D(1) / 2019, 400)
assert all(x[i] < x[i + 1] < D(1) / 2 for i in range(12)) and near(x[-1], R(1, 2), D(10) ** -50)   # exact in 120 digits after ~20 steps
V["p-col12"] = 2; LETTER["2019-columbus-state-tournament-12"] = ("C", 2)
x = [D(1), D(2)]
for _ in range(400): x.append((3 * x[-1] - x[-2]) / 2)
V["p-utah33"] = 3; assert near(x[-1], 3); LETTER["2017-utah-state-math-contest-senior-33"] = ("D", 3)
x = it(lambda t: 1 / (1 - 3 * t / 16), Fr(0), 60)
assert all(x[i] < x[i + 1] < Fr(4, 3) for i in range(60)) and Fr(4, 3) - x[-1] < Fr(1, 10 ** 20)
V["p-chmmc16"] = R(4, 3)

# ---- A2.10.8 ----
x = it(lambda t: 1 + 1 / t, Fr(1), 4); V["c-trunc"] = sp.Rational(8, 5); assert x[4] == Fr(8, 5)
x = it(lambda t: (2 + t).sqrt(), D(2).sqrt(), 300); assert all(x[i] < x[i + 1] < 2 for i in range(100)) and near(x[-1], 2, D(10) ** -50)
def cf(terms, tail):   # value of terms[0] + 1/(terms[1] + 1/(... + 1/tail))
    v = D(tail)
    for t in reversed(terms): v = t + 1 / v
    return v
assert near(cf([6, 3] * 60, 6), 3 + sp.sqrt(11)) and near(cf([6, 3] * 60, 3), 3 + sp.sqrt(11))
assert sp.sympify(live("2021-lehigh-math-contest-3")) == 3 + sp.sqrt(11)
x = it(lambda t: (1 + t).sqrt(), D(1), 300); assert 1 < x[-1] < 2 and near(x[-1], (1 + sp.sqrt(5)) / 2, D(10) ** -50)
V["p-ahsme51"] = "C"; LETTER["1951-ahsme-42"] = ("C", None)
V["p-duke18"] = sp.sqrt(3) - 1; assert near(1 / cf([1, 2] * 80, 1), V["p-duke18"])
def nest(a_, N=400):
    r = D(a_).sqrt()
    for _ in range(N): r = (a_ + r).sqrt()
    return r - (cf([a_] * N, a_) - a_)   # radical minus the fraction 1/(a + 1/(a + ...))
V["p-pumac12"] = next(a_ for a_ in range(1, 100) if nest(a_) > 7)
assert all(nest(a_) <= 7 for a_ in range(1, V["p-pumac12"]))

# ---- Review ----
x = {1: Fr(97)}
for m in range(2, 9): x[m] = m / x[m - 1]
V["r-aime85"] = math.prod(x.values())
t = sp.symbols("t"); u4 = sp.solve(sp.Eq(2 * (2 * t + 9) + t, 128), t)[0]
V["r-amc08"] = 2 * u4 + 9; LETTER["2008-amc-10b-11"] = ("B", 53)
fv = sp.symbols("fv"); assert sp.solve(sp.Eq(3 * (1 - fv), 1), fv) == [R(2, 3)]
V["r-umd99"] = "E"
a = {1: 2, 2: 3}
for m in range(3, 101): a[m] = a[m - 1] + 2 * a[m - 2]
V["r-smt11"] = sp.Integer(a[100] + a[99]); assert a[100] + a[99] == 5 * 2 ** 98
a = [1]
for m in range(10): a.append(2 * a[-1] + m)
V["r-poly"] = a[10]; assert all(a[k] == 2 ** (k + 1) - k - 1 for k in range(11))
x = it(lambda t: (t + 1).sqrt(), D(63), 400); assert all(x[i] > x[i + 1] for i in range(100))
V["r-utah26"] = (1 + sp.sqrt(5)) / 2; assert near(x[-1], V["r-utah26"], D(10) ** -50)
LETTER["2016-utah-state-math-contest-senior-26"] = ("B", (1 + sp.sqrt(5)) / 2)
V["r-lehigh00"] = (3 + 2 * sp.sqrt(3)) / 2; assert near(cf([3, 4] * 60, 3), V["r-lehigh00"])
P_ = [Fr(1)]
for _ in range(10): P_.append((1 - P_[-1]) / 2)
assert P_[10] == Fr(171, 512); V["r-aime03"] = P_[10].numerator + P_[10].denominator
# cross-check P_10 by counting walks on the triangle
assert sum(1 for w in itertools.product((1, 2), repeat=10) if sum(w) % 3 == 0) == 171 * 2
Pk = [None, 9999, 9998]
while Pk[-1] > 0: Pk.append(2 * Pk[-1] - Pk[-2] - 2)
V["r-umd21"] = sum(1 for v in Pk[1:] if v > 0); LETTER["2021-umd-hsmc-part-i-19"] = ("E", 100)
def broke(d):
    for _ in range(10): d = 2 * d - 1024
    return d
V["r-hmmt99"] = next(d for d in range(0, 5000) if broke(d) == 0)
aa, bb = -1, 2; bs = {1: 2}
for m in range(2, 2018): aa, bb = -bb, 2 * aa - 3 * bb; bs[m] = bb
V["r-utah17"] = sp.Integer(bs[2017] + bs[2016]); LETTER["2017-utah-state-math-contest-senior-23"] = ("D", 3 * sp.Integer(2) ** 2016)
xv = 2 + D(5).sqrt()
A1 = it(lambda r: (xv + r).sqrt(), xv.sqrt(), 400)[-1]; B1 = it(lambda r: (xv - r).sqrt(), xv.sqrt(), 400)[-1]
assert abs(A1 - (xv - B1)) < D(10) ** -80
X = sp.symbols("X", real=True); cand = sp.solve(sp.Eq(sp.sqrt(1 + 4 * X), X), X); assert cand == [2 + sp.sqrt(5)]
V["r-pumac25"] = sum(cand)

# ---- Challenge ----
t = sp.symbols("t"); A = {1: sp.Integer(1), 2: t, 3: sp.Integer(1)}
for m in range(1, 98): A[m + 3] = sp.expand(A[m + 2] - 2 * A[m + 1] + A[m])
tv = sp.solve(sp.Eq(A[98], A[99]), t); assert len(tv) == 1
V["ch-hmmt16"] = sp.simplify(sum(A[i] for i in range(1, 101)).subs(t, tv[0]))
def increasing(a0, N=80):
    s = [a0]
    for m in range(N): s.append(-3 * s[-1] + Fr(2) ** m)
    return all(s[i] < s[i + 1] for i in range(N))
assert increasing(Fr(1, 5)) and not increasing(Fr(1, 5) + Fr(1, 10 ** 12)) and not increasing(Fr(1, 5) - Fr(1, 10 ** 12))
V["ch-duke22"] = R(1, 5)
av = sp.symbols("av", positive=True); s = {20: av}
for k in range(21, 24): s[k] = sp.simplify(k * s[k - 1] / (s[k - 1] - (k - 1)))
a20 = [v for v in sp.solve(sp.Eq(s[23], av), av) if v > 0]; assert a20 == [43]
s = {20: Fr(43)}
for k in range(21, 101): s[k] = k * s[k - 1] / (s[k - 1] - (k - 1))
for k in range(20, 1, -1): s[k - 1] = (k - 1) * s[k] / (s[k] - k)   # backward: a_{k-1} = (k-1) a_k / (a_k - k)
assert all(v > 0 for v in s.values()) and all(s[k] == k * s[k - 1] / (s[k - 1] - (k - 1)) for k in range(2, 101))
V["ch-hmmt23"] = s[100]
u = Fr(1, 4); k = 0
while abs(u - Fr(1, 2)) > Fr(1, 2 ** 1000): u = 2 * u - 2 * u * u; k += 1
V["ch-fall21"] = k; LETTER["2021-fall-amc-12b-18"] = ("A", 10)
xx, m = D(5), 0
while xx > 4 + D(1) / D(2) ** 20: xx = (xx * xx + 5 * xx + 4) / (xx + 6); m += 1
assert m == 133 and 81 <= m <= 242; V["ch-amc19b"] = "C"; LETTER["2019-amc-10b-24"] = ("C", None)
# 2017 PUMaC A8: blocks of k maps T(x) = 2 - 1/x then one S(x) = 3 - 2/x, k = 1, 2, ...; truncations ending at 2 or 3
def trunc(K, last):
    ops = []
    for k in range(1, K + 1): ops += ["T"] * k + ["S"]
    v = Fr(last)
    for op in reversed(ops): v = 2 - 1 / v if op == "T" else 3 - 2 / v
    return v
for K in (25, 40):
    for last in (2, 3): assert abs(trunc(K, last) - Fr(6, 5)) < Fr(1, 10 ** 6)
pq = Fr(2017) / Fr(6, 5); V["ch-pumac17"] = pq.numerator + pq.denominator

# ---- Teaching read, 2026-12-12 ----
# A2.10.2 Checkpoint c-twostep: double, subtract 3, alternately from 5; even terms satisfy a_{2k} - 3 = 2^(k+1)
_a = [5]
for _m in range(20): _a.append(2 * _a[-1] if _m % 2 == 0 else _a[-1] - 3)
assert _a[:5] == [5, 10, 7, 14, 11] and all(_a[2 * k] - 3 == 2 ** (k + 1) for k in range(11))
assert sp.solve(sp.Eq(c, 2 * c - 3), c) == [3]
V["c-twostep"] = _a[20]; assert _a[20] == 2051
# A2.10.3 Checkpoint c-partic: a_{n+1} = 3 a_n + 2^n, a_0 = 1; closed form 2*3^n - 2^n; and C n 2^n for c-normal
_a = [1]
for _m in range(10): _a.append(3 * _a[-1] + 2 ** _m)
assert _a[1:3] == [4, 14] and all(_a[k] == 2 * 3 ** k - 2 ** k for k in range(11))
V["c-partic"] = _a[10]; assert _a[10] == 117074
_C = sp.symbols("C")
assert sp.solve(sp.Eq(_C * (n_ + 1) * 2 ** (n_ + 1), 2 * _C * n_ * 2 ** n_ + 2 ** (n_ + 1)), _C) == [1]
# A2.10.7 Example ex-tworoots: a_{n+1} = (a_n^2 + 6)/5; fixed points 2, 3; f(x) - x = (x-2)(x-3)/5
_xx = sp.symbols("xx")
assert sp.factor((_xx ** 2 + 6) / 5 - _xx) == (_xx - 2) * (_xx - 3) / 5
_f = lambda t: (t * t + 6) / 5
assert it(_f, Fr(1), 2)[1:] == [Fr(7, 5), Fr(199, 125)] and it(_f, Fr(14, 5), 1)[1] == Fr(346, 125) and it(_f, Fr(4), 1)[1] == Fr(22, 5)
_s = it(_f, D(1), 400); assert all(_s[i] < _s[i + 1] < 2 for i in range(400)) and 2 - _s[400] < D(10) ** -30
_s = it(_f, D(14) / 5, 400); assert all(2 < _s[i + 1] < _s[i] for i in range(400)) and _s[400] - 2 < D(10) ** -30
_s = it(_f, D(4), 10); assert all(_s[i] < _s[i + 1] for i in range(10)) and _s[10] > 10 ** 6

# A2.10.4 Checkpoint c-double: which sequence satisfies a_{n+2} = 4a_{n+1} - 4a_n
_ok = lambda f: all(f(k + 2) == 4 * f(k + 1) - 4 * f(k) for k in range(20))
_cands = {"A": lambda k: 2 ** k + (-2) ** k, "B": lambda k: (1 + k) * 2 ** k, "C": lambda k: k * k * 2 ** k, "D": lambda k: 3 * 2 ** k + 4 ** k}
assert [L for L in "ABCD" if _ok(_cands[L])] == ["B"]
assert [_cands["B"](k) for k in range(4)] == [1, 4, 12, 32] and 4 * 12 - 4 * 4 == 32
assert [_cands["A"](k) for k in range(4)] == [2, 0, 8, 0] and 4 * 8 - 4 * 0 == 32
V["c-double"] = "B"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    from fractions import Fraction as Q
    v = Q(1)
    for k in range(2, 7): v *= Q(k**3 - 1, k**3 + 1)
    return v
V["p-hmmt07"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_s = 0; _n = 1
while _s < 100000:
    _n += 1; _m = 2 ** (_n - 1) - 1; _s = 3 * _s + _m * (_m + 1) // 2; assert _s == 2 ** (_n - 1) * (2 ** _n + 1) - 3 ** _n
assert (_n, _s) == (9, 111645); V["p-fermat21"] = "B"; LETTER["2021-fermat-contest-23"] = ("B", 9)

finish("algebra-2/A2.10", V, LETTER)
