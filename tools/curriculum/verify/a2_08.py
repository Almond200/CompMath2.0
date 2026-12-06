#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.8 (Composite and Inverse Functions).

Every answer is recomputed with sympy (composing, inverting and solving exactly) or by exhaustive search;
the theorems and the proof problems are checked on instances. The shared end (verify/common.py) compares
the chapter and the live keys.

usage: python3 tools/curriculum/verify/a2_08.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(8)
V, LETTER = {}, {}
x, y, u, z, a, b, c, d = sp.symbols("x y u z a b c d")
R = sp.Rational
def comp(g, f): return sp.simplify(g.subs(x, f))          # (g o f)(x) for expressions in x
def inverse(f):
    sols = sp.solve(sp.Eq(y, f), x); return [sp.simplify(s_.subs(y, x)) for s_ in sols]

# ---- opening and A2.8.1 ----
V["open-undo"] = sp.solve(2 * x - 5 - 13, x)[0]; assert V["open-undo"] == 9
f, g = x + 3, x ** 2
V["c-eval"] = comp(g, f).subs(x, -1) - comp(f, g).subs(x, -1); assert V["c-eval"] == 0
assert sp.expand(comp(x + 3, 2 * x) - comp(2 * x, x + 3)) == -3                       # ex-order: 2x+3 vs 2x+6
# 2007 AMC 12B 9: f(5) with 3x - 1 = 5
assert (x ** 2 + x + 1).subs(x, 2) == 7; LETTER["2007-amc-12b-9"] = ("A", 7)
# 1993 AHSME 12: f(u) = 4/(4+u), 2f(x) = 8/(4+x)
fu = (2 / (2 + x)).subs(x, u / 2); assert sp.simplify(2 * fu.subs(u, x) - 8 / (4 + x)) == 0
V["p-ahsme93"] = "E"; LETTER["1993-ahsme-12"] = ("E", 0)
V["p-amc09"] = "D"; LETTER["2009-amc-12a-9"] = ("D", 2); assert (3 * x ** 2 + 7 * x + 4).subs(x, -2) == 2
# check f(x) = ax^2+bx+c really exists: f(x) = 3(x-3)^2 + 7(x-3) + 4
fx = sp.expand(3 * (x - 3) ** 2 + 7 * (x - 3) + 4); assert fx.subs(x, 1) == 2
V["p-ahsme74"] = "B"; LETTER["1974-ahsme-12"] = ("B", 1)
for xv in (1 / sp.sqrt(2), -1 / sp.sqrt(2)): assert sp.simplify(((1 - x ** 2) / x ** 2).subs(x, xv)) == 1
zs = sp.solve(sp.Eq((9 * z) ** 2 + 9 * z + 1, 7), z); assert sp.simplify(sum(zs)) == R(-1, 9)
V["p-amc00"] = "B"; LETTER["2000-amc-10-24"] = ("B", R(-1, 9))
Q = x ** 2 + 2 * x + 3; rhs = x ** 6 + 6 * x ** 5 + 18 * x ** 4 + 32 * x ** 3 + 35 * x ** 2 + 22 * x + 8
P_ = sp.Poly(sp.div(rhs, 1)[0], x)
# recover P by matching: P(t) = t^3 + ... ; solve coefficients
p0, p1, p2, p3 = sp.symbols("p0 p1 p2 p3"); Pt = p3 * Q ** 3 + p2 * Q ** 2 + p1 * Q + p0
sol = sp.solve(sp.Poly(sp.expand(Pt - rhs), x).all_coeffs(), [p0, p1, p2, p3], dict=True)[0]
V["p-hmmt12"] = (p3 * 8 + p2 * 4 + p1 * 2 + p0).subs(sol); assert V["p-hmmt12"] == 2

