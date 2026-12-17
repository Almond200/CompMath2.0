"""Independent computations for A3.5."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = sum((j+2)%4!=j for j in range(4))
V["p1"] = s.solve(9*x-16-x,x)[0]
V["p2"] = s.solve(2*(2*(2*x+7)+7)+7-x,x)[0]
def roots(p):
    return sum(all(q[q[j]]==v for j,v in enumerate(p)) for q in permutations(range(len(p))))
assert roots([1,0,3,2])==2
V["c2"] = "AB"[int(roots([1,0,3,4,5,2])==0)]
V["p3"] = roots([1,2,0])
V["p4"] = roots([1,0,3,2,5,4])
V["p5"] = R(1,2+4)
V["p6"] = s.solve(2*x/(x+1)+1,x)[0]
V["p7"] = 5-sum(2*k+1 for k in range(-3,0))
V["p8"] = s.solve((-1)**5*x-x,x)[0]
V["p9"] = s.solve(3-2*x-R(5,2),x)[0]
V["p10"] = s.solve(5-4*x-4,x)[0]
V["r1"] = s.solve(6-2*x,x)[0]
V["r2"] = gcd(8,2)
V["r3"] = 9//gcd(9,2)
V["r4"] = 1-3*4
V["r5"] = s.solve(x/(1+x)-x,x)[0]
V["r6"] = 1/(2-R(1,2))
V["r7"] = roots([0,1,2])
V["r8"] = 2*3**2
V["r9"] = {6:7,7:6}[6]
V["r10"] = len({R(-1,j) for j in range(1,6)})
V["r11"] = 2+5*(-1)**100
V["r12"] = R(3,2)+R(1,2)*(-1)**101
V["h1"] = factorial(3)**2*2**3
V["h2"] = roots([1,2,0,4,5,3])
V["h3"] = sum(all(p[p[i]]==i for i in range(5)) and sum(p[i]==i for i in range(5))==1 for p in permutations(range(5)))
V["h4"] = roots([1,0,3,2,5,4,7,6])
V["m1"] = s.solve([x+2*y-2,y+2*x+2],[x,y])[x]
V["m2"] = len({1,*s.solve(1/(1-x)-1,x)})

finish("algebra-3/A3.5", V)
