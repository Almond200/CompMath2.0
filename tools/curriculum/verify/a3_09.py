#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.9 (Advanced Complex Numbers and Roots of Unity).

Products and sums over roots are computed from the roots themselves in 60-digit arithmetic, never by the
reversal rule the chapter teaches. Polynomials are expanded exactly, cyclic rules are run step by step, counts
are made by listing, and loci are tested on random points. Archive keys are recomputed independently; the
shared end (verify/common.py) compares them with the live keys.

usage: python3 tools/curriculum/verify/a3_09.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from math import comb, gcd
from pathlib import Path
import mpmath as mp
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
mp.mp.dps = 60
random.seed(20261222)
V, LETTER = {}, {}
I = mp.mpc(0, 1)
def e(t): return mp.expjpi(t)                       # e^{i pi t}
def roots(n, c=1):                                  # all solutions of z^n = c
    r = mp.root(mp.mpc(c), n) if c != -1 else e(mp.mpf(1) / n)
    return [r * e(mp.mpf(2 * k) / n) for k in range(n)]
def prod(it):
    p = mp.mpc(1)
    for v in it: p *= v
    return p
def near(a, b, tol=mp.mpf(10) ** -35): return abs(mp.mpc(a) - mp.mpc(b)) < tol * max(1, abs(mp.mpc(b)))
def integer(v):
    n = int(mp.nint(mp.re(v))); assert near(v, n), v; return n
def rnd(): return mp.mpc(random.uniform(-2, 2), random.uniform(-2, 2))

# ---------- the theorems on random data ----------
for _ in range(20):                                 # reverse
    m, n = random.randint(1, 5), random.randint(1, 4); a, b = rnd(), rnd()
    al, be = [rnd() for _ in range(m)], [rnd() for _ in range(n)]
    Fz = lambda z: a * prod(z - q for q in al)
    Gz = lambda z: b * prod(z - q for q in be)
    assert near(a ** n * prod(Gz(q) for q in al), (-1) ** (m * n) * b ** m * prod(Fz(q) for q in be), mp.mpf(10) ** -25)
for n in range(1, 13):                              # recip
    a = rnd()
    assert near(sum(1 / (a - z) for z in roots(n)), n * a ** (n - 1) / (a ** n - 1), mp.mpf(10) ** -25)
    if n >= 2:                                      # deleted
        R = roots(n)[1:]
        assert near(sum(1 / (1 - z) for z in R), mp.mpf(n - 1) / 2) and near(sum(1 / (1 - z) ** 2 for z in R), -mp.mpf((n - 1) * (n - 5)) / 12)
        assert near(sum(1 / abs(1 - z) ** 2 for z in R), mp.mpf(n * n - 1) / 12) and near(prod(1 - z for z in R), n)
for _ in range(10):                                 # wfilter, both parts
    n = random.randint(1, 6); co = [rnd() for _ in range(9)]; c = rnd()
    f = lambda x: sum(q * x ** k for k, q in enumerate(co)); Z = roots(n)
    B = [sum(co[k] * c ** k for k in range(9) if k % n == r) for r in range(n)]
    for r in range(n): assert near(sum(Z[j] ** (-r) * f(c * Z[j]) for j in range(n)) / n, B[r], mp.mpf(10) ** -25)
    for j in range(n): assert near(f(c * Z[j]), sum(B[r] * Z[j] ** r for r in range(n)), mp.mpf(10) ** -25)
for _ in range(20):                                 # locus: the equation of the image, and the general decomposition
    A, C = random.uniform(-2, 2), random.uniform(-2, 2); Bc = rnd(); z = rnd(); w = 1 / z
    L = A * abs(z) ** 2 + 2 * mp.re(Bc * z) + C; Rr = C * abs(w) ** 2 + 2 * mp.re(mp.conj(Bc) * w) + A
    assert near(L / abs(z) ** 2, Rr, mp.mpf(10) ** -25)
    a, b, c, d = (rnd() for _ in range(4))
    assert near((a * z + b) / (c * z + d), a / c - (a * d - b * c) / c / (c * z + d), mp.mpf(10) ** -25)
