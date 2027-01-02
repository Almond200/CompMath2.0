#!/usr/bin/env python3
"""Independent verification of calculus/K1.9 (Sums of Series).

Every sum is added term by term, with fractions when it is finite and with 30 digits when it is infinite; probabilities
and dice are computed from the situation itself. No closed form of the chapter is used except as the value to test.
The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_09.py
"""
import itertools, math, random, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import sympy as sp

mp.mp.dps = 30; random.seed(19); C = math.comb; fac = math.factorial
V, LETTER = {}, {}
R, rt, ln, pi, e = sp.Rational, sp.sqrt, sp.log, sp.pi, sp.E
def S(f, exact, a=0, n=400, tol=1e-15):
    """The sum of f(k) from k = a, added term by term, against the exact value."""
    v = mp.fsum(f(k) for k in range(a, a + n)); assert abs(v - mp.mpf(str(sp.N(exact, 28)))) < tol, (v, sp.N(exact)); return sp.sympify(exact)
q = lambda a, b=1: mp.mpf(a) / b

V["c-open"] = S(lambda k: (k + 1) * q(1, 3) ** k, R(9, 4)); S(lambda k: k * q(1, 2) ** k, 2)
for x in (F(1, 2), F(-3), F(5, 7)):
    for n in range(1, 9): assert sum(k * x ** (k - 1) for k in range(1, n + 1)) == (1 - (n + 1) * x ** n + n * x ** (n + 1)) / (1 - x) ** 2
for m in range(1, 6): S(lambda k: C(k + m - 1, m - 1) * q(-1, 3) ** k, 1 / (1 + R(1, 3)) ** m)
V["ex-bmt17"] = S(lambda k: k * k * q(1, 2) ** k, 6); V["c-where"] = "C"; assert all((k + 2) * 2 ** (k + 1) > (k + 1) * 2 ** k for k in range(50))
def part(x, c, n):                                             # exact sum of c(k) i^k with whole numbers
    re = im = 0
    for k in range(x, n + 1): u = [(1, 0), (0, 1), (-1, 0), (0, -1)][k % 4]; re += c(k) * u[0]; im += c(k) * u[1]
    return re, im
V["ex-amc09"] = "D"; good = [n for n in range(1, 400) if part(1, lambda k: k, n) == (48, 49)]; assert good == [97]; LETTER["2009-amc-12a-15"] = ("D", 97)
z = [mp.expjpi(q(2 * k, 5)) for k in range(1, 5)]; v = mp.fprod(sum((j + 1) * w ** j for j in range(5)) for w in z); assert abs(v - 125) < 1e-20; V["ex-pumac21"] = 125
V["p-ahsme62"] = "B"; LETTER["1962-ahsme-40"] = ("B", S(lambda k: k * q(1, 10) ** k, R(10, 81))); V["p-hmmt98"] = S(lambda k: (k + 1) * q(1, 1998) ** k, R(1998, 1997) ** 2)
V["p-leh15"] = S(lambda n: n * n * q(1, 3) ** (n - 1), R(9, 2), 1); V["p-finite2"] = sum(k * 2 ** (k - 1) for k in range(1, 9))
assert part(0, lambda k: k + 1, 400) == (201, -200); V["p-col07"] = "C"; LETTER["2007-columbus-state-tournament-36"] = ("C", 0)
V["p-hmmt08"] = S(lambda n: sum(k * q(1, 2) ** (n + k) for k in range(1, n)), R(4, 9), 1, 120)
t = sp.symbols("t"); ser = [0] * 130                             # coefficients by repeated adding, not by the binomial formula
base = [3, 1, -2] + [0] * 127
for _ in range(3):
    for i in range(1, 130): base[i] += base[i - 1]
k = [i for i in range(1, 130) if base[i] == 2019]; assert k == [42]; V["p-col19"] = "B"; LETTER["2019-columbus-state-tournament-47"] = ("B", 4 - 2)

