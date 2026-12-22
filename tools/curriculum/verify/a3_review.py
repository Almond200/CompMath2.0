#!/usr/bin/env python3
"""Independent verification of the Algebra III Review set (js/data/curriculum/algebra-3/review.js). Each
answer is recomputed from the statement by numerical roots, exact iteration, linear algebra or a scan, not
by the argument the written solution gives; then common.finish compares the file's answers and the
archive's stored keys.

usage: python3 tools/curriculum/verify/a3_review.py
"""
import itertools, math, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import mpmath as mp
import numpy as np
import sympy as sp

V, LETTER = {}, {}
R = sp.Rational
def near(a, b, tol=1e-8): assert abs(complex(a) - complex(b)) < tol * max(1, abs(complex(b))), (a, b)
def same_set(xs, ys, tol=1e-7):
    ys = list(ys); assert len(xs) == len(ys)
    for x in xs:
        j = min(range(len(ys)), key=lambda i: abs(x - ys[i])); assert abs(x - ys[j]) < tol, (x, ys); ys.pop(j)

# 2005 HMMT Algebra 8: partial sums, with the tail estimated by the integral of 1/n^3.
N = 20000
near(math.fsum(n / (n**4 + n * n + 1) for n in range(N)) + 1 / (2 * (N - .5)**2), .5, 1e-9)
V["rv-hmmt05"] = R(1, 2)
# 2022 BMT Algebra 8: Lagrange extrapolation, P(n) = n! + sum (-1)^(n-1-k) C(n, k) 2^k, in exact integers;
# the formula itself is checked for small n by solving for the polynomial.
def bmt(n): return math.factorial(n) + sum((-1)**(n - 1 - k) * math.comb(n, k) * 2**k for k in range(n))
t = sp.symbols("t")
for n in (2, 3, 5):
    c = sp.symbols(f"c0:{n}"); P = t**n + sum(c[i] * t**i for i in range(n))
    s = sp.solve([P.subs(t, k) - 2**k for k in range(n)], c); assert P.subs(s).subs(t, n) == bmt(n)
BMT = bmt(2022); assert BMT == math.factorial(2022) + 2**2022 - 1
V["rv-bmt22"] = "2022, 2022, 1"      # the book asks for a, b, c in a! + 2^b - c
# 2006 HMMT Algebra 8: numerical roots of the quartic.
same_set(np.roots([1, 0, 4, -1, 6]), [(1 + 1j * 7**.5) / 2, (1 - 1j * 7**.5) / 2, (-1 + 1j * 11**.5) / 2, (-1 - 1j * 11**.5) / 2])
V["rv-hmmt06b"] = "7/4, 11/4"        # the book asks for the squares of the imaginary parts
# 2017 CMIMC Algebra 6: the roots are -1 (or 1) and two unit pairs or real units; scan the two pairs by angle.
best = 10**9
th = np.linspace(0, math.pi, 200001)
f = lambda x, a: np.abs(x - np.exp(1j * a))**2          # (x - z)(x - conj z)
# leading coefficient a with |P(0)| = |a| = 2; P(1) = 3 with a real root 1 is impossible, so the last root is -1.
# For the first angle A the second angle B solves 2*2*f(1,A) f(1,B) = 3, where f(1, B) = 2 - 2 cos B.
need = 3 / (4 * f(1, th[1:])); ok = need <= 4
B = np.arccos(1 - need[ok] / 2); A = th[1:][ok]
near(np.min(2 * 3 * f(2, A) * f(2, B)), 24 + 12 * 3**.5, 1e-8)
V["rv-cmimc17"] = 24 + 12 * sp.sqrt(3)
# 2006 HMMT Algebra 6
s = sum(math.sqrt(r.real) for r in np.roots([1, -9, 11, -1])); near(s**4 - 18 * s * s - 8 * s, -37)
V["rv-hmmt06a"] = -37
# 2017 BMT Analysis 6
v = np.roots([1, -4, 0, 12])
for _ in range(3): x, y, z = v; v = (x - y + z, y - z + x, z - x + y)
near(v[0] * v[1] + v[1] * v[2] + v[2] * v[0], -336); V["rv-bmt17"] = -336
# 2021 SMT Algebra 9: values at the critical points of f in (m, n) with m, n >= 0, and a scan.
m, n = sp.symbols("m n", real=True)
fs = m**4 * (8 - m**4) + 2 * m**2 * n**2 * (12 - m**2 * n**2) + n**4 * (18 - n**4) - 100
assert fs.subs({m: sp.sqrt(2), n: sp.sqrt(3)}) == 69
g = np.linspace(0, 3, 1501); M, Nn = np.meshgrid(g, g)
top = np.max(M**4 * (8 - M**4) + 2 * M**2 * Nn**2 * (12 - M**2 * Nn**2) + Nn**4 * (18 - Nn**4) - 100)
assert 68.99 < top <= 69 + 1e-9; V["rv-smt21"] = 69
# 2020 Lehigh 35: all polynomials of degree at most 8 with the identity at 40 rational points, by linear algebra.
D = 8; rows = []; rhs = []
for k in range(2, 42):
    x = R(k, 7) + 9; y = 1 / (1 - x)
    rows.append([x**i / (x * (1 - x)) - y**i / (y * (1 - y)) for i in range(D + 1)]); rhs.append(0)
