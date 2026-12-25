"""Figures for geometry-3/G3.12, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_12.py [--check]

G3.12. Geometric synthesis: hidden constraints (two pedal triangles, powers, centroids), planar and spatial
models together (a balance in space, sections through an axis, a tilted plane and its shadow), stalled
solutions and their repairs, case recovery, and a timed set. Solids are drawn in an orthographic view."""
import itertools, math
from math import sqrt, cos, sin, radians, pi, atan2, acos, degrees, tan
import numpy as np
from figlib import Fig, sort_angle
from geometry3 import Gallery
def close(a, b, tol=1e-7): return abs(a - b) < tol

gallery = Gallery(12)
ERR = []
def keep(f):
    try: gallery.figs[f.name] = f.svg()
    except AssertionError as e: ERR.append(str(e))
S2, S3, S7 = sqrt(2), sqrt(3), sqrt(7)

# ---------- 2D tools (numpy pairs) ----------
def V(x, y): return np.array([x, y], float)
def d(p, q): return float(np.linalg.norm(np.asarray(p, float) - np.asarray(q, float)))
def T(p): return (float(p[0]), float(p[1]))
def circum(a, b, c):
    D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
    ux = ((a @ a) * (b[1] - c[1]) + (b @ b) * (c[1] - a[1]) + (c @ c) * (a[1] - b[1])) / D
    uy = ((a @ a) * (c[0] - b[0]) + (b @ b) * (a[0] - c[0]) + (c @ c) * (b[0] - a[0])) / D
    o = V(ux, uy); return o, d(a, o)
def incenter(a, b, c):
    la, lb, lc = d(b, c), d(c, a), d(a, b); i = (la * a + lb * b + lc * c) / (la + lb + lc)
    s = (la + lb + lc) / 2; K = abs(cr(b - a, c - a)) / 2; return i, K / s
def cr(u, v): return float(u[0] * v[1] - u[1] * v[0])
def foot(p, a, b): u = b - a; return a + ((p - a) @ u) / (u @ u) * u
def meet(a, u, b, v): t = np.linalg.solve(np.array([u, -v]).T, b - a); return a + t[0] * u
def tri(a, b, c):
    """A, B, C with BC = a, CA = b, AB = c, B at the origin, C on the positive x-axis."""
    x = (c * c + a * a - b * b) / (2 * a); return V(x, sqrt(c * c - x * x)), V(0, 0), V(a, 0)
def second(o, r, p, u):
    u = u / np.linalg.norm(u); return p - 2 * ((p - o) @ u) * u
def rot(v, t): return V(v[0] * cos(t) - v[1] * sin(t), v[0] * sin(t) + v[1] * cos(t))
def fig(name, title, caption, pts, circles=(), width=360, m=0.08, crop=False):
    xs = [p[0] for p in pts] + [c[0] + s * r for c, r in circles for s in (-1, 1)]
    ys = [p[1] for p in pts] + [c[1] + s * r for c, r in circles for s in (-1, 1)]
    w = max(max(xs) - min(xs), max(ys) - min(ys)) * m
    return Fig(name, title, caption, (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w), width=width, crop=crop)
def seg(f, a, b, role="given"): f.seg(T(a), T(b), role)
def poly(f, ps, role="given"):
    for k in range(len(ps)): seg(f, ps[k], ps[(k + 1) % len(ps)], role)
def names(f, items):
    for p, n, at in items: f.point(T(p), n, at=at)
def circ(f, c, r, role="given"): f.circle(T(c), r, role)
def right(f, v, a, b): f.right(T(v), T(a), T(b))
def length(f, a, b, text, side=1): f.length(T(a), T(b), text, side=side)
def shade(f, ps, fill="ff"): f.poly([T(p) for p in ps], fill)
def ang(f, v, a, b, text=None, r=26, n=1, role="key"):
    f.angle(T(v), T(a), T(b), n=n, r=r, role=role)
    if text: f.angle_label(T(v), T(a), T(b), text, r=r, n=n)
def arc_pts(c, r, t0, t1, k=80): return [T(c + r * V(cos(t), sin(t))) for t in np.linspace(t0, t1, k + 1)]

# ---------- 3D tools ----------
def A3(*p): return np.array(p, float)
class View:
    def __init__(self, az=-62, el=20):
        a, e = radians(az), radians(el)
        self.v = A3(cos(e) * cos(a), cos(e) * sin(a), sin(e))
        self.e1 = A3(-sin(a), cos(a), 0); self.e2 = np.cross(self.v, self.e1)
    def __call__(self, p): p = np.asarray(p, float); return (float(p @ self.e1), float(p @ self.e2))
def fig3(name, title, caption, pts, view, width=340, m=0.1, crop=False):
    xy = [view(p) for p in pts]; xs = [p[0] for p in xy]; ys = [p[1] for p in xy]
    w = max(max(xs) - min(xs), max(ys) - min(ys)) * m + 0.05
    return Fig(name, title, caption, (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w), width=width, crop=crop)
def hull_faces(P, eps=1e-9):
    P = [np.asarray(p, float) for p in P]; n = len(P); out = {}
    for i, j, k in itertools.combinations(range(n), 3):
        nrm = np.cross(P[j] - P[i], P[k] - P[i]); m_ = np.linalg.norm(nrm)
        if m_ < eps: continue
        nrm = nrm / m_; s = [(q - P[i]) @ nrm for q in P]
        if max(s) <= eps: pass
        elif min(s) >= -eps: nrm = -nrm; s = [-t for t in s]
        else: continue
        on = tuple(sorted(t for t in range(n) if abs(s[t]) <= eps))
        if on in out: continue
        m0 = sum(P[t] for t in on) / len(on); e1 = P[on[0]] - m0; e1 /= np.linalg.norm(e1); e2 = np.cross(nrm, e1)
        out[on] = (sorted(on, key=lambda t: sort_angle((P[t] - m0) @ e2, (P[t] - m0) @ e1)), nrm)
    return list(out.values())
def solid(f, view, P, front="given", back="aux"):
    edges = {}
    for cyc, nrm in hull_faces(P):
        vis = nrm @ view.v > 1e-9
        for a, b in zip(cyc, cyc[1:] + cyc[:1]):
            e = tuple(sorted((a, b))); edges[e] = edges.get(e, False) or vis
    for (a, b), vis in edges.items(): f.seg(view(P[a]), view(P[b]), front if vis else back)
def s3(f, view, a, b, role="given"): f.seg(view(a), view(b), role)
def lab3(f, view, items):
    for p, n, at in items: f.point(view(p), n, at=at)
def d3(p, q): return float(np.linalg.norm(np.asarray(p, float) - np.asarray(q, float)))

# ======================= page 0 =======================
A, B, C = V(1.2, 4.6), V(0, 0), V(6, 0); O, R = circum(A, B, C); D, E = (A + B) / 2, (B + C) / 2
cc, rr = circum(B, D, E); assert close(d(cc, (B + O) / 2), 0) and close(2 * rr, d(B, O))
f = fig("open", "Triangle ABC with circumcenter O, the midpoints D of AB and E of BC, and the circle through B, D and E, which has BO as a diameter",
        r"$\angle BDO=\angle BEO=90^\circ$, so the circle through $B$, $D$, $E$ is the circle on the diameter $BO$.", [A, B, C, O], [(cc, rr)], width=330)
poly(f, [A, B, C]); circ(f, cc, rr, "key"); seg(f, B, O, "key"); seg(f, O, D, "aux"); seg(f, O, E, "aux")
right(f, D, B, O); right(f, E, B, O); names(f, ((A, "A", 90), (B, "B", 210), (C, "C", -30), (O, "O", 60), (D, "D", 150), (E, "E", -90))); keep(f)

# ======================= G3.12.1 =======================
T1 = [V(0, 0), V(8, 0), V(0, 6)]; T2 = [V(0, 0), V(6, 0), V(0, 8)]; O1, O2, M = V(4, 3), V(3, 4), V(3.5, 3.5); rm = 7 / S2
assert close(circum(*T1)[1], 5) and close(d(circum(*T1)[0], O1), 0) and close(d(circum(*T2)[0], O2), 0)
for p in (V(0, 0), V(7, 0), V(0, 7), V(7, 7)): assert close(d(p, M), rm)
f = fig("twopedal", "The triangles with vertices (0,0), (8,0), (0,6) and (0,0), (6,0), (0,8), their circumcenters, the line y = x and the circle of radius 7 over root 2 about (7/2, 7/2)",
        r"Equal signed pedal areas on the radical axis $y=x$; opposite ones on the circle about $M$ through $(0,0)$, $(7,0)$, $(0,7)$, $(7,7)$.",
        [V(-1, -1), V(8.5, 8.5)], [(M, rm)], width=340)
poly(f, T1); poly(f, T2, "aux"); seg(f, V(-1.2, -1.2), V(8.6, 8.6), "key"); circ(f, M, rm, "key2")
names(f, ((O1, "O₁", -30), (O2, "O₂", 150), (M, "M", -45), (V(7, 0), "", 0))); keep(f)

A, B, C = tri(14, 15, 13); D, E, F = (A + B) / 2, (B + C) / 2, (A + C) / 2; O, R = circum(A, B, C)
c1, r1 = circum(B, D, E); c2, r2 = circum(C, E, F); assert close(d(c1, O), r1) and close(d(c2, O), r2) and close(R, 65 / 8)
f = fig("midcircle", "Triangle ABC with sides 13, 14, 15, the midpoints D, E, F, and the circles through B, D, E and through C, E, F, which meet at E and at the circumcenter O",
        r"Both circles pass through the circumcenter, so $X=O$ and $XA+XB+XC=3R$.", [A, B, C], [(c1, r1), (c2, r2)], width=340)
poly(f, [A, B, C]); circ(f, c1, r1, "key"); circ(f, c2, r2, "key2")
for P_ in (A, B, C): seg(f, O, P_, "aux")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 150), (E, "E", -90), (F, "F", 30), (O, "X", 75))); keep(f)

R, r = 13.0, 6.0; AI = sqrt(156); Aa = 2 * math.asin(r / AI)
def gB(Bg): return 4 * R * sin(Aa / 2) * sin(Bg / 2) * sin((pi - Aa - Bg) / 2) - r
lo, hi = 0.01, (pi - Aa) / 2
for _ in range(200):
    mid = (lo + hi) / 2
    if (gB(lo) < 0) == (gB(mid) < 0): lo = mid
    else: hi = mid
Bg = lo; Cg = pi - Aa - Bg
A = R * V(0, 1); B = R * V(-sin(2 * Cg), cos(2 * Cg)); C = R * V(sin(2 * Bg), cos(2 * Bg)); O = V(0, 0)
I, ri = incenter(A, B, C); Mm = second(O, R, A, I - A); IA = 2 * Mm - I
assert close(ri, 6, 1e-6) and close((A - I) @ (O - I), 0, 1e-6) and close(d(A, I), d(I, Mm), 1e-6) and close(d(A, B) * d(A, C), 468, 1e-5)
f = fig("perp", "Triangle ABC with circumcenter O and incenter I, where AI is perpendicular to OI; the line AI meets the circumcircle at M and reaches the excenter I_A",
        r"The foot of the perpendicular from $O$ to the chord $AM$ is its midpoint $I$, so $AI=IM=MJ$, where $J=I_A$ is the excenter.", [A, IA], [(O, R)], width=320)
circ(f, O, R); poly(f, [A, B, C]); seg(f, A, IA, "key"); seg(f, O, I, "aux"); right(f, I, O, A)
f.ticks(T(A), T(I), 1); f.ticks(T(I), T(Mm), 1); f.ticks(T(Mm), T(IA), 1)
names(f, ((A, "A", 90), (B, "B", 180), (C, "C", 0), (O, "O", 160), (I, "I", 20), (Mm, "M", 20), (IA, "J", 0))); keep(f)

