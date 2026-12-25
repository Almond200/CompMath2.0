"""Figures for geometry-3/G3.11, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_11.py [--check]

G3.11. Advanced solid geometry: reconstruction from distances, Gram determinants and feasibility,
opposite edges and sphere centers, face areas and dihedral angles, sections and Cavalieri, prismatoids,
packings, and ambiguous reconstruction. Solids are drawn in an orthographic view (so a sphere is a
circle): a face is in front when its outward normal points toward the viewer, and an edge with no
face in front is dashed."""
import cmath, itertools, math
from math import sqrt, cos, sin, radians, pi, atan2, acos, degrees
import numpy as np
from figlib import Fig, foot, sort_angle
from geometry3 import Gallery
def close(a, b, tol=1e-7): return abs(a - b) < tol

gallery = Gallery(11)
ERR = []
def keep(f):
    try: gallery.figs[f.name] = f.svg()
    except AssertionError as e: ERR.append(str(e))
S2, S3, S6 = sqrt(2), sqrt(3), sqrt(6)
def A3(*p): return np.array(p, float)
def d3(p, q): return float(np.linalg.norm(np.asarray(p, float) - np.asarray(q, float)))

class View:
    """Orthographic camera from azimuth az and elevation el (degrees)."""
    def __init__(self, az=-62, el=20):
        a, e = radians(az), radians(el)
        self.v = A3(cos(e) * cos(a), cos(e) * sin(a), sin(e))
        self.e1 = A3(-sin(a), cos(a), 0); self.e2 = np.cross(self.v, self.e1)
    def __call__(self, p): p = np.asarray(p, float); return (float(p @ self.e1), float(p @ self.e2))
def view_along(v, tilt=0.0):
    """A camera looking along -v (v points to the viewer), screen x horizontal when possible."""
    vw = View(); v = np.asarray(v, float) / np.linalg.norm(v); vw.v = v
    e1 = np.cross([0, 0, 1], v); e1 = e1 / np.linalg.norm(e1) if np.linalg.norm(e1) > 1e-9 else A3(1, 0, 0)
    e2 = np.cross(v, e1); c, s_ = cos(radians(tilt)), sin(radians(tilt))
    vw.e1, vw.e2 = c * e1 + s_ * e2, -s_ * e1 + c * e2; return vw
def fig3(name, title, caption, pts, view, width=360, m=0.22, crop=False):
    xy = [view(p) for p in pts]; xs = [p[0] for p in xy]; ys = [p[1] for p in xy]
    w = max(max(xs) - min(xs), max(ys) - min(ys)) * m + 0.4
    return Fig(name, title, caption, (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w), width=width, crop=crop)
def fig2(name, title, caption, pts, width=360, m=0.2):
    xs = [p.real for p in pts]; ys = [p.imag for p in pts]; w = max(max(xs) - min(xs), max(ys) - min(ys)) * m + 0.4
    return Fig(name, title, caption, (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w), width=width)
def hull_faces(P, eps=1e-9):
    """Faces of the convex hull: (indices in cyclic order, outward normal)."""
    P = [np.asarray(p, float) for p in P]; n = len(P); c = sum(P) / n; out = {}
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
def solid(f, view, P, skip=(), front="given", back="aux"):
    """Draw the edges of the hull of P: an edge of a face toward the viewer is solid, any other dashed."""
    edges = {}
    for cyc, nrm in hull_faces(P):
        vis = nrm @ view.v > 1e-9
        for a, b in zip(cyc, cyc[1:] + cyc[:1]):
            e = tuple(sorted((a, b))); edges[e] = edges.get(e, False) or vis
    for (a, b), vis in edges.items():
        if (a, b) in skip or (b, a) in skip: continue
        f.seg(view(P[a]), view(P[b]), front if vis else back)
    return edges
def s3(f, view, a, b, role="given"): f.seg(view(a), view(b), role)
def lab(f, view, items):
    for p, n, at in items: f.point(view(p), n, at=at)
def dot3(f, view, p): f.dot(view(p))
def shade3(f, view, pts, fill="ff"): f.poly([view(p) for p in pts], fill)
def ring(c, nrm, r, k=96, t0=0, t1=2 * pi):
    nrm = np.asarray(nrm, float) / np.linalg.norm(nrm); a = np.cross(nrm, [1, 0, 0] if abs(nrm[0]) < .9 else [0, 1, 0]); a /= np.linalg.norm(a); b = np.cross(nrm, a)
    return [np.asarray(c, float) + r * (cos(t) * a + sin(t) * b) for t in np.linspace(t0, t1, k + 1)]
def curve3(f, view, pts, role="given"): f.curve([view(p) for p in pts], role)
def sphere(f, view, c, r, role="given"): f.circle(view(c), r, role)
def len3(f, view, a, b, text, side=1): f.length(view(a), view(b), text, side=side)
def right3(f, view, v, a, b, size=0.18):
    """A right-angle mark at v between the directions to a and b, drawn in 3D and projected."""
    u = (np.asarray(a) - v) / d3(a, v) * size; w = (np.asarray(b) - v) / d3(b, v) * size
    s3(f, view, v + u, v + u + w, "given"); s3(f, view, v + w, v + u + w, "given")
# 2D helpers (complex numbers)
def P2(z): z = complex(z); return (z.real, z.imag)
def seg(f, a, b, role="given"): f.seg(P2(a), P2(b), role)
def poly(f, zs, role="given", closed=True):
    for k in range(len(zs) if closed else len(zs) - 1): seg(f, zs[k], zs[(k + 1) % len(zs)], role)
def names(f, pts):
    for z, n, a_ in pts: f.point(P2(z), n, at=a_)
def length(f, a, b, text, side=1): f.length(P2(a), P2(b), text, side=side)
def circ(f, c, r, role="given"): f.circle(P2(c), r, role)
def right(f, v, a, b): f.right(P2(v), P2(a), P2(b))
def shade(f, zs, fill="ff"): f.poly([P2(z) for z in zs], fill)
TET = [A3(1, 1, 1), A3(1, -1, -1), A3(-1, 1, -1), A3(-1, -1, 1)]

def place(ab, ac, ad, bc, bd, cd, sign=1):
    """Coordinates from the six distances: A at the origin, B on the x-axis, C in the xy-plane, D above."""
    uv = (ab**2 + ac**2 - bc**2) / 2; uw = (ab**2 + ad**2 - bd**2) / 2; vw = (ac**2 + ad**2 - cd**2) / 2
    B = A3(ab, 0, 0); cx = uv / ab; C = A3(cx, sqrt(ac**2 - cx**2), 0)
    dx = uw / ab; dy = (vw - cx * dx) / C[1]; D = A3(dx, dy, sign * sqrt(ad**2 - dx**2 - dy**2))
    return A3(0, 0, 0), B, C, D

# ---------- opening ----------
vw = View(-70, 18)
A, B = A3(0, 0, 0), A3(2, 0, 0); C = A3(1, -S3 * cos(radians(35)), S3 * sin(radians(35))); D = A3(1, S3 * cos(radians(70)), S3 * sin(radians(70)))
assert all(close(d3(p, q), 2) for p, q in ((A, B), (A, C), (B, C), (A, D), (B, D)))
f = fig3("open", "Two equilateral triangles ABC and ABD hinged along their common edge AB, with the segment CD between their free vertices",
         "$C$ and $D$ each turn on a circle of radius $\\tfrac{\\sqrt3}2$ around the hinge $AB$ (edges of length $1$ here drawn at scale $2$), so $CD$ can never reach $\\sqrt3$ while the tetrahedron is a solid.",
         [A, B, C, D, A3(1, 0, -0.3)], vw, width=320)
solid(f, vw, [A, B, C, D]); M = (A + B) / 2
s3(f, vw, M, C, "aux"); s3(f, vw, M, D, "aux"); s3(f, vw, C, D, "key")
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 170), (D, "D", 60))); keep(f)

# ---------- G3.11.1 ----------
A, B, C, D = A3(0, 0, 0), A3(4, 0, 0), A3(0, 3, 0), A3(1, 2, 2); D2 = A3(1, 2, -2)
assert close(d3(B, C), 5) and close(d3(B, D) ** 2, 17) and close(d3(C, D) ** 2, 6) and close(d3(A, D), 3)
vw = View(-62, 22)
f = fig3("recon", "Tetrahedron ABCD rebuilt from its six edges: B on the x-axis, C in the xy-plane, D above it, and the mirror position D' below, dashed",
         "Rebuilt from its distances: $B$ on an axis, $C$ in a plane, and $D$ from its projections $1$ and $2$ and its height $\\pm2$. The two choices $D$ and $D'$ are mirror images.",
         [A, B, C, D, D2], vw, width=330)
solid(f, vw, [A, B, C, D]); s3(f, vw, A, D2, "aux"); s3(f, vw, B, D2, "aux"); s3(f, vw, C, D2, "aux")
Dp = A3(1, 2, 0); s3(f, vw, D, D2, "key2"); dot3(f, vw, Dp)
lab(f, vw, ((A, "A", 200), (B, "B", -30), (C, "C", 20), (D, "D", 90), (D2, "D'", -90))); keep(f)

A, B, C, D = place(5, 3, 3, 4, 4, 12 / 5 * S2); H = A + (B - A) * 9 / 25
assert close(d3(C, H), 2.4) and close(d3(D, H), 2.4) and abs((C - H) @ (D - H)) < 1e-9
vw = View(-75, 25)
f = fig3("amc15", "Tetrahedron ABCD whose faces ABC and ABD are 3-4-5 right triangles on the common hypotenuse AB, with their altitudes from C and D meeting AB at the same point H at right angles to each other",
         "Both right triangles have their altitude foot at $H$, with $AH=\\tfrac95$ and altitudes $\\tfrac{12}5$. Since $CD=\\tfrac{12}5\\sqrt2$, the angle $CHD$ is right, so $D$ is $\\tfrac{12}5$ above the plane $ABC$.",
         [A, B, C, D], vw, width=340)
solid(f, vw, [A, B, C, D]); s3(f, vw, H, C, "key"); s3(f, vw, H, D, "key"); right3(f, vw, H, C, D, 0.35)
lab(f, vw, ((A, "A", 180), (B, "B", 0), (C, "C", -90), (D, "D", 90), (H, "H", -60))); keep(f)

A, B, C, D = place(41, 7, 18, 36, 27, 13)
M1, M2 = (A + B) / 2, (C + D) / 2; assert close(d3(M1, M2) ** 2, 137, 1e-7)
nv = np.cross(B - A, D - C); vw = view_along(nv if nv @ A3(0, 0, 1) >= 0 else -nv, 0)
f = fig3("aime89", "Tetrahedron ABCD with AB = 41 and CD = 13, and the segment joining the midpoints of AB and CD",
         "The midpoints are $\\tfrac12(A+B)$ and $\\tfrac12(C+D)$, so $4d^2=|C+D-A-B|^2$ expands into the six squared edges.",
         [A, B, C, D], vw, width=360)