def step(u, c): n = len(u); return [sum(c[m] * u[(j + m) % n] for m in range(n)) for j in range(n)]
for _ in range(10):                                 # modes
    n = random.randint(2, 6); c = [rnd() for _ in range(n)]; u0 = [rnd() for _ in range(n)]; Z = roots(n); t = 4
    b = [sum(u0[j] * Z[r] ** (-j) for j in range(n)) / n for r in range(n)]
    lam = [sum(c[m] * Z[r] ** m for m in range(n)) for r in range(n)]
    u = u0
    for _ in range(t): u = step(u, c)
    for j in range(n): assert near(u[j], sum(b[r] * lam[r] ** t * Z[r] ** j for r in range(n)), mp.mpf(10) ** -22)

# ---------- opening and Section 1 ----------
V["c-open"] = integer(prod(abs(2 - z) for z in roots(5)))
V["c-open2"] = integer(prod(abs(2 - z * e(mp.mpf(1) / 5)) for z in roots(5)))
V["e-own-rev"] = integer(prod(z * z + 1 for z in roots(5, 2))); assert V["e-own-rev"] == 5
V["c-sign"] = integer(prod(3 * z - 6 for z in roots(3)))
v = integer(prod(2 - 2 * z + z * z for z in roots(13))); assert v == 8321 and (1 + 1j) ** 12 == -64; V["e-aime24"] = v % 1000
for n in (1, 3, 5, 9, 21):                          # 2019 CMIMC ANT 8, the closed form on small odd n
    assert near(prod(-2 - (2 * mp.re(z) + I * mp.im(z)) for z in roots(n)), -mp.mpf(1 + 3 ** n) / 2 ** (n - 1), mp.mpf(10) ** -30)
V["e-cmimc19"] = -(1 + sp.Integer(3) ** 2019) / sp.Integer(2) ** 2018
assert "".join(str(live_keys()["2019-cmimc-algebra-and-number-theory-8"]).split()).strip("[]'") == "-(1+3^2019)/2^2018"
x, y, z = 1, sp.I, -sp.I; assert x + y + z == 1 and sp.expand(x * y * z) == 1
V["e-duke10"] = sp.Integer(abs(sp.expand((x + 2) * (y + 2) * (z + 2)))); assert V["e-duke10"] == 15
V["p-lehigh12"] = integer(prod(2 + z for z in roots(6)))
r = [mp.sqrt(-18), -mp.sqrt(mp.mpc(-18))]; s = [mp.mpc(4, 1), mp.mpc(4, -1)]
V["p-bmt14"] = integer(prod(4 - a - b for a in r for b in s))
grid = [abs(prod(2 * e(mp.mpf(k) / 60) - q for q in roots(6))) for k in range(120)]
M = integer(max(grid)); V["p-pumac22"] = M + sum(1 for g in grid if near(g, M)) ** 2; assert M == 65
L = [z for z in roots(15)]                           # 2015 PUMaC A5, by playing the game twice at random
for _ in range(2):
    B = list(L)
    while len(B) > 1:
        a = B.pop(random.randrange(len(B))); b = B.pop(random.randrange(len(B))); B.append(2 * a * b - a - b + 1)
    V["p-pumac15"] = integer(mp.nint(mp.re(B[0]))); assert abs(B[0] - V["p-pumac15"]) < mp.mpf(10) ** -30
V["p-bmt15"] = integer(prod(1 + z - z * z for z in roots(7)))
R = roots(7, 5); V["p-lehigh24"] = integer(prod((R[i] + R[j]) ** 2 for i in range(7) for j in range(i + 1, 7)))
def double(m, n): return integer(prod(a - b for i, a in enumerate(roots(m)) for j, b in enumerate(roots(n)) if i or j))
assert all(double(m, n) == m * n for m, n in ((3, 5), (5, 7), (7, 9), (9, 11))); V["p-pumac19"] = 2017 * 2019
V["p-aime23"] = integer(prod(z ** 3 + z + 1 for z in roots(7)))
S, Pz = -mp.sqrt(3) / 2 - I * mp.sqrt(5), mp.sqrt(3) + I * mp.sqrt(5)     # 2021 HMMT Feb ANT 7: solve the cubic
E2 = mp.conj(S) * Pz / 2; T = mp.polyroots([1, -S, E2, -Pz], maxsteps=200, extraprec=200)
assert all(near(abs(t), mp.sqrt(2), mp.mpf(10) ** -30) for t in T)
sq = sum(mp.re(t) * mp.im(t) for t in T) ** 2; q = Fr(15, 16); assert near(sq, mp.mpf(15) / 16, mp.mpf(10) ** -30); V["p-hmmt21"] = 100 * 15 + 16

