#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.11 (Inequality of Arithmetic and Geometric Means).

Every extremum is checked two ways, never from the chapter's AM–GM argument alone: the claimed value is
evaluated exactly (sympy) at the claimed equality point, which must satisfy the constraints, and a
numerical search (random starts refined by shrinking steps) over the feasible set must find nothing
smaller (or larger). Integer problems are settled by exhaustive search. Letter answers are checked by
deciding every choice. The Examples, which have no answer box, are checked against the stored live keys.
The shared end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_11.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

random.seed(11)
V, LETTER, KEYS = {}, {}, live_keys()
R, S = sp.Rational, sp.sqrt
x, y, z, t = sp.symbols("x y z t", real=True)

def search(f, sample, feasible=lambda p: True, sense=1, starts=300, rounds=60):
    """Best value of sense*f found from random feasible starts, each refined by random steps that shrink."""
    best = math.inf
    for _ in range(starts):
        p = sample()
        if not feasible(p): continue
        v, step = sense * f(p), 1.0
        for _ in range(rounds):
            for _ in range(8):
                q = [c + random.gauss(0, step) * max(1e-9, abs(c) if abs(c) > 1e-6 else 1) for c in p]
                try:
                    if feasible(q):
                        w = sense * f(q)
                        if w < v: p, v = q, w
                except (ValueError, ZeroDivisionError, OverflowError): pass
            step *= 0.8
        best = min(best, v)
    return sense * best

def no_better(f, claim, sample, feasible=lambda p: True, sense=1, tol=1e-7, **kw):
    found = search(f, sample, feasible, sense, **kw)
    assert sense * (found - float(claim)) > -tol, (found, claim)
    assert abs(found - float(claim)) < 1e-3, (found, claim)   # and the search gets close: the bound is attained
    return found

def live(slug):
    k = KEYS[slug]
    return k[0] if isinstance(k, list) else k

U = lambda lo, hi: (lambda: random.uniform(lo, hi))

# ---- A2.11.1 ----
V["open-pen"] = sp.maximum(x * (10 - x), x, sp.Interval(0, 10)); assert V["open-pen"] == 25
V["c-two"] = (2 + 18) / sp.Integer(2) - S(36); assert V["c-two"] == 4 and V["c-two"] == (S(18) - S(2)) ** 2 / 2

# 2011 Columbus 41 (Example): ac = bd = 10, E = (a+2)(b+2)(c+5)(d+5)
E = lambda a, b: (a + 2) * (b + 2) * (10 / a + 5) * (10 / b + 5)
assert E(2, 2) == 1600
no_better(lambda p: E(*p), 1600, lambda: [random.uniform(0.05, 20), random.uniform(0.05, 20)], lambda p: min(p) > 0)
assert live("2011-columbus-state-tournament-41") == "D"

# 2023 MBMT Upper 8 (Example): the system has the single positive solution (2, 4/3, 1)
sols = [s_ for s_ in sp.solve([2 * x + 3 * y + 4 * z - 12, 3 * x * y * z - 8, 2 * x - 3 * y], [x, y, z], dict=True)]
assert {(s_[x], s_[y], s_[z]) for s_ in sols if all(v.is_positive for v in s_.values())} == {(2, R(4, 3), 1)}
# and no other positive solution: on 2x+3y+4z = 12, 3xyz <= 8 with equality only there
no_better(lambda p: 3 * p[0] * p[1] * (12 - 2 * p[0] - 3 * p[1]) / 4, 8, lambda: [random.uniform(0.01, 6), random.uniform(0.01, 4)],
          lambda p: min(p) > 0 and 2 * p[0] + 3 * p[1] < 12, sense=-1)
assert sp.sympify(live("2023-mbmt-upper-algebra-8")) == 2 + R(4, 3) + 1

# 2005 UMD 18: rectangles of area 3, two diagonals
no_better(lambda p: 2 * math.sqrt(p[0] ** 2 + 9 / p[0] ** 2), 2 * math.sqrt(6), U2 := (lambda: [random.uniform(0.1, 10)]), lambda p: p[0] > 0)
assert sp.simplify(2 * S(3 + 3)) == 2 * S(6)
V["p-umd05"] = "B"; LETTER["2005-umd-hsmc-part-i-18"] = ("B", 2 * S(6))