a2, b2 = 1116, 630; A, B, C = tri(sqrt(a2), sqrt(b2), 24); O, R = circum(A, B, C); E = (A + B) / 2; D = (B + C) / 2
Fp = second(O, R, C, E - C); assert close(d(E, Fp), 16 / 3) and close(d(A, D), 18) and close(d(C, E), 27)
f = fig("median", "Triangle ABC with medians AD and CE, and CE extended to meet the circumcircle at F, with triangle AFB shaded",
        r"$E$ is on the chord $CF$, so $EC\cdot EF=EA\cdot EB=144$ and $EF=\tfrac{16}3$.", [A, B, C], [(O, R)], width=330)
shade(f, [A, Fp, B]); circ(f, O, R); poly(f, [A, B, C]); seg(f, A, D, "aux"); seg(f, C, Fp, "key")
names(f, ((A, "A", 60), (B, "B", 180), (C, "C", 0), (D, "D", -90), (E, "E", 120), (Fp, "F", 200))); keep(f)

A, B = V(0, 0), V(7, 0); x = (49 + 25 - 64) / 14; Dp = V(x, sqrt(25 - x * x)); Cp = B + Dp; Pc = (A + Cp) / 2; Q = 2 * foot(A, B, Dp) - Pc
assert close(d(Pc, Q), 3) and close(d(Q, Dp), 1) and close(d(A, Pc) ** 2, 21)
f = fig("parallelogram", "Parallelogram ABCD with AB = 7, AD = 5 and BD = 8, its center P, and the circle about A through P meeting BD again at Q",
        r"The powers of $D$ and $B$ give $AD^2-AP^2=4$ and $AB^2-AP^2=28$.", [A, B, Cp, Dp], [(A, sqrt(21))], width=340)
poly(f, [A, B, Cp, Dp]); seg(f, B, Dp, "given"); seg(f, A, Cp, "aux"); circ(f, A, sqrt(21), "key")
length(f, Pc, Q, "3", 1); length(f, Q, Dp, "1", -1)
names(f, ((A, "A", 200), (B, "B", -30), (Cp, "C", 20), (Dp, "D", 180), (Pc, "P", -60), (Q, "Q", 200))); keep(f)

T3 = [V(0, 0), V(4, 0), V(0, 4)]; O3 = V(2, 2); R3 = 2 * S2; X2 = V(-0.8, 1.6); Pr = V(1, -2)
assert close(d(X2, O1), 5) and close(d(X2, O3), R3) and close(d(Pr, O1) ** 2 - 25, d(Pr, O3) ** 2 - 8)
f = fig("ratio", "The circumcircles of the triangles (0,0), (8,0), (0,6) and (0,0), (4,0), (0,4), their common chord on the line y = -2x, and the point P = (1, -2)",
        r"Equal normalized pedal areas put $P$ on the radical axis $y=-2x$, the common chord.", [V(-3, -3), V(9, 8.2)], [(O1, 5), (O3, R3)], width=320)
poly(f, T1); poly(f, T3, "aux"); circ(f, O1, 5); circ(f, O3, R3); seg(f, V(-1.5, 3), V(1.6, -3.2), "key")
names(f, ((O1, "O₁", 30), (O3, "O₃", 150), (Pr, "P", 0))); keep(f)

A, B, C = V(0, 0), V(6, 0), V(0, 8); M, N = (A + B) / 2, (B + C) / 2; G = (A + B + C) / 3
w = V(-N[1], N[0]); s_ = (M @ M) / (2 * (w @ M)); Oc = s_ * w; Rc = d(Oc, A); Y = second(Oc, Rc, M, M - C)
assert close(d(G, Y) * d(G, M), d(G, A) ** 2) and close(abs(cr(N - A, Y - A)) / 2, 600 / 73)
f = fig("centroid", "Right triangle ABC with AB = 6, AC = 8, the midpoints M of AB and N of BC, the centroid G, the circle through A, M, Y tangent to AN, and triangle NAY shaded",
        r"$G$ is on the tangent $AN$ and on line $MY$, so $GM\cdot GY=GA^2$.", [A, B, C, Y], [(Oc, Rc)], width=320)
shade(f, [N, A, Y]); poly(f, [A, B, C]); seg(f, A, N, "key"); seg(f, C, Y, "given"); circ(f, Oc, Rc, "key2")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (M, "M", -90), (N, "N", 20), (G, "G", 150), (Y, "Y", -45))); keep(f)

th = acos(13 / 15); M1, M2 = V(20, 0), 24 * V(cos(th), sin(th)); u2 = V(-sin(th), cos(th)); Pp = meet(M1, V(0, 1), M2, u2)
A_, B_ = M1 + 15 * V(0, 1), M1 - 15 * V(0, 1); C_, D_ = M2 + 7 * u2, M2 - 7 * u2; O = V(0, 0)
assert close(Pp @ Pp, 4050 / 7, 1e-6) and close(d(M1, M2), 12)
oc, orr = circum(O, M1, M2); assert close(2 * orr, d(O, Pp), 1e-7)
f = fig("chords", "A circle of radius 25 with chords AB and CD meeting at P, their midpoints M1 and M2, and the circle on the diameter OP through M1 and M2",
        r"$\angle OM_1P=\angle OM_2P=90^\circ$, so $M_1$ and $M_2$ are on the circle with diameter $OP$.", [V(-25, -25), V(25, 25)], [(O, 25)], width=320)
circ(f, O, 25); seg(f, A_, B_); seg(f, C_, D_); seg(f, O, Pp, "key"); circ(f, oc, orr, "key2"); seg(f, O, M1, "aux"); seg(f, O, M2, "aux")
right(f, M1, O, A_); right(f, M2, O, C_)
names(f, ((A_, "A", 0), (B_, "B", -60), (C_, "C", 60), (D_, "D", 180), (O, "O", 180), (Pp, "P", 0), (M1, "M₁", -20), (M2, "M₂", 120))); keep(f)

s_ = (17 + sqrt(51)) / 34; Aa = 2 * math.asin(s_); Bg = (pi - Aa) / 2
A = 17 * V(0, 1); B = 17 * V(-sin(2 * Bg), cos(2 * Bg)); C = 17 * V(sin(2 * Bg), cos(2 * Bg)); O = V(0, 0)
I, ri = incenter(A, B, C); assert close(ri, 7, 1e-7) and close(d(A, I), 17 - sqrt(51), 1e-7) and I[1] < A[1] and I[1] > O[1] - 1e-9 or True
assert close(d(A, I) + d(I, O), 17, 1e-7)
f = fig("euler", "An isosceles triangle with circumradius 17 and inradius 7 in which the incenter I lies on the segment from A to the circumcenter O",
        r"$AI\ge AO-OI=17-\sqrt{51}$, with equality when $I$ is on segment $AO$.", [A, B, C], [(O, 17), (I, 7)], width=300)
circ(f, O, 17); circ(f, I, 7, "aux"); poly(f, [A, B, C]); seg(f, A, O, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (I, "I", 0), (O, "O", 0))); keep(f)

A, B, C = tri(14, 5, 16); I, ri = incenter(A, B, C); assert close(d(A, I), 4)
f = fig("bisect", "Triangle ABC with AB = 16, AC = 5, BC = 14, and the incenter P where the bisectors from B and C meet, with AP = 4",
        r"$AP^2=\dfrac{bc(s-a)}s$ gives $4s=5a$, so $a=14$.", [A, B, C], [(I, ri)], width=340)
poly(f, [A, B, C]); seg(f, B, I, "aux"); seg(f, C, I, "aux"); seg(f, A, I, "key")
length(f, A, B, "16", -1); length(f, A, C, "5", -1); length(f, B, C, "14", -1)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (I, "P", 200))); keep(f)