for n in range(1, 12): assert sum(k * C(n, k) for k in range(n + 1)) == n * 2 ** (n - 1) and sum(F(C(n, k), k + 1) for k in range(n + 1)) == F(2 ** (n + 1) - 1, n + 1)
assert sum(k * C(10, k) * 2 ** k for k in range(11)) == 393660 and sum((-1) ** k * k * C(10, k) for k in range(11)) == 0
S(lambda k: k * q(5, 6) ** (k - 1) / 6, 6, 1, 900); V["c-die"] = "B"
def totals():
    """All pairs of dice with 8 faces, each at least 1, whose sums are spread as for two standard dice, by their polynomials."""
    want = [0] * 17
    for a in range(1, 9):
        for b in range(1, 9): want[a + b] += 1
    out = set()
    for p, r, s in itertools.product(range(3), repeat=3):
        if p + r + s != 3: continue
        x = sp.symbols("x"); A = sp.Poly(x * (1 + x) ** p * (1 + x ** 2) ** r * (1 + x ** 4) ** s, x); B = sp.Poly(x * (1 + x) ** (2 - p) * (1 + x ** 2) ** (2 - r) * (1 + x ** 4) ** (2 - s), x)
        fa = [m[0] for m, c in A.terms() for _ in range(int(c))]; fb = [m[0] for m, c in B.terms() for _ in range(int(c))]; assert len(fa) == len(fb) == 8
        got = [0] * 40
        for a in fa:
            for b in fb: got[a + b] += 1
        assert got[:17] == want and not any(got[17:])
        if sum(fa) != sum(fb): out.add(min(sum(fa), sum(fb)))
    return out
assert totals() == {24, 28, 32}; V["ex-hmmt16"] = {24, 28, 32}
V["p-duke"] = sum(k * C(2008, k) for k in range(1, 2009)) % 100; V["p-ksq"] = sum(k * k * C(8, k) for k in range(9))
pb = sum(F(C(9, k), 512 * (k + 1)) for k in range(10)); ev = sum(F(C(9, k), 512 * (k + 1)) * (k + 1) for k in range(10)) / pb; assert ev == F(5120, 1023); V["p-chmmc22"] = R(5120, 1023)
V["p-gf"] = sum(k * C(12, k) * F(1, 3) ** k * F(2, 3) ** (12 - k) for k in range(13)); assert V["p-gf"] == 4; V["p-gf"] = 4; V["p-pairs"] = sum(k * (10 - k) * C(10, k) for k in range(11))