# ---------- Section 2 ----------
t = sum(1 / (2 - z) for z in roots(3)); assert near(t, mp.mpf(12) / 7); V["c-recip"] = sp.Rational(12, 7)
X = sp.symbols("x"); cyc9 = X ** 6 + X ** 3 + 1; inv = -X ** 5 + X ** 4 - X ** 3
assert sp.rem(sp.expand(inv * (1 + X)) - 1, cyc9, X) == 0 and sp.invert(1 + X, cyc9) == inv
for n in (2, 6, 14, 40):
    assert near(sum((5 + mp.cos(2 * mp.pi * k / n)) / (26 + 10 * mp.cos(2 * mp.pi * k / n)) for k in range(n)), mp.mpf(n) * 5 ** (n - 1) / (5 ** n - 1), mp.mpf(10) ** -40)
W = [1 / (1 - z) for z in roots(5)[1:]]; assert near(sum(w * w for w in W), 0) and near(sum(abs(w) ** 2 for w in W), 2) and near(sum(W), 2)
assert sum(1 for w in W if mp.re(w * w) > 0) == 2
assert all(near(sum(1 / (1 + z) for z in roots(n)), mp.mpf(n) / 2) for n in (1, 3, 5, 7)) and all(any(abs(1 + z) < 1e-40 for z in roots(n)) for n in (2, 4, 6)); V["c-pole"] = "B"
for n in (4, 8, 40):
    s = sum(sp.Integer(k + 1) * sp.I ** k for k in range(n + 1)); assert sp.expand(s - sp.Rational(1, 2) * (n + 2 - n * sp.I)) == 0
V["p-ahsme64"] = "C"
th = mp.acos(mp.mpf(1) / 3); assert near(sum(mp.cos(k * th) / mp.mpf(3) ** k for k in range(150)), 1); V["p-chmmc19"] = sp.Rational(1, 3)
z = (mp.sqrt(2) + I * mp.sqrt(2)) / 2; s = sum(1 / (1 - z * e(mp.mpf(k) / 7)) for k in range(14)); assert near(s, mp.mpc(7, -7)); V["p-bmt19"] = 14
w = e(mp.mpf(2) / 9); s = 1 / abs(sum(k * w ** k for k in range(1, 10))); assert near(s, 2 * mp.sin(mp.pi / 9) / 9); V["p-ahsme84"] = "B"
def KE(a): return sum(1 / (z - a) for z in roots(12)) - sum(1 / z - a for z in roots(12))   # small even n = 12, sign changes
g = lambda t: t ** 499 * (t - 1) - 1                                       # n = 1000: a = +-sqrt t with g(t) = 0, and a = 0
ts = [mp.mpf(k) / 1000 for k in range(1, 3000)]; assert sum(1 for a, b in zip(ts, ts[1:]) if g(a) * g(b) < 0) == 1
aa = mp.findroot(lambda t: t ** 5 * (t - 1) - 1, 1.3); assert abs(KE(mp.sqrt(aa))) < 1e-30 and abs(KE(-mp.sqrt(aa))) < 1e-30 and abs(KE(0)) < 1e-30
V["p-pumac17"] = 3
def order(n): return {Fr(k, n) for k in range(n)}
cnt, seen = 0, set()
seen = {Fr(0)}
for n in range(3, 101):
    new = order(n) - seen; seen |= order(n)
    pr = mp.re(prod(abs(1 - e(2 * mp.mpf(q.numerator) / q.denominator)) for q in new))
    if pr <= 2 + mp.mpf(10) ** -30: cnt += 1
    if n == 4: assert near(pr, 4) and len(new) == 3