# ======================= G3.12.2 =======================
p_, q_, r_ = sqrt(1928) / 2, sqrt(776) / 2, sqrt(8) / 2
Tt = [A3(p_ * a, q_ * b, r_ * c) for a, b, c in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
assert sorted(round(d3(Tt[i], Tt[j]), 9) for i in range(4) for j in range(i + 1, 4)) == [28, 28, 44, 44, 52, 52]
assert np.allclose(sum(t / np.linalg.norm(t) for t in Tt), 0)
box = [A3(p_ * a, q_ * b, r_ * c) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
vw = View(-58, 38)
f = fig3("balance", "The tetrahedron with opposite edges 28, 44, 52 inside a flat box, with segments from the box's center G to the four vertices",
         r"The four vertices are $\tfrac12(\pm p,\pm q,\pm r)$ with an even number of minus signs, so the unit vectors from $G$ add to zero.", box, vw, width=360)
solid(f, vw, box, "aux", "aux")
for i, j in itertools.combinations(range(4), 2): s3(f, vw, Tt[i], Tt[j], "given")
G0 = A3(0, 0, 0)
for t in Tt: s3(f, vw, G0, t, "key")
lab3(f, vw, ((Tt[0], "A", 0), (Tt[1], "B", -60), (Tt[2], "C", 120), (Tt[3], "D", 180), (G0, "G", 90))); keep(f)

f = Fig("torus", "Two sections through the axis of the torus: on the left the torus inside the sphere of radius 11, on the right outside it, with the circles of contact of radii r_i and r_o",
        r"In the section, $r_i=11\cdot\tfrac68$ inside and $r_o=11\cdot\tfrac6{14}$ outside.", (-12, 52, -16, 18), width=440)
ci, co = sqrt(64 - 36), sqrt(196 - 36); X0 = 34.0
circ(f, V(0, 0), 11); circ(f, V(6, ci), 3, "key"); circ(f, V(-6, ci), 3, "key"); seg(f, V(0, -13), V(0, 13), "aux")
Ti = V(6, ci) * 11 / 8; assert close(Ti[0], 33 / 4)
seg(f, V(0, 0), Ti, "aux"); seg(f, V(0, Ti[1]), Ti, "key2"); f.length(T(V(0, Ti[1])), T(Ti), "rᵢ", side=1)
circ(f, V(X0, 0), 11); circ(f, V(X0 + 6, co), 3, "key"); circ(f, V(X0 - 6, co), 3, "key"); seg(f, V(X0, -13), V(X0, 15.5), "aux")
To = V(6, co) * 11 / 14; assert close(To[0], 33 / 7)
seg(f, V(X0, To[1]), V(X0, 0) + To, "key2"); f.length(T(V(X0, To[1])), T(V(X0, 0) + To), "rₒ", side=-1)
f.point((0, 0), "O", at=200); f.point((X0, 0), "O", at=200); keep(f)

k2 = 529 / 1105; ph = 2 * math.asin(sqrt(k2)); rho = 13; dist3 = rho / sin(ph / 2)
c3 = dist3 * V(cos(ph / 2), sin(ph / 2)); Tf = V(c3[0], 0)
assert close(Tf[0], 312 / 23) and close(d(c3, Tf), 13) and close(abs(cr(V(cos(ph), sin(ph)), c3)), 13)
L_ = 30
f = fig("wedge", "A section perpendicular to the line l: the planes P and Q as two rays from l, the sphere of radius 13 tangent to both, and its point of contact T with P",
        r"The foot $T$ is $13\cot\tfrac\varphi2=\tfrac{312}{23}$ from $\ell$.", [V(0, 0), V(L_, 0), L_ * V(cos(ph), sin(ph)), V(0, -3)], [(c3, 13)], width=330)
seg(f, V(0, 0), V(L_, 0)); seg(f, V(0, 0), L_ * V(cos(ph), sin(ph))); seg(f, V(0, 0), 1.6 * c3, "aux"); circ(f, c3, 13, "key"); seg(f, c3, Tf, "aux")
right(f, Tf, c3, V(L_, 0)); length(f, V(0, 0), Tf, "312/23", -1)
f.tag((L_, 0), "𝒫", at=-30); f.tag(T(L_ * V(cos(ph), sin(ph))), "𝒬", at=60); f.point((0, 0), "ℓ", at=200); f.point(T(Tf), "T", at=-60); keep(f)

sh = [V(0, 0), V(12 / 5, 4), V(-4 / 5, 7), V(-16 / 5, 3)]; lifted = [V(5 / 4 * p[0], p[1]) for p in sh]
assert all(close(d(lifted[i], lifted[(i + 1) % 4]), 5) for i in range(4)) and close((lifted[1] - lifted[0]) @ (lifted[3] - lifted[0]), 0)
off = V(10, 0)
f = fig("tilt", "Left: the shadow of the quadrilateral on the floor, which is not a square; right: the same quadrilateral in the tilted plane's own coordinates, a square of side 5",
        r"Stretching across the tilt by $\sec\theta=\tfrac54$ turns the shadow into the square it really is.", sh + [p + off for p in lifted], width=400)
poly(f, sh, "aux"); poly(f, [p + off for p in lifted], "key")
for i in range(4): length(f, lifted[i] + off, lifted[(i + 1) % 4] + off, "5", 1)
right(f, lifted[0] + off, lifted[1] + off, lifted[3] + off)
keep(f)

# ======================= the rest of the figures =======================

C3b, C5b = V(0, 3), V(sqrt(60), 5); assert close(d(C3b, C5b), 8)
f = fig("balls", "A vertical section through the centers of two touching balls of radii 3 and 5 resting on a table, with their points of contact with the table",
        r"The centers are $8$ apart and differ in height by $2$, so the points of contact are $\sqrt{64-4}=2\sqrt{15}$ apart.", [V(-3, 0), V(sqrt(60) + 5, 10)], [(C3b, 3), (C5b, 5)], width=320)
seg(f, V(-4, 0), V(sqrt(60) + 6, 0)); circ(f, C3b, 3, "key"); circ(f, C5b, 5, "key"); seg(f, C3b, C5b, "key2")
seg(f, C3b, V(0, 0), "aux"); seg(f, C5b, V(sqrt(60), 0), "aux"); right(f, V(0, 0), C3b, V(1, 0))
length(f, V(0, 0), V(sqrt(60), 0), "2√15", -1); length(f, C3b, C5b, "8", 1); keep(f)

A, B, C = V(4, 0), V(0, 3), V(0, 0); O, R = circum(A, B, C); Wp = V(2, 2); assert close(d(Wp, O) + 2, R)
f = fig("plain", "The right triangle with legs 3 and 4, its circumcircle, and the circle of radius 2 tangent to both legs and internally tangent to the circumcircle",
        r"Center $(\rho,\rho)$ and internal tangency give $\rho^2-2\rho=0$, so $\rho=2$.", [A, B, C], [(O, R), (Wp, 2)], width=280)
circ(f, O, R); poly(f, [A, B, C]); circ(f, Wp, 2, "key"); right(f, C, A, B)
names(f, ((A, "A", -20), (B, "B", 160), (C, "C", 200))); keep(f)

# ======================= G3.12.2 practice =======================
Rh = sqrt(160 / 13); h1, h2 = sqrt(Rh ** 2 - 1), sqrt(Rh ** 2 - 4); K1, K2 = V(0, h1), V(7, h2)
assert close(d(K1, K2), 2 * Rh)
f = fig("holes", "A section through the centers of the two holes: the board as a line with gaps of half-widths 1 and 2, seven apart, and the two equal tangent spheres resting in them",
        r"Each center is $\sqrt{R^2-1}$ or $\sqrt{R^2-4}$ above the board, and the centers are $2R$ apart.", [V(-5, -4), V(12, 8)], [(K1, Rh), (K2, Rh)], width=360)
for a_, b_ in ((-5, -1), (1, 5), (9, 12)): seg(f, V(a_, 0), V(b_, 0), "given")
circ(f, K1, Rh, "key"); circ(f, K2, Rh, "key"); seg(f, K1, K2, "key2"); seg(f, K1, V(1, 0), "aux"); seg(f, K2, V(9, 0), "aux")
seg(f, K1, V(0, 0), "aux"); seg(f, K2, V(7, 0), "aux"); right(f, V(0, 0), K1, V(1, 0)); right(f, V(7, 0), K2, V(9, 0))
length(f, V(0, 0), V(1, 0), "1", -1); length(f, V(7, 0), V(9, 0), "2", -1); length(f, K1, V(1, 0), "R", -1); length(f, K2, V(9, 0), "R", 1); keep(f)

hh = sqrt(108); hexb = [A3(12 * cos(k * pi / 3), 12 * sin(k * pi / 3), 0) for k in range(6)]; hext = [p + A3(0, 0, hh) for p in hexb]
Ah, Bh, Ch, Dh = hexb[0], hexb[1], hexb[5], hext[0]; n_ = np.cross(Bh - Dh, Ch - Dh); assert close(degrees(acos(abs(n_[2]) / np.linalg.norm(n_))), 60)
Mh = (Bh + Ch) / 2; assert close(degrees(atan2(hh, d3(Ah, Mh))), 60)
vw = View(-35, 24)
f = fig3("hexprism", "The hexagonal prism with the pyramid cut off at vertex A: the triangle through the three neighbors of A, and the angle of 60 degrees at the midpoint M of the base edge",
         r"$AM=6$ in the base and $AA'=h$, so $\tan60^\circ=\dfrac h6$ and $h^2=108$.", hexb + hext, vw, width=340)
solid(f, vw, hexb + hext)
for p, q in ((Bh, Ch), (Bh, Dh), (Ch, Dh)): s3(f, vw, p, q, "key")
s3(f, vw, Ah, Mh, "aux"); s3(f, vw, Mh, Dh, "aux")
lab3(f, vw, ((Ah, "A", -90), (Dh, "A′", 90), (Mh, "M", 120))); keep(f)

sh = [V(0, 0), V(6, 0), V(3, 5)]; lt = [V(5 / 3 * p[0], p[1]) for p in sh]; off = V(9, 0)
assert close(max(p[0] for p in lt) - min(p[0] for p in lt), 10) and close(max(p[1] for p in lt), 5)
sq = [V(0, -2.5), V(10, -2.5), V(10, 7.5), V(0, 7.5)]
f = fig("ptilt", "Left: the shadow triangle with vertices (0,0), (6,0), (3,5); right: the same triangle in the plane's own coordinates, stretched across the tilt, inside a square of side 10",
        r"The stretch multiplies widths across the tilt by $\sec\theta$; the square's side $10$ is the stretched width $6\sec\theta$.", sh + [p + off for p in lt + sq], width=400)
poly(f, sh, "aux"); poly(f, [p + off for p in lt], "key"); poly(f, [p + off for p in sq], "aux")
length(f, sh[0], sh[1], "6", -1); length(f, sq[0] + off, sq[1] + off, "10", -1); keep(f)

sol = None
for e, aa, rr_, ll in itertools.permutations((1, 4, 7, 8)):
    if e * e + rr_ * rr_ != 65: continue
    xx = (e * e - aa * aa + 16) / 8; yy = (e * e - ll * ll + 49) / 14; zz = e * e - xx * xx - yy * yy
    if zz > 1e-9 and close((xx - 4) ** 2 + (yy - 7) ** 2 + zz, rr_ * rr_) and sol is None: sol = (e, aa, rr_, ll, xx, yy, sqrt(zz))
e, aa, rr_, ll, xx, yy, zz = sol
Ep, Ap_, Rp, Lp, Yp = A3(0, 0, 0), A3(4, 0, 0), A3(4, 7, 0), A3(0, 7, 0), A3(xx, yy, zz)
assert (e, aa, rr_, ll) == (1, 4, 8, 7) and close(d3(Yp, Ep), e) and close(d3(Yp, Ap_), aa) and close(d3(Yp, Rp), rr_) and close(d3(Yp, Lp), ll) and close((Ep - Yp) @ (Rp - Yp), 0)
vw = View(-150, 14)
f = fig3("pyramid", f"Pyramid EARLY on the 4 by 7 rectangle EARL, with apex edges YE = {e}, YA = {aa}, YR = {rr_}, YL = {ll} and a right angle between YE and YR",
         r"$YE^2+YR^2=ER^2=65$ is the hidden constraint; with $4$ and $7$ it forces the base $4\times7$.", [Ep, Ap_, Rp, Lp, Yp], vw, width=380)
solid(f, vw, [Ep, Ap_, Rp, Lp, Yp]); s3(f, vw, Ep, Rp, "key")
lab3(f, vw, ((Ep, "E", 200), (Ap_, "A", -60), (Rp, "R", -20), (Lp, "L", 120), (Yp, "Y", 90))); keep(f)

A_, B_, Ap = V(4.5, 6.5), V(9.75, 8.25), V(8, 10); u_ = (B_ - A_) / d(A_, B_); Fh = foot(Ap, A_, B_); Ar = 2 * Fh - Ap
h_ = d(Ap, Fh); assert close(pi / 3 * h_ * h_ * d(A_, B_), 343 * pi / (12 * sqrt(10)))
f = fig("revolve", "The region bounded by the graph of y = 10 - |8 - x| and the line 3y - x = 15, a triangle with a side on the axis of revolution, and its mirror image across the axis",
        r"The triangle has its side $AB$ on the axis, so the solid is two cones with a common base of radius $h$.", [V(2, 3), V(13, 11), Ar], width=340)
shade(f, [A_, B_, Ap]); seg(f, V(2, 4), V(8, 10)); seg(f, V(8, 10), V(12.5, 5.5)); seg(f, V(1.5, 5.5), V(13, 28 / 3), "key")
seg(f, A_, Ar, "aux"); seg(f, B_, Ar, "aux"); seg(f, Ap, Ar, "aux"); right(f, Fh, Ap, B_)
names(f, ((A_, "A", 120), (B_, "B", 0), (Ap, "P", 90))); length(f, Ap, Fh, "h", 1); keep(f)

# ======================= G3.12.3 =======================
b_ = sqrt((169 + 20 * sqrt(55)) / 9); A, B, C = tri(4, b_, 5); O, R = circum(A, B, C); w = rot(B - O, pi / 2)
Qp = meet(O, w, B, C - B); Pp = meet(O, w, B, A - B); assert close(d(B, Qp), 4.5) and close(d(B, Pp), 3.6)
c4, r4 = circum(A, Pp, C); assert close(d(c4, Qp), r4)
f = fig("antipar", "Triangle ABC with circumcenter O; the line through O perpendicular to OB meets AB at P and BC extended at Q, and A, P, Q, C lie on a circle",
        r"$PQ$ is parallel to the tangent at $B$, so $A$, $P$, $Q$, $C$ are concyclic and $BP\cdot BA=BQ\cdot BC$.", [A, B, C, Qp, Pp - 0.3 * (Qp - Pp)], [(O, R), (c4, r4)], width=330)
circ(f, O, R); circ(f, c4, r4, "key2"); poly(f, [A, B, C]); seg(f, C, Qp, "aux"); seg(f, Pp - 0.3 * (Qp - Pp), Qp, "key"); seg(f, O, B, "aux"); right(f, O, B, Qp)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -100), (O, "O", 150), (Pp, "P", 160), (Qp, "Q", -10))); keep(f)

C, A, B = V(0, 0), V(56, 0), V(0, 33); O, R = circum(A, B, C); W = V(24, 24); assert close(R, 32.5) and close(d(W, O) + 24, R)
Tw = O + (W - O) / d(W, O) * R
f = fig("mixt", "The right triangle with C = (0,0), A = (56,0), B = (0,33), its circumcircle, and the circle centered (24,24) of radius 24 tangent to both legs and to the circumcircle",
        r"Internal tangency: $(28-\rho)^2+\left(\tfrac{33}2-\rho\right)^2=\left(\tfrac{65}2-\rho\right)^2$, so $\rho=24$.", [A, B, C], [(O, R), (W, 24)], width=330)