solid(f, vw, [A, B, C, D]); s3(f, vw, M1, M2, "key"); dot3(f, vw, M1); dot3(f, vw, M2)
len3(f, vw, A, B, "41", -1); len3(f, vw, C, D, "13", 1)
lab(f, vw, ((A, "A", 180), (B, "B", 0), (C, "C", -90), (D, "D", 90))); keep(f)

R8 = 1 / sqrt(2 - S2); h8 = sqrt((1 + S2) / 2)
oct8 = [A3(R8 * cos(radians(45 * k)), R8 * sin(radians(45 * k)), 0) for k in range(8)]; Vx = A3(0, 0, h8)
assert close(d3(oct8[0], oct8[1]), 1) and abs((oct8[0] - Vx) @ (oct8[3] - Vx)) < 1e-12
vw = View(-80, 18)
f = fig3("amc24b", "Right pyramid on a regular octagon ABCDEFGH of side 1 with apex V, the edges VA and VD at a right angle",
         "With the center $O$ of the base as origin, $\\overrightarrow{VA}\\cdot\\overrightarrow{VD}=\\overrightarrow{OA}\\cdot\\overrightarrow{OD}+h^2$, and $\\angle AOD=135^\\circ$.",
         oct8 + [Vx], vw, width=360)
solid(f, vw, oct8 + [Vx]); s3(f, vw, Vx, oct8[0], "key"); s3(f, vw, Vx, oct8[3], "key"); s3(f, vw, A3(0, 0, 0), Vx, "aux")
s3(f, vw, A3(0, 0, 0), oct8[0], "aux"); s3(f, vw, A3(0, 0, 0), oct8[3], "aux")
lab(f, vw, ((oct8[0], "A", -30), (oct8[3], "D", 160), (Vx, "V", 90), (A3(0, 0, 0), "O", -100))); keep(f)

s_ = 1.0; Pp = A3(0.7, 1.35, 0.95)
cube = [A3(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
vw = View(-58, 22)
f = fig3("aime21", "A cube with vertex A, its neighbors B, C, D, the opposite vertex G, and a point P outside joined to all five",
         "With $A$ at the origin, $BP^2+CP^2+DP^2-GP^2=2\\,AP^2$, because the terms in the edge length cancel.",
         cube + [Pp], vw, width=320)
solid(f, vw, cube)
for q in (A3(1, 0, 0), A3(0, 1, 0), A3(0, 0, 1), A3(1, 1, 1)): s3(f, vw, Pp, q, "aux")
s3(f, vw, Pp, A3(0, 0, 0), "key")
lab(f, vw, ((A3(0, 0, 0), "A", 200), (A3(1, 0, 0), "B", -40), (A3(0, 1, 0), "C", 30), (A3(0, 0, 1), "D", 160), (A3(1, 1, 1), "G", 80), (Pp, "P", 20))); keep(f)

a_, b_, ap = 3.6, 8.8, (sqrt(133) - sqrt(61)) / 2
px = (ap * ap - 16 + a_ * a_) / (2 * a_); py = (ap * ap - 81 + b_ * b_) / (2 * b_); Pz = A3(px, py, sqrt(ap * ap - px * px - py * py))
Rb = [A3(0, 0, 0), A3(a_, 0, 0), A3(a_, b_, 0), A3(0, b_, 0)]
assert close(d3(Pz, Rb[1]), 4) and close(d3(Pz, Rb[3]), 9) and close(d3(Pz, Rb[0]) + d3(Pz, Rb[2]), sqrt(133))
vw = View(-50, 20)
f = fig3("smt25", "Pyramid PABCD on a rectangle ABCD, with the diagonals AC and BD of the base and the two angles APC and BPD at the apex",
         "For any point $P$, $PA^2+PC^2=PB^2+PD^2$, and the diagonals $AC$ and $BD$ are equal, so the two cosines have equal numerators.",
         Rb + [Pz], vw, width=340)
solid(f, vw, Rb + [Pz]); s3(f, vw, Rb[0], Rb[2], "aux"); s3(f, vw, Rb[1], Rb[3], "aux")
lab(f, vw, ((Rb[0], "A", 200), (Rb[1], "B", -40), (Rb[2], "C", 0), (Rb[3], "D", 150), (Pz, "P", 90))); keep(f)

Oc = A3(0, sqrt(11 / 4), sqrt(6)); Rr = sqrt(15)
bO, cO = sqrt(11 / 4), sqrt(6); ends = [(A3(-2.5, 0, 0), A3(2.5, 0, 0)), (A3(0, bO - 3, 0), A3(0, bO + 3, 0)), (A3(0, 0, cO - 3.5), A3(0, 0, cO + 3.5))]
for (p, q), L_ in zip(ends, (5, 6, 7)):
    mdp = (p + q) / 2; assert close(d3(Oc, p), Rr) and close(d3(Oc, q), Rr) and close(d3(p, q), L_)
vw = View(-60, 18)
f = fig3("pumac13", "A sphere with three pairwise perpendicular chords of lengths 5, 6 and 7 through a common point P",
         "With the chords on the axes through $P$, the center $O=(a,b,c)$ has $R^2-b^2-c^2=\\tfrac{25}4$ and its two partners, which give $R^2=15+2a^2$.",
         [Oc + A3(0, 0, Rr), Oc - A3(0, 0, Rr), Oc + Rr * vw.e1, Oc - Rr * vw.e1], vw, width=330, m=0.08)
sphere(f, vw, Oc, Rr, "aux")
for (p, q), L_ in zip(ends, ("5", "6", "7")): s3(f, vw, p, q, "key")
lab(f, vw, ((A3(0, 0, 0), "P", 225), (Oc, "O", 30))); keep(f)

# ---------- G3.11.2 ----------
u, v, w = A3(1, 0, 0), A3(1, 2, 0), A3(0, 0, 3)
assert close(np.linalg.det(np.array([u, v, w]).T), 6)
par = [i * u + j * v + k * w for i in (0, 1) for j in (0, 1) for k in (0, 1)]
vw = View(-55, 20)
f = fig3("pilot", "The parallelepiped spanned by u = (1,0,0), v = (1,2,0), w = (0,0,3), with the tetrahedron on u, v, w shaded",
         "The parallelepiped has volume $6$, the determinant of the columns; the tetrahedron on the same three edges has volume $\\tfrac66=1$.",
         par, vw, width=300)
solid(f, vw, par); O0 = A3(0, 0, 0); shade3(f, vw, [u, v, w])
for e in (u, v, w): s3(f, vw, O0, e, "key")
s3(f, vw, u, v, "key2"); s3(f, vw, v, w, "key2"); s3(f, vw, u, w, "key2")
f.vec(vw(O0), vw(u), "u", -1); f.vec(vw(O0), vw(v), "v", 1); f.vec(vw(O0), vw(w), "w", 1); keep(f)

Rb2 = 2.0; base = [A3(Rb2 * cos(radians(90 + 120 * k)), Rb2 * sin(radians(90 + 120 * k)), 0) for k in range(3)]
assert close(d3(base[0], base[1]), 2 * S3)
Dt = A3(0, 0, 1.5); assert close(d3(Dt, base[0]), 2.5)
vw = View(-70, 16)
f = fig3("regular", "An equilateral base of side 2 root 3 with circumcenter O, and the apex D at height 3/2 above O, at distance 5/2 from each base vertex",
         "Equal edges $r$ put $D$ above the circumcenter $O$, at height $\\sqrt{r^2-4}$. For $r=\\tfrac52$ the height is $\\tfrac32$; for $r=2$ the apex is $O$ itself; for $r<2$ there is no point.",
         base + [Dt], vw, width=320)
solid(f, vw, base + [Dt]); O0 = A3(0, 0, 0); s3(f, vw, O0, Dt, "key")
for q in base: s3(f, vw, O0, q, "aux")
len3(f, vw, O0, Dt, "3/2", 1)
lab(f, vw, ((base[0], "A", 60), (base[1], "B", 200), (base[2], "C", -20), (Dt, "D", 90), (O0, "O", -60))); keep(f)

A, B, C = A3(-12, 0, 0), A3(12, 0, 0), A3(0, 16, 0); Ocir = A3(0, 3.5, 0); hD = sqrt(625 - 625 / 4); Dd = Ocir + A3(0, 0, hD)
assert close(d3(A, C), 20) and close(d3(Ocir, A), 12.5) and close(d3(Ocir, C), 12.5) and close(d3(Dd, A), 25) and close(d3(Dd, C), 25)
vw = View(-70, 15)
f = fig3("aime17", "A pyramid whose base has sides 20, 20, 24 and whose lateral edges are all 25, with the apex above the circumcenter O of the base",
         "Equal lateral edges put the apex above the circumcenter $O$, where $OA=\\tfrac{25}2$, so the height is $\\sqrt{25^2-\\left(\\tfrac{25}2\\right)^2}$.",
         [A, B, C, Dd], vw, width=320)
solid(f, vw, [A, B, C, Dd]); s3(f, vw, Ocir, Dd, "key"); s3(f, vw, Ocir, A, "aux")
len3(f, vw, A, B, "24", -1); len3(f, vw, A, Dd, "25", 1)
lab(f, vw, ((A, "A", 180), (B, "B", 0), (C, "C", 20), (Dd, "D", 90), (Ocir, "O", -60))); keep(f)

base6 = [A3(2 * S3 * cos(radians(90 + 120 * k)), 2 * S3 * sin(radians(90 + 120 * k)), 0) for k in range(3)]
assert close(d3(base6[0], base6[1]), 6); D73 = A3(0, 0, S3); assert close(d3(D73, base6[0]), sqrt(15))
vw = View(-70, 16)
f = fig3("ahsme73", "A pyramid with an equilateral base of side 6 and lateral edges of length root 15, its apex above the center of the base",
         "The circumradius of the base is $2\\sqrt3$, so the height is $\\sqrt{15-12}=\\sqrt3$.",
         base6 + [D73], vw, width=300)
solid(f, vw, base6 + [D73]); s3(f, vw, A3(0, 0, 0), D73, "key"); s3(f, vw, A3(0, 0, 0), base6[1], "aux")
len3(f, vw, base6[1], base6[2], "6", -1); keep(f)

A, B, C, D = place(41, 7, 18, 36, 27, 13)
vw = View(-80, 30)
f = fig3("ahsme88", "Tetrahedron ABCD with AB = 41, AC = 7, BC = 36, AD = 18, BD = 27 and CD = 13",
         "The only labeling in which every face passes the triangle inequality, and its Gram determinant is positive, so the solid exists.",
         [A, B, C, D], vw, width=360)
solid(f, vw, [A, B, C, D])
for p, q, t, sd in ((A, B, "41", -1), (A, C, "7", 1), (B, C, "36", -1), (A, D, "18", 1), (B, D, "27", -1), (C, D, "13", 1)): len3(f, vw, p, q, t, sd)
lab(f, vw, ((A, "A", 180), (B, "B", 0), (C, "C", -90), (D, "D", 90))); keep(f)

A, B, C, D = place(2 * S3, 2 * S3, 2, 2 * S3, 2.5, 2.5)
assert close(d3(D, A), 2) and close(d3(D, B), 2.5) and close(d3(D, C), 2.5) and close(D[2], sqrt(87) / 8)
vw = View(-75, 18)
f = fig3("short", "The tetrahedron with an equilateral base ABC of side 2 root 3, DA = 2 and DB = DC = 5/2, its apex no longer above the center",
         "Shortening $DA$ moves the foot of the apex off the center, toward $A$; the Gram determinant still gives the height $\\tfrac{\\sqrt{87}}8$.",
         [A, B, C, D], vw, width=320)
solid(f, vw, [A, B, C, D]); Fd = A3(D[0], D[1], 0); s3(f, vw, Fd, D, "key"); dot3(f, vw, Fd)
len3(f, vw, A, D, "2", 1); len3(f, vw, B, D, "5/2", -1)
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 20), (D, "D", 90))); keep(f)