V["p-chmmc20"] = cnt
eps = roots(10, -1); rr = [1 / (13 - q) for q in eps]; assert all(abs(r ** 10 + (13 * r - 1) ** 10) < mp.mpf(10) ** -40 for r in rr)
V["p-aime94"] = integer(sum(1 / abs(r) ** 2 for r in rr) / 2)
Pp = sum(X ** k for k in range(18)) ** 2 - X ** 17
assert sp.expand((X - 1) ** 2 * Pp - (X ** 19 - 1) * (X ** 17 - 1)) == 0
al = sorted([Fr(k, 19) for k in range(1, 19)] + [Fr(k, 17) for k in range(1, 17)])[:5]; V["p-aime04"] = sum(al).numerator + sum(al).denominator
sn = mp.mpf(-17) / 19; th = mp.asin(sn) + 2 * mp.pi; assert mp.pi <= th < 2 * mp.pi
pat_P = [("c", 1), ("s", -1), ("c", -1), ("s", 1)]; pat_Q = [("s", -1), ("c", -1), ("s", 1), ("c", 1)]
def ser(pat): return sum(pat[(k - 1) % 4][1] * (mp.cos if pat[(k - 1) % 4][0] == "c" else mp.sin)(k * th) / mp.mpf(2) ** k for k in range(1, 260))
assert near(ser(pat_P) / (1 + ser(pat_Q)), 2 * mp.sqrt(2) / 7); V["p-aime13"] = 17 + 19
rt = sorted(sp.solve(57 * X ** 2 + 32 * X - 17, X)); assert rt == [sp.Rational(-17, 19), sp.Rational(1, 3)]

# ---------- Section 3 ----------
assert [sp.expand((1 + sp.I ** k) ** 8) for k in range(4)] == [256, 16, 0, 16] and comb(8, 0) + comb(8, 4) + comb(8, 8) == 72
assert [sp.expand((1 + sp.I ** k) ** 6) for k in range(4)] == [64, -8 * sp.I, 0, 8 * sp.I]; V["c-class"] = comb(6, 1) + comb(6, 5)
for N in range(1, 30): assert near(sum(comb(N, k) for k in range(0, N + 1, 4)), (mp.mpf(2) ** N + 2 * mp.mpf(2) ** (mp.mpf(N) / 2) * mp.cospi(mp.mpf(N) / 4)) / 4)
assert sum(comb(20, k) for k in range(0, 21, 4)) == 261632 and 2 ** 20 // 4 - 261632 == 512
A = sp.symbols("a0:8"); Pol = sum(A[k] * X ** k for k in range(8)); eq = []
for c_, m in ((1, 3), (2, 18)):
    for j in range(4): zz = c_ * sp.I ** j; ex = sp.expand(Pol.subs(X, zz) - m * zz); eq += [sp.re(ex.subs({})) if False else ex]
sol = sp.solve(eq, A, dict=True); assert sol == [{A[k]: (1 if k == 5 else 2 if k == 1 else 0) for k in range(8)}]
for Q in (3 * X, 3 * X ** 5, X + 2 * X ** 5 + X ** 2 - X ** 6): assert all(sp.expand(Q.subs(X, sp.I ** j) - 3 * sp.I ** j) == 0 for j in range(4))
P1, P2 = X, X ** 5; assert all(sp.expand((P1 - P2).subs(X, sp.I ** j)) == 0 for j in range(4)) and (P1 - P2).subs(X, sp.sqrt(2) / 2 * (1 + sp.I)) != 0; V["c-phase"] = "C"
def Sn(n):
    re = im = 0
    for m in range(1, 2 ** n):
        for k, a in enumerate((i + 1 for i in range(n) if m >> i & 1), 1): d = [(1, 0), (0, 1), (-1, 0), (0, -1)][k % 4]; re += a * d[0]; im += a * d[1]
    return re, im