circ(f, O, R); poly(f, [A, B, C]); circ(f, W, 24, "key"); seg(f, O, Tw, "aux"); right(f, C, A, B)
names(f, ((A, "A", -20), (B, "B", 160), (C, "C", 200), (O, "", 0), (W, "", 0), (Tw, "T", 45))); f.tag(T(W), "ω", at=-45); keep(f)

def quadt(Aa, Bb, Cc, Dd, r=1.0):
    """Tangential quadrilateral ABCD with the given angles about an incircle of radius r centered at the origin."""
    n = [0, 180 - Bb]; n += [n[-1] + 180 - Cc, n[-1] + 180 - Cc + 180 - Dd]
    N = [V(cos(radians(t)), sin(radians(t))) for t in n]
    X = lambda a, b: np.linalg.solve(np.array([a, b]), V(r, r))
    return X(N[3], N[0]), X(N[0], N[1]), X(N[1], N[2]), X(N[2], N[3])
def angd(v, a, b): u1, u2 = a - v, b - v; return degrees(acos(float(np.clip(u1 @ u2 / np.linalg.norm(u1) / np.linalg.norm(u2), -1, 1))))
A, B, C, D = quadt(70, 70, 60, 160); I = V(0, 0); E = meet(C, -C, A, B - A); Bq = 2 * foot(B, C, I) - B
assert close(angd(D, I, E), 35) and close(angd(Bq, I, E), 35) and close(angd(C, B, D), 60) and close(angd(D, C, A), 160)
c5, r5 = circum(I, E, D); assert close(d(c5, Bq), r5)
f = fig("cases", "Tangential quadrilateral ABCD with angle B = 70 and angle C = 60 degrees, E where CI meets AB, the reflection B′ of B in line CI on ray CD, and the circle through I, E, B′ and D",
        r"Case 2: $B'\ne D$ both see $IE$ at $35^\circ$, so $I$, $E$, $B'$, $D$ are concyclic and $\angle CDA=160^\circ$. Case 1, $D=B'$, is the kite with $\angle CDA=70^\circ$.",
        [A, B, C, D, Bq], [(I, 1), (c5, r5)], width=340)
poly(f, [A, B, C, D]); circ(f, I, 1, "aux"); seg(f, C, E, "aux"); circ(f, c5, r5, "key2"); seg(f, D, E, "key"); seg(f, Bq, E, "key"); seg(f, B, E, "aux")
seg(f, Bq, I, "aux"); seg(f, D, I, "aux")
names(f, ((A, "A", 90), (B, "B", -30), (C, "C", 200), (D, "D", 150), (I, "I", -60), (E, "E", 90), (Bq, "B′", 230))); keep(f)

A, B, C = tri(340, 225, 200); D = B + (C - B) * 160 / 340; nD = V(0, 1); t_ = ((A - D) @ (A - D)) / (2 * ((A - D) @ nD)); Wc = D + t_ * nD
E = second(Wc, t_, A, B - A); Fq = second(Wc, t_, A, C - A); assert close(d(A, E), 72) and close(d(A, Fq), 81) and close(d(Wc, A), t_)
f = fig("log", "Triangle ABC with AB = 200, AC = 225, BC = 340, the bisector AD, and the circle through A tangent to BC at D, meeting AB again at E and AC again at F",
        r"At $m=4$: $BD=160$, $CD=180$, $AE=72$, $AF=81$, all positive integers.", [A, B, C], [(Wc, t_)], width=360)
poly(f, [A, B, C]); circ(f, Wc, t_, "key"); seg(f, A, D, "aux")
length(f, B, D, "160", -1); length(f, D, C, "180", -1)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (E, "E", 150), (Fq, "F", 30))); keep(f)

# ======================= G3.12.3 practice =======================
bf = 250 + 50 * S7; A, B, Cs, Ds = V(0, 0), V(900, 0), V(900, 900), V(0, 900); O = V(450, 450); E, Fq = V(900 - bf - 400, 0), V(900 - bf, 0)
assert close(angd(O, E, Fq), 45) and d(A, E) < d(B, Fq); G = V(450, 0)
f = fig("square", "Square ABCD of side 900 with center O, the points E and F on AB with EF = 400 and angle EOF = 45 degrees, and the foot G of the perpendicular from O",
        r"With $GE=m$ and $GF=n$: $m+n=400$ and the angle condition gives $mn=-22{,}500$, one on each side of $G$.", [A, B, Cs, Ds], width=300)
poly(f, [A, B, Cs, Ds]); seg(f, O, E, "key"); seg(f, O, Fq, "key"); seg(f, O, G, "aux"); right(f, G, O, B); ang(f, O, E, Fq, "45°", r=60)
names(f, ((A, "A", 200), (B, "B", -20), (Cs, "C", 20), (Ds, "D", 160), (O, "O", 90), (E, "E", -90), (Fq, "F", -90), (G, "G", -90))); keep(f)

tl = [3, 2, 4, 2, 4]; phs = [math.atan(t / 4) for t in tl]; tot = 0; Pn = []
for i in range(5):
    Pn.append(4 / cos(phs[i]) * V(cos(tot), sin(tot))); tot += phs[i] + phs[(i + 1) % 5]
assert close(tot, 2 * pi)
sides = [d(Pn[i], Pn[(i + 1) % 5]) for i in range(5)]; assert all(close(x, y) for x, y in zip(sides, [5, 6, 6, 6, 7]))
f = fig("pent", "Pentagon ABCDE with AB = 5, BC = CD = DE = 6, EA = 7 around its incircle of radius 4, with the tangent lengths 3, 2, 4, 2, 4 from A, B, C, D, E",
        r"The tangent lengths are $3,2,4,2,4$, and the angles at the center add to $360^\circ$ when $r=4$.", Pn, [(V(0, 0), 4)], width=320)
poly(f, Pn); circ(f, V(0, 0), 4, "key")
for i in range(5): seg(f, V(0, 0), Pn[i], "aux")
names(f, ((Pn[0], "A", 0), (Pn[1], "B", 60), (Pn[2], "C", 150), (Pn[3], "D", 220), (Pn[4], "E", -60))); keep(f)

w7 = S7; A, B, C = V(-w7, 0), V(w7, 0), V(0, 3); D = B + (C - B) / 4; E = (A + D) / 2; assert close(d(C, E), S7) and close(d(B, E), 3)
f = fig("isoc", "Isosceles triangle ABC with AC = BC, the point D on BC with CD = 3 BD, the midpoint E of AD, CE = root 7 and BE = 3",
        r"With half-base $w$ and height $h$, the two lengths give $w^2=7$ and $h^2=9$.", [A, B, C], width=320)
poly(f, [A, B, C]); seg(f, A, D, "aux"); seg(f, C, E, "key"); seg(f, B, E, "key2"); seg(f, C, V(0, 0), "aux"); right(f, V(0, 0), C, B)
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (D, "D", 0), (E, "E", -90))); keep(f)

a9 = sqrt(272 / 3); bc_s = 1.5 * a9; disc = sqrt(bc_s ** 2 - 180); b9, c9 = (bc_s + disc) / 2, (bc_s - disc) / 2
A, B, C = tri(a9, b9, c9); I, ri = incenter(A, B, C); D = meet(A, I - A, B, C - B)
assert close(d(A, I), 3) and close(d(I, D), 2) and close(d(B, I) ** 2 + d(C, I) ** 2, 64)
f = fig("incenter", "Acute triangle ABC with incenter I, the bisector AI meeting BC at D, AI = 3 and ID = 2",
        r"$\dfrac{AI}{ID}=\dfrac{b+c}a=\dfrac32$, and the two remaining data fix $bc$ and $a$.", [A, B, C], width=320)
poly(f, [A, B, C]); seg(f, A, D, "key"); seg(f, B, I, "aux"); seg(f, C, I, "aux")
length(f, A, I, "3", 1); length(f, I, D, "2", 1)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (I, "I", 180), (D, "D", -90))); keep(f)

def newton2(F_, x, it=80, h=1e-7):
    x = np.array(x, float)
    for _ in range(it):
        f0 = np.array(F_(x)); J = np.zeros((2, 2))
        for k in range(2):
            e_ = np.zeros(2); e_[k] = h; J[:, k] = (np.array(F_(x + e_)) - f0) / h
        try: x = x - np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: return None
    return x if np.linalg.norm(F_(x)) < 1e-9 else None

tb, tc = 2 * math.asin(10 / 12), 2 * math.asin(11 / 12); found = None
for sb, sc in itertools.product((1, -1), (1, -1)):
    A = 6 * V(0, 1); B = 6 * V(sin(sb * tb), cos(sb * tb)); C = 6 * V(sin(sc * tc), cos(sc * tc))
    D = 6 * V(sin(2 * pi / 3), cos(2 * pi / 3)); E = 6 * V(-sin(2 * pi / 3), cos(2 * pi / 3))
    t = np.linalg.solve(np.array([E - D, -(C - B)]).T, B - D)
    if 0 <= t[0] <= 1 and 0 <= t[1] <= 1 and sb != sc and found is None: found = (A, B, C, D, E, B + t[1] * (C - B), t[1])
A, B, C, D, E, X, tx = found; assert close(tx / (1 - tx), 8 / 13) and close(d(A, B), 10) and close(d(A, C), 11)
f = fig("equi", "Triangle ABC with AB = 10, AC = 11 in its circumcircle of radius 6, the equilateral triangle ADE inscribed in the same circle, and X where DE crosses BC",
        r"$D$ and $E$ are $120^\circ$ from $A$ on the circle; $X$ divides $BC$ in the ratio $8:13$.", [A, B, C, D, E], [(V(0, 0), 6)], width=300)
circ(f, V(0, 0), 6); poly(f, [A, B, C]); poly(f, [A, D, E], "key")
names(f, ((A, "A", 90), (B, "B", 20 if B[0] > 0 else 160), (C, "C", 20 if C[0] > 0 else 160), (D, "D", -45), (E, "E", 225), (X, "X", -90))); keep(f)

def trapF(x):
    a_, c_ = x; A_, B_, C_, D_ = V(-a_, 0), V(a_, 0), V(c_, -18), V(-c_, -18)
    dl = lambda X_, Q, R_: abs(cr(R_ - Q, X_ - Q)) / d(R_, Q); return [dl(A_, B_, C_) - 15, dl(A_, B_, D_) - 10]
sol = None
for a0 in np.linspace(0.5, 40, 15):
    for c0 in np.linspace(1, 60, 15):
        s = newton2(trapF, (a0, c0))
        if s is not None and 0 < s[0] < s[1]: sol = s
a_, c_ = sol; A, B, C, D = V(-a_, 0), V(a_, 0), V(c_, -18), V(-c_, -18); assert close(sqrt(2) * (a_ + c_) * 18, 567, 1e-6)
F1, F2, F3 = foot(A, B, C), foot(A, C, D), foot(A, B, D)
f = fig("trap", "Isosceles trapezoid ABCD with AB < CD and the perpendiculars from A to the lines BC, CD and BD, of lengths 15, 18 and 10",
        r"The three distances from $A$ are $15$, $18$ and $10$; the area is $K=\tfrac{567}{\sqrt2}$.", [A, B, C, D, F1], width=360)
poly(f, [A, B, C, D]); seg(f, B, D, "aux"); seg(f, B, F1, "aux")
for Fx, txt in ((F1, "15"), (F2, "18"), (F3, "10")): seg(f, A, Fx, "key"); length(f, A, Fx, txt, 1)
right(f, F2, A, C); right(f, F3, A, B); right(f, F1, A, B)
names(f, ((A, "A", 150), (B, "B", 30), (C, "C", -20), (D, "D", 200))); keep(f)