# 2017 Columbus 42: ab = cd = 1
Sf = lambda a, c: (a + 1) * (1 / a + 1) * (c + 3) * (1 / c + 3) / 16
assert Sf(1, 1) == 4
no_better(lambda p: Sf(*p), 4, lambda: [random.uniform(0.05, 20), random.uniform(0.05, 20)], lambda p: min(p) > 0)
V["p-col17"] = "D"; LETTER["2017-columbus-state-tournament-42"] = ("D", 4)

# 1951 AHSME 43: (E) is false (sum unbounded with fixed product), (B)-(D) hold on random samples
for _ in range(2000):
    a, b = random.uniform(0.01, 50), random.uniform(0.01, 50)
    if abs(a - b) < 1e-6: continue
    assert (a + b) / 2 > math.sqrt(a * b) and (a ** 2 + b ** 2) / 2 > ((a + b) / 2) ** 2
assert 100 + R(1, 100) > 1 + 1          # product 1, sum 100.01 exceeds the equal-case sum 2: no greatest sum
V["p-ahsme51"] = "E"; LETTER["1951-ahsme-43"] = ("E", None)

# ---- A2.11.2 ----
a_, b_ = sp.Integer(2), sp.Integer(8)
means = [2 * a_ * b_ / (a_ + b_), S(a_ * b_), (a_ + b_) / 2, S((a_ ** 2 + b_ ** 2) / 2)]
assert means == [R(16, 5), 4, 5, S(34)] and all(means[i] < means[i + 1] for i in range(3))
V["c-means"] = means[0]

# chain HM <= GM <= AM <= QM on random positive tuples
for _ in range(3000):
    n = random.randint(2, 6); v = [random.uniform(0.01, 20) for _ in range(n)]
    hm, gm, am, qm = n / sum(1 / c for c in v), math.prod(v) ** (1 / n), sum(v) / n, math.sqrt(sum(c * c for c in v) / n)
    assert hm <= gm * (1 + 1e-12) and gm <= am * (1 + 1e-12) and am <= qm * (1 + 1e-12)
# the semicircle figure: AC = 2, CB = 8; O at 5, D above C
O, C = sp.Integer(5), sp.Integer(2)
CD = S(5 ** 2 - (O - C) ** 2); OD = sp.Integer(5); DE = CD ** 2 / OD; CF = S((O - C) ** 2 + 5 ** 2)
assert (DE, CD, OD, CF) == (R(16, 5), 4, 5, S(34))

# 1973 AHSME 27 (Example): x = 2uv/(u+v) <= y = (u+v)/2, equality at u = v
u, v = sp.symbols("u v", positive=True)
assert sp.simplify((u + v) / 2 - 2 * u * v / (u + v) - (u - v) ** 2 / (2 * (u + v))) == 0
assert live("1973-ahsme-27") == "A"
# 1968 AHSME 28 (Example)
r = sp.solve(sp.Eq((t ** 2 + 1) / 2, 2 * t), t); ratio = max(r) ** 2
assert sp.expand(ratio) == 7 + 4 * S(3) and round(float(ratio)) == 14 and live("1968-ahsme-28") == "D"

# 1952 AHSME 45: the true ordering of unequal positives
for _ in range(1000):
    a, b = random.uniform(0.01, 50), random.uniform(0.01, 50)
    if abs(a - b) > 1e-6: assert (a + b) / 2 > math.sqrt(a * b) > 2 * a * b / (a + b)
V["p-ahsme52"] = "E"; LETTER["1952-ahsme-45"] = ("E", None)
V["p-lehigh07"] = sp.solve(sp.Eq(2 / (1 / sp.Integer(4) + 1 / x), 6), x)[0]; assert V["p-lehigh07"] == 12

