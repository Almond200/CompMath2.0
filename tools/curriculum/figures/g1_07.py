#!/usr/bin/env python3
"""Figures for geometry-1/G1.7 (Polygons and Elementary Circle Geometry), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_07.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.7")
r2, r3 = math.sqrt(2), math.sqrt(3)
def plain(name, title, cap, box, width, P, letters, center=None, **at):
    f = Fig(name, title, cap, box, width=width); polygon(f, P); names(f, P, letters, center or cen(*P), **at); return f
def cen(*p): return (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
def mid(a, b): return lerp(a, b, .5)
def circum(A, B, C):
    m, n = mid(A, B), mid(B, C); O = inter(m, add(m, perp(sub(B, A))), n, add(n, perp(sub(C, B)))); assert close(dist(O, A), dist(O, C)); return O, dist(O, A)
def inc(A, B, C):
    a, b, c = dist(B, C), dist(C, A), dist(A, B); s = a + b + c; I = ((a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s); r = dist(I, foot(I, A, B)); assert close(r, dist(I, foot(I, B, C))); return I, r
def orth(A, B, C): return inter(A, foot(A, B, C), B, foot(B, C, A))
def shade(f, *p): f.poly(list(p), "ff")

def reg(n, R=1.0, a0=90, c=(0, 0)): return [ray(c, a0 + 360 * k / n, R) for k in range(n)]
def on(d, R=2.0, c=(0, 0)): return ray(c, d, R)
def circ(name, title, cap, R, width, m=.45, c=(0, 0)): f = Fig(name, title, cap, (c[0] - R - m, c[0] + R + m, c[1] - R - m, c[1] + R + m), width=width); f.circle(c, R); return f
def pts(f, c, **q):
    for n, p in q.items(): f.point(p, n, c)
O = (0, 0)

# G1.7.1
q = [(0, 0), (3.6, -.4), (4.6, 2.2), (2.2, 4), (-.6, 2.4)]; f = plain("fan", "A convex pentagon cut into three triangles by the diagonals from A", "Three triangles, and $3\\cdot180^\\circ$.", (-1.4, 5.4, -1.1, 4.7), 270, q, "ABCDE")
for p in q[2:4]: f.seg(q[0], p, "aux")
keep(f)
f = plain("turn", "A convex pentagon with each side extended and the exterior angles marked", "A turn at every corner.", (-2.2, 5.8, -1.3, 5.2), 300, q, "ABCDE", A=215, B=-60, C=-15, D=60, E=195)
for i in range(5):
    a, b, c = q[i - 1], q[i], q[(i + 1) % 5]; e = add(b, mul(unit(sub(b, a)), 1.25)); f.seg(b, e, "aux"); f.angle(b, e, c, 1, 20)
keep(f)
q = reg(6, 2, 0); f = plain("hexa", "A regular hexagon cut into six equilateral triangles from its center O, with one apothem", "Six equilateral triangles.", (-2.5, 2.5, -2.2, 2.2), 250, q, "ABCDEF"); assert close(dist(q[0], q[1]), 2)
for p in q: f.seg(O, p, "aux")
m = mid(q[4], q[5]); f.seg(O, m, "key"); f.right(m, O, q[5], 7); f.dot(O); f.tag(O, "O", at=90); f.point(m, "M", at=-90); keep(f)
f = Fig("hextri", "An equilateral triangle with side 2 cut into 4 small triangles and a regular hexagon with side 1 cut into 6", "Equal perimeters: $4$ pieces and $6$ pieces.", (-.2, 5.2, -.2, 1.95), width=340); a = [(0, 0), (2, 0), (1, r3)]; polygon(f, a); m = [mid(a[0], a[1]), mid(a[1], a[2]), mid(a[2], a[0])]; polygon(f, m, "aux"); c = (4, r3 / 2); q = reg(6, 1, 0, c); polygon(f, q)
for i in range(3): f.seg(q[i], q[i + 3], "aux")
keep(f)
A, B = (0, 0), (2, 0); C, E_ = (2, 2), (0, 2); D = (1, 2 + r3); f = plain("pent07", "A pentagon with equal sides and right angles at A and B, cut into a square and an equilateral triangle", "A square and an equilateral triangle.", (-.6, 2.6, -.5, 4.3), 170, [A, B, C, D, E_], "ABCDE"); assert close(dist(C, D), 2) and close(dist(D, E_), 2); f.seg(E_, C, "aux"); f.right(A, B, E_, 8); f.right(B, A, C, 8); keep(f)
q = reg(7, 1.5, 90); f = Fig("star", "A regular polygon with one side's neighbors extended until they meet at a star point P", "Two exterior angles at the base.", (-2.7, 2.1, -1.9, 2.4), width=250); polygon(f, q); T = inter(q[0], q[1], q[3], q[2]); f.seg(q[1], T, "key"); f.seg(q[2], T, "key"); f.point(T, "P", at=180); f.point(q[1], "A", at=60); f.point(q[2], "B", at=-60); f.angle(q[1], T, q[2], 1, 18); f.angle(q[2], T, q[1], 1, 18); keep(f)
A, B = (0, 0), (2, 0); D, G, K = (0, 2), ray(A, 108, 2), ray(A, 120, 2); f = Fig("bmt25", "A square, a regular pentagon and a regular hexagon on the common side AB, with the points D, G and K", "$AD=AG=AK$.", (-1.5, 3.5, -.5, 3.9), width=280); assert close(ang(G, D, K), 165)
def rp(n):
    p, out = B, [A, B]; d = 0
    for _ in range(n - 2): d += 360 / n; p = ray(p, d, 2); out.append(p)
    return out
for n, r in ((4, "given"), (5, "given"), (6, "given")): polygon(f, rp(n), r)
f.point(A, "A", at=230); f.point(B, "B", at=-50); f.point(D, "D", at=20); f.point(G, "G", at=95); f.point(K, "K", at=180); f.seg(A, D, "key"); f.seg(A, G, "key"); f.seg(A, K, "key"); f.seg(D, G, "key2"); f.seg(G, K, "key2"); keep(f)
q = reg(6, 4 / r3, 90); m = [mid(q[i], q[(i + 1) % 6]) for i in range(6)]; f = Fig("hexmid", "A regular hexagon and the regular hexagon of its midpoints, with half of it shaded", "$Q_1Q_2Q_3Q_4$ is half of a regular hexagon.", (-2.8, 2.8, -2.7, 2.7), width=260); polygon(f, q); polygon(f, m, "aux"); shade(f, *m[:4]); polygon(f, m[:4], "key"); f.dot(O); f.tag(O, "O", at=0)
for i in range(4): f.point(m[i], "Q" + "₁₂₃₄"[i], O)
assert close(dist(O, m[0]), 2) and close(area(m[:4]), 3 * r3); keep(f)
q = reg(6, 2, 0); f = plain("hexace", "A regular hexagon ABCDEF with triangle ACE and segments from the center O to A, C, E", "Three rhombuses, each cut in half.", (-2.5, 2.5, -2.2, 2.2), 240, q, "ABCDEF"); shade(f, q[0], q[2], q[4]); polygon(f, [q[0], q[2], q[4]], "key")
for i in (0, 2, 4): f.seg(O, q[i], "aux")
f.dot(O); f.tag(O, "O", at=180); keep(f)

# G1.7.2
A, B = on(205), on(335); M = mid(A, B); f = circ("chord", "A circle with center O, a chord AB and the perpendicular OM from the center", "$OM\\perp AB$ and $AM=MB$.", 2, 240); f.seg(A, B, "key"); f.seg(O, A, "aux"); f.seg(O, B, "aux"); f.seg(O, M, "key2"); f.right(M, O, B, 8); pts(f, O, A=A, B=B); f.point(O, "O", at=90); f.point(M, "M", at=-90); f.ticks(A, M, 1); f.ticks(M, B, 1); keep(f)
f = Fig("touch", "Two circles touching from outside, and two circles touching from inside, with the centers and the contact point T on one line", "$OP=R+r$ and $OP=R-r$.", (-1.7, 7.7, -1.7, 1.7), width=430); P = (2.4, 0); f.circle(O, 1.5); f.circle(P, .9); f.seg(O, P, "key"); f.seg((1.5, -1.5), (1.5, 1.5), "aux"); f.point(O, "O", at=180); f.point(P, "P", at=0); f.point((1.5, 0), "T", at=135)
c = (5.7, 0); P = (6.3, 0); f.circle(c, 1.5); f.circle(P, .9); f.seg(c, (7.2, 0), "key"); f.seg((7.2, -1.5), (7.2, 1.5), "aux"); f.point(c, "O", at=180); f.point(P, "P", at=90); f.point((7.2, 0), "T", at=35); keep(f)
R, r = 2.6, 1.2; d = 4.6; s = (R - r) / d; an = math.degrees(math.acos(s)); P = (d, 0); A, B = ray(O, an, R), ray(P, an, r); K = add(A, sub(P, B)); assert close(dist(K, A), r) and close(dist(A, B) ** 2, d * d - (R - r) ** 2)
f = Fig("ext", "Two circles with a common external tangent AB, the radii OA and PB, and the parallel PK to AB", "$PK=AB$ and $OK=R-r$.", (-2.9, 6.1, -2.9, 3), width=390); f.circle(O, R); f.circle(P, r); f.seg(lerp(A, B, -.2), lerp(A, B, 1.25), "key"); f.seg(O, A, "key2"); f.seg(P, B, "key2"); f.seg(O, P); f.seg(P, K, "aux"); f.right(A, O, B, 8); f.right(B, P, A, 8); f.right(K, O, P, 8); f.point(O, "O", at=200); f.point(P, "P", at=-40); f.point(A, "A", at=80); f.point(B, "B", at=70); f.point(K, "K", at=170); keep(f)
R = math.sqrt(66.25); f = circ("leh40", "A circle with parallel chords of length 16 and 12 on both sides of the center and the chord midway between them", "The center lies between the two chords.", R, 270, .9); y1, y2 = 1.5, -5.5; ym = -2
for y, r in ((y1, "given"), (y2, "given"), (ym, "key")): w = math.sqrt(R * R - y * y); f.seg((-w, y), (w, y), r); f.seg(O, (w, y), "aux")
f.seg((0, y1), (0, y2), "aux"); f.dot(O); f.tag(O, "O", at=200); f.length((0, y1), (-8, y1), "8", 1); f.length((0, y2), (-6, y2), "6", 1); keep(f)
A, B = (0, 0), (8, 0); C = (20, 0); s = 5 / 20; an = math.degrees(math.acos(s)); D, E_ = ray(A, an, 5), ray(B, an, 3); assert close(dist(D, foot(D, E_, C)), 0)
f = Fig("amc12a", "Touching circles with centers A and B and radii 5 and 3; a common tangent meets line AB at C", "Similar right triangles at $C$.", (-5.6, 21.2, -5.6, 5.8), width=420); f.circle(A, 5); f.circle(B, 3); f.seg(A, C); f.seg(lerp(D, C, -.12), C, "key"); f.seg(A, D, "key2"); f.seg(B, E_, "key2"); f.right(D, A, C, 7); f.right(E_, B, C, 7); f.point(A, "A", at=200); f.point(B, "B", at=-90); f.point(C, "C", at=-90); f.point(D, "D", at=80); f.point(E_, "E", at=70); keep(f)
P, Q = (-5, -math.sqrt(39)), (5, -math.sqrt(39)); A, B = mul(P, 13 / 8), mul(Q, 13 / 8); assert close(dist(A, B), 16.25)
f = circ("amc18", "A circle with radius 13 around O with two circles of radius 5 inside; the centers P, Q and the contact points A, B", "$OPA$ and $OQB$ are straight.", 13, 280, 1.7); f.circle(P, 5); f.circle(Q, 5); f.seg(O, A, "key"); f.seg(O, B, "key"); f.seg(P, Q, "key2"); f.seg(A, B, "key2"); f.point(O, "O", at=90); f.point(P, "P", at=160); f.point(Q, "Q", at=20); f.point(A, "A", O); f.point(B, "B", O); keep(f)
R = 5; A, B, C = (-3, 4), (3, 4), (0, 5); f = circ("sag", "A circle with center O and radius 5, chord AB of length 6 with midpoint M, and C on the arc above it", "$OM=4$ and $MC=1$.", R, 240, .9); f.seg(A, B, "key"); f.seg(O, C, "key2"); f.seg(O, A, "aux"); f.seg(A, C, "key"); f.right((0, 4), O, B, 7); f.point(O, "O", at=-90); f.point(A, "A", O); f.point(B, "B", O); f.point(C, "C", at=90); f.point((0, 4), "M", at=-45); keep(f)
f = Fig("lens", "Two intersecting circles with centers O and P and their common chord AB of length 16", "The chord is perpendicular to $OP$.", (-10.8, 38.8, -17.8, 17.8), width=360); P = (21, 0); f.circle(O, 10); f.circle(P, 17); A, B = (6, 8), (6, -8); assert close(dist(P, A), 17); f.seg(A, B, "key"); f.seg(O, P); f.seg(O, A, "key2"); f.seg(P, A, "key2"); f.right((6, 0), A, P, 7); f.point(O, "O", at=180); f.point(P, "P", at=0); f.point(A, "A", at=100); f.point(B, "B", at=-100); keep(f)
R = math.sqrt(19 ** 2 + 9); f = circ("spr14", "A circle with three equally spaced parallel chords of lengths 38, 38, 34", "The equal chords are equally far from $O$.", R, 250, 1.8)
for y, w in ((3, 19), (-3, 19), (9, 17)): f.seg((-w, y), (w, y), "key"); f.seg(O, (w, y), "aux")
f.seg(O, (0, 9), "key2"); f.dot(O); f.tag(O, "O", at=200); f.length((0, 3), (-19, 3), "19", 1); f.length((0, 9), (-17, 9), "17", 1); keep(f)
h = math.sqrt(265); assert close(19 ** 2 - 4 * 24, 265) and close(17 ** 2 - 24, 265); w, v = 2 * math.sqrt(24), math.sqrt(24)
f = circ("fall11", "Concentric circles with radii 17 and 19 and a chord of the larger one, half of it inside the smaller", "$AC=CM=MD=DB$.", 19, 260, 1.8); f.circle(O, 17); f.seg((-w, h), (w, h), "key"); f.seg(O, (w, h), "aux"); f.seg(O, (v, h), "aux"); f.seg(O, (0, h), "key2"); f.right((0, h), O, (w, h), 7); f.point(O, "O", at=-90); f.point((-w, h), "A", at=110); f.point((w, h), "B", at=70); f.dot((-v, h)); f.dot((v, h)); f.dot((0, h)); keep(f)
P = (41, 0); an = math.degrees(math.acos(9 / 41)); A, B = ray(O, an, 5), ray(P, an + 180, 4); K = ray(O, an, 9); assert close(dist(A, B), 40) and close(dist(K, P), 40)
f = Fig("inner", "Two circles with centers O and P and the common internal tangent AB; the parallel through P meets line OA at K", "$OK=5+4$ and $KP=AB$.", (-6.5, 47, -6.5, 11), width=430); f.circle(O, 5); f.circle(P, 4); f.seg(O, P); f.seg(A, B, "key"); f.seg(O, K, "key2"); f.seg(P, B, "key2"); f.seg(K, P, "aux"); f.right(K, O, P, 7); f.point(O, "O", at=200); f.point(P, "P", at=0); f.point(A, "A", at=20); f.point(B, "B", at=-90); f.point(K, "K", at=90); keep(f)
P = (33, 0); s = 7 / 33; an = math.degrees(math.acos(s)); A, B = ray(O, an, 20), ray(P, an, 13); X = inter(A, B, (20, 0), (20, 1)); assert close(dist(A, X), dist(X, B)) and close(dist(X, A), 2 * math.sqrt(65))
f = Fig("bmmt13", "Two circles touching at T, a common external tangent AB and the common tangent at T meeting it at X", "$XA=XT=XB$.", (-21.5, 47.5, -21.5, 23.5), width=360); f.circle(O, 20); f.circle(P, 13); f.seg(lerp(A, B, -.2), lerp(A, B, 1.2), "key"); f.seg(X, (20, 0), "key2"); f.point(A, "A", at=80); f.point(B, "B", at=80); f.point(X, "X", at=80); f.point((20, 0), "T", at=-130); keep(f)
f = Fig("amc14", "A square of side 2 with eight semicircles on its sides and the circle touching them all; right triangle OMP", "$OM=1$ and $MP=\\frac12$.", (-1.12, 1.12, -1.12, 1.12), width=260); polygon(f, [(-1, -1), (1, -1), (1, 1), (-1, 1)])
for s in (-.5, .5): arc(f, (s, -1), .5, 0, 180); arc(f, (s, 1), .5, 180, 360); arc(f, (-1, s), .5, -90, 90); arc(f, (1, s), .5, 90, 270)
f.circle(O, (math.sqrt(5) - 1) / 2, "key"); f.seg(O, (1, 0), "key2"); f.seg((1, 0), (1, .5), "key2"); f.seg(O, (1, .5), "key2"); f.point(O, "O", at=180); f.point((1, 0), "M", at=0); f.point((1, .5), "P", at=0); keep(f)
A, B, C, D = on(100), on(180), on(250), on(330); M, N = mid(A, B), mid(C, D); assert close(dist(A, B), dist(C, D))
f = circ("eqch", "A circle with equal chords AB and CD and the perpendiculars OM and ON from the center", "$OM$ and $ON$ are the distances from $O$.", 2, 240)
for a, b in ((A, B), (C, D)): f.seg(a, b, "key"); f.seg(O, a, "aux")
f.seg(O, M, "key2"); f.seg(O, N, "key2"); f.right(M, O, A, 7); f.right(N, O, C, 7); pts(f, O, A=A, B=B, C=C, D=D); f.point(M, "M", O); f.point(N, "N", O); f.point(O, "O", at=20); keep(f)
f = Fig("r84", "A rectangle cut by a circle; the line through the center perpendicular to the long sides halves BC and EF", "$PQ$ passes through the center $O$.", (-.7, 14, -4.6, 5.2), width=380); O4 = (6.5, 0); yb = 3.3; R = math.hypot(2.5, yb); ye = math.sqrt(R * R - 3.5 ** 2); f.circle(O4, R); polygon(f, [(0, yb), (13, yb), (13, ye), (0, ye)]); f.seg((6.5, yb), O4, "key"); f.point((0, yb), "A", at=135); f.point((4, yb), "B", at=110); f.point((9, yb), "C", at=70); f.point((0, ye), "D", at=215); f.point((3, ye), "E", at=-120); f.point((10, ye), "F", at=-60); f.point((6.5, yb), "P", at=90); f.point((6.5, ye), "Q", at=-45); f.point(O4, "O", at=-90); keep(f)

# G1.7.3
f = circ("sect", "A sector AOB with central angle 60 degrees shaded in a circle", "The sector $AOB$ and the arc $AB$.", 2, 230); f.poly([O] + [on(t) for t in range(20, 81, 3)], "ff"); f.seg(O, on(20), "key"); f.seg(O, on(80), "key"); arc(f, O, 2, 20, 80, "key"); pts(f, O, A=on(20), B=on(80)); f.point(O, "O", at=230); mark(f, O, on(20), on(80), "60°", 1, 22); keep(f)
f = circ("segm", "Concentric circles with radii 1 and 2 and a chord of the larger one touching the smaller; the segment above it is shaded", "The segment is sector minus triangle.", 2, 250); f.circle(O, 1); f.poly([on(t) for t in range(30, 151, 3)], "ff"); A, B = on(150), on(30); f.seg(A, B, "key"); f.seg(O, A, "key2"); f.seg(O, B, "key2"); f.seg(O, (0, 1), "aux"); f.right((0, 1), O, B, 7); pts(f, O, A=A, B=B); f.point(O, "O", at=-90); f.point((0, 1), "M", at=130); assert close(B[1], 1); keep(f)
A, B, C = (0, 0), (4, 0), (1.2, 2.8); r = 1; f = Fig("near", "A triangle with the band of points at distance at most r outside it: three rectangles and three sectors", "Three rectangles and three sectors.", (-1.5, 5.5, -1.45, 4.3), width=340); T = [A, B, C]
for i in range(3):
    u, v, w = T[i - 1], T[i], T[(i + 1) % 3]; n1 = mul(unit(perp(sub(v, u))), -1); n2 = mul(unit(perp(sub(w, v))), -1); a1 = math.degrees(math.atan2(n1[1], n1[0])); a2 = math.degrees(math.atan2(n2[1], n2[0])); a2 += 360 * (a2 < a1); assert dist(add(mid(u, v), n1), T[(i + 1) % 3]) > dist(mid(u, v), T[(i + 1) % 3]); f.seg(add(u, n1), add(v, n1), "key"); f.seg(v, add(v, n1), "aux"); f.seg(v, add(v, n2), "aux"); arc(f, v, r, a1, a2, "key"); f.poly([v] + [ray(v, a1 + (a2 - a1) * k / 20, r) for k in range(21)], "ff")
polygon(f, T); f.length((2.4, 0), (2.4, -1), "r", 1, True); f.seg((2.4, 0), (2.4, -1), "key2"); keep(f)
q = reg(6, 1, 0); f = Fig("reflect", "A regular hexagon with side 1 in its circle and the six arcs reflected over the sides", "Six equal segments cut from the hexagon.", (-1.12, 1.12, -1.12, 1.12), width=250); f.circle(O, 1, "aux"); polygon(f, q)
for i in range(6): c = add(q[i], q[(i + 1) % 6]); arc(f, c, 1, 60 * i + 180, 60 * i + 240, "key")
keep(f)
q = reg(6, 1, 0); A = q[0]; f = Fig("spot", "A regular hexagon with side 1 and the region reached by a 2-yard rope from the vertex A", "$240^\\circ$ with radius $2$, then twice $60^\\circ$ with radius $1$.", (-1.6, 3.4, -2.3, 2.3), width=300); f.poly([ray(A, t, 2) for t in range(-120, 121, 4)] + [A], "ff"); B, F_ = q[1], q[5]; f.poly([B] + [ray(B, t, 1) for t in range(120, 181, 4)], "ff"); f.poly([F_] + [ray(F_, t, 1) for t in range(180, 241, 4)], "ff"); polygon(f, q); arc(f, A, 2, -120, 120, "key"); arc(f, B, 1, 120, 180, "key"); arc(f, F_, 1, 180, 240, "key"); f.seg(B, ray(B, 120, 1), "aux"); f.seg(F_, ray(F_, 240, 1), "aux"); f.point(A, "A", at=0); f.point(B, "B", at=30); f.point(F_, "F", at=-30); keep(f)
f = Fig("walk", "A square of side 5 with the region within 1 of its boundary: outside with rounded corners, inside with a square hole of side 3", "A band on both sides of the path.", (-1.3, 6.3, -1.3, 6.3), width=250); Sq = [(0, 0), (5, 0), (5, 5), (0, 5)]
outer = []
for c, a in (((5, 5), 0), ((0, 5), 90), ((0, 0), 180), ((5, 0), 270)): outer += [ray(c, a + 9 * k, 1) for k in range(11)]
f.poly(outer, "ff"); polygon(f, outer, "key"); polygon(f, Sq); polygon(f, [(1, 1), (4, 1), (4, 4), (1, 4)], "key"); f.length((1, 1), (4, 1), "3", 1); f.length((0, 0), (0, 5), "5", -1); keep(f)
q = [(0, 0), (2, 0), (1, r3)]; f = Fig("gap", "Three circles of radius 1 touching each other and the triangle of their centers", "The gap is triangle minus three sectors.", (-1.15, 3.15, -1.15, 2.85), width=240)
for p in q: f.circle(p, 1)
polygon(f, q, "key"); keep(f)
f = Fig("vee", "The circle with radius 2 and the graph of y = |x|, bounding a quarter of the disk above it", "A quarter of the disk.", (-2.4, 2.4, -2.4, 2.6), width=240); f.circle(O, 2); f.poly([O] + [on(t) for t in range(45, 136, 3)], "ff"); f.seg(O, on(45, 2.7), "key"); f.seg(O, on(135, 2.7), "key"); f.seg((-2.3, 0), (2.3, 0), "aux"); f.seg((0, -2.3), (0, 2.5), "aux"); f.dot(O); keep(f)
C = (0, 0); A, B = (-14.5, 0), (14.5, 0); x = (400 - 441 + 29 ** 2) / 58 - 14.5; C = (x, math.sqrt(14.5 ** 2 - x * x)); assert close(dist(A, C), 20) and close(dist(B, C), 21); f = Fig("a99", "Right triangle with sides 20, 21, 29 in a circle whose diameter is the side 29; the four regions", "The largest region is half of the disk.", (-16.2, 16.2, -16, 16), width=240); f.circle(O, 14.5); polygon(f, [A, B, C], "key"); f.right(C, A, B, 8); put(f, (0, -7), "C", italic=True); put(f, lerp(O, mul(unit(mid(A, C)), 1), 12.2), "A", italic=True); put(f, lerp(O, mul(unit(mid(B, C)), 1), 12.2), "B", italic=True); put(f, (0, 4), "210"); keep(f)

# G1.7.4
f = Fig("ins", "Three positions of an inscribed angle APB: the center on a side, inside the angle, outside the angle", "$O$ on an arm, inside the angle, and outside.", (-2.4, 12.6, -2.45, 2.5), width=470)
for X, (p, a, b) in ((0, (180, 0, 70)), (5.1, (170, -45, 60)), (10.2, (150, 20, 80))):
    c = (X, 0); P, A, B, D = (on(t, 2, c) for t in (p, a, b, p - 180)); f.circle(c, 2); f.seg(P, A, "key"); f.seg(P, B, "key"); f.seg(c, B, "aux"); f.dot(c)
    if X: f.seg(P, D, "aux"); f.seg(c, A, "aux"); f.point(D, "D", c)
    f.point(P, "P", c); f.point(A, "A", c); f.point(B, "B", c); f.tag(c, "O", at=-90 if X != 5.1 else 100); assert close(2 * ang(P, A, B), ang(c, A, B))
keep(f)
A, B, P, Q, S = on(215), on(325), on(60), on(120), on(270); f = circ("same", "A chord AB seen from P and Q on one arc and from S on the other", "$P$ and $Q$ see the same arc, $S$ sees the other.", 2, 250); f.seg(A, B)
for p, r in ((P, "key"), (Q, "key"), (S, "key2")): f.seg(p, A, r); f.seg(p, B, r)
pts(f, O, A=A, B=B, P=P, Q=Q, S=S); assert close(ang(P, A, B), 55) and close(ang(S, A, B), 125); keep(f)
B = on(90); A, C = on(90 + 2 * 21), on(90 - 2 * 29); f = circ("obt", "A circle through A, B, C with an obtuse angle of 130 degrees at B and the radii OA and OC", "The angle at $B$ sees the large arc.", 2, 250); f.seg(A, B, "key"); f.seg(B, C, "key"); f.seg(A, C); f.seg(O, A, "key2"); f.seg(O, C, "key2"); pts(f, O, A=A, B=B, C=C); f.point(O, "O", at=-90); assert close(ang(B, A, C), 130); keep(f)
ck = lambda h: on(90 - 30 * h); f = circ("clock", "A clock face with the chords from 5 to 12 and from 5 to 10 and the radii to 12 and 10", "The angle at $5$ sees the arc from $10$ to $12$.", 2, 250, .55)
for h in range(1, 13): f.point(ck(h), str(h), O)
f.seg(ck(5), ck(12), "key"); f.seg(ck(5), ck(10), "key"); f.seg(O, ck(10), "aux"); f.seg(O, ck(12), "aux"); f.dot(O); assert close(ang(ck(5), ck(12), ck(10)), 30); keep(f)
q = [on(60 * k) for k in range(6)]; f = circ("six", "Six equally spaced points on a circle and a right triangle with the diameter AB as one side", "One side is a diameter.", 2, 230)
for p in q: f.dot(p)
polygon(f, [q[0], q[3], q[1]], "key"); f.right(q[1], q[0], q[3], 8); f.seg(O, q[1], "aux"); f.dot(O); f.tag(O, "O", at=-90); f.point(q[3], "A", at=180); f.point(q[0], "B", at=0); f.point(q[1], "C", at=60); keep(f)
B = on(0); A = on(110); C1, C2 = on(108), on(-108); f = circ("mma", "A circle with center O, points A and B with a central angle of 110 degrees, and two possible points C", "Two places for $C$.", 2, 270, .6); f.seg(O, A); f.seg(O, B); f.seg(B, C1, "key"); f.seg(B, C2, "key2"); f.seg(O, C1, "aux"); f.seg(O, C2, "aux"); f.point(A, "A", at=135); f.point(C1, "C", at=75); f.point(C2, "C′", O); f.point(B, "B", O); f.point(O, "O", at=200); assert close(ang(B, O, C1), 36); keep(f)
A, B, C = (-1, 0), (1, 0), (0, r3); D, E_ = (-.5, r3 / 2), (.5, r3 / 2); f = Fig("a83", "Equilateral triangle ABC with the circle on diameter AB meeting BC at E", "The angle $AEB$ is right.", (-1.25, 1.25, -1.15, 1.95), width=230); f.circle(O, 1); polygon(f, [A, B, C]); f.seg(A, E_, "key"); f.right(E_, A, B, 8); names(f, [A, B, C], "ABC"); f.point(E_, "E", at=30); f.point(D, "D", at=150); f.point(O, "O", at=-90); keep(f)
A, B, C, D = (-5, 0), (5, 0), (0, 5), (0, -5); K = (3.75, 0); u = unit(sub(K, C)); H = add(C, mul(u, 8)); assert close(dist(O, H), 5); f = circ("a52", "A circle with perpendicular diameters AB and CD and the chord CH crossing AB at K", "Triangles $COK$ and $CHD$ are similar.", 5, 250, 1.1); f.seg(A, B); f.seg(C, D); f.seg(C, H, "key"); f.seg(H, D, "key2"); f.right(O, B, C, 7); f.right(H, C, D, 7); pts(f, O, A=A, B=B, C=C, D=D, H=H); f.point(K, "K", at=60); f.point(O, "O", at=225); keep(f)
q = reg(5, 2, 90); f = circ("pent98", "A regular pentagon ABCDE in a circle with the angle ACE", "The angle at $C$ sees one fifth of the circle.", 2, 240); polygon(f, q); f.seg(q[2], q[0], "key"); f.seg(q[2], q[4], "key"); names(f, q, "ABCDE"); assert close(ang(q[2], q[0], q[4]), 36); keep(f)
A, B, D, C = on(140), on(40), on(200), on(-20); f = circ("par", "Parallel chords AB and DC of a circle joined by the chord AC", "Equal angles along $AC$.", 2, 240); f.seg(A, B, "key"); f.seg(D, C, "key"); f.seg(A, C, "aux"); f.seg(A, D); f.seg(B, C); mark(f, A, C, B, "", 1, 26); mark(f, C, A, D, "", 1, 26); pts(f, O, A=A, B=B, C=C, D=D); assert close(ang(A, B, C), ang(C, A, D)); keep(f)
M, D, L_ = on(225), on(-45), on(90); f = circ("hm98", "A circle of radius 1 with chord MD of length root 2 and the highest point L", "$L$ is as far from $MD$ as possible.", 2, 230); polygon(f, [M, D, L_], "key"); f.seg(O, M, "aux"); f.seg(O, D, "aux"); f.right(O, M, D, 8); pts(f, O, M=M, D=D, L=L_); f.point(O, "O", at=150); keep(f)

# G1.7.5
A, B, C, D = on(150), on(20), on(-35), on(215); X = inter(A, C, B, D); f = circ("cross", "Two chords AC and BD crossing at X inside a circle, with the chord AD", "$\\angle AXB$ is an exterior angle of triangle $AXD$.", 2, 250); f.seg(A, C, "key"); f.seg(B, D, "key"); f.seg(A, D, "aux"); pts(f, O, A=A, B=B, C=C, D=D); f.point(X, "X", at=-90); mark(f, X, B, A, "", 1, 16); mark(f, A, D, C, "", 1, 24); mark(f, D, B, A, "", 2, 24); assert close(ang(X, A, B), (130 + 110) / 2); keep(f)
A, D = on(75), on(-60); B, C = on(155), on(195); P = inter(A, B, D, C); f = Fig("sec", "Two secants from a point P outside a circle meeting it at B, A and C, D, with the chord AC", "$\\angle ACD$ is an exterior angle of triangle $ACP$.", (P[0] - .5, 2.4, -2.4, 2.5), width=360); f.circle(O, 2); f.seg(P, A, "key"); f.seg(P, D, "key"); f.seg(A, C, "aux"); f.point(P, "P", at=180); f.point(A, "A", O); f.point(D, "D", O); f.point(B, "B", O); f.point(C, "C", at=215); mark(f, C, D, A, "", 1, 20); mark(f, A, C, P, "", 2, 26); assert close(ang(P, A, D), (135 - 40) / 2); keep(f)
T, B = on(-90), on(40); C = on(150); f = circ("tanch", "A tangent at T, a chord TB, and the diameter through T", "The angle between tangent and chord.", 2, 260, .55); f.seg((-2.3, -2), (2.3, -2)); f.seg(T, B, "key"); f.seg(T, on(90), "aux"); f.seg(O, B, "aux"); f.point(T, "T", at=-90); f.point(B, "B", O); f.point(on(90), "D", at=90); f.point((2.1, -2), "A", at=90); f.point(O, "O", at=160); mark(f, T, (2, -2), B, "", 1, 24); assert close(ang(T, (2, -2), B), 65); keep(f)
P = (2 / math.sin(math.radians(20)), 0); T1, T2 = on(70), on(-70); assert close(ang(P, T1, T2), 40); f = Fig("ptan", "Two tangents from P touching a circle at A and B, with the radii to A and B", "Right angles at $A$ and $B$.", (-2.3, 6.6, -2.4, 2.5), width=340); f.circle(O, 2); f.seg(P, T1, "key"); f.seg(P, T2, "key"); f.seg(O, T1, "key2"); f.seg(O, T2, "key2"); f.seg(O, P, "aux"); f.right(T1, O, P, 8); f.right(T2, O, P, 8); f.point(P, "P", at=0); f.point(T1, "A", O); f.point(T2, "B", O); f.point(O, "O", at=180); keep(f)
f = Fig("twoarc", "The same chord AB: an angle of 60 degrees at P sees the arc of 120 degrees away from P", "The arc away from $P$ has $120^\\circ$.", (-2.5, 2.5, -2.5, 2.5), width=230); f.circle(O, 2); A, B, P = on(210), on(-30), on(75); f.seg(P, A, "key"); f.seg(P, B, "key"); f.seg(O, A, "aux"); f.seg(O, B, "aux"); arc(f, O, 2, 210, 330, "key2"); pts(f, O, A=A, B=B, P=P); f.point(O, "O", at=160); mark(f, P, A, B, "60°", 1, 26); keep(f)
q = reg(9, 2, 90); f = circ("nine", "A regular polygon with nine vertices A to I on a circle and the chords AD and BF", "Arcs of $40^\\circ$ between neighbors.", 2, 260); polygon(f, q); names(f, q, "ABCDEFGHI", O); f.seg(q[0], q[3], "key"); f.seg(q[1], q[5], "key"); X = inter(q[0], q[3], q[1], q[5]); assert close(ang(X, q[0], q[1]), 60); f.dot(X); keep(f)
R = 25 / 6; a = 2 * math.degrees(math.asin(5 / 2 / R)); A, M, C = on(90 + a, R), on(90, R), on(90 - a, R); assert close(dist(A, C), 8) and close(dist(A, M), 5) and close(M[1] - A[1], 3); f = circ("twice", "A circle with chord AC of length 8 and the midpoint M of the smaller arc AC, with AM = MC = 5", "$M$ is the middle of the arc $AC$.", R, 250, .85); f.seg(A, C, "key"); f.seg(A, M, "key"); f.seg(M, C, "key"); f.seg(O, M, "key2"); f.seg(O, A, "key2"); N = mid(A, C); f.right(N, O, C, 7); pts(f, O, A=A, C=C, M=M); f.point(O, "O", at=-90); f.point(N, "N", at=45); f.length(A, M, "5", 1); f.length(M, C, "5", 1); keep(f)
A, B, C = on(180), on(0), on(36); f = circ("smt12", "A circle with diameter AB and a point C with arc AC four times arc BC", "$[AOC]=[BOC]$.", 2, 250); f.poly([on(t) for t in range(36, 181, 4)], "ff"); f.poly([on(t) for t in range(0, 37, 3)], "ff"); f.seg(A, B); f.seg(A, C, "key"); f.seg(B, C, "key"); f.seg(O, C, "key2"); pts(f, O, A=A, B=B, C=C); f.point(O, "O", at=-90); keep(f)

# G1.7.6
c = (0, 0); an = [80, 165, 235, 330]; T = [on(t, 2) for t in an]
def pole(a, b, R=2): return ray(O, (a + b) / 2, R / math.cos(math.radians((b - a) / 2)))
A, B, C, D = pole(80, 165), pole(165, 235), pole(235, 330), pole(330, 440); f = Fig("pitot", "A convex quadrilateral around a circle with its four contact points and tangent lengths p, q, s, t", "Four pairs of equal lengths.", (-3.4, 4.2, -3.6, 3.4), width=320); polygon(f, [A, B, C, D]); names(f, [A, B, C, D], "ABCD", O); f.circle(O, 2, "key")
for t in T: f.dot(t)
for v, i, j, n in ((A, 0, 1, "p"), (B, 1, 2, "q"), (C, 2, 3, "s"), (D, 3, 0, "t")): f.length(v, T[i], n, 1, True); f.length(v, T[j], n, -1, True); assert close(dist(v, T[i]), dist(v, T[j]))
assert close(dist(A, B) + dist(C, D), dist(B, C) + dist(D, A)); keep(f)
A = (5, 0); r = 2; t = math.sqrt(21); an = math.degrees(math.acos(2 / 5)); B, C = on(an), on(-an); Q = on(18); u = perp(unit(Q)); Pp = inter(Q, add(Q, u), A, B); Rr = inter(Q, add(Q, u), A, C); assert close(dist(A, Pp) + dist(Pp, Rr) + dist(Rr, A), 2 * dist(A, B)); f = Fig("a61", "Tangents AB and AC to a circle and a third tangent PR touching it at Q between them", "$PB=PQ$ and $RC=RQ$.", (-2.3, 5.6, -2.4, 2.5), width=330); f.circle(O, 2); f.seg(A, B, "key"); f.seg(A, C, "key"); f.seg(Pp, Rr, "key2"); f.point(A, "A", at=0); f.point(B, "B", O); f.point(C, "C", O); f.point(Pp, "P", at=70); f.point(Rr, "R", at=-70); f.point(Q, "Q", at=180); keep(f)
f = Fig("bmt13", "Two circles touching each other in a 60 degree angle, with the radii to one side", "$VO=2\\cdot42$ and $VP=2r$.", (-3, 130, -9, 86), width=400); V = (0, 0); w = ray(V, 60, 78); f.seg(V, (125, 0)); f.seg(V, w); c1, c2 = ray(V, 30, 84), ray(V, 30, 28); arc(f, c1, 42, 100, 325, "key"); f.circle(c2, 14, "key2"); f.seg(V, c1, "aux"); f.seg(c1, (c1[0], 0), "key"); f.seg(c2, (c2[0], 0), "key2"); f.right((c1[0], 0), c1, V, 7); f.right((c2[0], 0), c2, V, 7); f.point(V, "V", at=200); f.point(c1, "O", at=40); f.point(c2, "P", at=95); assert close(dist(c1, c2), 56); keep(f)
f = Fig("amc08", "A 60 degree sector AOB with a circle inside touching both radii and the arc", "$OP=2r$, so $OA=3r$.", (-.3, 3.3, -.45, 3), width=230); f.seg(O, (3, 0)); f.seg(O, ray(O, 60, 3)); arc(f, O, 3, 0, 60); c = ray(O, 30, 2); f.circle(c, 1, "key"); f.seg(O, ray(O, 30, 3), "aux"); f.seg(c, (c[0], 0), "key2"); f.right((c[0], 0), c, O, 7); f.point(O, "O", at=200); f.point((3, 0), "A", at=-60); f.point(ray(O, 60, 3), "B", at=60); f.point(c, "P", at=90); f.length(c, (c[0], 0), "r", 1, True); keep(f)
B, C, A = (0, 0), (4, 0), (0, 3); D = foot(B, A, C); E_ = (0, 1.5); f = Fig("smt20", "Right triangle ABC with the circle on BC as diameter meeting AC at D, and the tangent at D meeting AB at E", "$ED=EB$ and $BD\\perp AC$.", (-.7, 4.6, -2.3, 3.5), width=290); f.circle((2, 0), 2); polygon(f, [A, B, C]); f.seg(B, D, "key"); f.seg(E_, D, "key2"); f.right(D, B, C, 7); f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=50); f.point(E_, "E", at=180); assert close(dist(E_, D), 1.5) and close(dot(sub(E_, D), sub(D, (2, 0))), 0); keep(f)
s = 48 / r3; V = (s, 0); c = (s + 4 * r3, 12); T1 = (c[0], 0); T2 = foot(c, V, (s / 2, 24)); assert close(dist(c, T2), 12) and close(dist(V, T2), 4 * r3)
f = Fig("amc24", "An equilateral triangle on a line and a circle of radius 12 touching the line and the triangle; the region between them", "A kite minus a sector.", (-2, 49, -3.5, 26.5), width=380); f.seg((-1.5, 0), (48, 0)); polygon(f, [(0, 0), V, (s / 2, 24)]); f.circle(c, 12); f.seg(c, T1, "key"); f.seg(c, T2, "key"); f.seg(c, V, "aux"); f.right(T1, c, V, 7); f.right(T2, c, V, 7); f.point(V, "V", at=-90); f.point(c, "O", at=45); f.point(T1, "S", at=-90); f.point(T2, "T", at=170); keep(f)

# Review and challenge
A, C = (-3, 0), (3, 0); an = math.degrees(math.acos(1 / 3)); B = ray(O, 2 * an, 3); T = mid(B, C); assert close(dist(O, T), 1); f = circ("a92", "Concentric circles with radii 1 and 3, a diameter AC of the larger and a chord BC touching the smaller at T", "$OT\\parallel AB$.", 3, 300, .65); f.circle(O, 1); f.seg(A, C); f.seg(B, C, "key"); f.seg(A, B, "key2"); f.seg(O, T, "key2"); f.right(B, A, C, 7); f.right(T, O, C, 7); pts(f, O, A=A, B=B, C=C); f.point(T, "T", at=70); f.dot(O); put(f, (.05, -.5), "O", italic=True); keep(f)
R = math.sqrt(48); Z = (0, R); h = R / 2; a = math.sqrt(25 - 12); f = circ("hm23", "A circle with center O, a chord XY of length 12, and the rhombus OAZB with A and B on the chord", "$OAZB$ is a rhombus with side $5$.", R, 270, 1.1); X, Y = (-6, h), (6, h); f.seg(X, Y); q = [O, (a, h), Z, (-a, h)]; polygon(f, q, "key"); f.seg(O, Z, "aux"); f.seg(O, Y, "key2"); f.point(O, "O", at=-90); f.point(Z, "Z", at=90); f.point(X, "X", at=170); f.point(Y, "Y", at=10); f.point((-a, h), "A", at=215); f.point((a, h), "B", at=-60); f.dot((0, h)); keep(f)
A, B, G = (-3, 0), (3, 0), (-1, 0); A1, B1 = (-3, 2), (3, 4); f = Fig("a57", "Diameter AB with a point G on it, perpendiculars AA' and BB' and the midpoint O' of A'B'", "$OO'$ is a midsegment of the trapezoid.", (-3.8, 3.8, -3.3, 4.7), width=270); f.circle(O, 3); f.seg(A, B); f.seg(A, A1, "key"); f.seg(B, B1, "key"); f.seg(A1, B1); f.seg(O, (0, 3), "key2"); f.right(A, A1, B, 7); f.right(B, B1, A, 7); f.point(A, "A", at=215); f.point(B, "B", at=-35); f.point(G, "G", at=-90); f.point(O, "O", at=-90); f.point(A1, "A′", at=100); f.point(B1, "B′", at=80); f.point((0, 3), "O′", at=120); keep(f)
H, Oo, S_, E_ = (0, 0), (20, 0), (26, 8), (0, 8); k = (6 + 8) / 2; Rr = (27, 7); assert close(ang(Oo, H, Rr), 135) and close(ang(S_, Rr, E_), 135) and close(ang(Rr, Oo, S_), 90) and close(area([H, Oo, Rr, S_, E_]), 191)
f = Fig("hmmt26", "Pentagon HORSE with right angles at H, E and R, cut by OS into a trapezoid and a right triangle", "A trapezoid and a right triangle.", (-2.5, 30, -2.6, 10.6), width=400); polygon(f, [H, Oo, Rr, S_, E_]); f.seg(Oo, S_, "key"); f.seg(S_, (26, 0), "aux"); f.seg(Oo, (26, 0), "aux"); f.right(H, Oo, E_, 8); f.right(E_, H, S_, 8); f.point(H, "H", at=215); f.point(Oo, "O", at=-90); f.point(Rr, "R", at=0); f.point(S_, "S", at=80); f.point(E_, "E", at=145); f.length(H, Oo, "20", -1); f.length(E_, S_, "26", 1); keep(f)
P, M1, M2, Oo = (0, 0), (0, 15), (20, 0), (20, 15); F_ = foot(Oo, M1, M2); assert close(dist(M1, F_), 16) and close(dist(M2, F_), 9); R = 27; hh = math.sqrt(R * R - 144); u = unit(sub(M2, M1)); A, B = add(F_, mul(u, -hh)), add(F_, mul(u, hh))
f = Fig("hmmt22", "Two perpendicular chords crossing at P with midpoints M1 and M2, the center O, and the chord AB through the midpoints with its midpoint F", "$OM_1PM_2$ is a rectangle.", (-10, 50, -15, 45), width=310); f.circle(Oo, R); s1 = math.sqrt(R * R - 400); s2 = math.sqrt(R * R - 225); f.seg((0, 15 - s1), (0, 15 + s1)); f.seg((20 - s2, 0), (20 + s2, 0)); f.seg(A, B, "key"); f.seg(Oo, M1, "aux"); f.seg(Oo, M2, "aux"); f.seg(Oo, F_, "key2"); f.right(F_, Oo, M2, 7); f.point(P, "P", at=225); f.point(M1, "M₁", at=30); f.point(M2, "M₂", at=-120); f.point(Oo, "O", at=45); f.point(F_, "F", at=215); f.point(A, "A", Oo); f.point(B, "B", Oo); keep(f)
R = math.sqrt(7 / 3); a = 2 * math.degrees(math.asin(1 / 2 / R)); b = 2 * math.degrees(math.asin(1 / R)); assert close(3 * a + 3 * b, 360); q = []; t = 90
for i in range(3): q.append(on(t, R)); t += a; q.append(on(t, R)); t += b
f = circ("leh19", "A hexagon in a circle whose sides alternate 1, 2, 1, 2, 1, 2, with triangle PQR on two neighboring sides", "The sides rearranged: $1,2,1,2,1,2$.", R, 260, .4); polygon(f, q); f.seg(q[0], q[2], "key"); f.seg(O, q[0], "key2"); f.seg(O, q[2], "key2"); f.dot(O); f.tag(O, "O", at=0); f.point(q[0], "P", O); f.point(q[1], "Q", O); f.point(q[2], "S", O); assert close(dist(q[0], q[2]), math.sqrt(7)) and close(ang(O, q[0], q[2]), 120) and close(ang(q[1], q[0], q[2]), 120); keep(f)
r = 9 + 3 * r3; x = r / math.tan(math.radians(60)); A, B, c = (0, 0), (12, 0), (x, r); assert close(12 - x, r / math.tan(math.radians(75))); f = Fig("pumac20", "Side AB of a hexagon around a circle with center O, the contact point T and the angles 60 and 75 degrees", "$AT$ and $TB$ from two right triangles.", (-4, 24, -2.6, 16.5), width=330); f.seg(A, B, "key"); f.seg(A, ray(A, 120, 5)); f.seg(B, ray(B, 30, 8)); f.seg(c, (x, 0), "key2"); f.seg(c, A, "aux"); f.seg(c, B, "aux"); arc(f, c, r, 168, 372, "given"); f.right((x, 0), c, B, 8); f.point(A, "A", at=230); f.point(B, "B", at=-60); f.point(c, "O", at=90); f.point((x, 0), "T", at=-90); mark(f, A, B, c, "60°", 1, 26); keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def cp(a, r=3.0, c=O): return add(c, mul(deg(a), r))
V = [O, (3.0, 0.0), (4.2, 2.4), (1.6, 4.4), (-1.0, 2.4)]; Z = dict(zip("ABCDE", V)); Z.update({n: add(V[i], mul(unit(sub(V[i], V[i - 1])), 1.3)) for i, n in enumerate("abcde")})
keep(draw("c-open", "A convex pentagon with the turn at each corner marked", "The five turns make one full turn, $360^\\circ$.", Z, given="ABCDEA", aux="Aa Bb Cc Dd Ee", ang="A:aB B:bC C:cD D:dE E:eA", hide="a b c d e", names={k: "" for k in "ABCDE"}, rad=20))
V = ngon(8, 3.0, 22.5); Z = {"p%d" % i: v for i, v in enumerate(V)}; Z["q"] = add(V[7], mul(unit(sub(V[7], V[6])), 1.5)); lo = [i for i in range(8)]
Z["q"] = add(V[6], mul(unit(sub(V[6], V[5])), 1.6))
keep(draw("p-col8", "A regular octagon with an exterior angle of 45 degrees and an interior angle of 135 degrees", "The exterior angle is $45^\\circ$ and the interior angle $135^\\circ$.", Z, given="-".join("p%d" % i for i in range(8)) + "-p0", aux="p6-q", ang="p6:p5-p7=135°", ang2="p6:q-p7=45°", hide=" ".join(Z)))
def hexa(R, a0=0.0, c=O): return {k: add(p, c) for k, p in zip("ABCDEF", ngon(6, R, a0))}
Z = {**hexa(10.0), "O": O}
keep(draw("p-54h", "The regular hexagon in a circle of radius 10, cut into six equilateral triangles", "Six equilateral triangles with side $10$.", Z, given="ABCDEFA", aux="AD BE CF", circ=[("O", 10, g)], fill="OAB", lens="OA=10", names={k: "" for k in Z}))
Z = {**hexa(4 * s), "O": O}; Z["M"], Z["N"] = mid(Z["B"], Z["C"]), mid(Z["E"], Z["F"]); assert near(dist(Z["M"], Z["N"]), 12)
keep(draw("p-78", "The regular hexagon with the distance 12 between opposite sides", "The distance $12$ is two apothems.", Z, given="ABCDEFA", key="MN", aux="OB OC", right="M:OB N:OE", lens="MN=12; BC=s", names={k: "" for k in Z}))
Z = {**hexa(1.0, 0.0, (3.0, 0.0)), "O": (3.0, 0.0), "p": (0.0, -s / 2), "q": (1.0, -s / 2), "r": (1.0, 1 - s / 2), "t": (0.0, 1 - s / 2)}
keep(draw("p-hm02", "A square and a regular hexagon with the same side s", "Both have the side $s$.", Z, given="ABCDEFA pqrtp", aux="AD BE CF", fill="pqrt", lens="EF=s; pq=s", names={k: "" for k in "ABCDEFO"}, hide="p q r t"))
V = ngon(15, 3.0, 90); Z = {"p%d" % i: v for i, v in enumerate(V)}; Z["M"] = mid(V[7], V[8]); Z["O"] = O
keep(draw("p-15", "A regular 15-gon with a line of symmetry through a vertex and the angle of 24 degrees at the center", "One of the $15$ lines of symmetry, and the smallest turn, $24^\\circ$.", Z, given="-".join("p%d" % i for i in range(15)) + "-p0", key="p0-M", key2="O-p3 O-p4", ang2="O:p3-p4=24°", names={"M": "", "O": ""}, hide=" ".join("p%d" % i for i in range(15)), rad=30))
P = (1.6, 0.0); h = math.sqrt(9 - 1.6 ** 2); u, v = chord(P, 130, 3.0)
Z = {"O": O, "P": P, "A": (1.6, h), "B": (1.6, -h), "C": u, "D": v}; Z["F"] = foot(O, u, v)
keep(draw("c-chord", "The chord through P perpendicular to OP and another chord through P", "The chord $AB$ is perpendicular to $OP$. Any other chord through $P$ is closer to $O$.", Z, key="AB", given="OP", aux="CD OF", circ=[("O", 3, g)], right="P:OA F:OD", names={"C": "", "D": "", "F": ""}, at={"P": -30}))
def halfch(R, d, **k): h = math.sqrt(R * R - d * d); return {"O": O, "M": (0.0, d), "A": (-h, d), "B": (h, d)}
Z = halfch(15.0, 12.0); Z["C"] = (0.0, 15.0)
keep(draw("p-leh7", "The circle of radius 15 with a chord 12 from the center", "The chord is $12$ from the center and $3$ from the end of the radius.", Z, given="AB OC", key="OB MB", circ=[("O", 15, g)], right="M:OB", lens="OM=12; OB=15; MB=9", names={"A": "", "B": "", "M": "", "C": ""}))
Z = halfch(12.0, 6.0); Z["C"] = (0.0, 12.0)
keep(draw("p-73", "The chord that bisects a radius of length 12 at a right angle", "The chord halves the radius $OC$.", Z, given="AB OC", key="OB MB", circ=[("O", 12, g)], right="M:OB", ticks="OM MC", lens="OB=12; OM=6", names={"A": "", "B": "", "M": ""}))
Z = halfch(5 * r2, 5.0)
keep(draw("p-18b", "A chord of length 10 at distance 5 from the center", "A right triangle with legs $5$ and $5$.", Z, given="AB OM", key="OB MB", circ=[("O", 5 * r2, g)], right="M:OB", lens="MB=5; OM=5; OB=R", names={"A": "", "B": "", "M": ""}))
Z = {"A": (-15.0, 15.0), "B": (15.0, 15.0), "C": (15.0, -15.0), "D": (-15.0, -15.0), "O": O, "E": (-8.0, 15.0), "F": (8.0, 15.0), "M": (0.0, 15.0)}
keep(draw("p-mbmt16", "The square with side 30 and the circle of radius 17 about its center", "The circle passes just outside the midpoint of each side.", Z, given="ABCDA", key="OF MF", aux="OM", circ=[("O", 17, "key2")], right="M:OF", lens="OF=17; OM=15", names={"M": ""}, at={"E": 70, "F": 110}))
R, r = 3.0, 1.8; Z = {"O": O, "M": (0.0, r), "B": (math.sqrt(R * R - r * r), r), "A": (-math.sqrt(R * R - r * r), r)}
keep(draw("p-69", "Two concentric circles with a chord of the larger one touching the smaller one", "$R^2-r^2=a^2$.", Z, given="AB", key="OB OM", circ=[("O", R, g), ("O", r, g)], right="M:OB", lens="MB=a; OB=R; OM=r", names={"A": "", "B": "", "M": ""}))
Z = {}; cs = []; cv = []
for i, (x, d) in enumerate(((0.0, 1.2), (5.0, 2.0), (10.8, 2.9))):
    cs += [((x, 0.0), 1.0, g), ((x + d, 0.0), 1.0, g)]; cv += [([(x - 1, 1.0), (x + d + 1, 1.0)], "key"), ([(x - 1, -1.0), (x + d + 1, -1.0)], "key")]
    if d == 2.0: cv.append(([(x + 1, -1.7), (x + 1, 1.7)], "key2"))
    if d > 2:
        al = math.asin(2 / d); m_ = (x + d / 2, 0.0)
        for sg in (1, -1): u_ = (math.cos(al), sg * math.sin(al)); cv.append(([sub(m_, mul(u_, 1.8)), add(m_, mul(u_, 1.8))], "key2")); assert near(abs(-u_[1] * d / 2), 1)
keep(draw("p-52", "Two equal circles overlapping, touching and apart, with their common tangents", "Two, three and four common tangents.", {"z": O}, circ=cs, curves=cv, hide="z"))
Z = {"O": O, "A": (2.0, 0.0), "B": mul(deg(80), 2.0), "C": (3.2, 0.0), "D": mul(deg(50), 3.2)}
keep(draw("c-arc", "Two arcs of equal length about O with different radii", "Equal lengths: $80^\\circ$ with radius $2$ and $50^\\circ$ with radius $3.2$.", Z, aux="OC OB OD", curves=[(arcp(O, 2, 0, 80), "key"), (arcp(O, 3.2, 0, 50), "key2")], names={k: "" for k in "ABCD"}))
V = ngon(3, 2 * s, 90); cv = []; Z = dict(zip("ABC", V)); kk = ""
for i in range(3):
    a, b = V[i], V[(i + 1) % 3]; n = mul(perp(unit(sub(b, a))), -1); th = math.degrees(math.atan2(n[1], n[0])); Z["u%d" % i], Z["v%d" % i] = add(a, mul(n, 3)), add(b, mul(n, 3)); kk += " u%d-v%d" % (i, i); cv.append((arcp(a, 3, th - 120, th), "key"))
keep(draw("ex-08near", "The equilateral triangle with side 6 and the region within 3 of it: three rectangles and three sectors", "Three rectangles and three sectors.", Z, given="ABCA", key=kk.strip(), aux=" ".join("%s-u%d %s-v%d" % ("ABC"[i], i, "ABC"[(i + 1) % 3], i) for i in range(3)), curves=cv, lens="BC!=6", names={k: "" for k in "ABC"}, hide=" ".join(k for k in Z if len(k) > 1)))
def on(rad_=3.0, **k): return {"O": O, **{n: mul(deg(a), rad_) for n, a in k.items()}}
Z = on(A=240, B=300, P=262)
keep(draw("c-ins", "A chord AB as long as the radius with P on the smaller arc", "$P$ sees the larger arc, which has $300^\\circ$.", Z, given="OABO", key="APB", circ=[("O", 3, g)], ang="O:AB=60°"))
Z = {"C": mul(deg(180 - 2 * math.degrees(math.asin(.6))), 3), "O": O, "A": (-3.0, 0.0), "B": (3.0, 0.0)}; assert near(dist(Z["C"], Z["A"]), 3.6)
keep(draw("ex-07", "The right triangle with sides 3.6, 4.8 and 6 in the circle of radius 3", "The longest side is a diameter.", Z, given="ABCA", circ=[("O", 3, g)], right="C:AB", lens="AB=6; AC!=3.6; BC+=4.8", names={k: "" for k in "ABC"}, at={"O": 90}))
Z = on(B=0, A=180, C=50)
keep(draw("p-10b", "The diameter AB with C on the circle and the central angle COB of 50 degrees", "$\\angle CAB$ sees the arc $CB$.", Z, given="AB", key="AC", key2="OC", circ=[("O", 3, g)], ang2="O:BC=50°", ang="A:BC", at={"O": -90}))
Z = on(B=0, A=180, C=60)
keep(draw("p-66", "The diameter AB with C on the circle and the central angle BOC of 60 degrees", "Triangle $ABC$ has angles $30^\\circ$, $60^\\circ$ and $90^\\circ$.", Z, given="ABC", key="AC", key2="OC", circ=[("O", 3, g)], ang2="O:BC=60°", ang="A:BC=30°", right="C:AB", at={"O": -90}))
a1, a2 = 2 * math.degrees(math.atan2(3, 4)), 2 * math.degrees(math.atan2(5, 12)); c2 = (10.4, 0.0)
Z = {"A": (-2.5, 0.0), "B": (2.5, 0.0), "C": mul(deg(a1), 2.5), "D": add(c2, (-6.5, 0.0)), "E": add(c2, (6.5, 0.0)), "F": add(c2, mul(deg(a2), 6.5))}; assert near(dist(Z["B"], Z["C"]), 3) and near(dist(Z["E"], Z["F"]), 5)
keep(draw("p-23", "The 3-4-5 and 5-12-13 right triangles in their circles", "The hypotenuses $5$ and $13$ are diameters.", Z, given="ABCA DEFD", circ=[(O, 2.5, "key"), (c2, 6.5, "key")], right="C:AB F:DE", lens="AB+=5; DE=13", names={k: "" for k in "ABCDEF"}))
Z = {"C": O, "A": (3.0, 0.0), "B": mul(deg(60), 3), "D": (-3.0, 0.0)}
keep(draw("p-56", "The equilateral triangle ABC with the circle about C through A and B and the point D opposite A", "$\\angle ACB$ is the central angle and $\\angle ADB$ the inscribed angle of the arc $AB$.", Z, given="ABC DA", key="DB", circ=[("C", 3, g)], ang="C:AB=60°", ang2="D:AB=30°", at={"C": -90}))
Z = on(A=100, B=222, C=341)
keep(draw("p-69a", "Triangle ABC in a circle with arcs of 122, 119 and 119 degrees", "The arcs $AB$, $BC$, $CA$ have $122^\\circ$, $119^\\circ$, $119^\\circ$.", Z, given="ABCA", aux="OA OB OC", circ=[("O", 3, g)]))
Z = on(A=70, B=160, C=235, D=330, P=115, Q=200, R=280, S=20)
keep(draw("p-54q", "A quadrilateral ABCD in a circle with an angle inscribed in each of the four outer arcs", "Each orange angle sees the whole circle except its own arc.", Z, given="ABCDA", key2="APB BQC CRD DSA", circ=[("O", 3, g)], hide="O"))
Z = {"A": mul(deg(210), 3), "B": mul(deg(330), 3), "P": (0.0, 3.0), "Q": (0.0, 1.2), "S": (0.0, 5.0)}
keep(draw("c-arcs", "Points Q inside, P on and S outside a circle, all seeing the chord AB", "$\\angle AQB>\\angle APB>\\angle ASB$.", Z, given="AB", key="APB", key2="AQB", aux="ASB", circ=[(O, 3, g)], at={"P": 60, "S": 90, "Q": 90}))
Z = on(A=200, B=310, C=35, D=95); Z["X"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(angle_at(Z["X"], Z["A"], Z["B"]), 85)
keep(draw("p-x1", "The chords AC and BD crossing at X, with arcs of 110 and 60 degrees", "The arcs $AB$ and $CD$ have $110^\\circ$ and $60^\\circ$.", Z, given="AC BD", circ=[("O", 3, g)], curves=[(arcp(O, 3, 200, 310), "key"), (arcp(O, 3, 35, 95), "key")], ang="X:AB=85°", hide="O"))
Z = {"O": O, "P": (17.0, 0.0)}; Z["T"] = [t for t in tangents(Z["P"], O, 8) if t[1] > 0][0]; assert near(dist(Z["P"], Z["T"]), 15)
keep(draw("p-t15", "The tangent from P to the circle of radius 8 with OP = 17", "$OT\\perp PT$.", Z, given="OT", key="PT", aux="OP", circ=[("O", 8, g)], right="T:OP", lens="OP=17; OT=8; PT=15"))
def tq(a, r=1.0):
    """Quadrilateral around the unit circle with tangency points at the angles a."""
    return [mul(deg((a[i] + a[(i + 1) % 4] + (360 if i == 3 else 0)) / 2), r / math.cos(math.radians(((a[(i + 1) % 4] + (360 if i == 3 else 0)) - a[i]) / 2))) for i in range(4)]
q = tq([20, 118, 215, 300]); Z = dict(zip("ABCD", q)); assert near(dist(q[0], q[1]) + dist(q[2], q[3]), dist(q[1], q[2]) + dist(q[3], q[0]))
keep(draw("p-side", "A quadrilateral ABCD with a circle touching all four sides", "Drawn with other lengths. $AB+CD=BC+DA$.", Z, given="ABCDA", circ=[(O, 1, "key")]))
Z = {"O": O, "C": (75.0, 0.0), "T": (100.0, 0.0), "D": mul(deg(90), 75)}
keep(draw("r-18roll", "Circle B rolling inside circle A, drawn with radius 25", "Drawn with $r=25$, when circle $B$ turns out its circumference $4$ times.", Z, circ=[("O", 100, g), ("C", 25, "key"), ("D", 25, "aux")], names={"O": "", "C": "", "D": ""}, at={"T": 0}))
Z = on(A=195, B=345, P=70); assert near(angle_at(Z["P"], Z["A"], Z["B"]), 75)
keep(draw("r-arc", "The inscribed angle APB of 75 degrees and the arc of 150 degrees that it sees", "The arc has twice the angle, $150^\\circ$.", Z, given="OA OB", key="APB", circ=[("O", 3, g)], curves=[(arcp(O, 3, 195, 345), "key2")], ang="P:AB=75°", ang2="O:AB=150°", at={"O": 90}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
V = ngon(14, 3.0, 90 + 180 / 14); Z = {"p%d" % i: v for i, v in enumerate(V)}; Z["q"] = add(V[7], mul(unit(sub(V[7], V[6])), 1.9)); assert near(angle_at(V[7], Z["q"], V[8]), 180 / 7) and near(angle_at(V[7], V[6], V[8]), 6 * 180 / 7)
keep(draw("p-pu10", "A regular polygon with 14 sides, one of them extended to show an exterior angle", "An interior angle (orange) is six times the exterior angle beside it.", Z, given="-".join("p%d" % (i % 14) for i in range(15)), aux="p7-q", ang="p7:q-p8", ang2="p7:p6-p8", hide=" ".join(Z), rad=34))
V = ngon(8, 3.0, 22.5); Z = {"p%d" % i: v for i, v in enumerate(V)}
keep(draw("p-diag", "An octagon with the five diagonals from one vertex", "The same count in an octagon: $8-3=5$ diagonals from each vertex, and $\\frac{8\\cdot5}2=20$ in all.", Z, given="-".join("p%d" % (i % 8) for i in range(9)), key=" ".join("p2-p%d" % i for i in (4, 5, 6, 7, 0)), hide=" ".join(Z)))
An = [100, 124, 132, 116, 108, 140]; d_ = [0.0]
for a in An[1:]: d_.append(d_[-1] + 180 - a)
assert near(d_[-1] + 180 - An[0], 360); U = [deg(x) for x in d_]
a11, a12, a22 = sum(u[0] ** 2 for u in U), sum(u[0] * u[1] for u in U), sum(u[1] ** 2 for u in U); sx, sy = sum(u[0] for u in U), sum(u[1] for u in U); D_ = a11 * a22 - a12 ** 2
lx, ly = (sx * a22 - sy * a12) / D_, (sy * a11 - sx * a12) / D_; L_ = [1 - lx * u[0] - ly * u[1] for u in U]; assert min(L_) > .3
Q = [O]
for u, l in zip(U, L_): Q.append(add(Q[-1], mul(u, l)))
assert dist(Q[6], O) < 1e-9; Z = dict(zip("ABCDEF", Q[:6]))
for i, k in enumerate("ABCDEF"): assert near(angle_at(Z[k], Z["ABCDEF"[i - 1]], Z["ABCDEF"[(i + 1) % 6]]), An[i], 1e-5)
c_ = mul(add(add(add(Q[0], Q[1]), add(Q[2], Q[3])), add(Q[4], Q[5])), 1 / 6)
keep(draw("p-76", "A convex hexagon with the angles 100, 108, 116, 124, 132 and 140 degrees", "The six angles $100^\\circ,108^\\circ,\\ldots,140^\\circ$ have the average $120^\\circ$.", Z, given="ABCDEFA", text=[(lerp(Z[k], c_, .24), "%d°" % An[i]) for i, k in enumerate("ABCDEF")], hide="A B C D E F"))
Z = {"A": O, "a": mul(deg(20), 2), "b": mul(deg(65), 2), "B": (6.5, 0.0), "c": add((6.5, 0.0), mul(deg(20), 3)), "d": add((6.5, 0.0), mul(deg(50), 3))}
keep(draw("ex-02", "Circle A with an arc of 45 degrees and the larger circle B with an arc of 30 degrees, equally long", "The two marked arcs are equally long, so $B$ is larger.", Z, aux="aAb cBd", circ=[("A", 2, g), ("B", 3, g)], curves=[(arcp(O, 2, 20, 65), "key"), (arcp((6.5, 0.0), 3, 20, 50), "key")], text=((mul(deg(42.5), 1.15), "45°"), (add((6.5, 0.0), mul(deg(35), 2.1)), "30°")), hide="a b c d", at={"A": 225, "B": 225}, width=430))
Z = cyc("ABCD", (200, 325, 45, 120), 3.0); Z.update(cyc("PQRS", (262, 5, 82, 160), 3.0)); f_ = [angle_at(Z[p], Z[q], Z[r_]) for p, q, r_ in ("PAB", "QBC", "RCD", "SDA")]; assert near(sum(f_), 540)
keep(draw("r-circ", "A quadrilateral in a circle with an inscribed angle in each of the four arcs", "Four inscribed angles, one in each arc.", Z, given="ABCDA", key="APBQCRDSA", circ=[(O, 3, g)], ang2="P:AB Q:BC R:CD S:DA", hide="A B C D P Q R S", rad=18))
H_ = [O]
for l, a in zip((2.0, 1.3, 1.6, 1.7), (0, 60, 120, 180)): H_.append(add(H_[-1], mul(deg(a), l)))
H_.append(meet(H_[-1], add(H_[-1], deg(240)), O, deg(300))); Z = {"p" + k: add(v, (4.6, 0.0)) for k, v in zip("ABCDEF", H_)}; Z.update({"q" + k: v for k, v in zip("ABC", (O, (2.6, 0.0), (1.3, 1.3 * s)))})
for i in range(6): assert near(angle_at(H_[i], H_[i - 1], H_[(i + 1) % 6]), 120)
keep(draw("r-61", "An equilateral triangle and a hexagon with six angles of 120 degrees", "Every angle is $60^\\circ$ in the triangle and $120^\\circ$ in the hexagon, whose sides need not be equal.", Z, given=cl_("q", "ABCA"), key=cl_("p", "ABCDEFA"), ang="qA:qB-qC=60° pA:pB-pF=120°", hide=" ".join(Z)))
# ---- end of the figure pass ----
done()