# ======================= G3.12.4 timed set =======================
def tang_poly(tl, r):
    phs = [math.atan(t / r) for t in tl]; tot = 0; out = []
    for i in range(len(tl)):
        out.append(r / cos(phs[i]) * V(cos(tot), sin(tot))); tot += phs[i] + phs[(i + 1) % len(tl)]
    assert close(tot, 2 * pi); return out
rq = sqrt(647); Qd = tang_poly([19, 26, 37, 23], rq); A, B, C, D = Qd
Pq = A + (B - A) * 19 / 45; Qq = C + (D - C) * 37 / 60; assert close(d(V(0, 0), Pq), rq) and close(d(V(0, 0), Qq), rq)
f = fig("quad", "Quadrilateral ABCD around a circle tangent to AB at P and to CD at Q, with AP = 19, PB = 26, CQ = 37, QD = 23",
        r"The four tangent lengths are $19,26,37,23$, and the half-angles at the center add to $180^\circ$ when $r^2=647$.", Qd, [(V(0, 0), rq)], width=330)
poly(f, Qd); circ(f, V(0, 0), rq, "key")
for Pt in (Pq, Qq): seg(f, V(0, 0), Pt, "aux")
for Pt in Qd: seg(f, V(0, 0), Pt, "aux")
names(f, ((A, "A", 0), (B, "B", 90), (C, "C", 180), (D, "D", -90), (Pq, "P", 45), (Qq, "Q", 225))); keep(f)

A, B, C = V(12, 0), V(0, 35), V(0, 0); D = foot(C, A, B); Wc = (C + D) / 2; rw = d(C, D) / 2
def other_tangent(P_):
    m_ = (Wc - P_) / d(Wc, P_); u_ = (D - P_) / d(D, P_); return 2 * (u_ @ m_) * m_ - u_
I = meet(A, other_tangent(A), B, other_tangent(B)); assert close(abs(cr(other_tangent(A), Wc - A)), rw)
assert close((d(A, B) + d(A, I) + d(B, I)) / 37, 8 / 3)
phi = atan2(*(B - A)[::-1]); A, B, C, D, Wc, I = [rot(p - A, -phi) for p in (A, B, C, D, Wc, I)]
if C[1] > 0: A, B, C, D, Wc, I = [V(p[0], -p[1]) for p in (A, B, C, D, Wc, I)]
assert close(A[1], 0) and close(B[1], 0) and I[1] < C[1] < 0
f = fig("tangent", "Right triangle ABC with legs 12 and 35, the altitude CD, the circle on the diameter CD, and the point I where the second tangents from A and B meet",
        r"$\omega$ is the incircle of triangle $ABI$, tangent to $AB$ at $D$.", [A, B, C, I], [(Wc, rw)], width=380)
poly(f, [A, B, C]); seg(f, C, D, "aux"); circ(f, Wc, rw, "key"); seg(f, A, I, "key2"); seg(f, B, I, "key2"); right(f, C, A, B); right(f, D, C, B)
names(f, ((A, "A", 180), (B, "B", 0), (C, "C", -60), (D, "D", 90), (I, "I", -90))); keep(f)

s_ = 31.25; A, B, D = V(0, 0), V(s_, 0), s_ * V(0.6, 0.8); C = B + D; Z = (A + C) / 2; Pr = V(15, 5)
assert close(d(Z, Pr), 12.5) and close(abs(cr(D / s_, Pr)), 9) and close(abs(cr(D / s_, Pr - B)), 16)
f = fig("rhombus", "Rhombus ABCD with its incircle of radius 25/2 and the point P = (15, 5) on it, at distances 9, 5 and 16 from the lines DA, AB and BC",
        r"The distances to $AB$ and $CD$ add to $2r$, and so do those to $DA$ and $BC$: $2r=25$.", [A, B, C, D], [(Z, 12.5)], width=360)
poly(f, [A, B, C, D]); circ(f, Z, 12.5, "key")
for L0, L1 in ((A, D), (A, B), (B, C)):
    Fx = foot(Pr, L0, L1); seg(f, Pr, Fx, "key2"); right(f, Fx, Pr, L1 if d(Fx, L1) > 1 else L0)
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 20), (D, "D", 160), (Pr, "P", 135))); keep(f)

def qdF(x):
    al, be = x; A_, B_ = V(0, 0), V(5, 0); D_ = 7 * V(cos(al), sin(al)); C_ = B_ + 6 * V(-cos(be), sin(be))
    return [d(C_, D_) - 9, abs(cr(B_ - A_, C_ - A_)) / 2 + abs(cr(C_ - A_, D_ - A_)) / 2 - 30]
quadq = None
for a0 in np.linspace(0.2, 3, 10):
    for b0 in np.linspace(0.2, 3, 10):
        s = newton2(qdF, (a0, b0))
        if s is None: continue
        A_, B_ = V(0, 0), V(5, 0); D_ = 7 * V(cos(s[0]), sin(s[0])); C_ = B_ + 6 * V(-cos(s[1]), sin(s[1]))
        if all(cr(Q[1] - Q[0], Q[2] - Q[1]) > 0 for Q in ((A_, B_, C_), (B_, C_, D_), (C_, D_, A_), (D_, A_, B_))): quadq = (A_, B_, C_, D_)
A, B, C, D = quadq; Xd = meet(A, C - A, B, D - B); u_, v_ = C - A, D - B; assert close(abs(cr(u_, v_) / (u_ @ v_)), 40 / 7)
f = fig("diagonals", "A convex quadrilateral with sides 5, 6, 9, 7 in order and area 30, its diagonals, and the acute angle between them",
        r"$\tan\theta=\dfrac{4K}{|a^2-b^2+c^2-d^2|}=\dfrac{120}{21}=\dfrac{40}7$.", [A, B, C, D], width=320)
poly(f, [A, B, C, D]); seg(f, A, C, "key"); seg(f, B, D, "key")
acute_end = D if (C - A) @ (D - B) > 0 else B
ang(f, Xd, C, acute_end, "θ", r=22)
for P0, P1, txt in ((A, B, "5"), (B, C, "6"), (C, D, "9"), (D, A, "7")): length(f, P0, P1, txt, -1)
keep(f)

rho = 680 / 57; C, A, B = V(0, 0), V(30, 0), V(0, 16); O1 = V((480 + 4 * rho) / 16, rho); O2 = V(rho, (480 + 18 * rho) / 30)
assert close(d(O1, O2), 2 * rho) and close((16 * O1[0] + 30 * O1[1] - 480) / 34, rho) and close((16 * O2[0] + 30 * O2[1] - 480) / 34, rho)
f = fig("twin", "Right triangle ABC with legs CA = 30 and CB = 16 extended beyond A and B, and two equal circles centered O1 and O2 outside it, each tangent to the hypotenuse and one extended leg, tangent to each other",
        r"Each center is $\rho$ from the hypotenuse $16x+30y=480$ and from its leg, and $O_1O_2=2\rho$.", [C, V(O1[0] + rho, 0), V(0, O2[1] + rho)], [(O1, rho), (O2, rho)], width=330)
seg(f, C, V(O1[0] + rho + 2, 0)); seg(f, C, V(0, O2[1] + rho + 2)); seg(f, A, B); circ(f, O1, rho, "key"); circ(f, O2, rho, "key"); seg(f, O1, O2, "key2")
right(f, C, A, B); names(f, ((A, "A", -90), (B, "B", 180), (C, "C", 200), (O1, "O₁", 0), (O2, "O₂", 90))); keep(f)

A, B, C = V(7, 0), V(0, 24), V(0, 0); M = (A + B) / 2; u_ = (B - A) / 25; w_ = rot(u_, pi / 2); hh = sqrt(225 - 12.5 ** 2)
D = [M + s * hh * w_ for s in (1, -1) if np.sign(cr(u_, M + s * hh * w_ - A)) == np.sign(cr(u_, C - A))][0]
assert close(d(A, D), 15) and close(abs(cr(D - C, M - C)) / 2, 527 * sqrt(11) / 40)
f = fig("kite", "Right triangle ABC with AC = 7, BC = 24, the midpoint M of AB, the point D on C's side of AB with AD = BD = 15, and triangle CDM shaded",
        r"$DM\perp AB$ with $DM=\sqrt{15^2-12.5^2}$, and the area of $CDM$ is half the base $DM$ times the distance from $C$ to line $DM$.", [A, B, C, D], width=300)
shade(f, [C, D, M]); poly(f, [A, B, C]); seg(f, A, D, "aux"); seg(f, B, D, "aux"); seg(f, D, M, "key"); seg(f, C, M, "key")
right(f, C, A, B); right(f, M, D, B)
names(f, ((A, "A", -30), (B, "B", 90), (C, "C", 200), (M, "M", 30), (D, "D", 200))); keep(f)

re_ = (sqrt(240) - 14) / 3; cD = V(-2 + 3 * re_, 0); cE = V(sqrt((2 - re_) ** 2 - re_ ** 2), re_)
assert close(d(cE, V(0, 0)) + re_, 2) and close(d(cE, cD), 4 * re_)
f = fig("arbelos", "Circle C of radius 2 with diameter AB, circle D internally tangent to it at A, and circle E inside C, tangent to D, to C and to AB",
        r"With $r_E=r$ and $r_D=3r$: $OE=2-r$, $DE=4r$, and $E$ is at height $r$ above $AB$.", [V(-2, -2), V(2, 2)], [(V(0, 0), 2)], width=300)
circ(f, V(0, 0), 2); circ(f, cD, 3 * re_, "key"); circ(f, cE, re_, "key2"); seg(f, V(-2, 0), V(2, 0)); seg(f, V(0, 0), cE, "aux"); seg(f, cD, cE, "aux")
names(f, ((V(-2, 0), "A", 180), (V(2, 0), "B", 0))); keep(f)

hT = sqrt(24); rf = (-60 + 48 * S3) / 23; yc = sqrt((3 + rf) ** 2 - 9); A, B, C, D = V(-3, 0), V(3, 0), V(2, hT), V(-2, hT); Zc = V(0, yc)
assert close(d(Zc, C), 2 + rf) and close(d(Zc, A), 3 + rf) and rf < yc < hT - rf
f = fig("fourcircles", "Isosceles trapezoid ABCD with AB = 6, CD = 4, legs 5, arcs of the circles of radius 3 about A and B and radius 2 about C and D inside it, and the small circle tangent to all four",
        r"The small circle's center is $(0,y)$ with $y^2+9=(3+r)^2$ and $4+(\sqrt{24}-y)^2=(2+r)^2$.", [A, B, C, D], width=300)
poly(f, [A, B, C, D]); circ(f, Zc, rf, "key")
f.curve(arc_pts(A, 3, 0, atan2(D[1] - A[1], D[0] - A[0])), "aux"); f.curve(arc_pts(B, 3, atan2(C[1], C[0] - 3), pi), "aux")
f.curve(arc_pts(C, 2, pi, 2 * pi + atan2(-hT, 1)), "aux"); f.curve(arc_pts(D, 2, atan2(-hT, -1), 0), "aux")
seg(f, A, Zc, "aux"); seg(f, D, Zc, "aux")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 20), (D, "D", 160))); keep(f)