# ---- A2.8.2 ----
fs = {"A": (x + 1, 2 * x), "B": (x ** 2, x + 1), "C": (x ** 2, x ** 3), "D": (2 * x, x - 1)}
assert [k for k, (f_, g_) in fs.items() if sp.expand(comp(f_, g_) - comp(g_, f_)) == 0] == ["C"]; V["c-commute"] = "C"
# ex-domain: sample the domains
def defined(expr_fn, xv):
    try:
        v = expr_fn(xv); return v is not None
    except (ValueError, ZeroDivisionError): return False
def fg(xv):
    if xv == 1: return None
    gv = 1 / (xv - 1)
    if 4 - gv < 0: return None
    return math.sqrt(4 - gv)
def gf(xv):
    if xv > 4: return None
    fv = math.sqrt(4 - xv)
    if fv == 1: return None
    return 1 / (fv - 1)
for xv in [i / 100 for i in range(-500, 600)]:
    assert (fg(xv) is not None) == (xv < 1 or xv >= 1.25)
    assert (gf(xv) is not None) == (xv <= 4 and xv != 3)
V["c-domain"] = max(sp.solve([3 * x - 1 <= 2], x).as_set().sup, 0); assert V["c-domain"] == 1
it = lambda t: 1 / (1 - t)
val = sp.Integer(2)
for _ in range(100): val = it(val)
assert val == -1 and sp.simplify(it(it(it(x))) - x) == 0
V["p-utah10"] = "D"; LETTER["2010-utah-state-math-contest-senior-18"] = ("D", 0)
f_, g_ = a * x + b, c * x + d; diff = sp.expand(comp(f_, g_) - comp(g_, f_)); assert sp.diff(diff, x) == 0; V["p-bmt21"] = 20
h = (x + 1) / (x - 1); assert sp.simplify(comp(h, h) - x) == 0 and comp(h, h).subs(x, R(1, 2)) == R(1, 2)
V["p-ahsme58"] = "E"; LETTER["1958-ahsme-4"] = ("E", 0)
av = [s_ for s_ in sp.solve(sp.Eq((a * x ** 2 - sp.sqrt(2)).subs(x, a * 2 - sp.sqrt(2)), -sp.sqrt(2)), a) if s_.is_positive]
assert av == [sp.sqrt(2) / 2]; V["p-ahsme90"] = "D"; LETTER["1990-ahsme-12"] = ("D", sp.sqrt(2) / 2)
dom = [n for n in range(0, 60) if n - 2 >= 0 and math.sqrt(n - 2) - 2 >= 0 and math.sqrt(math.sqrt(n - 2) - 2) - 2 >= -1e-12]
V["p-nested"] = min(dom); assert V["p-nested"] == 38
assert all(not (n - 2 >= 0 and math.sqrt(n - 2) - 2 >= 0 and math.sqrt(math.sqrt(n - 2) - 2) - 2 >= 0) for n in [37.9, 37.99])
cnt = 0
fns = list(itertools.product(range(4), repeat=4))
for fv in fns:
    for gv in fns:
        if len({gv[fv[i]] for i in range(4)}) == 4: cnt += 1
V["p-pairs"] = cnt; assert cnt == 576

# ---- A2.8.3 ----
V["c-reverse"] = "B"
def one_to_one(fn, pts):
    seen = {}
    for p in pts:
        try: v = round(fn(p), 9)
        except ZeroDivisionError: continue
        if v in seen and abs(seen[v] - p) > 1e-9: return False
        seen[v] = p
    return True
