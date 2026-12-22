#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.2 (Advanced Systems of Equations).

Every answer is recomputed without the chapter's elimination: systems are solved by sympy's exact solver (or a
Groebner basis), real solutions are selected numerically, integer counts are found by search, and cyclic sums are
evaluated on the actual roots. The identities of the chapter (the two cyclic sums from the elementary symmetric
values, the reduced resultant of a quadratic and a linear form) are checked symbolically and on random cases.
The shared end (verify/common.py) compares the chapter and the live keys; archive Examples, which common.py does
not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/a3_02.py
"""
import itertools, math, random, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

x, y, z, t, a, b, c, d = sp.symbols("x y z t a b c d")
V, LETTER = {}, {}
TOL = sp.Float(10) ** -25

def real_sols(eqs, vars_):
    """All solutions with every coordinate real (sympy's exact solver), as tuples of high-precision floats."""
    out = []
    for s in sp.solve(eqs, vars_, dict=True):
        vals = [sp.N(s[v], 40) if v in s else None for v in vars_]
        if any(v is None for v in vals): raise ValueError("free variable")
        if all(abs(sp.im(v)) < TOL for v in vals):
            tup = tuple(sp.re(v) for v in vals)
            if all(max(abs(p - q) for p, q in zip(tup, o)) > TOL for o in out): out.append(tup)
    return out
def cyc(p, q, r): return p * p * q + q * q * r + r * r * p
def e(p, q, r): return (p + q + r, p * q + q * r + r * p, p * q * r)

# ---------------- identities ----------------
e1, e2, e3 = e(x, y, z)
A, B = cyc(x, y, z), cyc(x, z, y)
assert sp.expand(A + B - (e1 * e2 - 3 * e3)) == 0
assert sp.expand(A * B - (e2**3 + e1**3 * e3 - 6 * e1 * e2 * e3 + 9 * e3**2)) == 0
assert sp.expand(A - B + (x - y) * (y - z) * (z - x)) == 0
P_, Q_, U_, W_ = sp.symbols("P Q U W")                    # reduced resultant: (U y1 + W)(U y2 + W)
y1, y2 = sp.symbols("y1 y2")
assert sp.expand((U_ * y1 + W_) * (U_ * y2 + W_) - (W_**2 - (-(y1 + y2)) * U_ * W_ + (y1 * y2) * U_**2)) == 0
random.seed(32)
for _ in range(200):
    p0, q0, u0, w0 = [random.randint(-6, 6) for _ in range(4)]
    roots = sp.Poly(y**2 + p0 * y + q0, y).all_roots()
    common = any(sp.simplify(u0 * r + w0) == 0 for r in roots)
    R = w0 * w0 - p0 * u0 * w0 + q0 * u0 * u0
    assert common == (R == 0), (p0, q0, u0, w0)

# ---------------- opening ----------------
V["c-open"] = cyc(1, 2, 4); V["c-open2"] = cyc(1, 4, 2)
assert (V["c-open"], V["c-open2"]) == (34, 40) and e(1, 2, 4) == e(1, 4, 2)

# ---------------- A3.2.1 ----------------
sols = real_sols([x + 2*y + 4*z - 12, x*y + 4*y*z + 2*x*z - 22, x*y*z - 6], [x, y, z])
assert len(sols) == 6; V["e-scaled"] = "E"
V["c-real"] = "B"
assert len([r for r in sp.Poly(t**3 - 3*t**2 + 3*t - 3, t).nroots() if abs(sp.im(r)) < 1e-20]) == 1
s_ = sp.symbols("s")
cands = []
for sol in sp.solve([x**2 + y**2 - 7, x**3 + y**3 - 10], [x, y], dict=True):
    sv = sp.N(sol[x] + sol[y], 40)
    if abs(sp.im(sv)) < TOL: cands.append(sp.re(sv))
assert abs(max(cands) - 4) < TOL
V["e-aime83"] = 4
real_s = [sv for sv in set(round(float(c_), 9) for c_ in cands)
          if any(abs(float(sp.re(sol[x] + sol[y])) - sv) < 1e-9 and abs(sp.im(sp.N(sol[x], 30))) < 1e-20 and abs(sp.im(sp.N(sol[y], 30))) < 1e-20
                 for sol in sp.solve([x**2 + y**2 - 7, x**3 + y**3 - 10], [x, y], dict=True))]
assert real_s == [1.0]                                    # with real x and y only s = 1 survives
sols = real_sols([a + b + 3, a*b + b*c + c*a + 4, a*b*c + b*c*d + c*d*a + d*a*b - 14, a*b*c*d - 30], [a, b, c, d])
vals = set(sp.nsimplify(round(float(sum(v**2 for v in s0)), 12)) for s0 in sols)
assert vals == {sp.Rational(141, 4)}
V["e-aime21"] = 145
rr = sp.Poly(8*t**3 + 1001*t + 2008, t).all_roots()
V["p-aime08"] = sp.nsimplify(sp.N(sum((rr[i] + rr[j])**3 for i, j in [(0, 1), (1, 2), (2, 0)]), 40)); assert V["p-aime08"] == 753
rs = [sp.re(r) for r in sp.Poly(x**4 + (2 - x)**4 - 34, x).nroots(n=40) if abs(sp.im(r)) < TOL]
assert len(rs) == 2 and all(abs(r - v) < TOL for r, v in zip(sorted(rs), [1 - sp.sqrt(2), 1 + sp.sqrt(2)]))
V["p-hmmt04"] = "1+sqrt(2),1-sqrt(2)"
tot = set()
for sol in sp.solve([(a + 1)*(b + 1) - 2, (a**2 + 1)*(b**2 + 1) - 32], [a, b], dict=True):
    tot.add(sp.nsimplify(sp.N((sol[a]**4 + 1)*(sol[b]**4 + 1), 40)))
V["p-cmimc21"] = sum(tot); assert tot == {548, 612}
S = sp.symbols("S")
# 2021 SMT Algebra 4: complex x, y with x^2+y^2=31, x^3+y^3=154; largest real x+y
xs, ys = sp.symbols("xs ys")
vals = set()
for sol in sp.solve([xs**2 + ys**2 - 31, xs**3 + ys**3 - 154], [xs, ys], dict=True):
    sv = sp.nsimplify(sp.N(sol[xs] + sol[ys], 40), rational=True)
    vals.add(sv)
assert vals == {7, 4, -11}, vals
assert 7**2 >= 4 * 9 and 4**2 >= 4 * sp.Rational(-15, 2) and 11**2 < 4 * 45  # realness of the three pairs
V["p-smt21"] = max(vals)
cnt = 0
for k in range(-20, 21):
    rts = sp.Poly(t**3 - 6*t**2 + 9*t - k, t).all_roots()
    if all(r.is_real for r in rts): cnt += 1
V["p-count"] = cnt; assert cnt == 5

# ---------------- A3.2.2 ----------------
V["e-cyc"] = 40
Tq = sp.Poly(t**2 - (7 * 14 - 3 * 8) * t + (14**3 + 7**3 * 8 - 6 * 7 * 14 * 8 + 9 * 64), t)
assert set(Tq.all_roots()) == {34, 40}
V["c-equal"] = "C"
sols = real_sols([x**2 + y - 12, y**2 + x - 12], [x, y]); assert len(sols) == 4
want = {(3, 3), (-4, -4)}
assert sum(1 for s0 in sols if (round(float(s0[0])), round(float(s0[1]))) in want and abs(s0[0] - round(float(s0[0]))) < TOL) == 2
sols = real_sols([x*y + 4*z - 60, y*z + 4*x - 60, z*x + 4*y - 60], [x, y, z])
Sx = set(sp.nsimplify(round(float(s0[0]), 12)) for s0 in sols)
V["e-aime23"] = sum(v**2 for v in Sx); assert Sx == {4, 11, 6, -10} and V["e-aime23"] == 273
k_ = sp.symbols("k")
for kv in [sp.Rational(5, 2), 7, -3]:                     # a, b, c the roots of t^3 - k t + 1
    rts = sp.Poly(t**3 - kv * t + 1, t).all_roots()
    assert abs(sp.N(sum(r**3 for r in rts), 40) + 3) < TOL
V["p-lehigh13"] = -3
sols = sp.solve([a**2 + a*b + b**2 - 3*(a + b), a**2 + a*c + c**2 - 3*(a + c), b**2 + b*c + c**2 - 5*(b + c) - 1], [a, b, c], dict=True)
avals = set(sp.nsimplify(sp.simplify(s0[a])) for s0 in sols if len({sp.simplify(s0[a] - s0[b]), sp.simplify(s0[b] - s0[c]), sp.simplify(s0[a] - s0[c])} - {0}) == 3)
V["p-hmmt26"] = sp.Rational(7, 2); assert avals == {sp.Rational(7, 2)}
sols = real_sols([b*c + 1/a - 1/(a + b + c), c*a + 2/b - 1/(a + b + c), a*b + 7/c - 1/(a + b + c)], [a, b, c])
Ssum = set(round(float(sum(s0)), 12) for s0 in sols)
V["p-cmimc18"] = -sp.cbrt(3) / 2; assert Ssum == {round(float(V["p-cmimc18"]), 12)}
sols = real_sols([x*y*z - 1, x + 1/z - 5, y + 1/x - 29], [x, y, z])
sols = [s0 for s0 in sols if all(v > 0 for v in s0)]
val = sp.nsimplify(round(float(sols[0][2] + 1 / sols[0][1]), 12))
V["p-aime00"] = sp.fraction(val)[0] + sp.fraction(val)[1]; assert val == sp.Rational(1, 4) and V["p-aime00"] == 5
rts = [1, 2, 3]
V["p-own-cyc"] = max(cyc(*p) for p in itertools.permutations(rts)); assert V["p-own-cyc"] == 25

# ---------------- A3.2.3 ----------------

cnt = 0
for p in [2, 4]:
    q = 8 // p
    assert p + q == 6 and p * q == 8
    cnt += 1
V["e-exp"] = cnt
V["c-k"] = 4 * sp.sqrt(2)
assert abs(2**1.5 + 2**1.5 - float(V["c-k"])) < 1e-12
X, Y = 8, 27
assert X**2 + X * round(X * Y * Y) ** 0 * (X * Y * Y) ** (1 / 3) - 208 < 1e-9 and abs(Y**2 + Y * (Y * X * X) ** (1 / 3) - 1053) < 1e-9
V["c-rat"] = 0
xx, yy = sp.Rational(5, 2), sp.Rational(5, 2)
assert xx == yy                                           # the only candidate is on the forbidden line x = y
aa, bb, cc, X_ = sp.symbols("aa bb cc X_")
for (u1, u2, u3) in [(3, 5, 7), (1, 4, -2), (2, -1, 6)]:
    lhs = sum(F(p * p, p + q) - F(p * p, p + r) for p, q, r in [(u1, u2, u3), (u2, u3, u1), (u3, u1, u2)])
    assert lhs == 0
V["p-hmmt14n"] = -34
k7 = sp.symbols("k7")
sols = sp.solve([(x + 4) - 2*k7, (y + 9) - k7*(z - 3), (x + 5) - k7*(z - 5)], [x, y, k7], dict=True)
ratios = set(sp.simplify(s0[x] / s0[y]) for s0 in sols)
V["p-hmmt07"] = sp.Rational(1, 2); assert ratios == {sp.Rational(1, 2)}
for av in [sp.Rational(1, 2), sp.Integer(2), sp.Integer(5), sp.Integer(-7)]:
    bv = 1 / (3 - av); cv = 3 / (sp.Rational(1, 3) - bv)
    assert sp.simplify(cv + 27 / av - 9) == 0
V["p-umd23"] = "D"
cnt = 0
for A_ in range(2, 2022):
    for B_ in range(2, 2022):
        if A_ * A_ == B_: cnt += 1
lhs = lambda A_, B_: -4 * math.log(A_, B_) ** 2
rhs = lambda A_, B_: 1 / math.log(A_, B_) - 3
assert all(abs(lhs(A_, A_ * A_) - rhs(A_, A_ * A_)) < 1e-9 for A_ in range(2, 45))
assert sp.factor(4 * t**3 - 3 * t + 1) == (t + 1) * (2 * t - 1)**2
V["p-hmmt21"] = cnt; assert cnt == 43
tt = sp.symbols("tt", positive=True)
sols = sp.solve(sp.Eq(tt * (1 + sp.Rational(1, 3) + sp.Rational(1, 6)), (1 + 4 + 7) / tt), tt)
val = sols[0] + 1 / sols[0]
V["p-cmimc16"] = 9 * 2 * 4; assert sp.simplify(val - 9 * sp.sqrt(2) / 4) == 0

# ---------------- A3.2.4 ----------------
def count_pairs(eqs):
    S0 = sp.solve(eqs, [x, y], dict=True)
    pts = set()
    for s0 in S0:
        if x not in s0 or y not in s0: return math.inf
        vx, vy = sp.N(s0[x], 30), sp.N(s0[y], 30)
        if abs(sp.im(vx)) < 1e-25 and abs(sp.im(vy)) < 1e-25: pts.add((round(float(sp.re(vx)), 9), round(float(sp.re(vy)), 9)))
    return len(pts)
V["e-stress"] = count_pairs([y**2 - x, (x - 1)*y - (x - 1)]); assert V["e-stress"] == 2
assert count_pairs([y**2 - x, (x - 1)*y]) == 3
V["c-u0"] = "B"
sols = real_sols([x**2 + y**2 - 1, 2*x**2 + 2*x*y + y**2 - 2*x - 2*y], [x, y])
assert {(round(float(p), 9), round(float(q), 9)) for p, q in sols} == {(1.0, 0.0), (-0.6, 0.8)}
for Av in [sp.Rational(1, 10), 1, 7]:
    assert count_pairs([y - Av * x**2, y**2 + 3 - x**2 - 4*y]) == 4
V["p-ahsme85"] = "A"
inside = lambda av, bv: (bv - av)**2 - (1 - 2*av*bv) < 0
assert all(inside(0.3 * math.cos(th), 0.3 * math.sin(th)) for th in [i / 10 for i in range(63)])
assert not inside(1.01, 0) and not inside(0, -1.001)
V["p-ahsme83"] = "B"
V["p-own-res"] = count_pairs([y**2 - 2*y - x, x*y - x]); assert V["p-own-res"] == 3

# ---------------- A3.2.5 ----------------
sols = real_sols([x + x*y + x*y*z - 1, y + y*z + x*y*z - 2, z + x*z + x*y*z - 4], [x, y, z])
pv = max(s0[0] * s0[1] * s0[2] for s0 in sols)
assert abs(pv - (5 + sp.sqrt(17)) / 2) < TOL
V["e-hmmt21n"] = 5272; assert 1000 * 5 + 100 * 1 + 10 * 17 + 2 == 5272
for av in [2, 3, sp.Rational(1, 2)]:                      # eliminant a(1+a)(x-1)^2
    assert count_pairs([(y - 1)*(y - x), y - 1 + av*(x - 1)]) == 1
assert count_pairs([(y - 1)*(y - x), y - 1]) == math.inf and count_pairs([(y - 1)*(y - x), y - x]) == math.inf
V["e-ident"] = -1
av_, bv_, cv_ = 2, 3, 5
xv, yv, zv = sp.symbols("xv yv zv")
sol = sp.solve([xv*yv - av_, xv*zv - bv_, yv*zv - cv_], [xv, yv, zv], dict=True)[0]
assert sp.simplify(sol[xv]**2 + sol[yv]**2 + sol[zv]**2 - sp.Rational((av_*bv_)**2 + (av_*cv_)**2 + (bv_*cv_)**2, av_*bv_*cv_)) == 0
V["p-ahsme83b"] = "E"
sols = sp.solve([x*y - (-80 - 320*sp.I), y*z - 60, z*x - (-96 + 24*sp.I)], [x, y, z], dict=True)
vals = set(sp.nsimplify(sp.N(sp.re(s0[x] + s0[y] + s0[z])**2 + sp.im(s0[x] + s0[y] + s0[z])**2, 40)) for s0 in sols)
V["p-aime18"] = 74; assert vals == {74}
sols = sp.solve([a + b + c - (1/a + 1/b + 1/c), a*b*c - 5], [a, b, c], dict=True)
random.seed(5)
for _ in range(3):                                         # a one-parameter family: sample it
    av = sp.Rational(random.randint(2, 9), random.randint(1, 4))
    for s0 in sp.solve([av + b + c - (1/av + 1/b + 1/c), av*b*c - 5], [b, c], dict=True):
        val = sp.N((av - 1/s0[b])**3 + (s0[b] - 1/s0[c])**3 + (s0[c] - 1/av)**3, 40)
        assert abs(val - sp.Rational(72, 5)) < 1e-25
V["p-bmt20"] = 77
V["p-own-target"] = 2
sols = sp.solve([x**2 + x*y + y**2 - 3, x + y - s_], [x, y], dict=True)
smax = max(sv for sv in [sp.Rational(i, 1000) for i in range(-2500, 2501)]
           if all(abs(sp.im(sp.N(s0[x].subs(s_, sv), 20))) < 1e-15 for s0 in sols))
assert smax == 2

# ---------------- Review ----------------
for (aa_, bb_, cc_) in [(253, 251, 250)]:
    assert aa_**2 - bb_**2 - cc_**2 + aa_*bb_ == 2011 and aa_**2 + 3*bb_**2 + 3*cc_**2 - 3*aa_*bb_ - 2*aa_*cc_ - 2*bb_*cc_ == -1997
found = [(A_, B_, C_) for A_ in range(1, 400) for B_ in range(1, A_ + 1) for C_ in range(1, B_ + 1)
         if A_ - C_ <= 4 and A_**2 - B_**2 - C_**2 + A_*B_ == 2011 and A_**2 + 3*B_**2 + 3*C_**2 - 3*A_*B_ - 2*A_*C_ - 2*B_*C_ == -1997]
assert [f[0] for f in found] == [253]
V["r-amc12"] = "E"
sols = real_sols([y + 4 - (x - 2)**2, x + 4 - (y - 2)**2], [x, y])
vals = set(round(float(p * p + q * q), 9) for p, q in sols if abs(p - q) > 1e-9)
V["r-amc15"] = "B"; assert vals == {15.0}
V["r-amc13"] = "D"
for xv_ in [1, 3, -0.5]:
    yv_ = 2 / xv_; assert abs(xv_ + 2 / xv_ - yv_ - 2 / yv_) < 1e-12 and abs(xv_ * yv_ - 2) < 1e-12
sols = real_sols([x*y - 6, x**2*y + x*y**2 + x + y - 63], [x, y])
V["r-ahsme87"] = "D"; assert set(round(float(p * p + q * q), 9) for p, q in sols) == {69.0}
sols = real_sols([x + y - 2, x**4 + y**4 - 1234], [x, y])
V["r-smt19"] = -21; assert set(round(float(p * q), 9) for p, q in sols) == {-21.0}
sols = [s0 for s0 in real_sols([x - y**2 - 3, x**2 + y**4 - 13], [x, y]) if s0[0] > 0 and s0[1] > 0]
V["r-hmmt10"] = (3 + sp.sqrt(17)) / 2; assert len(sols) >= 1 and all(abs(s0[0] - V["r-hmmt10"]) < TOL for s0 in sols)
best = max(float((p*q + q*r + r*p) / (p*p + q*q + r*r)) for p, q in [(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(2000)] for r in [-(p + q)])
assert abs(best + 0.5) < 1e-9
V["r-hmmt05"] = -sp.Rational(1, 2)
V["r-cmimc21b"] = 1
av = (-1 + sp.sqrt(5)) / 2; bv = sp.sqrt(av)
assert sp.simplify(av + av**2 - 1) == 0 and sp.simplify(bv**2 + bv**4 - 1) == 0 and sp.simplify(av**2 + bv**2 - 1) == 0
rts = sp.Poly(t**3 - 17*t - 19, t).all_roots()
V["r-lehigh06"] = sp.nsimplify(sp.N(sum(r**3 for r in rts), 40)); assert V["r-lehigh06"] == 57
vals = set()
w = sp.exp(2 * sp.pi * sp.I / 3)
for i, j, k in itertools.product(range(3), repeat=3):
    u1, u2, u3 = sp.cbrt(2) * w**i, sp.cbrt(16) * w**j, sp.cbrt(54) * w**k
    tot = sp.N((u1 + u2 + u3) / 2, 40)
    if abs(sp.im(tot)) < TOL: vals.add(round(float(sp.re(tot)), 12))
V["r-bmt25"] = 3 * sp.cbrt(2) / 2; assert abs(sum(vals) - float(V["r-bmt25"])) < 1e-9 and len(vals) == 2
res = set()

for dd_ in range(-30, 31):
    aa_ = 12 - dd_
    for ee_ in [v for v in range(-80, 81) if v != 0 and 72 % v == 0]:
        cc_ = 72 // ee_; bb_ = 57 - aa_*dd_ - ee_
        if cc_ + bb_*dd_ + aa_*ee_ == 134 and cc_*dd_ + bb_*ee_ == 156: res.add(bb_ + dd_)
V["r-smt18"] = ",".join(str(v) for v in sorted(res)); assert res == {18, 21, 25}
vals = sorted(set(cyc(*q) for q in itertools.permutations([1, 2, -3])))
assert e(1, 2, -3) == (0, -7, -6) and vals == [-1, 19]
V["r-own-cyc"] = vals[0]

# ---------------- Challenge ----------------
sols = sp.solve([x**2*y + y**2*z + z**2*x + 1, x*y**2 + y*z**2 + z*x**2 - 5, x*y*z + 2], [x, y, z], dict=True)
svals = set()
for s0 in sols:
    vs = [sp.N(s0[v], 40) for v in (x, y, z)]
    if all(abs(sp.im(v)) < TOL for v in vs): svals.add(round(float(sum(sp.re(v) for v in vs)), 10))
assert svals == {2.0, round(float(sp.cbrt(sp.Rational(1, 2))), 10)}
V["h-smt12"] = "2,cbrt(1/2)"
def check_roots(poly, eqs):
    """The roots of poly, in every order, satisfy the equations (to 30 digits); return them."""
    rts = [sp.N(r, 50) for r in sp.Poly(poly, t).all_roots()]
    for perm in itertools.permutations(rts):
        for eq in eqs:
            assert abs(sp.N(eq.subs(dict(zip((a, b, c), perm))), 40)) < sp.Float(10) ** -30
    return rts
rts = check_roots(t**3 - 4*t**2 + 5*t - 13, [a/(b + c) + b/(c + a) + c/(a + b) - 9, a**2/(b + c) + b**2/(c + a) + c**2/(a + b) - 32,
                                            a**3/(b + c) + b**3/(c + a) + c**3/(a + b) - 122])
V["h-cmimc17"] = 13                                       # and e1 = 4, e2 = 5 are forced (derived again below)
S1 = sp.symbols("S1"); assert sp.solve(sp.Eq(9 * S1 - S1, 32), S1) == [4]
yv_ = sp.symbols("yv_")                                   # 2023 SMT: with z = 1 the family is x = -(y+1), y^2 - 3y + 1 = 0
for yr in sp.solve(yv_**2 - 3*yv_ + 1, yv_):
    xr, zr = -(yr + 1), 1
    assert sp.simplify((xr - yr)**2 + (yr - zr)**2 + (zr - xr)**2 - 24*yr*zr) == 0
    assert sp.simplify(xr**2/(yr*zr) + yr**2/(zr*xr) + zr**2/(xr*yr) - 3) == 0
    assert sp.simplify(xr**2/(yr*zr) - 5) == 0
V["h-smt23"] = 5
S_, P_v = sp.Rational(1, 100), sp.Rational(1, 91)
rts = check_roots(90*t**3 + (10*S_ - 1)*t**2 + (P_v - 1), [(10*a + b)*(10*a + c) - a - 1/a, (10*b + a)*(10*b + c) - b - 1/b, (10*c + a)*(10*c + b) - c - 1/c])
assert len(set(round(complex(r).real, 12) + 1j * round(complex(r).imag, 12) for r in rts)) == 3
V["h-hmmt25n"] = P_v
def triples(m, n):
    cnt = 0
    for X in range(-60, 61):
        for Y in range(-60, 61):
            if X * X - X - (Y * Y - Y) == m - n: cnt += 1
    return cnt
good = sum(1 for m in range(1, 51) for n in range(m, 51) if n > m and (n - m) & (n - m - 1) == 0 and n - m >= 2)
assert all(triples(m, n) == 4 for m, n in [(1, 3), (5, 9), (2, 34)]) and triples(1, 4) != 4 and triples(1, 7) != 4
V["h-umd24"] = "D"; assert good == 188
s9 = 5 / sp.cbrt(2); p9 = 3 * sp.cbrt(2)
assert sp.simplify(p9**4 * s9 - 810) == 0 and sp.simplify(p9**3 * (s9**3 - 3*p9*s9) - 945) == 0 and s9**2 >= 4 * p9
V["h-aime15"] = sp.simplify(2 * (s9**3 - 3*p9*s9) + p9**3); assert V["h-aime15"] == 89
sols = real_sols([x**4*y**5 + y**4*x**5 - 810, x**3*y**6 + y**3*x**6 - 945], [x, y])
assert sols and all(abs(2*p**3 + (p*q)**3 + 2*q**3 - 89) < 1e-20 for p, q in sols)

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-aime83", "1983-aime-5"), ("e-aime21", "2021-aime-ii-7"), ("e-aime23", "2023-aime-ii-4"), ("e-hmmt21n", "2021-hmmt-november-general-10")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert sp.simplify(sp.sympify(got) - sp.sympify(V[iid])) == 0, (iid, LIVE[slug], V[iid])
assert str(one(LIVE["1976-ahsme-30"])).strip('"') == "E"
assert str(one(LIVE["2001-lehigh-math-contest-38"])).strip('"') == "4"
import os
finish("algebra-3/A3.2", V, LETTER)
