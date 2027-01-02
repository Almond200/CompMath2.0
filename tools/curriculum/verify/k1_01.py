#!/usr/bin/env python3
"""Independent verification of calculus/K1.1 (The Derivative of a Polynomial).

Derivatives are taken by sympy, remainders by polynomial division, and tangent lines from double roots
(a discriminant or a factorization), never by the chapter's shortcut alone. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_01.py
"""
import random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(11)
V, LETTER = {}, {}
x, h, t, a, b, c, d, m, k = sp.symbols("x h t a b c d m k")
R = sp.Rational
D = sp.diff
def coef_h(P, at): return sp.Poly(sp.expand(P.subs(x, at + h)), h).coeff_monomial(h)
def rem(P, Q): return sp.expand(sp.rem(sp.Poly(P, x), sp.Poly(Q, x)).as_expr())
def tangents_from(f, p):
    """Slopes of the lines through p that leave a double root on y = f(x) (roots of the discriminant)."""
    return sp.Poly(sp.discriminant(sp.Poly(f - (p[1] + m * (x - p[0])), x), x), m)

# ---- the theorems on random polynomials ----
for _ in range(20):
    P = sum(random.randint(-5, 5) * x ** i for i in range(6)); Q = sum(random.randint(-5, 5) * x ** i for i in range(4)) + 7 * x ** 4
    at = random.randint(-4, 4); p1 = coef_h(P, at); q1 = coef_h(Q, at)
    assert p1 == D(P, x).subs(x, at) and coef_h(P * Q, at) == p1 * Q.subs(x, at) + P.subs(x, at) * q1
    assert rem(P, (x - at) ** 2) == sp.expand(P.subs(x, at) + p1 * (x - at))
    sh = sp.Poly(sp.expand(P.subs(x, at + h)), h)
    assert all(sh.coeff_monomial(h ** i) == D(P, x, i).subs(x, at) / sp.factorial(i) for i in range(1, 6))
    if Q.subs(x, at): assert sp.limit(((P / Q).subs(x, at + h) - (P / Q).subs(x, at)) / h, h, 0) == (p1 * Q.subs(x, at) - P.subs(x, at) * q1) / Q.subs(x, at) ** 2
assert [((2 + s) ** 3, 8 + 12 * s, (2 + s) ** 3 - 8 - 12 * s) for s in (R(1, 10), R(1, 100), R(1, 1000))] == [
    (R("9.261"), R("9.2"), R("0.061")), (R("8.120601"), R("8.12"), R("0.000601")), (R("8.012006001"), R("8.012"), R("0.000006001"))]

V["c-open"] = coef_h(x ** 3, 3)
V["ex-limit"] = sp.limit((x ** 2 - 1) / (x - 1), x, 1); LETTER["1950-ahsme-40"] = ("D", 2)
V["ex-square"] = sp.solve(coef_h(x ** 2 - 3 * x + 1, a), a)[0]; assert coef_h(x ** 2 - 3 * x + 1, 2) == 1
V["c-mean"] = "B"
V["p-first"] = coef_h(x ** 2 + 5 * x, 3)
f = 7 - 2 * h + 9 * h ** 2 - h ** 3; V["p-read"] = f.subs(h, 0) + D(f, h).subs(h, 0)
V["p-cube"] = coef_h(2 * x ** 3, -1)
V["p-chord"] = sp.solve(2 * x - R(25 - 1, 5 - 1), x)[0]
u, w = sp.symbols("u w"); q = a * (x - u) * (x - w)
assert sp.expand(D(q, x).subs(x, u) + D(q, x).subs(x, w)) == 0; V["p-utah19"] = "B"; LETTER["2019-utah-state-math-contest-senior-2"] = ("B", "-p")

V["c-poly"] = D(x ** 4 - 6 * x ** 3 + 5 * x - 9, x); V["c-prod"] = "B"; assert D(x ** 5, x) == 5 * x ** 4
V["ex-factors"] = D(sp.prod([x - i for i in range(11)]), x).subs(x, 3)
F0, F1, G1, H1 = sp.symbols("F0 F1 G1 H1")   # f, g, h = 1, 2, 3 at 0
s = sp.solve([G1 * 3 + 2 * H1 - 4, H1 * 1 + 3 * F1 - 5, F1 * 2 + 1 * G1 - 6], [F1, G1, H1]); V["ex-hmmt02"] = s[F1] * 6 + s[G1] * 3 + s[H1] * 2
V["p-value"] = D(4 * x ** 5 - 3 * x ** 2 + 7 * x - 2, x).subs(x, 1)
V["p-hmmt08a"] = sum(range(1, 101))
V["p-prodval"] = D(sp.expand((x ** 2 + 1) * (x ** 3 - 2)), x).subs(x, 2)
p = x ** 2 + b * x + c; s = sp.solve(sp.Poly(p - D(p, x) - (x + 1) ** 2, x).coeffs(), [b, c]); V["p-hmmt10a"] = p.subs(s).subs(x, 5)
P = D(sp.prod([x - i for i in range(1, 13)]), x); V["p-ratio"] = R(P.subs(x, 5), P.subs(x, 9))
V["p-trinomial"] = sum(i * co for (i,), co in sp.Poly((1 + x + x ** 2) ** 10, x).terms())
p = (x + 3) ** 2; assert sp.expand(D(p, x) ** 2 - 4 * p) == 0 and p.subs(x, 0) == 9; V["p-square"] = p.subs(x, 1)