S(lambda k: q(1) / fac(k), e, 0, 60); S(lambda k: q(-7, 2) ** k / fac(k), sp.exp(-R(7, 2)), 0, 90); S(lambda k: q(k * k) / fac(k), 2 * e, 0, 60)
V["ex-cmimc17"] = S(lambda j: q(j) / fac(j // 2), 5 * e - 3, 3, 120); V["c-shift"] = "C"; S(lambda k: q(1) / fac(k + 1), e - 2, 1, 60)
def until():
    s = n = 0
    while s <= 1: s += random.random(); n += 1
    return n
N = 200000; assert abs(sum(until() for _ in range(N)) / N - math.e) < .01; V["p-e3"] = 3; S(lambda k: q(3) ** k / fac(k), e ** 3, 0, 90)
V["p-odde"] = S(lambda k: q(2 * k + 1) / fac(k), 3 * e, 0, 60); V["p-tele"] = S(lambda k: q(k) / fac(k + 1), 1, 1, 60); S(lambda k: q(1) / fac(2 * k), (e ** 2 + 1) / (2 * e), 0, 40); V["p-even"] = 1 + 2
V["p-integral"] = S(lambda k: q(1) / (fac(k) * (k + 2)), 1, 0, 60)

def alt(f, exact, n=4000):                                      # alternating sums: average neighboring partial sums
    v = mp.fsum(f(k) for k in range(n)); w = v + f(n); u = w + f(n + 1); assert abs((v + 2 * w + u) / 4 - mp.mpf(str(sp.N(exact, 25)))) < 1e-7, (v, sp.N(exact)); return sp.sympify(exact)
alt(lambda k: q((-1) ** k, k + 1), ln(2)); alt(lambda k: q((-1) ** k, 2 * k + 1), pi / 4); S(lambda k: q(1, 2) ** k / k, ln(2), 1)
assert .04 < abs(math.log(2) - sum((-1) ** (k + 1) / k for k in range(1, 11))) < .05 and 0 < math.log(2) - sum(.5 ** k / k for k in range(1, 11)) < 1e-4
V["c-which"] = "C"; S(lambda k: q(-1, 3) ** k / (2 * k + 1), rt(3) * pi / 6); S(lambda k: C(2 * k, k) * q(1, 7) ** k, 1 / rt(1 - R(4, 7)))
V["ex-hmmt08"] = S(lambda n: C(2 * n, n) * q(1, 5) ** n, rt(5), 0, 500); V["p-bmt16"] = S(lambda k: C(2 * k, k) * q(-1, 8) ** k, rt(R(2, 3)))
V["p-bmt17a"] = alt(lambda k: q((-1) ** (k + 1), (2 * k + 1) * (2 * k + 3)), (2 - pi) / 4); V["p-ln43"] = S(lambda k: q(1, 4) ** k / k, ln(R(4, 3)), 1) and R(4, 3)
v = [mp.fsum(q(1) / ((2 * k - 1) * 2 * k) for k in range(1, n + 1)) for n in (2000, 4000)]; assert abs(2 * v[1] - v[0] - mp.log(2)) < 1e-6; V["p-pair"] = 2
N = 300000; hit = sum(math.floor(x / y + .5) % 2 for x, y in ((random.random(), 1 - random.random()) for _ in range(N))) / N; assert abs(hit - (math.pi - 1) / 4) < .004; V["p-col22"] = "A"; LETTER["2022-columbus-state-tournament-25"] = ("A", 4 + 1)

V["r-geo5"] = S(lambda k: k * q(1, 5) ** k, R(5, 16)); V["r-bin10"] = sum(k * C(10, k) for k in range(11)); V["r-e2"] = 2; S(lambda k: q(2) ** k / fac(k), e ** 2, 0, 80); V["r-ln32"] = S(lambda k: q(1, 3) ** k / k, ln(R(3, 2)), 1) and R(3, 2)
V["r-two"] = S(lambda k: (k + 1) * (k + 2) * q(1, 2) ** k, 16); V["r-fin"] = sum(k * 2 ** (k - 1) for k in range(1, 11)); w = sum(F(C(6, k), k + 1) for k in range(7)); V["r-div"] = R(w.numerator, w.denominator)
V["r-alt"] = sum((-2) ** k * k * C(8, k) for k in range(9)); V["r-fact"] = S(lambda k: q(k + 2) / fac(k), 3 * e - 2, 1, 60); V["r-arctan"] = rt(3) / 6; x = sp.symbols("x")
A = sp.Poly(x * (1 + x) * (1 + x ** 2 + x ** 4), x); assert sp.rem(sp.Poly(sum(x ** i for i in range(1, 7)) ** 2, x), A).is_zero; V["r-dice"] = sum(m[0] * c for m, c in A.terms())
for n in range(2, 12): assert sum(k * (k - 1) * C(n, k) for k in range(n + 1)) == n * (n - 1) * 2 ** (n - 2)
V["ch-k3"] = S(lambda k: q(k ** 3) / fac(k), 5 * e, 0, 60); S(lambda k: q(1, 2) ** k / (k * (k + 1)), 1 - ln(2), 1); V["ch-partial"] = 2
V["ch-bmt18"] = S(lambda n: mp.fsum(q(C(n, k) * 2 ** (k + 1), k + 1) for k in range(n + 1)) / fac(n), e ** 3 - e, 0, 80)
n = 2025; tot = sum((((2 * j - n) // 3) ** 2) * C(n, j) for j in range(n + 1) if (2 * j - n) % 3 == 0); assert tot == 75 * (2 ** 2025 + 12142); V["ch-pumac23"] = tot % 1000
sys.exit(finish("calculus/K1.9", V, LETTER))