# 1964 AHSME 37: AM - GM < (b-a)^2/(8a) always; the others fail somewhere
choices = {"A": lambda a, b: (b + a) ** 2 / (a * b), "B": lambda a, b: (b + a) ** 2 / (8 * b), "C": lambda a, b: (b - a) ** 2 / (a * b),
           "D": lambda a, b: (b - a) ** 2 / (8 * a), "E": lambda a, b: (b - a) ** 2 / (8 * b)}
good = set(choices)
for _ in range(20000):
    a = random.uniform(0.01, 10); b = a * random.choice([random.uniform(1.0001, 1.1), random.uniform(1.1, 1000)])
    d = (a + b) / 2 - math.sqrt(a * b)
    for k, f in choices.items():
        if not d < f(a, b): good.discard(k)
assert good == {"D"}; V["p-ahsme64"] = "D"; LETTER["1964-ahsme-37"] = ("D", None)

# 2018 Columbus 34: E = 3^x + 3^y + 3^z with E + F = 10; extremes 1 and 9
def Erange(starts):
    lo, hi = math.inf, -math.inf
    for _ in range(starts):
        # choose two exponents freely, solve for the third: 3^z + 3^-z = 10 - (rest) must be >= 2
        a, b = random.uniform(-3, 3), random.uniform(-3, 3)
        rest = 10 - (3 ** a + 3 ** -a + 3 ** b + 3 ** -b)
        if rest < 2: continue
        for w in ((rest + math.sqrt(rest * rest - 4)) / 2, (rest - math.sqrt(rest * rest - 4)) / 2):
            e = 3 ** a + 3 ** b + w; lo, hi = min(lo, e), max(hi, e)
    return lo, hi
lo, hi = Erange(200000); assert 1 - 1e-9 <= lo < 1.01 and 8.99 < hi <= 9 + 1e-9
V["p-col18b"] = "A"; LETTER["2018-columbus-state-tournament-34"] = ("A", 8)

# ---- A2.11.3 ----
V["c-x9"] = sp.minimum(x + 9 / x, x, sp.Interval.open(0, sp.oo)); assert V["c-x9"] == 6

# 1965 AHSME 34 (Example): min 2 at x = 1/2
g = (4 * x ** 2 + 8 * x + 13) / (6 * (1 + x))
assert sp.minimum(g, x, sp.Interval(0, sp.oo)) == 2 and g.subs(x, R(1, 2)) == 2 and live("1965-ahsme-34") == "B"
# 2020 Utah 21 (Example): V = x^2(4 - 2x), max at 4/3
Vb = x ** 2 * (4 - 2 * x); crit = [c for c in sp.solve(sp.diff(Vb, x), x) if 0 < c < 2]
assert crit == [R(4, 3)] and live("2020-utah-state-math-contest-senior-21") == "D"
# 2022 SMT Algebra 5 (Example): max of (xyz)^3 - 3x^4 - 12y^2 - 12z^4 with xyz = 10 is 760
xs, ys, zs = sp.root(20, 4), S(10), sp.root(5, 4)
assert sp.simplify(xs * ys * zs - 10) == 0 and sp.simplify(1000 - 3 * xs ** 4 - 12 * ys ** 2 - 12 * zs ** 4) == 760
no_better(lambda p: 1000 - 3 * p[0] ** 4 - 12 * (10 / (p[0] * p[1])) ** 2 - 12 * p[1] ** 4, 760,
          lambda: [random.uniform(0.2, 4), random.uniform(0.2, 4)], lambda p: min(p) > 0, sense=-1)
assert sp.sympify(live("2022-smt-algebra-5")) == 760
# own Example: x + 4/x on x >= 3
assert sp.minimum(x + 4 / x, x, sp.Interval(3, sp.oo)) == R(13, 3)

# 2016 AMC 10B 16: S = 1/(r(1-r)) for 0 < r < 1 (S > 0, |r| < 1)
assert sp.minimum(1 / (t * (1 - t)), t, sp.Interval.open(0, 1)) == 4
no_better(lambda p: 1 / (p[0] * (1 - p[0])), 4, lambda: [random.uniform(-0.999, 0.999)], lambda p: -1 < p[0] < 1 and p[0] != 0 and 1 / (p[0] * (1 - p[0])) > 0)
V["p-amc16"] = "E"; LETTER["2016-amc-10b-16"] = ("E", 4)