f = 6 / x; T = f.subs(x, 3) + D(f, x).subs(x, 3) * (x - 3); V["ex-hyper"] = T.subs(x, 0) * sp.solve(T, x)[0] / 2; LETTER["2006-columbus-state-tournament-40"] = ("A", 12)
V["ex-level"] = max(sp.solve(D(x / (x ** 2 + 1), x), x)); assert set(sp.solve(D(x / (x ** 2 + 1), x), x)) == {1, -1}
V["p-recip"] = D(3 / x ** 2, x).subs(x, 2); V["p-quot"] = D((2 * x + 3) / (x - 1), x).subs(x, 2)
V["p-slope5"] = sum(sp.solve(D((3 * x + 1) / (x + 2), x) - 5, x))
f = k / x; T = f.subs(x, t) + D(f, x).subs(x, t) * (x - t); assert sp.simplify(T.subs(x, 0) * sp.solve(T, x)[0] / 2 - 2 * k) == 0; V["p-smt22"] = 1
# 12/x = 2 + m(x - 4) as m x^2 + (2 - 4m) x - 12 = 0 with discriminant 0
V["p-point"] = sum(sp.solve(sp.expand((2 - 4 * m) ** 2 + 48 * m), m))

assert sp.factor(x ** 3 - (3 * x - 2)) == (x - 1) ** 2 * (x + 2); V["c-once"] = "C"
assert set(sp.solve(tangents_from(x ** 2, (1, -3)).as_expr(), m)) == {6, -2}
V["ex-amc14"] = sum(sp.solve(tangents_from(x ** 2, (20, 14)).as_expr(), m)); LETTER["2014-amc-12b-17"] = ("E", 80)
def tan(f, at): return f.subs(x, at) + D(f, x).subs(x, at) * (x - at)
V["p-col04"] = tan(x ** 2, 1).subs(x, 0); LETTER["2004-columbus-state-tournament-49"] = ("E", -1)
V["p-utah18"] = sp.solve(tangents_from(x ** 2, (1, 1)).as_expr(), m)[0]; LETTER["2018-utah-state-math-contest-senior-30"] = ("C", 2)
V["p-yint"] = tan(x ** 3 - x, 2).subs(x, 0)
f = x ** 3 + a * x + b; s = [s for s in sp.solve(sp.expand(D(f, x).subs(x, a) - D(f, x).subs(x, b)), b) if s != a]; assert s == [-a]; V["p-hmmt05"] = sp.expand(f.subs(b, -a).subs(x, 1))
V["p-hmmt08b"] = [r for r in sp.solve(tangents_from(x ** 3 + x + 16, (0, 0)).as_expr(), m) if r.is_real][0]
V["p-from1"] = sum(set(sp.solve(tangents_from(x ** 3, (1, 0)).as_expr(), m)))

assert rem(x ** 100, (x - 1) ** 2) == 100 * x - 99 and rem(x ** 50, (x - 1) ** 2 * (x + 1)) == 25 * x ** 2 - 24
r6 = rem(x ** 4 - 4 * x ** 3 + 6 * x ** 2 - 3 * x, x ** 2 - 2 * x + 1); assert r6 == x - 1; V["ex-col19"] = "B"; LETTER["2019-columbus-state-tournament-6"] = ("B", "x-1")
V["c-facts"] = "B"
r29 = rem(x ** 4 - 5 * x ** 3 + 14 * x ** 2 - 15 * x + 10, x ** 2 - 2 * x + 1); assert r29 == 2 * x + 3; V["p-col04r"] = "D"; LETTER["2004-columbus-state-tournament-29"] = ("D", "2x+3")
V["p-rem20"] = rem(x ** 20 + 3 * x ** 5, (x + 1) ** 2)
P = a * x ** 3 + b * x ** 2 + c * x + d
s = sp.solve([P.subs(x, 0) - 1, D(P, x).subs(x, 0) - 2, P.subs(x, 1) - 3, D(P, x).subs(x, 1)], [a, b, c, d]); V["p-herm"] = P.subs(s).subs(x, 2)
P2 = x ** 3 + 2 * x ** 2 - 2 * x + 1; assert rem(P2, (x - 1) ** 2) == 5 * x - 3 and rem(P2, (x + 1) ** 2) == -3 * x + 1; V["p-tworem"] = P2.subs(x, 3)
V["p-even"] = rem(x ** 2026, (x ** 2 - 1) ** 2)

