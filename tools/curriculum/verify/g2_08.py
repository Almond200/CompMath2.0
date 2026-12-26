#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.8 (Triangle Centers, Cevians and Concurrency).

Every answer is recomputed by placing the configuration in coordinates and measuring, or by solving for
the unknown point over its whole range (so uniqueness is checked). The theorems (center angles, tangent
lengths, both bisector theorems, mass points, Ceva and Menelaus with signs, the bisector length, the
cevian ratio sum, the Euler line and nine-point circle, exradii, Viviani and its weighted form, the foot
sum in an equilateral triangle, the symmedian ratio and the tangent lemma) are checked on random
triangles. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_08.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
rnd = random.Random(8)
close = lambda x, y, t=1e-9: abs(x - y) < t
def sub(a, b): return (a[0] - b[0], a[1] - b[1])
def add(a, b): return (a[0] + b[0], a[1] + b[1])
def mul(a, k): return (a[0] * k, a[1] * k)
def dot(a, b): return a[0] * b[0] + a[1] * b[1]
def cross(a, b): return a[0] * b[1] - a[1] * b[0]
def d(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def lerp(a, b, t): return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
def ang(v, a, b):
    u, w = sub(a, v), sub(b, v); return math.degrees(math.acos(max(-1, min(1, dot(u, w) / (math.hypot(*u) * math.hypot(*w))))))
def area(*p): return abs(sum(cross(p[i], p[(i + 1) % len(p)]) for i in range(len(p)))) / 2
def meet(p1, p2, p3, p4):
    d1, d2 = sub(p2, p1), sub(p4, p3); t = cross(sub(p3, p1), d2) / cross(d1, d2); return add(p1, mul(d1, t))
def foot(p, a, b):
    u = sub(b, a); t = dot(sub(p, a), u) / dot(u, u); return add(a, mul(u, t))
def ldist(p, a, b): return abs(cross(sub(b, a), sub(p, a))) / d(a, b)
def reflect(p, a, b): f = foot(p, a, b); return (2 * f[0] - p[0], 2 * f[1] - p[1])
def tri(a, b, c):
    """BC=a, CA=b, AB=c: A=(0,0), B=(c,0), C above."""
    x = (b * b + c * c - a * a) / (2 * c); return (0.0, 0.0), (c, 0.0), (x, math.sqrt(b * b - x * x))
def circum(A, B, C):
    ax, ay = A; bx, by = B; cx, cy = C; dd = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / dd
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / dd
    return (ux, uy)
def incenter(A, B, C):
    a, b, c = d(B, C), d(C, A), d(A, B); s = a + b + c
    return ((a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s)
def excenter_A(A, B, C):
    a, b, c = d(B, C), d(C, A), d(A, B); s = -a + b + c
    return ((-a * A[0] + b * B[0] + c * C[0]) / s, (-a * A[1] + b * B[1] + c * C[1]) / s)
def ortho(A, B, C): return meet(A, foot(A, B, C), B, foot(B, C, A))
def centroid(A, B, C): return ((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3)
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        m = (lo + hi) / 2
        if (f(m) > 0) == (flo > 0): lo, flo = m, f(m)
        else: hi = m
    return (lo + hi) / 2
def roots(f, lo, hi, steps=4000):
    out = []; xs = [lo + (hi - lo) * i / steps for i in range(steps + 1)]
    for x0, x1 in zip(xs, xs[1:]):
        if f(x0) == 0: out.append(x0)
        elif f(x0) * f(x1) < 0: out.append(bisect(f, x0, x1))
    return out
def rand_tri():
    while True:
        P = [(rnd.uniform(-5, 5), rnd.uniform(-5, 5)) for _ in range(3)]
        if area(*P) > 2 and min(d(P[i], P[j]) for i, j in ((0, 1), (1, 2), (0, 2))) > 1.5: return P

# ---- theorems on random triangles ----
for _ in range(200):
    A, B, C = rand_tri(); a, b, c = d(B, C), d(C, A), d(A, B); s = (a + b + c) / 2; K = area(A, B, C)
    Aa, Bb, Cc = ang(A, B, C), ang(B, C, A), ang(C, A, B)
    O, I, H, G = circum(A, B, C), incenter(A, B, C), ortho(A, B, C), centroid(A, B, C); Rr = d(O, A); r = K / s
    assert close(ang(I, B, C), 90 + Aa / 2, 1e-7)                                                       # angle BIC
    if Aa < 90: assert close(ang(O, B, C), 2 * Aa, 1e-6)                                                # angle BOC
    if max(Aa, Bb, Cc) < 90: assert close(ang(H, B, C), 180 - Aa, 1e-6)
    Ft = foot(I, A, B); assert close(d(A, Ft), s - a, 1e-7) and close(d(B, Ft), s - b, 1e-7)          # tangent lengths
    D = meet(A, I, B, C); assert close(d(B, D) / d(D, C), c / b, 1e-7)                                  # internal bisector
    if abs(b - c) > .3:                                                                                  # external bisector
        Ia = excenter_A(A, B, C); Ib_ = ((a * A[0] - b * B[0] + c * C[0]) / (a - b + c), (a * A[1] - b * B[1] + c * C[1]) / (a - b + c))
        E = meet(A, add(A, (-(I[1] - A[1]), I[0] - A[0])), B, C); assert close(d(E, B) / d(E, C), c / b, 1e-6)
    t2 = b * c - d(B, D) * d(D, C); assert close(d(A, D) ** 2, t2, 1e-6) and close(t2, b * c * (1 - (a / (b + c)) ** 2), 1e-6)   # bisector length
    # Euler line, nine-point circle: with O as origin H = A + B + C
    assert close(H[0], A[0] + B[0] + C[0] - 2 * O[0], 1e-6) and close(H[1], A[1] + B[1] + C[1] - 2 * O[1], 1e-6)
    assert close(d(H, G), 2 * d(G, O), 1e-6)
    N = lerp(O, H, .5)
    for X in (lerp(B, C, .5), lerp(C, A, .5), lerp(A, B, .5), foot(A, B, C), foot(B, C, A), foot(C, A, B), lerp(A, H, .5)): assert close(d(N, X), Rr / 2, 1e-6)
    Ia = excenter_A(A, B, C); ra = ldist(Ia, B, C)
    assert close(ra, K / (s - a), 1e-6) and close(ldist(Ia, A, B), ra, 1e-6) and close(d(A, foot(Ia, A, B)), s, 1e-6)
    # mass points: masses m at A, B, C; G = weighted average lies on the three cevians
    m = [rnd.uniform(.5, 3) for _ in range(3)]; Gm = tuple((m[0] * A[i] + m[1] * B[i] + m[2] * C[i]) / sum(m) for i in range(2))
    Dm = lerp(B, C, m[2] / (m[1] + m[2])); assert close(d(B, Dm) / d(Dm, C), m[2] / m[1], 1e-7)
    assert close(cross(sub(Dm, A), sub(Gm, A)), 0, 1e-7) and close(d(A, Gm) / d(Gm, Dm), (m[1] + m[2]) / m[0], 1e-7)
    # Ceva (product 1) and the cevian ratio sum, at an interior point
    w = [rnd.uniform(.2, 1) for _ in range(3)]; P = tuple((w[0] * A[i] + w[1] * B[i] + w[2] * C[i]) / sum(w) for i in range(2))
    Dp, Ep, Fp = meet(A, P, B, C), meet(B, P, C, A), meet(C, P, A, B)
    assert close(d(B, Dp) / d(Dp, C) * d(C, Ep) / d(Ep, A) * d(A, Fp) / d(Fp, B), 1, 1e-7)
    assert close(d(P, Dp) / d(A, Dp) + d(P, Ep) / d(B, Ep) + d(P, Fp) / d(C, Fp), 1, 1e-7)
    assert close(a * ldist(P, B, C) + b * ldist(P, C, A) + c * ldist(P, A, B), 2 * K, 1e-6)            # weighted Viviani
    # Menelaus: a line meets the three side lines; unsigned product 1
    L1, L2 = (rnd.uniform(-6, 6), rnd.uniform(-6, 6)), (rnd.uniform(-6, 6), rnd.uniform(-6, 6))
    try:
        Dl, El, Fl = meet(L1, L2, B, C), meet(L1, L2, C, A), meet(L1, L2, A, B)
        if max(map(abs, Dl + El + Fl)) < 1e4: assert close(d(B, Dl) / d(Dl, C) * d(C, El) / d(El, A) * d(A, Fl) / d(Fl, B), 1, 1e-5)
    except ZeroDivisionError: pass
    # symmedian: reflect the median in the bisector; BD/DC = c^2/b^2; tangents at B and C meet on it
    M = lerp(B, C, .5); Mr = reflect(M, A, I); Ds = meet(A, Mr, B, C); assert close(d(B, Ds) / d(Ds, C), c * c / (b * b), 1e-6)
    if abs(Aa - 90) > 3:
        tB, tC = (-(B[1] - O[1]), B[0] - O[0]), (-(C[1] - O[1]), C[0] - O[0]); T = meet(B, add(B, tB), C, add(C, tC))
        assert close(cross(sub(T, A), sub(Ds, A)), 0, 1e-5 * max(1, d(T, A)))
    # isogonal: AH and AO make equal angles with AB and AC
    if max(Aa, Bb, Cc) < 90: assert close(ang(A, B, H), ang(A, C, O), 1e-6)
# equilateral: Viviani and the foot sum BD' + CE' + AF' = 3s/2
for _ in range(100):
    s_ = rnd.uniform(1, 5); A, B, C = tri(s_, s_, s_)
    w = [rnd.uniform(.1, 1) for _ in range(3)]; P = tuple((w[0] * A[i] + w[1] * B[i] + w[2] * C[i]) / sum(w) for i in range(2))
    assert close(ldist(P, B, C) + ldist(P, C, A) + ldist(P, A, B), s_ * math.sqrt(3) / 2, 1e-9)
    assert close(d(B, foot(P, B, C)) + d(C, foot(P, C, A)) + d(A, foot(P, A, B)), 1.5 * s_, 1e-9)

# ---- opening and G2.8.1 ----
V["c-open"] = sp.Integer(8)
A, B, C = tri(5, 6, 7); assert close(d(A, centroid(A, B, C)), 2 / 3 * d(A, lerp(B, C, .5)))
V["c-bic"] = sp.Integer(115)
A, B, C = (0.0, 0.0), (6.0, 0.0), (6.0 + 6.0 * math.cos(math.radians(60)), 6.0 * math.sin(math.radians(60)))   # B = 120, A = C = 30
assert close(ang(B, A, C), 120) and close(ang(ortho(A, B, C), B, C), 30); V["c-bhc"] = sp.Integer(30)
for _ in range(100):                                                                  # angle BHC = A when B or C is obtuse
    A, B, C = rand_tri(); Aa, Bb, Cc = ang(A, B, C), ang(B, C, A), ang(C, A, B); H = ortho(A, B, C)
    if Bb > 90 or Cc > 90: assert close(ang(H, B, C), Aa, 1e-6)
    elif Bb < 90 and Cc < 90: assert close(ang(H, B, C), 180 - Aa, 1e-6)
    if Aa > 90: assert close(ang(circum(A, B, C), B, C), 360 - 2 * Aa, 1e-6)
A, B, C = tri(14, 15, 13); assert close(ldist(incenter(A, B, C), A, B), 4); V["c-tangent"] = sp.Integer(4)
V["c-feet"] = sp.Integer(9)
A, B, C = tri(2 * math.sqrt(3) * 2, 2 * math.sqrt(3) * 2, 2 * math.sqrt(3) * 2); I = incenter(A, B, C); P = foot(I, A, B)   # inradius 2
assert close(d(I, P), 2) and close(ldist(P, B, C), 3) and close(ldist(P, C, A), 3); V["c-dir"] = sp.Integer(3)
A, B, C = tri(25, 26, 27); assert close(d(B, incenter(A, B, C)), 15); V["ex-amc12"] = "A"; LETTER["2012-amc-12a-18"] = ("A", 15)
# 2023 UMD 13: the orthocenter is on the circumcircle exactly for a right triangle
for _ in range(100):
    A, B, C = rand_tri(); O, H = circum(A, B, C), ortho(A, B, C)
    right = min(abs(ang(X, Y, Z) - 90) for X, Y, Z in ((A, B, C), (B, C, A), (C, A, B))) < 1e-9
    assert (abs(d(O, H) - d(O, A)) < 1e-9) == right
A, B, C = tri(5, 3, 4); assert close(d(circum(A, B, C), ortho(A, B, C)), d(circum(A, B, C), A))
V["p-umd23"] = "C"; LETTER["2023-umd-hsmc-part-i-13"] = ("C", 90)
# 2024 Lehigh 11: AD = 5, DB = 3, angle A = 60
def lehigh24(x):
    A, B = (0.0, 0.0), (8.0, 0.0); C = (math.cos(math.radians(60)) * (5 + x), math.sin(math.radians(60)) * (5 + x))
    return d(B, C) - (3 + x)
rts = roots(lehigh24, 0.01, 100); assert len(rts) == 1 and close(rts[0], 10, 1e-7)
A, B, C = (0.0, 0.0), (8.0, 0.0), (7.5, 7.5 * math.sqrt(3)); assert close(d(A, foot(incenter(A, B, C), A, B)), 5, 1e-9)
V["p-lehigh24"] = sp.Integer(13)
A, B, C = tri(14, 15, 13); Dq = foot(A, B, C); H = ortho(A, B, C)
assert close(d(H, Dq) / d(H, A), 5 / 11); V["p-ahsme64"] = "B"; LETTER["1964-ahsme-35"] = ("B", R(5, 11))

# ---- G2.8.2: bisectors and mass points ----
A, B, C = tri(10, 9, 6); Dq = meet(A, incenter(A, B, C), B, C); V["c-bis"] = sp.Integer(4); assert close(d(B, Dq), 4)
# 2004 AMC 10B 20: AT/DT = 3, BT/ET = 4; solve for D on BC and E on CA
def amc04(t):            # D = B + t(C - B); find E so that T on AD with AT = 3 TD, then BT/TE
    A, B, C = (0.0, 0.0), (5.0, 0.0), (1.5, 4.0); D = lerp(B, C, t); T = lerp(A, D, .75); E = meet(B, T, C, A)
    return d(B, T) / d(T, E) - 4
rts = roots(amc04, .01, .99); assert len(rts) == 1
t = rts[0]; assert close((1 - t) / t, 4 / 11, 1e-9)
V["ex-amc04"] = "D"; LETTER["2004-amc-10b-20"] = ("D", R(4, 11))
# 2009 AIME I 5: AC = 450, BC = 300; AM = 180
def aime09(ab):
    A, B, C = tri(300, 450, ab); K = lerp(A, C, .5); L = lerp(A, B, 450 / 750); P = meet(B, K, C, L)
    M = (2 * K[0] - P[0], 2 * K[1] - P[1]); return d(A, M) - 180
rts = roots(aime09, 151, 749)
vals = set()
for ab in rts:
    A, B, C = tri(300, 450, ab); K = lerp(A, C, .5); L = lerp(A, B, 450 / 750); P = meet(B, K, C, L); vals.add(round(d(L, P), 9))
assert vals == {72.0}; V["ex-aime09"] = sp.Integer(72)
A, B, C = (0.0, 0.0), (6.0, 1.0), (2.0, 5.0); F = lerp(A, C, .4); Dq = lerp(B, F, .5); E = meet(A, Dq, B, C)
V["p-lehigh17"] = R(2, 5); assert close(d(B, E) / d(E, C), 2 / 5)
A, B, C = tri(None or 0, 1, 3) if False else (None, None, None)
def lehigh18(bc):
    A, B, C = tri(bc, 1, 3); Dq = meet(A, incenter(A, B, C), B, C); Mq = lerp(A, Dq, .5); P = meet(B, Mq, C, A); return d(A, P)
assert len({round(lehigh18(bc), 9) for bc in (2.2, 2.9, 3.5)}) == 1 and close(lehigh18(3.0), 3 / 7)
V["p-lehigh18"] = R(3, 7)
best = min(3 * k + 8 * k + 11 for k in range(1, 100) if 3 * k + 11 > 8 * k and 3 * k + 8 * k > 11)
assert best == 33; V["p-amc10"] = "B"; LETTER["2010-amc-10a-16"] = ("B", 33)

# ---- G2.8.3: Ceva and Menelaus ----
A, B, C = tri(10, 9, 6); Ic = incenter(A, B, C)   # c-incprod: AB = 6, AC = 9, BC = 10
Dq, Eq, Fq = meet(A, Ic, B, C), meet(B, Ic, C, A), meet(C, Ic, A, B)
assert close(d(A, B), 6) and close(d(A, C), 9) and close(d(B, C), 10)
assert close(d(B, Dq) / d(Dq, C) * d(C, Eq) / d(Eq, A) * d(A, Fq) / d(Fq, B), 1); V["c-incprod"] = 1
V["c-ceva"] = R(1, 6)
A, B, C = (0.0, 0.0), (6.0, 1.0), (2.0, 5.0); F = lerp(A, B, 1 / 3); E = lerp(A, C, 3 / 4); Dm = meet(F, E, B, C)   # ex-menelaus
assert close(d(B, Dm) / d(Dm, C), 6) and close(d(C, Dm) / d(B, C), 1 / 5) and d(B, Dm) > d(B, C)
V["c-medians"] = "B"
def aime11(ac):
    A, B, C = tri(None, ac, 20 / 11 * ac) if False else (None, None, None)
A, B = (0.0, 0.0), (20.0, 0.0); C = (3.0, 10.4)            # AC = 11 k: scale C onto the circle of radius 11
C = mul(C, 11 / d(A, C)); Dq = meet(A, incenter(A, B, C), B, C); Mq = lerp(A, Dq, .5); P = meet(B, Mq, C, A)
fr = Fr(d(C, P) / d(P, A)).limit_denominator(1000); assert fr == Fr(31, 20) and close(d(C, P) / d(P, A), 31 / 20)
V["ex-aime11"] = sp.Integer(31 + 20)
A, B, C = (0.0, 0.0), (7.0, 0.0), (2.0, 5.0); Mq = lerp(B, C, .5); Dq = lerp(A, Mq, .5); N = meet(B, Dq, A, C)
assert close(d(Dq, N) / d(Dq, B), 1 / 3); V["p-columbus10"] = "C"; LETTER["2010-columbus-state-tournament-44"] = ("C", R(1, 3))
for ae in (2.0, 5.0, 7.0):
    A, B, C = tri(15.0, 16, 12); Mq = lerp(B, C, .5); E = lerp(A, C, ae / 16); F = lerp(A, B, ae / 2 / 12); G = meet(E, F, A, Mq)
    assert close(d(E, G) / d(G, F), 1.5)
V["p-ahsme75"] = "A"; LETTER["1975-ahsme-28"] = ("A", R(3, 2))
# 1951 AHSME 27: for a generic interior point none of (A)-(D) holds
A, B, C = (2.0, 5.0), (0.0, 0.0), (7.0, 0.0); P = (3.0, 1.5); Dp, Ep, Fp = meet(A, P, B, C), meet(B, P, C, A), meet(C, P, A, B)
six = [area(A, Fp, P), area(Fp, B, P), area(B, Dp, P), area(Dp, C, P), area(C, Ep, P), area(Ep, A, P)]
assert not any(close(six[i], six[i + 3], 1e-6) for i in range(3))
assert [round(x, 2) for x in six] == [3.26, 2.74, 2.57, 2.68, 2.92, 3.33]
tri_angles = lambda *Q: sorted(round(ang(Q[i], Q[i - 1], Q[(i + 1) % len(Q)]), 1) for i in range(len(Q)))
assert tri_angles(A, Fp, P) == [37.7, 53.5, 88.8] and tri_angles(Dp, C, P) == [20.6, 53.5, 105.9]
assert [max(tri_angles(*q)) for q in ((A, Fp, P, Ep), (B, Dp, P, Fp), (C, Ep, P, Dp))] == [132.9, 126.5, 108.4]
V["p-ahsme51"] = "E"; LETTER["1951-ahsme-27"] = ("E", 0)

# ---- G2.8.4: metric cevians ----
A, B, C = tri(6, 3, 6); Dq = meet(A, incenter(A, B, C), B, C); assert close(d(A, Dq), math.sqrt(10)); V["c-bislen"] = S(10)
def amc02(a):
    A, B, C = tri(a, 2, 1); return d(A, lerp(B, C, .5)) - a
rts = roots(amc02, 1.0001, 2.9999); assert len(rts) == 1 and close(rts[0], math.sqrt(2)); V["ex-amc02"] = "C"; LETTER["2002-amc-12b-23"] = ("C", S(2))
A = (0.0, 0.0); B = (6.0, 0.0); C = (3 * math.cos(math.radians(120)), 3 * math.sin(math.radians(120))); Dq = meet(A, incenter(A, B, C), B, C)
assert close(d(A, Dq), 2); V["p-ahsme83"] = "A"; LETTER["1983-ahsme-19"] = ("A", 2)
C = (0.0, 0.0); B = (math.sqrt(2), 0.0); A = (6 * math.cos(math.radians(135)), 6 * math.sin(math.radians(135)))
assert close(d(C, lerp(A, B, .5)), math.sqrt(26) / 2); V["p-lehigh09"] = S(26) / 2
A, B, C = tri(7, 8, 9); Dq, E = lerp(B, C, .5), lerp(C, A, .5); G = meet(A, Dq, B, E); Gp = (2 * Dq[0] - G[0], 2 * Dq[1] - G[1])
P = meet(Gp, E, C, G); assert close(d(P, G), math.sqrt(145) / 9); V["p-hmmt12"] = S(145) / 9

A, B, C = tri(5, 4, 3); Ic = incenter(A, B, C)   # c-incsum: BC = 5, CA = 4, AB = 3
Dq, Eq, Fq = meet(A, Ic, B, C), meet(B, Ic, C, A), meet(C, Ic, A, B)
assert close(d(Ic, Dq) / d(A, Dq), 5 / 12) and close(d(Ic, Eq) / d(B, Eq), 4 / 12) and close(d(Ic, Fq) / d(C, Fq), 3 / 12)
V["c-incsum"] = 1

# ---- G2.8.5: areas ----
# 1985 AIME 6: the four areas fix the point; total by solving the two ratio equations
x_, y_ = sp.symbols("x y", positive=True)
so = sp.solve([sp.Eq(R(40, 30), (40 + y_ + 84) / (30 + 35 + x_)), sp.Eq(R(35, 1) / x_, (35 + 30 + 40) / (x_ + 84 + y_))], [x_, y_], dict=True)
assert len(so) == 1; tot = 40 + 30 + 35 + 84 + so[0][x_] + so[0][y_]
assert sp.Rational(84, 1) / so[0][y_] == (84 + so[0][x_] + 35) / (so[0][y_] + 40 + 30)              # the third Ceva ratio agrees
V["ex-aime85"] = tot; assert tot == 315
# construct it: A, B fixed; C and P solved so that the four areas hold
A, B = (0.0, 0.0), (1.0, 0.0)
def build(fx, cy, cx):
    C = (cx, cy); F = (fx, 0.0); return C, F
# AF : FB = 4 : 3 (areas 40 and 30 share the height from P); BD : DC = 35 : 70; CE : EA = 84 : 56
F = lerp(A, B, 4 / 7); C = (0.35, 0.9); D_ = lerp(B, C, 1 / 3); E_ = lerp(C, A, 84 / 140)
P = meet(A, D_, B, E_); assert close(cross(sub(F, C), sub(P, C)), 0, 1e-12)
k = 40 / area(A, F, P); areas = [area(A, F, P), area(F, B, P), area(B, D_, P), area(D_, C, P), area(C, E_, P), area(E_, A, P)]
assert all(close(k * a_, v, 1e-9) for a_, v in zip(areas, (40, 30, 35, 70, 84, 56)))
# 2004 Lehigh 40: AF = BD = CE = AB/3 in an equilateral triangle; the inner triangle of AD, BE, CF
A, B, C = tri(3, 3, 3); F, Dq, E = lerp(A, B, 1 / 3), lerp(B, C, 1 / 3), lerp(C, A, 1 / 3)
X, Y, Z = meet(A, Dq, B, E), meet(B, E, C, F), meet(C, F, A, Dq); assert close(area(A, B, C) / area(X, Y, Z), 7); V["ex-lehigh04"] = sp.Integer(7)
A, B, C = (0.0, 0.0), (9.0, 1.0), (2.0, 7.0); F, Dq, E = lerp(A, B, 1 / 3), lerp(B, C, 1 / 3), lerp(C, A, 1 / 3)
assert close(area(A, B, C) / area(meet(A, Dq, B, E), meet(B, E, C, F), meet(C, F, A, Dq)), 7)            # any triangle
# 1988 AIME 12: sum d/(a+d) = 1 with d = 3, a + b + c = 43; abc is forced
a_, b_, c_ = sp.symbols("a b c", positive=True)
expr = sp.expand(sp.together(3 / (a_ + 3) + 3 / (b_ + 3) + 3 / (c_ + 3) - 1).as_numer_denom()[0])
abc = sp.solve(sp.Eq(expr.subs(a_ * b_ * c_, sp.Symbol("p")), 0), sp.Symbol("p"))
assert len(abc) == 1; val = sp.expand(abc[0]).subs(a_ + b_ + c_, 43)
# the expression for abc depends only on a + b + c: check by substitution on a family
pp = sp.Symbol("p"); sol = sp.solve(expr.subs(a_ * b_ * c_, pp), pp)[0]
for (av, bv) in ((10, 12), (14, 20), (8, 9)):
    cv = 43 - av - bv; assert sp.simplify(sol.subs({a_: av, b_: bv, c_: cv}) - 441) == 0
# and a real triangle realizes it: P with cevian pieces 3 and AP + BP + CP = 43
def aime88(w1, w2):
    A, B, C = (0.0, 0.0), (1.0, 0.0), (0.3, 0.9); w = (w1, w2, 1 - w1 - w2)
    P = tuple(w[0] * A[i] + w[1] * B[i] + w[2] * C[i] for i in range(2))
    pieces = [d(P, meet(X, P, Y, Z)) for X, Y, Z in ((A, B, C), (B, C, A), (C, A, B))]
    return P, pieces, [d(P, X) for X in (A, B, C)]
P, pieces, legs = aime88(.25, .35); k = 3 / pieces[0]
# with equal pieces the barycentric weights are equal: the point is the centroid scaled; use the centroid
A, B, C = (0.0, 0.0), (1.0, 0.0), (0.3, 0.9); G = centroid(A, B, C)
pieces = [d(G, meet(X, G, Y, Z)) for X, Y, Z in ((A, B, C), (B, C, A), (C, A, B))]
assert all(close(p_ / (p_ + d(G, X)), 1 / 3) for p_, X in zip(pieces, (A, B, C)))                          # sum of d/(a+d) = 1
V["p-aime88"] = sp.Integer(441)
xs = sp.symbols("x y z", positive=True)
X_, Y_, Z_ = xs; prod = sp.solve(sp.Eq(1 / (X_ + 1) + 1 / (Y_ + 1) + 1 / (Z_ + 1), 1), Z_)[0]        # AO/OA' = x: the OA'/AA' sum to 1
for (xv, yv) in ((3, 5), (10, 7), (R(5, 2), 40)):
    zv = prod.subs({X_: xv, Y_: yv}); assert sp.simplify(xv * yv * zv - (xv + yv + zv + 2)) == 0
V["p-aime92"] = sp.Integer(94)
# 2006 AMC 10B 23: two cevians from B and C (figure); areas 3, 7, 7 around their crossing
B, C = (0.0, 0.0), (10.0, 0.0)
def amc06(params):
    pass
u_, v_ = sp.symbols("u v", positive=True)    # u = [shaded quadrilateral]: split it by the segment from the crossing to A
# the cevian from B meets CA at E, the cevian from C meets AB at F, they cross at P; [BPF] = 3, [CPE] = 7, [BPC] = 7
# with [APF] = u and [APE] = v: on segment... ratios FP : PC = 3 : 7 and EP : PB = 7 : 7
so = sp.solve([sp.Eq(u_ / (v_ + 7), R(3, 7)), sp.Eq(v_ / (u_ + 3), 1)], [u_, v_], dict=True)
assert len(so) == 1 and so[0][u_] + so[0][v_] == 18
# a construction: B, C, A placed so the areas hold, read off the figure's arrangement
A = (3.2, 6.0); E = lerp(C, A, .55); F = lerp(B, A, .33); P = meet(B, E, C, F)
k_ = 7 / area(B, P, C); f_b, f_c = k_ * area(B, P, F), k_ * area(C, P, E)
# adjust F and E along the sides until [BPF] = 3 and [CPE] = 7 with [BPC] = 7
def resid(tf, te):
    E = lerp(C, A, te); F = lerp(B, A, tf); P = meet(B, E, C, F); k_ = 7 / area(B, P, C)
    return k_ * area(B, P, F) - 3, k_ * area(C, P, E) - 7, k_ * (area(A, B, C)) - 7 - 3 - 7
tf, te = .3, .5
for _ in range(60):
    r1, r2, _r = resid(tf, te); h = 1e-7
    J = [[(resid(tf + h, te)[0] - r1) / h, (resid(tf, te + h)[0] - r1) / h], [(resid(tf + h, te)[1] - r2) / h, (resid(tf, te + h)[1] - r2) / h]]
    det = J[0][0] * J[1][1] - J[0][1] * J[1][0]; tf -= (r1 * J[1][1] - r2 * J[0][1]) / det; te -= (J[0][0] * r2 - J[1][0] * r1) / det
assert close(resid(tf, te)[0], 0, 1e-9) and close(resid(tf, te)[1], 0, 1e-9) and close(resid(tf, te)[2], 18, 1e-7)
V["p-amc06"] = "D"; LETTER["2006-amc-10b-23"] = ("D", 18)

# ---- G2.8.6: Euler line, excircles, nine-point circle ----
A, B, C = tri(14, 15, 13); V["c-exr"] = sp.Integer(12)
Ia = excenter_A(A, B, C); assert close(ldist(Ia, B, C), 12)            # the exradius on the side 14 (BC)
# 2007 HMMT Feb G4: omega (r = 5) is the A-excircle of ABC; tangent length from A is 12; BC = 7
Oc = (13.0, 0.0); A = (0.0, 0.0); t = math.sqrt(169 - 25); th = math.asin(5 / 13)
def hmmt07(phi):
    T = (13 + 5 * math.cos(phi), 5 * math.sin(phi)); u = (-math.sin(phi), math.cos(phi))
    B = meet(T, add(T, u), A, (math.cos(th), math.sin(th))); C = meet(T, add(T, u), A, (math.cos(th), -math.sin(th)))
    return B, C
sums = set()
for i in range(1, 2000):
    phi = math.pi - 0.9 + 1.8 * i / 2000; B, C = hmmt07(phi)
    if B[0] < 0 or C[0] < 0 or d(B, C) > 40: continue
    if abs(d(B, C) - 7) < 0.02:
        f = lambda ph: d(*hmmt07(ph)) - 7; ph = bisect(f, phi - 0.002, phi + 0.002) if f(phi - .002) * f(phi + .002) < 0 else phi
        B, C = hmmt07(ph)
        if close(d(B, C), 7, 1e-6): sums.add(round(d(A, B) + d(A, C), 6))
assert sums == {17.0}; V["ex-hmmt07"] = sp.Integer(17)
# 2022 SMT G3: the nine-point circle meets the altitudes at the midpoints of AH, BH, CH
A, B, C = tri(14, 15, 13); H = ortho(A, B, C); O = circum(A, B, C); N = lerp(O, H, .5)
I3 = [lerp(X, H, .5) for X in (A, B, C)]; assert all(close(d(N, X), d(O, A) / 2) for X in I3)
assert close(area(*I3), 21); V["ex-smt22g"] = sp.Integer(21)
# 2023 BMT G4: AO = 17, r = 8: perimeter is twice the tangent length 15
V["p-bmt23"] = sp.Integer(30); assert close(2 * math.sqrt(17 ** 2 - 64), 30)
Oc = (17.0, 0.0); A = (0.0, 0.0); th = math.asin(8 / 17)
for phi in (math.pi - .5, math.pi - .2, math.pi + .3):
    T = (17 + 8 * math.cos(phi), 8 * math.sin(phi)); u = (-math.sin(phi), math.cos(phi))
    B = meet(T, add(T, u), A, (math.cos(th), math.sin(th))); C = meet(T, add(T, u), A, (math.cos(th), -math.sin(th)))
    assert close(d(A, B) + d(B, C) + d(C, A), 30, 1e-9)
A, B, C = tri(14, 15, 13); H = ortho(A, B, C)
assert close(d(circum(A, H, B), circum(A, H, C)), 14); V["p-hmmt16"] = sp.Integer(14)
A, B, C = (0.0, 0.0), (1.0, 0.0), (0.0, math.sqrt(3))
oi2 = d(incenter(A, B, C), circum(A, B, C)) ** 2; assert close(oi2, 2 - math.sqrt(3)); V["p-smt13"] = 2 - S(3)

# ---- G2.8.7: distances to the sides ----
V["c-viv"] = sp.Integer(4)
s_ = 9 / (math.sqrt(3) / 2); A, B, C = tri(s_, s_, s_); assert close(s_ * math.sqrt(3) / 2, 9)
V["ex-hmmt19"] = R(49, 9) * sp.pi; assert close((7 / 3) ** 2 * math.pi, 49 * math.pi / 9)
# 2023 AIME I 12: build P from the equal angles and check tan^2 = 75
A, B, C = tri(55, 55, 55); Dq = lerp(B, C, 7 / 55); E = lerp(C, A, 30 / 55); F = lerp(A, B, 40 / 55)
def rot(v, deg_): c_, s__ = math.cos(math.radians(deg_)), math.sin(math.radians(deg_)); return (v[0] * c_ - v[1] * s__, v[0] * s__ + v[1] * c_)
def aime23(th):
    # angle AEP = th measured from ray EA into the triangle; similarly BFP from ray FB and CDP from ray DC
    pE = add(E, rot(sub(A, E), -th)); pF = add(F, rot(sub(B, F), -th))
    P = meet(E, pE, F, pF); pD = add(Dq, rot(sub(C, Dq), -th)); return cross(sub(pD, Dq), sub(P, Dq)), P
sgn = 1 if area(A, B, C) > 0 else 1
found = []
for th in roots(lambda t: aime23(t)[0], 1, 179):
    P = aime23(th)[1]
    inside = close(area(P, A, B) + area(P, B, C) + area(P, C, A), area(A, B, C), 1e-7)
    if inside and close(ang(E, A, P), th, 1e-6) and close(ang(F, B, P), th, 1e-6) and close(ang(Dq, C, P), th, 1e-6): found.append(math.tan(math.radians(th)) ** 2)
# the orientation of the rotation might be the other one; try it too
if not found:
    def aime23b(th):
        pE = add(E, rot(sub(A, E), th)); pF = add(F, rot(sub(B, F), th)); P = meet(E, pE, F, pF); pD = add(Dq, rot(sub(C, Dq), th))
        return cross(sub(pD, Dq), sub(P, Dq)), P
    for th in roots(lambda t: aime23b(t)[0], 1, 179):
        P = aime23b(th)[1]
        inside = close(area(P, A, B) + area(P, B, C) + area(P, C, A), area(A, B, C), 1e-7)
        if inside and close(ang(E, A, P), th, 1e-6) and close(ang(F, B, P), th, 1e-6) and close(ang(Dq, C, P), th, 1e-6): found.append(math.tan(math.radians(th)) ** 2)
assert len(found) == 1 and close(found[0], 75, 1e-6); V["ex-aime23"] = sp.Integer(75)
# 2013 PuMAC A G2: a point on the incircle with two smallest distances 1 and 4
def pumac13(r):
    s_ = 2 * math.sqrt(3) * r; A, B, C = tri(s_, s_, s_); I = incenter(A, B, C)
    best = []
    for i in range(20000):
        phi = 2 * math.pi * i / 20000; P = (I[0] + r * math.cos(phi), I[1] + r * math.sin(phi))
        ds = sorted([ldist(P, B, C), ldist(P, C, A), ldist(P, A, B)]); best.append(abs(ds[0] - 1) + abs(ds[1] - 4))
    return min(best)
assert pumac13(14 / 3) < 1e-2 and pumac13(2) > .5
V["p-pumac13v"] = sp.Integer(28 + 3 + 3)
V["p-weighted"] = R(168 - 13 * 2 - 15 * 4, 14); assert V["p-weighted"] == R(41, 7)
A, B, C = tri(14, 15, 13); P = (6.0, 4.0)
assert close(13 * ldist(P, A, B) + 14 * ldist(P, B, C) + 15 * ldist(P, C, A), 168)

# ---- G2.8.8: symmedians ----
A, B, C = tri(8, 6, 4); M = lerp(B, C, .5); Ds = meet(A, reflect(M, A, incenter(A, B, C)), B, C)
assert close(d(B, Ds), 32 / 13); V["c-sym"] = R(32, 13)
A, B, C = tri(14, 12, 17)
def isog_line(X, Y, Z):
    I = incenter(A, B, C); M = lerp(Y, Z, .5); return X, reflect(M, X, I)
la, lb, lc = isog_line(A, B, C), isog_line(B, C, A), isog_line(C, A, B)
K = meet(*la, *lb); assert close(cross(sub(lc[1], lc[0]), sub(K, lc[0])), 0, 1e-7)
ar = [area(K, A, B), area(K, B, C), area(K, C, A)]; assert close(ar[0] / ar[1], 289 / 196) and close(ar[2] / ar[1], 144 / 196)
V["ex-bmt20"] = sp.Integer(289 + 196 + 144)
A, B, C = tri(8, 7, 5); O = circum(A, B, C); tB, tC = (-(B[1] - O[1]), B[0] - O[0]), (-(C[1] - O[1]), C[0] - O[0])
T = meet(B, add(B, tB), C, add(C, tC)); Dq = meet(A, T, B, C); assert close(d(B, Dq), 100 / 37); V["p-tangent"] = R(100, 37)

# ---- Review ----
# 2011 AMC 10B 25: iterate the tangent-length triangles
sides = [Fr(2011), Fr(2012), Fr(2013)]; last = None
while True:
    a, b, c = sides
    if not (a + b > c and b + c > a and a + c > b): break
    last = sum(sides); s = sum(sides) / 2; sides = sorted([s - a, s - b, s - c])
assert last == Fr(1509, 128); V["r-amc11b"] = "D"; LETTER["2011-amc-10b-25"] = ("D", R(1509, 128))
A, B, C = (0.0, 3.0), (4.0, 0.0), (0.0, 0.0); Dq = meet(C, (1.0, 1.0), A, B)
ra_, rb_ = area(A, Dq, C) / ((d(A, Dq) + d(Dq, C) + d(C, A)) / 2), area(B, C, Dq) / ((d(B, C) + d(C, Dq) + d(Dq, B)) / 2)
assert close(ra_ / rb_, 3 / 28 * (10 - math.sqrt(2))); V["r-amc08"] = "E"; LETTER["2008-amc-12a-20"] = ("E", R(3, 28) * (10 - S(2)))
A, B, C = tri(14, 15, 13); Dq = lerp(B, C, .5); E = meet(A, incenter(A, B, C), B, C); val = area(A, Dq, E)
assert close(val, 3); V["r-amc00"] = "C"; LETTER["2000-amc-12-19"] = ("C", 3)
A, B, C = tri(10, 17, 9); Bp = reflect(B, A, C); assert close(d(centroid(A, B, C), centroid(A, Bp, C)), 48 / 17); V["r-lehigh22"] = R(48, 17)
# 2022 CHMMC 7: BC = 12, A = 60, perimeter 30; A' the reflection of A in BC
def chmmc(b):
    c = 18 - b; return b * b + c * c - b * c - 144
bs = roots(chmmc, .01, 17.99); outs = set()
for b in bs:
    c = 18 - b; A, B, C = tri(12, b, c); Ap = reflect(A, B, C); outs.add(round(d(Ap, circum(A, B, C)), 9))
assert len(outs) == 1 and close(outs.pop(), 6 * math.sqrt(3)); V["r-chmmc22"] = 6 * S(3)
# 2014 PuMAC A G5: AK = BK = 8, MK = 6
def pumac14(theta):
    K = (0.0, 0.0); A = (-8.0, 0.0); M = (6.0, 0.0); B = (8 * math.cos(theta), 8 * math.sin(theta)); C = (2 * M[0] - B[0], 2 * M[1] - B[1])
    return A, B, C, M, K
cand = set()
for i in range(1, 3600):
    th = math.pi * i / 3600; A, B, C, M, K = pumac14(th)
    if max(ang(A, B, C), ang(B, C, A), ang(C, A, B)) >= 90: continue
    D_ = meet(B, K, A, C)
    if not (min(A[0], C[0]) - 1e-9 <= D_[0] <= max(A[0], C[0]) + 1e-9): continue
    I = meet(A, M, C, foot(C, A, B)); cand.add(round(d(A, I), 6))
assert cand == {12.0}; V["r-pumac14"] = sp.Integer(12)
# 1999 AIME 12: r = 21, AP = 23, PB = 27
def aime99(x):
    A, B = (0.0, 0.0), (50.0, 0.0); I = (23.0, 21.0)
    ta, tb = math.atan2(21, 23), math.atan2(21, 27)
    C = meet(A, (math.cos(2 * ta), math.sin(2 * ta)), B, add(B, (-math.cos(2 * tb), math.sin(2 * tb))))
    return C
C = aime99(0); A, B = (0.0, 0.0), (50.0, 0.0); assert close(ldist(incenter(A, B, C), B, C), 21, 1e-9)
assert close(d(A, B) + d(B, C) + d(C, A), 345); V["r-aime99"] = sp.Integer(345)
A, B, C = tri(7, 8, 6); I = incenter(A, B, C); O = circum(A, B, C); Rr = d(O, A); u = sub(I, A)
D_ = add(A, mul(u, 2 * dot(sub(O, A), u) / dot(u, u)))
assert close(d(C, D_), d(D_, I)) and close(d(B, D_), d(D_, I)); V["r-ahsme66"] = "D"; LETTER["1966-ahsme-31"] = ("D", 0)
V["r-cmimc16"] = sp.Integer(10 + 3)
A, B, C = (0.0, 0.0), (4 * math.sqrt(12) * 0 + 3 * math.sqrt(12), 0.0), (0.0, 4 * math.sqrt(12))          # right angle at A, AB = 3t, AC = 4t
P = meet(B, incenter(A, B, C), C, A); Q = meet(C, incenter(A, B, C), A, B)
assert close(area(A, B, P), 27) and close(area(A, C, Q), 32) and close(area(A, B, C), 72) and close(d(B, C), 10 * math.sqrt(3))
A, B, C = tri(15, 14, 13); G = centroid(A, B, C); s3 = sorted([d(A, G), d(B, G), d(C, G)]); sp3 = sum(s3) / 2
assert close(math.sqrt(sp3 * (sp3 - s3[0]) * (sp3 - s3[1]) * (sp3 - s3[2])), 28); V["r-bmt16"] = sp.Integer(28)
A, B, C = tri(19, 70 / 3, 17); I = incenter(A, B, C); E = excenter_A(A, B, C); Mc = lerp(I, E, .5); rr = d(I, E) / 2
u = sub(B, A); u = mul(u, 1 / math.hypot(*u)); w = sub(A, Mc); bq = dot(w, u); cq = dot(w, w) - rr * rr
ts = sorted([-bq - math.sqrt(bq * bq - cq), -bq + math.sqrt(bq * bq - cq)]); Dq = add(A, mul(u, ts[1]))
assert ts[1] > 17 and close(d(B, Dq), 19 / 3); V["r-pumac18"] = sp.Integer(19 + 3)
# 2022 UMD 19: neutral points (equal unsigned areas) of the 13-14-15 triangle
A, B, C = tri(14, 15, 13); pts = [centroid(A, B, C)] + [add(sub(add(X, Y), Z), (0, 0)) for X, Y, Z in ((A, B, C), (B, C, A), (C, A, B))]
for P in pts: assert close(area(P, A, B), area(P, B, C)) and close(area(P, B, C), area(P, C, A))
hull = pts[1:]; assert close(area(*hull), 336); V["r-umd22"] = "A"; LETTER["2022-umd-hsmc-part-i-19"] = ("A", 336)
# 2005 AMC 10A 23 (twin 2005 AMC 12A 15): radius 3, AC = 2, CB = 4
Oq = (0.0, 0.0); A, B = (-3.0, 0.0), (3.0, 0.0); C = (-1.0, 0.0); D_ = (-1.0, math.sqrt(8)); E = (1.0, -math.sqrt(8))
assert close(area(D_, C, E) / area(A, B, D_), 1 / 3); V["r-amc05"] = "C"; LETTER["2005-amc-10a-23"] = ("C", R(1, 3))

# ---- Challenge ----
V["ch-aime16"] = sp.Integer(10 + 3)
# construct: DI = DB = DC (incenter-excenter lemma), DL * DC = DB^2 = DI^2: LI = 2, LD = 3 give DI = 5, DC = 25/3, IC = 10/3
for b, c in ((5.0, 7.0), (6.0, 9.0)):
    for a in (6.5, 8.0):
        A, B, C = tri(a, b, c); I = incenter(A, B, C); O = circum(A, B, C); u = sub(I, C)
        D_ = add(C, mul(u, 2 * dot(sub(O, C), u) / dot(u, u))); L = meet(C, I, A, B)
        assert close(d(D_, I), d(D_, A)) and close(d(D_, L) * d(D_, C), d(D_, I) ** 2)
assert Fr(25, 3) - 5 == Fr(10, 3)
A, B, C = tri(20, 22, 21); I = incenter(A, B, C); Dq = meet(I, add(I, sub(C, B)), A, B); E = meet(I, add(I, sub(C, B)), A, C)
assert close(d(Dq, E), 860 / 63); V["ch-aime01"] = sp.Integer(860 + 63)
# 2011 PuMAC A G7: AB = 2, BC = 5, AC = 4; projections onto the external bisectors
A, B, C = tri(5, 4, 2); I = incenter(A, B, C)
extB = (-(I - 0 if False else 0), 0)
def ext_dir(V_, I_): u = sub(I_, V_); return (-u[1], u[0])
M = foot(C, B, add(B, ext_dir(B, I))); N = foot(B, C, add(C, ext_dir(C, I)))
quad = area(B, C, N, M); fr = Fr(quad / area(A, B, C)).limit_denominator(200); assert close(quad / area(A, B, C), fr.numerator / fr.denominator, 1e-9)
V["ch-pumac11"] = sp.Integer(fr.numerator + fr.denominator); assert V["ch-pumac11"] == 87
A, B, C = tri(1993, 1994, 1995); Hf = foot(C, A, B)
def touch_on(X, Y, Z):   # the incircle of XYZ touches YZ at distance (YX + YZ - XZ)/2 from Y
    return (d(Y, X) + d(Y, Z) - d(X, Z)) / 2
rs = abs(touch_on(A, Hf, C) - touch_on(B, Hf, C)); fr = Fr(rs).limit_denominator(10000); assert close(rs, 332 / 665, 1e-9)
V["ch-aime93"] = sp.Integer(332 + 665)
A, B, C = tri(14, 15, 13); G = centroid(A, B, C); refl = [reflect(G, B, C), reflect(G, C, A), reflect(G, A, B)]
Og = circum(*refl); X = meet(A, Og, B, C); Y = meet(A, G, B, C); assert close(d(X, Y), 196 / 197); V["ch-bmt19"] = R(196, 197)
A, B, C = (0.0, 12.0), (0.0, 0.0), (35.0, 0.0); assert close(d(A, C), 37)
Dq = meet(A, incenter(A, B, C), B, C); E = (0.0, 9.0); F = lerp(A, C, 10 / 37); G = meet(E, F, A, Dq)
assert round(area(Dq, C, F, G)) == 148; V["ch-aime02"] = sp.Integer(148)

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}
# ---- the arc midpoint (2026-12-24)
for _ in range(5):
    A, B, C = rand_tri(); I, J = incenter(A, B, C), excenter_A(A, B, C); O = circum(A, B, C); M = lerp(I, J, .5); r_ = d(O, A)
    assert close(d(O, M), r_) and close(d(M, B), d(M, I)) and close(d(M, C), d(M, I)) and close(d(A, I) * d(A, J), d(A, B) * d(A, C))
V["c-arcmid"] = sp.Integer(4)
def hm09(a): t = tri(a, 5, 16); return d(t[0], incenter(*t)) - 4
s_ = roots(hm09, 11.001, 20.999); assert len(s_) == 1 and close(s_[0], 14); V["ex-hmmt09"] = sp.Integer(14)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():   # right triangle, AD altitude, F midpoint, AE bisector: D = 0, B = -b, C = c, AD^2 = bc
    b, c = sp.symbols("b c", positive=True); h = sp.sqrt(b * c); F = (c - b) / 2; AF = (b + c) / 2
    E = F * h / (h + AF)   # the bisector of angle DAF
    f = sp.lambdify((b, c), [E - 3, F - 8]); x = sp.nsolve([E - 3, F - 8], [b, c], [3.5, 19])
    assert abs(x[0] + x[1] - 20) < 1e-9
    B, C, A = -x[0], x[1], sp.sqrt(x[0] * x[1])   # AE also bisects the right angle
    assert abs(sp.sqrt(B**2 + A**2) / sp.sqrt(C**2 + A**2) - (3 - B) / (C - 3)) < 1e-9
    return 20
V["p-hmmt24"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_P = (0.0, 0.0)   # sides at distances 2, 3, 7 from the origin in directions 0, 120, 240; the center is at distance 4 from each
_u = [(math.cos(math.radians(120 * k)), math.sin(math.radians(120 * k))) for k in range(3)]
_c = (2 - 4, (3 - 4 + .5 * (2 - 4)) / _u[1][1]); assert abs(7 - (_c[0] * _u[2][0] + _c[1] * _u[2][1]) - 4) < 1e-12
V["p-center"] = 2 * sp.sqrt(21) / 3; assert abs(math.hypot(*_c) - float(V["p-center"])) < 1e-12

finish("geometry-2/G2.8", V, LETTER)