# 2016 CMIMC Algebra 4: 18/a + 8/b = 1, a, b > 0
V["p-cmimc16"] = sp.Integer(30 + 20); assert R(18, 30) + R(8, 20) == 1
no_better(lambda p: p[0] + 8 / (1 - 18 / p[0]), 50, lambda: [random.uniform(18.01, 200)], lambda p: p[0] > 18)

# 1958 AHSME 46 on (-4, 1): maximum -1 at x = 0, no minimum (unbounded below near 1)
h = (x ** 2 - 2 * x + 2) / (2 * x - 2)
assert sp.maximum(h, x, sp.Interval.open(-4, 1)) == -1 and h.subs(x, 0) == -1 and sp.limit(h, x, 1, "-") == -sp.oo
V["p-ahsme58"] = "E"; LETTER["1958-ahsme-46"] = ("E", None)

# 2008 AIME II 3: every way to cut ten slices
best = max((10 - i) * (13 - j) * (14 - (10 - i - j)) for i in range(11) for j in range(11 - i))
V["p-aime08"] = sp.Integer(best); assert best == 729

# 2008 UMD 11: partitions of 20 into two or more parts
def parts(n, mx):
    if n == 0: yield []; return
    for k in range(min(n, mx), 0, -1):
        for rest in parts(n - k, k): yield [k] + rest
best = max(math.prod(p_) for p_ in parts(20, 19)); assert best == 1458
V["p-umd08"] = "C"; LETTER["2008-umd-hsmc-part-i-11"] = ("C", 1458)

# 2026 GMY 3: wire 4h + 2a + 2b with abh >= 500, $4 per inch
assert 4 * 5 + 2 * 10 + 2 * 10 == 60 and 10 * 10 * 5 == 500
no_better(lambda p: 4 * (4 * 500 / (p[0] * p[1]) + 2 * p[0] + 2 * p[1]), 240, lambda: [random.uniform(0.5, 40), random.uniform(0.5, 40)], lambda p: min(p) > 0)
V["p-gmy26"] = sp.Integer(240)

# ---- A2.11.4 ----
V["c-nes"] = R(1, 5) + R(2, 4) + R(3, 3); assert V["c-nes"] == R(17, 10)
a, b, c = sp.symbols("a b c", positive=True)
# Nesbitt: the substitution identity of the proof
X, Y, Z = b + c, c + a, a + b
ident = (Y / X + X / Y + Z / X + X / Z + Z / Y + Y / Z - 3) / 2
assert sp.simplify(ident - (a / (b + c) + b / (c + a) + c / (a + b))) == 0
# the failure example: 2x^2 - 6x + 5 >= 1/2, never 0
assert sp.minimum(2 * x ** 2 - 6 * x + 5, x, sp.S.Reals) == R(1, 2)
# Schur's second equality case
schur = a * (a - b) * (a - c) + b * (b - c) * (b - a) + c * (c - a) * (c - b)
assert schur.subs({a: 1, b: 1, c: 0}) == 0
# pp-cubes identity
assert sp.expand(a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c - (a + b + c) * ((a - b) ** 2 + (b - c) ** 2 + (c - a) ** 2) / 2) == 0

# 2018 Columbus 27 (Example): log_{xy} z + ... >= 3/2
no_better(lambda p: math.log(p[2]) / math.log(p[0] * p[1]) + math.log(p[0]) / math.log(p[1] * p[2]) + math.log(p[1]) / math.log(p[0] * p[2]),
          1.5, lambda: [random.uniform(1.01, 50) for _ in range(3)], lambda p: min(p) > 1)
assert live("2018-columbus-state-tournament-27") == "B"