Az, Bz, Cz = 0j, 3 + 0j, 7 + 0j; dx = (25 - 36 + 49) / 14; Dz = complex(dx, sqrt(25 - dx * dx))
assert close(abs(Dz - Cz), 6) and close(abs(Dz - Bz) ** 2, 124 / 7)
f = fig2("collapse", "Collinear points A, B, C with AB = 3 and BC = 4, and a point D with AD = 5 and CD = 6, joined to B",
         "$A$, $B$, $C$ are collinear, so the four points lie in a plane, and $B=\\tfrac47A+\\tfrac37C$ fixes $BD$.",
         [Az, Cz, Dz], width=340)
poly(f, [Az, Cz, Dz]); seg(f, Bz, Dz, "key")
length(f, Az, Bz, "3", -1); length(f, Bz, Cz, "4", -1); length(f, Az, Dz, "5", 1); length(f, Cz, Dz, "6", -1)
names(f, ((Az, "A", 180), (Bz, "B", -90), (Cz, "C", 0), (Dz, "D", 90))); keep(f)

# ---------- G3.11.3 ----------
u_, v_, w_ = 2.5, 2.0, 4.0
P4 = [A3(u_ * a, v_ * b, w_ * c) for a, b, c in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
box = [A3(u_ * a, v_ * b, w_ * c) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
assert close(d3(P4[0], P4[3]) ** 2, 41) and close(d3(P4[0], P4[2]) ** 2, 89) and close(d3(P4[0], P4[1]) ** 2, 80)
def boxfig(name, title, caption, u_, v_, w_, names_=("A", "B", "C", "D"), width=320, view=None):
    vw = view or View(-58, 20)
    P4 = [A3(u_ * a, v_ * b, w_ * c) for a, b, c in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
    box = [A3(u_ * a, v_ * b, w_ * c) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    f = fig3(name, title, caption, box, vw, width=width)
    solid(f, vw, box, front="aux", back="aux"); solid(f, vw, P4, front="key", back="key2")
    for p, n in zip(P4, names_): f.point(vw(p), n, at=degrees(atan2(*reversed(vw(p)))))
    return f, vw, P4
f, vw, _ = boxfig("box24", "The tetrahedron with opposite edges root 41, root 80, root 89 drawn on alternate vertices of a 5 by 4 by 8 box",
                  "Opposite edges of the tetrahedron are diagonals of opposite faces of the box, so the box has $x^2+y^2=41$, $y^2+z^2=89$, $x^2+z^2=80$: it is $4\\times5\\times8$ up to labels.",
                  u_, v_, w_)
keep(f)

A, B, C, D = A3(0, 0, 0), A3(4, 0, 0), A3(0, 3, 0), A3(1, 2, 2); X = A3(2, 1.5, -0.25)
assert all(close(d3(X, p) ** 2, 101 / 16) for p in (A, B, C, D))
vw = View(-62, 14)
f = fig3("circ", "Tetrahedron ABCD with A at the origin, and its circumcenter X just below the face ABC, outside the solid",
         "Subtracting the sphere equations gives $x=2$, $y=\\tfrac32$, $z=-\\tfrac14$: the circumcenter lies below the face $ABC$, outside the tetrahedron.",
         [A, B, C, D, X], vw, width=330)
solid(f, vw, [A, B, C, D]); s3(f, vw, A3(2, 1.5, 0), X, "key"); dot3(f, vw, X)
for p in (A, D): s3(f, vw, X, p, "aux")
lab(f, vw, ((A, "A", 200), (B, "B", -30), (C, "C", 20), (D, "D", 90), (X, "X", -80))); keep(f)

x2, y2, z2 = 18, 7, 18   # faces 6,5,5: 6^2 = 18+18, 5^2 = 18+7
f, vw, _ = boxfig("bmt20", "A tetrahedron with all faces 6, 5, 5 on alternate vertices of a box with face diagonals 6, 5, 5",
                  "The box has $x^2+z^2=36$ and $x^2+y^2=y^2+z^2=25$, so $x^2=z^2=18$, $y^2=7$, and the tetrahedron is a third of the box.",
                  sqrt(x2) / 2, sqrt(y2) / 2, sqrt(z2) / 2)
keep(f)
# p-amc24a: faces 4, 5, 6 -> box squares 27/2, 5/2, 45/2
bx = ((16 + 36 - 25) / 2, (16 + 25 - 36) / 2, (25 + 36 - 16) / 2)
f, vw, Q4 = boxfig("amc24a", "A disphenoid with faces 4, 5, 6 inscribed in a box, each edge a face diagonal of the box",
                   "Faces $4,5,6$ give box edges with squares $\\tfrac{27}2$, $\\tfrac52$, $\\tfrac{45}2$, all positive because the face is acute.",
                   sqrt(bx[0]) / 2, sqrt(bx[1]) / 2, sqrt(bx[2]) / 2)
assert sorted(round(d3(Q4[i], Q4[j]) ** 2, 9) for i in range(4) for j in range(i + 1, 4)) == [16, 16, 25, 25, 36, 36]; keep(f)

a8, b8, c8 = sqrt(19), sqrt(6), sqrt(30); O0 = A3(0, 0, 0); Ax, By, Cz = A3(a8, 0, 0), A3(0, b8, 0), A3(0, 0, c8)
assert close(d3(Ax, By), 5) and close(d3(By, Cz), 6) and close(d3(Ax, Cz), 7)
vw = View(-50, 20)
f = fig3("amc08", "Triangle ABC with sides 5, 6, 7 and its vertices on the positive x, y and z axes, with the origin O",
         "With $OA=a$, $OB=b$, $OC=c$: $a^2+b^2=25$, $b^2+c^2=36$, $a^2+c^2=49$, and the tetrahedron $OABC$ has volume $\\tfrac{abc}6$.",
         [O0, Ax, By, Cz], vw, width=300)
solid(f, vw, [O0, Ax, By, Cz])
len3(f, vw, Ax, By, "5", -1); len3(f, vw, By, Cz, "6", 1); len3(f, vw, Ax, Cz, "7", 1)
lab(f, vw, ((O0, "O", 200), (Ax, "A", -60), (By, "B", 0), (Cz, "C", 90))); keep(f)

Tz = [A3(-12, 0, 0), A3(12, 0, 0), A3(0, 9, 0)]; I0 = A3(0, 4, 0); O19 = A3(0, 4, sqrt(20))
assert close(d3(Tz[0], Tz[2]), 15) and close(d3(Tz[1], Tz[2]), 15)
vw = View(-75, 16)
f = fig3("amc19", "A triangle with sides 15, 15, 24 whose sides touch a sphere of radius 6; the sphere meets the plane of the triangle in the incircle, and the center O is above the incenter I",
         "The sphere meets the plane in a circle tangent to the three sides: the incircle, of radius $4$. So $OI=\\sqrt{6^2-4^2}=2\\sqrt5$.",
         Tz + [O19, O19 + A3(0, 0, 6)], vw, width=340, m=0.1)
poly2 = [Tz[0], Tz[1], Tz[2]]
for p, q in zip(poly2, poly2[1:] + poly2[:1]): s3(f, vw, p, q)
curve3(f, vw, ring(I0, (0, 0, 1), 4), "key"); sphere(f, vw, O19, 6, "aux"); s3(f, vw, I0, O19, "key2")
s3(f, vw, O19, A3(0, 0, 0), "aux"); s3(f, vw, I0, A3(0, 0, 0), "aux")
lab(f, vw, ((I0, "I", -60), (O19, "O", 60))); keep(f)

# ---------- G3.11.4 ----------
Sq = [A3(0, 0, 0), A3(0, 14, 0), A3(14, 14, 0), A3(14, 0, 0)]; Ee = A3(9, 7, 12)
assert close(np.linalg.norm(np.cross(Sq[1] - Sq[0], Ee - Sq[0])) / 2, 105) and close(np.linalg.norm(np.cross(Sq[3] - Sq[2], Ee - Sq[2])) / 2, 91)
vw = View(-118, 16)
f = fig3("amc08b", "Square pyramid ABCDE with base side 14, and its section by the plane through E perpendicular to AB: a triangle with sides 15, 13 and 14",
         "The plane through $E$ perpendicular to $AB$ and $CD$ cuts a triangle whose sides are the heights $15$ and $13$ of the faces and the side $14$ of the square; its height $12$ is the pyramid's.",
         Sq + [Ee], vw, width=340)
solid(f, vw, Sq + [Ee]); M1, M2 = A3(0, 7, 0), A3(14, 7, 0)
s3(f, vw, M1, Ee, "key"); s3(f, vw, M2, Ee, "key"); s3(f, vw, M1, M2, "key"); s3(f, vw, A3(9, 7, 0), Ee, "aux")
len3(f, vw, M1, Ee, "15", 1); len3(f, vw, M2, Ee, "13", -1)
lab(f, vw, ((Sq[0], "A", -90), (Sq[1], "B", 180), (Sq[2], "C", 90), (Sq[3], "D", 0), (Ee, "E", 90))); keep(f)

A, B, C = A3(0, 0, 0), A3(4, 0, 0), A3(1, 3, 0); D1, D2 = A3(3, 3, 4), A3(3, -3, 4)
assert close(d3(C, D1) ** 2, 20) and close(d3(C, D2) ** 2, 56) and close(d3(A, D1) ** 2, 34) and close(d3(B, D2) ** 2, 26)
vw = View(-80, 18)
f = fig3("dihed", "Two faces ABC and ABD on the common edge AB, with D in two positions D and D' that make supplementary dihedral angles along AB",
         "The heights of the faces are $3$ and $5$, perpendicular to $AB$ at the feet $(1,0,0)$ and $(3,0,0)$. The two positions of $D$ give the same $\\sin\\theta=\\tfrac45$ but different $CD$.",
         [A, B, C, D1, D2], vw, width=340)
for p, q in ((A, B), (A, C), (B, C), (A, D1), (B, D1), (A, D2), (B, D2)): s3(f, vw, p, q)
s3(f, vw, C, D1, "key"); s3(f, vw, C, D2, "key2"); s3(f, vw, A3(1, 0, 0), C, "aux"); s3(f, vw, A3(3, 0, 0), D1, "aux"); s3(f, vw, A3(3, 0, 0), D2, "aux")
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 60), (D1, "D", 60), (D2, "D'", 120))); keep(f)

hh = 36 / 5; bx_ = [A3(i * 12, j * 16, k * hh) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
T3 = [A3(6, 8, 0), A3(6, 0, hh / 2), A3(0, 8, hh / 2)]; assert close(np.linalg.norm(np.cross(T3[1] - T3[0], T3[2] - T3[0])) / 2, 30)
vw = View(-125, 20)
f = fig3("aime13", "A 12 by 16 by h box with the triangle joining the centers of the three faces at one corner, shaded",
         "The triangle on the three face centers projects onto the coordinate planes in triangles of areas $24$, $\\tfrac{3h}2$ and $2h$, and its area squared is their sum of squares.",
         bx_, vw, width=360)
solid(f, vw, bx_); shade3(f, vw, T3); poly3 = T3 + [T3[0]]
for p, q in zip(poly3, poly3[1:]): s3(f, vw, p, q, "key")
len3(f, vw, A3(0, 0, 0), A3(12, 0, 0), "12", 1); len3(f, vw, A3(0, 0, 0), A3(0, 16, 0), "16", -1)
keep(f)

Sq12 = [A3(-6, -6, 0), A3(6, -6, 0), A3(6, 6, 0), A3(-6, 6, 0)]; E15 = A3(0, 0, 0.5)
vw = View(-60, 12)
f = fig3("hmmt15", "A very flat square pyramid ABCDE with base side 12 and height 1/2; the faces ADE and CDE meet along DE",
         "The faces $ADE$ and $CDE$ lie in the planes $x-12z=-6$ and $y+12z=6$, whose normals $(1,0,-12)$ and $(0,1,12)$ have $\\cos=-\\tfrac{144}{145}$.",
         Sq12 + [E15], vw, width=360)
solid(f, vw, Sq12 + [E15]); s3(f, vw, Sq12[3], E15, "key")
lab(f, vw, ((Sq12[0], "A", -90), (Sq12[1], "B", -30), (Sq12[2], "C", 30), (Sq12[3], "D", 150), (E15, "E", 90))); keep(f)

Mm = A3(0, 0, 0); Bb = A3(0, 0, S3); Aa = A3(1, 0, 0); Cc = A3(0, 1, 0)
assert close(d3(Aa, Bb), 2) and close(d3(Cc, Bb), 2) and close(abs(np.linalg.det(np.array([Aa, Bb, Cc]))) / 6, S3 / 6)
vw = View(-40, 18)
f = fig3("hmmt18", "The folded paper triangle: tetrahedron ABCM with MA = MC = 1, MB = root 3 and right angles at M between MB and the other two edges, shown when angle AMC is 90 degrees",
         "$MA$ and $MC$ stay perpendicular to the hinge $MB$, so the volume is $\\tfrac16\\cdot1\\cdot1\\cdot\\sqrt3\\,\\sin\\angle AMC$, largest when $\\angle AMC=90^\\circ$.",
         [Mm, Bb, Aa, Cc], vw, width=280)
solid(f, vw, [Mm, Bb, Aa, Cc]); right3(f, vw, Mm, Aa, Bb, 0.16); right3(f, vw, Mm, Cc, Bb, 0.16); s3(f, vw, Mm, Bb, "key")
lab(f, vw, ((Mm, "M", 200), (Bb, "B", 90), (Aa, "A", -60), (Cc, "C", 0))); keep(f)

# ---------- G3.11.5 ----------
yy = 7.0
f = Fig("bead", "Left, a sphere of radius 13 with a cylindrical hole of radius 5 through its center; right, a sphere of radius 12. A plane at the same height cuts both, in an annulus and in a disk of equal area",
        "At height $y$ the bead's section is an annulus with radii $\\sqrt{169-y^2}$ and $5$, of area $\\pi(144-y^2)$, the area of the disk cut from a sphere of radius $12$ at the same height.",
        (-15, 43, -14.5, 14.5), width=440)
circ(f, 0, 13, "given"); seg(f, -5 - 12j, -5 + 12j, "given"); seg(f, 5 - 12j, 5 + 12j, "given")
xo = sqrt(169 - yy * yy); seg(f, complex(-xo, yy), complex(-5, yy), "key"); seg(f, complex(5, yy), complex(xo, yy), "key")
circ(f, 30, 12, "given"); x1 = sqrt(144 - yy * yy); seg(f, complex(30 - x1, yy), complex(30 + x1, yy), "key2")
seg(f, -15 + yy * 1j, 43 + yy * 1j, "aux")
assert close(xo * xo - 25, x1 * x1); keep(f)

vw = View(-15, 18)
def cube_sec(t, n=(1, 1, 1)):
    n = np.asarray(n, float); out = []
    for p in cube:
        for k in range(3):
            if p[k] == 0:
                q = p.copy(); q[k] = 1; sp_, sq = p @ n - t, q @ n - t
                if sp_ * sq < 0 or abs(sp_) < 1e-12: out.append(p + (q - p) * (sp_ / (sp_ - sq)) if abs(sp_ - sq) > 1e-12 else p)
    m0 = sum(out) / len(out); e1 = out[0] - m0; e1 /= np.linalg.norm(e1); e2 = np.cross(n / np.linalg.norm(n), e1)
    out = sorted(out, key=lambda q: sort_angle((q - m0) @ e2, (q - m0) @ e1)); return out
vw = View(-15, 18)
f = fig3("cube", "A unit cube with three sections by planes x + y + z = t: a small triangle near one corner, a hexagon in the middle, and a triangle near the opposite corner",
         "The sections $x+y+z=t$: a triangle for $t\\le1$, a hexagon for $1\\le t\\le2$ (here $t=1.5$, a regular hexagon), and a triangle again for $t\\ge2$.",
         cube, vw, width=300)
solid(f, vw, cube)
for t_, fl, rl in ((0.55, "ff2", "key2"), (1.5, "ff", "key"), (2.45, "ff2", "key2")):
    sec = cube_sec(t_); shade3(f, vw, sec, fl)
    for p, q in zip(sec, sec[1:] + sec[:1]): s3(f, vw, p, q, rl)
keep(f)

C2 = [2 * c - 1 for c in cube]
vw = View(20, 25)
f = fig3("pumac13b", "A cube of side 2 with two sections through its center: a square parallel to a face and a regular hexagon perpendicular to a space diagonal",
         "Through the center there are $3$ square sections parallel to the faces and $4$ regular hexagons perpendicular to the space diagonals.",
         C2, vw, width=300)
solid(f, vw, C2); sq = [A3(-1, -1, 0), A3(1, -1, 0), A3(1, 1, 0), A3(-1, 1, 0)]; shade3(f, vw, sq, "ff2")
for p, q in zip(sq, sq[1:] + sq[:1]): s3(f, vw, p, q, "key2")
hexs = [2 * p - 1 for p in cube_sec(1.5)]; shade3(f, vw, hexs)
for p, q in zip(hexs, hexs[1:] + hexs[:1]): s3(f, vw, p, q, "key")
assert all(close(d3(p, q), S2) for p, q in zip(hexs, hexs[1:] + hexs[:1])); keep(f)

C20 = [20 * c for c in cube]; P5, Q15, R10 = A3(5, 0, 0), A3(20, 15, 0), A3(20, 20, 10)
nrm = np.cross(Q15 - P5, R10 - P5); dd = nrm @ P5
sec = []
for p in C20:
    for k in range(3):
        if p[k] == 0:
            q = p.copy(); q[k] = 20; a_, b_ = p @ nrm - dd, q @ nrm - dd
            if a_ * b_ < 0 or abs(a_) < 1e-9: sec.append(p + (q - p) * (a_ / (a_ - b_)))
m0 = sum(sec) / len(sec); e1 = sec[0] - m0; e1 /= np.linalg.norm(e1); e2 = np.cross(nrm / np.linalg.norm(nrm), e1)
sec = sorted(sec, key=lambda q: sort_angle((q - m0) @ e2, (q - m0) @ e1)); assert len(sec) == 6
ar = sum(np.cross(sec[i] - m0, sec[(i + 1) % 6] - m0) @ (nrm / np.linalg.norm(nrm)) for i in range(6)) / 2; assert close(abs(ar), 525, 1e-7)
vw = View(-35, 22)
f = fig3("aime98", "A cube of edge 20 with edges AB, BC, CD, points P, Q, R on them, and the hexagonal section by the plane PQR",
         "The plane $2x-2y+z=10$ through $P$, $Q$, $R$ cuts the cube in a hexagon of area $525$.",
         C20, vw, width=320)
solid(f, vw, C20); shade3(f, vw, sec)
for p, q in zip(sec, sec[1:] + sec[:1]): s3(f, vw, p, q, "key")
lab(f, vw, ((A3(0, 0, 0), "A", 200), (A3(20, 0, 0), "B", -60), (A3(20, 20, 0), "C", -10), (A3(20, 20, 20), "D", 60), (P5, "P", -90), (Q15, "Q", -20), (R10, "R", 0))); keep(f)

Ck = [2 * c - 1 for c in cube]; corner = A3(1, 1, -1)
cut = [A3(0, 1, -1), A3(1, 0, -1), A3(1, 1, 0)]; assert all(close(p @ A3(1, 1, -1), 2) for p in cut)
vw = View(20, 25)
f = fig3("chmmc16", "The cube with vertices (plus or minus a, plus or minus a, plus or minus a) and one of the four corners cut off by a face plane of the tetrahedron, shaded",
         "Each face plane of the tetrahedron, such as $x+y-z=2a$, cuts off one corner of the cube: a right corner with legs $a$, of volume $\\tfrac{a^3}6$.",
         Ck, vw, width=300)
solid(f, vw, Ck); shade3(f, vw, cut)
for p, q in zip(cut, cut[1:] + cut[:1]): s3(f, vw, p, q, "key")
lab(f, vw, ((corner, "", 0),)); keep(f)

vw = View(-60, 16)
bot = ring(A3(0, 0, 0), (0, 0, 1), 6); top = ring(A3(0, 0, 12), (0, 0, 1), 6)
cutp = [A3(6 * cos(t), 6 * sin(t), 6 * cos(t) + 6) for t in np.linspace(0, 2 * pi, 97)]
f = fig3("wedge", "A cylinder of radius 6 from height 0 to 12, cut by the plane z = x + 6 through a tangent line of its base; the wedge below the plane",
         "The half-turn about the horizontal line through the center of the cylinder of height $12$ maps it to itself and the plane $z=x+6$ to itself, swapping the two pieces, so the wedge is half of $\\pi\\cdot36\\cdot12$.",
         bot + top, vw, width=280, m=0.1)
curve3(f, vw, bot); curve3(f, vw, top, "aux"); curve3(f, vw, cutp, "key")
for t in (vw.e1, -vw.e1): s3(f, vw, 6 * t, 6 * t + A3(0, 0, 12), "given")
dot3(f, vw, A3(0, 0, 6)); keep(f)

# ---------- G3.11.6 ----------
s = 6 * S2; h = s / S2
P83 = [A3(0, 0, 0), A3(s, 0, 0), A3(s, s, 0), A3(0, s, 0), A3(-s / 2, s / 2, h), A3(3 * s / 2, s / 2, h)]
assert close(d3(P83[0], P83[4]), s) and close(d3(P83[4], P83[5]), 2 * s)
mid = [A3(-s / 4, s / 4, h / 2), A3(5 * s / 4, s / 4, h / 2), A3(5 * s / 4, 3 * s / 4, h / 2), A3(-s / 4, 3 * s / 4, h / 2)]
vw = View(-70, 22)
f = fig3("aime83", "The solid with a square base of side s, an upper edge of length 2s parallel to the base, and all other edges s, with its middle section, a rectangle, shaded",
         "Halfway up, the section is the rectangle $\\tfrac32s\\times\\tfrac12s$, of area $\\tfrac34s^2$, while the base has area $s^2$ and the top has area $0$.",
         P83, vw, width=360)
shade3(f, vw, mid); solid(f, vw, P83)
for p, q in zip(mid, mid[1:] + mid[:1]): s3(f, vw, p, q, "key")
keep(f)

hh = 1.4
hx0 = [A3(cos(k * pi / 3), sin(k * pi / 3), 0) for k in range(6)]; hx1 = [A3(cos(k * pi / 3 + pi / 6), sin(k * pi / 3 + pi / 6), hh) for k in range(6)]
mid12 = sorted([(p + q) / 2 for p in hx0 for q in hx1 if d3(p[:2], q[:2]) < 0.6], key=lambda p: sort_angle(p[1], p[0]))
assert len(mid12) == 12 and all(close(np.linalg.norm(p[:2]), cos(pi / 12)) for p in mid12)
vw = View(-75, 18)
f = fig3("smt24", "A hexagonal antiprism: two regular hexagons of side 1, one turned 30 degrees, joined by twelve triangles, with its middle section, a regular dodecagon, shaded",
         "The middle section is a regular $12$-gon whose vertices are the midpoints of the slanted edges, at distance $\\cos15^\\circ$ from the axis.",
         hx0 + hx1, vw, width=330)
shade3(f, vw, mid12); solid(f, vw, hx0 + hx1)
for p, q in zip(mid12, mid12[1:] + mid12[:1]): s3(f, vw, p, q, "key")
keep(f)

P25 = [A3(0, 0, 0), A3(13, 0, 0), A3(13, 8, 0), A3(0, 8, 0), A3(3, 4, 12), A3(10, 4, 12)]
assert close(d3(P25[0], P25[4]), 13) and close(d3(P25[3], P25[4]), 13) and close(d3(P25[4], P25[5]), 7)
mid = [A3(1.5, 2, 6), A3(11.5, 2, 6), A3(11.5, 6, 6), A3(1.5, 6, 6)]
vw = View(-70, 20)
f = fig3("amc25", "The pentahedron on a 13 by 8 rectangle with a top edge of length 7 at height 12, and its middle section, a 10 by 4 rectangle, shaded",
         "The top edge is $12$ above the base. Halfway up, the section is $10\\times4$, so the volume is $\\tfrac{12}6(104+4\\cdot40+0)$.",
         P25, vw, width=360)
shade3(f, vw, mid); solid(f, vw, P25)
for p, q in zip(mid, mid[1:] + mid[:1]): s3(f, vw, p, q, "key")
len3(f, vw, P25[0], P25[1], "13", -1); len3(f, vw, P25[1], P25[2], "8", -1); len3(f, vw, P25[4], P25[5], "7", 1)
keep(f)

PT = [A3(-3, -1, 0), A3(3, -1, 0), A3(3, 1, 0), A3(-3, 1, 0), A3(-1, -3, 3), A3(1, -3, 3), A3(1, 3, 3), A3(-1, 3, 3)]
mid = [A3(-2, -2, 1.5), A3(2, -2, 1.5), A3(2, 2, 1.5), A3(-2, 2, 1.5)]
vw = View(-60, 22)
f = fig3("twist", "The convex hull of a 6 by 2 rectangle and, 3 above it, a 2 by 6 rectangle turned a quarter turn, with its middle section, a 4 by 4 square, shaded",
         "Halfway up, the section is the average of the two rectangles, a $4\\times4$ square, larger than either end.",
         PT, vw, width=330)
shade3(f, vw, mid); solid(f, vw, PT)
for p, q in zip(mid, mid[1:] + mid[:1]): s3(f, vw, p, q, "key")
keep(f)

tr0 = [A3(cos(k * 2 * pi / 3) / S3, sin(k * 2 * pi / 3) / S3, 0) for k in range(3)]; tr1 = [A3(-p[0], -p[1], sqrt(2 / 3)) for p in tr0]
octa = tr0 + tr1; assert sum(1 for i in range(6) for j in range(i + 1, 6) if close(d3(octa[i], octa[j]), 1)) == 12
midh = sorted([(p + q) / 2 for p in tr0 for q in tr1 if close(d3(p, q), 1)], key=lambda p: sort_angle(p[1], p[0]))
vw = View(-80, 24)
f = fig3("smt18", "Two parallel equilateral triangles of side 1, one turned half a turn, joined by six unit edges: a regular octahedron, with its middle section, a regular hexagon of side 1/2, shaded",
         "All twelve edges are $1$: the solid is a regular octahedron resting on a face, with height $\\sqrt{2/3}$ and a middle section that is a regular hexagon of side $\\tfrac12$.",
         octa, vw, width=280)
shade3(f, vw, midh); solid(f, vw, octa)
for p, q in zip(midh, midh[1:] + midh[:1]): s3(f, vw, p, q, "key")
assert all(close(d3(p, q), 0.5) for p, q in zip(midh, midh[1:] + midh[:1])); keep(f)

# ---------- G3.11.7 ----------
T1 = [p / (2 * S2) for p in TET]; rho = 1 / (2 * S6); rs = (S6 - 1) / 10; Tc = [p * (1 - rs / rho) for p in T1]
assert close(d3(Tc[0], Tc[1]), 2 * rs)
vw = View(-62, 18)
f = fig3("pumac15", "A regular tetrahedron of edge 1 with the smaller tetrahedron of admissible centers inside it, dashed, and four equal balls centered at its vertices, each touching three faces and the other three balls",
         "Each center is at least $r$ from every face, so the centers lie in the inner tetrahedron with inradius $\\rho-r$. Two centers are at least $2r$ apart, and that is at most its edge.",
         T1, vw, width=340)
solid(f, vw, T1); solid(f, vw, Tc, front="key2", back="key2")
for c in Tc: sphere(f, vw, c, rs, "key")
keep(f)

T2 = [p * (S6 / 6 + 1) / (S6 / 6) for p in [q / S2 for q in TET]]; C4 = [q / S2 for q in TET]
assert close(d3(C4[0], C4[1]), 2) and close(d3(T2[0], T2[1]), 2 + 2 * S6)
vw = View(-62, 16)
f = fig3("ahsme80", "Four mutually tangent unit balls with a regular tetrahedron circumscribed about them; the centers of the balls form a smaller tetrahedron of edge 2 with the same center",
         "The faces of the large tetrahedron are $1$ farther from the center than those of the tetrahedron of centers, so its inradius is $\\tfrac{\\sqrt6}6+1$.",
         T2, vw, width=330)
solid(f, vw, T2); solid(f, vw, C4, front="key2", back="key2")
for c in C4: sphere(f, vw, c, 1, "key")
keep(f)

hb = 2 + 2 * sqrt(7); d0 = 2 * S2
f = Fig("amc14", "The diagonal section of the 4 by 4 by h box: a rectangle 4 root 2 wide and h tall, with the large circle of radius 2 at the center and four of the small unit circles in its corners",
        "In the plane through two opposite vertical edges, each small center is $1$ from the walls and the floor and $3$ from the big center, so $\\left(\\tfrac h2-1\\right)^2+2=9$.",
        (-d0 - 1, d0 + 1, -hb / 2 - 1, hb / 2 + 1), width=260)
poly(f, [complex(-d0, -hb / 2), complex(d0, -hb / 2), complex(d0, hb / 2), complex(-d0, hb / 2)])
circ(f, 0, 2, "key"); cs = [complex(sx * (d0 - S2), sy * (hb / 2 - 1)) for sx in (-1, 1) for sy in (-1, 1)]
for c in cs: circ(f, c, 1, "key2"); assert close(abs(c), 3)
seg(f, 0, cs[3], "aux"); keep(f)

bxb = [A3(i * 2, j * 2, k * 4) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; cen = A3(1, 1, 2)
assert close(d3(cen, bxb[0]), S6)
vw = View(-58, 18)
f = fig3("boxr", "The extreme box, 2 by 2 by 4, inside the sphere of radius root 6 about its center, with a space diagonal as a diameter",
         "The box $2\\times2\\times4$ has $ab+bc+ca=20$ and $abc=16$ and the longest diagonal, $2\\sqrt6$, among all such boxes.",
         bxb + [cen + t * S6 for t in (vw.e1, -vw.e1, vw.e2, -vw.e2)], vw, width=280, m=0.1)
sphere(f, vw, cen, S6, "aux"); solid(f, vw, bxb); s3(f, vw, bxb[0], bxb[7], "key"); keep(f)

# ---------- G3.11.8 ----------
a13, c13 = 13, 2.5
def rhombo(a, c, sg):
    """Edge vectors with |e|^2 = a and dot products (c, c*sg, c) realized by a Cholesky factor."""
    G = np.array([[a, c, sg * c], [c, a, c], [sg * c, c, a]], float); L = np.linalg.cholesky(G); return [L[k] for k in range(3)]
for sg, nm in ((1, "large"), (-1, "small")): pass
u, v, w = rhombo(13, 2.5, 1); par = [i * u + j * v + k * w for i in (0, 1) for j in (0, 1) for k in (0, 1)]
for e1_, e2_ in ((u, v), (v, w), (u, w)):
    assert sorted([round(d3(e1_, e2_) ** 2, 6), round(d3(e1_, -e2_) ** 2, 6)]) == [21, 31]
vw = View(-50, 18)
f = fig3("aime23", "A parallelepiped whose six faces are congruent rhombi with diagonals root 21 and root 31, with the three edges u, v, w at one vertex",
         "Each face is a rhombus on two of the edges $\\mathbf u,\\mathbf v,\\mathbf w$, of squared length $13$, so every pair has dot product $\\pm\\tfrac52$.",
         par, vw, width=320)
solid(f, vw, par); O0 = A3(0, 0, 0)
for e in (u, v, w): s3(f, vw, O0, e, "key")
f.vec(vw(O0), vw(u), "u", -1); f.vec(vw(O0), vw(v), "v", 1); f.vec(vw(O0), vw(w), "w", 1); keep(f)

u, v, w = rhombo(4, 2, 1); par = [i * u + j * v + k * w for i in (0, 1) for j in (0, 1) for k in (0, 1)]
assert close(abs(np.linalg.det(np.array([u, v, w]))), 4 * S2)
f = fig3("rhomb", "The parallelepiped with all edges 2 and all face angles 60 degrees, whose faces are rhombi with diagonals 2 and 2 root 3",
         "With all three dot products $+2$ the volume is $\\sqrt{32}=4\\sqrt2$. With a product of signs $-1$, the three edges at a vertex lie in one plane.",
         par, vw, width=300)
solid(f, vw, par); O0 = A3(0, 0, 0)
for e in (u, v, w): s3(f, vw, O0, e, "key")
keep(f)

u, v, w = rhombo(5, 3, 1); par = [i * u + j * v + k * w for i in (0, 1) for j in (0, 1) for k in (0, 1)]
assert close(abs(np.linalg.det(np.array([u, v, w]))), 2 * sqrt(11))
f = fig3("ambig", "The only parallelepiped whose faces are rhombi with diagonals 2 and 4: the three edges at a vertex have dot products all equal to 3",
         "Squared edge $5$ and dot products $\\pm3$. The class whose three signs multiply to $-1$ has a negative Gram determinant, so only this class, with product $+1$, exists.",
         par, vw, width=300)
solid(f, vw, par); O0 = A3(0, 0, 0)
for e in (u, v, w): s3(f, vw, O0, e, "key")
keep(f)

# ---------- review ----------
A, B, C, D = place(1, 1, 1, 1, 1, 1); M = (A + B) / 2
vw = View(-70, 20)
f = fig3("amc22", "Regular tetrahedron ABCD with the midpoint M of AB joined to C and D",
         "$MC=MD=\\tfrac{\\sqrt3}2$ and $CD=1$, so the law of cosines gives $\\cos\\angle CMD=\\tfrac13$.",
         [A, B, C, D], vw, width=280)
solid(f, vw, [A, B, C, D]); s3(f, vw, M, C, "key"); s3(f, vw, M, D, "key")
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 30), (D, "D", 90), (M, "M", -90))); keep(f)

