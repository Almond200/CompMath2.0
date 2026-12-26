#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.7 (Special Functions).

Every answer is recomputed without the written solution's route where one exists: solution counts by
solving each piece exactly and keeping the roots inside it, floor equations by trying every integer
part over a generous range, extreme values by exact evaluation on fine rational grids, and counts of
represented integers by direct enumeration. The Examples are checked by assertions here (including
their live keys); the shared end (verify/common.py) compares the chapter's answers with these values
and with the live keys.

usage: python3 tools/curriculum/verify/a2_07.py
"""
import math, sys
from fractions import Fraction as Fr
from math import floor, ceil, isqrt, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

V, LETTER = {}, {}
KEYS = live_keys()
X = sp.Symbol("X", real=True)
def key(slug, want):
    k = KEYS.get(slug); k = k[0] if isinstance(k, list) and len(k) == 1 else k
    assert k == want, (slug, k, want)
def qgrid(a, b, n): return [Fr(a) + (Fr(b) - Fr(a)) * i / n for i in range(n + 1)]
def fl(q): return math.floor(q)
def frac(q): return q - fl(q)
def roots_in(expr, lo=None, hi=None, lo_open=False, hi_open=False):
    """Real roots of a polynomial expression in X inside the given part of the line (exact)."""
    out = set()
    for r in sp.Poly(sp.expand(expr), X).real_roots() if sp.expand(expr).has(X) else ([] if expr != 0 else None):
        if lo is not None and (r < lo or (lo_open and r == lo)): continue
        if hi is not None and (r > hi or (hi_open and r == hi)): continue
        out.add(sp.nsimplify(r))
    return out

# ---- Opening ----
assert all(abs(x - 1) + abs(x - 3) == 2 for x in qgrid(1, 3, 50)) and abs(Fr(1, 2) - 1) + abs(Fr(1, 2) - 3) != 2
V["open-flat"] = "D"

# ---- A2.7.1 ----
sols = roots_in(X**2 - 1 - 3, hi=2, hi_open=True) | roots_in(5 - X - 3, lo=2)
V["c-piece"] = len(sols); assert sols == {-2, 2}
def count_two(k):
    return len(roots_in(-X**2 - 4 * X - k, hi=0, hi_open=True) | roots_in(X**2 - 4 * X - k, lo=0))
cnt = {k: count_two(k) for k in [Fr(j, 4) for j in range(-40, 41)]}
assert [k for k, c in cnt.items() if c == 2] == [-4, 4]
assert all(c == 3 for k, c in cnt.items() if -4 < k < 4) and all(c == 1 for k, c in cnt.items() if abs(k) > 4)
def incr(a):  # f(x) = x + a (x < 1), x^2 (x >= 1): check u < v => f(u) < f(v) on a grid
    f = lambda x: x + a if x < 1 else x * x
    pts = qgrid(-3, 3, 600)
    return all(f(pts[i]) < f(pts[i + 1]) for i in range(len(pts) - 1))
assert incr(0) and incr(Fr(-1, 2)) and not incr(Fr(1, 100)) and not incr(1)
V["c-incr"] = "A"
f96 = lambda n: n + 3 if n % 2 else n // 2
ks = [k for k in range(1, 200001, 2) if f96(f96(f96(k))) == 27]
assert ks == [105]; key("1996-ahsme-12", "B")
def C97(n): return 12 * n if n <= 24 else (11 * n if n <= 48 else 10 * n)
V["p-ahsme97"] = "D"; LETTER["1997-ahsme-8"] = ("D", sum(1 for n in range(1, 400) if any(C97(m) < C97(n) for m in range(n + 1, 500))))
assert LETTER["1997-ahsme-8"][1] == 6
def count_three(k):
    return len(roots_in(2 * X + 6 - k, hi=-1, hi_open=True) | roots_in(X**2 - k, lo=-1, hi=2, hi_open=True) | roots_in(6 - X - k, lo=2))
c3 = {k: count_three(k) for k in [Fr(j, 8) for j in range(-40, 50)]}
three = sorted(k for k, c in c3.items() if c == 3)
assert three == [0] + [k for k in c3 if 1 < k < 4] and c3[1] == 4 and c3[4] == 1
V["p-own-three"] = 1 + 4 + 0

# ---- A2.7.2 ----
s = roots_in(X**2 - 4 * X - 3) | roots_in(X**2 - 4 * X + 3)
V["c-absgraph"] = len(s); assert len(s) == 4
def nested_count(y):
    s = set()
    for t in (4 + y, 4 - y):
        if t >= 0: s |= {1 + t, 1 - t}
    return len(s)
assert [y for y in [Fr(j, 4) for j in range(0, 40)] if nested_count(y) == 3] == [4]
key("2017-bmt-analysis-5", "4")
sol = [(a, b, c, d) for a in range(-10, 20) for b in range(-10, 20) if -abs(2 - a) + b == 5 and -abs(8 - a) + b == 3
       for c in range(-10, 20) for d in range(-10, 20) if abs(2 - c) + d == 5 and abs(8 - c) + d == 3]
assert sol == [(4, 7, 6, 1)]; key("1999-ahsme-22", "C")
S4 = lambda x: abs(x - 1) + abs(x - 4) + abs(x - 6) + abs(x - 10)
V["c-median"] = min(S4(x) for x in qgrid(-5, 15, 2000)); assert V["c-median"] == 11
f10 = lambda x: sum(abs(k * x - 1) for k in range(1, 120))
cands = [Fr(1, m) for m in range(1, 120)]
assert min(f10(x) for x in cands) == 49 and f10(Fr(1, 84)) == f10(Fr(1, 85)) == 49
key("2010-amc-12a-22", "A")
hit = []
for c in range(-100, 101):
    s = roots_in(-2 * X + 2 - X - c, hi=-18) | roots_in(38 - X - c, lo=-18, hi=20) | roots_in(2 * X - 2 - X - c, lo=20)
    if len(s) == 1: hit.append(c)
V["p-hmmt18"] = hit[0]; assert hit == [18]
vals = [min(abs(x - p) + abs(x - 15) + abs(x - p - 15) for x in qgrid(p, 15, 300)) for p in (Fr(1, 2), 3, 7, Fr(29, 2))]
V["p-aime83"] = vals[0]; assert set(vals) == {15}
pairs = set()
for y in qgrid(-10, 10, 4000):
    x = 3 - 3 * y
    if abs(abs(x) - abs(y)) == 1: pairs.add((x, y))
assert pairs == {(Fr(3, 2), Fr(1, 2)), (0, 1), (-3, 2)}
V["p-amc18"] = "C"; LETTER["2018-amc-10a-12"] = ("C", len(pairs))
# area: the first-quadrant piece |x-1| + |y-1| <= 1 by exact counting of a fine lattice (Pick-free check)
N = 400; inside = sum(1 for i in range(2 * N) for j in range(2 * N) if abs(Fr(2 * i + 1, 2 * N) - 1) + abs(Fr(2 * j + 1, 2 * N) - 1) <= 1)
assert abs(Fr(inside, N * N) - 2) < Fr(1, 50)
V["p-amc23"] = "B"; LETTER["2023-amc-10b-13"] = ("B", 8)

# ---- A2.7.3 ----
q = Fr(-7, 3)
V["c-evalfl"] = fl(q) + ceil(q) + 3 * frac(q); assert V["c-evalfl"] == -3
V["c-sandwich"] = isqrt(100**2 + 300); assert V["c-sandwich"] == 101
hs = sum(Fr(1, k) for k in range(2022, 2065))
assert fl(1 / hs) == 47; key("2022-smt-algebra-3", "47")
V["p-hmmt07"] = fl(Fr(factorial(2007) + factorial(2004), factorial(2006) + factorial(2005))); assert V["p-hmmt07"] == 2006
best = None
for n in range(0, 6):
    lo = max(sp.Integer(n), sp.sqrt(n + 2)); hi = min(sp.Integer(n + 1), sp.sqrt(n + 3))
    if lo < hi and lo != n: best = lo; break
V["p-mmaths14"] = best; assert best == sp.sqrt(3)
a = sp.sqrt(3); assert (sp.floor(a), sp.ceiling(a), sp.floor(a**2)) == (1, 2, 3)
assert all(6 * ceil(w) == -6 * fl(-w) for w in qgrid(0, 5, 97)[1:]) and 6 * (fl(Fr(2)) + 1) != 6 * ceil(Fr(2))
V["p-ahsme70"] = "E"

# ---- A2.7.4 ----
for x in qgrid(-4, 4, 160):
    assert ceil(x + 3) == ceil(x) + 3
assert fl(2 * Fr(1, 2)) != 2 * fl(Fr(1, 2)) and fl(-Fr(1, 2)) != -fl(Fr(1, 2)) and fl(Fr(9, 4)) != fl(Fr(3, 2)) ** 2
V["c-props"] = "B"
sols = [Fr(n + 3, 2) for n in range(-50, 50) if fl(Fr(n + 3, 2)) == n]
V["c-eq"] = sum(sols); assert sols == [Fr(5, 2), 3]
sols = [Fr(n * n + 2, 3) for n in range(-60, 60) if fl(Fr(n * n + 2, 3)) == n]
assert sols == [Fr(2, 3), 1, 2, Fr(11, 3)]; key("2023-amc-10b-22", "B")
good = [x for x in qgrid(-12, 12, 24000) if fl(x * fl(x + 2) + 2) == 10]
assert min(good) == -4 and max(good) < Fr(9, 4) and Fr(9, 4) - max(good) <= Fr(1, 1000) and fl(Fr(9, 4) * fl(Fr(9, 4) + 2) + 2) != 10
assert [x for x in good if x < 0] == [-4]
key("2021-bmt-algebra-3", "9/4")
hits = [m for m in range(0, 2000) if sum(fl(Fr(m, 100) + Fr(1, 1000) + Fr(k, 100)) for k in range(19, 92)) == 546]
assert hits == [743]; key("1991-aime-6", "743")
sols = set()
for n in range(-30, 30):
    for fv in sp.solve(sp.Eq(n**2, (n + X) * X + X**2), X):
        if 0 <= fv < 1: sols.add(n + fv)
V["p-lehigh24"] = "0, 3/2"; assert sols == {0, sp.Rational(3, 2)}
V["p-bmt24"] = max(x for x in range(-20000, 20000) if fl(Fr(x, 20) + 20) == ceil(Fr(x, 24) + 24)); assert V["p-bmt24"] == 699
sols = []
for n in range(-20, 40):
    if 40 * n - 51 < 0: continue
    for x in (sp.sqrt(sp.Rational(40 * n - 51, 4)), -sp.sqrt(sp.Rational(40 * n - 51, 4))):
        if sp.floor(x) == n: sols.append(x)
V["p-ahsme85"] = "E"; LETTER["1985-ahsme-30"] = ("E", len(sols)); assert len(sols) == 4
sols = [n + Fr(2020 * n, n - 2020) for n in range(-5000, 5000) if n != 2020 and 0 <= Fr(2020 * n, n - 2020) < 1]
V["p-bmt21"] = sum(sols); assert sorted(sols) == [Fr(-1, 2021), 0]
rng = {fl(abs(x)) - abs(fl(x)) for x in qgrid(-30, 30, 7200)}
V["p-amc19"] = "A"; assert rng == {-1, 0}

# ---- A2.7.5 ----
sols = [n + Fr(n, 3) for n in range(-20, 20) if 0 <= Fr(n, 3) < 1]
V["c-stair"] = len(sols); assert sols == [0, Fr(4, 3), Fr(8, 3)]
cnt = 0
for n in range(-300, 300):
    for fv in sp.solve(sp.Eq((n + X)**2, 10000 * X), X):
        if 0 <= fv < 1: cnt += 1
assert cnt == 199; key("2018-amc-10b-25", "C")
tot = sum(isqrt(k) for k in range(1, 2026)); assert tot == 59775 and tot % 10 == 5; key("2025-amc-10b-18", "D")
rep = set()
for m in range(1, 40):
    for x in qgrid(m, m + 1, 4 * m * (m + 1))[:-1]:  # x*m hits every integer m^2..m^2+m-1 at x = k/m
        if (x * m).denominator == 1: rep.add(int(x * m))
assert len([n for n in rep if n < 1000]) == 496; key("2012-aime-ii-10", "496")
ns = [n for n in range(1, 300000) if (n + 1000) % 70 == 0 and (n + 1000) // 70 == isqrt(n)]
V["p-amc20"] = "C"; LETTER["2020-amc-10b-24"] = ("C", len(ns)); assert ns == [400, 470, 2290, 2360, 2430, 2500]
xx, yy = sp.symbols("xx yy")
g = (2 * yy + 1) * xx - yy**2 - yy
fpl = lambda x: fl(x)**2 + (x - fl(x)) * ((fl(x) + 1)**2 - fl(x)**2)
assert all(g.subs({xx: x, yy: fl(x)}) == fpl(x) for x in qgrid(-5, 5, 77))
V["p-bmt23"] = g.subs({xx: 20, yy: 23}); assert V["p-bmt23"] == 388
seq = []; k = 1
while len(seq) < 3000: seq += [k] * k; k += 2
bcd = [(b, c, d) for b in range(-6, 7) for c in range(-6, 7) for d in range(-6, 7)
       if all(n + c >= 0 and b * isqrt(n + c) + d == seq[n - 1] for n in range(1, 2500))]
V["p-ahsme80"] = "C"; LETTER["1980-ahsme-25"] = ("C", sum(bcd[0])); assert bcd == [(2, -1, 1)]
fs = lambda x: abs(fl(x)) - abs(fl(1 - x))
assert all(fs(1 - x) == -fs(x) for x in qgrid(-6, 6, 288))
assert fs(1) != fs(-1) and fs(0) != 0 and fs(0) != fs(2) and fs(1) != 0
V["p-fall21sym"] = "D"

# ---- A2.7.6 ----
for (p, q_) in [(1, -1), (-1, 1), (3, 3), (Fr(1, 2), -5)]:
    assert max(p, q_) - min(p, q_) == abs(p - q_)
assert (1 - (-1)) != abs(1) - abs(-1) and (-1 - 1) != abs(-1 - 1)
V["c-maxform"] = "B"
up = lambda x: max(3 * x - 2, 6 - x, x / 2 + 1); lo = lambda x: min(3 * x - 2, 6 - x, x / 2 + 1)
G = qgrid(-10, 10, 6000)
assert min(up(x) for x in G) == 4 == up(Fr(2)) and max(lo(x) for x in G) == Fr(8, 3) == lo(Fr(10, 3))
c = sum(1 for x in range(-50, 51) for y in range(-50, 51) if x * x + y * y < 2019 and x * x + min(x, y) == y * y + max(x, y))
assert c == 127; key("2019-hmmt-november-general-8", "127")
sums = sorted({a + b + c_ + d for a in range(-15, 20) for b in range(-15, 20) for c_ in range(-15, 20) for d in range(-15, 20)
               if len({a, b, c_, d}) == 4 and min(a, b) == 3 and min(b, c_) == 0 and max(a, c_) == 3 and max(c_, d) == 6})
V["p-lehigh25"] = sums[3]; assert sums[:4] == [13, 14, 16, 17]
mm = lambda x: max(abs(x + 3), abs(x - 7), 3 * abs(x - 4))
V["p-own-minmax"] = min(mm(x) for x in qgrid(-10, 10, 8000)); assert V["p-own-minmax"] == Fr(21, 4) == mm(Fr(9, 4))

# ---- Review ----
hits = [(x, 2 * fl(x) + 3) for x in qgrid(-10, 10, 2000) if x.denominator != 1 and 2 * fl(x) + 3 == 3 * fl(x - 2) + 5]
assert hits and all(15 < x + y < 16 for x, y in hits)
V["r-ahsme82"] = "D"
a_, b_, c_, d_, e_ = 1, Fr(5, 2), 4, 7, Fr(23, 2)
f5 = lambda x: abs(x - a_) + abs(x - b_) + abs(x - c_) + abs(x - d_) + abs(x - e_)
assert min(f5(x) for x in qgrid(-5, 15, 4000)) == e_ + d_ - b_ - a_ == f5(c_)
V["r-umd23"] = "E"
def g_abs(x): return abs(x * x - 6 * abs(x) + 5)
def cnt_abs(k):
    s = set()
    for sgn in (1, -1):
        for t in (k, -k):
            for r in roots_in(X**2 - 6 * X + 5 - t, lo=0): s.add(sgn * r)
    return len(s)
odd = [k for k in [Fr(j, 4) for j in range(0, 40)] if cnt_abs(k) == 3]
V["r-own-abs"] = odd[0]; assert odd == [5]
pts = set()
for k in (3, 5):
    for sx in (1, -1):
        for sy in (1, -1):
            for sol in sp.solve([X**2 + 3 * sp.Symbol("Y") - 9, sx * X + sy * sp.Symbol("Y") - k], [X, sp.Symbol("Y")], dict=True):
                x, y = sol[X], sol[sp.Symbol("Y")]
                if x.is_real and y.is_real and sx * x >= 0 and sy * y >= 0: pts.add((sp.nsimplify(x), sp.nsimplify(y)))
V["r-fall21"] = "D"; LETTER["2021-fall-amc-10a-14"] = ("D", len(pts)); assert len(pts) == 5
def unique(a, b, c, T):
    h = lambda x: abs(x - a) + abs(x - b) + abs(x - c) + 2 * x - T
    s = set()
    for lo_, hi_, sl in ((None, a, -1), (a, b, 1), (b, c, 3), (c, None, 5)):
        ref = a if lo_ is None else lo_
        x0 = ref - Fr(h(ref), sl)
        if (lo_ is None or x0 >= lo_) and (hi_ is None or x0 <= hi_): s.add(x0)
    return len(s) == 1
# every c below the answer fails for every b < c (a = 1 and a = b - 1 tested), and c = 1002 works
best = next(c for c in range(3, 1100) if any(unique(a, b, c, 2003) for b in range(2, c) for a in sorted({1, b - 1})))
V["r-amc03"] = "C"; LETTER["2003-amc-12b-24"] = ("C", best); assert best == 1002
xs = [sp.log(t) / sp.log(m) for m in range(2, 40) for t in (3, 16) if m - 1 <= sp.log(t) / sp.log(m) < m]
V["r-arml18"] = sp.nsimplify(sp.simplify(sp.Mul(*xs))); assert len(xs) == 2 and V["r-arml18"] == 4
sols = set()
for Nn in range(-10, 100):
    for r in sp.solve(sp.Eq(X**2 + X, Nn), X):
        if abs(float(r)) <= 8 and not r.is_integer and abs(float(r - sp.floor(r) + r**2 - sp.floor(r**2)) - 1) < 1e-12: sols.add(r)
V["r-smt18"] = len(sols); assert len(sols) == 113
# on [n, n+1) the condition n(2014^f - 1) <= 1 holds for f up to t_n: find t_n by bisection, then add the lengths
tot = 0.0
for n in range(1, 2014):
    lo_, hi_ = 0.0, 1.0
    assert n * (2014 ** hi_ - 1) > 1
    for _ in range(60):
        mid = (lo_ + hi_) / 2
        if n * (2014 ** mid - 1) <= 1: lo_ = mid
        else: hi_ = mid
    tot += lo_
assert abs(tot - 1) < 1e-9
V["r-amc14"] = "A"; LETTER["2014-amc-12a-21"] = ("A", 1)
V["r-hmmt04"] = sum(Fr(1, 2 * isqrt(k) + 1) for k in range(1, 101)); assert V["r-hmmt04"] == Fr(190, 21)
rep = set()
for m in range(0, 60):
    rep |= set(range(m * (2 * m + 1) + 1, (m + 1) * (2 * m + 1)))
    if m >= 1: rep.add(2 * m * m)
V["r-smt25"] = sum(1 for n in range(1, 2026) if n not in rep); assert V["r-smt25"] == 1002
Ms = []
for al in (-2, 3):
    for be in (-2, 3):
        for ga in (-2, 3):
            # min over y >= 0 is al*x when be + ga*x >= 0, else -infinity; take sup over allowed x on a grid
            allowed = [x for x in qgrid(-40, 40, 8000) if be + ga * x >= 0]
            vals = [al * x for x in allowed]
            if not vals: continue
            mx = max(vals)
            if mx in (al * allowed[0], al * allowed[-1]) and (allowed[0] == -40 or allowed[-1] == 40) and (mx == al * allowed[0] and allowed[0] == -40 or mx == al * allowed[-1] and allowed[-1] == 40):
                continue  # unbounded: the greatest value sits at the edge of the grid
            if mx > 0: Ms.append(mx)
V["r-smt23"] = sum(Ms); assert sorted(Ms) == [2, Fr(9, 2)] and V["r-smt23"] == Fr(13, 2)

# ---- Challenge ----
def g21(x): return abs(20 * abs(x) - x * x)
def cnt21(c):
    s = set()
    for v in (c + 21, c - 21):
        if v < 0: continue
        for sg in (1, -1):
            for r in roots_in(20 * X - X**2 - v, lo=0) | roots_in(X**2 - 20 * X - v, lo=0): s.add(sg * r)
    return len(s)
V["ch-aime21"] = sum(1 for c in range(-30, 140) if cnt21(c) == 12); assert V["ch-aime21"] == 57
def f0(x): return x + abs(x - 100) - abs(x + 100)
cntv = 0
for x in range(-1000, 1001):
    v = f0(x)
    for _ in range(100): v = abs(v) - 1
    cntv += v == 0
# f_100 = 0 forces f0(x) to be an integer, and f0(x) is an integer only at integers x (slopes +-1, integer breakpoints)
V["ch-amc14"] = "C"; LETTER["2014-amc-12a-24"] = ("C", cntv); assert cntv == 301
V["ch-hmmt25"] = sum(fl(Fr(2025) / (Fr(j) + Fr(1, 2))) for j in range(-1000, 1001)); assert V["ch-hmmt25"] == -984
vals = {fl(2 * x) + fl(4 * x) + fl(6 * x) + fl(8 * x) for x in (Fr(k, 24) for k in range(0, 24 * 60))}
V["ch-aime85"] = len([v for v in vals if 1 <= v <= 1000]); assert V["ch-aime85"] == 600
reps = set()
for n in range(1, 8):
    for Nn in range(n**n, (n + 1)**n): reps.add(Nn)
reps.add(1)
V["ch-aime09"] = len([Nn for Nn in reps if 1 <= Nn < 1000]); assert V["ch-aime09"] == 412
best = 0.0
for i in range(1, 300001):
    c = 10 * i / 300000
    s_, p_ = 10 - c, 25 - c * (10 - c)
    D = s_ * s_ - 4 * p_
    if D < 0 or p_ <= 0: continue
    r = math.sqrt(D); a = (s_ - r) / 2; b = (s_ + r) / 2
    if a > 0: best = max(best, min(a * b, c * a, c * b))
assert abs(best - 25 / 9) < 1e-6
V["ch-hmmt15"] = sp.Rational(25, 9)
c0 = sp.Rational(20, 3); a0 = b0 = sp.Rational(5, 3)
assert a0 + b0 + c0 == 10 and a0 * b0 + b0 * c0 + c0 * a0 == 25 and min(a0 * b0, b0 * c0, c0 * a0) == sp.Rational(25, 9)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _f71(x): return x + 4 if x < 0 else (x - 2) ** 2
_s = [-7, -3, 1, 3, -1, 2 + sp.sqrt(3), 2 - sp.sqrt(3)]
assert all(sp.simplify(_f71(_f71(sp.sympify(x))) - 1) == 0 for x in _s)
_g = [(-12 + 0.0007 * k) for k in range(40000)]; _h = [_f71(_f71(x)) - 1 for x in _g]   # crossings, counted on a grid (the jumps of f f are left out)
assert sum(1 for i in range(len(_g) - 1) if _h[i] * _h[i + 1] < 0 and abs(_h[i] - _h[i + 1]) < .1) == 7
V["p-twolevels"] = len(set(_s))
_a = lambda t: max(6 * math.cos(t), 6 * math.sin(t)) ** 2 <= 27 + 1e-12
_N = 720000; _arc = sum(_a(2 * math.pi * (k + .5) / _N) for k in range(_N)) / _N * 12 * math.pi
assert abs(_arc - 8 * math.pi) < 1e-3; V["p-arml18"] = 8 * math.pi + 12

finish("algebra-2/A2.7", V, LETTER)