for x in (2, 3): rows.append([R(x)**i for i in range(D + 1)]); rhs.append(5)
c = sp.symbols(f"k0:{D + 1}"); sol = sp.linsolve((sp.Matrix(rows), sp.Matrix(rhs)), *c); (sol,) = list(sol)
V["rv-lehigh20"] = sp.nsimplify(sum(sol[i] * 4**i for i in range(D + 1)))
assert not sp.sympify(V["rv-lehigh20"]).free_symbols
# 2012 HMMT Algebra 6: iterate the rule with 4000 digits.
mp.mp.dps = 4000
a, b = mp.mpf(-2), mp.mpf(1)
for _ in range(2012): r = mp.sqrt(a * a + b * b); a, b = a + b + r, a + b - r
closed = mp.mpf(2)**1006 * mp.sqrt(mp.mpf(2)**2010 + 2) - mp.mpf(2)**2011
assert abs(a - closed) < mp.mpf(10)**-1000
mp.mp.dps = 15
V["rv-hmmt12a"] = "1006, 2010, 2011"  # the book asks for a, b, c in 2^a sqrt(2^b + 2) - 2^c
# 2022 PUMaC A6: the third equation is an ellipse; on it solve the first for y and find the zeros of the second.
def resid(T, sg):
    x, z = 3.5 * math.cos(T), 7 / 3**.5 * math.sin(T)
    y = x + sg * math.sqrt(64 - 3 * x * x); return y * y - 3 * y * z + 3 * z * z - 36, x, y, z
vals = []
for sg in (1, -1):
    G = np.linspace(1e-6, math.pi / 2 - 1e-6, 20001); W = [resid(T, sg)[0] for T in G]
    for i in range(len(G) - 1):
        if W[i] * W[i + 1] < 0:
            lo, hi = G[i], G[i + 1]
            for _ in range(80):
                mid = (lo + hi) / 2
                if resid(lo, sg)[0] * resid(mid, sg)[0] <= 0: hi = mid
                else: lo = mid
            _, x, y, z = resid(lo, sg)
            if y > 0: vals.append(2 * x * y + y * z - 4 * z * x)
near(max(vals)**2, 2205, 1e-7); V["rv-pumac22"] = 2205
# 2020 SMT Algebra 7: exact arithmetic in Q(sqrt2, sqrt3), basis 1, sqrt2, sqrt3, sqrt6.
def mul(p, q):
    a0, a1, a2, a3 = p; b0, b1, b2, b3 = q
    return (a0*b0 + 2*a1*b1 + 3*a2*b2 + 6*a3*b3, a0*b1 + a1*b0 + 3*(a2*b3 + a3*b2), a0*b2 + a2*b0 + 2*(a1*b3 + a3*b1), a0*b3 + a3*b0 + a1*b2 + a2*b1)