A, B = A3(0, 0, 0), A3(14, 0, 0); C = A3(5, 12, 0); Oc = A3(7, 33 / 8, 0); dO = 15 * sqrt(95) / 8; Os = Oc + A3(0, 0, dO)
assert close(d3(Oc, A), 65 / 8) and close(d3(Oc, C), 65 / 8) and close(d3(Os, A), 20) and close(d3(C, A), 13) and close(d3(C, B), 15)
vw = View(-80, 14)
f = fig3("aime00", "Triangle ABC with sides 13, 14, 15 on a sphere of radius 20; the center O is above the circumcenter of the triangle",
         "The foot of $O$ on the plane is equidistant from $A$, $B$, $C$: it is the circumcenter, with circumradius $\\tfrac{65}8$.",
         [A, B, C, Os], vw, width=300)
for p, q in ((A, B), (B, C), (C, A)): s3(f, vw, p, q)
s3(f, vw, Oc, Os, "key"); s3(f, vw, Os, A, "aux"); s3(f, vw, Oc, A, "aux")
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 60), (Os, "O", 90))); keep(f)

bxx = [A3(i * 3, j * 2, k * 2.5) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
vw = View(-58, 20)
f = fig3("ahsme93", "A box with the three face diagonals at one corner drawn, forming a triangle",
         "With edges $x,y,z$, the face diagonals have squares $x^2+y^2$, $y^2+z^2$, $z^2+x^2$, and any two of them add to more than the third.",
         bxx, vw, width=280)
solid(f, vw, bxx); T3 = [A3(3, 0, 0), A3(0, 2, 0), A3(0, 0, 2.5)]
for p, q in zip(T3, T3[1:] + T3[:1]): s3(f, vw, p, q, "key")
keep(f)

f = fig3("amc12b", "A unit cube with the corner tetrahedron at one vertex cut off by the plane through three vertices, and the far vertex at distance 2 over root 3 from the cut",
         "The cut is the plane $x+y+z=1$. The far vertex $(1,1,1)$ is at distance $\\tfrac{3-1}{\\sqrt3}$ from it.",
         cube, View(-50, 22), width=280)
vw = View(-50, 22); solid(f, vw, cube); cut = [A3(1, 0, 0), A3(0, 1, 0), A3(0, 0, 1)]; shade3(f, vw, cut)
for p, q in zip(cut, cut[1:] + cut[:1]): s3(f, vw, p, q, "key")
ft = A3(1, 1, 1) - A3(1, 1, 1) * (2 / 3); s3(f, vw, A3(1, 1, 1), ft, "key2"); assert close(ft @ A3(1, 1, 1), 1); keep(f)

hexa = [A3(6 * cos(k * pi / 3), 6 * sin(k * pi / 3), 0) for k in range(6)]; Pr = hexa + [p + A3(0, 0, 5) for p in hexa]
Aa, Cp, Ea = Pr[0], Pr[8], Pr[4]; nrm = np.cross(Cp - Aa, Ea - Aa); d0 = nrm @ Aa
sec = [Aa, Pr[1] + (Pr[7] - Pr[1]) * ((Pr[1] @ nrm - d0) / ((Pr[1] - Pr[7]) @ nrm)), Cp, Pr[3] + (Pr[9] - Pr[3]) * ((Pr[3] @ nrm - d0) / ((Pr[3] - Pr[9]) @ nrm)), Ea]
assert all(abs(p @ nrm - d0) < 1e-9 for p in sec)
vw = View(-100, 22)
f = fig3("pumac17", "A regular hexagonal prism of side 6 and height 5, with the plane through A, C' and E cutting a pentagon, shaded",
         "The plane through $A$, $C'$, $E$ cuts a pentagon whose projection on the base is the pentagon $ABCDE$, of area $45\\sqrt3$.",
         Pr, vw, width=340)
shade3(f, vw, sec); solid(f, vw, Pr)
for p, q in zip(sec, sec[1:] + sec[:1]): s3(f, vw, p, q, "key")
lab(f, vw, ((Aa, "A", -90), (Cp, "C'", 90), (Ea, "E", -90))); keep(f)

f = Fig("amc16", "Cross-section by the plane y = 0: the squares |x| + |z| at most 1 and |x| + |z - 1| at most 1 overlap in a smaller square",
        "In the plane $y=0$ the two solids are squares centered at $(0,0)$ and $(0,1)$; their overlap is the square with vertices $(0,0)$, $(\\pm\\tfrac12,\\tfrac12)$, $(0,1)$.",
        (-1.4, 1.4, -1.3, 2.3), width=260)
poly(f, [1 + 0j, 1j, -1 + 0j, -1j]); poly(f, [1 + 1j, 2j, -1 + 1j, 0j], "aux")
ov = [0j, 0.5 + 0.5j, 1j, -0.5 + 0.5j]; shade(f, ov); poly(f, ov, "key"); keep(f)

T0 = [0j, 34 + 0j, 16 + 24j]; Mid = [(T0[0] + T0[1]) / 2, (T0[1] + T0[2]) / 2, (T0[2] + T0[0]) / 2]
f = fig2("aime99", "The paper triangle with vertices (0,0), (34,0), (16,24) and its midpoint triangle, the fold lines",
         "Folding the three corner triangles up along the sides of the midpoint triangle brings the vertices together; every face of the pyramid is congruent to the midpoint triangle.",
         T0, width=340)
poly(f, T0); shade(f, Mid); poly(f, Mid, "key"); keep(f)

A0, B0 = 0j, 14 + 0j; C0 = complex(5, 12); Mid = [(A0 + B0) / 2, (B0 + C0) / 2, (C0 + A0) / 2]
f = fig2("pumac23", "Triangle ABC with sides 13, 14, 15 and its midpoint triangle DEF, along whose sides the corners are folded up",
         "The folded tetrahedron has four faces congruent to $DEF$, with sides $\\tfrac{13}2$, $7$, $\\tfrac{15}2$.",
         [A0, B0, C0], width=320)
poly(f, [A0, B0, C0]); shade(f, Mid); poly(f, Mid, "key")
names(f, ((A0, "B", 200), (B0, "C", -20), (C0, "A", 90), (Mid[0], "E", -90), (Mid[1], "F", 0), (Mid[2], "D", 180))); keep(f)

C4 = [q / S2 for q in TET]; Rc = S6 / 2
vw = View(-62, 18)
f = fig3("lehigh11", "Four mutually tangent unit spheres, centers at the vertices of a regular tetrahedron of edge 2, inside the smallest sphere about them",
         "The centers are $\\tfrac{\\sqrt6}2$ from the common center, so the enclosing sphere has radius $1+\\tfrac{\\sqrt6}2$.",
         [A3(0, 0, Rc + 1), A3(0, 0, -Rc - 1), (Rc + 1) * vw.e1, -(Rc + 1) * vw.e1], vw, width=300, m=0.08)
sphere(f, vw, A3(0, 0, 0), Rc + 1, "aux"); solid(f, vw, C4, front="key2", back="key2")
for c in C4: sphere(f, vw, c, 1, "key"); assert close(np.linalg.norm(c), Rc)
keep(f)

r90 = (2 * S3 - 3) / 2; dg = S3
f = Fig("ahsme90", "The section of the unit cube through two opposite edges: a rectangle 1 by root 2 containing the central circle and the corner circles, which touch it along the space diagonals",
        "Along a space diagonal, the corner center $(r,r,r)$ is $\\sqrt3\\left(\\tfrac12-r\\right)$ from the center, and that distance is $2r$.",
        (-0.1, S2 + 0.1, -0.1, 1.1), width=320)
poly(f, [0j, complex(S2, 0), complex(S2, 1), 1j]); seg(f, 0j, complex(S2, 1), "aux"); seg(f, 1j, complex(S2, 0), "aux")
cc_ = complex(S2 / 2, 0.5); circ(f, cc_, r90, "key")
for c in (complex(r90 * S2, r90), complex(S2 - r90 * S2, r90), complex(r90 * S2, 1 - r90), complex(S2 - r90 * S2, 1 - r90)):
    circ(f, c, r90, "key2"); assert close(abs(c - cc_), 2 * r90)
keep(f)

a5, b5, c5 = 12 - sqrt(48), 12 + sqrt(48), 4.0; assert close(a5 + b5 + c5, 28) and close(2 * (a5 * b5 + b5 * c5 + c5 * a5), 384)
bx5 = [A3(i * a5, j * c5, k * b5) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; cen = A3(a5 / 2, c5 / 2, b5 / 2); vw = View(-58, 16)
assert close(2 * d3(cen, bx5[0]), 20)
vw = View(-58, 16)
f = fig3("amc05", "A rectangular box inscribed in a sphere, with a space diagonal through the center as a diameter",
         "The box's space diagonal is a diameter: $(2r)^2=a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)$.",
         bx5 + [cen + t * d3(cen, bx5[0]) for t in (vw.e1, -vw.e1, vw.e2, -vw.e2)], vw, width=260, m=0.08)
sphere(f, vw, cen, d3(cen, bx5[0]), "aux"); solid(f, vw, bx5); s3(f, vw, bx5[0], bx5[7], "key"); keep(f)

T1 = TET; T1r = [-p for p in TET]; oc = [(T1[i] + T1[j]) / 2 for i in range(4) for j in range(i + 1, 4)]
vw = View(-62, 22)
f = fig3("hmmt04", "A regular tetrahedron and its reflection through the center, dashed, overlapping in the octahedron whose vertices are the midpoints of the edges, shaded edges",
         "The reflected tetrahedron cuts off the four corners, each a tetrahedron of half the edge and an eighth of the volume, leaving the octahedron of edge midpoints.",
         T1 + T1r, vw, width=300)
solid(f, vw, T1); solid(f, vw, T1r, front="aux", back="aux"); solid(f, vw, oc, front="key", back="key2"); keep(f)

t_ = 0.75; Vt = [A3(1, 0, 0) * t_, A3(0, 1, 0) * t_, A3(0, 0, 1) * t_] + [A3(1, 1, 1) - A3(*e) * t_ for e in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]
dd = sorted(d3(Vt[i], Vt[j]) for i in range(6) for j in range(i + 1, 6)); assert close(dd[0], dd[11]) and close(dd[0], 3 * S2 / 4)
vw = View(-50, 22)
f = fig3("amc12", "A unit cube with a regular octahedron whose vertices lie on the three edges at one vertex and the three edges at the opposite vertex, each at distance 3/4 from that vertex",
         "With the vertices at distance $t$ from $P_1$ and from $P_1'$, the edge from $(t,0,0)$ to $(1,1-t,1)$ equals the edge $t\\sqrt2$ exactly when $t=\\tfrac34$.",
         cube, vw, width=290)
solid(f, vw, cube); solid(f, vw, Vt, front="key", back="key2")
lab(f, vw, ((A3(0, 0, 0), "P₁", 200), (A3(1, 1, 1), "P₁'", 30))); keep(f)

Sbig = 20; Ssm = 7.5
star = []
for k in range(4):
    a = radians(90 * k); rot = lambda z: z * complex(cos(a), sin(a))
    star += [rot(complex(Ssm, -Ssm)), rot(complex(Sbig, 0)), rot(complex(Ssm, Ssm))]
f = fig2("aime12", "The square S of side 40, the inner square S' of side 15, and the four-pointed star joining each midpoint of a side of S to the two nearest vertices of S'",
         "Each point of the star is a triangle with base $15$ and height $20-\\tfrac{15}2=\\tfrac{25}2$; folded up, it is a face of the pyramid with slant height $\\tfrac{25}2$.",
         [complex(-20, -20), complex(20, 20)], width=320)
poly(f, [complex(-20, -20), complex(20, -20), complex(20, 20), complex(-20, 20)], "aux"); shade(f, star); poly(f, star, "key")
poly(f, [complex(Ssm, -Ssm), complex(Ssm, Ssm), complex(-Ssm, Ssm), complex(-Ssm, -Ssm)], "aux"); keep(f)

# ---------- challenge ----------
n_ = sqrt(35) / 2; Az, Bz, Nz = -2 + 0j, 2 + 0j, complex(0, n_)
IA = Nz + (Bz - Nz) * 7 / 17; IB = Nz + (Az - Nz) * 7 / 17; Xz = complex(0, 5 * n_ / 12)
assert close(abs(Bz - Nz), sqrt(51) / 2) and close(abs(IA - Nz), 7 * sqrt(51) / 34)
f = fig2("smt13", "The symmetry plane through A, B and the midpoint N of CD: the triangle ABN, the face incenters on BN and AN, the cevians from A and B meeting at X on MN",
         "In the plane $ABN$, the incenter $I_A$ of $BCD$ is on $BN$, $\\tfrac7{17}$ of the way from $N$; the lines $AI_A$ and $BI_B$ meet on $MN$ at height $\\tfrac5{12}MN$.",
         [Az, Bz, Nz], width=300)
poly(f, [Az, Bz, Nz]); seg(f, 0j, Nz, "aux"); seg(f, Az, IA, "key"); seg(f, Bz, IB, "key"); f.dot(P2(IA)); f.dot(P2(IB))
names(f, ((Az, "A", 200), (Bz, "B", -20), (Nz, "N", 90), (0j, "M", -90), (Xz, "X", 160))); keep(f)

A, B, C, D = place(2, 2, 4, 2, 4, 4); zc = 8 / (3 * sqrt(44 / 3)); Ob = (A + B + C) / 3 + A3(0, 0, zc); rb = 3 / sqrt(11)
vw = View(-70, 14)
f = fig3("bmt23", "The tetrahedron with an equilateral base of side 2 and lateral edges 4, and the sphere of radius 3 over root 11 tangent to all six edges",
         "Tangent lengths are $1$ from each base vertex and $3$ from the apex, so $OA^2=r^2+1$ and $OD^2=r^2+9$ fix the center on the axis.",
         [A, B, C, D], vw, width=260)
solid(f, vw, [A, B, C, D]); sphere(f, vw, Ob, rb, "key"); s3(f, vw, (A + B + C) / 3, D, "aux")
lab(f, vw, ((A, "A", 200), (B, "B", -20), (C, "C", 20), (D, "D", 90))); keep(f)

l_ = 2 * S6; corner = A3(0, 0, 0); legs = [A3(l_, 0, 0), A3(0, l_, 0), A3(0, 0, l_)]
assert close(d3(legs[0], legs[1]), 4 * S3)
dirn = A3(1, 1, 1) / S3; ctr = dirn * (l_ / S3)
assert all(close(np.linalg.norm(p - ctr - ((p - ctr) @ dirn) * dirn), 4) for p in legs)
# draw with the space diagonal vertical
zax = dirn; xax = (legs[0] - ctr) / np.linalg.norm(legs[0] - ctr); yax = np.cross(zax, xax)
tr = lambda p: A3((p - ctr) @ xax, (p - ctr) @ yax, (p - ctr) @ zax)
cube8 = [tr(A3(i, j, k) * 8) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
vw = View(-70, 30)
f = fig3("aime15", "The cube with its space diagonal vertical, lowest vertex in the barrel; the three edges from that vertex reach the rim circle of radius 4, cutting off a right-corner tetrahedron, shaded",
         "The rim meets the three edges at the vertices of an equilateral triangle of side $4\\sqrt3$, so those edges have length $2\\sqrt6$; the submerged part is the corner with legs $2\\sqrt6$.",
         [tr(p) for p in legs] + [tr(corner)] + [A3(4, 0, 0), A3(-4, 0, 0)], vw, width=320, m=0.25)
curve3(f, vw, ring(A3(0, 0, 0), (0, 0, 1), 4), "aux"); shade3(f, vw, [tr(p) for p in legs])
for p in legs: s3(f, vw, tr(corner), tr(p), "key")
for p, q in itertools.combinations(legs, 2): s3(f, vw, tr(p), tr(q), "key")
keep(f)

rr = 15 / sqrt(73)
f = Fig("aime20", "Section of the two cones by the plane of their axes: two isosceles triangles with axes at right angles, crossing at the origin 3 from each base, and the largest circle inside both",
        "In the plane of the axes each cone is a triangle with apex $5$ from the origin and half-base $3$. The circle about the origin of radius $\\tfrac{15}{\\sqrt{73}}$ touches all four slanted sides.",
        (-4, 6, -4, 6), width=300)
poly(f, [5 + 0j, -3 + 3j, -3 - 3j], "given"); poly(f, [5j, 3 - 3j, -3 - 3j], "given")
circ(f, 0, rr, "key"); names(f, ((0j, "", 0),)); keep(f)

X_, Y_, Z_ = None, None, None
import sympy as sp
Xs, Ys, Zs = sp.symbols('Xs Ys Zs', positive=True)
sol = sp.solve([Xs + Ys - 9, Xs * Ys * Zs - 144, Xs * Ys + Ys * Zs + Zs * Xs - 144], [Xs, Ys, Zs], dict=True)[0]
pq = [sqrt(float(sol[k])) / 2 for k in (Xs, Ys, Zs)]
f, vw, Q4 = boxfig("cmimc20", "The disphenoid of the problem on alternate vertices of its box, with one edge of length 3 marked",
                   "Box edges with squares $X$, $Y$, $Z$: $X+Y=9$, $XYZ=144$ and $XY+YZ+ZX=144$, from the side, the volume and the face area.",
                   *pq)
assert any(close(d3(Q4[i], Q4[j]), 3) for i in range(4) for j in range(i + 1, 4)); keep(f)

A, B, C, D = A3(0, 0, 0), A3(12, 0, 0), A3(12, 12, 0), A3(0, 12, 0); E = A3(6, 8, 12); G = A3(3, sqrt(19), 6); F = A3(9, sqrt(19), 6)
assert close(d3(C, E), 14) and close(d3(A, G), 8) and close(d3(G, F), 6)
vw = View(-62, 20)
f = fig3("aime02", "Polyhedron ABCDEFG: square ABCD, trapezoid ABFG, triangle CDE, and the faces ADEG, BCEF, EFG",
         "The plane $ADEG$ is $2x=z$, so $G=(3,g,6)$, and $AG=8$ gives $g^2=19$.",
         [A, B, C, D, E, F, G], vw, width=330)
for p, q in ((A, B), (B, C), (C, D), (D, A), (A, G), (G, F), (F, B), (C, E), (D, E), (E, G), (E, F)): s3(f, vw, p, q)
s3(f, vw, E, G, "key")
lab(f, vw, ((A, "A", 200), (B, "B", -30), (C, "C", 0), (D, "D", 150), (E, "E", 90), (F, "F", 0), (G, "G", 180))); keep(f)

e1, e2, e3 = A3(1, 0, 0), A3(0, 1, 0), A3(0, 0, 1)
up = A3(2, 4, 4) / 6   # heights per unit coordinate, scaled to edge 6: h(x) = 6 (2x+4y+4z)/6 / ... in metres
assert close(np.linalg.norm(up), 1)
x_ = A3(4, -2, 0) / sqrt(20); y_ = np.cross(up, x_)
tr = lambda p: A3(6 * (p @ x_), 6 * (p @ y_), 6 * (p @ up))
cubeT = [tr(c) for c in cube]
assert close(tr(A3(1, 0, 0))[2], 2) and close(tr(A3(1, 1, 1))[2], 10) and close(tr(A3(0, 1, 1))[2], 8)
water = []
for p in cube:
    for k in range(3):
        if p[k] == 0:
            q = p.copy(); q[k] = 1; a_, b_ = tr(p)[2] - 7, tr(q)[2] - 7
            if a_ * b_ < 0: water.append(tr(p + (q - p) * (a_ / (a_ - b_))))
m0 = sum(water) / len(water); water = sorted(water, key=lambda q: sort_angle(q[1] - m0[1], q[0] - m0[0]))
vw = View(-80, 35)
f = fig3("aime23b", "The cube of edge 6 tilted with vertex A on the ground, B at height 2, C at height 8 and D at height 10, and the water surface at height 7, shaded",
         "The heights of the vertices are $2x+4y+4z$ for the unit coordinates $x,y,z$. The water fills the part of the cube where $2x+4y+4z\\le7$.",
         cubeT, vw, width=300)
shade3(f, vw, water); solid(f, vw, cubeT)
for p, q in zip(water, water[1:] + water[:1]): s3(f, vw, p, q, "key")
lab(f, vw, ((tr(A3(0, 0, 0)), "A", -90), (tr(A3(1, 0, 0)), "B", 0), (tr(A3(0, 1, 1)), "C", 180), (tr(A3(1, 1, 1)), "D", 90))); keep(f)

assert not ERR, "\n".join(ERR)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
f3 = lambda p: cube(p, .5, 35); R = s / 2; cir = [f3((R * math.cos(t / 40 * math.pi), R * math.sin(t / 40 * math.pi), 0)) for t in range(81)]; w = lambda a: f3((R * math.cos(math.radians(a)), R * math.sin(math.radians(a)), 0.0))
Z = {"A": f3((0, 0, .5)), "B": f3((0, 0, -.5)), "M": O, "C": w(195), "D": w(330)}
keep(draw("c-open", "The edge AB with C and D on the circle about its midpoint M", "$C$ and $D$ are on the circle of radius $\\frac{\\sqrt3}2$ about $M$.", Z, given="AB AC BC AD BD", key="CD", aux="MC MD", curves=[(cir, "aux")], at={"M": 150}))
ax = lambda p: octant(p, .5, .38); Z = {"A": O, "B": ax((4, 0, 0)), "C": ax((0, 3, 0)), "D": ax((1, 2, 2)), "D′": ax((1, 2, -2)), "H": ax((1, 2, 0))}
keep(draw("c-flip", "The base ABC with D above it and its mirror image D' below", "$D$ and $D'$ are mirror images in the plane of $ABC$.", Z, given="ABCA", key="DA DB DC", key2="D′-A D′-B D′-C", aux="D-D′", names={"H": ""}))
Z = {"A": ax((0, 0, 0)), "B": ax((8, 0, 0)), "C": ax((0, 6, 0)), "D": ax((4, 3, 5)), "O": ax((4, 3, 0))}
keep(draw("c-r2", "The right triangle ABC with D above the midpoint O of its hypotenuse", "$D$ is above the midpoint $O$ of the hypotenuse, and $OB=5$.", Z, given="ABCA", key="DA DB DC", aux="DO OA", lens="OB=5"))
Z = {"A": O, "B": (3.0, 0.0), "D": (3.0, 4.0), "C": (0.0, 4.0)}
keep(draw("c-acute", "The 3 by 4 rectangle with its diagonals AD and BC of length 5", "All six distances occur in a flat rectangle.", Z, given="ABDCA", key="AD BC", lens="AB=3; BD=4; AD=5"))
V = ngon(3, 2, 90); Z = {**dict(zip("BCD", V)), "A": O}
keep(draw("c-proj", "The regular tetrahedron seen from above, with three faces projecting to thirds of the base", "Seen from above, the three upper faces cover the base, a third each.", Z, given="BCDB", key="AB AC AD", fill="ACD", names={"A": "A"}, at={"A": 40}))
h = .6; e = lambda c, r, y, a, b: [(c + r * math.cos(math.radians(t)), y + .22 * r * math.sin(math.radians(t))) for t in range(a, b + 1, 5)]; rh = math.sqrt(1 - h * h); cx = 2.6
Z = {"a": (cx - 1, 1.0), "b": (cx - 1, 0.0), "c": (cx + 1, 0.0), "d": (cx + 1, 1.0), "T": (cx, 0.0)}
keep(draw("c-cav", "A hemisphere and a cylinder with a cone removed, cut at the same height", "At the height $h$ the disk and the ring between the orange circles have the same area.", Z, given="ab cd", aux="aTd", curves=[(arcp(O, 1, 0, 180), g), (e(0, 1, 0, 180, 360), g), (e(0, 1, 0, 0, 180), "aux"), (e(0, rh, h, 0, 360), "key2"), (e(cx, 1, 1, 0, 360), g), (e(cx, 1, 0, 180, 360), g), (e(cx, 1, 0, 0, 180), "aux"), (e(cx, 1, h, 0, 360), "key2"), (e(cx, h, h, 0, 360), "key2")], hide="a b c d T"))
A1, A2 = ngon(4, r2, 45), ngon(4, r2, 0); hu = sorted((mid(p, q) for p in A1 for q in A2 if near(dist(mid(p, q), O), 1 / (2 * math.sin(math.radians(22.5))))), key=lambda p: math.atan2(p[1], p[0])); assert len(hu) == 8 and near(dist(hu[0], hu[1]), 1)
Z = {**dict(zip("abcd", A1)), **dict(zip("efgh", A2)), **{"m%d" % i: p for i, p in enumerate(hu)}}
keep(draw("c-mid", "The two squares seen from above with the regular octagon of the middle section", "Seen from above. The octagon has side $1$.", Z, given="abcda", aux="efghe", key="-".join("m%d" % i for i in range(8)) + "-m0", fill="-".join("m%d" % i for i in range(8)), hide=" ".join(Z)))
A1, A2 = ngon(3, 2, 90), ngon(3, 2, 30); hu = sorted({(round(p[0], 9), round(p[1], 9)) for p in (mid(a, b) for a in A1 for b in A2) if near(dist(p, O), s)}, key=lambda p: math.atan2(p[1], p[0])); assert len(hu) == 6 and near(dist(hu[0], hu[1]), s)
Z = {**dict(zip("abc", A1)), **dict(zip("efg", A2)), **{"m%d" % i: p for i, p in enumerate(hu)}}
keep(draw("c-twist", "The two triangles seen from above with the regular hexagon of the middle section", "Seen from above. The middle section is a regular hexagon.", Z, given="abca", aux="efge", key="-".join("m%d" % i for i in range(6)) + "-m0", fill="-".join("m%d" % i for i in range(6)), hide=" ".join(Z)))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = tri(9, 8, 7)
keep(draw("c-polar", "Triangle ABC with AB = 7, AC = 8 and BC = 9", "The dot product depends only on this triangle.", Z, given="BC", arrows="AB AC", lens="BA!=7; CB!=8; BC!=9".replace("CB!=8", "AC!=8").replace("BA!=7", "BA!=7") if 0 else "AB!=7; CA!=8; BC!=9"))
Z = {"A": O, "B": (1.0, 0.0), "C": (2.0, 0.0)}
keep(draw("c-line", "The points A, B, C on a line with B in the middle, where D would have to be as well", "$B$ is forced to the midpoint of $AC$, and so is $D$.", Z, given="AC", lens="AB!=1; BC!=1", names={"B": "B = D"}, at={"A": -90, "B": 90, "C": -90}))
def cb(p): return cube(p, .5, 40)
T3 = {"A": (0, 0, 0), "B": (1, 0, 0), "C": (.5, s / 2, 0), "D": (.5, s / 6, math.sqrt(2 / 3))}; Z = {k: cb(p) for k, p in T3.items()}; P3 = (.5, .30, .24); Z["P"] = cb(P3)
keep(draw("c-weights", "A regular tetrahedron with a point P inside, joined to the four vertices", "$P$ cuts the tetrahedron into four, one over each face.", Z, given="ABDA BCD", aux="AC", key="PA PB PC PD", at={"P": 150}))
h1, h2 = 3.0, 5.0; T3 = {"A": (0, 0, 0), "B": (4, 0, 0), "C": (2.4, 3, 0), "D": (1.4, 0, 5)}; Z = {k: cube(p, .55, 38) for k, p in T3.items()}; Z["H"] = cube((1.4, 0, 0), .55, 38); Z["K"] = cube((2.4, 0, 0), .55, 38)
assert near(4 * h1 / 2, 6) and near(4 * h2 / 2, 10) and near(6 * h2 / 3, 10)
keep(draw("c-supp", "Triangles ABC and ABD hinged along AB at a right angle, with their heights 3 and 5", "The two triangles at a right angle: the base has area $6$ and the height is $5$.", Z, given="ABDA BCD", aux="AC", key="DH", key2="CK", lens="DH!=5", hide="K H", at={"D": 90}))
# ---- end of the figure pass ----
gallery.write()
