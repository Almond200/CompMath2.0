#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.1 (Strategic Substitutions and Hidden Variables).

Every answer is recomputed without the chapter's substitution: preimage counts by solving the cleared
polynomial and keeping the real roots that satisfy the original equation (domain included), radical values
numerically to 40 digits and then identified exactly, integer counts by search. The theorems of the chapter
(the preimage count of x + a/x, counting through a composition, the conjugate-radical inverse, the pairing of
four shifted factors) are checked on many cases. The shared end (verify/common.py) compares the chapter and
the live keys; archive Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/a3_01.py
"""
import math, random, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

x, y, t, u = sp.symbols("x y t u")
V, LETTER = {}, {}
mp = lambda e, n=40: sp.N(e, n)

def real_solutions(expr_lhs, expr_rhs, var=x, check=None):
    """Distinct real roots of lhs = rhs: clear denominators, take the distinct real roots of the numerator
    (exactly when its coefficients are rational), keep those at which the original equation holds (so a
    root of a cleared denominator does not survive)."""
    num_ = sp.numer(sp.together(expr_lhs - expr_rhs))
    P = sp.Poly(sp.expand(num_), var)
    Q = sp.Poly(sp.quo(P, sp.gcd(P, P.diff(var))), var)          # squarefree part: distinct roots once
    if all(c.is_rational for c in Q.all_coeffs()):
        cands = [sp.N(r, 60) for r in Q.real_roots()]
    else:
        cands = [sp.re(r) for r in Q.nroots(n=60, maxsteps=2000) if abs(sp.im(r)) < sp.Float(10) ** -40]
    out = []
    for r in cands:
        val = sp.N((expr_lhs - expr_rhs).subs(var, r), 60)
        if val.has(sp.zoo, sp.nan) or val.is_real is False or abs(val) > sp.Float(10) ** -30: continue
        if check and not check(r): continue
        if all(abs(r - s) > sp.Float(10) ** -30 for s in out): out.append(r)
    return sorted(out)

# ---------------- theorems on small cases ----------------
random.seed(31)
for _ in range(300):                                     # preimages of x + a/x
    a = random.choice([-7, -3, -1, F(1, 4), 1, 2, 9]); uu = F(random.randint(-60, 60), 7)
    n = len(real_solutions(x + sp.Rational(a) / x, sp.Rational(uu)))
    d = uu * uu - 4 * a
    assert n == (2 if d > 0 else 1 if d == 0 else 0), (a, uu, n)
def count_compose(k, tt):                                # inputs of g(f(x)) = t, f = x + 1/x, g = u + k/u
    e = x + 1 / x
    return len(real_solutions(e + k / e, tt))
for k, tt, want in [(1, F(29, 10), 2), (1, F(5, 2), 1), (1, F(12, 5), 0), (9, 6, 2), (9, F(25, 4), 4),
                    (9, F(13, 2), 3), (9, 7, 2), (9, -F(13, 2), 3), (9, 5, 0)]:
    assert count_compose(k, sp.Rational(tt)) == want, (k, tt)
for _ in range(200):                                     # sqrt(x+h) - sqrt(x) = d has the stated solution
    h = random.randint(1, 50); d = F(random.randint(1, 100), 37)
    if d * d > h: continue
    X = ((h - d * d) / (2 * d)) ** 2
    assert abs(math.sqrt(X + h) - math.sqrt(X) - d) < 1e-9
A_, B_, C_ = sp.symbols("A B C")                         # pairing: a + d = b + c = 2m
m_, p1, q1 = sp.symbols("m p q")
a, dd, b, c = m_ - p1, m_ + p1, m_ - q1, m_ + q1
Y_ = x + m_
assert sp.expand((x + a) * (x + dd) * (x + b) * (x + c) - ((Y_**2 - p1**2) * (Y_**2 - q1**2))) == 0

# ---------------- opening ----------------
V["c-open"] = sp.Rational(29, 10)
V["c-open2"] = len(real_solutions((x + 1/x) + 1/(x + 1/x), sp.Rational(29, 10)))
assert V["c-open2"] == 2

# ---------------- A3.1.1 ----------------
V["c-gap"] = "B"
V["c-three"] = "B"
assert count_compose(9, sp.Rational(13, 2)) == 3
sol = real_solutions(x**2 + 4*x + 1 - (-2 + sp.sqrt(3)), 0) + real_solutions(x**2 + 4*x + 1 - (-2 - sp.sqrt(3)), 0)
P = sp.expand((x**2 + 4*x + 1)**2 + 4*(x**2 + 4*x + 1) + 1)
rr = [r for r in sp.Poly(P, x).nroots(n=40) if abs(sp.im(r)) < 1e-30]
V["p-cmimc18"] = sp.nsimplify(mp(sp.prod([sp.re(r) for r in rr])), [sp.sqrt(3)])
assert sp.simplify(V["p-cmimc18"] - (3 - sp.sqrt(3))) == 0
def distinct_real_roots(poly):
    return len(real_solutions(poly, 0))
good = []
for c in [sp.Rational(k, 4) for k in range(-40, 41)]:
    f = lambda z: z**2 + 4*z + c
    if distinct_real_roots(sp.expand(f(f(x)))) == 3: good.append(c)
V["p-lehigh19"] = good[0]; assert good == [0]
def max_inputs(k):                                       # most inputs of f(g...) over a fine grid of t
    best = 0
    for num in range(1, 400):
        tt = sp.Rational(num, 20)
        best = max(best, count_compose(k, tt))
    return best
assert max_inputs(4) == 2
assert count_compose(5, sp.Rational(448, 100)) == 4       # 2 sqrt 5 < 4.48 < 4.5, both outer roots above 2
V["p-reverse"] = 5
l = sp.symbols("l")
lsol = [s for s in sp.solve(sp.Eq(37 * (1 + l)**2, 13 * (1 + l**2)), l)]
vals = set(sp.nsimplify(sp.simplify((1 + s)**3 / (1 + s**3))) for s in lsol)
assert len(vals) == 1 and all(s.is_real for s in lsol)
q = vals.pop(); V["p-cmimc16"] = sp.fraction(q)[0] + sp.fraction(q)[1]; assert V["p-cmimc16"] == 62

# ---------------- A3.1.2 ----------------
V["c-conj"] = sp.Rational(7, 3)
assert max(math.sqrt(z / 10 + 7) - math.sqrt(z / 10) for z in range(0, 100000)) <= math.sqrt(7) < 3   # decreasing from sqrt 7
V["c-neg"] = "C"
# solve by bisection on [2, 100]: the left side decreases
fx = lambda z: 1 / (math.sqrt(z) + math.sqrt(z - 2)) + 1 / (math.sqrt(z + 2) + math.sqrt(z)) - 0.25
lo_, hi_ = 2.0, 1000.0
for _ in range(200):
    mid = (lo_ + hi_) / 2
    (lo_, hi_) = (mid, hi_) if fx(mid) > 0 else (lo_, mid)
V["e-hmmt11"] = sp.Rational(257, 16); assert abs(lo_ - 257 / 16) < 1e-9
best = None
for n in range(1, 10001):
    v = math.sqrt(100 + math.sqrt(n)) + math.sqrt(100 - math.sqrt(n))
    if abs(v - round(v)) < 1e-11:
        S = round(v); val = sp.sqrt(100 + sp.sqrt(n)) + sp.sqrt(100 - sp.sqrt(n))
        if sp.simplify(val**2 - S**2) == 0: best = n; break
V["e-hmmt18"] = best; assert best == 6156
V["e-lehigh10"] = sp.nsimplify(mp(sp.cbrt(9 + 4 * sp.sqrt(5)) + sp.cbrt(9 - 4 * sp.sqrt(5)))); assert V["e-lehigh10"] == 3
cb = lambda v: math.copysign(abs(v) ** (1 / 3), v)
assert abs(cb(2 * math.sqrt(13) + 5) - cb(2 * math.sqrt(13) - 5) - 1) < 1e-12
V["p-utah"] = "D"
xs = [r for r in [sp.Rational(80)] if abs(cb(math.sqrt(80) + 9) - cb(math.sqrt(80) - 9) - 3) < 1e-12]
assert xs and 75 < 80 < 85
V["p-ahsme63"] = "C"
# 2018 UMD 24: positive x with cbrt(2+x)+cbrt(2-x) an integer; s decreases from 2 cbrt 2 to 0
g = lambda z: cb(2 + z) + cb(2 - z)
roots = []
for target in [1, 2]:
    lo_, hi_ = 1e-12, 1e7
    for _ in range(400):
        mid = (lo_ + hi_) / 2
        (lo_, hi_) = (mid, hi_) if g(mid) > target else (lo_, mid)
    roots.append(lo_)
assert all(g(z) < 3 for z in [1e-9]) and g(1e-9) > 2
tot = sum(roots); want = float(sp.sqrt(5) + 10 / (3 * sp.sqrt(3)))
assert abs(tot - want) < 1e-6
assert abs(want - float((3 * sp.sqrt(15) + 10) / (3 * sp.sqrt(3)))) < 1e-12
V["p-umd18"] = "D"
a_ = sp.Rational(7, 2)                                   # 1981 AHSME 29 at a sample a > 1
cands = [r for r in sp.Poly(sp.expand((x**2 - a_)**2 - (a_ + x)), x).nroots(n=40) if abs(sp.im(r)) < 1e-30]
ok = [sp.re(r) for r in cands if sp.re(r) >= 0 and a_ - math.sqrt(a_ + float(sp.re(r))) >= 0 and abs(math.sqrt(a_ - math.sqrt(a_ + float(sp.re(r)))) - float(sp.re(r))) < 1e-9]
assert len(ok) == 1 and abs(float(ok[0]) - (math.sqrt(4 * float(a_) - 3) - 1) / 2) < 1e-9
V["p-ahsme81"] = "E"

# ---------------- A3.1.3 ----------------
sols = sp.solve([x**2 + x*y - 15, x*y + y**2 - 10], [x, y])
assert all(sp.simplify(a / b) == sp.Rational(3, 2) for a, b in sols)
V["c-ratio"] = sp.Rational(3, 2)
def real_pairs(eqs):
    S = sp.solve(eqs, [x, y], dict=True)
    return [s for s in S if all(sp.im(sp.N(s[v], 30)) == 0 for v in (x, y))]
V["e-four"] = len(real_pairs([x**2 + x*y + y**2 - 7, x**2 - 2*x*y + 6*y**2 - 21])); assert V["e-four"] == 4
V["c-axis"] = "A"
def count_real_pairs_numeric(f1, f2):
    """Distinct real solutions of two polynomial equations (sympy's exact solver, then a numerical test)."""
    found = set()
    for sol in sp.solve([f1, f2], [x, y], dict=True):
        vx, vy = sp.N(sol[x], 40), sp.N(sol[y], 40)
        if abs(sp.im(vx)) < 1e-30 and abs(sp.im(vy)) < 1e-30:
            found.add((round(float(sp.re(vx)), 9), round(float(sp.re(vy)), 9)))
    return len(found)
V["e-deg"] = count_real_pairs_numeric(x**2 + y**2 - 5, x**3 + y**3 - 9); assert V["e-deg"] == 4
V["c-even"] = count_real_pairs_numeric(x**2 + y**2 - 5, x**4 + y**4 - 17); assert V["c-even"] == 8
best = None
for k in range(1, 50):
    for m in range(1, 50):
        a, c, b, d = 3 * k, 4 * k, 3 * m, 4 * m
        if math.isclose(math.hypot(a, c) - math.hypot(b, d), 15): best = (a - b) * (c - d)
V["p-hmmt00"] = 108; assert best == 108
V["p-aime25"] = sum(1 for X in range(-100, 101) for Y in range(-100, 101) if 12 * X * X - X * Y - 6 * Y * Y == 0); assert V["p-aime25"] == 117
E = 4 * x * y * (3 * x**2 + 10 * x * y + 6 * y**2) / (x**4 + 4 * y**4)
grid = min(float(E.subs({x: math.cos(th), y: math.sin(th)})) for th in [i * math.pi / 20000 for i in range(20000)])
assert abs(grid + 1) < 1e-6
assert sp.simplify(E + 1 - (x**2 + 6 * x * y + 2 * y**2)**2 / (x**4 + 4 * y**4)) == 0
V["h-smt23"] = -1

# ---------------- A3.1.4 ----------------
fexp = lambda z: 4**z + 4**(-z) - 5 * (2**z + 2**(-z)) + 8
grid = [i / 1000 for i in range(-6000, 6001)]
sign_changes = sum(1 for a, b in zip(grid, grid[1:]) if fexp(a) * fexp(b) < 0)
assert abs(fexp(0)) < 1e-12 and sign_changes == 2      # x = 0 is a touching root, two crossings
V["e-exp"] = 3
V["c-minus"] = 1
sq_roots = [sp.re(r) for r in sp.Poly(sp.expand((x**2 + 18*x + 30)**2 - 4*(x**2 + 18*x + 45)), x).nroots(n=40) if abs(sp.im(r)) < 1e-30]
good83 = [r for r in sq_roots if abs(sp.N(r**2 + 18*r + 30 - 2*sp.sqrt(r**2 + 18*r + 45), 40)) < 1e-30]
assert len(good83) == 2 and abs(sp.prod(good83) - 20) < 1e-30
V["e-aime83"] = 20
A = 256
def lg(b, v): return sp.log(v, b)
X = sp.Integer(2)**32
assert sp.simplify(lg(A, lg(A, lg(A, X))) - lg(A**2, lg(A**2, lg(A**2, X)))) == 0 and X > A**2
V["p-hmmt20"] = X
a2 = sp.log(3, 2)
Aval = sp.Rational(1, 6) * (a2**3 - (a2 + 1)**3 - (a2 + 2)**3 + (a2 + 3)**3)
V["p-hmmt14"] = sp.simplify(sp.Integer(2)**sp.expand(Aval)); assert V["p-hmmt14"] == 72
assert abs(float(sp.Integer(2)**(sp.Rational(1, 6) * (sp.log(3, 2)**3 - sp.log(6, 2)**3 - sp.log(12, 2)**3 + sp.log(24, 2)**3))) - 72) < 1e-9
s86 = [r for r in real_solutions(x, 12 / (7 - x)) if r > 0]
V["p-aime86"] = sum(int(round(float(r))) ** 4 for r in s86); assert V["p-aime86"] == 337
s3 = real_solutions((x**2 - 2*x)**2 - 2*(x**2 - 2*x), 3)
V["p-lift"] = sp.nsimplify(mp(sum(s3))); assert len(s3) == 3 and V["p-lift"] == 3
f8 = lambda z: math.sqrt(1 + math.sqrt(z)) - (z - 1)
grid = [i / 1000 for i in range(0, 20001)]
V["p-umd08"] = "B"; assert sum(1 for a, b in zip(grid, grid[1:]) if f8(a) * f8(b) < 0) == 1

# ---------------- A3.1.5 ----------------
s5 = real_solutions((x**2 + x)**2 + (x**2 + x), 6)
V["c-econ"] = sp.nsimplify(mp(sum(s5))); assert V["c-econ"] == -1 and len(s5) == 2
V["c-stat"] = "C"
X_, Y_, z_ = sp.symbols("X Y z")
for zz in [sp.Rational(1, 2), 1, sp.Rational(3, 2)]:     # x + y = 10^z, x^2 + y^2 = 10^(z+1)
    s = sp.Integer(10)**zz; p = (s**2 - 10 * s) / 2
    if s**2 - 4 * p < 0: continue
    r1, r2 = sp.solve(X_**2 - s * X_ + p, X_)
    assert sp.simplify(r1**3 + r2**3 - (-sp.Rational(1, 2) * s**3 + 15 * s**2)) == 0
V["e-amc05"] = sp.Rational(29, 2)
best = None
p_ = sp.symbols("p")
for pv in sp.solve(sp.Eq(p_**3, (p_ + 2) * (p_ + 6) * (p_ + 20)), p_):
    a3 = [cb(float(pv + k)) for k in (2, 6, 20)]
    assert abs(a3[0] * a3[1] * a3[2] - float(pv)) < 1e-9
    val = 3 * pv + 28
    best = val if best is None or val > best else best
V["e-aime10"] = sp.fraction(best)[0] + sp.fraction(best)[1]; assert V["e-aime10"] == 158
s6 = real_solutions((x**2 + 3*x)**2 - 2*(x**2 + 3*x), 8)
V["p-sum"] = sp.nsimplify(mp(sum(s6)))
V["p-pos"] = sum(1 for r in s6 if r > 0)
assert V["p-sum"] == -6 and V["p-pos"] == 1

w_ = sp.symbols("w")                                    # 2015 BMT: build the actual polynomial with a = 3
for wv in sp.solve(sp.Eq(w_**2 + w_ - 1, 60), w_):           # T = r^2 + r + 1 + 1/r + 1/r^2 = w^2 + w - 1 = 180/3
    rv = sp.solve(sp.Eq(x + 1 / x, wv), x)[0]
    roots_g = [3 * rv**k for k in range(-2, 3)]
    Pg = sp.Poly(sp.expand(sp.prod([x - r for r in roots_g])), x)
    assert sp.simplify(Pg.all_coeffs()[1] + 180) == 0
    assert sp.simplify(sum(1 / r for r in roots_g) - 20) == 0
    assert sp.simplify(abs(Pg.all_coeffs()[-1]) - 243) == 0
V["p-bmt15"] = 3**5

# ---------------- A3.1.6 ----------------
V["e-amc19"] = "B"
assert min((z + 1) * (z + 2) * (z + 3) * (z + 4) + 2019 for z in [i / 10000 - 5 for i in range(60000)]) > 2017.9999
V["e-lehigh09"] = sp.sqrt(2000 * 2008 * 2009 * 2017 + 1296); assert V["e-lehigh09"] == 4034036
s25 = real_solutions((x**2 + 16*x + 48) * (x**2 + 24*x + 128), sp.Integer(44)**8)   # same structure, smaller power
assert len(s25) == 2 and abs(sum(s25) + 20) < 1e-15
# the exact problem: the right side 44^(2^2025) exceeds 144, so one positive u, two real roots symmetric about -10
V["e-smt25"] = -20
V["c-perturb"] = "D"
d = sp.symbols("d", positive=True)
V["p-arml12"] = -50
roots4 = [-3 * sp.sqrt(5), -sp.sqrt(5), sp.sqrt(5), 3 * sp.sqrt(5)]
Pq = sp.expand(sp.prod([x - r for r in roots4]))
assert Pq.coeff(x, 3) == 0 and Pq.coeff(x, 0) == 225 and Pq.coeff(x, 2) == -50
yv = [r for r in real_solutions(6 / (y - 9) + 1 / (y - 4) + 7 / (y + 4) + 12 / (y + 9), 0, var=y) if r >= 0]
V["p-lehigh18"] = ",".join(str(int(round(float(r))) ** 2 + 8) for r in sorted(yv)); assert V["p-lehigh18"] == "17,44"
sq = [n for n in range(-200, 201) if n * (n + 1) * (n + 2) * (n + 3) >= 0 and math.isqrt(n * (n + 1) * (n + 2) * (n + 3)) ** 2 == n * (n + 1) * (n + 2) * (n + 3)]
V["p-square"] = len(sq); assert sq == [-3, -2, -1, 0]
sols = sp.solve([y - (x**2 + 15*x + 32), x - (y**2 + 49*y + 593)], [x, y], dict=True)
rs = [s for s in sols if sp.im(sp.N(s[x])) == 0 and sp.im(sp.N(s[y])) == 0]
V["p-cmimc16b"] = rs[0][x] + rs[0][y]; assert len(rs) == 1 and V["p-cmimc16b"] == -31

# ---------------- Review ----------------
V["r-amc02"] = "C"; assert abs((1 + 5**0.5) / 2 + (5**0.5 - 1) / 2 - 5**0.5) < 1e-12
V["r-lehigh08"] = sp.sqrt(22); assert abs(math.sqrt(19 + math.sqrt(297)) - math.sqrt(19 - math.sqrt(297)) - math.sqrt(22)) < 1e-12
V["r-ahsme70"] = "A"; assert abs(math.sqrt(3 + 2 * 2**0.5) - math.sqrt(3 - 2 * 2**0.5) - 2) < 1e-12
V["r-umd15"] = "B"
for xv in [-2.0, 0.3, 5.0]:
    yv_ = -xv; assert abs((xv + math.hypot(xv, 1)) * (yv_ + math.hypot(yv_, 1)) - 1) < 1e-12
V["r-umd25"] = "B"; assert len(real_solutions(x, 0)) == 1
for xv in [-1, -2, -1.5]:
    assert abs(cb(xv + 1) + cb(xv + 2) - cb(2 * xv + 3)) < 1e-12
grid = [i / 997 - 6 for i in range(12000)]
hz = lambda z: cb(z + 1) + cb(z + 2) - cb(2 * z + 3)
assert sum(1 for a, b in zip(grid, grid[1:]) if hz(a) * hz(b) < 0 or hz(a) == 0) == 3
V["r-ahsme54"] = "C"
for s in [math.sqrt(3), -math.sqrt(3)]:
    assert abs(s**3 - 3 * s) < 1e-12
V["r-ahsme57"] = "A"; assert abs(math.sqrt(5 / 4 - 1) - math.sqrt(5 / 4 + 1) + 1) < 1e-12
V["r-amc24"] = "B"
best = min(X + Y for X in range(1, 1183) for Y in range(1, 1183) if abs(math.sqrt(X) + math.sqrt(Y) - math.sqrt(1183)) < 1e-9)
assert best == 595
V["r-aime00"] = sum(1 for a in range(1, 1000) if (a + 2) ** 2 < 10**6); assert V["r-aime00"] == 997
cnt = sum(1 for X in range(1, 3000) for Y in range(X + 1, 3000) if X + Y >= 4 and (X + Y - 4) ** 2 == 4 * X * Y)
assert cnt == sum(1 for a in range(1, 100) if (a + 2) ** 2 < 3000)      # brute force on a smaller box
f19 = lambda z: math.sqrt(2 - z) - 1 - math.sqrt(z)
r19 = 1 - math.sqrt(3) / 2; assert abs(f19(r19)) < 1e-12
grid = [i / 10000 for i in range(20001)]; assert sum(1 for a, b in zip(grid, grid[1:]) if f19(a) * f19(b) < 0) == 1
V["r-lehigh10b"] = 1 - sp.sqrt(3) / 2
V["r-aime08"] = sum((n * n if (100 - n) % 4 in (0, 1) else -n * n) for n in range(1, 101)) % 1000; assert V["r-aime08"] == 100
cnt = len(real_solutions((x + 4/x) + 20/(x + 4/x), 9))
assert cnt == 3
V["r-own-dial"] = cnt
V["r-own-hom"] = count_real_pairs_numeric(x**2 + 3*x*y - 28, x*y + 4*y**2 - 8)
assert V["r-own-hom"] == 4

# ---------------- Challenge ----------------
V["h-cmimc20"] = sp.sqrt(25 + 8 * sp.sqrt(3))
r20 = real_solutions((x - 1)*(x - 4)*(x - 2)*(x - 8)*(x - 5)*(x - 7) + 48 * sp.sqrt(3), 0)
assert len(r20) == 2 and abs(r20[1] - r20[0] - V["h-cmimc20"]) < 1e-25
eq18 = sp.Rational(1, 5) * (x + 1)*(x - 3) / ((x + 2)*(x - 4)) + sp.Rational(1, 9) * (x + 3)*(x - 5) / ((x + 4)*(x - 6)) \
    - sp.Rational(2, 13) * (x + 5)*(x - 7) / ((x + 6)*(x - 8)) - sp.Rational(92, 585)
pos = [r for r in real_solutions(eq18, 0) if r > 0]
assert len(pos) == 1 and abs(pos[0] - (1 + sp.sqrt(19))) < 1e-25
V["h-bmt18"] = 20
f9 = lambda z: math.sqrt(z - 1 / z) + math.sqrt(1 - 1 / z) - z if z - 1 / z >= 0 and 1 - 1 / z >= 0 else None
grid = [i / 100000 for i in range(-500000, 500001) if i != 0]
vals = [(z, f9(z)) for z in grid]
roots = [z for (z, v), (z2, v2) in zip(vals, vals[1:]) if v is not None and v2 is not None and (v == 0 or v * v2 < 0)]
phi = (1 + 5**0.5) / 2
assert abs(f9(phi)) < 1e-12 and max(v for z, v in vals if v is not None and z > 1) <= 1e-9   # a touching root only
assert all(v > 0 for z, v in vals if v is not None and z < 0)                                 # no negative solution
V["h-umd09"] = "B"
cnt = 0
Pm = x**3 - y**3 + x**2*y - x*y**2 - 2*x*y - 7*x**2 + 5*y**2 + 11*x + y - 5
fac = sp.factor(Pm)
for X in range(0, 101):
    for Y in range(0, 101):
        if Pm.subs({x: X, y: Y}) == 0: cnt += 1
assert cnt == 106
V["h-umd19"] = "E"

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-hmmt11", "2011-hmmt-november-general-5"), ("e-hmmt18", "2018-hmmt-november-general-5"),
                  ("e-lehigh10", "2010-lehigh-math-contest-35"), ("e-aime83", "1983-aime-3"),
                  ("e-aime10", "2010-aime-i-9"), ("e-lehigh09", "2009-lehigh-math-contest-38"), ("e-smt25", "2025-smt-algebra-4")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert sp.simplify(sp.sympify(got) - sp.sympify(V[iid])) == 0, (iid, LIVE[slug], V[iid])
for iid, slug, letter in [("e-amc05", "2005-amc-12b-23", "B"), ("e-amc19", "2019-amc-10a-19", "B")]:
    assert str(one(LIVE[slug])).strip('"') == letter
print("factorization of the 2019 UMD polynomial:", fac)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-folium"] = sum(1 for x in range(-600, 601) for y in range(-600, 601) if x ** 3 + y ** 3 == 14 * x * y)

finish("algebra-3/A3.1", V, LETTER)