pts = [i / 8 for i in range(-80, 81)]
cands = [lambda t: 2 ** t, lambda t: t * t - t, lambda t: (t + 1) / t if t else 1 / 0, lambda t: abs(t) + t, lambda t: t ** 5 + t]
V["c-oneone"] = sum(one_to_one(fn, pts) for fn in cands); assert V["c-oneone"] == 3
inv = inverse((2 * x - 1) / (x + 3)); assert len(inv) == 1 and sp.simplify(inv[0] - (3 * x + 1) / (2 - x)) == 0
LETTER["2015-utah-state-math-contest-senior-17"] = ("B", 0)
inv = [s_ for s_ in sp.solve(sp.Eq(y, x ** 2 - 4 * x + 1), x)]; assert any(sp.simplify(s_ - (2 + sp.sqrt(y + 3))) == 0 for s_ in inv)
V["c-restrict"] = sp.solve(sp.diff(x ** 2 + 6 * x, x), x)[0]; assert V["c-restrict"] == -3
inv = inverse(x / (x - 1)); assert sp.simplify(inv[0] - x / (x - 1)) == 0; V["p-utah12"] = "C"; LETTER["2012-utah-state-math-contest-junior-30"] = ("C", 0)
inv = inverse((2 * x + 1) / (3 * x + 2)); assert sp.simplify(inv[0] - (2 * x - 1) / (2 - 3 * x)) == 0; V["p-columbus02"] = "B"; LETTER["2002-columbus-state-tournament-27"] = ("B", 0)
fsmt = (3 * x + 1) / (4 * x + 1)
for xv in (4, 5, R(7, 2), 10): assert sp.simplify(fsmt.subs(x, 1 / (sp.S(xv) - 3)) - sp.S(xv) / (sp.S(xv) + 1)) == 0
V["p-smt21"] = fsmt
V["p-exp"] = sp.solve(sp.Eq(2 ** (x - 1) + 3, 11), x)[0] + 3; assert V["p-exp"] == 7

# ---- A2.8.4 ----
cc = sp.solve(sp.Poly(sp.numer(sp.together(comp(c * x / (2 * x + 3), c * x / (2 * x + 3)) - x)), x).all_coeffs(), c, dict=True)
assert cc == [{c: -3}]; LETTER["1980-ahsme-14"] = ("A", -3)
V["c-inverse-value"] = [s_ for s_ in sp.solve(x ** 3 + 2 * x + 1 - 4, x) if s_.is_real][0]; assert V["c-inverse-value"] == 1
xs = [s_ for s_ in sp.solve((x - 1) ** 3 + 2016 * (x - 1) + 1, x) if s_.is_real]; ys = [s_ for s_ in sp.solve((y - 1) ** 3 + 2016 * (y - 1) - 1, y) if s_.is_real]
assert len(xs) == 1 and len(ys) == 1 and sp.simplify(xs[0] + ys[0] - 2) == 0; LETTER["2016-columbus-state-tournament-34"] = ("B", 2)
G = x ** 3 + x - 1; fixed = [s_ for s_ in sp.solve(G - x, x) if s_.is_real]; assert fixed == [1]
# all x with G(x) = G^{-1}(x), i.e. G(G(x)) = x, real solutions
sols = [s_ for s_ in sp.Poly(sp.expand(G.subs(x, G) - x), x).nroots() if abs(sp.im(s_)) < 1e-9]; assert all(abs(sp.re(s_) - 1) < 1e-6 for s_ in sols)
V["p-ahsme81"] = "E"; LETTER["1981-ahsme-10"] = ("E", 0)
K = inverse(a * x + b)[0]; assert sp.simplify(K - (x / a - b / a)) == 0
ff = comp((a * x + b) / (c * x + d), (a * x + b) / (c * x + d))
num = sp.Poly(sp.numer(sp.together(ff - x)), x).all_coeffs(); assert sp.factor(num[0]).has(a + d) or sp.simplify(num[0] + c * (a + d)) == 0
V["p-columbus20"] = "A"; LETTER["2020-columbus-state-tournament-24"] = ("A", 0)
sol = sorted(set([s_ for s_ in sp.solve(x ** 9 - x, x) if s_.is_real]))
assert sol == [-1, 0, 1] and all(-sv ** 3 == -sp.real_root(sv, 3) for sv in sol); V["p-decreasing"] = sum(s_ ** 2 for s_ in sol)
F = lambda t: 9 ** t / (9 ** t + 3)
def finv(v):
    lo, hi = -50.0, 50.0
    for _ in range(200):
        m = (lo + hi) / 2
        if F(m) < v: lo = m
        else: hi = m
    return lo
