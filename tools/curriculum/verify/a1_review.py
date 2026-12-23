#!/usr/bin/env python3
"""Independent verification of the Algebra I Review (js/data/curriculum/algebra-1/review.js).

The stated conditions are solved with sympy or searched directly, not by the written route; the letters are
the printed choices equal to the computed value. common.finish compares the results with the file and with
the live answer keys.

usage: python3 tools/curriculum/verify/a1_review.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, R, S = {}, sp.Rational, sp.sqrt
def let(i, value, choices):
    """The letter of the one printed choice equal to the computed value."""
    hits = [c for c, v in zip("ABCDE", choices) if abs(float(v) - float(value)) < 1e-9]
    assert len(hits) == 1, (i, float(value), hits); V[i] = hits[0]
def one(it): g = list(it); assert len(g) == 1, g; return g[0]
x, y, z, a, b, c, d, k, m, n, r, s, t, v = sp.symbols("x y z a b c d k m n r s t v")

w = 100
for i in range(99, 0, -1): w = i * w - 4 * (i + w) + 20
V["rv-diamond"] = w
so = sp.solve([sum(a + i * d for i in range(100)) - 100, sum(a + i * d for i in range(100, 200)) - 200], [a, d]); let("rv-two", so[d], (R(1, 10000), R(1, 1000), R(1, 100), R(1, 10), 1))
let("rv-frac", max(R(i + j, i) for i in (-4, -3, -2) for j in (2, 3, 4)), (-1, R(-1, 2), 0, R(1, 2), 1))
def tank(q):
    salt = R(36, 100) * 60
    for _ in range(2): salt -= salt * q / 60
    return salt / 60
V["rv-tank"] = one(q for q in sp.solve(tank(x) - R(16, 100), x) if 0 < q <= 60); assert tank(20) == R(16, 100)
P = sp.expand(k * (x + 1) * (x - 2) ** 2); P = P.subs(k, one(sp.solve(P.subs(x, 0) - 8, k))); V["rv-cubic"] = P.subs(x, 3); assert sp.factor(P - 8) == 2 * x ** 2 * (x - 3)
e = 3 / (x + 4) - 4 / (x + 3) - 4 / (x - 3) + 3 / (x - 4); let("rv-poles", one(q for q in sp.solve(e, x) if q > 0), (S(21), 3 + S(7), 6, S(37), 4 + S(13)))
q = one(q for q in sp.solve(60 / (v - 5) - 60 / v - 1, v) if q > 5); V["rv-trip"] = R(120) / (60 / q + 60 / (q - 5))
so = one(q for q in sp.solve([x ** 2 - 3 * y, 2 * y - x - 9], [x, y], dict=True) if q[x] > 0 and q[y] > 0); let("rv-insert", so[x] + so[y], (R(27, 2), R(45, 4), R(21, 2), 10, R(19, 2)))
V["rv-machine"] = sum(sum(-1 <= 1 + e_ * math.sqrt(j) <= 5 for e_ in (1, -1)) == 2 for j in range(1, 30))
V["rv-cards"] = min(e1 + e2 for i in range(1, 24) for e1 in range(1, 40) for e2 in range(1, 40) if 4 * i <= 5 * e1 <= 6 * i and 4 * (24 - i) <= 5 * e2 <= 6 * (24 - i))
so = one(q for q in sp.solve(sp.Poly(a * (b * x + a) + b - x, x).coeffs(), [a, b], dict=True) if q[a].is_real); let("rv-inverse", so[a] + so[b], (2, -1, 0, 1, -2))
q = sp.real_root(R(1012), 3); rr = -2 * q; ss = sp.simplify(rr ** 2 / 4); assert sp.simplify(rr * ss + 2024) == 0; V["rv-roots"] = q
V["rv-trees"] = min(i * i + 5 * j + (10 - i - j) ** 3 for i in range(11) for j in range(11 - i))
V["rv-interval"] = one(q for q in range(1, 60) if q * q > 24 and sp.sqrt(q * q - 24) == 5)
vals = {round(float(i - j), 6) for i, j in [(q, q ** 2) for q in sp.solve(-x + x ** 2 - 3, x) if q < 0] + [(q, -q ** 2) for q in sp.solve(x - x ** 2 - 3, x) if q.is_real and q > 0]}; let("rv-nearest", one(vals), (-3, -1, 2, 3, 5))
bad = [q for q in [R(i, 12) for i in range(-60, 61)] if not [p for p in sp.solve(x + 2 - q * x, x) if p != 2]]; V["rv-forbidden"] = sum(bad); assert len(bad) == 2
so = one(q for q in sp.solve([x * y - (x - y) + 2 * y, x - y * (x * y - 2 * y)], [x, y], dict=True) if q[y] != 0); T = [so[x] + so[y], so[x] - so[y], so[x] * so[y], so[x] / so[y]]; assert T[1] - T[0] == T[2] - T[1] == T[3] - T[2]; let("rv-fifth", 2 * T[3] - T[2], (R(-15, 8), R(-6, 5), 0, R(27, 20), R(123, 40)))
u, cnt = 1, 0
while u < 10 ** 6: cnt += 1; u = 2 * u + 3
V["rv-double"] = cnt
let("rv-pairs", sum(i * i <= 4 * j and j * j <= 4 * i for i in range(1, 60) for j in range(1, 60)), (4, 6, 8, 12, 16))
V["rv-tenth"] = sum(4 + 9 * i for i in range(1, 60) if 24 in range(4, 40, i) and 34 in range(4, 40, i))
V["rv-gap"] = next(i for i in range(1, 999) if sp.N(S(i + 3) - S(i), 40) < R(1, 10))
assert all((1 + R(40, i)) * (1 + R(40, 40 - i)) >= 9 for i in range(1, 40)) and (1 + 2) * (1 + 2) == 9
num, turn, said = 0, 0, []
while len(said) < 2019:
    turn += 1
    for _ in range(turn):
        num += 1
        if turn % 3 == 1: said.append(num)
let("rv-count", said[2018], (5743, 5885, 5979, 6001, 6011))
best, tri = 0, [q for q in itertools.product(range(1, 9), repeat=3) if sum(q) <= 10]
for q in tri:
    for d4 in range(1, 9):
        if q[1] + q[2] + d4 > 10: continue
        for d5 in range(1, 9):
            if q[2] + d4 + d5 > 10: continue
            for d6 in range(1, 9):
                d7 = 25 - sum(q) - d4 - d5 - d6
                if d7 >= 1 and d4 + d5 + d6 <= 10 and d5 + d6 + d7 <= 10: best = max(best, q[1])
V["rv-mail"] = best
V["rv-ratio"] = one(q for q in sp.solve(19 * (r ** 2 + 1) * r - 25 * r ** 2 - 6 * (r ** 4 + 1), r) if q.is_real and q > 1)
let("rv-product", max(j for i in sp.divisors(2010) if 2 <= i <= 2010 // i for j in range(2, 2011) if (i - 1) % (j - 1) == 0 and (2010 // i - 1) % (j - 1) == 0), (2, 3, 8, 288, 2009))
G = [a + i * d + c * r ** i for i in range(4)]; so = one(q for q in sp.solve([G[0], G[1], G[2] - 1, G[3]], [a, d, c, r], dict=True) if q[r] not in (0, 1)); V["rv-mixed"] = (a + 9 * d + c * r ** 9).subs(so)
cnt = 0
for M in range(1, 400):
    # y = x^2 - Mx/5 + n/5 through P and Q with horizontal distance 5 and rise 12
    w = R(M, 5) + R(12, 5); rr, tt = (w - 5) / 2, (w + 5) / 2; g = lambda q: q * q - R(M, 5) * q; assert g(tt) - g(rr) == 12
    N = (27 - rr - tt - g(rr) - g(tt)) * R(5, 2); cnt += bool(N == int(N) and 1 <= N <= 1000)
let("rv-thirteen", cnt, (28, 26, 27, 29, 25))
got = set()
for B, C in itertools.product(range(-60, 61), repeat=2):
    for A in (-3, -2, -1, 1, 2, 3):
        if B and C:
            F = lambda q: R(A, 2) * q * q + R(B, 2) * q + R(C, 2)
            if F(1) != -F(-1) and F(F(1)) == 0 == F(-F(-1)): got.add(F(0))
V["rv-ff"] = one(got)
P0 = lambda q: q ** 3 + 313 * q ** 2 - 77 * q - 8; q = x
for i in range(20, 0, -1): q = q - i
V["rv-shift"] = sp.Poly(sp.expand(P0(q)), x).coeff_monomial(x)
finish("algebra-1/review", V)