P = 2 * x ** 3 - 5 * x ** 2 + x + 3; assert sp.expand(1 + 5 * (x - 2) + 7 * (x - 2) ** 2 + 2 * (x - 2) ** 3 - P) == 0
def shifted(P, at, i): return sp.Poly(sp.expand(P.subs(x, at + h)), h).coeff_monomial(h ** i)
V["ex-aime86"] = shifted(sum((-x) ** i for i in range(18)), -1, 2)
V["c-second"] = D(x ** 5 - 2 * x ** 3, x, 2).subs(x, 1)
V["p-coef2"] = shifted(x ** 4, 3, 2)
f = c * x ** 3; V["p-hmmt06"] = [r for r in sp.solve(sp.Poly(f - D(f, x) * D(f, x, 2), x).coeffs()[0], c) if r][0]
V["p-geo20"] = shifted(sum(x ** i for i in range(21)), 1, 2)
V["p-cuberem"] = rem(x ** 10, (x - 1) ** 3)
P = 1 + (x - 2) ** 4; assert [D(P, x, i).subs(x, 2) for i in (1, 2, 3)] == [0, 0, 0]; V["p-flat"] = P.subs(x, 5)

V["r-slope"] = coef_h(3 * x ** 4 - x ** 2 + 6, -2)
V["r-level"] = sp.solve(sp.discriminant(x ** 2 - 6 * x + 11 - c, x), c)[0]
V["r-fact"] = coef_h(sp.expand(sp.prod([x + i for i in range(7)])), 0)
V["r-rem7"] = rem(x ** 7 - x, (x - 1) ** 2)
ts = sp.solve(tangents_from(x ** 2, (0, -4)).as_expr(), m); A, B = [sp.Point(s / 2, s ** 2 / 4) for s in ts]; V["r-tri"] = abs(sp.Triangle(A, B, sp.Point(0, -4)).area)
V["r-frac"] = max(sp.solve(D(x / (x ** 2 + 4), x), x))
f = x ** 3 - 3 * x ** 2 + x; V["r-again"] = [r for r in sp.solve(f - tan(f, 2), x) if r != 2][0]
P = a * x ** 2 + b * x + c; s = sp.solve([P.subs(x, 1) - 2, D(P, x).subs(x, 1) - 3, P.subs(x, 3) - 20], [a, b, c]); V["r-quad"] = P.subs(s).subs(x, 0)
V["r-coef3"] = shifted(x ** 5 + x ** 4, 1, 3)
P = x ** 3 + b * x ** 2 + c * x + d; s = sp.solve(sp.Poly(P + D(P, x) - (x ** 3 + 5 * x ** 2 + 6 * x + 3), x).coeffs(), [b, c, d]); V["r-sumder"] = P.subs(s).subs(x, 1)
s = sp.solve([tan(x ** 2, u) - t, tan(x ** 2, w) - t], [x, t], dict=True)[0]; assert sp.simplify(s[x] - (u + w) / 2) == 0 and sp.simplify(s[t] - u * w) == 0
V["r-common"] = rem(x ** 40, x * (x - 1) ** 2).subs(x, 3)

s = sp.solve(sp.Poly(tangents_from(x ** 2, (a, b)).as_expr(), m).coeffs()[-1] / sp.Poly(tangents_from(x ** 2, (a, b)).as_expr(), m).coeffs()[0] + 1, b)[0]; V["ch-perp"] = sp.solve(3 * a + 4 * s - 5, a)[0]
A, B, C = sp.Point(0, 0), sp.Point(d, d ** 2), sp.Point(d / 2, 0); ar = sp.Rational(1, 2) * abs(sp.Matrix([[B.x, B.y], [C.x, C.y]]).det()); V["ch-area"] = [r for r in sp.solve(d ** 3 / 4 - 54, d) if r.is_real][0]; assert sp.simplify(ar.subs(d, 6)) == 54
pts, q = [], 1
for _ in range(20):
    pts.append(q); q = [r for r in sp.roots(sp.Poly(x ** 3 - tan(x ** 3, q), x)) if r != q][0]
V["ch-chain"] = sum(1 for p in pts if abs(p) < 1000)
V["ch-div"] = [n for n in range(1, 60) if rem(n * x ** (n + 1) - (n + 1) * x ** n + 1, (x - 1) ** 3) == sp.expand(210 * (x - 1) ** 2)][0]
cs = sp.symbols("e0:6"); P = sum(ci * x ** i for i, ci in enumerate(cs))
s = sp.solve([(P + 1).subs(x, 1), D(P, x).subs(x, 1), D(P, x, 2).subs(x, 1), (P - 1).subs(x, -1), D(P, x).subs(x, -1), D(P, x, 2).subs(x, -1)], cs); V["ch-three"] = P.subs(s).subs(x, 2)
sys.exit(finish("calculus/K1.1", V, LETTER))