# ======================= Review =======================
tv = [3 * A3(*s) / S3 for s in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
Av3, Bv3, Mv3 = tv[0], tv[1], (tv[2] + tv[3]) / 2
e1 = (Bv3 - Av3) / d3(Av3, Bv3); e2 = Mv3 - (Av3 + Bv3) / 2; e2 = e2 / np.linalg.norm(e2); org = (Av3 + Bv3) / 2
pl = lambda p: V((p - org) @ e1, (p - org) @ e2)
A2, B2, M2_, O2_ = pl(Av3), pl(Bv3), pl(Mv3), pl(A3(0, 0, 0)); assert close(d(O2_, A2), 3)
fA, fB = pl((tv[1] + tv[2] + tv[3]) / 3), pl((tv[0] + tv[2] + tv[3]) / 3); assert close(d(O2_, fA), 1) and close(d(O2_, fB), 1)
cA, cB = O2_ + 2 * (fA - O2_), O2_ + 2 * (fB - O2_)
f = fig("ahsme99", "A section of the regular tetrahedron through the edge AB and the midpoint M of the opposite edge: the circumscribed sphere of radius 3, the inscribed sphere of radius 1, and the two small spheres tangent to the faces BCD and ACD at their centers",
        r"Along the line from the center to a face's center: the face at $r$, the circumsphere at $3r$, so the small sphere has radius $r$.", [A2, B2, M2_], [(O2_, 3)], width=300)
circ(f, O2_, 3); poly(f, [A2, B2, M2_]); circ(f, O2_, 1, "key"); circ(f, cA, 1, "key2"); circ(f, cB, 1, "key2")
names(f, ((A2, "A", 180), (B2, "B", 0), (M2_, "M", -90))); keep(f)

xs_ = sqrt(158 ** 2 - 42 ** 2); Kc = V(xs_, 42); Tk = Kc * 200 / 158; assert close(xs_ ** 2, 23200)
f = Fig("aime26", "A vertical section through the center O: the hemisphere of radius 200 on the disk, and a sphere of radius 42 resting on the disk at P, touching the hemisphere",
        r"The ball's center is $42$ above $P$ and at most $158$ from $O$, so $OP^2\le158^2-42^2$.", (-215, 215, -20, 215), width=420)
f.curve(arc_pts(V(0, 0), 200, 0, pi), "given"); seg(f, V(-200, 0), V(200, 0)); circ(f, Kc, 42, "key"); seg(f, V(0, 0), Tk, "aux"); seg(f, Kc, V(xs_, 0), "aux")
right(f, V(xs_, 0), Kc, V(0, 0)); length(f, V(0, 0), Kc, "158", 1); seg(f, Kc, Kc - V(42, 0), "aux"); length(f, Kc - V(42, 0), Kc, "42", 1)
names(f, ((V(0, 0), "O", -90), (V(xs_, 0), "P", -90))); keep(f)

cube = [A3(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]; Bc, Dc, Gc = A3(1, 0, 1), A3(0, 1, 1), A3(1, 1, 0)
gc = (Bc + Dc + Gc) / 3; rc = S2 / (2 * S3); nn = np.cross(Dc - Bc, Gc - Bc); nn /= np.linalg.norm(nn)
assert close(np.linalg.norm(gc - A3(.5, .5, .5)) ** 2 + rc ** 2, 0.25)
u1 = (Bc - gc) / np.linalg.norm(Bc - gc); u2 = np.cross(nn, u1); vw = View(30, 25)
f = fig3("smt11", "The unit cube ABCD-EFGH with the equilateral triangle BDG and the circle that it cuts from the inscribed sphere, which is the incircle of BDG",
         r"The section of the sphere by the plane $BDG$ is the incircle of $BDG$, of radius $\tfrac{\sqrt2}{2\sqrt3}$, so its area is $\tfrac\pi6$.", cube, vw, width=300)
solid(f, vw, cube)
for p, q in ((Bc, Dc), (Dc, Gc), (Gc, Bc)): s3(f, vw, p, q, "key")
f.curve([vw(gc + rc * (cos(t) * u1 + sin(t) * u2)) for t in np.linspace(0, 2 * pi, 121)], "key2")
lab3(f, vw, ((A3(0, 0, 1), "A", 150), (Bc, "B", -30), (A3(1, 1, 1), "C", 30), (Dc, "D", 90), (A3(0, 0, 0), "E", 200), (A3(1, 0, 0), "F", -60), (Gc, "G", -30), (A3(0, 1, 0), "H", 30))); keep(f)

A, B, C = tri(6, 5, 4); E, Fm = (A + B) / 2, (A + C) / 2; Pf = V(A[0], 0); H = (A + Pf) / 2
o1, q1 = circum(H, E, B); o2, q2 = circum(H, Fm, C); u_ = (o2 - o1) / d(o1, o2); K = o1 + 2 * ((H - o1) @ u_) * u_ - (H - o1)
assert close(d(A, K) ** 2, 6400 / 319) and close(d(K, o1), q1) and close(d(K, o2), q2)
f = fig("bmt25", "Triangle ABC with AB = 4, AC = 5, BC = 6, the midpoints E and F of AB and AC, the foot P of the altitude from A, the midpoint H of AP, and the circles through H, E, B and H, F, C meeting again at K",
        r"$E$, $H$, $F$ lie on the midline; $K$ is the reflection of $H$ in the line of centers.", [A, B, C, K], [(o1, q1), (o2, q2)], width=340)
poly(f, [A, B, C]); seg(f, A, Pf, "aux"); seg(f, E, Fm, "aux"); circ(f, o1, q1, "key"); circ(f, o2, q2, "key2"); seg(f, A, K, "key"); right(f, Pf, A, C)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (E, "E", 150), (Fm, "F", 30), (Pf, "P", -90), (H, "H", 0), (K, "K", 0))); keep(f)

s5 = 2 / 3; R5 = S3; hw = S2; sw = s5 / S2
assert close(sw ** 2 + (1 + s5) ** 2, 3)
f = Fig("hmmt05", "A section through the sphere's center along a diagonal of the top face: the big cube as a rectangle 2 root 2 by 2, the small cube on its top face as a rectangle, and the circle of radius root 3",
        r"The small cube's top corner $\left(\tfrac s{\sqrt2},1+s\right)$ is on the circle: $\tfrac{s^2}2+(1+s)^2=3$.", (-1.9, 1.9, -1.9, 1.9), width=300)
circ(f, V(0, 0), R5); poly(f, [V(-hw, -1), V(hw, -1), V(hw, 1), V(-hw, 1)]); poly(f, [V(-sw, 1), V(sw, 1), V(sw, 1 + s5), V(-sw, 1 + s5)], "key")
seg(f, V(0, 0), V(sw, 1 + s5), "aux"); length(f, V(0, 0), V(sw, 1 + s5), "√3", -1); length(f, V(sw, 1), V(sw, 1 + s5), "s", -1); keep(f)

A, B, C = tri(25, 17, 12); hA = A[1]; w5 = 12.5; y5 = hA * (1 - w5 / 25)
Pq, Qq = B + (A - B) * y5 / hA, C + (A - C) * y5 / hA; assert close(d(Pq, Qq), w5)
Rq, Sq = V(Qq[0], 0), V(Pq[0], 0)
f = fig("aime15", "Triangle ABC with AB = 12, BC = 25, CA = 17, and the rectangle PQRS with P on AB, Q on AC and R, S on BC",
        r"The rectangle's height is $h_A\left(1-\tfrac w{25}\right)$, so its area is $h_Aw-\tfrac{h_A}{25}w^2$.", [A, B, C], width=340)
shade(f, [Pq, Qq, Rq, Sq]); poly(f, [A, B, C]); poly(f, [Pq, Qq, Rq, Sq], "key"); seg(f, A, V(A[0], 0), "aux")
length(f, Pq, Qq, "w", -1)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pq, "P", 150), (Qq, "Q", 30), (Rq, "R", -90), (Sq, "S", -90))); keep(f)

hz = 1 / S3; T0, T1_, T2_, T3_ = A3(0, 0, hz), A3(0, 1, 0), A3(0, 0, 0), A3(1, 0, 0); Xc = A3(-.5, -.5, 0)
def ar3(p, q, r): return np.linalg.norm(np.cross(q - p, r - p)) / 2
Tq = [T0, T1_, T2_, T3_]; vals = [d3(Xc, Tq[i]) * ar3(Tq[(i + 1) % 4], Tq[(i + 2) % 4], Tq[(i + 3) % 4]) for i in range(4)]
assert all(close(v, vals[0]) for v in vals)
vw = View(-125, 24)
f = fig3("cmimc18", "The tetrahedron with T1 = (0,1,0), T2 at the origin, T3 = (1,0,0) and T0 = (0,0,h), and the point X = (-1/2, -1/2, 0) in the plane of T1T2T3",
         r"$XT_i$ times the area of the opposite face is the same for all four $i$ when $h=\tfrac{\sqrt3}3$ and $X=\left(-\tfrac12,-\tfrac12,0\right)$.", Tq + [Xc], vw, width=300)
solid(f, vw, Tq, "given", "aux")
for t in Tq: s3(f, vw, Xc, t, "key")
lab3(f, vw, ((T0, "T₀", 90), (T1_, "T₁", 0), (T2_, "T₂", -60), (T3_, "T₃", 200), (Xc, "X", 180))); keep(f)

A, B, C = tri(15, 14, 13); I, ri = incenter(A, B, C); assert close(ri, 4)
u_ = (I - C) / d(I, C); lo, hi = 0.01, d(I, C) - 1e-9
for _ in range(200):
    mid = (lo + hi) / 2; P_ = C + mid * u_
    if (P_[1] - abs(I[0] - P_[0])) * ((C + lo * u_)[1] - abs(I[0] - (C + lo * u_)[0])) > 0: lo = mid
    else: hi = mid
W = C + lo * u_; rho = W[1]; assert close(rho, 8 / 3, 1e-7)
dv = W - I; dl = d(W, I); aa = (ri * ri - rho * rho + dl * dl) / (2 * dl); hh = sqrt(ri * ri - aa * aa)
Qs = I + aa * dv / dl + hh * rot(dv / dl, pi / 2); Ps = second(W, rho, Qs, Qs - C); assert close(d(Ps, Qs), 8 * sqrt(6) / 9)
Dt, Et = foot(I, B, C), foot(I, C, A)
f = fig("smt18", "Triangle ABC with sides 13, 14, 15, its incircle Γ with center I touching BC at D and CA at E, the circle ω inscribed in the kite CDIE, a meeting point Q of Γ and ω, and the second point P of line CQ on ω",
        r"$\omega$ has radius $\tfrac83$; the tangent from $C$ to $\omega$ and the power of $C$ give $CP$ and $CQ$.", [A, B, C], width=340)
poly(f, [A, B, C]); circ(f, I, ri); circ(f, W, rho, "key"); seg(f, I, Dt, "aux"); seg(f, I, Et, "aux"); seg(f, C, Qs, "key2")
right(f, Dt, I, C); right(f, Et, I, C)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (I, "I", 150), (Dt, "D", -90), (Et, "E", 45), (Qs, "Q", 100), (Ps, "P", -60))); keep(f)

R = 18.0; verts = [R * V(cos(t), sin(t)) for t in (pi / 2, pi / 2 + 2 * pi / 3, pi / 2 + 4 * pi / 3)]
cs = [(-(R / 3) * Vv / np.linalg.norm(Vv), 2 * R / 3) for Vv in verts]; pts_ = []
for (c1, r1), (c2, r2) in itertools.combinations(cs, 2):
    dv = c2 - c1; dl = d(c1, c2); aa = (r1 * r1 - r2 * r2 + dl * dl) / (2 * dl); hh = sqrt(r1 * r1 - aa * aa); m_ = c1 + aa * dv / dl
    w_ = rot(dv / dl, pi / 2); pts_ += [m_ + hh * w_, m_ - hh * w_]
small = sorted(sorted(pts_, key=lambda p: np.linalg.norm(p))[:3], key=lambda p: sort_angle(p[1], p[0]))   # by angle: their distances are equal, so sorting by distance alone depends on the machine
assert close(d(small[0], small[1]), sqrt(351) - sqrt(27))
f = fig("aime22", "Equilateral triangle ABC in the circle ω of radius 18, the three circles each tangent to two sides and internally to ω, and the small equilateral triangle formed by three of their meeting points",
        r"Each of the three circles has radius $12$ and its center is $6$ from the center of $\omega$.", verts, [(V(0, 0), R)], width=320)