sub = lambda p, q: tuple(i - j for i, j in zip(p, q))
h = F(1, 2); seq = [(0, 0, F(1), 0), (0, F(1), 0, 0), (0, -h, 0, h)]
assert sub(mul(seq[2], seq[1]), seq[0]) == (-1, 0, 0, 0)     # a_3 = -1 determines a_2
for k in range(3, 2021): seq.append(sub(mul(seq[-1], seq[-2]), seq[-3]))
q = seq[2020]
V["rv-smt20"] = sum(R(F(x).numerator, F(x).denominator) * w for x, w in zip(q, (1, sp.sqrt(2), sp.sqrt(3), sp.sqrt(6))))
# 2016 CMIMC Algebra 8: the twenty roots, to 40 digits.
mp.mp.dps = 40
rt = mp.polyroots([1] + [0] * 16 + [-7, 0, 0, 1], maxsteps=500, extraprec=400)
S = mp.fsum(1 / (r * r + 1) for r in rt); assert abs(S.imag) < 1e-25
fr = F(str(S.real)).limit_denominator(10**6); assert abs(S.real - mp.mpf(fr.numerator) / fr.denominator) < 1e-25
V["rv-cmimc16"] = fr.numerator + fr.denominator
mp.mp.dps = 15
# 2012 HMMT Algebra 7: the operation 2^(2 log a log b) has every property on sample values, and x (*) sqrt 2 = x.
op = lambda a, b: 2**(2 * math.log2(a) * math.log2(b))
for a, b, c_ in itertools.product((.3, 1.7, 5.2), repeat=3): near(op(a, b), op(b, a)); near(op(a, b * c_), op(a, b) * op(a, c_))
near(op(2, 2), 4)
for x in (1.1, 3, 40): near(op(x, 2**.5), x)
V["rv-hmmt12b"] = sp.sqrt(2)
# 2014 HMMT Algebra 6: turn both numbers so that w + z = 1, and scan the argument of w^2 + z^2.
ph = np.linspace(0, 2 * math.pi, 100001); p = (1 - 14 * np.exp(1j * ph)) / 2
d = np.sqrt(1 - 4 * p + 0j); w, z = (1 + d) / 2, (1 - d) / 2
assert np.allclose(np.abs(w * w + z * z), 14)
near(np.min(np.abs(w**3 + z**3)), 20.5); V["rv-hmmt14"] = R(41, 2)
# 2012 AIME II 8: substitute z from the first equation in the second.
W = sp.symbols("W"); Z = 5 + sp.I - 20 * sp.I / W
num = sp.numer(sp.together(W + 12 * sp.I / Z + 4 - 10 * sp.I)); cs = [complex(k) for k in sp.Poly(sp.expand(num), W).all_coeffs()]
ts = [abs(w * (5 + 1j - 20j / w))**2 for w in np.roots(cs) if abs(w) > 1e-9]
near(min(ts), 40); V["rv-aime12"] = 40
# 1988 AHSME 30: f^n(x) = x has 2^n different real solutions for n = 1..7, so finite orbits are unlimited in number.
f1 = lambda x: 4 * x - x * x
for k in range(1, 8):
    xs = 2 - 2 * np.cos(np.linspace(0, math.pi, 200001)) ; ys = xs.copy()
    for _ in range(k): ys = f1(ys)
    dd = ys - xs; z0 = int(np.sum(dd[1:-1] * dd[2:] < 0)) + 1      # sign changes, and the solution x = 0
    assert z0 == 2**k, (k, z0)
V["rv-ahsme88"] = "E"; LETTER["1988-ahsme-30"] = ("E", None)
# 2013 HMMT Algebra 7: distribution of the total by seven exact convolutions, truncated far out.
K = 160; cnt = [1] + [0] * K
for _ in range(7): cnt = list(itertools.accumulate(cnt))
V["rv-hmmt13"] = R(15309, 256); near(float(sum(F(n * cnt[n], 3**n) for n in range(K + 1))), 15309 / 256, 1e-12)
# 2017 HMMT ANT 7: with x_2017 = 1 the least value solves a tridiagonal linear system (2 x_i + x_(i-1) + x_(i+1) = 0).
def least(k):                                           # k = number of squares; Thomas algorithm in exact fractions
    c = [F(0)] * (k + 1); d = F(2)
    piv = [d]
    for i in range(1, k): piv.append(2 - 1 / piv[-1])
    r = [F(0)] * k; r[k - 1] = F(-1)
    x = [F(0)] * k; x[k - 1] = r[k - 1] / piv[k - 1]
    for i in range(k - 2, -1, -1): x[i] = -x[i + 1] / piv[i]
    x.append(F(1)); assert all(2 * x[i] + x[i + 1] + (x[i - 1] if i else 0) == 0 for i in range(k))
    assert all(p_ > 0 for p_ in piv)                     # positive definite in x_1..x_k, so this is the minimum
    return sum(x[i] * (x[i] + x[i + 1]) for i in range(k))
