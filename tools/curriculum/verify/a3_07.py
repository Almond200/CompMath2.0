#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.7 (Advanced Summation, Products and Series).

Finite sums and products are evaluated term by term in exact arithmetic; infinite ones are bounded by exact
partial sums with an explicit tail estimate, or summed in closed form by sympy and compared with long partial
sums. The chapter's identities (summation by parts, the binomial antidifference, binomial inversion, the
roots-of-unity filter, the telescoping forms it uses) are checked on many cases. The shared end
(verify/common.py) compares the chapter and the live keys; archive Examples are compared with their live keys here.

usage: python3 tools/curriculum/verify/a3_07.py
"""
import math, random, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
sys.set_int_max_str_digits(100000)
random.seed(20261222)
V, LETTER = {}, {}
n_, x_ = sp.symbols("n x")
C = math.comb

# ---------- opening ----------
S = {k: k * k for k in range(0, 11)}
a = {k: S[k] - S[k - 1] for k in range(1, 11)}
direct = sum(k * a[k] for k in range(1, 11))
V["c-open"] = 10 * S[10] - sum(S[k] for k in range(1, 10)); assert V["c-open"] == direct == 715
V["c-open2"] = "B"
# summation by parts with both boundary terms, random checks
for _ in range(200):
    m, n = sorted(random.sample(range(0, 15), 2))
    aa = [F(random.randint(-9, 9)) for _ in range(20)]; B = [F(random.randint(-9, 9)) for _ in range(20)]
    lhs = sum(aa[k] * (B[k] - B[k - 1]) for k in range(m + 1, n + 1))
    rhs = aa[n] * B[n] - aa[m + 1] * B[m] - sum((aa[k + 1] - aa[k]) * B[k] for k in range(m + 1, n))
    assert lhs == rhs

# ---------- A3.7.1 ----------
# own: arctan telescoping
for k in range(1, 60):
    assert abs(math.atan(k + 1) - math.atan(k - 1) - math.atan(2 / k ** 2)) < 1e-12
part = lambda N: sum(math.atan(2 / k ** 2) for k in range(1, N + 1))
assert abs(part(2) - math.pi / 2) < 1e-12 and part(3) > math.pi / 2
assert abs(part(200000) - 3 * math.pi / 4) < 1e-4
# checkpoint: sum k k! for k = 1..9
V["c-fact"] = sum(k * math.factorial(k) for k in range(1, 10)); assert V["c-fact"] == math.factorial(10) - 1
# 2002 HMMT A8
V["p-hmmt02"] = sum(F(2 * k + 1, k * k * (k + 1) ** 2) for k in range(1, 15)); assert V["p-hmmt02"] == F(224, 225)
# 1974 AHSME 20
T = sp.nsimplify(1 / (3 - sp.sqrt(8)) - 1 / (sp.sqrt(8) - sp.sqrt(7)) + 1 / (sp.sqrt(7) - sp.sqrt(6)) - 1 / (sp.sqrt(6) - sp.sqrt(5)) + 1 / (sp.sqrt(5) - 2))
assert sp.simplify(T - 5) == 0
V["p-ahsme74"] = "D"; LETTER["1974-ahsme-20"] = ("D", None)
# 2013 Lehigh 28: chord length of y = x + n + 1 with 8x^2 = y - 1/32
tot = F(0)
for k in range(1, 1001):
    # 8x^2 = (x + k + 1) - 1/32, so 8x^2 - x - (k + 1 - 1/32) = 0: (x1 - x2)^2 = (1 + 32(k + 1 - 1/32))/64
    dx2 = (1 + 32 * (k + 1 - F(1, 32))) / 64
    d2 = 2 * dx2
    assert d2 == F(k + 1, 1)
    tot += 1 / (k * d2)
V["p-lehigh13"] = tot; assert tot == F(1000, 1001)
# 2009 AIME I 7
a_ = [None, sp.Integer(1)]
for k in range(1, 60): a_.append(a_[-1] + sp.log(1 + 1 / (k + sp.Rational(2, 3)), 5))
kmin = next(k for k in range(2, 60) if sp.nsimplify(sp.simplify(a_[k])).is_integer)
V["p-aime09"] = kmin; assert kmin == 41
# 2008 Lehigh 19
V["e-lehigh08"] = sum(F(k, math.factorial(k + 1)) for k in range(1, 100)); assert V["e-lehigh08"] == 1 - F(1, math.factorial(100))
# 2011 SMT Advanced 2: telescoping with gap two
x = F(3, 4)
for n in range(1, 30):
    assert F(7 * n + 32, n * (n + 2)) * x ** n == 16 * (x ** n / n - x ** (n + 2) / (n + 2))
V["p-smt11"] = 16 * (x + x ** 2 / 2); assert V["p-smt11"] == F(33, 2)
assert abs(float(sum(F(7 * n + 32, n * (n + 2)) * x ** n for n in range(1, 400))) - 16.5) < 1e-12
# 2016 AMC 12B 21: areas of triangles D Q_i P_i
# D = (0,0), C = (1,0) along CD; A = (0,1), B = (1,1); BD: y = x; Q_1 = (1/2, 0)
q = F(1, 2); areas = []
for i in range(1, 40):
    # line from A(0,1) to Q(q,0): y = 1 - x/q ; meets y = x at x = q/(1+q)
    px = q / (1 + q)
    areas.append(F(1, 2) * q * px)
    q = px
assert all(areas[i] == F(1, 2) * F(1, (i + 2) * (i + 3)) for i in range(39))
V["p-amc16"] = "B"; LETTER["2016-amc-12b-21"] = ("B", F(1, 4))
assert sum(areas) == F(1, 4) - F(1, 2 * 41)      # the partial sums telescope to 1/4 - 1/(2(N+2))

# ---------- A3.7.2 ----------
# the binomial antidifference and Newton's form
for k in range(0, 6):
    for n in range(0, 15):
        assert sum(C(j, k) for j in range(n)) == C(n, k + 1)
cube = [j ** 3 for j in range(5)]
diffs = []; row = cube[:]
for _ in range(4): diffs.append(row[0]); row = [row[i + 1] - row[i] for i in range(len(row) - 1)]
assert diffs == [0, 1, 6, 6]
assert all(sum(j ** 3 for j in range(1, n + 1)) == C(n + 1, 2) + 6 * C(n + 1, 3) + 6 * C(n + 1, 4) == (n * (n + 1) // 2) ** 2 for n in range(30))
# checkpoint: Q(x+2) - Q(x) = 4x + 2, Q(0) = 0
Q = sp.expand(x_ ** 2 - x_); assert sp.expand(Q.subs(x_, x_ + 2) - Q - (4 * x_ + 2)) == 0
V["c-step"] = Q.subs(x_, 10); assert V["c-step"] == 90
# 2006 Lehigh 30
b = {1: 3}
for k in range(2, 30): b[k] = b[k - 1] + (2 * k + 4)
assert all(b[k] == k * k + 5 * k - 3 for k in b)
# 2011 SMT A9: power-sum polynomials at negative arguments
def P(k):
    return sp.expand(sp.summation(sp.Symbol("i") ** k, (sp.Symbol("i"), 1, n_)))
V_smt = P(7).subs(n_, -3) + P(6).subs(n_, -4); assert V_smt == -665
assert all(sp.expand(P(k) - P(k).subs(n_, n_ - 1) - n_ ** k) == 0 for k in (6, 7))
# 1984 AHSME 12
a = 2
for k in range(1, 100): a += 2 * k
assert a == 9902; V["p-ahsme84"] = "B"; LETTER["1984-ahsme-12"] = ("B", 9902)
# 1972 AHSME 19
for n in range(1, 20): assert sum(2 ** k - 1 for k in range(1, n + 1)) == 2 ** (n + 1) - n - 2
V["p-ahsme72"] = "D"; LETTER["1972-ahsme-19"] = ("D", None)
# own: sum k(k+1)(k+2) for k = 1..20
V["p-own-binom"] = sum(k * (k + 1) * (k + 2) for k in range(1, 21)); assert V["p-own-binom"] == 20 * 21 * 22 * 23 // 4 == 6 * C(23, 4)
# 2019 SMT Discrete 8
V["p-smt19"] = next(n for n in range(101, 10 ** 6) if str((n * (n + 1) // 2) ** 2).startswith("100")); assert V["p-smt19"] == 141
# 2007 AIME I 11
def bb(p): return next(k for k in range(1, 100) if abs(k - math.sqrt(p)) < 0.5)
V["p-aime07"] = sum(bb(p) for p in range(1, 2008)) % 1000; assert V["p-aime07"] == 955
assert sum(bb(p) for p in range(1, 2008)) == 2 * sum(k * k for k in range(1, 45)) + 45 * (2007 - 44 * 45)

# ---------- A3.7.3 ----------
# binomial inversion on random data
for _ in range(50):
    g = [random.randint(-20, 20) for _ in range(10)]
    f = [sum(C(m, k) * g[k] for k in range(m + 1)) for m in range(10)]
    assert all(g[m] == sum((-1) ** (m - k) * C(m, k) * f[k] for k in range(m + 1)) for m in range(10))
# own stress example: f(n) = n 2^(n-1) (f(0) = 0) gives g(k) = k; perturbing f(2) by 1
f = [0] + [n * 2 ** (n - 1) for n in range(1, 12)]
g = [sum((-1) ** (m - k) * C(m, k) * f[k] for k in range(m + 1)) for m in range(12)]
assert g == list(range(12))
f2 = f[:]; f2[2] += 1
g2 = [sum((-1) ** (m - k) * C(m, k) * f2[k] for k in range(m + 1)) for m in range(12)]
assert all(g2[m] - g[m] == ((-1) ** (m - 2) * C(m, 2) if m >= 2 else 0) for m in range(12))
V["c-perturb"] = g2[5]; assert V["c-perturb"] == -5
# 2009 AIME I 8
N = sum(2 ** j - 2 ** i for i in range(11) for j in range(i + 1, 11))
assert N == sum((2 * k - 10) * 2 ** k for k in range(11))
assert N % 1000 == 398
# 2011 PuMaC A NT5: sum d(n)/n^2 = zeta(2)^2
def d(m): return sum(1 for t in range(1, m + 1) if m % t == 0)
Nmax = 4000
partial = sum(F(d(m), m * m) for m in range(1, Nmax + 1))
assert abs(float(partial) - math.pi ** 4 / 36) < 0.01
V["p-pumac11"] = sp.Rational(6) ** 4 / 36; assert V["p-pumac11"] == 36
# 2008 HMMT Feb A7: swap the order
inner = lambda k: F(k, 4 ** k)
V["p-hmmt08"] = F(4, 9)
assert abs(float(sum(F(k, 2 ** (n + k)) for n in range(1, 120) for k in range(1, n))) - 4 / 9) < 1e-15
assert abs(float(sum(inner(k) for k in range(1, 120))) - 4 / 9) < 1e-15
# 2016 PuMaC A8: every N = m t uniquely with m = 2^a 3^b and t coprime to 6
for Nn in range(1, 3000):
    reps_ = [(m, Nn // m) for m in range(1, Nn + 1) if Nn % m == 0 and set(sp.factorint(m)) <= {2, 3} and math.gcd(Nn // m, 6) == 1]
    assert len(reps_) == 1
y = sp.Rational(2016, 2017); assert y / (1 - y) == 2016
V["h-pumac16"] = 2016 + 2017

# ---------- A3.7.4 ----------
r = sp.symbols("r")
for n in range(0, 12):
    lhs = sum(k * r ** k for k in range(0, n + 1))
    rhs = (r - (n + 1) * r ** (n + 1) + n * r ** (n + 2)) / (1 - r) ** 2
    assert sp.simplify(lhs - rhs) == 0
V["c-alt"] = sum((-1) ** k * k for k in range(1, 101)); assert V["c-alt"] == 50
# 2015 Lehigh 24
assert sp.summation(n_ ** 2 / 3 ** (n_ - 1), (n_, 1, sp.oo)) == sp.Rational(9, 2)
# 1998 HMMT adv 3
assert sp.summation((n_ + 1) * sp.Rational(1, 1998) ** n_, (n_, 0, sp.oo)) == sp.Rational(1998, 1997) ** 2
# 2017 BMT Analysis 4
V["p-bmt17"] = sp.summation(n_ ** 2 / 2 ** n_, (n_, 1, sp.oo)); assert V["p-bmt17"] == 6
# 2016 AIME I 1
aa_ = sp.symbols("aa_", real=True)
sol = [s_ for s_ in sp.solve(sp.Eq(144 / (1 - aa_ ** 2), 2016), aa_)]
assert all(abs(s_) < 1 for s_ in sol)
V["p-aime16"] = sp.simplify(24 / (1 - sol[0] ** 2)); assert V["p-aime16"] == 336
# 2015 AMC 12B 25: the bee, sum of (j+1) w^j with w = e^{i pi/6}
w = sp.exp(sp.I * sp.pi / 6)
pos = sum((j + 1) * w ** j for j in range(2015))
dist = sp.nsimplify(sp.Abs(sp.simplify(sp.expand_complex(pos))))
val = float(sp.N(sp.Abs(sp.N(pos, 50)), 40))
assert abs(val - (1008 * math.sqrt(6) + 1008 * math.sqrt(2))) < 1e-6
LETTER["2015-amc-12b-25"] = ("B", 2024); V["h-amc15"] = "B"
assert 1008 + 6 + 1008 + 2 == 2024

# ---------- A3.7.5 ----------
om = sp.exp(2 * sp.pi * sp.I / 3)
for n in range(1, 20):
    for res in range(3):
        direct = sum(C(n, k) for k in range(n + 1) if k % 3 == res)
        filt = sp.nsimplify(sp.simplify(sp.expand_complex((2 ** n + om ** (-res) * (1 + om) ** n + om ** (-2 * res) * (1 + om ** 2) ** n) / 3)))
        assert filt == direct
V["e-own-filter"] = sum(C(10, 3 * k) for k in range(4)); assert V["e-own-filter"] == 341 == (2 ** 10 + 2 * math.cos(10 * math.pi / 3)) / 3 + 0
V["c-res"] = sum(C(6, k) for k in range(7) if k % 3 == 1); assert V["c-res"] == 21
# 2015 BMT Analysis 7
V["p-bmt15"] = sum((-1) ** k * C(75, 2 * k) for k in range(38)); assert V["p-bmt15"] == -2 ** 37
# 2014 AIME II 7
def logsum(n): return sum((-1) ** k * (math.log10(k + 1) + math.log10(k + 2)) for k in range(1, n + 1))
ns = [n for n in range(1, 200) if abs(abs(logsum(n)) - 1) < 1e-9]
assert ns == [3, 18]; V["p-aime14"] = sum(ns)
# own alternating squares
V["p-own-alt"] = sum((-1) ** k * k * k for k in range(1, 101)); assert V["p-own-alt"] == 5050

# ---------- A3.7.6 ----------
V["c-hp"] = 1 / ((F(1, 12) + F(1, 4)) / 2); assert V["c-hp"] == 6
prod = F(1)
for k in range(2, 200):
    prod *= 1 - F(1, k * k)
    assert prod == F(k + 1, 2 * k)
V["e-own-prod"] = next(n for n in range(2, 1000) if F(n + 1, 2 * n) < F(51, 100)); assert V["e-own-prod"] == 51
# 2025 AMC 10A 18
roots = []
for k in range(1, 2026):
    disc = 16 + 12 * k; assert disc > 0
recip_sum = sum(F(-4, 3) for k in range(1, 2026))
V["p-amc25"] = "B"; LETTER["2025-amc-10a-18"] = ("B", F(-3, 2)); assert 4050 / recip_sum == F(-3, 2)
# 2007 Lehigh 23: the ant on the rubber strip
pos_frac, t = F(0), F(0)
for j in range(1, 10):
    L = 80 + 40 * (j - 1)
    need = (1 - pos_frac) * L
    if need <= 42:
        t += F(need, 42); break
    pos_frac += F(42, L); t += 1
V["p-lehigh07"] = t; assert t == F(52, 21)
# 2020 Duke 6
al = 3 + sp.sqrt(10); assert sp.expand(al ** 2 - 6 * al - 1) == 0
pr = 1.0
alf = float(al)
for k in range(1, 200): pr *= 1 + (5 * alf + 1) / (alf ** k + alf)
assert abs(pr - (4 + math.sqrt(10))) < 1e-9
V["e-duke20"] = 50
# 2026 AMC 12A 23
xr = [r_ for r_ in sp.Poly(x_ ** 3 + x_ ** 2 - 1).nroots() if abs(sp.im(r_)) < 1e-12 and 0 < sp.re(r_) < 1][0]
xv = float(sp.re(xr))
prod = 1.0
for k in range(60): prod *= 1 + xv ** (2 ** k)
assert abs(prod - (xv ** 2 + 2 * xv + 2)) < 1e-12
V["p-amc26"] = "D"; LETTER["2026-amc-12a-23"] = ("D", 5)
# 2022 Duke 3: the product times (x - 1) telescopes to x^(2^(m+1)) - 1
for base in (3, 5):
    for m in range(1, 6):
        num = 1
        for k in range(m + 1): num *= 1 + base ** (2 ** k)
        den = sum(base ** j for j in range(2 ** (m + 1)))
        assert num == den
V["p-duke22"] = 1
# 1971 AHSME 32
s_ = sp.prod([1 + sp.Integer(2) ** sp.Rational(-1, 2 ** k) for k in range(1, 6)])
assert abs(float(s_) - float(sp.Rational(1, 2) / (1 - sp.Integer(2) ** sp.Rational(-1, 32)))) < 1e-12
V["p-ahsme71"] = "A"; LETTER["1971-ahsme-32"] = ("A", None)
# 2001 HMMT A2
assert sp.simplify(sp.prod([1 + x_ ** (2 ** k) for k in range(6)]) * (1 - x_) - (1 - x_ ** 64)) == 0
V["p-hmmt01"] = 1 / (1 - x_)

# ---------- review ----------
V["r-own-tele"] = sum(F(1, k * (k + 1)) for k in range(1, 100)); assert V["r-own-tele"] == F(99, 100)
V["r-own-binom"] = sum(C(k, 2) for k in range(0, 21)); assert V["r-own-binom"] == C(21, 3) == 1330
V["r-own-geo"] = sp.summation(n_ / 2 ** n_, (n_, 1, sp.oo)); assert V["r-own-geo"] == 2
V["r-hmmt00"] = sp.summation(1 / (n_ ** 2 + 2 * n_), (n_, 1, sp.oo)); assert V["r-hmmt00"] == sp.Rational(3, 4)
cs = [F(random.randint(1, 50)) for _ in range(99)]
S_ = [sum(cs[:k]) for k in range(1, 100)]
ces = sum(S_) / 99
S2 = [1 + 0] + [1 + s for s in S_]
assert sum(S2) / 100 == (100 + 99 * ces) / 100
V["r-ahsme92"] = "A"; LETTER["1992-ahsme-21"] = ("A", 991); assert (100 + 99 * 1000) / 100 == 991

# ---------- challenge ----------
# 2017 BMT Analysis 10
H = [F(0)]
for k in range(1, 60): H.append(H[-1] + F(1, k))
for Nn in range(1, 40):
    assert sum(C(Nn, k) * H[k] * (-1) ** k for k in range(1, Nn + 1)) == F(-1, Nn)
V["h-bmt17"] = F(-1, 2017)
# 2019 HMMT Feb ANT7: compare a long partial sum
tot = 0.0
for A_ in range(1, 40):
    for B_ in range(1, 40):
        for C_ in range(1, 40):
            tot += A_ * B_ * (3 * A_ + C_) / (4 ** (A_ + B_ + C_) * (A_ + B_) * (B_ + C_) * (C_ + A_))
V["h-hmmt19"] = sp.Rational(1, 54); assert abs(tot - 1 / 54) < 1e-15
# 2022 SMT General 23
tot = F(0); prodv = F(1)
for j in range(1, 12346):
    tot += F(1, 24691 - 2 * j) * prodv
    prodv *= F(24690 - 2 * j, 24691 - 2 * j)
V["h-smt22"] = tot; assert tot == 1

# ---------- archive examples against live keys ----------
LIVE = live_keys()
one = lambda k: k[0] if isinstance(k, list) and len(k) == 1 else k
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, factorial_notation
TR = standard_transformations + (implicit_multiplication_application, factorial_notation)
for slug, want in (("2008-lehigh-math-contest-19", V["e-lehigh08"]), ("2006-lehigh-math-contest-30", None),
                   ("2011-smt-algebra-9", -665), ("2009-aime-i-8", 398), ("2015-lehigh-math-contest-24", sp.Rational(9, 2)),
                   ("1998-hmmt-february-advanced-topics-3", sp.Rational(1998, 1997) ** 2), ("2020-duke-math-meet-individual-6", 50)):
    got = parse_expr(str(one(LIVE[slug])).replace("^", "**").replace("100!", "factorial(100)"), transformations=TR)
    if want is None:
        assert sp.expand(got - (n_ ** 2 + 5 * n_ - 3)) == 0
    else:
        want = sp.Rational(want.numerator, want.denominator) if isinstance(want, F) else sp.sympify(want)
        assert sp.simplify(got - want) == 0, (slug, LIVE[slug])
# CR-20: integer-valued polynomials
_q = sp.interpolate([(0, 2), (1, 5), (2, 11)], x_); assert _q.subs(x_, -1) == 2 and sp.Poly(_q, x_).LC() == sp.Rational(3, 2)
V["p-intneg"] = sp.interpolate([(0, 1), (1, 2), (2, 4), (3, 8)], x_).subs(x_, -2)
V["p-intc"] = sum(all((k ** 3 + c * k) % 6 == 0 for k in range(-30, 31)) for c in range(1, 101))

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    s = sum(F(k * (k + 1), 2 * 3**k) for k in range(1, 80)); r = s.limit_denominator(1000); assert abs(r - s) < F(1, 10**30)
    return r.numerator + r.denominator
V["p-amc26b"] = _add(); LETTER["2026-amc-12b-21"] = ("D", 17)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_S = sum((m * math.cos(n) ** 2 + n * math.sin(m) ** 2) / (3.0 ** (m + n) * (m + n)) for m in range(1, 60) for n in range(1, 60)); assert abs(_S - .125) < 1e-12; V["p-mmaths18"] = F(1, 8)

finish("algebra-3/A3.7", V, LETTER)