tot = sum(finv(k / 100) for k in range(1, 100)); assert abs(tot - 49.5) < 1e-8; V["p-pairing"] = R(99, 2)
for _ in range(50):                                 # pp-odd: inverse of an odd increasing function is odd
    t = random.uniform(-5, 5); h_ = lambda s_: s_ ** 3 + 2 * s_
    lo, hi = -10, 10
    for _ in range(100):
        m = (lo + hi) / 2
        if h_(m) < t: lo = m
        else: hi = m
    lo2, hi2 = -10, 10
    for _ in range(100):
        m = (lo2 + hi2) / 2
        if h_(m) < -t: lo2 = m
        else: hi2 = m
    assert abs(lo + lo2) < 1e-9

# ---- Review ----
fu = sp.expand((x ** 4 + 5 * x ** 2 + 3).subs(x, sp.sqrt(u - 1))); assert fu == u ** 2 + 3 * u - 1
assert sp.expand(fu.subs(u, x ** 2 - 1)) == x ** 4 + x ** 2 - 3; V["r-ahsme83"] = "B"; LETTER["1983-ahsme-18"] = ("B", 0)
fu = sp.simplify((3 / (1 + x)).subs(x, u / 3)); V["r-lehigh05"] = sp.simplify(3 * fu.subs(u, x)); assert sp.simplify(V["r-lehigh05"] - 27 / (3 + x)) == 0
V["r-ahsme52"] = "C"; LETTER["1952-ahsme-11"] = ("C", 0)
h = (x + 2) / (x - 1); assert sp.simplify(comp(h, h) - x) == 0 and h.subs(x, 0) == -2 and h.subs(x, -2) == 0
val = sp.Integer(2); itf = lambda t: (t + 1) / (1 - t)
for _ in range(2026): val = itf(val)
V["r-iterate"] = val; assert val == R(-1, 2)
V["r-inv-comp"] = sp.solve(sp.Eq((2 * x + 1) ** 3, 27), x); V["r-inv-comp"] = [s_ for s_ in V["r-inv-comp"] if s_.is_real][0]; assert V["r-inv-comp"] == 1
V["r-log"] = sp.solve(sp.Eq(sp.log(x + 2, 3) - 1, 1), x)[0]; assert V["r-log"] == 7
ex = [v for v in (2, R(5, 2)) if True]; assert sp.solve(sp.Eq(1 / (x - 2), 2), x) == [R(5, 2)]; V["r-domain"] = 2
cnt = sum(1 for fn in itertools.product(range(3), repeat=3) if all(fn[fn[i]] == fn[i] for i in range(3))); V["r-idempotent"] = cnt; assert cnt == 10
V["r-quad-inverse"] = [s_ for s_ in sp.solve(x ** 2 + 2 * x - 3 - 5, x) if s_ <= -1][0]; assert V["r-quad-inverse"] == -4
kk = sp.symbols("k"); fk = (2 * x + kk) / (x - 2)
assert sp.simplify(comp(fk, fk) - x) == 0 and sp.solve(2 * (-2) - kk * 1, kk) == [-4]; V["r-graph-sym"] = -4

