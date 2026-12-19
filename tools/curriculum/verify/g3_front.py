#!/usr/bin/env python3
"""Independent verification of the Prerequisites self-check in geometry-3's front matter
(js/data/curriculum/geometry-3/matter.js). Each answer is recomputed from the configuration, in
coordinates where there is one; then the file's answers are compared (common.finish).

usage: python3 tools/curriculum/verify/g3_front.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}
S = sp.sqrt
# Intersecting chords: PA*PB = PC*PD.
V["pre-power"] = sp.Rational(4 * 6, 3)
# Ptolemy: build the equilateral triangle on the unit circle scaled to side 7 and find P on arc BC
# with PB = 3, then measure PC and PA.
R = 7 / S(3)
A = sp.Matrix([0, R]); B = sp.Matrix([-sp.Rational(7, 2), -R / 2]); C = sp.Matrix([sp.Rational(7, 2), -R / 2])
t = sp.symbols("t", real=True)
P = sp.Matrix([R * sp.cos(t), R * sp.sin(t)])
sols = [s for s in sp.solve(sp.Eq(sp.simplify((P - B).dot(P - B)), 9), t)]
found = []
for s in sols:
    Pn = P.subs(t, s).evalf(40)
    if Pn[1] < -R / 2:            # the arc BC not containing A lies below the chord BC
        found.append((sp.N((Pn - C).norm(), 30), sp.N((Pn - A).norm(), 30)))
assert len(found) == 1 and abs(found[0][0] - 5) < 1e-25, found
V["pre-ptolemy"] = sp.nsimplify(found[0][1], tolerance=1e-20)
# Median from A in the 13-14-15 triangle, in coordinates: B=(0,0), C=(14,0), A=(5,12).
A2 = sp.Matrix([5, 12]); assert A2.norm() == 13 and (A2 - sp.Matrix([14, 0])).norm() == 15
V["pre-stewart"] = (A2 - sp.Matrix([7, 0])).norm()
# Law of cosines, angle opposite 7 in the 5-7-8 triangle.
V["pre-cosines"] = sp.deg(sp.acos(sp.Rational(5**2 + 8**2 - 7**2, 2 * 5 * 8)))
# Extended sine law: a triangle with BC = 6 and angle A = 30 degrees; take B, C on a circle and measure.
Rr = sp.Rational(6) / (2 * sp.sin(sp.pi / 6))
V["pre-sines"] = sp.simplify(Rr)
# Ceva: (BD/DC)(CE/EA)(AF/FB) = 1, checked by mass points in coordinates.
Aw, Bw, Cw = sp.Matrix([0, 0]), sp.Matrix([1, 0]), sp.Matrix([0, 1])
# Masses with BD/DC = mC/mB = 2 and CE/EA = mA/mC = 3 put the common point at their weighted average.
mA, mB, mC = sp.symbols("mA mB mC", positive=True)
sol = sp.solve([sp.Eq(mC / mB, 2), sp.Eq(mA / mC, 3), sp.Eq(mA + mB + mC, 1)], [mA, mB, mC], dict=True)[0]
X = (sol[mA] * Aw + sol[mB] * Bw + sol[mC] * Cw)          # the common point
# line CX meets AB (y = 0) at F
u = sp.symbols("u")
F = Cw + u * (X - Cw); us = sp.solve(F[1], u)[0]; F = F.subs(u, us)
V["pre-ceva"] = sp.simplify((F - Aw).norm() / (Bw - F).norm())
# Ellipse foci.
V["pre-ellipse"] = 2 * S(25 - 9)
# Triangle area from coordinates.
M = sp.Matrix([[4 - 1, 7 - 1], [6 - 2, 1 - 2]])
V["pre-area"] = abs(M.det()) / 2
# Area in space by the cross product.
V["pre-cross"] = sp.Matrix([1, 2, 2]).cross(sp.Matrix([2, -1, 2])).norm() / 2
# (1+i)^8.
V["pre-complex"] = sp.expand((1 + sp.I) ** 8)

finish("geometry-3/front", V)
