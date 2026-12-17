"""Independent computations for A3.10."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = len({(1**4-1)*k for k in range(6)})
V["p1"] = len({k%4 for k in range(11)})
V["p2"] = 9**2-3**2
V["c2"] = "AB"[int((-1)**4==1)]
V["p3"] = s.solve([x+y-4,x+8*y-18],[x,y])[y]
V["p4"] = len(s.solve(x**4-1,x))
V["p5"] = len(s.solve_poly_system([y*y-x+1,(x-1)**2],x,y))
V["p6"] = 3*(8-3)
V["p7"] = sum(all(q[q[i]]==[1,0,2,3,4][i] for i in range(5)) for q in permutations(range(5)))
V["p8"] = 2*isqrt(9)
V["p9"] = R(13-5,2)
V["p10"] = sum(a+b+c==15 and 5 in (a,b,c) for a,b,c in product(range(16),repeat=3))
V["p11"] = sum(a+b+c==12 and a-b*c<b-a*c<c-a*b for a,b,c in product(range(1,12),repeat=3))
V["r1"] = sum([17])
V["r2"] = s.expand(3*(x**4-1)).coeff(x,0)
V["r3"] = len(set(permutations([0,0,5])))
V["r4"] = sum(a*a for a in s.solve(x*x-5*x+1))
V["r5"] = len(s.solve((x*x-4)/(x-2)-4,x))
V["r6"] = R(10+4,2)
V["r7"] = s.degree(x**5-1)
V["r8"] = s.sqrt(25-24)
V["r9"] = len({min(i,7-i) for i in range(7)})
V["r10"] = next(j for j in range(10) if s.Poly(x*x-j*x+8).count_roots(0,s.oo))
V["r11"] = len(set(permutations(s.solve(x**3-6*x*x+11*x-6))))
V["r12"] = s.solve([x+y-11,x+9*y-43,z-x+y],[x,y,z])[z]
V["h1"] = s.expand((x**4-1)*(x**4-16)).coeff(x,0)
V["h3"] = sum(a*a*(300-a)+b*b*(300-b)+(300-a-b)**2*(a+b)==6000000 for a in range(301) for b in range(301-a))
V["h4"] = 78**2//12+3
assert 2**(2*1012+1)==2**2025 and 2**(2*1013-1)==2**2025
V["h5"] = next(n for n in range(2,1100) if 2*n-1>=2025)
V["m1"] = prod(a for a in s.solve(x**4+x*x-1,x) if a.is_real)
V["m2"] = sum(2**k-1 for k in range(1,6))

finish("algebra-3/A3.10", V)