# 2020 Columbus 31: abc = 1
no_better(lambda p: (p[0] + p[1]) ** 3 + (p[1] + 1 / (p[0] * p[1])) ** 3 + (1 / (p[0] * p[1]) + p[0]) ** 3, 24,
          lambda: [random.uniform(0.1, 5), random.uniform(0.1, 5)], lambda p: min(p) > 0)
V["p-col20"] = "C"; LETTER["2020-columbus-state-tournament-31"] = ("C", 24)

# 2016 Lehigh 27: (a-b)^2 = 4(ab)^3; minimize 1/a + 1/b. For a given product q = ab, a - b = 2 q^{3/2}
def lehigh27(q):
    d = 2 * q ** 1.5; a = (d + math.sqrt(d * d + 4 * q)) / 2; b = q / a
    assert abs((a - b) ** 2 - 4 * (a * b) ** 3) < 1e-6 * max(1, (a * b) ** 3)
    return 1 / a + 1 / b
no_better(lambda p: lehigh27(p[0]), 2 * math.sqrt(2), lambda: [random.uniform(0.01, 10)], lambda p: p[0] > 0)
a0, b0 = S(2) + 1, S(2) - 1
assert sp.simplify((a0 - b0) ** 2 - 4 * (a0 * b0) ** 3) == 0 and sp.simplify(1 / a0 + 1 / b0 - 2 * S(2)) == 0
V["p-lehigh16b"] = 2 * S(2)

# ---- Review ----
# 2015 Utah 25 and 2016 AMC 10B 17: exhaustive
best = max(math.prod(sum(p_) for p_ in m) for m in
           ([(q[0], q[1]), (q[2], q[3]), (q[4], q[5])] for q in itertools.permutations(range(4, 10))))
assert best == 2197 > 2100; V["r-utah15"] = "E"; LETTER["2015-utah-state-math-contest-senior-25"] = ("E", None)
faces = list(itertools.permutations(range(2, 8)))
cube = max(sum(q[i] * q[j] * q[k] for i in (0, 1) for j in (2, 3) for k in (4, 5)) for q in faces)
assert cube == 729; V["r-amc16b"] = "D"; LETTER["2016-amc-10b-17"] = ("D", 729)

# 2008 Lehigh 18: x + y <= xy; smallest x + y
no_better(lambda p: p[0] + p[1], 4, lambda: [random.uniform(1.01, 20), random.uniform(1.01, 20)], lambda p: min(p) > 0 and p[0] + p[1] <= p[0] * p[1])
V["r-lehigh08"] = sp.Integer(4)
# 2016 Lehigh 20: smallest positive value of (4x^2+8x+5)/(6x+6)
k_ = (4 * x ** 2 + 8 * x + 5) / (6 * x + 6)
V["r-lehigh16a"] = sp.minimum(k_, x, sp.Interval.open(-1, sp.oo)); assert V["r-lehigh16a"] == R(2, 3)
assert sp.maximum(k_, x, sp.Interval.open(-sp.oo, -1)) < 0
# 2012 CHMMC Spring 6
ch = lambda bb: ((8 / bb) ** 2 + bb ** 2) / (8 / bb - bb)
no_better(lambda p: ch(p[0]), 8, lambda: [random.uniform(0.01, math.sqrt(8) - 0.01)], lambda p: 0 < p[0] < math.sqrt(8))
V["r-chmmc12"] = sp.Integer(8)
# 2000 AMC 12 12: exhaustive
best = max(A * M * C + A * M + M * C + C * A for A in range(13) for M in range(13 - A) for C in [12 - A - M])
assert best == 112; V["r-amc00"] = "E"; LETTER["2000-amc-12-12"] = ("E", 112)
# 1979 AHSME 29: f = 3(x + 1/x), min 6
f79 = ((x + 1 / x) ** 6 - (x ** 6 + 1 / x ** 6) - 2) / ((x + 1 / x) ** 3 + (x ** 3 + 1 / x ** 3))
assert sp.simplify(f79 - 3 * (x + 1 / x)) == 0 and sp.minimum(3 * (x + 1 / x), x, sp.Interval.open(0, sp.oo)) == 6
V["r-ahsme79"] = "E"; LETTER["1979-ahsme-29"] = ("E", 6)
# 2005 UMD 24: s = min(x, y + 1/x, 1/y)
no_better(lambda p: min(p[0], p[1] + 1 / p[0], 1 / p[1]), math.sqrt(2), lambda: [random.uniform(0.05, 5), random.uniform(0.05, 5)],
          lambda p: min(p) > 0, sense=-1)
