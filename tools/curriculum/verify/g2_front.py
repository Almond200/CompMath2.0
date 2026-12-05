#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in geometry-2's front matter
(js/data/curriculum/geometry-2/matter.js). Each answer is recomputed from the configuration, in
coordinates where there is one; then the file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
S = sp.sqrt
# Inscribed angle: place O at the origin, A and B at 130 degrees apart, C on the major arc; measure angle ACB.
th = sp.rad(130)
A, B = sp.Matrix([1, 0]), sp.Matrix([sp.cos(th), sp.sin(th)])
C = sp.Matrix([sp.cos(sp.rad(250)), sp.sin(sp.rad(250))])     # on the major arc (between 130 and 360 degrees)
u, v = A - C, B - C
V["pre-inscribed"] = sp.nsimplify(sp.deg(sp.acos(sp.N(u.dot(v) / (u.norm() * v.norm()), 30))), tolerance=1e-12)
# Tangent: OT = 5 perpendicular to PT = 12.
V["pre-tangent"] = S(5**2 + 12**2)
# Tangential quadrilateral: tangent lengths w,x,y,z from A,B,C,D with AB=w+x, BC=x+y, CD=y+z; DA=z+w.
w, x, y, z = sp.symbols("w x y z")
sol = sp.solve([w + x - 7, x + y - 9, y + z - 8], [x, y, z], dict=True)[0]
V["pre-tangential"] = sp.simplify((z + w).subs(sol))
# Parallel line: coordinates, A at origin, AB along a ray, D at 4/10 of AB; DE = (AD/AB) BC.
Bp, Cp = sp.Matrix([10, 0]), sp.Matrix([3, 7]) * sp.Rational(15, 1) / sp.Matrix([3, 7]).norm()
Cp = Bp + (Cp)  # any C with BC = 15
D, E = Bp * sp.Rational(4, 10), Cp * sp.Rational(4, 10)
assert sp.simplify((Cp - Bp).norm() - 15) == 0
V["pre-parallel"] = sp.simplify((E - D).norm())
# Shared height: B=(0,0), C=(5,0), A=(1,h) with area 40; D=(2,0).
h = sp.Rational(16)
Aa, Bb, Cc, Dd = (1, h), (0, 0), (5, 0), (2, 0)
area = lambda P, Q, R: abs((Q[0]-P[0])*(R[1]-P[1]) - (R[0]-P[0])*(Q[1]-P[1])) / 2
assert area(Aa, Bb, Cc) == 40
V["pre-shared"] = area(Aa, Bb, Dd)
# Altitude to the hypotenuse: distance from the right-angle vertex to the line through (6,0) and (0,8).
V["pre-altitude"] = sp.Rational(abs(8*0 + 6*0 - 48)) / S(8**2 + 6**2)
# Angle bisector: B=(0,0), C=(10,0), A with AB=6, AC=9; D is where the bisector from A meets BC.
ax = sp.Rational(6**2 - 9**2 + 10**2, 20); ay = S(36 - ax**2)
Ab = sp.Matrix([ax, ay]); dirn = (sp.Matrix([0, 0]) - Ab) / 6 + (sp.Matrix([10, 0]) - Ab) / 9
t = -ay / dirn[1]
V["pre-bisector"] = sp.simplify(Ab[0] + t * dirn[0])
# Heron by coordinates: B=(0,0), C=(14,0), AB=13, AC=15.
ax = sp.Rational(13**2 - 15**2 + 14**2, 28); ay = S(169 - ax**2)
V["pre-heron"] = sp.Rational(14) * ay / 2
# The line through (1,2) and (3,8) at x=0.
V["pre-coords"] = 2 + (0 - 1) * sp.Rational(8 - 2, 3 - 1)
# Opposite side: 12 sin 60.
V["pre-trig"] = sp.simplify(12 * sp.sin(sp.pi / 3))

finish("geometry-2/front", V)
