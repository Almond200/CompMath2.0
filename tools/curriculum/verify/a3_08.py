"""Independent computations for A3.8."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = len(range(1,20,2))
V["p1"] = s.chebyshevt(7,x).expand().coeff(x,7)
V["p2"] = s.Poly(s.chebyshevt(6,x)-1,x).sqf_part().degree()
V["p3"] = len({R(i,d) for d in (4,3) for i in range(2*d)})
V["p4"] = s.Poly(s.chebyshevt(8,x)-x,x).count_roots(0,1)
V["p5"] = s.cos(2*s.atan(2)).expand(trig=True)
V["p6"] = R(-4,5)/(1-R(3,5))
V["p7"] = (s.chebyshevt(4,2)-1)/8
V["p8"] = s.degree(s.gcd(s.chebyshevt(9,x)-1,s.diff(s.chebyshevt(9,x),x)))
V["c2"] = "AB"[int(bool(R(1,2)>R(1,4)))]
V["p9"] = 3*0+4*1
V["p10"] = s.sqrt(4**2+3**2)
V["r1"] = s.chebyshevt(3,2)
V["r2"] = s.degree(s.chebyshevt(3,s.chebyshevt(7,x)),x)
V["r3"] = len(range(5))
V["r4"] = R(-6,10)
V["r5"] = s.expand(s.chebyshevt(10,x)).coeff(x,10)
V["r6"] = s.Poly(s.chebyshevt(5,x)+1,x).sqf_part().degree()
V["r7"] = s.chebyshevt(12,R(1,2))
V["r8"] = s.cos(s.pi/8)*s.cos(s.pi/4)
V["r9"] = R(1-9,10)
V["r10"] = len({0,1,2})
V["r11"] = s.chebyshevt(100,0)
V["r12"] = s.sqrt(1+1)
V["h1"] = sum(s.solve(s.chebyshevt(5,x)-1,x))
V["h2"] = len({R(k,d) for d in (2,7) for k in range(d)})
V["h3"] = prod(2-s.cos(2*s.pi*j/5) for j in range(1,5))
V["h4"] = min(3,4)
V["m1"] = prod(s.cos(2*s.pi*j/5) for j in range(5))
V["m2"] = s.Poly(s.chebyshevt(4,x)-x,x).count_roots(-s.oo,s.oo)

finish("algebra-3/A3.8", V)
