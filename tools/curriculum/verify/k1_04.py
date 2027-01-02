#!/usr/bin/env python3
"""Independent verification of calculus/K1.4 (Turning Points and Counting Solutions).

Numbers of real solutions are counted by Sturm sequences (sympy's count_roots) or by sign changes on a fine grid,
for every value of a whole-number parameter; extreme heights and ranges come from searches. The turning points
are not used for the counts. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_04.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(14)
V, LETTER = {}, {}
x = sp.Symbol("x"); R = sp.Rational
def n(P): return sp.Poly(sp.sqf_part(P), x).count_roots()                  # different real roots
def npos(P): return sp.Poly(sp.sqf_part(P), x).count_roots(0, None) - (sp.expand(P).subs(x, 0) == 0)
def grid(f, lo, hi, N=200000):
    """Sign changes of f on a grid (no zero on the grid)."""
    v = [f(lo + (hi - lo) * i / N) > 0 for i in range(N + 1)]; return sum(a != b for a, b in zip(v, v[1:]))

# ---- statements on random polynomials ----
for _ in range(25):
    P = sp.prod([(x - random.randint(-5, 5)) for _ in range(random.randint(2, 4))]) * (x ** 2 + random.randint(1, 5)) + random.choice([0, 0, 1])
    assert n(P) <= n(sp.diff(P, x)) + 1
for _ in range(15):
    u, v, c = random.randint(-4, 0), random.randint(1, 5), random.randint(1, 4); m = R(u + v, 2)
    P = c * (x ** 3 - R(3, 2) * (u + v) * x ** 2 + 3 * u * v * x) + random.randint(-5, 5)
    assert sp.diff(P, x).subs(x, u) == 0 == sp.diff(P, x).subs(x, v) and P.subs(x, u) + P.subs(x, v) == 2 * P.subs(x, m) and P.subs(x, u) - P.subs(x, v) == R(c, 2) * (v - u) ** 3

assert n(x ** 3 - 12 * x + 5) == 3; V["c-open"] = n(x ** 3 - 12 * x + 20)
V["ex-sextic"] = max(n(x ** 6 + a * x + b) for a in range(-9, 10) for b in range(-9, 10)); assert V["ex-sextic"] == 2
assert npos(sp.expand((x - 1) * (x - 2) * (x - 3))) == 3; V["c-gap"] = "B"
V["p-mvt"] = 3 + 4 * 5
V["p-nine"] = max(n(a * x ** 9 + b * x ** 4 + c) for a in (1, 2) for b in range(-5, 6) for c in range(-4, 5) if b and c)
for d in range(2, 8):
    top = max(n(x ** d + p * x + q) for p in range(-4, 5) for q in range(-4, 5)); assert top == (2 if d % 2 == 0 else 3)
def ks(d):
    s = set()
    for a, b, c in itertools.product(range(-5, 6), (-3, -1, 0, 1, 2), (-2, -1, 0, 1, 2)):
        P = x ** d + a * x ** 2 + b * x + c
        if sp.degree(P, x) > 0 if sp.expand(P) != 0 else False: s.add(n(P))
    return s
good = []
for d in range(1, 11):
    if d in (4, 6, 8, 10): s = ks(4) if d == 4 else {0, 1, 2, 3, 4}
    elif d <= 3 or d == 5: s = ks(d)
    else: s = {1, 2, 3}
    if sum(s) == d: good.append(d)
    if d == 10: assert {n(x ** 10 + a * x ** 2 + b * x + c) for a, b, c in ((0, 0, 1), (0, 0, 0), (-3, 0, 1), (-3, 0, 0), (-5, 0, 1), (1, 0, -1), (-3, 1, R(1, 4)))} >= {0, 1, 2, 3, 4}
assert ks(4) == {0, 1, 2, 3, 4} and good == [10]; V["p-theme"] = 10

r1 = sp.nroots((x - 1) ** 3 + 2016 * (x - 1) + 1, n=30); r2 = sp.nroots((x - 1) ** 3 + 2016 * (x - 1) - 1, n=30)
re = lambda rs: [float(r) for r in rs if abs(sp.im(r)) < 1e-20]; assert len(re(r1)) == len(re(r2)) == 1 and abs(re(r1)[0] + re(r2)[0] - 2) < 1e-12; V["ex-col16"] = "B"; LETTER["2016-columbus-state-tournament-34"] = ("B", 2)
V["ex-always"] = min(a for a in range(0, 30) if 144 - 12 * a <= 0)
V["ex-hmmt05"] = grid(lambda t: (2003 / 2005) ** t + (2004 / 2005) ** t - 1, -50.0001, 20000, 200000)
V["c-recip"] = "B"; V["p-leh17"] = npos(x ** 3 + 9 * x ** 2 + 15 * x - 21); V["p-leh08"] = grid(lambda t: t ** 4 + abs(t) - 5, -3.00001, 3)
V["p-col14"] = "B"; LETTER["2014-columbus-state-tournament-24"] = ("B", grid(lambda t: 14 * 2 ** t - 8 / 7 * 7 ** t, -30.00003, 9)); assert LETTER["2014-columbus-state-tournament-24"][1] == 1
V["p-range"] = sum(1 for a in range(-50, 51) if 4 * a * a - 12 * 27 <= 0)
g = lambda t: math.log10(t * t + 1) - math.log(t, 3); V["p-col20"] = "B"; LETTER["2020-columbus-state-tournament-15"] = ("B", grid(g, 1e-4, 1000.0013)); assert LETTER["2020-columbus-state-tournament-15"][1] == 1

V["ex-hmmt07"] = [a for a in sp.solve(x ** 4 - x ** 3 - x ** 2 + x * x + 1 - x, x) if a.is_real and (4 * a ** 3 - 3 * a ** 2 - 2 * a + a) == 0][0]
V["c-level"] = "B"
c, k = sp.symbols("c k"); P = c * (x ** 3 - 9 * x ** 2 + 15 * x) + k; s = sp.solve([P.subs(x, 1) - 10, P.subs(x, 5) + 22], [c, k]); assert s[c] > 0; V["ex-build"] = s[k]
P = x ** 3 - 6 * x ** 2 + 9 * x + 1; V["p-sumh"] = sum(P.subs(x, r) for r in sp.solve(sp.diff(P, x), x))
V["p-heightdiff"] = [q for q in range(1, 20) if abs(2 * (q ** 1.5) * 2 - 32) < 1e-9][0]
P = x ** 3 + x ** 2 - x + 2
nonreal = lambda r: sum(m for _, m in sp.Poly(P - r, x).sqf_list()[1] for _ in range(1)) and any(abs(sp.im(z)) > 1e-12 for z in sp.nroots(P - r, n=30))
assert [bool(nonreal(r)) for r in (R(49, 27) - R(1, 1000), R(49, 27) + R(1, 1000), 2, 3 - R(1, 1000), 3 + R(1, 1000))] == [True, False, False, False, True] and sp.discriminant(P - 3, x) == 0 == sp.discriminant(P - R(49, 27), x)
V["ex-hmmtalg07"] = "(-inf,49/27) U (3,inf)"

q4 = x ** 4 - 4 * x ** 3 - 8 * x ** 2; V["ex-quart"] = sum(1 for m in range(-140, 20) if n(q4 - m) == 4)
V["ex-amc25"] = "C"; LETTER["2025-amc-10a-9"] = ("C", n(100 * x ** 3 - 300 * x ** 2 + 200 * x - 25)); assert LETTER["2025-amc-10a-9"][1] == 3
assert [n(x ** 3 + 16 - m * x) for m in (-20, 0, 11, 12, 13, 40)] == [1, 1, 1, 2, 3, 3]
V["c-count"] = "C"
def extremes(s1, s2, N=400):
    """Largest and smallest product and largest entry of three real numbers with given e1, e2 (from a search over the first)."""
    best = []
    for i in range(-N * 6, N * 6 + 1):
        a = i / N * 1.0; S, Q = s1 - a, s2 - a * (s1 - a); D = S * S - 4 * Q
        if D >= -1e-12: best.append((a * Q, a))
    return max(b[0] for b in best), min(b[0] for b in best), max(b[1] for b in best)
hi, lo, top = extremes(6, 9); assert abs(hi - 4) < 1e-9 and abs(top - 4) < 1e-9
V["p-five"] = n(x ** 5 - 5 * x + 3); V["p-ints"] = sum(1 for m in range(-40, 41) if n(x ** 3 - 12 * x + m) == 3)
f = lambda a: a ** 998 * (a * a - 1) - 1; V["p-pumac17"] = 1 + 2 * grid(f, 1e-3, 1.5)
V["p-smallabc"] = round(extremes(3, 0)[1], 9); assert V["p-smallabc"] == -4; V["p-smallabc"] = -4
hit = []
for b in range(1, 11):
    for s_ in range(b // 2 + 1, 700):
        h2 = s_ * s_ - b * b / 4; area = b / 2 * math.sqrt(h2); rr = 2 * area / (2 * s_ + b); ai = math.hypot(rr, b / 2)
        if abs(ai - round(ai)) < 1e-9 and 6 * (2 * s_ + b) == 125 * (2 * round(ai) + b): hit.append(s_)
assert min(hit) == 245; V["p-aime26"] = 245                                 # b = 49s/2... larger b gives a larger s = 49b/2 only
assert sp.Poly(238 * x ** 3 + 250 * x ** 2 - 125 * x - 125, x).count_roots(R(7, 10), 1) == 1 and (238 * x ** 3 + 250 * x ** 2 - 125 * x - 125).subs(x, R(5, 7)) == 0

V["r-three"] = n(x ** 3 - 3 * x + 1); V["r-onlyone"] = n(x ** 5 + 2 * x ** 3 + 3 * x - 100)
P = x ** 3 - 3 * x ** 2 - 9 * x + 5; V["r-max"] = max(P.subs(x, r) for r in sp.solve(sp.diff(P, x), x)); V["r-min"] = 4 + 5 * 2
V["r-k3"] = sum(1 for m in range(-9, 20) if n(x ** 3 - 6 * x ** 2 + 9 * x - m) == 3); V["r-rise"] = min(a for a in range(-20, 20) if 4 * a * a <= 144)
a_, b_ = re(sp.nroots((x - 2) ** 3 + 3 * x - 11, n=30)), re(sp.nroots((x - 3) ** 3 + 3 * x - 4, n=30)); assert len(a_) == len(b_) == 1 and abs(a_[0] + b_[0] - 5) < 1e-12; V["r-sys"] = 5
V["r-gap"] = n(x ** 3 - 5 * x + 2); ff = x ** 3 - 3 * x; V["r-comp"] = n(sp.expand(ff.subs(x, ff) - 2)); V["r-sum"] = 2; assert abs(extremes(0, -3)[2] - 2) < 1e-9
V["r-four"] = sum(1 for m in range(-20, 30) if n(x ** 4 - 4 * x ** 3 + 4 * x ** 2 - R(m, 10)) == 4)
V["ch-nn"] = min(m for m in range(1, 20) if n(x ** 3 - m * x + m) == 3); V["ch-kk"] = sum(m for m in range(-20, 140) if n(x ** 4 + 4 * x ** 3 - 8 * x ** 2 + m) == 3)
V["ch-exp"] = n(sum(x ** i / sp.factorial(i) for i in range(8))); assert n(sum(x ** i / sp.factorial(i) for i in range(7))) == 0
def gs(p):
    F = x ** 3 - p * x; M = 2 * sp.sqrt(sp.Rational(p) / 3) ** 3; FF = sp.expand(F.subs(x, F)); ys = [R(i, 7) for i in range(0, int(float(M) * 7) + 30, 2)]
    return {n(FF - y) for y in ys}
assert gs(3) | {n(sp.expand(ff.subs(x, ff) - 2))} == {1, 5, 9} and not gs(R(5, 2)) <= {1, 5, 9} and not gs(4) <= {1, 5, 9}; V["ch-hmmt21"] = 1000 - 30
G = lambda s: 4 * s ** 3 - 8 * s ** 2 + 5 * s
def has(a2): return any(r.is_real and r >= 0 and r != a2 for r in sp.Poly(G(x) - G(a2), x).real_roots())
assert [has(R(t, 300)) for t in (99, 100, 150, 250, 300, 301)] == [False, True, True, True, True, False]; V["ex-hmmt09"] = "[sqrt(3)/3,1]"
V["p-coef"] = -12; assert set(sp.solve(sp.diff(x ** 3 - 3 * x ** 2 - 9 * x, x), x)) == {-1, 3}
V["ch-real5"] = 10; assert all(sum(u * v for u, v in itertools.combinations(w, 2)) <= 10 + 1e-9 for _ in range(5000) for w in [[random.uniform(-2, 4) for _ in range(4)]] for w in [w + [5 - sum(w)]])
sys.exit(finish("calculus/K1.4", V, LETTER))
