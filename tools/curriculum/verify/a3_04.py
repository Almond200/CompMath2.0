"""Independent computations for A3.4."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = R(36-14,2)
V["p1"] = max(k*(9-k) for k in range(10))
V["p2"] = s.limit(9-x*x,x,3,dir='-')
V["p3"] = -s.expand((x-3)**2*(x+6)).coeff(x)
V["p4"] = R(16,3)**3+4*R(8,3)**3
V["p5"] = sum(w*d for w,d in zip([6,2,1],[1,-1,0]))
V["p6"] = 7*2-5-2
assert s.discriminant(x**3-6*x*x+11*x-t,x).expand()==s.expand(4-27*(6-t)**2)
V["p7"] = s.discriminant(x**3-3*x+1,x)
V["p8"] = max(s.solve(s.discriminant(x**3-3*x+t,x),t))
V["c2"] = "AB"[int(bool(min(s.solve(x**3-x))<0))]
V["p9"] = (1*2*3-6)**2
V["p10"] = (2/(3*s.sqrt(3)))**2
V["p11"] = min(k*k+(13-k)**2 for k in range(14))
V["p12"] = min(k*k+(13-k)**2 for k in range(5))
V["p13"] = sum(a*(a-b)*(a-c) for a,b,c in [(3,2,1),(2,1,3),(1,3,2)])
V["p14"] = max(12//3,12//2)
V["r1"] = 2*4**2
V["r2"] = -2*2**3
V["r3"] = s.Poly(x**3+x+1).count_roots(-s.oo,s.oo)
V["r4"] = max(i*(7-i) for i in range(8))
V["r5"] = s.sqrt(R(1+49,2))
V["r6"] = min(s.solve(s.discriminant(x**3-12*x+t,x),t))
V["r7"] = min(a**3+b**3+(8-a-b)**3 for a in range(9) for b in range(9-a))
V["r8"] = s.expand(x**3-(x-1)**2*(x+2)).coeff(x)
V["r9"] = 1+len(set(permutations([0,1,1])))
V["r10"] = min((k-2)**2 for k in range(3,6))
V["r11"] = max(3*a+2*b+c for a,b,c in permutations([1,2,4]))
V["r12"] = prod([0,2,5])
V["h1"] = 1/s.sqrt(sum(R(1,k*k) for k in [6,8,12,24]))
V["h2"] = 1/s.sqrt(sum(R(1,k*k) for k in [8,12,24]))
V["h3"] = min(a*a+b*b+(20-a-b)**2 for a in range(1,4) for b in range(1,20-a))
V["h4"] = 27*(2/(3*s.sqrt(3)))**2
V["m1"] = max(a*b*c*(12-a*b*c) for a,b,c in product(range(7),repeat=3) if a+b+c==6 and a*a+b*b+c*c==14)
V["m2"] = 3*3**3

finish("algebra-3/A3.4", V)