assert Sn(8) == (-176, -64) and Sn(9) == (-352, 16)
co = sp.Poly((1 + 2 * X + 3 * X ** 2 - 4 * X ** 3) ** 9, X).all_coeffs()[::-1]; V["p-cst07"] = sum(co[::2]); LETTER["2007-columbus-state-tournament-48"] = ("D", 5039104)
for n in range(1, 8): assert sum(sp.Poly((1 + X + X ** 2) ** n, X).all_coeffs()[::2]) == (3 ** n + 1) // 2
V["p-ahsme66"] = "E"
s = sum(I ** n * mp.cos(mp.radians(45 + 90 * n)) for n in range(41)); assert near(s, mp.sqrt(2) / 2 * mp.mpc(21, -20)); V["p-ahsme77"] = "D"
et = e(mp.mpf(1) / 3); assert near(2019 * et ** 2018 + 2019 * et ** 2017 + 2015 * et ** 2016, 2015 + 2019 * mp.sqrt(3) * I); V["p-aime19"] = (2019 * 2 + 2015) % 1000
from collections import Counter                       # 2017 AMC 12A 25: state = (exponent of sqrt2, argument/45 deg), exact
st = Counter({(0, 0): 1}); vert = [(1, 2), (1, 6), (-2, 1), (-2, 3), (-2, 5), (-2, 7)]
for _ in range(12):
    nx = Counter()
    for (m, a), c in st.items():
        for dm, da in vert: nx[(m + dm, (a + da) % 8)] += c
    st = nx
pr = Fr(st[(0, 4)], 6 ** 12); assert pr == Fr(220, 3 ** 10); V["p-amc17"] = "E"

# ---------- Section 4 ----------
pts = [1 / (2 + e(mp.mpf(k) / 7)) for k in range(14)]; assert all(near(abs(p - mp.mpf(2) / 3), mp.mpf(1) / 3) for p in pts); V["c-inv"] = sp.Rational(1, 3)
for k in range(1, 20):
    zz = e(mp.mpf(k) / 11); assert near(mp.re(1 / (1 - zz)), 0.5) and near(abs(1 / (1 - 2 * zz) + mp.mpf(1) / 3), mp.mpf(2) / 3) and near(abs(1 / (1 - I * k) - 0.5), 0.5) and near(mp.re(1 / (1 + zz)), 0.5) if k != 11 else True
assert abs(abs(mp.mpc(2)) - 2) == 0 and all(near(abs((2 + e(mp.mpf(k) / 7) + 1) / e(mp.mpf(k) / 7) - 1), 3) for k in range(14)); V["c-line"] = "B"
for _ in range(200):                                  # 2022 PUMaC A4: every root of (z+1)^2 = az lies on the arc or the segment
    a = mp.mpf(random.uniform(-10, 3)); D = mp.sqrt(mp.mpc((a - 2) ** 2 - 4))
    for zz in ((a - 2 + D) / 2, (a - 2 - D) / 2):
        if abs(mp.im(zz)) > 1e-20: assert near(abs(zz), 1) and mp.re(zz) <= 0.5 + 1e-12
        else: assert -6 - mp.sqrt(35) - 1e-12 <= mp.re(zz) <= -6 + mp.sqrt(35) + 1e-12
assert int(mp.floor(4 * mp.pi / 3 + 2 * mp.sqrt(35))) == 16
V["p-utah17"] = "A"
rad = [abs(1 + 2 * e(mp.mpf(j) / 60) + 4 * e(mp.mpf(k) / 60)) for j in range(120) for k in range(120)]; assert near(min(rad), 1) and near(max(rad), 7); V["p-lehigh26"] = 48 * sp.pi
def area(c):
    zz = mp.mpc(c / 2, mp.sqrt(10 - mp.mpf(c) ** 2 / 4)); q = [zz, 1 / mp.conj(zz), 1 / zz, mp.conj(zz)]
    return abs(sum(mp.im(mp.conj(q[i]) * q[(i + 1) % 4]) for i in range(4))) / 2
