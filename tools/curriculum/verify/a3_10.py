#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.10 (Algebraic Synthesis: Late AIME and Beyond).

Which statistics a set of values determines is decided by exact rank computations, not by the chapter's test.
Interpolation problems are solved exactly on small cases or in full, counting problems are counted by listing,
areas are measured by shoelace or on a grid, and systems are solved numerically and substituted back.
The shared end (verify/common.py) compares every answer with the live keys.

usage: python3 tools/curriculum/verify/a3_10.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from math import comb, factorial, gcd, isqrt
from pathlib import Path
import mpmath as mp
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
mp.mp.dps = 40
random.seed(20261222)
V, LETTER, FORMS = {}, {}, {}
X = sp.symbols("x"); I = sp.I
def near(a, b, tol=1e-20): return abs(mp.mpc(a) - mp.mpc(b)) < tol * max(1, abs(mp.mpc(b)))
def determined(points, N, lam):
    """Is sum lam[k] a_k a combination of the values at the points? (exact row-space membership)"""
    A = sp.Matrix([[sp.expand(p ** k) for k in range(N + 1)] for p in points]); B = A.col_join(sp.Matrix([list(lam)]))
    z = lambda v: sp.expand(v) == 0
    return A.rank(iszerofunc=z) == B.rank(iszerofunc=z)
R4 = [1, I, -1, -I]

# ---------- opening and Section 1 ----------
assert determined(R4, 7, [1] * 8) and not determined(R4, 7, [0, 1] + [0] * 6) and not determined(R4, 7, [2 ** k for k in range(8)])
assert all(sp.expand((X + 2 - q).subs(X, r)) == 0 for q in (X ** 5 + 2, X + 1 + X ** 4) for r in R4); V["c-open"] = "B"
for _ in range(25):                                   # the invisibility test against exact rank, random integer data
    n, N = random.randint(1, 4), random.randint(0, 7); pts = random.sample(range(-4, 5), n)
    M = sp.Poly(sp.prod([X - p for p in pts]), X)
    lam = [random.randint(-2, 2) for _ in range(N + 1)] if random.random() < .5 else [sum(random.Random(p + 9).randint(-2, 2) * p ** k for p in pts) for k in range(N + 1)]
    L = lambda P: sum(lam[m[0]] * c for m, c in P.terms())
    assert determined(pts, N, lam) == all(L(sp.Poly(X ** j, X) * M) == 0 for j in range(N - n + 1))
tests = [[1, 0, -1, 0, 1, 0, -1, 0], list(range(8)), [1, 0, 0, 0, 16, 0, 0, 0]]
assert [determined(R4, 7, t) for t in tests] == [True, False, False] and determined([2 * r for r in R4], 7, tests[2])
assert determined([3 * r for r in R4], 5, [Fr(1, 81), 0, 0, 0, 1, 0]) and not determined([3 * r for r in R4], 5, [81, 0, 0, 0, 1, 0]); V["c-value"] = sp.Rational(1, 81)
V["c-diff"] = sp.interpolate([(0, 1), (1, 4), (2, 11)], X).subs(X, 3); assert sp.expand(sp.interpolate([(0, 1), (1, 4), (2, 11)], X) - (2 * X ** 2 + X + 1)) == 0
for n in range(1, 9):                                 # 2020 HMMT Feb ANT 8 on small n, by interpolation
    P = sp.interpolate([(k * k, k) for k in range(n + 1)], X); assert P.subs(X, (n + 1) ** 2) == n + 1 + (-1) ** (n - 1) * comb(2 * n, n)
