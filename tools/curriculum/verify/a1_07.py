#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.7 (Rational Expressions and Rational Equations).

Simplifications are compared with the original at random rational inputs, equations are solved again by sympy or searched, integer questions are counted by brute force, and graph statements are tested with exact values.

usage: python3 tools/curriculum/verify/a1_07.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, R, q, N = sp.Rational, range, sp.sqrt, lambda e: sp.N(e, 50)
x, y, t, k, m, n, a, b, c = sp.symbols("x y t k m n a b c")
def let(iid, slug, key, value): V[iid] = key if key in "ABCDE" else value; L[slug] = (key, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def zero(e): return abs(N(e)) < sp.Float(10) ** -35
def roots(e, s=x):
    """real solutions of e = 0 at which e itself is defined"""
    p, d = sp.fraction(sp.together(e)); den = sp.prod([sp.fraction(sp.together(w))[1] for w in sp.Add.make_args(sp.sympify(e))])
    return sorted({w for w in sp.solve(sp.expand(p), s) if abs(sp.im(N(w))) < 1e-30 and not zero(den.subs(s, w))}, key=N)
random.seed(7); rnd = lambda: F(31 * random.randint(-9, 9) + random.randint(1, 30), 31)  # never an integer or half an integer
def same(e, g, *s): return all(e.subs(dict(z)) == g.subs(dict(z)) for z in ([(w, rnd()) for w in s] for _ in R(25)))
V["c-open"] = "C"; V["c-frac"] = "B"; V["c-rec"] = "C"; V["c-eq"] = "B"; V["c-graph"] = "B"
G = lambda v: F(v * v - 9) / (v - 3); assert G(0) == 3 and G(-3) == 0 and all(G(w - 3) == w for w in R(-9, 10) if w != 6)
assert F(9 - 4, 3 - 2) == 5 and roots((x ** 2 - 4) / (x - 2) - 5) == [3] and x + 2 - 4 == x - 2
assert sp.discriminant(x ** 2 - x + 1, x) == -3 and set(sp.solve(x ** 2 - x - 6)) == {3, -2} and F(1, 2 - 3) == -1 and F(1, 4 - 3) == 1
# text
assert same(1 / (x ** 2 - x) + 1 / (x ** 2 - 1), (2 * x + 1) / (x * (x - 1) * (x + 1)), x) and same(1 / (x - 1) - 2 / (x ** 2 - 1), 1 / (x + 1), x) and same(2 / (x - 1) + 3 / (x + 1), (5 * x - 1) / (x ** 2 - 1), x)
assert F(2 + 2, 2 - 1) == 4 and F(4 + 1, 2) == F(5, 2) and (F(1, 2) + F(1, 3)) / (F(1, 2) - F(1, 3)) == 5 and same((1 / a + 1 / b) / (1 / a - 1 / b), (b + a) / (b - a), a, b) and same(1 / (1 - 1 / x), x / (x - 1), x)
assert set(sp.solve(2 * x ** 4 - 9 * x ** 3 + 14 * x ** 2 - 9 * x + 2)) == {F(1, 2), 1, 2} and all(v + 1 / v == w for v, w in ((F(1, 3), F(10, 3)), (F(1, 2), F(5, 2)), (F(1), 2), (F(2), F(5, 2)), (F(3), F(10, 3))))
U = x + 1 / x; assert sp.expand(U ** 2 - 2 - x ** 2 - x ** -2) == 0 and sp.expand((x - 1 / x) ** 2 - U ** 2 + 4) == 0
assert roots(1 / (x - 1) + 1 / (x + 1) - 1) == [1 - q(2), 1 + q(2)] and roots(x / (x - 3) - 2 - 3 / (x - 3)) == [] and set(roots(60 / x - 60 / (x + 10) - 1)) == {20, -30} and (F(3) + 2, F(3) - 2) == (5, 1)
assert same((2 * x + 1) / (x - 1), 2 + 3 / (x - 1), x) and same((x ** 2 - 1) / (x - 1) ** 2, (x + 1) / (x - 1), x) and same((n + 9) / (n + 2), 1 + 7 / (n + 2), n)
for A, h, K in itertools.product((3, -4, F(1, 2)), (0, 2, -3), (-1, 0, 5)):
    f = lambda v: F(A) / (v - h) + K
    for p in R(1, 9): assert f(h + p) + f(h - p) == 2 * K and (f(h + p) - f(h + p + 1)) * A > 0 and (f(h - p - 1) - f(h - p)) * A > 0 and f(h + F(A) / p) == K + p
# A1.7.1
e = x / (x ** 2 - 5 * x + 6) + 2 / (x ** 2 - 3 * x + 2); g = (x + 3) / ((x - 1) * (x - 3)); assert same(e, g, x) and g.subs(x, 2) == -5 and e.subs(x, 0) == 1 == g.subs(x, 0)
s = sp.solve([(a / (x - 1) + b / (x - 2) - 2017 / ((x - 1) * (x - 2))).subs(x, v) for v in (0, 5)], [a, b]); assert s == {a: -2017, b: 2017}; ex("2017-columbus-state-tournament-10", "E", s[a] + s[b])
W = [v for v in R(1, 3000) if (v * v + 20 * v + 51) % (v * v + 4 * v + 3) == 0]; assert W == [1, 3, 7, 15]; ex("2018-bmmt-individual-15", "26", sum(W))
assert same((a ** 2 + b ** 2 - c ** 2 + 2 * a * b) / (a ** 2 + c ** 2 - b ** 2 + 2 * a * c), (a + b - c) / (a - b + c), a, b, c); ex("1960-ahsme-9", "E", "(a+b-c)/(a-b+c)")
let("p-09p", "2009-pascal-contest-8", "D", F(27 + 3, 9 - 3)); let("p-05f", "2005-fermat-contest-3", "E", (6 * F(1, 2) + 18 * F(2, 3)) / (12 * F(1, 2) + 6 * F(2, 3))); let("p-13c", "2013-cayley-contest-8", "E", F(3 + 6, 18))
w = sp.solve(x ** 2 - 10 * x + 20); let("p-58a", "1958-ahsme-13", "B", sp.nsimplify(sp.simplify(1 / w[0] + 1 / w[1]))); v = F(1, 5); let("p-04f", "2004-fermat-contest-7", "E", (v * v - 4) / (v * v - 2 * v)); s = sp.solve([1 / x - 2, 1 / x + 3 / y - 3], [x, y], dict=True); s = only(s); let("p-08f", "2008-fermat-contest-11", "D", s[x] + s[y])
let("p-15f", "2015-fermat-contest-17", "D", only(sp.solve((t + 1) / (t - 1) - 3, t))); r = only(sp.solve((5 * t + 3) / (3 * t + 5) - F(11, 13), t)); let("p-14c", "2014-columbus-state-tournament-16", "A", (7 * r + 4) / (4 * r + 7)); r = only(sp.solve((3 * t + 1) / (t - 3) + 2, t)); let("p-17c", "2017-amc-10b-4", "D", (r + 3) / (3 * r - 1))
let("p-22m", "2022-mbmt-lower-algebra-7", "1", sp.radsimp(sp.prod([(r + 1) / (r - 1) for r in sp.solve(3 * t ** 2 - 4)]))); V["p-near"] = F(1, 96) - F(4, 98 ** 2 - 4)
assert same((m * n - m ** 2) / (m * n - n ** 2) - (n ** 2 - m ** 2) / (m * n), -n / m, m, n); let("p-11u", "2011-utah-state-math-contest-junior-3", "E", "-n/m"); P, Q = x + y, x - y; assert same((P + Q) / (P - Q) - (P - Q) / (P + Q), (x ** 2 - y ** 2) / (x * y), x, y); let("p-64a", "1964-ahsme-4", "A", "(x^2-y^2)/(xy)")
V["p-int"] = sum(1 for v in R(-500, 500) if v != 1 and (3 * v + 5) % (v - 1) == 0); assert all((F(v - 1) + 1 - F(1, v)) / v == 1 - F(1, v * v) for v in R(2, 30)); let("p-62a", "1962-ahsme-8", "D", "1-1/n^2")
A = 1 / y * (1 + 1 / (2 * y)) + 1 / (2 * y) * (1 / x - 1 / y); B = 1 / (2 * x * y ** 2) * (1 + 1 / (2 * x)); assert same(A ** 2 / B, 2 * x + 1, x, y); let("p-04k", "2004-columbus-state-tournament-6", "D", "2x+1")
s = sp.solve([x - y - 9 * (x + y), x * y + 60 * (x + y)], [x, y], dict=True); s = [w for w in s if w[x] + w[y] != 0]; let("p-16f", "2016-fermat-contest-18", "B", only({sp.simplify(2 * w[x] + w[x] * w[y]) for w in s}))
v = sp.cbrt(2); let("p-22y", "2022-calgary-junior-math-contest-7", "5", sp.nsimplify(N((v ** 4 + v ** 7 + v ** -5) / (v ** -5 + v)), tolerance=1e-30))
r = (3 + q(73)) / 4; assert zero(2 * r ** 2 - 3 * r - 8) and zero((r + 2) / (r + 1) - F(2, 3) * r + F(2, 3)); let("p-17o", "2017-columbus-state-tournament-19", "A", F(2, 3) - F(2, 3))
r = only(set(sp.solve(((a * (1 - 3)) / (3 * (1 - a))) ** 2 - 1, a)) - {3}); assert r + 3 == 2 * r * 3; let("p-04l", "2004-lehigh-math-contest-17", "2", (r + 3) / (r * 3))
# A1.7.2
assert same(1 - 1 / (1 + a / (1 - a)), a, a); ex("1957-ahsme-3", "E", "a, a != 1"); assert same((a / (a + y) + y / (a - y)) / (y / (a + y) - a / (a - y)), sp.Integer(-1), a, y); ex("1963-ahsme-17", "A", "all but 2")
assert roots(x ** 2 + 1 / x ** 2 - x - 1 / x) == [1]; r = 3 + 2 * q(2); assert zero(r + 1 / r - 6); ex("2024-lehigh-math-contest-7", "2sqrt(2)", sp.radsimp(((r + 1) / (r - 1)) ** 3))
v = F(5, 7); T = []; w = v
for _ in R(107): w = 1 / (1 - w); T.append(w)
assert T[106] == (v - 1) / v and T[0] == T[3]; ex("1999-fermat-contest-20", "D", "(x-1)/x")
let("p-10c", "2010-cayley-contest-4", "E", 1 / (2 + F(2, 3))); let("p-00p", "2000-pascal-contest-5", "A", 1 / (6 + F(1, 6))); let("p-09a", "2009-amc-10a-3", "C", 1 + 1 / (1 + F(1, 2))); let("p-18a", "2018-amc-10a-1", "B", 1 / (1 / (F(1, 3) + 1) + 1) + 1); let("p-22a", "2022-amc-10a-1", "D", 3 + 1 / (3 + 1 / (3 + F(1, 3)))); let("p-75a", "1975-ahsme-1", "B", 1 / (2 - 1 / (2 - 1 / (2 - F(1, 2)))))
assert same(1 / (1 / x + 1 / y), x * y / (x + y), x, y); let("p-52a", "1952-ahsme-7", "B", "xy/(x+y)"); assert same((x - 1 / y) / (y - 1 / x), x / y, x, y); let("p-84a", "1984-ahsme-2", "B", "x/y"); r = only(sp.solve((1 / t + 1) / (1 / t - 1) - 2014, t)); let("p-14b", "2014-amc-10b-9", "A", (r + 1) / (r - 1))
assert same((x ** -7 - x ** -9) / (x ** -8 - x ** -10), x, x); let("p-09c", "2009-columbus-state-tournament-2", "A", "x"); assert same((4 / x ** 2 - 9 / y ** 2) / (a - b) * (a ** -2 - b ** -2) / (2 / x + 3 / y), (3 * x - 2 * y) * (a + b) / (x * y * a ** 2 * b ** 2), x, y, a, b); let("p-11d", "2011-columbus-state-tournament-5", "E", "(3x-2y)(a+b)/(xya^2b^2)")
assert same(1 / (a * b) / (a ** -3 - b ** -3), a ** 2 * b ** 2 / (b ** 3 - a ** 3), a, b); let("p-58b", "1958-ahsme-3", "B", "a^2b^2/(b^3-a^3)"); f = lambda v: 1 / (v - 1); assert same(f(f(f(x))), (2 - x) / (2 * x - 3), x); let("p-09d", "2009-columbus-state-tournament-8", "C", "(2-x)/(2x-3)")
f = lambda v: 2 * v / (1 - 2 * v); assert same(f(f(f(x))), 8 * x / (1 - 14 * x), x); let("p-12u", "2012-utah-state-math-contest-junior-17", "A", "8x/(1-14x)"); w = F(3)
for _ in R(2007): w = (1 + w) / (1 - w)
let("p-08c", "2008-columbus-state-tournament-21", "C", w); r = (3 + q(5)) / 2; let("p-03u", "2003-umd-hsmc-part-i-18", "A", sp.radsimp(abs(r - 1 / r))); r = 2 + q(3); assert zero(r + 1 / r - 4); let("p-07a", "2007-amc-10a-20", "D", sp.radsimp(sp.expand(r ** 4) + 1 / sp.expand(r ** 4)))
r = (q(22) + q(18)) / 2; assert zero(r + 1 / r - q(22)) and N(r) > 1 and zero(r ** 2 - r ** -2 - 6 * q(11)); let("p-18m", "2018-cmimc-algebra-2", "6sqrt(11)", 6 * q(11)); assert same(a ** 3 - a ** -3, (a - 1 / a) * (a ** 2 + 1 + a ** -2), a); let("p-52b", "1952-ahsme-3", "A", "(a-1/a)(a^2+1+1/a^2)")
assert same(x ** 4 + x ** 3 - 4 * x ** 2 + x + 1, x ** 2 * (U ** 2 + U - 6), x); let("p-53a", "1953-ahsme-20", "D", "x^2(y^2+y-6)"); s = sp.solve([x * y + 1 - 2 * y, x * y + 1 - 4 * x], [x, y], dict=True); let("p-19u", "2019-utah-state-math-contest-junior-4", "B", only({sp.simplify(w[y] / w[x]) for w in s}))
s = sp.solve([x * y - y - 1, x * y - x - 1], [x, y], dict=True); assert s and all(w[x] == w[y] for w in s); let("p-68a", "1968-ahsme-14", "E", "x"); r = [w for w in sp.solve(1 / (t + 1) - 1 / t + 1, t) if N(w) > 0]; let("p-23f", "2023-fermat-contest-22", "05", sp.radsimp(sp.expand((only(r) + 1 / only(r)) ** 2)))
r = sp.solve(x ** 4 - 4 * x ** 3 - 3 * x ** 2 - 4 * x + 1); r = max((w for w in r if abs(sp.im(N(w))) < 1e-30), key=N); assert zero(r - (5 + q(21)) / 2); let("p-15m", "2015-mbmt-upper-algebra-8", "(5+sqrt(21))/2", (5 + q(21)) / 2)
# A1.7.3
ex("1954-ahsme-2", "C", only(roots(2 * x ** 2 / (x - 1) - (2 * x + 7) / 3 + (4 - 6 * x) / (x - 1) + 1))); ex("2006-columbus-state-tournament-22", "D", only(roots((x / (x - 1)) ** 2 + 6 * x / (x - 1) - 7)))
E = lambda M: roots((x + 2) / (3 * x + 1) - (2 * x - 1) / (6 * x - M)); assert [M for M in R(-40, 41) if not E(M)] == [-2, 3, 13] and all(E(M) for M in (12, 18, 14, 17)); ex("2003-columbus-state-tournament-15", "E", 13); ex("2010-lehigh-math-contest-36", "1+sqrt(2)", only(w for w in roots(1 / (x + 1) + 1 / (x - 1) - 1) if N(w) > 1))
let("p-06c", "2006-cayley-contest-7", "C", only(roots(6 / (x + 1) - F(3, 2)))); let("p-07p", "2007-pascal-contest-19", "C", only(roots(1 / x + 1 - F(10, 3)))); let("p-03c", "2003-cayley-contest-9", "A", only(roots(1 / (x + F(1, 5)) - F(5, 3)))); let("p-18u", "2018-utah-state-math-contest-junior-19", "C", only(sp.solve(a / b - (a + 48) / (b + 6), a)) / b)
assert set(roots(1 / (x + 1) - x + 1)) == {q(2), -q(2)}; let("p-63a", "1963-ahsme-3", "E", None); r = only(w for w in roots(x - 9 / (4 * x)) if w > 0); let("p-12a", "2012-amc-10a-6", "D", r + 4 * r); let("p-03o", "2003-columbus-state-tournament-6", "D", only(roots(2 * x / (x - 1) + (3 * x - 2) / (x + 1) - 5))); let("p-11c", "2011-columbus-state-tournament-6", "C", only(roots(1 / (x - 2) + 1 / (x + 2) - 8 / (4 - x ** 2))))
let("p-16u", "2016-utah-state-math-contest-junior-5", "C", len(roots(1 / (x - 1) + 2 / (x - 2) - 1))); let("p-14o", "2014-columbus-state-tournament-10", "B", sum(roots(1 / (x - 7) - 1 / x - F(1, 14)))); let("p-09o", "2009-columbus-state-tournament-3", "B", sp.prod(roots(3 / x - 8 / (x - 3) + 1)))
d = sp.symbols("d"); assert sp.simplify(only(sp.solve((a + x) * d - c * (b + x), x)) - (a * d - b * c) / (c - d)) == 0; let("p-69a", "1969-ahsme-1", "B", "(ad-bc)/(c-d)"); assert sp.expand(only(sp.solve(sp.together(x / (x - 1) - (y ** 2 + 2 * y - 1) / (y ** 2 + 2 * y - 2)), x)) - y ** 2 - 2 * y + 1) == 0; let("p-81a", "1981-ahsme-6", "A", "y^2+2y-1"); assert sp.simplify(only(sp.solve(2 / x + 3 / y - F(1, 2), x)) - 4 * y / (y - 6)) == 0; let("p-74a", "1974-ahsme-1", "D", "4y/(y-6)=x")
let("p-19v", "2019-utah-state-math-contest-junior-2", "C", 1 / (F(3, 8) - F(1, 12) - F(1, 6))); let("p-10u", "2010-utah-state-math-contest-junior-16", "D", 1 / (F(1, 10) - F(1, 35))); T = 1 + 1 / (F(1, 5) + F(1, 7)); assert (F(1, 5) + F(1, 7)) * (T - 1) == 1; let("p-08a", "2008-amc-10a-13", "D", "(1/5+1/7)(t-1)=1"); r = only(w for w in sp.solve(30 / (x - F(1, 3)) - 30 / x - F(1, 2)) if N(w) > 0); assert zero(30 / (r - F(1, 3)) - 30 / r - F(1, 2)); let("p-52c", "1952-ahsme-32", "D", "30/x")
s = sp.solve([a + b - F(1, 20), a + c - F(1, 15), b + c - F(1, 12)], [a, b, c]); let("p-99u", "1999-umd-hsmc-part-i-12", "A", 1 / s[a]); s = sp.solve([a + b - F(1, 2), a + c - F(5, 6), b + c - F(2, 3)], [a, b, c]); let("p-03v", "2003-umd-hsmc-part-i-20", "E", 1 / (s[a] + s[b] + s[c])); let("p-56a", "1956-ahsme-47", "D", 3 * only(sp.solve(3 * n - 2 * (n + 3))))
assert sp.simplify(only(sp.solve(m * m - (m - 10) * (m + x), x)) - 10 * m / (m - 10)) == 0; let("p-67a", "1967-ahsme-8", "A", "10m/(m-10)"); let("p-08b", "2008-amc-10b-18", "B", only(sp.solve(x / 9 + x / 10 - 10 - x / 5))); let("p-12s", "2012-smt-general-2", "240", F(1200, 5)); r = only(w for w in roots(100 / (x - 10) - 100 / x - 1) if N(w) > 10); let("p-13u", "2013-umd-hsmc-part-i-13", "A", r)
s = only(sp.solve([1 / a - 1 / (2 * b), 1 / b + 1 / c - 4 / a, a - 2 - 1 / (1 / a + 1 / b + 1 / c)], [a, b, c], dict=True)); let("p-10m", "2010-lehigh-math-contest-21", "5/4", s[b]); let("p-18s", "2018-utah-state-math-contest-senior-31", "B", str(roots(x - 4 - 3 * x / (x + 4) + 1 / (1 - 1 / (1 + F(1, 2)))))); assert roots(x - 1 - 3 * x / (x + 4)) == [-2, 2]
r = sp.cbrt(12); w = r ** 2 / 2; assert zero(2 / r - w / 3) and zero(2 / r - r / w); let("p-18l", "2018-lehigh-math-contest-4", "cbrt(12)", r); T = x ** 2 - 20 * x; r = roots(T / (T - 24) + (T + 24) / T - 2); assert len(r) == 2; let("p-24b", "2024-bmmt-individual-12", "-12", sp.expand(sp.prod(r))); r = roots((x - 3) / 2 - 2 / (x - 3) - 3 / (x - 2) + (x - 2) / 3); assert 0 in r and len(r) == 3; let("p-04c", "2004-columbus-state-tournament-38", "E", sp.prod([w for w in r if w != 0]))
assert sp.discriminant(t ** 2 + t + 1, t) < 0 and sp.expand((a + b) ** 2 - a * b - b ** 2 * ((a / b) ** 2 + a / b + 1)) == 0; let("p-80a", "1980-ahsme-8", "A", 0)
# A1.7.4
A = only(sp.solve(a / (0 - 2) - 1 - 1, a)); f = lambda v: F(A) / (v - 2) - 1; assert A == -4 and f(-2) == 0 and f(4) == -3 and f(6) == -2 and f(0) == 1; w = sp.solve((x - 3) * (x - 1 - 2) - 1); ex("2014-umd-hsmc-part-i-4", "A", abs(w[0] - w[1]) * q(2))
assert same((x ** 3 - 8) / (x ** 2 - 4), x + 4 / (x + 2), x) and (x + 4 / (x + 2)).subs(x, 2) == 3; ex("2012-columbus-state-tournament-10", "B", -2 + 1 + 0); M = only(sp.solve(sp.discriminant(sp.expand(x * (2 + m * (x - 3)) - 6), x), m)); assert M == -F(2, 3); ex("2006-columbus-state-tournament-40", "A", (2 - 3 * M) * (3 - 2 / M) / 2)
assert same((3 * x + 5) / (x - 1), 3 + 8 / (x - 1), x); V["p-sum"] = 1 + 3; A = only(sp.solve(a / (0 + 1) + 2 + 1, a)); V["p-match"] = A - 1 + 2; let("p-11k", "2011-utah-state-math-contest-junior-24", "B", "2x-y=8"); V["p-miss"] = only(v for v in [F(i, 4) for i in R(-80, 81)] if not roots((4 * x - 1) / (2 * x + 3) - v))
let("p-50a", "1950-ahsme-40", "D", sp.limit((x ** 2 - 1) / (x - 1), x, 1)); let("p-52d", "1952-ahsme-36", "E", sp.limit((x ** 3 + 1) / (x ** 2 - 1), x, -1)); V["p-hgt"] = sp.limit((x ** 2 - 5 * x + 6) / (x - 2), x, 2); V["p-vert"] = sum(1 for v in (0, 1, -1) if abs(sp.limit((x ** 2 - 4 * x + 3) / (x ** 3 - x), x, v, "+")) == sp.oo)
assert all(F(i + 3, j + 3) > F(i, j) for i in R(1, 30) for j in R(i + 1, 31)); let("p-09f", "2009-fermat-contest-11", "D", "greater"); assert all(max((F(2 * i, 2 * i + 11), F(i, i + 6), F(3 * i, 3 * i + 17), F(4 * i, 4 * i + 23), F(5 * i, 5 * i + 29))) == F(2 * i, 2 * i + 11) for i in R(1, 60)); let("p-02c", "2002-columbus-state-tournament-6", "A", "2n/(2n+11)")
assert all(F(3 * i, 5 + 2 * i) < F(3 * i + 3, 5 + 2 * i + 2) for i in R(1, 90)); let("p-50b", "1950-ahsme-11", "B", "increases"); f = lambda v: F(2 * v + 7, v + 3); V["p-turn"] = f(10) + f(-16); assert same(40 * 20 * t / (4000 + 20 * t), 40 * t / (200 + t), t) and same(40 * t / (200 + t), 40 - 8000 / (200 + t), t); let("p-05c", "2005-columbus-state-tournament-26", "A", "40t/(200+t)")
V["p-line"] = sum(1 for v in R(-50, 51) if v * v - 16 < 0); let("p-02d", "2002-columbus-state-tournament-40", "C", sum(1 for v in R(-500, 500) if (2 * v + 2) % (3 * v - 1) == 0)); f = lambda v: (5 - 4 * v + v * v) / (2 - v); assert all(f(2 - F(i, 20)) >= 2 for i in R(1, 400)); let("p-16c", "2016-columbus-state-tournament-24", "C", f(F(1)))
assert all(F(i, 20) + 180 / F(i) >= 6 for i in R(1, 900)); V["p-low"] = 3 + F(9, 3); V["p-three"] = len(sp.Poly(x ** 3 - 4 * x + 1, x).real_roots())
# review
let("r-97u", "1997-umd-hsmc-part-i-13", "B", 1 / (F(1, 20) + F(1, 24) + F(1, 30))); r = 1 / (F(1, 12) + F(1, 15) - F(1, 25)); assert r == 9 + F(1, 11); let("r-18u", "2018-utah-state-math-contest-junior-7", "C", r); assert sp.solve([a + b - 3 * c - 3 * d, 2 * a + b - 6 * c - 3 * d], [a, b]) == {a: 3 * c, b: 3 * d}; let("r-17t", "2017-columbus-state-tournament-44", "E", 3)
r = F(3, 2); assert (1 - (r - 1)) * (1 / (2 - r)) == 1; let("r-03u", "2003-umd-hsmc-part-i-11", "D", "1/(2-r)"); Z = [(A, B, K) for K in R(1, 40) for A in R(-150, 151) for B in [4 * K - 2 * A] if math.gcd(math.gcd(A, B), K) == 1 and F(3 * A + B, 3 * K) == F(13, 6)]; assert Z == [(5, -2, 2)]; let("r-17b", "2017-bmmt-individual-17", "5", sum(Z[0]))
assert sp.simplify(only(sp.solve((m ** 2 / 100 + x) * 100 - 2 * m * (m + x), x)) - m ** 2 / (100 - 2 * m)) == 0; let("r-59a", "1959-ahsme-24", "C", "m^2/(100-2m)"); w = [F(1, i) + F(1, 10 - i) for i in R(1, 10)]; w = max(w) - min(w); let("r-19p", "2019-pumac-division-b-algebra-1", "77", w.p + w.q); let("r-14a", "2014-columbus-state-tournament-21", "C", sum(1 for i in R(0, 5000) if i * i % (i + 6) == 0))
V["r-hole"] = sum(v for v in [F(i, 2) for i in R(-60, 61)] if not roots((x ** 2 - x - 6) / (x ** 2 - 4 * x + 3) - v)); s = only(sp.solve([2 * y / (9 * x) - x / (2 * y), x / (2 * y) - 12 * x + 8 * y], [x, y], dict=True)); let("r-09u", "2009-utah-state-math-contest-senior-33", "E", 9 * s[x] + 6 * s[y])
let("r-05c", "2005-columbus-state-tournament-9", "E", only(roots((2004 / (x - 2004) + 2006 / (x - 2006)) / 2 - 2005 / (x - 4010)))); r = only(w for w in sp.solve(x - (x + 1) / (x - 1)) if N(w) > 1); assert min((3, 2.5, 2, 1.5, 1), key=lambda v: abs(v - N(r))) == 2.5; let("r-98u", "1998-umd-hsmc-part-i-22", "B", r)
r = max(sp.Poly(x ** 4 - 2009 * x + 1, x).nroots(n=30), key=sp.re); assert 12.5 < sp.re(r) < 13; let("r-08p", "2008-pumac-division-a-algebra-6", "-13", int(sp.Integer(round(float(1 / (sp.re(r) ** 3 - 2009)))))); let("r-21l", "2021-lehigh-math-contest-21", "21/10", min(F(i * j, i + j) for i in R(1, 150) for j in R(1, 150) if i * j > 2 * (i + j)))
S3 = (a + b + c) * (1 / a + 1 / b + 1 / c); assert same(S3, 3 + a / b + b / c + c / a + a / c + c / b + b / a, a, b, c); let("r-02h", "2002-hmmt-february-algebra-3", "725", 26 * 28 - 3); H = a / (b + c) + b / (c + a) + c / (a + b); assert same(H * (a + b + c), a ** 2 / (b + c) + b ** 2 / (c + a) + c ** 2 / (a + b) + a + b + c, a, b, c); let("r-17j", "2017-utah-state-math-contest-junior-39", "D", 0)
# challenge
assert all(len(roots((x - A) / B + (x - B) / A - F(B) / (x - A) - F(A) / (x - B))) == 3 for A, B in ((1, 2), (3, -5), (-2, 7), (4, 1))); let("ch-66a", "1966-ahsme-33", "D", 3); u, v, w = F(1), -F(1, 2), -F(2); assert u + 1 / v == v + 1 / w == w + 1 / u == -1; let("ch-14u", "2014-columbus-state-tournament-46", "A", (u * v * w) ** 2)
u, v, w = F(3), F(5), F(-2); A, B, C = u * v / (u + v), u * w / (u + w), v * w / (v + w); assert 2 * A * B * C / (A * C + B * C - A * B) == u; let("ch-51a", "1951-ahsme-44", "E", "2abc/(ac+bc-ab)"); s = [w for w in sp.solve([y * m - (x - m) * (x + y), (x + y) * y - x * m], [x, m], dict=True) if all((e / y).subs(y, 1) > 0 for e in w.values())]; r = only({sp.simplify(w[x] / y) for w in s}); assert F(2, 4 - 3) == F(6, 3) == F(4, 2) == 2
s = sp.solve([a - d - F(1, 5), b - d - F(1, 10), a + b - 4], [a, b, d]); let("ch-22c", "2022-chmmc-individual-2", "11", round(float(60 * F(1, 3) / s[d]))); W = [v for v in R(-3000, 3000) if v not in (1, 3) and (2 * v * v - 10 * v - 4) % (v * v - 4 * v + 3) == 0]; assert W == [-5, -1, 2, 4, 7]; let("ch-99f", "1999-fermat-contest-25", "E", len(W))
let("ch-92a", "1992-ahsme-16", "E", r)
finish("algebra-1/A1.7", V, L)