best = max((area(mp.mpf(k) / 1000), k) for k in range(1, 6320))[1] / 1000; assert abs(best - 2 * 5 ** 0.5) < 2e-3 and min((4.5, 5, 5.5, 6, 6.5), key=lambda c: abs(c - best)) == 4.5; V["p-amc22"] = "A"
t2 = [mp.asin(mp.mpf(35) / 37), mp.pi - mp.asin(mp.mpf(35) / 37)]
d2 = min(abs(r * mp.expj(t / 2) + mp.expj(-t / 2) / r) ** 2 for t in t2 for r in [mp.mpf(k) / 100 for k in range(20, 400)]); assert near(d2, mp.mpf(50) / 37); V["p-arml12"] = sp.Rational(50, 37)
z2 = mp.mpc(mp.mpf(1005) / 1006, mp.sqrt(1 - (mp.mpf(1005) / 1006) ** 2)); zz = mp.sqrt(z2)
sat = [zz ** k for k in range(1, 2014, 2)]; sun = [zz ** k for k in range(0, 2013, 2)]
assert near(sum(abs(b - a) for a, b in zip(sat, sat[1:])), mp.sqrt(2012), mp.mpf(10) ** -30) and near(sum(abs(b - a) for a, b in zip(sun, sun[1:])), mp.sqrt(2012), mp.mpf(10) ** -30); V["p-hmmt12"] = sp.Rational(1005, 1006)

# ---------- Section 5 ----------
u, hist = [1, 0, 0], []
for _ in range(7): hist.append(list(u)); u = step(u, [1, 1, 0])
assert hist[1:4] == [[1, 0, 1], [1, 1, 2], [2, 3, 3]] and [h[0] for h in hist] == [1, 1, 1, 2, 5, 11, 22]
assert sp.expand((X - 2) * (X ** 2 - X + 1)) == X ** 3 - 3 * X ** 2 + 3 * X - 2
u = [Fr(8), Fr(0), Fr(0), Fr(0)]
for _ in range(100): u = step(u, [0, Fr(1, 2), 0, Fr(1, 2)])
assert u == [4, 0, 4, 0]
V["c-hex"] = len({round(math.cos(2 * math.pi * r / 6), 9) for r in range(6)})
s = sum((I / 2) ** k for k in range(200)); assert near(s, mp.mpc(mp.mpf(4) / 5, mp.mpf(2) / 5)); V["p-ahsme80"] = "B"
a, b = 3, 1
for _ in range(32): a, b = 3 * a + b, 3 * b - a
V["p-bmt22"] = 100 * (a % 31) + b % 31
u = [1, 0, 0, 0, 0]
for _ in range(10): u = step(u, [0, 1, 0, 0, 1])
V["p-own-walk"] = u[0]; assert 1 + 252 + 1 == u[0]

# ---------- Review and Challenge ----------
V["r-own-prod"] = integer(prod(3 - z * z for z in roots(6)))
V["r-ahsme87"] = "D"
for _ in range(5):
    t1, t2_ = random.uniform(0, 3), random.uniform(0, 3); R = [mp.expj(t1), mp.expj(-t1), mp.expj(t2_), mp.expj(-t2_)]; assert near(sum(1 / q for q in R), sum(R))