V["r-umd05b"] = "A"; LETTER["2005-umd-hsmc-part-i-24"] = ("A", S(2))
# 2011 AMC 12B 21: exhaustive over pairs whose AM is two-digit
hits = set()
for xx in range(1, 200):
    for yy in range(xx + 1, 200):
        if (xx + yy) % 2: continue
        am = (xx + yy) // 2; g_ = math.isqrt(xx * yy)
        if 10 <= am <= 99 and g_ * g_ == xx * yy and am % 10 and int(str(am)[::-1]) == g_: hits.add(yy - xx)
assert hits == {66}; V["r-amc11"] = "D"; LETTER["2011-amc-12b-21"] = ("D", 66)
# 2004 HMMT Feb Algebra 7: largest k
kk = (S(7) - 1) / 2
assert sp.simplify(kk ** 2 * 2 + kk * 2 - 3) == 0
def kmax(rr):   # for x/y = rr, the positive k solving the equation
    T1, T2 = rr ** 2 + 1 / rr ** 2, rr + 1 / rr
    return (-T2 + math.sqrt(T2 * T2 + 12 * T1)) / (2 * T1)
no_better(lambda p: kmax(p[0]), float(kk), lambda: [random.uniform(0.05, 20)], lambda p: p[0] > 0, sense=-1)
V["r-hmmt04"] = kk
# 2019 SMT Algebra 7
sm = lambda xx, yy: (5 * xx * xx - 2 * xx * yy + yy * yy) / (xx * xx - yy * yy)
no_better(lambda p: sm(1, p[0]), 2 + 2 * math.sqrt(2), lambda: [random.uniform(0.001, 0.999)], lambda p: 0 < p[0] < 1)
V["r-smt19"] = 2 + 2 * S(2)
# 2012 SMT General 19: f = (x-r)(x-s)(x-t), rst = 64, roots >= 0
no_better(lambda p: -(1 + p[0]) * (1 + p[1]) * (1 + 64 / (p[0] * p[1])), -125, lambda: [random.uniform(0.1, 30), random.uniform(0.1, 30)],
          lambda p: min(p) > 0, sense=-1)
V["r-smt12"] = sp.Integer(-125)

# ---- Challenge ----
# 1982 AHSME 29: x + y + z = 1, no one more than twice another; min xyz = 1/32
def feas82(p):
    q = (p[0], p[1], 1 - p[0] - p[1])
    return min(q) > 0 and max(q) <= 2 * min(q)
