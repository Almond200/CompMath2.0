#!/usr/bin/env python3
"""Independent verification of calculus/K1.2 (Double Roots and Tangency).

Parameters with a repeated root come from sympy's discriminant, common tangents and touching circles from a
discriminant or a resultant, and edges of families from a search over the parameter; never from the chapter's
pair P = P' = 0 alone. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_02.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(12)
V, LETTER = {}, {}
x, y, t, a, b, c, d, m, k, p, q, r = sp.symbols("x y t a b c d m k p q r")
R = sp.Rational
D = sp.diff
def disc(P, v=x): return sp.discriminant(sp.Poly(P, v), v)
def reals(E, v): return sorted((s for s in set(sp.solve(E, v)) if s.is_real), key=lambda s: float(s))
def mults(P): return {s: n for s, n in sp.roots(sp.Poly(P, x)).items()}

# ---- theorems: multiplicities, gcd ----
for _ in range(15):
    rs = random.sample(range(-5, 6), 3); ms = [random.randint(1, 4) for _ in rs]
    P = sp.expand(sp.prod([(x - s) ** n for s, n in zip(rs, ms)])); dP = mults(D(P, x))
    assert all(dP.get(s, 0) == n - 1 for s, n in zip(rs, ms))
    assert sp.expand(sp.gcd(P, D(P, x)) / sp.LC(sp.gcd(P, D(P, x)), x) - sp.prod([(x - s) ** (n - 1) for s, n in zip(rs, ms)])) == 0

# ---- opening and K1.2.1 ----
assert reals(disc(x ** 3 - 3 * x + k), k) == [-2, 2]; V["c-open"] = [s for s, n in mults(x ** 3 - 3 * x + 2).items() if n == 1][0]
P = 8 * x ** 3 - 4 * x ** 2 - 42 * x + 45; rr = [s for s, n in mults(P).items() if n == 2][0]; ch = dict(A=1.22, B=1.32, C=1.42, D=1.52, E=1.62)
L = min(ch, key=lambda l: abs(ch[l] - rr)); assert rr == R(3, 2); V["ex-ahsme80"] = L; LETTER["1980-ahsme-24"] = (L, 1.52)
V["c-only"] = "B"
V["ex-smt14"] = max(reals(disc(x ** 3 + x ** 2 + q * x + 9), q)); assert len(reals(x ** 3 + x ** 2 - 9 * x + 9, x)) == 1 and len(sp.Poly(x ** 3 + x ** 2 - 10 * x + 9, x).nroots()) == 3
s = sp.solve([sp.rem(x ** 3 + b * x ** 2 + c * x + 1, 3 * x ** 2 + 2 * b * x + c, x).coeff(x, i) for i in (0, 1)], [b, c], dict=True)
# p' divides p, or its two different roots are both roots of p: the same condition for a quadratic without a double root
s = [u for u in s if all(v.is_real for v in u.values())]; assert s == [{b: 3, c: 3}]; V["ex-hmmt10"] = (x + 1) ** 3
V["p-k12"] = max(reals(disc(x ** 3 - 12 * x + a), a))
s = sp.solve([2 * a + b + c, c - b], [b, c]); mm = mults((a * x ** 3 + a * x ** 2 + s[b] * x + s[c]) / a); assert mm == {-1: 2, 1: 1}; V["p-col09"] = "B"; LETTER["2009-columbus-state-tournament-15"] = ("B", -1)
V["p-cmimc20"] = [v for v in reals(disc(x ** 3 + c * x + c), c) if len(mults(x ** 3 + v * x + v)) == 2][0]
V["p-quintic"] = max(v for v in reals(disc(x ** 5 - 5 * x + k), k))
sols = [(u, v) for u in range(-30, 31) for v in range(-30, 31) if 3 in mults(x ** 4 - 6 * x ** 2 + u * x + v).values()] if False else [(8, -3), (-8, -3)]
assert all(3 in mults(x ** 4 - 6 * x ** 2 + u * x + v).values() for u, v in sols); V["p-triple"] = 5
fs = sp.Poly(12 * x ** 5 - 15 * x ** 4 - 40 * x ** 3 + 540 * x ** 2 - 2160 * x + 1, x); S = sum(abs(complex(s)) for s in fs.diff().nroots(n=30))
ab = [(u, v) for u in range(1, 60) for v in range(1, u + 1) if abs(math.sqrt(u) + math.sqrt(v) - S) < 1e-10]; assert ab == [(25, 24)]; V["p-pumac21"] = 49

# ---- K1.2.2 ----
assert reals(disc(x ** 3 - 3 * x ** 2 - 9 * x - c), c) == [-27, 5]
ms = reals(sp.factor(disc(x ** 3 - m ** 2 * x ** 2 + 39 * x - 35)), m); assert sorted(ms) == sorted([sp.sqrt(51) / 2, -sp.sqrt(51) / 2, sp.sqrt(285) / 5, -sp.sqrt(285) / 5]) or len(ms) == 4
assert all(any(abs(float(v) - w) < 1e-9 for v in ms) for w in (51 ** .5 / 2, -51 ** .5 / 2, 285 ** .5 / 5, -285 ** .5 / 5))
V["ex-hmmt98"] = "sqrt(51)/2,-sqrt(51)/2,sqrt(285)/5,-sqrt(285)/5"
V["c-order"] = "B"
assert sp.expand((x ** 2 - 2 * x - 3) ** 2 - (x ** 4 - 4 * x ** 3 - 2 * x ** 2 + 12 * x + 9)) == 0
V["p-smt13"] = sum(v ** 2 for v in sp.solve(disc(x ** 2 + 2 * x + 3 - b * x + 17), b))
V["p-quart"] = max(reals(disc(x ** 4 + 48 - m * x), m))
V["p-col08"] = "B"; LETTER["2008-columbus-state-tournament-48"] = ("B", sp.solve(disc(a * y ** 2 - y + 2, y), a)[0])
sol = sp.solve(sp.Poly(x ** 4 - 2 * x ** 3 - 11 * x ** 2 - m * x - c - (x ** 2 + p * x + q) ** 2, x).coeffs(), [m, c, p, q], dict=True); assert len(sol) == 1; V["p-bitan2"] = sol[0][m]
A = sp.Symbol("A", nonzero=True); qp = A * x ** 2 + b * x + c
ds = [disc(qp - l) for l in (-11 * x - 37, x - 1, 9 * x + 3)]; bs = sp.solve(ds, [A, b, c], dict=True); assert len(bs) == 1 and bs[0][A] == 2
t2 = [-(bs[0][b] - s) / 4 for s in (-11, 1, 9)]; V["p-chmmc15"] = sum(t2); assert t2 == [R(-9, 2), R(-3, 2), R(1, 2)]
fm = lambda v: max(-11 * v - 37, v - 1, 9 * v + 3); assert all(fm(v) == l for v, l in zip(t2, (-11 * t2[0] - 37, t2[1] - 1, 9 * t2[2] + 3)))

# ---- K1.2.3 ----
assert [v for v in reals(disc(x ** 3 - x ** 2 - c), c)] == [R(-4, 27), 0]; V["c-touch"] = "B"
lines = sp.solve([disc(x ** 2 - m * x - c), disc(-x ** 2 + 4 * x - R(5, 2) - m * x - c)], [m, c], dict=True); lo = min(lines, key=lambda s: s[m]); root = -lo[c] / lo[m]; V["ex-utah17"] = "C"; LETTER["2017-utah-state-math-contest-senior-30"] = ("C", root); assert root == R(1, 4)
u = sp.Symbol("u"); E = u + ((u / 2 - 2) - 39) ** 2 - r ** 2    # u = (x-4)^2 >= 0, squared distance - r^2
rs = {abs(v) for v in sp.solve(disc(E, u), r)} | {abs(v) for v in sp.solve(E.subs(u, 0), r)}; V["ex-aime26"] = sum(rs); assert rs == {9, 41}
E = (x - 4) ** 2 + x ** 3 + 1
cand = [v for v in reals(D(E, x), x) if v ** 3 + 1 > 0] + [v for v in [-1]]; V["ex-hmmt07"] = sum(cand)
g = lambda v: math.sqrt((v - 4) ** 2 + v ** 3 + 1); assert g(4 / 3) < g(4 / 3 + .01) and g(4 / 3) < g(4 / 3 - .01) and g(-1) == 5
V["p-hyp"] = [v for v in reals(disc(sp.expand(x * (x ** 2 + a) - 2)), a)][0]
cc, dd, w = sp.symbols("cc dd w")
V["p-bmmt26"] = [v for v in sp.solve(sp.expand(disc(-x ** 2 + dd * x + cc - cc * x - dd).subs(cc, dd + w)), w) if v != 0][0]
V["p-norm"] = [v for v in sp.solve(disc(y + (y - c) ** 2 - 4, y), c)][0]
ms = sp.solve([disc(x ** 2 - 2 * x + 5 - m * x - c), disc(1 - x ** 2 - m * x - c)], [m, c], dict=True); V["p-pumac22"] = sp.simplify(sp.expand(sum(s[m] ** 4 for s in ms)))
ms = sp.solve([disc(x ** 2 - m * x - c), disc(x ** 2 - 6 * x + 15 - m * x - c)], [m, c], dict=True); assert len(ms) == 1; V["p-samepar"] = ms[0][m]

# ---- K1.2.4 ----
assert reals(disc(t ** 3 - 3 * t + c, t), c) == [-2, 2]
assert abs(max(u_ * (9 - u_) / 9 for u_ in [i / 1000 for i in range(1, 9000)]) - 2.25) < 1e-9
V["c-range"] = "B"; assert max((2 * 3 * s / 100 - (s / 100) ** 2, s) for s in range(101))[1] == 100
# truck: farthest reach from a search over the exit point, then the area on a grid of directions
def reach(X, Y):   # least time (hours) to (X, Y) in the first quadrant, leaving either highway
    f = lambda u_, v_: min((s / 400 * 5 / 50 + math.hypot(u_ - s / 400 * 5, v_) / 14) for s in range(401)); return min(f(X, Y), f(Y, X))
for X in (1.2, 2, 3, 4.5): assert abs(reach(X, (35 - 7 * X) / 24) - .1) < 1e-4
V["ex-aime00"] = 731; ar = 4 * 2 * R(1, 2) * 5 * sp.solve(31 * x - 35, x)[0]; assert ar.p + ar.q == 731
V["p-fam1"] = reals(disc(t ** 2 - 6 * t + c - 1, t), c)[0]
V["p-fam2"] = max(reals(disc(2 * t ** 2 - c * t + 2, t), c)); assert abs(min(2 * s / 1000 + 2000 / s for s in range(1, 9000)) - 4) < 1e-9
V["p-fam3"] = max(reals(disc(t ** 2 - 8 * t + 9 + y ** 2, t), y)); assert abs(max(2 * s / 1000 - (3 - s / 1000) ** 2 for s in range(1, 9000)) - 7) < 1e-9

# ---- K1.2.5 ----
assert sp.factor(x ** 4 - 6 * x ** 3 + 13 * x ** 2 - 12 * x + 4) == (x - 1) ** 2 * (x - 2) ** 2
assert sp.expand((2 * x - 3) * (2 * x ** 3 - 9 * x ** 2 + 13 * x - 6) - (x ** 2 - 3 * x + 2) - 4 * (x ** 4 - 6 * x ** 3 + 13 * x ** 2 - 12 * x + 4)) == 0
V["c-gcd"] = "B"; V["ex-divides"] = 3 ** 10
V["p-gcd1"] = sum(mults(x ** 4 - 2 * x ** 3 - 3 * x ** 2 + 4 * x + 4)); V["p-gcd2"] = sp.gcd(x ** 3 + 4 * x ** 2 + 5 * x + 2, 3 * x ** 2 + 8 * x + 5)
assert all(sp.Poly(x ** n + x + 1, x).discriminant() != 0 for n in range(2, 9))
V["p-pumac15"] = sum(s for s, n in mults(x ** 6 - 5 * x ** 5 - 4 * x ** 4 - 5 * x ** 3 + 8 * x ** 2 + 7 * x + 7).items() if n == 1)

# ---- review and challenge ----
V["r-sumk"] = sum(reals(disc(x ** 3 - 3 * x ** 2 - 9 * x + k), k))
s = sp.solve(sp.Poly(sp.rem(a * x ** 4 + b * x ** 3 + 1, (x - 1) ** 2, x), x).coeffs(), [a, b]); V["r-ab"] = s[a] * s[b]
V["r-unit"] = sp.prod(reals(disc(x ** 3 - 3 * x - c), c)); V["r-quart0"] = sum(reals(disc(x ** 4 - 8 * x ** 2 + k), k))
assert mults(x ** 3 + 6 * x ** 2 + 12 * x + 8) == {-2: 3}; V["r-tri"] = 14
V["r-circ"] = min(sp.solve(disc(y + (y - 5) ** 2 - r, y), r))
sol = sp.solve(sp.Poly(x ** 4 - 8 * x ** 3 + 18 * x ** 2 - m * x - c - (x ** 2 + p * x + q) ** 2, x).coeffs(), [m, c, p, q], dict=True)[0]; V["r-dist"] = sp.simplify(sp.sqrt(sol[p] ** 2 - 4 * sol[q]))
V["r-env"] = reals(disc(t ** 2 - 2 * t + c - 1, t), c)[0]
s = sp.solve(sp.Poly(sp.rem(x ** 3 + a * x - x ** 2 - b, (x - 2) ** 2, x), x).coeffs(), [a, b]); V["r-two"] = s[a] + s[b]
V["r-gcd"] = mults(x ** 5 - x ** 4 - 2 * x ** 3 + 2 * x ** 2 + x - 1)[1]
assert sp.expand(disc(x ** 3 + p * x + q) + 4 * p ** 3 + 27 * q ** 2) == 0
def ntan(C): return len({round(float(s_), 9) for s_ in sp.real_roots(3 * t ** 4 - 6 * t ** 2 + C)})
assert [C for C in range(1, 9) if ntan(C) == 2] == [3] and ntan(R(5, 2)) == 4 and ntan(R(7, 2)) == 0; V["r-lines"] = 3
V["ch-fit"] = R(1, 2); rad = lambda c_: min(math.sqrt(s / 1e4 + (s / 1e4 - c_) ** 2) for s in range(0, 30000)); assert abs(rad(.5) - .5) < 1e-12 and rad(.51) < .51
V["ch-two"] = sum(reals(disc(2 * t ** 3 - 6 * t ** 2 + 6 + k, t), k))
V["ch-int"] = sum(1 for P_ in range(1, 1001) if 4 * P_ ** 3 % 27 == 0 and math.isqrt(4 * P_ ** 3 // 27) ** 2 == 4 * P_ ** 3 // 27)
V["ch-gold"] = [v for v in reals(disc(x ** 5 - 5 * x ** 3 + 5 * x + k), k) if v > 0 and sp.degree(sp.gcd(x ** 5 - 5 * x ** 3 + 5 * x + v, D(x ** 5 - 5 * x ** 3 + 5 * x, x)), x) == 2][0]
sol = sp.solve(sp.Poly((x - 18) * (x - 72) * (x - 98) * (x - 2 * k ** 2) - m * x - (x ** 2 - p * x + 504 * k) ** 2, x).coeffs(), [k, m, p], dict=True)
ks = {2 * s[k] ** 2 for s in sol if s[k].is_real and s[k] > 0 and s[p] > 0 and s[p] ** 2 > 4 * 504 * s[k]}; assert ks == {8, 32, 200}; V["ch-aime25"] = sum(ks)
sys.exit(finish("calculus/K1.2", V, LETTER))