V["r-own-class"] = comb(12, 2) + comb(12, 6) + comb(12, 10)
assert all(near(abs((3 * e(mp.mpf(k) / 7) + 1) / (3 * e(mp.mpf(k) / 7) - 1) - mp.mpf(5) / 4), mp.mpf(3) / 4) for k in range(14)); V["r-own-image"] = sp.Rational(9, 16) * sp.pi
bd = mp.sqrt(2 + mp.sqrt(2)); n = 2019; c = sum(1 for k in range(1, n) if abs(1 + e(mp.mpf(2 * k) / n)) >= bd); V["r-lehigh19"] = sp.Rational(c, n - 1)
V["r-chmmc22"] = 0
for m in range(1, 101):
    for n in range(1, m):                             # x = e^{2 pi i k/(3g)}: x^m, x^n = omega, omega^2 forces x^{3m} = x^{3n} = 1
        g = 3 * gcd(m, n)
        if any({m * k % g * 3 // g if m * k % g * 3 % g == 0 else -1, n * k % g * 3 // g if n * k % g * 3 % g == 0 else -1} == {1, 2} for k in range(g)): V["r-chmmc22"] += 1
v = sum(max(mp.re(z), mp.re(I * z)) for z in [8 * q for q in roots(12)]); assert near(v, 16 + mp.sqrt(768)); V["r-aime11"] = 784
for n in (1, 3, 5, 21, 101): assert near(sum(n / (1 + mp.cos(2 * mp.pi * j / n)) for j in range(n)), mp.mpf(n) ** 3 / 2, mp.mpf(10) ** -30)
V["h-smt24"] = sp.Rational(101 ** 3, 2)
tot, num_ = mp.mpc(0), 0                               # 2023 PUMaC A7: all 120 polynomials, dropping degree < 4
for b in roots(2):
    for c in roots(3):
        for d in roots(4):
            for f5 in roots(5):
                if abs(1 - 4 * b + 6 * c - 4 * d + f5) < 1e-30: assert near(b, 1) and near(c, 1) and near(d, 1) and near(f5, 1); continue
                num_ += 1; tot += (5 - 10 * b + 10 * c - 5 * d + f5) ** 5
assert num_ == 119; V["h-pumac23"] = sp.Rational(integer(tot), 119)
def ratio(n):                                          # 2007 HMMT Algebra 10 on small n = 3 (mod 6): n = 2007 behaves the same
    R = mp.polyroots([1, 17] + [0] * (n - 2) + [1], maxsteps=2000, extraprec=2000); return prod((1 - r - 1 / r) / (-1 - r - 1 / r) for r in R)
assert all(near(ratio(n), mp.mpf(289) / 259, mp.mpf(10) ** -25) for n in (3, 9, 15, 21)) and 2007 % 6 == 3; V["h-hmmt07"] = sp.Rational(289, 259)
z = e(mp.mpf(2) / 23); s = sum(1 / (1 + z ** k + z ** (2 * k)) for k in range(23)); assert near(s, mp.mpf(46) / 3); V["h-hmmt13"] = sp.Rational(46, 3)
x_ = mp.mpc(2)                                         # 2025 PUMaC A7: run all 4049 minutes
mp.mp.dps = 400
x_ = mp.mpc(2); w = e(mp.mpf(1) / 2025); q = mp.mpc(1)
for k in range(1, 4050): q *= w; x_ = 1 / (x_ + q) - 1 / (1 / x_ + 1 / q)
assert abs(x_ - 3) < mp.mpf(10) ** -50, x_
V["h-pumac25"] = 3
mp.mp.dps = 60


# ---- roots of unity by order (2026-12-24): polynomials from the roots themselves
def Phi(n):
    c = [mp.mpc(1)]                                     # highest power first
    for k in range(1, n + 1):
        if gcd(k, n) == 1:
            z = e(mp.mpf(2 * k) / n); c = [(c[i] if i < len(c) else 0) - (z * c[i - 1] if i else 0) for i in range(len(c) + 1)]
    r = [int(mp.nint(v.real)) for v in c]; assert all(near(v, w) for v, w in zip(c, r)); return r
assert Phi(9) == [1, 0, 0, 1, 0, 0, 1] and Phi(6) == [1, -1, 1] and Phi(12) == [1, 0, -1, 0, 1] and Phi(15) == [1, -1, 0, 1, -1, 1, 0, -1, 1]; V["c-cyc"] = "B"
V["e-chmmc10"] = len({Fr(k, n) % 1 for n in range(1, 11) for k in range(n)})
b = [0] * 1081; b[0] = 1                                # Phi_2025 as the power series of prod (1 - x^d)^mu(2025/d)
for d, m in ((2025, 1), (675, -1), (405, -1), (135, 1)):
    for i in (range(1080, d - 1, -1) if m == 1 else range(d, 1081)): b[i] += -b[i - d] if m == 1 else b[i - d]
V["p-pumac25"] = sum(i for i, c in enumerate(b) if c); assert sum(1 for k in range(2025) if gcd(k, 2025) == 1) == 1080 and b[1080] == 1
def fsize(n):                                           # log |f(n)| from the definition
    t = [mp.log(2 * abs(mp.sinpi(mp.mpf(k) / n))) if k else 0 for k in range(n)]; cnt = [0] * n; bad = [j for j in range(n) if gcd(j, n) != 1]
    for i in range(n):
        if gcd(i, n) == 1:
            for j in bad: cnt[(i - j) % n] += 1
    return sum(c * v for c, v in zip(cnt, t))
assert near(fsize(6), mp.log(12)); assert near(fsize(2024), 880 * mp.log(2) + 88 * mp.log(11) + 40 * mp.log(23), mp.mpf(10) ** -40); V["h-pumac24"] = 880 + 88 + 40
finish("algebra-3/A3.9", V, LETTER)