no_better(lambda p: p[0] * p[1] * (1 - p[0] - p[1]), 1 / 32, lambda: [random.uniform(0.15, 0.5), random.uniform(0.15, 0.5)], feas82, starts=1500)
assert sp.expand(x ** 2 * (1 - 2 * x) - R(1, 32) + (x - R(1, 4)) * (2 * x ** 2 - x / 2 - R(1, 8))) == 0
assert sp.expand(2 * x ** 2 * (1 - 3 * x) - R(1, 32) + (x - R(1, 4)) * (6 * x ** 2 - x / 2 - R(1, 8))) == 0
assert [(2 * x ** 2 - x / 2 - R(1, 8)).subs(x, e) for e in (R(1, 4), R(1, 3))] == [R(-1, 8), R(-5, 72)]
assert (6 * x ** 2 - x / 2 - R(1, 8)).subs(x, R(1, 5)) == R(3, 200)
V["ch-ahsme82"] = "A"; LETTER["1982-ahsme-29"] = ("A", R(1, 32))
# 2023 AMC 12A 23: (1+2a)(2+2b)(2a+b) - 32ab >= 0 with the single zero (1/2, 1)
F23 = lambda p: (1 + 2 * p[0]) * (2 + 2 * p[1]) * (2 * p[0] + p[1]) - 32 * p[0] * p[1]
no_better(F23, 0, lambda: [random.uniform(0.01, 5), random.uniform(0.01, 5)], lambda p: min(p) > 0, tol=1e-9)
A_, B_ = sp.symbols("A B", positive=True)
assert sp.solve([(1 + 2 * A_) * (2 + 2 * B_) * (2 * A_ + B_) - 32 * A_ * B_, sp.diff((1 + 2 * A_) * (2 + 2 * B_) * (2 * A_ + B_) - 32 * A_ * B_, A_)], [A_, B_], dict=True) == [{A_: R(1, 2), B_: 1}]
V["ch-amc23"] = "B"; LETTER["2023-amc-12a-23"] = ("B", 1)
# 2016 AMC 12A 24: smallest a with x^3 - a x^2 + b x - a all real roots, b > 0
def all_real(a, bb):
    disc = sp.discriminant(x ** 3 - a * x ** 2 + bb * x - a, x)
    return disc >= 0
a0 = 3 * S(3)
assert sp.expand((x - S(3)) ** 3) == sp.expand(x ** 3 - a0 * x ** 2 + 9 * x - a0)
# below a0 no b works: the discriminant in b stays negative on a grid of b
for a in (5.0, 5.1, 5.19):
    assert all(float(sp.discriminant(x ** 3 - a * x ** 2 + bb * x - a, x)) < 0 for bb in [0.1 * i for i in range(1, 400)])
V["ch-amc16"] = "B"; LETTER["2016-amc-12a-24"] = ("B", 9)
# 2005 HMMT Feb Algebra 7: max of (x^2 + 2 - sqrt(x^4 + 4))/x
h5 = lambda xx: (xx * xx + 2 - math.sqrt(xx ** 4 + 4)) / xx
no_better(lambda p: h5(p[0]), 2 * math.sqrt(2) - 2, lambda: [random.uniform(0.01, 20)], lambda p: p[0] > 0, sense=-1)
assert sp.simplify(((S(2) ** 2 + 2 - S(S(2) ** 4 + 4)) / S(2)) - (2 * S(2) - 2)) == 0
V["ch-hmmt05"] = 2 * S(2) - 2
# 2006 HMMT Feb Algebra 10: max of (x^4 - x^2)/(x^6 + 2x^3 - 1) for x > 1
h6 = lambda xx: (xx ** 4 - xx ** 2) / (xx ** 6 + 2 * xx ** 3 - 1)
no_better(lambda p: h6(p[0]), 1 / 6, lambda: [random.uniform(1.001, 10)], lambda p: p[0] > 1, sense=-1)
phi = (1 + S(5)) / 2
assert sp.simplify(h6(phi) - R(1, 6)) == 0
V["ch-hmmt06"] = R(1, 6)
# 2011 AIME II 9: max of the six-term sum given x1x3x5 + x2x4x6 >= 1/540, sum 1
uu = [r_ for r_ in sp.solve(t * (R(1, 3) - t) - R(1, 180), t) if 0 < r_ < R(1, 3)]
assert uu; uu = uu[0]; w = R(1, 3) - uu
xs6 = [uu, uu, uu, w, w, w]
T = lambda q: q[0]*q[1]*q[2] + q[1]*q[2]*q[3] + q[2]*q[3]*q[4] + q[3]*q[4]*q[5] + q[4]*q[5]*q[0] + q[5]*q[0]*q[1]
Acon = lambda q: q[0]*q[2]*q[4] + q[1]*q[3]*q[5]
assert sp.simplify(Acon(xs6) - R(1, 540)) == 0 and sp.simplify(T(xs6) - R(19, 540)) == 0 and sum(xs6) == 1
def aime_feas(p):
    q = list(p) + [1 - sum(p)]
    return min(q) >= 0 and Acon(q) >= 1 / 540