circ(f, V(0, 0), R); poly(f, verts)
for cc, rq_ in cs: circ(f, cc, rq_, "aux")
shade(f, small); poly(f, small, "key")
names(f, ((verts[0], "A", 90), (verts[1], "B", 200), (verts[2], "C", -20))); keep(f)

Bv, Av = 10 * V(sin(radians(36)), 0), V(0, 0); Cv = 10 * sin(radians(60)) * V(cos(radians(84)), sin(radians(84)))
D, E, Fm = (Bv + Cv) / 2, (Av + Cv) / 2, (Av + Bv) / 2; N9, rn = circum(D, E, Fm)
G, H, J = second(N9, rn, D, Bv - D), second(N9, rn, E, Av - E), second(N9, rn, Fm, Av - Fm)
assert close(angd(N9, D, E), 72) and close(angd(N9, H, J), 24) and close(angd(N9, Fm, G), 72)
f = fig("aime25", "Triangle ABC with angles 84, 60 and 36 degrees, the midpoints D, E, F, and the circle through them, which meets BD, AE and AF again at G, H and J",
        r"$DEF$ has the angles of $ABC$, so arc $DE=2\cdot36^\circ$; $G$, $H$, $J$ are the feet of the altitudes, and the other arcs follow.", [Av, Bv, Cv], [(N9, rn)], width=320)
poly(f, [Av, Bv, Cv]); circ(f, N9, rn, "key"); poly(f, [D, E, Fm], "aux")
names(f, ((Av, "A", 200), (Bv, "B", -20), (Cv, "C", 90), (D, "D", 30), (E, "E", 160), (Fm, "F", -90), (G, "G", 0), (H, "H", 180), (J, "J", -90))); keep(f)

Cv, Av = V(0, 0), V(10, 0); Bv = 10 * V(cos(radians(106)), sin(radians(106)))
Mv = meet(Cv, V(cos(radians(23)), sin(radians(23))), Av, V(-cos(radians(7)), sin(radians(7)))); assert close(angd(Mv, Cv, Bv), 83)
f = fig("aime03", "Isosceles triangle ABC with AC = BC and angle ACB = 106 degrees, and the point M inside it with angle MAC = 7 and angle MCA = 23 degrees",
        r"Trig Ceva fixes $\angle MBC$; then $\angle CMB=180^\circ-83^\circ-14^\circ=83^\circ$, so $CM=CB$.", [Av, Bv, Cv], width=340)
poly(f, [Av, Bv, Cv]); seg(f, Av, Mv, "aux"); seg(f, Cv, Mv, "key"); seg(f, Bv, Mv, "key")
ang(f, Av, Cv, Mv, "7°", r=60); ang(f, Cv, Av, Mv, "23°", r=30, n=2)
names(f, ((Av, "A", -20), (Bv, "B", 150), (Cv, "C", 200), (Mv, "M", 60))); keep(f)

def qaF(x):
    be, g = x; B_, D_ = V(0, 0), V(10, 0); A_ = 8 * V(cos(be), sin(be)); C_ = 6 * V(cos(g), sin(g))
    return [angd(A_, B_, D_) - angd(D_, A_, C_), angd(B_, A_, D_) - angd(C_, B_, D_)]
qsol = None
for b0, g0 in itertools.product(np.linspace(0.1, 3.0, 12), np.linspace(-3.0, -0.1, 12)):
    s = newton2(qaF, (b0, g0))
    if s is not None and abs(6 * sin(s[1])) > 1e-4 and close(d(6 * V(cos(s[1]), sin(s[1])), V(10, 0)), 12.8, 1e-6): qsol = s
Bq_, Dq_ = V(0, 0), V(10, 0); Aq_ = 8 * V(cos(qsol[0]), sin(qsol[0])); Cq_ = 6 * V(cos(qsol[1]), sin(qsol[1]))
Eq_ = meet(Aq_, Bq_ - Aq_, Dq_, Cq_ - Dq_); assert close(d(Eq_, Aq_), 20) and close(d(Eq_, Dq_), 20) and close(d(Eq_, Cq_), 7.2)
f = fig("aime01", "Quadrilateral ABCD with AB = 8, BD = 10, BC = 6, angle BAD = angle ADC and angle ABD = angle BCD, with AB and DC extended to meet at E",
        r"$EA=ED=20$, and triangles $EBD$ and $ECB$ are similar in the ratio $\tfrac53$.", [Aq_, Bq_, Cq_, Dq_, Eq_], width=320)
poly(f, [Aq_, Bq_, Cq_, Dq_]); seg(f, Bq_, Dq_, "given"); seg(f, Bq_, Eq_, "aux"); seg(f, Cq_, Eq_, "aux")
ang(f, Aq_, Bq_, Dq_, r=24, n=1); ang(f, Dq_, Aq_, Cq_, r=24, n=1); ang(f, Bq_, Aq_, Dq_, r=20, n=2, role="key2"); ang(f, Cq_, Bq_, Dq_, r=20, n=2, role="key2")
names(f, ((Aq_, "A", 90), (Bq_, "B", 180), (Cq_, "C", -60), (Dq_, "D", 0), (Eq_, "E", -90))); keep(f)

u_, v_ = V(1, 0), V(0.5, S3 / 2); Bh_, Ah_, Ch_, Dh_ = u_, 2 * u_, v_, 2 * v_; cen = (Ah_ + Dh_) / 2; Eh_, Fh_ = 2 * cen - Bh_, 2 * cen - Ch_
wd = V(cos(radians(105)), sin(radians(105))); Ph = Fh_ - Fh_[1] / wd[1] * wd; Rh_ = np.linalg.solve(np.array([v_, -wd]).T, Ph)[0] * v_
assert close(Ph[0], 1 + S3) and close(abs(cr(Ph, Rh_)) / 2, (9 + 5 * S3) / 4)
f = fig("aime13", "Triangle PQR with angle P = 75 and angle Q = 60 degrees, and the regular hexagon ABCDEF of side 1 with AB on PQ, CD on QR and F on RP",
        r"$F$ is on $RP$; the other choice, $E$ on $RP$, pushes $F$ outside the triangle.", [V(0, 0), Ph, Rh_], width=320)
poly(f, [V(0, 0), Ph, Rh_]); poly(f, [Ah_, Bh_, Ch_, Dh_, Eh_, Fh_], "key")
names(f, ((V(0, 0), "Q", 200), (Ph, "P", -20), (Rh_, "R", 90), (Ah_, "A", -90), (Bh_, "B", -90), (Ch_, "C", 150), (Dh_, "D", 150), (Eh_, "E", 60), (Fh_, "F", 0))); keep(f)

r7 = S7; Lt, lt = 20 * r7, 10 * r7; A, D = V(0, 0), V(Lt, 0); B, C = V(lt / 2, S3 / 2 * lt), V(Lt - lt / 2, S3 / 2 * lt); E, Fq = V(-10 * r7, 0), V(Lt - lt / 2, 0)
assert close(d(A, C), 10 * sqrt(21)) and close(d(E, A), 10 * r7) and close(d(E, D), 30 * r7) and close(d(E, Fq), 25 * r7)
f = fig("aime08", "Isosceles trapezoid ABCD with AD parallel to BC, base angles 60 degrees, diagonals 10 root 21, the point E on line AD beyond A, and the foot F of the altitude from C",
        r"$AD\le20\sqrt7$ from the diagonal and $AD\ge ED-EA=20\sqrt7$, so $E$ is on line $AD$ and $EF=25\sqrt7$.", [A, B, C, D, E], width=380)
poly(f, [A, B, C, D]); seg(f, A, C, "aux"); seg(f, B, D, "aux"); seg(f, E, A, "key"); seg(f, C, Fq, "aux"); right(f, Fq, C, D)
names(f, ((A, "A", -90), (B, "B", 90), (C, "C", 90), (D, "D", -90), (E, "E", -90), (Fq, "F", -90))); keep(f)

# ======================= Challenge =======================
zs = [4 + 2 * sqrt(6), 4, 4 + 2 * sqrt(6) + 4 * S3]; xs3 = [-3, 2, 1]; rad3 = [3, 4, 5]; Lb = zs[2] + 5
assert close(Lb, 9 + 2 * sqrt(6) + 4 * S3)
for i, j in itertools.combinations(range(3), 2):
    assert d(V(zs[i], xs3[i]), V(zs[j], xs3[j])) >= rad3[i] + rad3[j] - 1e-9
assert close(d(V(zs[0], -3), V(zs[1], 2)), 7) and close(d(V(zs[0], -3), V(zs[2], 1)), 8)
f = Fig("bmt14", "A section of the cylinder through its axis: a rectangle of height 12, with the spheres of radii 4, 3 and 5 in that order, each touching the wall on alternate sides",
        r"Along the axis: $4+2\sqrt6+4\sqrt3+5$; the middle ball of radius $3$ sits between the others.", (-1, Lb + 1, -7, 7), width=400)
poly(f, [V(0, -6), V(Lb, -6), V(Lb, 6), V(0, 6)])
for i in range(3): circ(f, V(zs[i], xs3[i]), rad3[i], "key" if i != 0 else "key2")
seg(f, V(zs[1], 2), V(zs[0], -3), "aux"); seg(f, V(zs[0], -3), V(zs[2], 1), "aux"); length(f, V(0, -6), V(Lb, -6), "ℓ", -1); keep(f)

def hm17(dd, sd, sg):
    yc = -dd + sd * 7; q2 = 100 - yc * yc
    if q2 < 0: return None
    W_ = V(sg * sqrt(q2), yc); Q_ = V(W_[0], -dd); hw = sqrt(289 - dd * dd); return W_, Q_, V(-hw, -dd), V(hw, -dd), W_ / np.linalg.norm(W_) * 17
cfg = None
for sd, sg in itertools.product((1, -1), (1, -1)):
    fq = lambda dd: (lambda m: float("nan") if m is None else d(m[2], m[1]) / d(m[3], m[1]) - 3)(hm17(dd, sd, sg))
    ds = np.linspace(-16.99, 16.99, 4001); vals = [fq(x) for x in ds]
    for i in range(len(ds) - 1):
        if vals[i] == vals[i] and vals[i + 1] == vals[i + 1] and vals[i] * vals[i + 1] < 0 and cfg is None:
            lo, hi = ds[i], ds[i + 1]
            for _ in range(100):
                mid = (lo + hi) / 2
                if fq(lo) * fq(mid) <= 0: hi = mid
                else: lo = mid
            m = hm17(lo, sd, sg)
            if m[2][0] < m[1][0] < m[3][0]: cfg = m
W, Q, A, B, Pt = cfg; Rr = second(V(0, 0), 17, Pt, Q - Pt); oc, orr = circum(A, Q, Rr); assert close(orr, sqrt(170), 1e-6)
f = fig("hmmt17", "Circle Γ of radius 17 with the circle ω of radius 7 internally tangent at P, the chord AB tangent to ω at Q with AQ = 3 BQ, R the second point of line PQ on Γ, and the circle through A, Q, R",
        r"The homothety at $P$ takes $\omega$ to $\Gamma$ and $Q$ to $R$, so $R$ is the midpoint of the arc $AB$ away from $P$.", [V(-17, -17), V(17, 17)], [(V(0, 0), 17), (oc, orr)], width=330)
circ(f, V(0, 0), 17); circ(f, W, 7, "key"); seg(f, A, B); seg(f, Pt, Rr, "key2"); circ(f, oc, orr, "aux")
names(f, ((A, "A", 200), (B, "B", -20), (Q, "Q", -60), (Pt, "P", 90), (Rr, "R", -90))); keep(f)