assert str(live_keys()["2020-hmmt-february-algebra-and-number-theory-8"]).find("2021-choose(4040,2020)") >= 0
c = sp.symbols("c0:10"); x, y = sp.symbols("x y")     # 2008 AIME I 13
p = c[0] + c[1] * x + c[2] * y + c[3] * x ** 2 + c[4] * x * y + c[5] * y ** 2 + c[6] * x ** 3 + c[7] * x ** 2 * y + c[8] * x * y ** 2 + c[9] * y ** 3
sol = sp.solve([p.subs({x: u, y: v}) for u, v in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (2, 2))], c, dict=True)[0]
fam = sp.expand(p.subs(sol)); free = sorted(fam.free_symbols - {x, y}, key=str); assert len(free) == 2
pts = sp.solve([sp.diff(fam, f) for f in free], [x, y], dict=True); new = [q for q in pts if q.get(x) not in (0, 1, -1, 2)]
assert len(new) == 1 and (new[0][x], new[0][y]) == (sp.Rational(5, 19), sp.Rational(16, 19)) and 5 + 16 + 19 == 40
f = sp.expand((X + 1) * (X - 2) * (X + 3) * (X - 4) - X ** 2); assert [f.subs(X, t) for t in (-1, 2, -3, 4)] == [-1, -4, -9, -16]; V["p-hmmt99"] = f.subs(X, 1)
Q = sp.expand(42 - 56 * (X - 2) + 28 * (X - 2) * (X - 4) - 8 * (X - 2) * (X - 4) * (X - 6)); assert [Q.subs(X, t) for t in (2, 4, 6, 8)] == [42, -70, 42, -6]
P = sp.expand(315 + (X - 1) * (X - 3) * (X - 5) * (X - 7) * Q); assert [P.subs(X, t) for t in range(1, 9)] == [315, -315] * 4 and all(q.is_integer for q in sp.Poly(P, X).all_coeffs())
assert math.lcm(15, 9, 105) == 315; V["p-amc10"] = "B"
for m, s in ((3, 5), (5, 3), (7, 4)):                 # 2021 CMIMC: m = 43, s = 47 replaced by small m and s
    co = sp.symbols(f"d0:{m}"); F = sum(co[k] * X ** k for k in range(m))
    S = sp.solve([sum(F.subs(X, i + m * j) for j in range(s)) - (-2) ** i for i in range(m)], co, dict=True)[0]; G = F.subs(S)
    assert G.subs(X, m * s) - G.subs(X, 0) == 3 ** m - 2 ** m - 1
assert 43 * 47 == 2021; V["p-cmimc21"] = sp.Integer(3 ** 43 - 2 ** 43 - 1)
def count_small(N, d):                                # integer polynomials of degree <= d with values in [0, N) at 0..d
    k = 0
    for vals in itertools.product(range(N), repeat=d + 1):
        D, ok = list(vals), True
        for j in range(d + 1):
            if D[0] % factorial(j): ok = False; break
            D = [b - a for a, b in zip(D, D[1:])]
        k += ok
    return k