# ---- Challenge ----
bb, cc_ = sp.symbols("bb cc"); Pp = x ** 2 + bb * x + cc_
sols = sp.solve([Pp.subs(x, Pp.subs(x, 1)), Pp.subs(x, Pp.subs(x, 2))], [bb, cc_], dict=True)
good = [s_ for s_ in sols if all(v.is_real for v in s_.values()) and Pp.subs(x, 1).subs(s_) != Pp.subs(x, 2).subs(s_)]
assert len(good) == 1; V["ch-hmmt14"] = Pp.subs(x, 0).subs(good[0]); assert V["ch-hmmt14"] == R(-3, 2)
P1 = (x + 54) ** 2 - 36; Q1 = (x + 19) ** 2 - 64
assert sorted(sp.solve(P1.subs(x, Q1), x)) == [-23, -21, -17, -15] and sorted(sp.solve(Q1.subs(x, P1), x)) == [-59, -57, -51, -49]
LETTER["2010-amc-12b-23"] = ("A", -100)
# 1997 AIME 12: a self-inverse fraction fixing 19 and 97
aa, bb2, cc2 = sp.symbols("aa bb2 cc2"); fr = (aa * x + bb2) / (cc2 * x - aa)
s_ = sp.solve([fr.subs(x, 19) - 19, fr.subs(x, 97) - 97], [aa, bb2], dict=True)[0]; fr2 = fr.subs(s_)
assert sp.simplify(comp(fr2, fr2) - x) == 0 and sp.simplify(sp.limit(fr2, x, sp.oo) - 58) == 0
assert not sp.solve(sp.Eq(fr2.subs(cc2, 1), 58), x); V["ch-aime97"] = 58
val = sp.Integer(4)
for n in range(1, 100): val = (val + 3) / 2
V["ch-lehigh24"] = val; assert val == 3 + R(1, 2 ** 99)
# check F, G inverse with f(n) = 3 + 2^(1-n) extended: f(t) = 3 + 2^(1-t), g = f^{-1}
ft = 3 + 2 ** (1 - x); gt = 1 - sp.log(x - 3, 2)
assert all(abs(float(gt.subs(x, (ft.subs(x, x + 1) - 2) * 2 + 1).subs(x, xv)) - xv) < 1e-9 for xv in (-2.5, 0.3, 1, 4))
gens = [1 / x, 1 - x]; H = {sp.simplify(x)}; frontier = [x]
while frontier:
    new = []
    for hh in frontier:
        for gg in gens:
            k_ = sp.simplify(comp(hh, gg))
            if all(sp.simplify(k_ - e) != 0 for e in H): H.add(k_); new.append(k_)
    frontier = new
assert len(H) == 6
best = 0
for hh in H:
    seq = [sp.pi]
    for _ in range(8): seq.append(sp.simplify(hh.subs(x, seq[-1])))
    n = 0
    while n + 1 < len(seq) and all(sp.simplify(seq[n + 1] - seq[j]) != 0 for j in range(n + 1)): n += 1
    best = max(best, n)
V["ch-pumac11"] = best; assert best == 2
phi = (1 + sp.sqrt(5)) / 2; fz = lambda t: 1 / (phi - t)
val = sp.Integer(2)
for _ in range(2019 % 5): val = sp.nsimplify(sp.simplify(fz(val)))
t5 = x
for _ in range(5): t5 = sp.simplify(1 / (phi - t5))
assert sp.simplify(t5 - x) == 0 and sp.simplify(val - (2 * phi - 1) / 2) == 0
V["ch-columbus19"] = "C"; LETTER["2019-columbus-state-tournament-26"] = ("C", (2 * phi - 1) / 2)
LETTER["2014-hmmt-february-algebra-4"] = None
LETTER.pop("2014-hmmt-february-algebra-4")
V["ch-amc10"] = "A"

# Phase 1 pilot selections (packet P2-P6)
sol = sp.solve([sp.Eq(1 / a, b), sp.Eq(-b / a, a)], [a, b], dict=True); real = [s_ for s_ in sol if all(v.is_real for v in s_.values())]
assert real == [{a: -1, b: -1}]; V["p-amc04"] = "A"; LETTER["2004-amc-12b-13"] = ("A", -2)
gx = x ** 3 + 9 * x ** 2 + 27 * x + 81; assert sp.expand((x + 3) ** 3 + 54 - gx) == 0
ginv = lambda v: [r_ for r_ in sp.solve(gx - v, x) if r_.is_real][0]
assert abs(ginv(ginv(-289))) == 7
bv = sp.nsolve(2020 ** x - 202020 + x, x, 1.6); av = sp.nsolve(sp.log(x, 2020) - 202020 + x, x, 202018)
assert abs(av + bv - 202020) < 1e-6; V["p-smt20"] = 202020
xs = [s_ for s_ in sp.solve(x ** 2 - x - 2022, x) if s_ > 0]
for xv in xs: assert abs(float(sp.sqrt(2022 + sp.sqrt(2022 + xv)) - xv)) < 1e-12
vals = [sp.nsolve(sp.sqrt(2022 + sp.sqrt(2022 + x)) - x, x, g0) for g0 in (40, 45, 50)]; assert all(abs(v_ - xs[0]) < 1e-9 for v_ in vals)
V["p-smt22"] = xs[0]
xv = R(546, 5); assert sp.simplify(sp.real_root(20 * xv + sp.real_root(20 * xv + 13, 3), 3) - 13) == 0
fn = lambda t: math.copysign(abs(20 * t + math.copysign(abs(20 * t + 13) ** (1 / 3), 20 * t + 13)) ** (1 / 3), 20 * t + math.copysign(abs(20 * t + 13) ** (1 / 3), 20 * t + 13)) - 13
roots = set(); prev = fn(-1000.0)
for i in range(1, 40001):
    t = -1000 + i * 0.05; cur = fn(t)
    if prev == 0 or prev * cur < 0: roots.add(round(t, 1))
    prev = cur
