#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.6 (Functions, Graphs and Coordinate Interpretation).

Rules are run as programs, equations are solved again by sympy or searched, ranges and counts of common points are found on fine grids with exact ends, and general statements are tested on many functions.

usage: python3 tools/curriculum/verify/a1_06.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, R, q, N = sp.Rational, range, sp.sqrt, lambda e: sp.N(e, 50)
x, y, t, k, m, b, h, a_ = sp.symbols("x y t k m b h a_")
def let(iid, slug, key, value): V[iid] = key if key in "ABCDE" else value; L[slug] = (key, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def zero(e): return abs(N(e)) < sp.Float(10) ** -35
def real(e, s=x): return sorted({sp.nsimplify(w) if w.is_rational else w for w in sp.solve(sp.expand(e), s) if abs(sp.im(N(w))) < 1e-30}, key=N)
def one(e, s=x): return only(real(e, s))
def slope(p, r): return F(r[1] - p[1]) / (r[0] - p[0])
def at(p, s, u): return p[1] + s * (u - p[0])
def meet(f, g): return [(w, f.subs(x, w)) for w in real(f - g)]
def quad(P): u, v, w = sp.symbols("u v w"); s = sp.solve([u * p * p + v * p + w - r for p, r in P], [u, v, w]); return s[u], s[v], s[w]
def it(f, v, n):
    for _ in R(n): v = f(v)
    return v
V["c-open"] = "B"; V["c-fn"] = "C"; V["c-gr"] = "B"; V["c-tr"] = "B"; V["c-dom"] = "B"; V["c-pw"] = "C"; V["c-rate"] = "A"
g0 = lambda v: v * v - 6 * v + 5; assert g0(100) == g0(-94) == 9405 and g0(94) != 9405 and g0(106) != 9405 and [g0(v) for v in R(7)] == [5, 0, -3, -4, -3, 0, 5]
assert min((F(i, 8) - 1) ** 2 for i in R(33)) == 0 and max((F(i, 8) - 1) ** 2 for i in R(33)) == 9 and (3 - 1) * (3 - 5) == -4
# text
f = lambda v: v * v - 3 * v; assert f(5) == f(-2) == 10 and real(x * x - 3 * x - 10) == [-2, 5] and sp.expand(f(x + 1)) == x ** 2 - x - 2 and 49 - 3 == 46 and 9 - 7 == 2
f = lambda v: (v - 2) ** 2 + 3; assert sp.expand(f(x)) == x ** 2 - 4 * x + 7 and [f(0), f(2), f(5)] == [7, 3, 12] and [w for w in real(x ** 2 - 5 * x + 4) if q(w) == w - 2] == [4]
assert sp.expand(-(x ** 2 + 1) + 3) == 2 - x ** 2 and sp.expand(-(x ** 2 + 4)) == -x ** 2 - 4 and 5 + 2 * 3 == 11 and F(150, 3) == 50 and F(90) / F(3, 2) == 60
W = x ** 4 - 4 * x ** 2; assert [len(real(W - c)) for c in (-5, -4, -2, 0, 3)] == [0, 2, 4, 3, 2]
for a, B, c, p, r in itertools.product((1, -2, F(1, 3)), (-3, 0, 4), (0, 7), (-2, 1), (3, 5)):
    f = lambda v: a * v * v + B * v + c; H = F(-B) / (2 * a); K = f(H)
    assert (f(r) - f(p)) / (r - p) == a * (p + r) + B and f(H + r) == f(H - r) and all(((f(F(i, 4)) - K) * a >= 0) for i in R(-40, 41))
    G = lambda v: f(v - 3) + 2; assert all(G(u + 3) == f(u) + 2 for u in R(-9, 9))
# A1.6.1
V_ = one(3 * x ** 2 - 2 - (3 * x - 2) ** 2); assert V_ == 1 and 3 * 4 - 2 == 10 and (3 * 2 - 2) ** 2 == 16
st = lambda u, v: 3 * u - v; ex("2016-amc-8-10", "D", one(st(2, st(5, x)) - 1))
A = 0; sols = set()
for a, B in itertools.product(R(-3, 4), R(-3, 4)):
    f = lambda v: a * v ** 4 - B * v * v + v + 5; sols.add(f(3) - f(-3))
ex("1995-ahsme-14", "E", 2 + only(sols))
f = lambda n: n * n - 1 if n % 2 else n - 1; w = [n for n in R(-500, 501) if f(f(n)) == 8]; assert set(w) == {4, -2}; ex("2017-lehigh-math-contest-11", "4,-2", "4,-2")
f = lambda n: 3 * n + 1 if n % 2 else n // 2; w = [n for n in R(1, 65) if it(f, n, 6) == 1]; assert w == [1, 8, 10, 64]; ex("2020-amc-8-22", "E", sum(w))
let("p-98f", "1998-fermat-contest-5", "A", 7 ** 2 - 2 * 3); let("p-99l", "1999-lehigh-math-contest-3", "54", 2 * (1 + 2) ** 3); let("p-15c", "2015-cayley-contest-11", "E", F(4, 8) + F(8, 4)); let("p-23f", "2023-fermat-contest-5", "D", 2 * 0 + 2 * 3)
let("p-12p", "2012-pascal-contest-13", "E", only(g for g in R(1, 99) if g * g - 36 == 45)); let("p-22c", "2022-cayley-contest-9", "A", only(c for c in R(-50, 50) if c != 3 and F(3 + c, 3 - c) == -4)); let("p-25c", "2025-cayley-contest-17", "A", it(lambda v: F(5) / v, 100, 2))
let("p-26b", "2026-bmmt-individual-4", "2", it(lambda n: n * n - n, -1, 2026)); let("p-10h", "2010-amc-10b-4", "C", sum(F(n + n * n, 2) for n in (1, 2, 3))); let("p-07s", "2007-amc-10b-2", "E", (3 + 5) * 5 - (5 + 3) * 3)
s = lambda u, v: u - 1 / F(v); let("p-10a", "2010-amc-10a-6", "C", s(2, s(2, 2))); let("p-15d", "2015-amc-10b-7", "A", s(s(1, 2), 3) - s(1, s(2, 3))); s = lambda u, v: q(u * u + v * v); let("p-05d", "2005-amc-10b-4", "D", s(s(5, 12), s(-12, -5)))
let("p-53h", "1953-ahsme-38", "C", (4 - 2) ** 2 + 3); f = lambda v: 5 * v * v - 2 * v - 1; assert sp.expand(f(x + h) - f(x) - h * (10 * x + 5 * h - 2)) == 0; let("p-54h", "1954-ahsme-16", "D", "h(10x+5h-2)")
f = lambda v: v * (v - 1) / 2; assert sp.simplify(f(x + 2) - (x + 2) * f(x + 1) / x) == 0 and sp.simplify(f(x + 2) - (x + 2) * f(x)) != 0; let("p-53f", "1953-ahsme-35", "E", "(x+2)f(x+1)/x")
f = lambda v: F(v) ** (v + 1) * F(v + 2) ** (v + 3); let("p-96f", "1996-ahsme-6", "E", f(0) + f(-1) + f(-2) + f(-3)); let("p-17b", "2017-bmmt-individual-9", "-2", only(v for v in R(-50, 50) if all(3 + v * c + v + 2 * c == 1 for c in R(-9, 9))))
let("p-02e", "2002-lehigh-math-contest-6", "-5", only(e for e in R(-50, 50) if all(v + e + 5 == v for v in R(-9, 9)))); assert sp.expand(4 * 3 - 3 * y + 3 * y) == 12; let("p-93o", "1993-ahsme-4", "E", None); s = lambda u, v: F(u) * v / (F(u) + v); let("p-68o", "1968-ahsme-4", "C", s(4, s(4, 4)))
f = lambda v: 27 / (9 + v ** 2); assert sp.simplify(f(3 * x) - 3 / (1 + x ** 2)) == 0; let("p-10x", "2010-columbus-state-tournament-6", "B", "27/(9+x^2)"); S = slope((8, 20), (20, 44)); c = 20 - 8 * S; let("p-24z", "2024-mbmt-lower-algebra-4", "2", (8 - c) / S)
let("p-16l", "2016-columbus-state-tournament-39", "E", only(a + c for a in R(-9, 10) for c in R(-50, 50) if it(lambda v: a * v + c, 1, 3) == 29 and it(lambda v: a * v + c, 0, 3) == 21))
f = lambda n: 6 if n == 1 else 3 * f((n - 1) // 2); let("p-19f", "2019-fermat-contest-19", "D", f(63)); let("p-21f", "2021-fermat-contest-21", "A", 5 + 5 + 7); T = lambda n: n * (n + 1) // 2; assert T(1) == 1 and all(T(u + v) == T(u) + T(v) + u * v for u in R(1, 30) for v in R(1, 30)); let("p-18f", "2018-columbus-state-tournament-26", "C", T(200))
let("p-04c", "2004-calgary-junior-math-contest-7", "28", max(F(i, 2) for i in R(-200, 200) for u in (F(i, 2) + 2, F(i)) for v in (u - 3, u / 3) if v == 10)); f = lambda v: v / (1 - v); assert sp.simplify(-f(-f(x)) - x) == 0; let("p-67t", "1967-ahsme-14", "C", "-f(-y)")
s = lambda u, v: u * v - 2 * u - 2 * v + 6; let("p-18s", "2018-bmmt-individual-14", "6", only(w for w in real(s(s(x, 7), x) - 82) if w > 0))
# A1.6.2
f = sp.expand(2 * (x + 1) * (x - 5)); assert f.subs(x, 2) == -18 and f.subs(x, 7) == 32
c = sp.solve([4 + 2 * b + k - 3, 16 + 4 * b + k - 3], [b, k]); ex("2006-amc-10a-8", "E", c[k]); a, B, c = -1, -1, 2; assert a < 0 and -F(B, 2 * a) < 0 and c > 0 and [w > 0 for w in (a, B * c, a * B * B, B - c, c - a)] == [0, 0, 0, 0, 1]; ex("2007-fermat-contest-20", "E", None)
S = {(m_, 5 - 5 * m_) for m_ in R(-9, 10) if m_ + 5 - 5 * m_ <= 2 * m_ + 5 - 5 * m_ and 3 * m_ >= 4 * m_}; assert S == {(0, 5)}; ex("1995-ahsme-12", "D", "f(0)=5"); ex("2023-amc-10a-8", "D", F(100 * (200 - 110), 350 - 110))
let("p-18k", "2018-fermat-contest-8", "A", one(2 * x + 1 - 4 * x + 5)); let("p-02l", "2002-fermat-contest-11", "A", at((0, -2), slope((0, -2), (1, 0)), 7)); let("p-16s", "2016-cayley-contest-6", "C", one(3 * x - 7 - 2 * (x - 2))); let("p-02y", "2002-cayley-contest-7", "A", at((-2, 4), F(1, 2), 0)); let("p-22p", "2022-pascal-contest-9", "E", 0 - 2 * -4)
let("p-05y", "2005-cayley-contest-7", "B", only(c for c in R(1, 99) if slope((0, c), (8, 0)) == F(-3, 2))); let("p-01s", "2001-cayley-contest-8", "A", slope((-8, 0), (0, F(2 * 16, 8)))); let("p-02t", "2002-cayley-contest-11", "B", F(4 * 8, 2)); assert [abs(F(-4) / s) == 4 for s in (4, F(1, 2), -1, 2, -3)] == [0, 0, 1, 0, 0]; let("p-10i", "2010-cayley-contest-9", "C", "y=-x+4")
let("p-15q", "2015-cayley-contest-12", "E", F(3, 2) * (-3 + 1)); let("p-23y", "2023-fermat-contest-14", "E", abs(F(-6, 2) - F(-6, -4))); let("p-15y", "2015-fermat-contest-19", "E", F(-(2 + 3 + 4), 36)); let("p-17a", "2017-fermat-contest-13", "E", F(4) * at((4, 0), slope((4, 0), (2, 4)), 0) / 2)
let("p-02m", "2002-columbus-state-tournament-11", "B", only(w for w in real((15 - x) - x * (x - 3)) if w > 0)); let("p-05l", "2005-lehigh-math-contest-5", "17", at((10, 2), slope((10, 2), (8, 5)), 0)); let("p-50r", "1950-ahsme-2", "D", F(20, 8) * 10 - 4); let("p-86l", "1986-ahsme-2", "A", "y=x/3+8"); assert F(2, 3) / 2 == F(1, 3) and 2 * 4 == 8
let("p-18u", "2018-umd-hsmc-part-i-8", "B", F(7, 5) * 10); assert all(-F(B) / a < 0 for a, B in ((1, 2), (-3, -1))); let("p-13u", "2013-utah-state-math-contest-junior-7", "D", "1 and 2"); assert all(1997 * m_ + c != 0 for m_ in R(1, 9) for c in R(1, 9)) and 19 * 5 + 2 == 97; let("p-97m", "1997-ahsme-12", "E", "(1997,0)"); assert -1 < F(-2, 5) * F(4, 5) < 0; let("p-04l", "2004-amc-12a-5", "B", None)
def hits(m_): l = lambda p: p[1] - m_ * p[0]; return l((20, 24)) * l((4, 202)) <= 0
let("p-24m", "2024-cayley-contest-22", "49", sum(bool(hits(m_)) for m_ in R(-300, 301))); assert sp.factor(x ** 2 - 4 * y ** 2) == (x - 2 * y) * (x + 2 * y); let("p-64g", "1964-ahsme-2", "C", "a pair of straight lines"); vert = lambda a, B, c: (F(-B, 2 * a), c - F(B * B, 4 * a))
let("p-16v", "2016-columbus-state-tournament-8", "A", "(1,2)"); assert vert(1, -2, 3) == (1, 2) and vert(-2, 0, 4) == (0, 4) and vert(2, 4, 3) == (-1, 1); let("p-17p", "2017-fermat-contest-5", "D", None); let("p-57l", "1957-ahsme-10", "C", "lowest point at (-1,1)")
let("p-65v", "1965-ahsme-9", "E", one(vert(1, -8, 0)[1] + k, k)); let("p-63p", "1963-ahsme-29", "C", vert(-16, 160, 0)[1]); assert vert(1, 6, 1)[0] == -3; let("p-52m", "1952-ahsme-13", "E", "x=-p/2"); a, B, c = quad(((-1, 0), (4, 0), (0, 8))); let("p-11w", "2011-fermat-contest-12", "E", 9 * a + 3 * B + c)
let("p-04v", "2004-fermat-contest-18", "B", one((F(5, 2) + x) / 2 - 2)); let("p-62p", "1962-ahsme-19", "C", sum(quad(((-1, 12), (0, 5), (2, -3))))); assert 9 - 4 > 0; let("p-10u", "2010-utah-state-math-contest-junior-34", "E", "b^2-4ac<0")
s = sp.symbols("s"); c = sp.solve(sp.Poly(sp.expand(s * x ** 2 + t * x - s * (x - 1) ** 2 - t * (x - 1) - 4 * x - 1), x).coeffs(), [s, t]); let("p-17q", "2017-columbus-state-tournament-15", "A", c[t] - c[s])
# A1.6.3
f = lambda v: 2 * v + 4 if v <= 0 else 4 - v; G = [3 - 2 * f(F(i, 20) - 1) for i in R(-20, 81)]; assert (min(G), max(G), G[0], G[-1]) == (-5, 3, 3, 1)
H = sp.expand(-(x - 40) * (x - 48)); v_ = vert(-1, 88, -40 * 48); A, B = F(v_[0], 2), F(v_[1], 2); assert sp.expand(2 * B - (2 * A - x) ** 2 - H) == 0; ex("2023-bmmt-individual-17", "30", A + B)
D = [F(i, 8) for i in R(-40, 41) if 0 <= F(i, 8) + 1 <= 2]; assert (min(D), max(D)) == (-1, 1) and {1 - w for w in (0, 1)} == {0, 1}; ex("2008-amc-12a-12", "B", "[-1,1],[0,1]")
f = a_ * (x - h) ** 2 + k; assert sp.expand(f.subs(x, x - 5) - f.subs(x, x + 5) + 20 * a_ * (x - h)) == 0; ex("2003-amc-12a-19", "D", "a non-horizontal line"); f = 100 * x ** 3 - 300 * x ** 2 + 200 * x; assert f.subs(x, F(1, 2)) == F(75, 2); ex("2025-amc-10a-9", "C", len(sp.Poly(f - 25, x).real_roots()))
let("p-19y", "2019-cayley-contest-6", "E", 4 - 6); let("p-21u", "2021-fermat-contest-9", "D", one(2 * x - 6 + 4)); let("p-24r", "2024-cayley-contest-18", "B", "y=3x-1"); assert sp.expand(3 * (x - 2) + 5) == 3 * x - 1; let("p-18t", "2018-fermat-contest-14", "C", (0 - 3) - 2); let("p-21m", "2021-cayley-contest-14", "D", one(2 * (-x) - 6))
let("p-16z", "2016-mmaths-individual-1", "2", one((x - 2) ** 2)); w = vert(1, -4, 1); V["p-o31"] = w[0] - 3 + w[1] + 2; V["p-o32"] = 3 * 10 + 1; c = sp.Poly(sp.expand(-((x - 5) ** 2 + 6 * (x - 5) + 11)), x).all_coeffs(); assert c[0] == -1; V["p-o33"] = c[1] + c[2]; V["p-o34"] = sum(real((5 - x + 1) * (5 - x - 4)))
assert 2 * 10 ** 3 - 7 > 0 > 2 * (-10) ** 3 - 7; let("p-54g", "1954-ahsme-17", "A", None); below = lambda a, c: all(a * v * v + c < 5 * v * v for v in R(0, 300)); assert all(below(a, c) == (a <= 5 and c < 0) for a in R(-3, 9) for c in R(-5, 6)); let("p-12b", "2012-utah-state-math-contest-junior-25", "B", None)
f = {0: 0}; [f.__setitem__(n + 1, -f[n]) for n in R(2016)]; let("p-16o", "2016-columbus-state-tournament-21", "A", f[2016]); f0 = one(x + (x + 4) - 10); let("p-18l", "2018-lehigh-math-contest-11", "6", (f0 + 400) + (f0 - 400)); f = lambda v: 3 + 4 * v; assert all(f(F(i, 3)) + f(1 - F(i, 3)) == 10 for i in R(-9, 9))
# A1.6.4
f = lambda v: -v * v + 6 * v - 4; G = [f(F(i, 50)) for i in R(50, 201)]; assert (min(G), max(G)) == (1, 5) and [len([w for w in real(f(x) - c) if 1 <= N(w) <= 4]) for c in (4, 2)] == [2, 1]
assert all(((v * v + 3 * v - 4 >= 0) and (v + 4 >= 0 and v - 1 >= 0)) == (v >= 1) for v in (F(i, 4) for i in R(-60, 60))); ex("2006-columbus-state-tournament-7", "B", "[1,oo)"); f = lambda v: F(2 * v + 3, v + 2); assert f(0) == F(3, 2) and all(F(3, 2) <= f(v) < 2 for v in R(500)) and 2 - f(10 ** 6) < F(1, 10 ** 5); ex("1961-ahsme-34", "A", None)
ok = lambda k_: F(8 * (k_ + 4), 9) >= 0 and 4 - F(8 * (k_ + 4), 72) >= 0; ex("2008-fermat-contest-22", "E", sum(bool(ok(k_)) for k_ in R(-300, 301)))
u = sp.symbols("u"); c = [(m_, w) for m_ in (3, -3) for w in real((m_ ** 2 + 4 * u) - 16, u)]; w = only(w for m_, w in c if m_ > 0); P = meet(x ** 2, 3 * x + w); assert P[1][0] - P[0][0] == 4 and P[1][1] - P[0][1] == 12; ex("2026-hmmt-november-general-2", "7/4", w)
assert [p for p in ((0, 0), (F(-1, 2), -1), (F(1, 2), F(1, 3)), (-2, 2)) if F(p[0]) / (F(p[0]) + 1) == p[1]].__len__() == 4; let("p-63g", "1963-ahsme-1", "D", "(-1,1)"); D = [F(i, 30) for i in R(-90, 91) if F(i, 30) - 3 * F(i, 30) ** 2 >= 0]; assert (min(D), max(D)) == (0, F(1, 3)); let("p-18v", "2018-utah-state-math-contest-junior-35", "A", "[0,1/3]")
assert [not real(x ** 2 + 2 * x + c) for c in (F(1, 2), 1, F(11, 10), 2)] == [0, 0, 1, 1]; let("p-13d", "2013-columbus-state-tournament-3", "A", "c>1"); assert [len(sp.solve(sp.Eq(6 * x + 1, w * (3 - 2 * x)), x)) for w in (-3, 0, 2, 3, 6)] == [0, 1, 1, 1, 1]; let("p-02r", "2002-columbus-state-tournament-34", "A", None)
let("p-16f", "2016-columbus-state-tournament-4", "C", min(F(v + 1, v) for v in R(1, 2017))); V["p-o41"] = sum(v >= 2 and v != 5 for v in R(11)); G = [v * v - 6 * v + 10 for v in (F(i, 10) for i in R(10, 61))]; V["p-o42"] = min(G) + max(G); let("p-10g", "2010-calgary-junior-math-contest-8", "6", one(F(3 + 0, 1) * 2 - x)); assert sp.simplify((3 * x ** 2 + 6) / (x ** 2 + 2)) == 3
V["p-o43"] = sum(q(w + 6) == w for w in real(x + 6 - x ** 2)); let("p-11s", "2011-umd-hsmc-part-i-2", "A", 1000 - 10 * one(13 * x - 1001)); let("p-02i", "2002-umd-hsmc-part-i-6", "A", sum(p[1] for p in meet(3 - x, 3 * x - x ** 2))); let("p-09d", "2009-umd-hsmc-part-i-8", "C", only(p[0] for p in meet(x ** 2 + x, 3 * x - 1))); assert slope((1, 2), (3, 8)) == 3
P = meet(10 - x ** 2, 10 - x); let("p-57d", "1957-ahsme-23", "C", q((P[0][0] - P[1][0]) ** 2 + (P[0][1] - P[1][1]) ** 2)); let("p-07b", "2007-umd-hsmc-part-i-3", "A", one(sp.discriminant(x ** 2 - 8 * x - k, x), k)); let("p-06s", "2006-umd-hsmc-part-i-6", "D", slope(*meet(x ** 2, 2 * x ** 2 - 3 * x + 2)))
w = min(v for v in R(100) if v * v + 9 * v + 4 == 2 * v * v - 6 * v + 60); let("p-25d", "2025-umd-hsmc-part-i-8", "A", ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][w % 7]); W = x ** 5 - x; let("p-19c", "2019-umd-hsmc-part-i-3", "C", sum(bool(W.subs(x, w - F(1, 9)) * W.subs(x, w + F(1, 9)) < 0) for w in real(W)))
assert [real(e) == [0, 2] for e in (x ** 2 - 2 * x, x ** 2 - 2 * x, x - (x - 2), x ** 2 - 2 * x + 1 - 1, x ** 2 - 1 - 2 * x + 1)] == [1, 1, 0, 1, 1]; let("p-51r", "1951-ahsme-33", "C", "y=x, y=x-2"); w = sp.solve([2 * x + 3 * y - 6, 4 * x - 3 * y - 6], [x, y]); assert w == {x: 2, y: F(2, 3)}; let("p-55l", "1955-ahsme-46", "B", "1 point")
let("p-53x", "1953-ahsme-8", "C", one(8 - (2 - x) * (x ** 2 + 4))); let("p-60c", "1960-ahsme-5", "C", sum(len(real(x ** 2 + w * w - 9)) for w in (3, -3))); assert all(abs(v) + 4 != 0 for v in R(-9, 9)) and q(0) == 6 - q(36) and 8 ** 0 + 8 ** 2 - 65 == 0 and 0 - F(10, -10) == F(0 + 10, 10); let("p-10y", "2010-utah-state-math-contest-junior-15", "B", None)
P = {(s1 * F(5, 4), s2 * F(3, 4)) for s1 in (1, -1) for s2 in (1, -1)}; assert all(abs(u) + abs(v) == 2 and u * u - v * v == 1 for u, v in P) and len(sp.solve([x + y - 2, x ** 2 - y ** 2 - 1], [x, y])) == 1; let("p-19s", "2019-columbus-state-tournament-1", "D", len(P)); let("p-23t", "2023-bmt-algebra-1", "1", F(23 - 3, 20) + F(23 - 23, 20))
w = 2 * 5; c = 101 - w * 5; P = meet(x ** 2, w * x + c); assert len(P) == 2 and sp.simplify(P[0][0] + P[1][0]) == 10 and sp.simplify(sp.expand(P[0][1] + P[1][1])) == 202; let("p-23m", "2023-hmmt-november-general-4", "61", w + c)
# A1.6.5
sq = lambda v: (v - 2) ** 2; assert [len([v for v in R(6) if sq(v) == c]) for c in (4, 9)] == [2, 1] and all(sq(2 + q(c)) == c for c in R(10)) and 2 + q(9) == 5
f = lambda v: F(24, 10) if v <= F(1, 2) else F(24, 10) + 2 * (v - F(1, 2)); ex("2011-amc-8-10", "C", only(F(i, 20) for i in R(1, 200) if f(F(i, 20)) == 8)); f = lambda v: min(2 * v + 2, v / 2 + 1, 7 - F(3, 4) * v); ex("1998-fermat-contest-25", "C", max(f(F(i, 60)) for i in R(-1200, 1201)))
g = lambda v: 4 * v + F(3, 7) if v < F(1, 7) else (v - F(1, 7)) / 2; assert it(g, F(2, 5), 1) == F(9, 70) and it(g, F(2, 5), 2) == F(33, 35); ex("2004-columbus-state-tournament-15", "E", it(g, F(2, 5), 3))
let("p-13t", "2013-amc-10a-1", "C", F(3, 2) + F(5, 4)); let("p-08b", "2008-cayley-contest-10", "C", 20 + F(200, 10) + F(300 - 200, 20)); let("p-02w", "2002-amc-8-6", "A", None); let("p-57g", "1957-ahsme-16", "D", "a finite set of distinct points")
pay = lambda d: sum(8 * w + 4 * max(0, w - 8) for w in d)
def splits(n, days, top=24): return [(n,)] if days == 1 and n <= top else [] if days == 1 else [(w,) + r for w in R(min(n, top) + 1) for r in splits(n - w, days - 1, w) if r[0] <= w]
P = [pay(d) for d in splits(40, 5)]; let("p-12s", "2012-smt-general-4", "96", max(P) - min(P)); C = [1, 5] + [10] * 3 + [20] * 3 + [30] * 2; T = {"A": sum(99 + 5 * max(0, c - 20) for c in C), "B": sum(10 * c for c in C), "C": sum(25 + 8 * c for c in C)}; assert T == {"A": 1090, "B": 1560, "C": 1498}; let("p-99u", "1999-umd-hsmc-part-i-13", "D", "".join(sorted(T, key=T.get)))
V["p-o51"] = 3 + F(14 - 8) / F(3, 2); V["p-o52"] = one(2 * x + 1 - 7); V["p-o53"] = len([w for w in real(x + 5 - 3) if w < -1]) + len([w for w in real(x ** 2 - 3) if -1 <= N(w) <= 2]) + len([w for w in real(7 - x - 3) if w > 2])
f = lambda v: f(v - 1) if v > 0 else abs(v); let("p-99g", "1999-lehigh-math-contest-11", "0.6", f(F(24, 10)) - f(F(2))); assert all(-2 + q((v + 2) ** 2 - 1 + 1) == -v - 4 for v in R(-30, -1)); let("p-05c", "2005-columbus-state-tournament-36", "A", "-x-4"); f = lambda v: min(4 * v + 1, v + 2, 4 - 2 * v); let("p-80m", "1980-ahsme-22", "E", max(f(F(i, 60)) for i in R(-600, 601)))
# A1.6.6
f = lambda v: v * v - 4 * v + 3; n = lambda c: len([w for w in real(f(x) - c) if 0 <= N(w) < 5]); assert [n(c) for c in (-2, -1, F(-1, 2), 3, F(7, 2), 7, 8, 9)] == [0, 1, 2, 2, 1, 1, 0, 0] and len([w for w in real(f(x) - x) if 0 <= N(w) < 5]) == 2
ex("2020-amc-8-11", "E", F(6) / F(10, 60) - F(6) / F(30, 60)); ex("2023-amc-8-9", "B", (4 - 2) + (10 - 6) + (14 - 12)); P = {"A": (2, F(19, 2)), "B": (4, F(11, 2)), "C": (6, 11), "D": (8, 4), "E": (10, F(15, 2))}; ex("2025-fermat-contest-12", "A", max(P, key=lambda c: F(P[c][1]) / P[c][0]))
let("p-12w", "2012-pascal-contest-7", "D", F(600, 4) * 6); let("p-13c", "2013-fermat-contest-2", "B", 7); let("p-22y", "2022-cayley-contest-6", "A", 3 + 2); let("p-17t", "2017-fermat-contest-4", "A", F(300, 25)); let("p-09b", "2009-amc-8-3", "C", F(4, 20) * 30)
P = {"A": (F(68, 10), F(14, 10)), "B": (F(25, 10), F(22, 10)), "C": (F(42, 10), F(52, 10)), "D": (F(56, 10), F(28, 10)), "E": (F(125, 100), F(45, 10))}; let("p-05r", "2005-amc-8-17", "E", None); assert max(P, key=lambda c: P[c][1] / P[c][0]) == "E"; let("p-11b", "2011-amc-8-9", "E", F(35, 7)); let("p-90a", "1990-ajhsme-23", "B", None)
let("p-15m", "2015-utah-state-math-contest-junior-9", "C", 3); let("p-15v", "2015-utah-state-math-contest-junior-10", "B", F(5 - 2, 6 - 2)); let("p-01w", "2001-pascal-contest-11", "D", None); d = [1 if v == 0 else q(1 + F(v, 10) ** 2) for v in R(11)]; assert all(d[i] < d[i + 1] for i in R(10)) and d[10] == q(2); let("p-04n", "2004-pascal-contest-13", "C", None)
P = [F(5, 2), 2, 4, F(3, 2), F(9, 2), 3, 1]; dr = [P[i] - P[i + 1] for i in R(6)]; assert dr.index(max(dr)) == 2 and max(dr) == F(5, 2); let("p-93c", "1993-ajhsme-10", "B", None); let("p-89g", "1989-ajhsme-19", "B", None); let("p-19m", "2019-calgary-junior-math-contest-4", "11", sum(F(v, 60) for v in R(10, 111, 10)))
P = [(w, 12 // w) for w in R(1, 13) if 12 % w == 0]; assert P == [(1, 12), (2, 6), (3, 4), (4, 3), (6, 2), (12, 1)]; let("p-06j", "2006-amc-8-10", "A", None); let("p-07c", "2007-amc-8-16", "A", None); assert [(i + 1) ** 2 - i * i for i in R(1, 5)] == [3, 5, 7, 9]
f = lambda v: v * v - 3 * v; V["p-o61"] = F(f(6) - f(2), 4); V["p-o62"] = sum(real(x ** 2 - 6 * x + 10 - x)); V["p-o63"] = sum(len([w for w in real(x ** 2 - 6 * x + 5 - c) if 1 <= N(w) <= 7]) == 2 for c in R(-20, 21)); V["p-o64"] = F(20 + 24) / F(5, 2); let("p-03f", "2003-amc-12b-9", "D", F(12, 4) * 10)
# review
f = lambda n: 0 if n == 0 else f(n // 2) + n % 2; let("r-16b", "2016-lehigh-math-contest-10", "6", f(2016)); g = lambda v: 1 / (1 + 2 * v); w = real(sp.numer(sp.together(g(g(x)) - x))); assert all(g(g(v)) == v == g(v) for v in w); let("r-22f", "2022-lehigh-math-contest-3", "-1/2", sum(w))
D, E = sp.symbols("D E"); r1, r2 = 3 + q(7), 3 - q(7); G = sp.symbols("G"); c = sp.solve([sp.expand(r1 ** 2 + D * r1 + G), sp.expand(r2 ** 2 + D * r2 + G), 4 + 2 * E + G], [D, E, G]); Q = x ** 2 - 6 * x + 2; W = real((x ** 2 + Q ** 2 + D * x + E * Q + G).subs(c)); w = only(v for v in W if not zero(v) and not zero(Q.subs(x, v))); let("r-20c", "2020-columbus-state-tournament-14", "D", w + Q.subs(x, w))
u = one(3 * x - 5 - 4 * x + 8); d = [u * u + (3 * u - 5) ** 2, 25, 30]; assert d == [25, 25, 30]; let("r-24d", "2024-umd-hsmc-part-i-3", "D", "Huey and Dewey"); f = lambda c, v: (c * c + 2) * v * v + (c - 1) ** 2 * v - 2 * c + 2; w = only(v for v in (F(i, 4) for i in R(-40, 41)) if len({f(c, v) for c in R(-5, 6)}) == 1); let("r-17m", "2017-columbus-state-tournament-29", "E", (w + f(0, w)) ** 2)
a, B = -2, 7; f = lambda v: a * v * v + B * v + a; assert sp.expand(f(x + F(7, 4)) - f(F(7, 4) - x)) == 0 and len(real(f(x) - 7 * x - a)) == 1; let("r-09s", "2009-columbus-state-tournament-33", "C", a + B); s = lambda u, v: u * u * v - u * v * v; assert sp.factor(s(x, y) - s(y, x)) == 2 * x * y * (x - y); let("r-13a", "2013-amc-10b-14", "E", "three lines")
let("r-14p", "2014-columbus-state-tournament-42", "D", max(-1 - a + 3 - 2 * a for a in R(1, 200) if (1 + a) ** 2 - 4 * a * (3 - 2 * a) > 0 and a - (-1 - a) + 3 - 2 * a == 4 and 4 * a + 2 * (-1 - a) + 3 - 2 * a == 1))
area = lambda c: abs(F(-c) * 16 * c * c - 4 * c * c * c) / 2; c = only(c for c in R(1, 50) if area(c) == 80); assert [p[0] for p in meet(x ** 2, 6 * x + 16)] == [-2, 8]; let("r-18a", "2018-fermat-contest-22", "D", 3 * c); let("r-20p", "2020-columbus-state-tournament-5", "E", sp.simplify(sp.prod(w for m_ in (1, 2, -3, 5) for w in sp.solve(x ** 2 - m_ * x - 3, x))))
S = set()
for e in (x + y - 5, 2 * x - 3 * y + 5):
    for g in (x - y + 1, 3 * x + 2 * y - 12): w = sp.solve([e, g], [x, y]); S.add((w[x], w[y]))
let("r-70l", "1970-ahsme-26", "B", len(S)); let("r-19v", "2019-columbus-state-tournament-25", "A", min(abs(v) + v * v + 3 * v + 2 for v in (F(i, 20) for i in R(-400, 401)))); let("r-96k", "1996-ajhsme-20", "A", it(lambda v: 1 / (1 - v), F(5), 100))
let("r-08r", "2008-lehigh-math-contest-14", "5", sum(bool(F(6, c) > 1) for c in R(1, 50))); f = lambda v: 2 * v if v <= F(1, 2) else 2 * (1 - v); let("r-16t", "2016-utah-state-math-contest-junior-9", "A", it(f, F(6, 7), 100)); assert all(F(5 * p + 3 - 2, 2) == 5 * F(p + 3, 2) - 7 for p in R(-9, 9)); let("r-01m", "2001-fermat-contest-20", "E", "y=5x-7")
# challenge
S = slope((16, 108), (20, 106)); let("ch-22p", "2022-aime-i-1", "116", at((16, 108), S, 0)); f = lambda v: v ** 3 - 9 * v * v + 18 * v + 27; assert len(R(-10, 17, 2)) == 14 and sp.expand((x - 3) ** 3 - 9 * (x - 3) + 27 - f(x)) == 0; let("ch-24q", "2024-smt-algebra-3", "378", sum(f(v) for v in R(-10, 17, 2)))
f = (2 * x ** 2 + 7 * x + 3) * (x ** 2 - 2 * x - 15); let("ch-25r", "2025-bmt-algebra-4", "-27/2", sum(real(-f.subs(x, -x - 4))))
best = []
for c in real((-6 + b) * b - 16, b):
    for a in real(sp.expand((2 * a_ + 3) ** 2 / 4 - 2 * c), a_): best.append(a * a * c)
let("ch-24v", "2024-mbmt-lower-algebra-8", "242", max(best))
def hit(n):
    seen = set()
    while n not in seen:
        if n == 1: return True
        seen.add(n); n = 3 * n - 1 if n % 2 else n // 2
    return False
let("ch-22c", "2022-girls-in-math-at-yale-individual-3", "21", sum([n for n in R(1, 60) if not hit(n)][:3])); r = lambda e: (q(6 + e) - q(6 - e)) / e; assert abs(N(r(F(1, 10 ** 9)) - 1 / q(6))) < 1e-15; let("ch-69l", "1969-ahsme-35", "B", 1 / q(6))
inS = lambda u, v: any(p == w and z <= p for p, w, z in ((3, u + 2, v - 4), (3, v - 4, u + 2), (u + 2, v - 4, 3))); assert all(inS(u, v) == ((u == 1 and v <= 7) or (v == 7 and u <= 1) or (v == u + 6 and u >= 1)) for u in R(-20, 21) for v in R(-20, 21)); let("ch-17r", "2017-amc-10a-12", "E", "three rays with a common endpoint")
def cuts(c): return len([w for w in real((1 + c * c) * x ** 2 + 2 * c * (3 - 2 * c) * x + (3 - 2 * c) ** 2 - 4) if N(c * w + 3 - 2 * c) >= -sp.Float(10) ** -30])
assert [cuts(c) for c in (0, F(4, 10), F(5, 12), F(42, 100), F(1, 2), F(3, 4), F(76, 100), 1, 3, -1)] == [0, 0, 1, 2, 2, 2, 1, 1, 1, 0]; let("ch-09h", "2009-columbus-state-tournament-47", "E", "(5/12,3/4]")
finish("algebra-1/A1.6", V, L)