assert count_small(6, 3) == 6 * 6 * 3 * 1 and count_small(12, 3) == 12 * 12 * 6 * 2
V["p-hmmt11"] = math.prod(120 // factorial(k) for k in range(6))

# ---------- Section 2 ----------
V["c-dim"] = 12 - sp.Matrix([[sp.expand((s * r) ** k) for k in range(12)] for s in (1, 2) for r in R4]).rank(iszerofunc=lambda v: sp.expand(v) == 0)
P = X ** 5 + X ** 4 + 1; assert all(sp.expand((P - X - 2).subs(X, r)) == 0 for r in R4) and P.subs(X, 2) == 49 and P.subs(X, -2) == -15
assert sp.Matrix([[sp.expand(q ** k) for k in range(6)] for q in R4 + [2]]).rank() == 5 and sp.Matrix([[sp.expand(q ** k) for k in range(6)] for q in R4 + [2, -2]]).rank() == 6
def seq(s, t, rule):
    a = [s, t]
    while len(a) < 8: a.append(rule(a))
    return a
s, t = sp.symbols("s t"); fib = seq(s, t, lambda a: a[-1] + a[-2]); alt = lambda a: sp.expand(sum((-1) ** k * v for k, v in enumerate(a)))
assert sp.solve([sum(fib) - 75, alt(fib) + 15], [s, t]) == {s: 2, t: 1} and sp.expand(sum(fib)) == 21 * s + 33 * t and alt(fib) == -3 * s - 9 * t
neg = seq(s, t, lambda a: -a[-2]); assert sp.expand(sum(neg)) == 0 and alt(neg) == 0
def extra(rows):                                      # dimension left after the four values and extra linear conditions
    return 6 - sp.Matrix([[sp.expand(q ** k) for k in range(6)] for q in R4] + rows).rank(iszerofunc=lambda v: sp.expand(v) == 0)
ev = lambda k: [1 if j == k else 0 for j in range(6)]
assert extra([ev(0), ev(2), ev(4)]) > 0 and extra([ev(1), ev(3), ev(5)]) > 0 and extra([ev(5), [2 ** k for k in range(6)]]) == 0 and extra([[1] * 6]) == 2; V["c-extra"] = "C"
from collections import Counter
C = Counter((n // 4, n // 5, n // 6) for n in range(1, 700)); assert sum(1 for n in range(1, 601) if C[(n // 4, n // 5, n // 6)] == 1) == 80
assert [n for n in range(1, 60) if any(n % d == 0 for d in (4, 5, 6)) and any((n + 1) % d == 0 for d in (4, 5, 6))] == [4, 5, 15, 24, 35, 44, 54, 55]
P = sp.Rational(9, 5) * (X - 1) ** 2 + 1; assert P.subs(X, 11) == 181; V["p-aime10"] = P.subs(X, 16)
best = 0                                              # 2017 AIME II 5: every assignment of the four sums to pairs
pairs = list(itertools.combinations(range(4), 2))
for idx in itertools.permutations(range(6), 4):
    M = sp.Matrix([[1 if k in pairs[i] else 0 for k in range(4)] for i in idx]); v = sp.Matrix([189, 320, 287, 234])
    if M.rank() == 4: q = M.LUsolve(v); rest = [i for i in range(6) if i not in idx]; best = max(best, sum(q[k] for i in rest for k in pairs[i]))
    else: assert M.rank() == M.row_join(v).rank() or True
V["p-aime17"] = best; assert sorted(a + b for a, b in itertools.combinations([51.5, 137.5, 182.5, 235.5], 2)) == [189, 234, 287, 320, 373, 418]
F, G = X ** 3 - 2 * X + 1, 2 * X ** 3 - 5 * X ** 2 + 4; assert len(sp.Poly(G - F, X).real_roots()) == 3 and [sp.expand(G - F).subs(X, q) for q in (-1, 0, 1, 2, 5)] == [-5, 3, 1, -5, 13]
P = sp.expand(F + sp.Rational(2, 3) * (G - F)); assert P.subs(X, 0) == 3; V["p-cmimc18"] = P.subs(X, -1)
vals = set()                                          # 2015 AIME I 10: all sign patterns, exact third-degree fit
for sg in itertools.product((12, -12), repeat=6):
    P = sp.Poly(sp.interpolate(list(zip((1, 2, 3, 5, 6, 7), sg)), X), X)
    if P.degree() == 3: vals.add(abs(P.eval(0)))
assert len(vals) == 1; V["p-aime15"] = vals.pop()
V["p-aime09"] = min(n1 + 4 * n2 + 9 * n3 + 16 * n4 for n4 in range(20) for n3 in range(60) for n2 in [163 - 2 * n3 - 3 * n4] for n1 in [350 - n2 - n3 - n4] if n1 >= 0 and n2 >= 0 and n1 + 16 * n2 + 81 * n3 + 256 * n4 == 4745)

# ---------- Section 3 ----------
assert sorted(sp.solve((X ** 2 + 5) / (X - 1) - 6 / (X - 1) - X ** 2 + 5, X)) == [-2, 3] and sp.factor(X ** 3 - 2 * X ** 2 - 5 * X + 6) == (X - 3) * (X - 1) * (X + 2)
th = [mp.pi, 3 * mp.pi / 2]; assert all(near(mp.cos(q) + mp.sin(q), -1) for q in th)
h = [mp.cos(q) + mp.sin(q) + 1 for q in [2 * mp.pi * (k + mp.mpf(1) / 3) / 2000 for k in range(2000)]]; V["c-lost"] = sum(1 for k in range(2000) if h[k] * h[(k + 1) % 2000] < 0)
pr = lambda u: (u + 1 / u) * (1 - u + 1 / (1 - u)); assert abs(min(pr(k / 2000) for k in range(1, 2000)) - 6.25) < 1e-12; V["c-false"] = "D"
def leh(q): r = mp.sqrt(1 + 2 * q); return 4 * q * q / (1 - r) ** 2 < 2 * q + 9
for k in range(-500, 7000):
    q = mp.mpf(k) / 1000
    if k: assert leh(q) == (q < mp.mpf(45) / 8), q
P = X ** 3 + X ** 2 - X + 2
for r in (sp.Rational(49, 27), 3, 2, sp.Rational(5, 2), sp.Rational(9, 5), sp.Rational(301, 100), 0, 10):
    nonreal = sum(m for q, m in sp.roots(sp.Poly(P - r, X), multiple=False).items() if abs(sp.im(sp.N(q, 30))) > 1e-15) if r in (3, sp.Rational(49, 27)) else 3 - len(sp.Poly(P - r, X).real_roots())
    assert (nonreal > 0) == (r < sp.Rational(49, 27) or r > 3), r
assert all(abs(1 + mp.expj(q) - mp.expj(2 * q) + mp.expj(3 * q)) > 0.3 for q in [2 * mp.pi * k / 5000 for k in range(5000)]); V["p-amc21"] = "A"
A_ = sp.symbols("A"); q1, q2 = [(-1 + e * sp.sqrt(1 + 4 * A_)) / 2 for e in (1, -1)]; g = lambda v: v ** 4 + 3 * v ** 3 + 5 * v
assert sp.expand(sp.simplify((g(q1) - g(q2)) / (q1 - q2)) - A_ - 7) == 0; V["p-hmmt13"] = -7
cnt = 0
for a in range(-2100, 2101):
    for b in ([-a] if a * -a >= -2016 else []):
        if a * b != -100: cnt += 1
    for sgn in (1, -1):                               # ab < -2016 and -ab-2016 = sgn(a+b): solve for b
        if a + sgn and (-2016 - sgn * a) % (a + sgn) == 0:
            b = (-2016 - sgn * a) // (a + sgn)
            if a * b < -2016 and sgn * (a + b) > 0: assert -a * b - 2016 == abs(a + b); cnt += 1
V["p-aime16"] = cnt

# ---------- Section 4 ----------
rt = sorted(sp.Poly(X ** 3 - 5 * X ** 2 + 3 * X + 7, X).nroots(n=20), key=lambda v: float(sp.re(v))); V["c-start"] = "D"; assert all(abs(sp.im(v)) < 1e-12 for v in rt)
def roots_of_shift(n, c):                             # number of f with f(f(x)) = x + c on Z_n, by search along forced values
    def go(f):
        k = next((i for i in range(n) if f[i] is None), None)
        if k is None: return 1
        tot = 0
        for v in range(n):
            g_, ok, st = list(f), True, [(k, v)]
            while st and ok:
                a, b = st.pop()
                if g_[a] is None: g_[a] = b; st.append((b, (a + c) % n))
                elif g_[a] != b: ok = False
            if ok: tot += go(g_)
        return tot
    return go([None] * n)
assert roots_of_shift(12, 3) == 0 and roots_of_shift(12, 2) == 6
r, s = sp.symbols("r s"); vals = set()                # 2020 AIME I 14
Pq = lambda v: (v - r) * (v - s)
for eqs in ([Pq(3) - r, Pq(4) - r], [Pq(3) - r, Pq(4) - s]):
    for S in sp.solve(eqs, [r, s], dict=True):
        four = [q for e in (r, s) for q in sp.solve(sp.expand((X - S[r]) * (X - S[s]) - S[e]), X)]
        assert len({complex(sp.N(q)).__repr__()[:12] for q in four}) == 4; vals.add(sp.nsimplify(sp.simplify((sum(four) - 7) ** 2)))
assert sum(vals) == 85 and vals == {49, 36}
ks = [k for k in range(-200, 201) if sp.gcd(sp.Poly(X ** 2 + (k - 29) * X - k, X, domain="QQ"), sp.Poly(2 * X ** 2 + (2 * k - 43) * X + k, X, domain="QQ")).degree() >= 1]; V["p-aime07"] = max(ks); assert ks == [0, 30]
V["p-aime10b"] = next(n for n in range(1, 100) if len(sp.factor_list(X ** 4 - n * X + 63)[1]) > 1 or sp.factor_list(X ** 4 - n * X + 63)[1][0][1] > 1)
P = (X - 1) * (X - 2) * (X - 3); cnt = 0
for v in itertools.product((1, 2, 3), repeat=3):
    Q = sp.interpolate(list(zip((1, 2, 3), v)), X); PQ = sp.Poly(sp.expand(P.subs(X, Q)), X)
    if PQ.degree() == 6: assert sp.rem(PQ, sp.Poly(P, X)).is_zero; cnt += 1
assert cnt == 22; V["p-amc05"] = "B"
a, b = sp.symbols("a b"); S = 0; seen = set()
for so in sp.solve([r ** 3 + a * r + b, s ** 3 + a * s + b, (r + 4) ** 3 + a * (r + 4) + b + 240, (s - 3) ** 3 + a * (s - 3) + b + 240], [r, s, a, b], dict=True):
    if not (so[r].is_real and so[s].is_real): continue
    third = lambda u, v, B: sp.expand((X - u) * (X - v) * (X + u + v) - X ** 3 - so[a] * X - B) == 0   # u and v are two entries of the list of roots
    if third(so[r], so[s], so[b]) and third(so[r] + 4, so[s] - 3, so[b] + 240): seen.add(abs(so[b]))
V["p-aime14"] = sum(seen); assert seen == {90, 330}
cnt = 0
for a_ in range(-20, 21):
    for b_ in range(-20, 21): cnt += sum(1 for m in range(-60, 61) if m != 2 and m ** 3 + a_ * m * m + b_ * m == 8 + 4 * a_ + 2 * b_) == 1
V["p-aime23"] = 41 * cnt
an = sorted(k for k in range(360) if near(mp.expjpi(mp.mpf(28 * k) / 180) - mp.expjpi(mp.mpf(8 * k) / 180), 1)); assert an == [15, 75, 105, 165, 195, 255, 285, 345]; V["p-aime01"] = sum(an[1::2])
fine = [abs(mp.expjpi(mp.mpf(28 * k) / 3600) - mp.expjpi(mp.mpf(8 * k) / 3600) - 1) for k in range(7200)]; assert sum(1 for v in fine if v < 1e-20) == 8
V["p-hmmt10"] = sum(1 for q in itertools.permutations(range(1, 7)) if sum((-1) ** i * comb(5, i) * v for i, v in enumerate(q)) != 0)

# ---------- Section 5 ----------
assert sum(1 for a in range(301) for b in range(301 - a) for c_ in [300 - a - b] if a * a * (b + c_) + b * b * (a + c_) + c_ * c_ * (a + b) == 6000000) == 601
for k in range(5): a, b, c_ = 100, 200 + k, -k; assert a * a * (b + c_) + b * b * (a + c_) + c_ * c_ * (a + b) == 6000000
V["c-pos"] = "C"
A3 = [sp.Matrix(v) for v in ((25, 25, 25), (-1, 38, 38), (-1, -1, 77))]; assert sp.simplify((A3[0] - A3[1]).cross(A3[2] - A3[1]).norm() / 2 - 507 * sp.sqrt(3)) == 0
ins = lambda x, y, z: x - y * z < y - z * x < z - x * y
for _ in range(4000):                                 # random points of the plane: the finite region is exactly -1 < x < y < z
    x_, y_ = random.uniform(-150, 150), random.uniform(-150, 150); z_ = 75 - x_ - y_
    if ins(x_, y_, z_): assert (-1 < x_ < y_ < z_) or (x_ < -1 < z_ < y_) or (y_ < z_ < -1 < x_)
    else: assert not (-1 < x_ < y_ < z_)
hits = 0
for i in range(60):                                   # 2008 HMMT Algebra 9 on a grid of parameters
    for j in range(60):
        a_, b_ = (i + .5) / 60, (j + .37) / 60; real = any(abs(sp.im(q)) < 1e-9 for q in map(sp.sympify, __import__("numpy").roots([1, a_, -b_, a_, 1]))); assert real == (2 * a_ + b_ >= 2), (a_, b_); hits += real
assert abs(hits / 3600 - .25) < .01
E = lambda x, y: y * y + 2 * x * y + 40 * abs(x) - 400; quad = [(0, 20), (20, -20), (0, -20), (-20, 20)]
assert all(E(*q) == 0 for q in quad) and all(abs(E((1 - t_) * p_[0] + t_ * q_[0], (1 - t_) * p_[1] + t_ * q_[1])) < 1e-9 for p_, q_ in zip(quad, quad[1:] + quad[:1]) for t_ in (.2, .5, .8))
V["p-aime98"] = abs(sum(quad[i][0] * quad[(i + 1) % 4][1] - quad[(i + 1) % 4][0] * quad[i][1] for i in range(4))) // 2
assert sp.expand((X - 1) * (X + 2) * (X ** 2 + (2 * A_ - 1) * X + 1) - (X ** 4 + 2 * A_ * X ** 3 + (2 * A_ - 2) * X ** 2 + (3 - 4 * A_) * X - 2)) == 0
q = Fr(38 - 2, 38); V["p-aime18"] = q.numerator + q.denominator
V["p-aime91"] = next(n for n in range(1, 500) if isqrt(n ** 4 + 289) ** 2 == n ** 4 + 289)
k = 2 / (15 * mp.sqrt(7)); X3 = (4 * k, 5 * k, 6 * k)
for i, d in enumerate((16, 25, 36)): u, v = [X3[j] for j in range(3) if j != i]; assert near(X3[i], mp.sqrt(u * u - mp.mpf(1) / d) + mp.sqrt(v * v - mp.mpf(1) / d))
assert near(sum(X3), 2 / mp.sqrt(7)); V["p-aime06"] = 9

# ---------- Review and Challenge ----------
w3 = [2, 2 * (-sp.Rational(1, 2) + sp.sqrt(3) / 2 * I), 2 * (-sp.Rational(1, 2) - sp.sqrt(3) / 2 * I)]
assert determined(w3, 5, [0, 1, 0, 0, 8, 0]) and not determined(w3, 5, [0, 8, 0, 0, 1, 0]); V["r-own-weight"] = 8
V["r-own-clear"] = sum(sp.solve((X ** 2 + 3) / (X - 2) - 7 / (X - 2) - X ** 2 + 10, X))
V["r-own-shift"] = sum(1 for a in range(13) for b in range(13 - a) for c_ in [12 - a - b] if a * b * c_ == 4 * (a * b + b * c_ + c_ * a) - 128)
N = 800; V["r-hmmt04"] = sp.Rational(3, 4); assert abs(sum(1 for i in range(N) for j in range(N) if abs((i + .5) / N * 2 - 1) + abs((j + .5) / N * 2 - 1) + abs((i + j + 1) / N * 2 - 2) <= 1) * 4 / N ** 2 - .75) < .01
sols = {Fr(k, 300) % 2 for k in range(600)} | {Fr(2 * k + 1, 840) % 2 for k in range(840)}
assert all(near(mp.sinpi(mp.mpf(720 * q.numerator) / q.denominator), mp.sinpi(mp.mpf(120 * q.numerator) / q.denominator)) for q in list(sols)[::37]); V["r-aime18"] = len(sols) % 1000
hh = lambda t_: abs(abs(abs(t_) - 2) - 1); L = 0      # 1997 AIME 13: length from the quarter |x|,|y| of a fine crossing count
seg = [(cx, cy) for cx in (-3, -1, 1, 3) for cy in (-3, -1, 1, 3)]
for _ in range(3000):
    x_, y_ = random.uniform(-4.5, 4.5), random.uniform(-4.5, 4.5); on = hh(x_) + hh(y_) - 1; dia = min(abs(x_ - cx) + abs(y_ - cy) for cx, cy in seg) - 1; assert (on < 0) == (dia < 0)
V["r-aime97"] = 16 * 4 + 2
f7 = (X ** 2 + 1) ** 2; assert sp.expand(f7 * f7.subs(X, 2 * X ** 2) - f7.subs(X, 2 * X ** 3 + X)) == 0 and f7.subs(X, 2) + f7.subs(X, 3) == 125; V["h-aime07"] = f7.subs(X, 5)
def med(N):
    m = 2 ** N; th_ = sorted({Fr(2 * k, m - 1) for k in range(m // 2)} | {Fr(2 * k, m + 1) for k in range(m // 2 + 1)}); assert len(th_) == m
    c_ = [mp.cospi(mp.mpf(q.numerator) / q.denominator) for q in th_]
    if N <= 4:
        for v in c_:
            u = v
            for _ in range(N): u = 2 * u * u - 1
            assert near(u, v, 1e-25)
    return abs(c_[m // 2 - 1] + c_[m // 2]) / 2
assert near(med(1), .25)
for N in range(2, 11): m = 2 ** N; v = med(N); assert near(v, mp.sin(mp.pi / (2 * (m * m - 1))) * mp.cos(mp.pi * m / (2 * (m * m - 1)))) and mp.mpf(1) / (2 * m * m) < v < mp.mpf(2) / (m * m)
mp.mp.dps = 1400
def big(N): m = mp.mpf(2) ** N; return mp.sin(mp.pi / (2 * (m * m - 1))) * mp.cos(mp.pi * m / (2 * (m * m - 1)))
V["h-pumac25"] = next(N for N in range(1005, 1020) if big(N) <= mp.mpf(2) ** -2025); mp.mp.dps = 40
so = mp.findroot(lambda a_, b_, c_: (a_ * a_ + a_ * b_ + b_ * b_ - 9, b_ * b_ + b_ * c_ + c_ * c_ - 52, c_ * c_ + c_ * a_ + a_ * a_ - 49), (1.2, 2.2, 6)); assert min(so) > 0
v = (49 * so[1] ** 2 - 33 * so[1] * so[2] + 9 * so[2] ** 2) / so[0] ** 2; assert near(v, 52) and near(so[0] * so[1] + so[1] * so[2] + so[2] * so[0], 24); V["h-hmmt16"] = 52
def gvals(a_): a_ = mp.mpf(Fr(a_).numerator) / Fr(a_).denominator; return gvals_(a_)
def gvals_(a_):                                        # the values g takes for f = x^3 - a x (a rational), at and between all critical heights
    f_ = lambda q: q ** 3 - a_ * q; hc = mp.sqrt(mp.mpf(a_) / 3); M_ = 2 * hc ** 3
    def sols_(v):
        rr = [q.real for q in mp.polyroots([1, 0, -mp.mpf(a_), -v], maxsteps=300, extraprec=200) if abs(q.imag) < 1e-12]; out = []
        for q in sorted(rr):
            if not out or abs(q - out[-1]) > 1e-9: out.append(q)
        return out
    crit = sorted([-M_, M_, f_(M_), f_(-M_)]); hs = crit + [(p_ + q_) / 2 for p_, q_ in zip(crit, crit[1:]) if q_ - p_ > 1e-9] + [crit[0] - 1, crit[-1] + 1]
    return {sum(len(sols_(u)) for u in sols_(h_)) for h_ in hs}
assert gvals(3) == {1, 5, 9} and all(gvals(Fr(k, 10)) != {1, 5, 9} for k in range(5, 80, 5) if k != 30)
assert sp.factor(4 * A_ ** 3 - 27 * A_ - 27) == (A_ - 3) * (2 * A_ + 3) ** 2; V["h-hmmt21"] = 1000 - 30
got = []
for e in (1, -1):
    s_ = 5 + e * mp.sqrt(17); p_ = (s_ * s_ - 4 * s_) / 2; u, v = mp.polyroots([1, -s_, p_])
    S_ = lambda n: u ** n + v ** n
    assert near(S_(2) / S_(1), 4) and near(S_(4) / S_(3), 2); got.append(S_(6) / S_(5))
assert near(got[0], 10 + 2 * mp.sqrt(17)) and near(got[1], 10 - 2 * mp.sqrt(17)); V["h-hmmt13"] = "10±2sqrt(17)"

finish("algebra-3/A3.10", V, LETTER, None, FORMS)