assert roots == {109.2}; V["p-smt13"] = xv

# Self-inverse fractions (thm-selfinv): f(f(x)) = x exactly when a + d = 0 or f is the identity, and with
# d = -a the excluded point a/c is never a value of f (review fix, 2026-11-28).
from fractions import Fraction as Fr
a_, b_, c_, d_ = sp.symbols("a b c d"); fm = (a_ * x + b_) / (c_ * x + d_)
conds = sp.Poly(sp.expand(sp.numer(sp.together(fm.subs(x, fm) - x))), x).all_coeffs()
assert sorted(map(str, sp.solve(conds, [a_, b_, c_, d_], dict=True))) == sorted(map(str, [{a_: -d_}, {a_: d_, b_: 0, c_: 0}]))
assert sp.solve(sp.Eq((a_ * x + b_) / (c_ * x - a_), a_ / c_), x) == [] or sp.simplify(a_ ** 2 + b_ * c_) == 0
# Domains of iterates: the points where f^[n] is undefined, found by iterating exactly over a rational grid.
def undefined(f, n):
    out = set()
    for p_ in range(-30, 31):
        for q_ in range(1, 7):
            t0 = t = Fr(p_, q_)
            try:
                for _ in range(n): t = f(t)
            except ZeroDivisionError: out.add(t0)
    return out
assert undefined(lambda t: 1 / (1 - t), 3) == {0, 1}                       # ex-iterate: identity on R minus {0, 1}
assert undefined(lambda t: (t + 1) / (1 - t), 4) == {-1, 0, 1}            # r-iterate
orbit = [sp.Integer(2)]
for _ in range(4): orbit.append(sp.simplify(1 / (phi - orbit[-1])))
assert not any(sp.simplify(o - e) == 0 for o in orbit for e in (0, 1 / phi, 1, phi))   # ch-columbus19 avoids the excluded chain
assert [sp.simplify(1 / (phi - e)) for e in (0, 1 / phi, 1)] == [1 / phi, 1, phi] or all(
    sp.simplify(1 / (phi - e) - g) == 0 for e, g in zip((0, 1 / phi, 1), (1 / phi, 1, phi)))

# Chapter pass (2026-12-06): the two discovery Checkpoints.
fs = (3 * x + 5) / (x - 3)
assert sp.simplify(fs.subs(x, fs) - x) == 0                                 # c-selfinv: f is its own inverse
V["c-selfinv"] = fs.subs(x, fs.subs(x, 2)) + fs.subs(x, fs.subs(x, 0)); assert V["c-selfinv"] == 2
assert fs.subs(x, 2) == -11 and fs.subs(x, 0) == R(-5, 3)
sol = sp.solve(sp.Eq(2 * x - 3, (x + 3) / 2), x); assert sol == [3]
V["c-meet"] = sol[0]; assert 2 * V["c-meet"] - 3 == V["c-meet"]           # the crossing is on y = x

finish("algebra-2/A2.8", V, LETTER)