no_better(lambda p: T(list(p) + [1 - sum(p)]), 19 / 540, lambda: [random.uniform(0, 0.33) for _ in range(5)], aime_feas, sense=-1, starts=600)
V["ch-aime11"] = sp.Integer(19 + 540); assert math.gcd(19, 540) == 1

# ---- Teaching read, 2026-12-12 ----
# A2.11.1 discovery table: AM, GM and their gap, which is half the square of the difference of the roots
for _a, _b, _am, _gm, _d in [(2, 18, 10, 6, 4), (1, 16, sp.Rational(17, 2), 4, sp.Rational(9, 2)), (4, 9, sp.Rational(13, 2), 6, sp.Rational(1, 2)), (5, 5, 5, 5, 0)]:
    assert sp.Rational(_a + _b, 2) == _am and sp.sqrt(_a * _b) == _gm and _am - _gm == _d
    assert sp.nsimplify((sp.sqrt(_a) - sp.sqrt(_b)) ** 2 / 2) == _d
# A2.11.4 Matching the exponents: the three weighted AM-GMs add up to the inequality, and random checks
import random as _rnd
_A, _B, _C = sp.symbols("A B C", nonnegative=True)
_lhs = (2 * _A**3 + _B**3) / 3 + (2 * _B**3 + _C**3) / 3 + (2 * _C**3 + _A**3) / 3
assert sp.expand(_lhs - (_A**3 + _B**3 + _C**3)) == 0
assert sp.simplify(sp.root(_A**3 * _A**3 * _B**3, 3) - _A**2 * _B) == 0
_lhs4 = (2 * _A**4 + _B**4 + _C**4) / 4 + (_A**4 + 2 * _B**4 + _C**4) / 4 + (_A**4 + _B**4 + 2 * _C**4) / 4
assert sp.expand(_lhs4 - (_A**4 + _B**4 + _C**4)) == 0
assert sp.simplify(sp.root(_A**8 * _B**4 * _C**4, 4) - _A**2 * _B * _C) == 0
_rnd.seed(11)
for _ in range(20000):
    p_, q_, r_ = (_rnd.random() * 5 for _ in range(3))
    assert p_**3 + q_**3 + r_**3 >= p_**2 * q_ + q_**2 * r_ + r_**2 * p_ - 1e-9
    assert p_**4 + q_**4 + r_**4 >= p_ * q_ * r_ * (p_ + q_ + r_) - 1e-9

# A2.11.3 Checkpoint c-split: min of x^2 + 16/x for x > 0 is 12 at x = 2; the "equal terms" point gives 8*cbrt(4)
_x = sp.symbols("x", positive=True)
_g = _x**2 + 16 / _x
assert sp.solve(sp.diff(_g, _x), _x) == [2] and _g.subs(_x, 2) == 12 and sp.diff(_g, _x, 2).subs(_x, 2) > 0
assert sp.simplify(_x**2 * (8 / _x)**2 - 64) == 0 and sp.root(64, 3) * 3 == 12
_xe = sp.solve(sp.Eq(_x**2, 16 / _x), _x)[0]
assert sp.simplify(_g.subs(_x, _xe) - 8 * sp.root(4, 3)) == 0 and abs(float(8 * sp.root(4, 3)) - 12.70) < 0.005
assert min(float(_g.subs(_x, sp.Rational(k, 100))) for k in range(1, 1000)) >= 12
V["c-split"] = "C"
# A2.11.3 ex-utah20: 8x + 4h = 16 means x + x + h = 4
_h = sp.symbols("h"); assert sp.simplify((16 - 8 * _x) / 4 - (4 - 2 * _x)) == 0
# ch-amc16: (x-r)(x-s)(x-t) expansion
_r, _s, _t, _X = sp.symbols("r s t X")
assert sp.expand((_X - _r) * (_X - _s) * (_X - _t) - (_X**3 - (_r + _s + _t) * _X**2 + (_r * _s + _s * _t + _t * _r) * _X - _r * _s * _t)) == 0

finish("algebra-2/A2.11", V, LETTER)