c17 = least(2016); V["rv-hmmt17"] = R(c17.numerator, c17.denominator)
# 2009 HMMT Algebra 9
z = np.roots([1, 14, 52, 56, 16])
near(min(abs(z[0]*z[1] + z[2]*z[3]), abs(z[0]*z[2] + z[1]*z[3]), abs(z[0]*z[3] + z[1]*z[2])), 8); V["rv-hmmt09"] = 8
# 2014 AIME I 14: the largest real root of the cleared polynomial, matched to a + sqrt(b + sqrt c).
X = sp.symbols("X"); num = sp.numer(sp.together(sum(R(k) / (X - k) for k in (3, 5, 17, 19)) - X**2 + 11 * X + 4))
big = max(r.real for r in map(complex, sp.Poly(num, X).nroots(30)) if abs(r.imag) < 1e-15 and min(abs(r - k) for k in (3, 5, 17, 19)) > 1e-9)
hits = [(a, b, c_) for a in range(1, 20) for b in range(1, 400) for c_ in [round(((big - a)**2 - b)**2)] if big > a and (big - a)**2 > b and c_ > 0 and math.isqrt(c_)**2 != c_ and abs(a + math.sqrt(b + math.sqrt(c_)) - big) < 1e-11]
assert hits == [(11, 52, 200)], hits; V["rv-aime14"] = 263
# 2013 AIME II 12: a real root is +-20 or +-13; run over a and c, get b from the real root, test every root.
good = set()
for a in range(-60, 61):
    for c_ in {sg * i * j * k for sg in (1, -1) for i, j, k in itertools.product((20, 13), repeat=3)}:
        for r in (20, -20, 13, -13):
            nb = -(r**3 + a * r * r + c_)
            if nb % r: continue
            b = nb // r
            if all(min(abs(abs(x) - 20), abs(abs(x) - 13)) < 1e-3 for x in np.roots([1, a, b, c_])): good.add((a, b, c_))
V["rv-aime13"] = len(good)
# 2010 HMMT Algebra 5: the power sum as a polynomial in the product p, and its ten different roots.
p = sp.symbols("p"); A0, A1 = sp.Integer(2), sp.Integer(1)
for _ in range(19): A0, A1 = A1, sp.expand(A1 - p * A0)
Q = sp.Poly(A1 - 20, p); assert Q.degree() == 10 and sp.gcd(Q, Q.diff()).degree() == 0
near(sum(1 - 2 * complex(r) for r in Q.nroots(30)), -90); V["rv-hmmt10"] = -90
# 2004 HMMT Algebra 10
zz = mp.polyroots([1, 0, 0, 0, 2004, -1], maxsteps=500, extraprec=300)
mp.mp.dps = 30; zz = mp.polyroots([1, 0, 0, 0, 2004, -1], maxsteps=500, extraprec=300)
quo = mp.mpc(1)
for r in zz: quo *= (1 - r * r) / (-1 - r * r)
assert abs(quo + mp.mpf(2010012) / 2010013) < 1e-20; V["rv-hmmt04"] = R(-2010012, 2010013)
mp.mp.dps = 15
# 2003 AIME II 15: multiply the claimed factors out, then add |Im z^2| over the distinct zeros.
co = [0] * 48; co[24] = 24
for j in range(1, 24): co[24 - j] += 24 - j; co[24 + j] += 24 - j
assert [0] + [int(v) for v in np.convolve([1] * 24, [1] * 24)] == co
tot = sum(abs((np.exp(2j * math.pi * k / 24)**2).imag) for k in range(1, 24))
hits = [(m_, n_, q_) for m_ in range(0, 16) for n_ in range(1, 16) for q_ in (2, 3, 5, 6, 7) if abs(m_ + n_ * q_**.5 - tot) < 1e-9]
assert hits == [(8, 4, 3)], hits; V["rv-aime03"] = 15
# 2007 HMMT Algebra 9
z = np.roots([1, 2, 0, 0, 2])
same_set([z[0]*z[1] + z[2]*z[3], z[0]*z[2] + z[1]*z[3], z[0]*z[3] + z[1]*z[2]], [-2, 1 + 5**.5, 1 - 5**.5])
V["rv-hmmt07"] = "-2, 1+sqrt(5), 1-sqrt(5)"

# Three keys are too large or not real, so the app's comparison cannot read them: compared here with the computed values.
keys = live_keys()
one = lambda s_: keys[s_][0] if isinstance(keys[s_], list) else keys[s_]
assert one("2022-bmt-algebra-8") == "2022!+2^2022-1"             # equal to BMT, asserted above
assert one("2012-hmmt-february-algebra-6") == "2^1006*sqrt(2^2010+2)-2^2011"   # the value `closed`, asserted above
same_set([complex(sp.sympify(k.replace("i", "I"), locals={"sqrt": sp.sqrt})) for k in ",".join(keys["2006-hmmt-february-algebra-8"]).split(",")],
         np.roots([1, 0, 4, -1, 6]))
KNOWN = {"2022-bmt-algebra-8": "key 2022!+2^2022-1 equals the computed integer exactly (asserted above)",
         "2012-hmmt-february-algebra-6": "key equals the iterated value to 1000 digits (asserted above)",
         "2006-hmmt-february-algebra-8": "the four complex numbers of the key are the numerical roots (asserted above)"}
if __name__ == "__main__": finish("algebra-3/review", V, LETTER, KNOWN_KEY_ISSUES=KNOWN)
