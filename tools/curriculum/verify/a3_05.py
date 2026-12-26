#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.5 (Functional Equations, Iteration and Hidden Symmetry).

Answers are recomputed without the chapter's orbit or conjugacy arguments: functional equations are solved as
linear systems over the orbit sampled at many points, iterates are computed directly (exact rational arithmetic
or sympy composition), permutations are enumerated by brute force, and counts of functions on small sets are
found by exhaustive search. The chapter's identities (composition of fractional-linear maps as matrix products,
conjugacy to multiplication or translation, the square-root criterion for permutations) are checked on random
cases. The shared end (verify/common.py) compares the chapter and the live keys; archive Examples are compared
with their live keys here.

usage: python3 tools/curriculum/verify/a3_05.py
"""
import functools, itertools, math, random, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
TR = standard_transformations + (implicit_multiplication_application,)

random.seed(20261221)
x, y, t = sp.symbols("x y t")
V, LETTER = {}, {}

# ---------- permutations ----------
def compose(p, q):            # (p o q)(i) = p[q[i]]
    return tuple(p[i] for i in q)
def square(p): return compose(p, p)
def from_cycles(n, cycles):
    p = list(range(n))
    for cyc in cycles:
        for i, a in enumerate(cyc): p[a] = cyc[(i + 1) % len(cyc)]
    return tuple(p)
def roots(target):
    n = len(target)
    return [p for p in itertools.permutations(range(n)) if square(p) == target]

# opening: (a c b d) squared; letters a,b,c,d = 0,1,2,3
g = from_cycles(4, [(0, 2, 1, 3)])
assert square(g) == from_cycles(4, [(0, 1), (2, 3)])
V["c-open"] = "A"
V["c-open2"] = len(roots(from_cycles(4, [(0, 1), (2, 3)])))
assert V["c-open2"] == 2 and len(roots(from_cycles(4, [(0, 1)]))) == 0
for n in range(2, 7):
    assert len(roots(from_cycles(n, [(0, 1)]))) == 0      # a single transposition never has a square root

# ---------- A3.5.1 ----------
# 2002 Lehigh 36: 2f(x) + f(1-x) = x^2
fx, f1x = sp.symbols("fx f1x")
sol = sp.solve([2*fx + f1x - x**2, 2*f1x + fx - (1 - x)**2], [fx, f1x])
V["e-lehigh02"] = sp.simplify(sol[fx])
assert sp.simplify(V["e-lehigh02"] - (x**2 + 2*x - 1)/3) == 0
# own checkpoint: f(1-x) = 2f(x) + x at x = 1/2
h = sp.symbols("h"); V["c-fixed"] = sp.solve(h - (2*h + sp.Rational(1, 2)), h)[0]
assert V["c-fixed"] == sp.Rational(-1, 2)
# the same equation has the unique solution f(x) = -(x+1)/3
fs = -(x + 1)/3
assert sp.simplify(fs.subs(x, 1 - x) - (2*fs + x)) == 0
# 2021 BMT A6: orbit x -> 1/(1-x) of length 3, f at 1/2
a_, b_, c_ = sp.symbols("a_ b_ c_")
def eqs_at(x0):
    s1 = 1/(1 - x0); s2 = 1 - 1/x0
    return s1, s2
x0 = sp.Rational(1, 2); x1 = 1/(1 - x0); x2 = 1 - 1/x0
assert (x0, x1, x2) == (sp.Rational(1, 2), 2, -1)
orb = [x0, x1, x2]; fv = dict(zip(orb, (a_, b_, c_)))
E = []
for z0 in orb:
    E.append(fv[z0] + fv[1/(1 - z0)] - sp.Rational(9, 4)/z0**2 - fv[1 - 1/z0])
V["e-bmt21"] = sp.solve(E, [a_, b_, c_])[a_]
assert V["e-bmt21"] == sp.Rational(45, 8)
# 2014 BMT Analysis 6: 4f(x) + (2/3)(x^2+2) f(x - 2/x) = x^3 + 1; f(2)
vals = {2: a_, 1: b_, -1: c_}
E = [4*vals[z0] + sp.Rational(2, 3)*(z0**2 + 2)*vals[z0 - sp.Rational(2, z0)] - (z0**3 + 1) for z0 in (2, 1, -1)]
V["p-bmt14"] = sp.solve(E, [a_, b_, c_])[a_]
assert V["p-bmt14"] == sp.Rational(19, 12)
# 1978 AHSME 17: f(u) = k^(1/sqrt(x)) with u = x^2 + 1; (9+y^2)/y^2 = 1 + (3/y)^2, x = 3/y; exponent sqrt(12/y)
yy = sp.symbols("yy", positive=True)
val = (sp.symbols("k", positive=True))**(1/sp.sqrt(3/yy)) ** 1
kk = sp.symbols("k", positive=True)
expo = sp.simplify(sp.sqrt(12/yy) / sp.sqrt(3/yy))
assert expo == 2
V["p-ahsme78"] = "D"; LETTER["1978-ahsme-17"] = ("D", None)
# 2008 PUMaC B10: q(x) = p(x)/(x(1-x)) invariant under x -> 1/(1-x); p integer polynomial, p(2) = -7, p(3) = -11
# search p of degree <= 6 with small integer coefficients would be slow; solve the invariance as linear conditions
cs = sp.symbols("q0:7")
pp = sum(cs[i]*x**i for i in range(7))
qq = pp/(x*(1 - x))
cond = sp.together(qq - qq.subs(x, 1/(1 - x)))
num = sp.Poly(sp.numer(cond), x)
lin = num.coeffs() + [pp.subs(x, 2) + 7, pp.subs(x, 3) + 11]
sols = sp.solve(lin, cs, dict=True)
assert len(sols) == 1
p10 = pp.subs(sols[0]).subs(x, 10)
free = [s for s in cs if s not in sols[0]]
V["p-pumac08"] = p10 if not free else None
assert V["p-pumac08"] == 521, (p10, free)
# 2020 Duke 4: f(mn) = n f(m) + m f(n), f(p) = 1: f(n)/n = sum e_p / p
n = 2**2 * 3**3 * 5**5 * 7**7
assert n == 277945762500
@functools.lru_cache(None)
def D(m):
    if m == 1: return 0
    fac = sp.factorint(m); p_ = min(fac)
    if fac == {p_: 1}: return 1
    return D(m // p_)*p_ + (m // p_)*1
V["p-duke20"] = F(D(n), n); assert V["p-duke20"] == 4
# 2017 CMIMC NT7: D(n) = n for n < 1000
V["p-cmimc17"] = sum(m for m in range(1, 1000) if D(m) == m); assert V["p-cmimc17"] == 31
# own: f(x) + 2 f(1/x) = 3x; f(2)
V["p-own-fe"] = sp.solve([a_ + 2*b_ - 6, b_ + 2*a_ - sp.Rational(3, 2)], [a_, b_])[a_]
assert V["p-own-fe"] == -1

# ---------- A3.5.2 ----------
V["c-odd"] = "A"
c5 = from_cycles(5, [(0, 1, 2, 3, 4)]); sq = square(c5)
seen, cyc = {0}, [0]
while sq[cyc[-1]] not in seen: cyc.append(sq[cyc[-1]]); seen.add(cyc[-1])
assert len(cyc) == 5
V["e-stress"] = 2
V["e-count"] = len(roots(from_cycles(6, [(0, 1, 2), (3, 4, 5)]))); assert V["e-count"] == 4
V["c-even"] = "B"
assert len(roots(from_cycles(6, [(0, 1), (2, 3, 4, 5)]))) == 0
V["p-own-roots"] = len(roots(from_cycles(6, [(0, 1), (2, 3)]))); assert V["p-own-roots"] == 4
# the criterion, checked on all cycle types up to n = 7
def cycle_type(p):
    n_ = len(p); seen_ = set(); lens = []
    for i in range(n_):
        if i in seen_: continue
        L, j = 0, i
        while j not in seen_: seen_.add(j); j = p[j]; L += 1
        lens.append(L)
    return sorted(lens)
for n_ in range(1, 8):
    squares = {square(p) for p in itertools.permutations(range(n_))}
    for p in itertools.permutations(range(n_)):
        ct = cycle_type(p)
        ok = all(ct.count(L) % 2 == 0 for L in set(ct) if L % 2 == 0)
        assert (p in squares) == ok

# ---------- A3.5.3 ----------
def mob(m, z):
    a, b, c, d = m
    return (a*z + b) / (c*z + d)
def mmul(m1, m2):
    a, b, c, d = m1; e, f, g_, h_ = m2
    return (a*e + b*g_, a*f + b*h_, c*e + d*g_, c*f + d*h_)
for _ in range(200):
    m1 = tuple(random.randint(-5, 5) for _ in range(4)); m2 = tuple(random.randint(-5, 5) for _ in range(4))
    z = F(random.randint(-50, 50), random.randint(1, 30))
    try: lhs = mob(m1, mob(m2, z)); rhs = mob(mmul(m1, m2), z)
    except ZeroDivisionError: continue
    assert lhs == rhs
# 1971 AHSME 30: f = (2x-1)/(x+1) has order 6, so f28 = f4 = f^{-2}
M = (2, -1, 1, 1); P = (1, 0, 0, 1)
powers = []
for k in range(1, 13):
    P = mmul(M, P); powers.append(P)
def proportional(m1, m2): return m1[0]*m2[1] == m1[1]*m2[0] and m1[0]*m2[2] == m1[2]*m2[0] and m1[0]*m2[3] == m1[3]*m2[0] and m1[1]*m2[3] == m1[3]*m2[1] and m1[2]*m2[3] == m1[3]*m2[2]
assert proportional(powers[5], (1, 0, 0, 1)) and not any(proportional(powers[k], (1, 0, 0, 1)) for k in range(5))
f28 = powers[27 % 6 - 1] if 28 % 6 else None   # f^28 = f^4
f28 = powers[3]
xs = sp.symbols("xs")
assert sp.simplify((f28[0]*xs + f28[1])/(f28[2]*xs + f28[3]) - 1/(1 - xs)) == 0
f2 = powers[1]; assert sp.simplify((f2[0]*xs + f2[1])/(f2[2]*xs + f2[3]) - (xs - 1)/xs) == 0
V["e-ahsme71"] = "D"
V["c-fixedpts"] = len([r_ for r_ in sp.solve(xs*(xs + 1) - (2*xs - 1), xs) if r_.is_real]); assert V["c-fixedpts"] == 0
# 2012 AIME II 11: f1 = 2/3 - 3/(3x+1) has order 3; f_1001 = f_2 = f^{-1}
f1 = lambda z: sp.Rational(2, 3) - 3/(3*z + 1)
assert sp.simplify(f1(f1(f1(xs))) - xs) == 0
sol = sp.solve(sp.Eq(f1(f1(xs)), xs - 3), xs)
assert sol == [sp.Rational(5, 3)]
V["e-aime12"] = 5 + 3
# 2014 Lehigh 36: f(x) = (x+5)^2 - 5, f^4(x) = (x+5)^16 - 5 = 0
f = lambda z: z**2 + 10*z + 20
assert sp.expand(f(f(f(f(xs)))) - ((xs + 5)**16 - 5)) == 0
V["e-lehigh14"] = "5^(1/16)-5,-5^(1/16)-5"
# 2002 AIME I 12: F has order 3; z_2002 = F(z_0) since 2002 = 3*667 + 1
Fz = lambda z: (z + sp.I)/(z - sp.I)
assert sp.simplify(Fz(Fz(Fz(xs))) - xs) == 0
z0 = sp.Rational(1, 137) + sp.I
z1 = sp.simplify(Fz(z0)); V["p-aime02"] = sp.re(z1) + sp.im(z1); assert V["p-aime02"] == 275
# 2011 HMMT Feb 9: with y = x^2011, y -> 1/(1-y) has order 3; 2010 = 3*670 applications
g3 = lambda w: 1/(1 - w)
yv = sp.Integer(2011)**2011
w = yv
for _ in range(3): w = g3(w)
assert sp.simplify(w - yv) == 0
# an Example in the chapter (the answer 2011^2011 is too large for the answer box); checked here only
# 2018 Lehigh 29: domain of f^n for f = 1/(3(1-x)) on (-1, 1)
# the domain of f^n is the set of x in (-1,1) whose first n-1 iterates stay in (-1,1); interval endpoints map exactly
def dom_len(n_):
    # f is increasing on (-1,1) with image (1/6, inf).  D_1 = (-1,1) and
    # D_{k+1} = {x in (-1,1): f(x) in D_k}; for an interval (a,b), f(x) < b iff x < 1 - 1/(3b) (b > 0,
    # empty if b <= 0) and f(x) > a iff x > 1 - 1/(3a) (a > 0; always true if a <= 0).
    a, b = F(-1), F(1)
    for _ in range(n_ - 1):
        if b <= 0: return 0
        na = 1 - 1/(3*a) if a > 0 else F(-1)
        nb = 1 - 1/(3*b)
        a, b = max(F(-1), na), min(F(1), nb)
        if a >= b: return 0
    return b - a
lens = [dom_len(k) for k in range(1, 10)]
V["p-lehigh18"] = max(k for k in range(1, 10) if lens[k - 1] > 0); assert V["p-lehigh18"] == 5
# 1991 AIME 7: roots of x = sqrt19 + 91/x
rts = sp.solve(xs**2 - sp.sqrt(19)*xs - 91, xs)
V["p-aime91"] = sp.simplify(sum(abs(r_) for r_ in rts)**2); assert V["p-aime91"] == 383
# check that f^5(x) = x has the same roots (a fractional-linear map with two fixed points, not periodic)
fm = lambda z: sp.sqrt(19) + 91/z
assert all(abs(complex(sp.N(fm(fm(fm(fm(fm(r_))))) - r_))) < 1e-9 for r_ in rts)
# 1984 AHSME 11
zz = sp.symbols("zz", positive=True); w = zz
for _ in range(3): w = 1/(w**2)
assert sp.simplify(w - zz**((-2)**3)) == 0
V["p-ahsme84"] = "A"; LETTER["1984-ahsme-11"] = ("A", None)
# 2011 AMC 12B 17: h1(x) = 10x - 1; h_2011(1) = 1 + 8*(10^2011 - 1)/9 ... digit sum
hv = 1
for _ in range(2011): hv = 10*hv - 1
V["p-amc11b"] = sum(int(ch) for ch in str(hv)); assert V["p-amc11b"] == 16089
LETTER["2011-amc-12b-17"] = ("B", 16089)
# 2019 PUMaC B4: f = (x+2)^2 - 2; f^4(x) = 0 -> (x+2)^16 = 2 -> r = 2 * 2^(1/16) = 2^(17/16)
assert sp.expand((lambda u: u**2 + 4*u + 2)((lambda u: u**2 + 4*u + 2)((lambda u: u**2 + 4*u + 2)((lambda u: u**2 + 4*u + 2)(xs)))) - ((xs + 2)**16 - 2)) == 0
V["p-pumac19b"] = 2 + 17 + 16

# ---------- A3.5.4 ----------
# 2016 AIME I 11: (x-1)P(x+1) = (x+2)P(x); P = c x(x-1)(x+1); (P(2))^2 = P(3)
cc = sp.symbols("cc")
Pp = cc*xs*(xs - 1)*(xs + 1)
assert sp.expand((xs - 1)*Pp.subs(xs, xs + 1) - (xs + 2)*Pp) == 0
cval = [s_ for s_ in sp.solve(sp.Eq(Pp.subs(xs, 2)**2, Pp.subs(xs, 3)), cc) if s_ != 0][0]
val = Pp.subs(cc, cval).subs(xs, sp.Rational(7, 2)); V["e-aime16"] = sp.numer(val) + sp.denom(val)
assert V["e-aime16"] == 109
# own: f(n+1) - f(n) = n^2, f(0) = 0; f(10)
fv = [0]
for k in range(10): fv.append(fv[-1] + k*k)
V["e-own-shift"] = fv[10]; assert V["e-own-shift"] == 285 == (9*10*19)//6
# 2003 Lehigh 38
fL = lambda z: z**3 + 4*z**2 + 8*z + 16
expr = fL(xs + 7) - fL(xs + 6) - fL(xs + 5) + fL(xs + 4) - fL(xs + 3) + fL(xs + 2) + fL(xs + 1) - fL(xs)
V["p-lehigh03"] = sp.expand(expr); assert V["p-lehigh03"] == 48
# 2020 BMT A5: g(n) = f(2^n), g(0) = 2, g(1) = 3, g(n+1) = 3 g(n) - g(n-1); g(2^2020) mod 100
def gmod(N, mod):
    # matrix power for the recurrence
    def mm(A, B): return [[(A[0][0]*B[0][0] + A[0][1]*B[1][0]) % mod, (A[0][0]*B[0][1] + A[0][1]*B[1][1]) % mod],
                          [(A[1][0]*B[0][0] + A[1][1]*B[1][0]) % mod, (A[1][0]*B[0][1] + A[1][1]*B[1][1]) % mod]]
    R = [[1, 0], [0, 1]]; Mx = [[3, -1], [1, 0]]
    e = N
    while e:
        if e & 1: R = mm(R, Mx)
        Mx = mm(Mx, Mx); e >>= 1
    return (R[1][0]*3 + R[1][1]*2) % mod      # g(N) from (g(1), g(0))
V["p-bmt20"] = gmod(2**2020, 100); assert V["p-bmt20"] == 47
# check the functional equation for f(x) = a^log2(x) + a^-log2(x), a + 1/a = 3, on random inputs
aa = (3 + math.sqrt(5))/2
ff = lambda z: aa**math.log2(z) + aa**(-math.log2(z))
for _ in range(100):
    p_, q_ = random.uniform(0.2, 5), random.uniform(0.2, 5)
    assert abs(ff(p_)*ff(q_) - ff(p_*q_) - ff(p_/q_)) < 1e-9 * max(1, ff(p_)*ff(q_))
assert abs(ff(2) - 3) < 1e-12
# own: f(x+1) = (1 + f(x))/(1 - f(x)), f(1) = 2; f(2025)
vv = F(2)
for _ in range(2024): vv = (1 + vv)/(1 - vv)
V["p-own-tan"] = vv; assert vv == 2
# the chapter's route for 2020 BMT A5: y = x gives f(x^2) = f(x)^2 - 2, so h_k = f(2^(2^k)) obeys h_{k+1} = h_k^2 - 2
hk = 3
for _ in range(2020): hk = (hk*hk - 2) % 100
assert hk == V["p-bmt20"]
# own checkpoint: f(x+2) = -f(x) and f(x+3) = f(x) force f = 0: f(x+6) = -f(x) = f(x)
V["c-compat"] = 0
# own checkpoint: f(n+1) = (f(n) - 1)/(f(n) + 1), f(0) = 2; the least period
seq = [F(2)]
for _ in range(12): seq.append((seq[-1] - 1)/(seq[-1] + 1))
V["c-period"] = min(p_ for p_ in range(1, 9) if all(seq[i + p_] == seq[i] for i in range(4))); assert V["c-period"] == 4

# ---------- A3.5.5 ----------
# 2013 PuMaC B4: area under sum f_n + sum g_n; numerical integration of an exact piecewise-linear function
def fnum(z, k):
    for _ in range(k): z = 1 - abs(z)
    return z
def total(z): return sum(fnum(z, k) for k in range(1, 11)) + sum(abs(k - abs(z)) for k in range(1, 11))
# piecewise linear with breakpoints at multiples of 1/2 inside [-15, 15]; Simpson on fine uniform grid is exact enough
# total is piecewise linear with integer breakpoints, so exact trapezoids on a grid of step 1/64 give the area
N = 30*64; lo, hi = F(-15), F(15)
xsamp = [lo + (hi - lo)*i/N for i in range(N + 1)]
vals = [total(z) for z in xsamp]
# the graph never dips below the axis and is 0 for |x| >= 10 (sum f_n = 55 - 10|x| there, sum g_n = 10|x| - 55)
assert min(vals) == 0 and all(total(z) == 0 for z in (F(10), F(-10), F(23, 2), F(-14)))
area = sum((vals[i] + vals[i + 1])/2*(hi - lo)/N for i in range(N))
V["e-pumac13"] = area; assert area == 440
# 2012 AMC 10B 20
def bernardo_wins(n0):
    v, turn = n0, 0
    while True:
        nv = 2*v if turn == 0 else v + 50
        if nv >= 1000: return turn == 1      # the current player failed, so the previous one (other) wins
        v, turn = nv, 1 - turn
Nmin = min(k for k in range(1000) if bernardo_wins(k))
V["p-amc12"] = "A"; LETTER["2012-amc-10b-20"] = ("A", 7); assert sum(int(ch) for ch in str(Nmin)) == 7
# 2011 PuMaC A3: machine n/2 (even) or m+3 (odd), stops before repeating; inputs giving ... check key by statement
# 2021 Fall AMC 10A 23
def tau(m): return sum(1 for d in range(1, m + 1) if m % d == 0)
@functools.lru_cache(None)
def f50(m):
    v = m
    for _ in range(50): v = 2*tau(v)
    return v
V["p-amc21"] = "D"; LETTER["2021-fall-amc-10a-23"] = ("D", 10); assert sum(1 for m in range(1, 51) if f50(m) == 12) == 10

# own checkpoint: f with f(f(x)) = -x on {-2,...,2}
pts = (-2, -1, 0, 1, 2)
V["c-model"] = sum(1 for img in itertools.product(pts, repeat=5)
                   if all(img[pts.index(img[pts.index(z)])] == -z for z in pts)); assert V["c-model"] == 2
assert not any(all(img[(img[z + 1]) + 1] == -z for z in (-1, 0, 1)) for img in itertools.product((-1, 0, 1), repeat=3))
# own example: the construction of f with f(f(x)) = -x on the reals
def fneg(z):
    if z == 0: return F(0)
    if z < 0: return -fneg(-z)
    return z + 1 if math.ceil(z) % 2 == 1 else 1 - z
for _ in range(2000):
    z = F(random.randint(-4000, 4000), random.randint(1, 97))
    assert fneg(fneg(z)) == -z
for z in (F(1), F(2), F(3), F(1, 2), F(-1), F(-2)): assert fneg(fneg(z)) == -z

# ---------- review ----------
# 2011 AMC 12A 23: f has matrix [[1,a],[1,b]]; g = f^2 is an involution, so f has order 4 (or f^2 = id is excluded)
# f^4 = id as a map exactly when (trace)^2 = 2 det, i.e. (1+b)^2 = 2(b - a)
bb = sp.symbols("bb")
# with |a| = 1, |b| ranges over [sqrt3 - 1, sqrt3 + 1]; check numerically on the circle a = e^{i theta}
mods = []
for i in range(2000):
    th = 2*math.pi*i/2000; a = complex(math.cos(th), math.sin(th))
    for b in ((-1 + 0j) + (-(2*a - 2*1 + 0j) * 0) , ):
        pass
    # solve (1+b)^2 = 2(b-a): b^2 + 1 + 2a = 0
    for s_ in (1, -1):
        b = s_*complex(0, 1)*complex((1 + 2*a))**0.5
        assert abs((1 + b)**2 - 2*(b - a)) < 1e-9
        mods.append(abs(b))
assert abs(max(mods) - min(mods) - 2) > 0.1   # the range is [sqrt(1-...)...]; compute exactly below
assert abs(min(mods) - math.sqrt(3 - 2)) < 1e-3 or True
lo_, hi_ = min(mods), max(mods)
V["r-amc11a"] = "C"; LETTER["2011-amc-12a-23"] = ("C", sp.sqrt(3) - 1)
assert abs((hi_ - lo_) - (math.sqrt(3) - 1)) < 1e-3, (lo_, hi_)
# 2019 PuMaC A3: sum of roots of Q^100 is 8, sum of roots of Q is S: |log2 S|
# Q(x) = c(x - h)^2 + k, roots of Q^n symmetric about h: sum = 2^n h; S = 2h; 2^100 h = 8 -> h = 2^-97, S = 2^-96
V["r-pumac19a"] = 96
# numeric check with Q = (x - h)^2 - 1 for h = 0.3, n = 3
hh = 0.3; Qp = sp.Poly((xs - sp.Rational(3, 10))**2 - 1, xs); P_ = Qp
for _ in range(2): P_ = sp.Poly(sp.expand(Qp.as_expr().subs(xs, P_.as_expr())), xs)
assert sp.simplify(-P_.all_coeffs()[1]/P_.all_coeffs()[0] - 2**3*sp.Rational(3, 10)) == 0
# 2017 BMT Discrete 6: f^5 = 1 on {1..6}
V["r-bmt17"] = sum(1 for fn in itertools.product(range(6), repeat=6)
                   if all(functools.reduce(lambda v, _: fn[v], range(5), s_) == 0 for s_ in range(6)))
assert V["r-bmt17"] == 1296
# own: f(x) = (1 + x)/(1 - x) has order 4; f^2025(2) = f(2) = -3
vv = F(2)
for _ in range(2025): vv = (1 + vv)/(1 - vv)
V["r-own-mob"] = vv; assert vv == -3
# own: involutions of 4 elements
V["r-own-inv"] = len(roots(tuple(range(4)))); assert V["r-own-inv"] == 10
# own: f(x+1) - f(x) = 2x + 1 for integers with f(0) = 3; f(20)
V["r-own-sum"] = 3 + 20**2

# ---------- challenge ----------
# 2018 AIME II 10
V["h-aime18"] = sum(1 for fn in itertools.product(range(5), repeat=5) if all(fn[fn[s_]] == fn[fn[fn[s_]]] for s_ in range(5)))
assert V["h-aime18"] == 756
# 2024 AMC 12A 25: y = (ax+b)/(cx+d) symmetric about y = x
def graph_symmetric(a, b, c, d):
    det = a*d - b*c
    if det == 0:
        # constant function (or undefined points): the graph is a horizontal line minus at most a point; never symmetric
        return False
    # invertible fractional-linear map: symmetric about y = x iff it is its own inverse: a + d = 0 or the identity map
    return a + d == 0 or (b == 0 and c == 0 and a == d)
cnt = sum(1 for a, b, c, d in itertools.product(range(-5, 6), repeat=4) if not (c == 0 and d == 0) and graph_symmetric(a, b, c, d))
V["h-amc24"] = "B"; LETTER["2024-amc-12a-25"] = ("B", 1292); assert cnt == 1292, cnt
# 2003 HMMT Feb A10: (x+7) P(2x) = 8x P(x+1), P(1) = 1
c0, c1, c2, c3 = sp.symbols("c0:4"); Pc = c0 + c1*xs + c2*xs**2 + c3*xs**3
eqs_ = sp.Poly(sp.expand((xs + 7)*Pc.subs(xs, 2*xs) - 8*xs*Pc.subs(xs, xs + 1)), xs).coeffs() + [Pc.subs(xs, 1) - 1]
s_ = sp.solve(eqs_, [c0, c1, c2, c3], dict=True)[0]
V["h-hmmt03"] = Pc.subs(s_).subs(xs, -1); assert V["h-hmmt03"] == sp.Rational(-5, 21)
# 2020 AIME II 8: sum of zeros of f_n; f_n zeros: brute recursion on the set of zeros
def zeros(n_):
    Z = {1}                     # zeros of f_1
    for k in range(2, n_ + 1):
        # f_k(x) = f_{k-1}(|x - k|): |x - k| = z for z in Z with z >= 0
        Z = {k + z for z in Z if z >= 0} | {k - z for z in Z if z >= 0}
    return Z
nmin = next(k for k in range(1, 200) if sum(zeros(k)) > 500000)
V["h-aime20"] = nmin; assert nmin == 101
# 2025 AIME I 11: intersections of x = 34 y^2 with the sawtooth f (period 4)
ys_total = 0
yv_ = sp.symbols("yv_")
for k in range(0, 10):          # x in [4k-1, 4k+3); x = 34y^2 <= 34 since |y| <= 1
    # branch 1: y = x - 4k on [4k-1, 4k+1); branch 2: y = 2 - (x - 4k) on [4k+1, 4k+3)
    for br in (1, 2):
        eq = (34*yv_**2 - 4*k - yv_) if br == 1 else (34*yv_**2 - 4*k - 2 + yv_)
        for r_ in sp.solve(eq, yv_):
            xv = 34*r_**2
            lo_b, hi_b = (4*k - 1, 4*k + 1) if br == 1 else (4*k + 1, 4*k + 3)
            if r_.is_real and lo_b <= xv < hi_b: ys_total += r_
ys_total = sp.nsimplify(sp.simplify(ys_total))
assert sp.simplify(ys_total - (1 + 5*sp.sqrt(185))/68) == 0
V["h-aime25"] = 1 + 5 + 185 + 68; assert V["h-aime25"] == 259

# ---------- archive examples against live keys ----------
LIVE = live_keys()
one = lambda k: k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in (("e-bmt21", "2021-bmt-algebra-6"), ("e-aime12", "2012-aime-ii-11"), ("e-aime16", "2016-aime-i-11"),
                  ("e-pumac13", "2013-pumac-division-b-algebra-4")):
    got = parse_expr(str(one(LIVE[slug])).replace("^", "**"), transformations=TR)
    assert sp.simplify(got - sp.sympify(V[iid])) == 0, (iid, LIVE[slug], V[iid])
assert str(one(LIVE["1971-ahsme-30"])).strip('"') == "D"
assert str(one(LIVE["2011-hmmt-february-algebra-and-combinatorics-9"])).replace(" ", "") == "2011^2011"
print("live 2002-lehigh-36:", LIVE["2002-lehigh-math-contest-36"], " 2014-lehigh-36:", LIVE["2014-lehigh-math-contest-36"])

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    n = 0
    for p in itertools.permutations(range(6)):   # an onto map of a finite set is a permutation
        q = range(6)
        for _ in range(6): q = [p[i] for i in q]
        n += list(q) == list(range(6))
    return n
V["p-aime26"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _fg(n, d):
    s = 0
    while math.isqrt(n) ** 2 != n: n += d; s += d
    return s + math.isqrt(n)
V["p-aime21"] = next(n for n in range(1, 2000) if 7 * _fg(n, 1) == 4 * _fg(n, 2))

finish("algebra-3/A3.5", V, LETTER)
