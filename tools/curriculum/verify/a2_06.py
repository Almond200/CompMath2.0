#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.6 (Advanced Quadratic Functions).

Every answer is recomputed without the written solution's route where one exists: integer conditions by
enumeration over generous ranges, extreme values by grid scans, root locations from computed roots, and
"exactly one / exactly three solutions" by counting roots numerically. Exact values are confirmed with
sympy. The Examples are checked by assertions here (including their live keys); the shared end
(verify/common.py) compares the chapter's answers with these values and with the live keys.

usage: python3 tools/curriculum/verify/a2_06.py
"""
import math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 50
random.seed(6)
V, LETTER = {}, {}
KEYS = live_keys()
x, t = sp.symbols("x t", real=True)
def key(slug, want):
    k = KEYS.get(slug); k = k[0] if isinstance(k, list) and len(k) == 1 else k
    assert k == want, (slug, k, want)
def grid(a, b, n=2000): return [a + (b - a) * i / n for i in range(n + 1)]
def isq(n): return n >= 0 and math.isqrt(n) ** 2 == n
def int_roots(A, B, C):
    """Integer roots of A x^2 + B x + C (A != 0), as a set."""
    D = B * B - 4 * A * C
    if not isq(D): return set()
    s = math.isqrt(D); return {Fr(-B + e * s, 2 * A) for e in (1, -1) if Fr(-B + e * s, 2 * A).denominator == 1}
def real_roots(coeffs, tol=mp.mpf(10) ** -30):
    """Distinct real roots of a polynomial (mpmath coefficients, highest first), clustered."""
    rs = [r.real for r in mp.polyroots(coeffs, maxsteps=400, extraprec=400) if abs(r.imag) < mp.mpf(10) ** -20]
    rs.sort(); out = []
    for r in rs:
        if not out or abs(r - out[-1]) > mp.mpf(10) ** -15: out.append(r)
    return out

# Opening: f(-1) = f(7) = 10, f(3) = -6 (a generic quadratic solved for its three coefficients).
a_, b_, c_ = sp.symbols("a b c")
q = a_ * x ** 2 + b_ * x + c_
s = sp.solve([q.subs(x, -1) - 10, q.subs(x, 7) - 10, q.subs(x, 3) + 6], [a_, b_, c_], dict=True)[0]
V["open-equal"] = q.subs(s).subs(x, 0); assert V["open-equal"] == 3

# ---- A2.6.1 ----
fv = 2 * x ** 2 - 12 * x + 5
xs_ = [u / 100 for u in range(-1000, 1001)]
assert min(xs_, key=lambda u: 2 * u * u - 12 * u + 5) == 3 and fv.subs(x, 3) == -13
V["c-vertex"] = "A"
disc = {"A": (1, -4, 4), "B": (2, 3, -1), "C": (1, 1, 1), "D": (-1, 0, 5)}
assert [k for k, (A, B, C) in disc.items() if B * B - 4 * A * C < 0] == ["C"]
V["c-factored"] = "C"
# 2006 AMC 12B 12: for several p, the parabola through the data has b = 4.
for p in (1, -2, sp.Rational(3, 7), 5):
    s = sp.solve([sp.diff(q, x).subs(x, p), q.subs(x, p) - p, q.subs(x, 0) + p], [a_, b_, c_], dict=True)
    assert len(s) == 1 and s[0][b_] == 4
key("2006-amc-12b-12", "D")
s = sp.solve([q.subs(x, -2) - 5, q.subs(x, 6) - 5, q.subs(x, 0) + 7], [a_, b_, c_], dict=True)[0]
V["c-which"] = q.subs(s).subs(x, 2); assert V["c-which"] == -11
# 2020 SMT Algebra 5: f = x^2 - 2525; |f| = 2020 at four points in arithmetic progression.
pts = sorted([-sp.sqrt(4545), -sp.sqrt(505), sp.sqrt(505), sp.sqrt(4545)], key=lambda e: float(e))
gaps = [sp.simplify(pts[i + 1] - pts[i]) for i in range(3)]
assert all(sp.simplify(g - gaps[0]) == 0 for g in gaps) and all(abs(u ** 2 - 2525) == 2020 for u in pts)
assert sp.simplify(2 * sp.sqrt(2525) - 10 * sp.sqrt(101)) == 0
# and no other vertex value works: the progression condition v = 3u has the single solution k = -2525
kk = sp.symbols("k"); assert sp.solve(sp.Eq(sp.sqrt(2020 - kk), 3 * sp.sqrt(-2020 - kk)), kk) == [-2525]
key("2020-smt-algebra-5", "10sqrt(101)")
# Practice
s = sp.solve([sp.diff(q, x).subs(x, 4), q.subs(x, 4) - 2, q.subs(x, 2)], [a_, b_, c_], dict=True)[0]
assert s[a_] * s[b_] * s[c_] == 12
V["p-ahsme86"] = "E"; LETTER["1986-ahsme-13"] = ("E", 12)
s = sp.solve([sp.diff(q, x).subs(x, 1), q.subs(x, 1), q.subs(x, 3) - 3], [a_, b_, c_], dict=True)[0]   # f >= 0, f(1) = 0: 1 is the vertex
V["p-lehigh04"] = q.subs(s).subs(x, 5); assert V["p-lehigh04"] == 12
for _ in range(20):
    A, h, k = random.choice([-3, -1, 2, 5]), random.randint(-9, 9), random.randint(-9, 9)
    f1 = sp.expand(A * (x - h) ** 2 + k); f2 = sp.expand(2 * k - f1)        # reflection in y = k
    assert sum(sp.Poly(f1, x).all_coeffs()) + sum(sp.Poly(f2, x).all_coeffs()) == 2 * k
V["p-amc01"] = "E"; LETTER["2001-amc-12-13"] = ("E", 0)
s = sp.solve([q.subs(x, -1), q.subs(x, 5), q.subs(x, 0) + 10], [a_, b_, c_], dict=True)[0]
assert sp.solve(sp.diff(q.subs(s), x), x) == [2]
V["p-own-recon"] = q.subs(s).subs(x, 3); assert V["p-own-recon"] == -16

# ---- A2.6.2 ----
fc = lambda u: -u * u + 4 * u + 1
assert fc(-1) < fc(4.2) < fc(1.5)
V["c-compare"] = "A"
vals = [u * u - 4 * u + 1 for u in grid(-1, 3, 4000)]
V["c-interval"] = round(max(vals) - min(vals), 9); assert V["c-interval"] == 9
# Own Example: g(t) = min of x^2 - 2tx + 3 on [0, 2]; g(t) = 2 only at t = 1.
xg = grid(0, 2, 4000)
gmin = lambda tt: min(u * u - 2 * tt * u + 3 for u in xg)
ts = grid(-4, 6, 2000); gs = [gmin(tt) - 2 for tt in ts]
cross = [ts[i] for i in range(len(ts) - 1) if gs[i] == 0 or gs[i] * gs[i + 1] < 0]
assert len(cross) == 1 and abs(cross[0] - 1) < 0.01 and abs(gmin(1) - 2) < 1e-9
# 1984 AHSME 22: the vertices fill the whole parabola y = c - a x^2.
A, C = sp.symbols("A C", positive=True)
xt, yt = -t / (2 * A), C - t ** 2 / (4 * A)
assert sp.simplify(yt - (C - A * xt ** 2)) == 0 and sp.solve(sp.Eq(xt, x), t) == [-2 * A * x]
key("1984-ahsme-22", "B")
# 2020 AMC 12B 22: maximum over t by a scan, then the exact value at u = 1/6.
F = lambda tt: (mp.power(2, tt) - 3 * tt) * tt / mp.power(4, tt)
tmax = max(grid(-5, 10, 30000), key=lambda tt: F(tt))
assert abs(F(tmax) - mp.mpf(1) / 12) < 1e-8
troot = mp.findroot(lambda tt: tt / mp.power(2, tt) - mp.mpf(1) / 6, 0.2)
assert abs(F(troot) - mp.mpf(1) / 12) < mp.mpf(10) ** -40
key("2020-amc-12b-22", "C")
# 2014 HMMT February Algebra 5: the real roots of the quartic sum to 1.
rr = real_roots([5, -10, 10, -5, -11])
assert len(rr) == 2 and abs(sum(rr) - 1) < mp.mpf(10) ** -30
key("2014-hmmt-february-algebra-5", "1")
V["c-between"] = "A"
for k in grid(-10, 10, 400):
    r1, r2 = sorted(float(v) for v in real_roots([1, k, -10]))
    if abs(k - 3) > 1e-9: assert (r1 < 2 < r2) == (k < 3)
# 2023 UMD 14: (I) and (II) hold for every m != -1, (III) fails at m = 1.
for m in [u / 10 for u in range(-60, 61) if u != -10]:
    r = real_roots([m + 1, 4 * m, m - 3])
    assert len(r) == 2 and r[0] < -1 < r[1]
assert all(v < 1 for v in real_roots([2, 4, -2]))
key("2023-umd-hsmc-part-i-14", "B")
# Practice
for A in (0.5, 1, 3):                                    # vertex (4, -5), two intercepts of opposite signs
    a2, b2, c2 = A, -8 * A, 16 * A - 5
    if c2 < 0: assert a2 > 0 and b2 < 0 and c2 < 0
for A in (-0.5, -2):                                      # opening downward: no intercepts at all
    assert real_roots([A, -8 * A, 16 * A - 5]) == []
V["p-ahsme98"] = "A"; LETTER["1998-ahsme-14"] = ("A", 0)
assert [a for a in range(-50, 51) if a * a == 0 + a] == [0, 1]
V["p-amc05"] = "C"; LETTER["2005-amc-12b-8"] = ("C", 2)
bb = sp.solve(sp.Eq(sp.symbols("b") ** 2 - 32, 0))
assert sorted(bb, key=float) == [-4 * sp.sqrt(2), 4 * sp.sqrt(2)]
V["p-ahsme57"] = "D"; LETTER["1957-ahsme-40"] = ("D", 0)
# 2008 HMMT February Algebra 3: exactly one solution of |x^2 + 2ax + 3a| <= 2, by measure on a grid.
def nsol(a, X=grid(-30, 30, 120000)):
    ok = [u for u in X if abs(u * u + 2 * a * u + 3 * a) <= 2 + 1e-12]
    return len(ok)
assert nsol(1) == 1 and nsol(2) == 1
for a in (0.98, 1.02, 1.98, 2.02, 0, 3, -1, 1.5): assert nsol(a) != 1
V["p-hmmt08"] = "1, 2"
best = min(Fr(16 * n + 18, 9) for n in range(-5, 50) if Fr(16 * n + 18, 9) > 0)
aa = best; bb_ = -2 * aa * Fr(1, 4); cc = aa * Fr(1, 16) - Fr(9, 8)
assert (aa + bb_ + cc).denominator == 1 and best == Fr(2, 9)
V["p-aime11"] = best.numerator + best.denominator; assert V["p-aime11"] == 11
cnt = 0
for m in range(-200, 201):
    r = real_roots([1, -2 * m, m + 6])
    if r and all(v > 1 for v in r) and (4 * m * m - 4 * (m + 6)) >= 0: cnt += 1
V["p-own-roots"] = cnt; assert cnt == 4

# ---- A2.6.3 ----
V["c-disc"] = len({-(r + s) for r in range(-20, 21) for s in range(-20, 21) if r * s == -12}); assert V["c-disc"] == 6
avals = [a for a in range(-500, 501) if (a * a - 24 * a) >= 0 and isq(a * a - 24 * a) and (a + math.isqrt(a * a - 24 * a)) % 2 == 0]
assert len(avals) == 10
key("1991-aime-8", "10")
ns = [n for n in range(1, 20000) if isq(n * n - 19 * n + 99)]
assert ns == [1, 9, 10, 18] and sum(ns) == 38
key("1999-aime-3", "38")
iv = {"A": (Fr(1, 2), Fr(1, 2), 0), "B": (Fr(1, 2), 0, Fr(1, 2)), "C": (Fr(1, 3), 0, 0), "D": (Fr(1, 2), Fr(3, 2), Fr(1, 2))}
assert [k for k, (A, B, C) in iv.items() if all((A * n * n + B * n + C).denominator == 1 for n in range(-30, 31))] == ["A"]
V["c-intval"] = "A"
f41 = lambda n: n * n + n + 41
assert all(sp.isprime(f41(n)) for n in range(40)) and f41(40) == 41 ** 2 and f41(44) == 2021 == 43 * 47
for (A, B, C) in ((1, 1, 41), (2, 0, 29), (1, -1, 17), (3, 5, 7)):
    p = A + B + C
    assert all((A * (1 + k * p) ** 2 + B * (1 + k * p) + C) % p == 0 for k in range(20))
# Practice
xs = [u for u in range(-100000, 100001) if isq(u * u - 5 * u - 1)]
assert xs == [-5, 10]
V["p-lehigh10"] = "-5, 10"
hits = set()
for p in sp.primerange(2, 400):
    for q2 in sp.primerange(2, 400):
        r = int_roots(1, -p, q2)
        if len(r) == 2 and all(v > 0 for v in r): hits.add((p, q2))
assert hits == {(3, 2)}
assert (2 - 1) % 2 == 1 and sp.isprime(2) and sp.isprime(3 * 3 - 2) and sp.isprime(3 + 2)
V["p-ahsme75"] = "E"; LETTER["1975-ahsme-22"] = ("E", 0)
ks = {Fr(-(5 * n * n + 12), n) for n in range(-2000, 2001) if n != 0 and abs(Fr(-(5 * n * n + 12), n)) < 200}
V["p-amc14"] = "E"; LETTER["2014-amc-12a-19"] = ("E", len(ks)); assert len(ks) == 78
def three_int(c):
    # shifts x -> x + m keep everything integral, so a in {0, 1} is enough; b in a range wide enough for c
    for a in (0, 1):
        for b in range(-(c + 2) ** 2, c + 3):
            sol = int_roots(1, a, b - c) | int_roots(1, a, b + c)
            if len(sol) == 3: return True
    return False
small = [c for c in range(1, 61) if three_int(c)]
assert small == [2 * t2 * t2 for t2 in range(1, 6)]                     # 2, 8, 18, 32, 50
V["p-hmmt25"] = len([t2 for t2 in range(1, 100) if 2 * t2 * t2 <= 2025]); assert V["p-hmmt25"] == 31
s = sp.solve([q.subs(x, -1) - 7, q.subs(x, 0) - 3, q.subs(x, 1) - 4], [a_, b_, c_], dict=True)[0]
V["p-own-intval"] = q.subs(s).subs(x, 10); assert V["p-own-intval"] == 238

# ---- A2.6.4 ----
ok = [k for k in grid(-8, 8, 1600) if min(u * u + k * u + 4 for u in grid(-10, 10, 2000)) >= -1e-9]
assert abs(min(ok) + 4) < 0.02 and abs(max(ok) - 4) < 0.02
V["c-nonneg"] = "A"
# Own Example: a + b + c = 5, ab + bc + ca = 8; c ranges over [1, 7/3] (real a, b found for each c on a grid).
def ab_for(c, S, P):
    D = S * S - 4 * P
    return None if D < -1e-12 else ((S + math.sqrt(max(D, 0))) / 2, (S - math.sqrt(max(D, 0))) / 2)
cs = [c for c in grid(-5, 5, 10000) if ab_for(c, 5 - c, c * c - 5 * c + 8)]
assert abs(min(cs) - 1) < 2e-3 and abs(max(cs) - 7 / 3) < 2e-3
for c in (1, Fr(7, 3)):
    S, P = 5 - c, c * c - 5 * c + 8
    assert S * S - 4 * P == 0
# 2023 HMMT November Theme 6: f = (x+3)^2 + A(x-1)^2 satisfies both conditions exactly when A >= 3/2.
def good(A, X=grid(-60, 60, 24000)):
    f = lambda u: (u + 3) ** 2 + A * (u - 1) ** 2
    return f(1) == 16 and all(f(u) >= (u + 3) ** 2 - 1e-9 and f(u) >= u * u + 9 - 1e-9 for u in X)
assert good(1.5) and good(2) and not good(1.45) and not good(0)
assert (9 + Fr(3, 2)) == Fr(21, 2)
key("2023-hmmt-november-theme-6", "21/2")
# Own Example: exactly one t > -a makes a+t, b+t, c+t a right triangle.
for _ in range(300):
    a, b = sorted(random.uniform(0.1, 10) for _ in range(2)); c = random.uniform(b + 1e-3, a + b - 1e-3)
    if not (a <= b < c < a + b): continue
    rts = [float(v) for v in real_roots([1, 2 * (a + b - c), a * a + b * b - c * c])]
    good_t = [tt for tt in rts if tt > -a]
    assert len(good_t) == 1
    tt = good_t[0]; assert abs((a + tt) ** 2 + (b + tt) ** 2 - (c + tt) ** 2) < 1e-6
assert sp.solve(t ** 2 + 6 * t + 5, t) == [-5, -1]
# Own Example: (x^2 - 2)^2 - 2 = x.
fx = x ** 2 - 2
assert sp.expand(fx.subs(x, fx) - x - (x ** 2 - x - 2) * (x ** 2 + x - 1)) == 0
sols = sp.solve(fx.subs(x, fx) - x, x)
assert set(sols) == {2, -1, (-1 + sp.sqrt(5)) / 2, (-1 - sp.sqrt(5)) / 2}
A_, B_, C_ = sp.symbols("A B C")
gq = A_ * x ** 2 + B_ * x + C_
assert sp.expand(gq.subs(x, gq) - x - (gq - x) * (A_ * (gq + x) + B_ + 1)) == 0
# Practice
mm = sp.symbols("m")
ends = sp.solve(mm ** 2 + 2 * mm - 6, mm)
assert sp.simplify(sum(e ** 4 for e in ends) - 184) == 0
X = grid(-20, 20, 4000)
for m in (-3.6, -2, 0, 1.6):                              # inside [-1-sqrt7, -1+sqrt7]: a separating line exists
    k = ((1 + m * m / 4) + (5 - (2 + m) ** 2 / 4)) / 2
    assert all(u * u - 2 * u + 5 >= m * u + k - 1e-9 >= 1 - u * u - 2e-9 for u in X)
for m in (-3.7, 1.7):                                     # outside: no k works (scan k)
    assert not any(all(u * u - 2 * u + 5 >= m * u + k >= 1 - u * u for u in X[::20]) for k in grid(-10, 10, 800))
V["p-pumac22"] = 184
assert min(k for k in range(-20, 21) if 2 * k - 1 != 0 and 64 - 24 * (2 * k - 1) < 0) == 2
V["p-ahsme74"] = "B"; LETTER["1974-ahsme-10"] = ("B", 2)
cc_ = sp.symbols("c")
cm = max(sp.solve(sp.Eq((6 - cc_) ** 2 - 4 * (cc_ ** 2 - 6 * cc_ + 11), 0), cc_), key=float)
cs = [c for c in grid(-5, 8, 13000) if ab_for(c, 6 - c, c * c - 6 * c + 11)]
assert abs(max(cs) - float(cm)) < 2e-3
V["p-own-max"] = cm; assert sp.simplify(cm - (2 + 2 * sp.sqrt(3) / 3)) == 0

# ---- Review ----
msol = sp.solve(sp.Eq(sp.Rational(64, 9) - 2 * mm, 0), mm)[0]
assert msol == sp.Rational(32, 9) and 3 < msol < 4
V["r-ahsme69"] = "A"; LETTER["1969-ahsme-12"] = ("A", 0)
s = sp.solve([q.subs(x, 1) - q.subs(x, 7), sp.diff(q, x).subs(x, 4)], [b_, c_], dict=True)
V["r-own-sym"] = (x ** 2 - 8 * x + 11).subs(x, 0)      # x^2 - 8x + c with least value c - 16 = -5
assert min(u * u - 8 * u + 11 for u in grid(-10, 10, 2000)) == -5 and V["r-own-sym"] == 11
cr = 7 - 4 * sp.sqrt(3)                                   # a = 1, c = 7 - 4 sqrt 3, b = (a + c)/2
b13 = (1 + cr) / 2
assert sp.simplify(b13 ** 2 - 4 * cr) == 0 and 1 >= b13 >= cr >= 0
root = sp.simplify(-b13 / 2); assert sp.simplify(root - (-2 + sp.sqrt(3))) == 0
V["r-amc13"] = "D"; LETTER["2013-amc-10b-19"] = ("D", -2 + sp.sqrt(3))
def fmax(a): return max(-u * u + 2 * a * u for u in grid(0, 1, 1000))
A_scan = grid(-3, 3, 6000); fm = [fmax(a) for a in A_scan]
assert all(fm[i] <= fm[i + 1] + 1e-12 for i in range(len(fm) - 1))         # increasing in a, so at most one solution
assert abs(fmax(math.sqrt(3) / 2) - 0.75) < 1e-6
V["r-own-interval"] = sp.sqrt(3) / 2
best = 0
for k in range(2, 120):
    P = [k ** e for e in range(0, 16)]
    for A in P:
        for B in P:
            if B * B % (4 * A) == 0 and B * B // (4 * A) in P and Fr(B, 2 * A) < 100:
                best = max(best, Fr(B, 2 * A))
V["r-hmmt22"] = best; assert best == 64
ks = [k for k in range(-2000, 2001) if len(int_roots(1, -k, k + 4)) >= 1 and isq(k * k - 4 * (k + 4))
      and all(r.denominator == 1 for r in int_roots(1, -k, k + 4)) and (k + math.isqrt(k * k - 4 * (k + 4))) % 2 == 0]
V["r-own-int"] = len(ks); assert sorted(ks) == [-4, 8]
good79 = sum(1 for b in range(-5, 6) for c in range(-5, 6) if b * b - 4 * c > 0 and -b > 0 and c > 0)
assert good79 == 10 and Fr(121 - good79, 121) == Fr(111, 121) and Fr(111, 121) not in (Fr(106, 121), Fr(108, 121), Fr(110, 121), Fr(112, 121))
V["r-ahsme79"] = "E"; LETTER["1979-ahsme-27"] = ("E", 0)
for m in grid(-3, 3, 1200):
    r = real_roots([1, -2 * m, 4 * m - 3])
    cond = len(r) == 2 and 0 < r[0] < 1 < r[1] < 2
    if min(abs(m - 0.75), abs(m - 1)) > 1e-6: assert cond == (0.75 < m < 1)
V["r-own-loc"] = "A"
# 2022 UMD 21: for each a, the largest b with a positive root, by bisection; a + b stays at -1/2.
XP = grid(1e-3, 30, 30000)
def has_pos_root(a, b): return min(a * u ** 4 + b * u ** 3 + u * u + b * u + a for u in XP) <= 0
for a in (0.6, 1, 2, 5):
    lo, hi = -50.0, 10.0
    for _ in range(50):
        mid = (lo + hi) / 2
        if has_pos_root(a, mid): lo = mid
        else: hi = mid
    assert abs(a + lo + 0.5) < 1e-4
V["r-umd22"] = "D"; LETTER["2022-umd-hsmc-part-i-21"] = ("D", sp.Rational(-1, 2))
tot = 0
for b in range(-200, 201):
    c = -289 - 17 * b; r = -b - 17
    if abs(r - 17) <= 17: tot += 1 + b + c
V["r-smt13"] = tot; assert tot == 8960
rr = real_roots([1, 0, -12, -1, 30])
V["r-own-comp"] = sp.Integer(round(float(sum(v * v for v in rr)))); assert len(rr) == 4 and abs(sum(v * v for v in rr) - 24) < 1e-25
p_, q_ = sp.symbols("p q")
fpq = x ** 2 + p_ * x + q_
assert sp.expand(fpq.subs(x, 1) - 2 * fpq.subs(x, 2) + fpq.subs(x, 3)) == 2
fe = (x - 2) ** 2 - sp.Rational(1, 2)
assert [fe.subs(x, k) for k in (1, 2, 3)] == [sp.Rational(1, 2), -sp.Rational(1, 2), sp.Rational(1, 2)]

# ---- Challenge ----
D = 150 * (sp.sqrt(2) + 1); h = (100 - D) / 2; k = -D ** 2 / 2            # a = 1
f09 = (x - h) ** 2 + k; g09 = -f09.subs(x, 100 - x)
assert sp.simplify(g09.subs(x, h) - k) == 0
R = sorted([e for e in sp.solve(f09, x) + sp.solve(g09, x)], key=lambda e: float(e))
assert len(R) == 4 and sp.simplify(R[2] - R[1] - 150) == 0
assert sp.simplify(R[3] - R[0] - (450 + 300 * sp.sqrt(2))) == 0
V["ch-amc09"] = "D"; LETTER["2009-amc-12a-23"] = ("D", 752)
f11 = -sp.Rational(2, 9) * (x - 2) * (x - 8)
assert f11.subs(x, 2) == 0 and sp.real_roots(sp.Poly(f11.subs(x, f11), x)) and set(sp.real_roots(sp.Poly(f11.subs(x, f11), x))) == {5}
f11b = -sp.Rational(8, 9) * (x - 2) * (x - 8)
assert len(set(sp.real_roots(sp.Poly(f11b.subs(x, f11b), x)))) > 1
V["ch-arml11"] = f11.subs(x, 0); assert V["ch-arml11"] == sp.Rational(-32, 9)
C = sp.Symbol("C")
qq = sp.Poly(sp.expand((x ** 2 + 6 * x + C).subs(x, x ** 2 + 6 * x + C)), x)
disc_c = sp.Poly(sp.discriminant(qq.as_expr(), x), C)
cands = [r for r in sp.real_roots(disc_c)]
three = []
for r in cands:
    rv = sp.N(r, 60)
    co = [mp.mpf(str(sp.N(cf.subs(C, rv), 60))) for cf in qq.all_coeffs()]
    if len(real_roots(co)) == 3: three.append(r)
c0 = (11 - sp.sqrt(13)) / 2
assert len(three) == 1 and abs(sp.N(three[0] - c0, 50)) < 1e-40
V["ch-hmmt11"] = c0
funcs = set()
for A in range(-60, 61):
    if A == 0: continue
    for B in range(-1200, 1201):
        if 15 * (15 * A + B) == 225 and len(int_roots(A, B, 0)) == 2 - (B == 0):  # c = 0 from (0, 0)
            funcs.add((A, B))
V["ch-arml13"] = len(funcs); assert len(funcs) == 8
ns = [n for n in range(1, 400000) if isq(n * n + 85 * n + 2017)]
V["ch-aime17"] = sum(ns); assert ns == [27, 168]
mx = 0
X = grid(-1, 1, 400)
for _ in range(4000):
    p, q2, r = (random.uniform(-1, 1) for _ in range(3))
    a, b, c = (p + q2) / 2 - r, (p - q2) / 2, r
    if all(abs(a * u * u + b * u + c) <= 1 + 1e-12 for u in X): mx = max(mx, abs(a) + abs(b) + abs(c))
assert mx <= 3 + 1e-9 and all(abs(2 * u * u - 1) <= 1 for u in X)
V["ch-own-abc"] = 3

finish("algebra-2/A2.6", V, LETTER)