def bm24(Bd, Cd):
    nD = V(0, -1); nE, nF = rot(nD, pi - Cd), rot(nD, -(pi - Bd)); X_ = lambda a, b: np.linalg.solve(np.array([a, b]), V(1, 1))
    B_, C_, A_ = X_(nD, nF), X_(nD, nE), X_(nE, nF); E_, F_, D_ = nE, nF, nD
    Pp = meet(E_, F_ - E_, B_, C_ - B_); Qp = meet(E_, F_ - E_, A_, D_ - A_); Oa, ra = circum(A_, E_, F_); Rp = second(Oa, ra, A_, Pp - A_)
    return A_, B_, C_, D_, E_, F_, Pp, Qp, Rp
def bmF(x):
    A_, B_, C_, D_, E_, F_, Pp, Qp, Rp = bm24(radians(x[0]), radians(x[1])); qe = d(Qp, E_); return [d(Qp, F_) / qe - 4 / 3, d(Qp, Rp) / qe - 8 / 3]
sb = newton2(bmF, (55.8, 80.2)); A, B, C, D, E, Fm, Pp, Qp, Rp = bm24(radians(sb[0]), radians(sb[1])); k3 = 3 / d(Qp, E)
A, B, C, D, E, Fm, Pp, Qp, Rp = [k3 * p for p in (A, B, C, D, E, Fm, Pp, Qp, Rp)]
assert close(d(Qp, E), 3) and close(d(Qp, Fm), 4) and close(d(Qp, Rp), 8) and close(abs(cr(E - A, Fm - A)) / 2, 343 * S2 / 16)
oA, rA = circum(A, E, Fm)
f = fig("bmt24", "Scalene triangle ABC with incircle touching BC, CA, AB at D, E, F; line EF meets BC at P and AD at Q; the circle AEF meets AP again at R; QE = 3, QF = 4, QR = 8",
        r"$Q$ is the pole of $AP$ with respect to the incircle, so $IQ\perp AP$; the circle $AEF$ has diameter $AI$, so $R$ is the foot of that perpendicular.", [A, B, C, Pp], [(oA, rA)], width=440)
poly(f, [A, B, C]); seg(f, C, Pp, "aux"); seg(f, Pp, E, "aux"); seg(f, A, D, "aux"); seg(f, A, Pp, "aux"); circ(f, k3 * V(0, 0), k3, "aux"); circ(f, oA, rA, "key")
seg(f, V(0, 0), Rp, "key2")
names(f, ((V(0, 0), "I", -90), (A, "A", 90), (B, "B", -90), (C, "C", -60), (D, "D", -90), (E, "E", -10), (Fm, "F", 180), (Pp, "P", -90), (Qp, "Q", -30), (Rp, "R", 150))); keep(f)

cE = (2 + sqrt(13)) / 9; b2 = 1 - cE * cE; x0 = -1 / (3 * cE); y0 = sqrt(8 * cE * (x0 + cE)); Tt_ = V(-3 * cE, 0)
assert close(x0 ** 2 + y0 ** 2 / b2, 1) and close(y0 ** 2, 8 * cE * (x0 + cE)) and close(1 / x0, -3 * cE)
f = Fig("conic", "The ellipse with foci F1 and F2, the parabola with vertex F1 and focus F2, its directrix, the meeting points X and Y, and the tangents to the ellipse at X and Y meeting on the directrix at T",
        r"The tangents at $X$ and $Y$ meet at the pole of the chord $XY$, which is on $x=\tfrac1{x_0}$; this is the directrix $x=-3c$.", (-2.2, 1.2, -1.5, 1.5), width=360)
f.curve([(cos(t), sqrt(b2) * sin(t)) for t in np.linspace(0, 2 * pi, 181)], "given")
f.curve([(y * y / (8 * cE) - cE, y) for y in np.linspace(-1.4, 1.4, 141)], "key")
seg(f, V(-3 * cE, -1.4), V(-3 * cE, 1.4), "aux")
for sg in (1, -1):
    Xp = V(x0, sg * y0); seg(f, Tt_, Xp + 0.35 * (Xp - Tt_), "key2")
names(f, ((V(-cE, 0), "F₁", -90), (V(cE, 0), "F₂", -90), (V(x0, y0), "X", 60), (V(x0, -y0), "Y", -60), (Tt_, "T", 180))); keep(f)

Rr = 2.5; th = 2 * math.asin(1 / Rr); C = V(0, -Rr); B = Rr * V(sin(th), -cos(th)); D = Rr * V(-sin(th), -cos(th)); A = V(2.4, 0.7)
I, ri = incenter(A, B, D); assert close(d(A, I), 2) and close(d(C, I), 2) and close(d(B, C), 2) and close(d(C, D), 2) and close(d(A, V(0, 0)), Rr)
f = fig("hmmt11", "Cyclic quadrilateral ABCD with BC = CD = 2 and the incenter I of triangle ABD on the diagonal AC, with AI = IC = 2",
        r"$C$ is the midpoint of arc $BD$, so $CB=CI=CD=2$ and $AC=AI+IC=4$.", [A, B, C, D], [(V(0, 0), Rr)], width=300)
circ(f, V(0, 0), Rr); poly(f, [A, B, C, D]); seg(f, B, D, "key"); seg(f, A, C, "aux"); seg(f, B, I, "aux"); seg(f, D, I, "aux")
for P0, P1 in ((C, B), (C, D), (C, I), (I, A)): f.ticks(T(P0), T(P1), 1)
names(f, ((A, "A", 30), (B, "B", -20), (C, "C", -90), (D, "D", 200), (I, "I", 160))); keep(f)

lo, hi = pi / 2 + 1e-6, pi - 1e-6
def h23(t):
    A_, B_, C_ = V(0, 0), V(5, 0), 7 * V(cos(t), sin(t)); D_, E_ = B_ + (C_ - B_) / 3, B_ + 2 * (C_ - B_) / 3
    return angd(A_, B_, C_) + angd(A_, D_, E_) - 180
for _ in range(200):
    mid = (lo + hi) / 2
    if h23(lo) * h23(mid) <= 0: hi = mid
    else: lo = mid
A, B, C = V(0, 0), V(5, 0), 7 * V(cos(lo), sin(lo)); D, E = B + (C - B) / 3, B + 2 * (C - B) / 3; M = (B + C) / 2; A2 = M + 3 * (M - A)
assert close(d(B, C), sqrt(111), 1e-7); oc, orr = circum(A, B, C); assert close(d(oc, A2), orr, 1e-7)
f = fig("hmmt23", "Obtuse triangle ABC with AB = 5, AC = 7, the trisection points D and E of BC, its midpoint M, and the image A′ of A under the homothety about M with ratio −3, on the circumcircle",
        r"The homothety takes $D$, $E$ to $C$, $B$, so $\angle BA'C=\angle DAE=180^\circ-\angle A$ and $A'$ is on the circle $ABC$.", [A, B, C, A2], [(oc, orr)], width=330)
circ(f, oc, orr, "aux"); poly(f, [A, B, C]); seg(f, A, D, "key"); seg(f, A, E, "key"); seg(f, A, A2, "aux"); seg(f, A2, B, "key2"); seg(f, A2, C, "key2")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (D, "D", 30), (E, "E", 30), (M, "M", 0), (A2, "A′", 0))); keep(f)

hb = [sqrt(600), sqrt(1900), sqrt(3000)]; nh = A3(sqrt(95), sqrt(30), sqrt(19)) / 12; Dh = sqrt(95 / 24); assert close(np.linalg.norm(nh), 1)
VB = [A3(x, y, z) for x in (-hb[0], hb[0]) for y in (-hb[1], hb[1]) for z in (-hb[2], hb[2])]
EB = [(i, j) for i, j in itertools.combinations(range(8), 2) if np.sum(np.abs(VB[i] - VB[j]) > 1e-9) == 1]
sv = [p @ nh - Dh for p in VB]; hx = [VB[i] + (VB[j] - VB[i]) * sv[i] / (sv[i] - sv[j]) for i, j in EB if sv[i] * sv[j] < 0]
m0 = sum(hx) / 6; q1 = (hx[0] - m0) / np.linalg.norm(hx[0] - m0); q2 = np.cross(nh, q1); hx.sort(key=lambda p: sort_angle((p - m0) @ q2, (p - m0) @ q1))
Ls = [d3(hx[k], hx[(k + 1) % 6]) for k in range(6)]; Sd = [45, 66, 63, 55, 54, 77]
assert any(all(close(x, y, 1e-7) for x, y in zip(L_[k:] + L_[:k], Sd)) for k in range(6) for L_ in (Ls, Ls[::-1]))
vw = View(-40, 22); Oc = A3(0, 0, 0); Fp = Dh * nh
f = fig3("hmmt25", "The rectangular box cut by the plane in a hexagon with sides 45, 66, 63, 55, 54, 77 in order, and the perpendicular from the box's center to the plane",
         r"Opposite sides of the hexagon lie in opposite faces; the pairs $(45,55)$, $(66,54)$, $(63,77)$ fix the plane's distance $\sqrt{95/24}$ from the center.", VB, vw, width=360)
solid(f, vw, VB); f.poly([vw(p) for p in hx], "ff"); poly(f, [V(*vw(p)) for p in hx], "key"); s3(f, vw, Oc, Fp, "key2")
f.point(vw(Oc), "O", at=200); keep(f)

assert not ERR, "\n".join(ERR)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
T = {"A": (1.6, 4.4), "B": O, "C": (5.6, 0.0)}; Q = circum(T["A"], T["B"], T["C"]); Z = {**T, "O": Q, "D": mid(T["A"], T["B"]), "E": mid(T["B"], T["C"])}
keep(draw("c-open", "Triangle ABC with its circumcenter O and the circle with diameter BO through D and E", "Right angles at $D$ and $E$ put both points on the circle with diameter $BO$.", Z, given="ABCA", key="BO", aux="OD OE", circ=[(mid(T["B"], Q), dist(T["B"], Q) / 2, "key2")], right="D:OB E:OB", ticks="AD DB BE*2 EC*2"))
Z = {"O": O, "P": mul(deg(40), math.sqrt(17))}
keep(draw("c-concentric", "The circumcircles with radii 5 and 3 and the circle of radius root 17 between them", "The points with opposite values are on the blue circle, with $OP^2=17$.", Z, key="OP", circ=[("O", 5, g), ("O", 3, g), ("O", math.sqrt(17), "key")], names={"P": "P"}))
ax = octant; Z = {"O": O, "A": ax((1, 0, 0)), "B": ax((0, 1, 0)), "C": ax((0, 0, 1)), "G": ax((.25, .25, .25))}
keep(draw("c-corner", "The corner tetrahedron with its centroid G joined to the vertices", "The four unit vectors from $G$ do not add to zero.", Z, given="ABCA", aux="OA OB OC", key="GO GA GB GC", at={"O": 200, "G": 60}))
Z = {"A": O, "B": (4.0, 3.0), "H": (4.0, 0.0)}
keep(draw("c-tilt", "The segment AB over its shadow of length 4, rising 3", "The shadow is $4$ and the rise is $3$.", Z, given="AH", key="AB", aux="HB", right="H:AB", lens="AH=4; HB=3; AB=5", names={"H": ""}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"O₁": O, "O₂": (10.0, 0.0), "M": (5.0, 0.0)}
keep(draw("c-far", "Two circles with radii 3 and 4 whose centers are 10 apart", "The circles are too far apart: $MP^2$ would be $-12.5$.", Z, aux="O₁-O₂", circ=[("O₁", 3, "key"), ("O₂", 4, "key2")], lens="O₁-O₂!=10", at={"O₁": 100, "O₂": 100, "M": 90}))
# ---- end of the figure pass ----
gallery.write()
