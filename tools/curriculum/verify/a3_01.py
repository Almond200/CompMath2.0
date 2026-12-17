"""Independent computations for A3.1."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = R(5,2)+R(2,5)
V["c2"] = "ABC"[[6,5,4].index(2+3)]
assert [s.Poly((x*x+1)**2-a*x*(x*x+1)+9*x*x,x).sqf_part().count_roots(-s.oo,s.oo) for a in [5,6,R(25,4),R(13,2),7]]==[0,2,4,3,2]
V["p1"] = len(s.solve(x*x+3*x-4))
V["p2"] = s.Poly(4*(x*x+4)**2-41*x*(x*x+4)+100*x*x,x).sqf_part().degree()
V["p3"] = s.solve(s.sqrt(x+12)-s.sqrt(x)-2)[0]
V["p4"] = isqrt(30)
V["p5"] = len(s.solve_poly_system([x*x+y*y-9,x*y*y],x,y))
V["p6"] = sum(s.solve(x*x+9*x*x-10))
V["p7"] = len(s.solve(x*x-2*x+1))
V["p8"] = sum(s.solve(4**x-6*2**x+8,x))
V["p9"] = sum(s.solve((x*x+1)**2-3*x*(x*x+1)-10*x*x,x))
V["p10"] = sum(a*a for a in s.solve((x*x+1)**2-3*x*(x*x+1)-10*x*x,x))
V["p11"] = sum(s.solve((x*x-1)*(x*x-9)))
V["p12"] = sum((k*k-1)*(k*k-9)==-7 for k in range(-4,5))
V["r1"] = 2*isqrt(16)
V["r2"] = s.solve(s.sqrt(x+9)-s.sqrt(x)-1)[0]
V["r3"] = len(set(s.solve(x))- {0})
V["r4"] = len(s.solve_poly_system([x*x+y*y-2,x*x-y*y],x,y))
V["r5"] = prod(s.solve(x*x-7*x+1))
V["r6"] = s.Poly(x**4-7*x*x+1).count_roots(0,s.oo)
V["r7"] = sum(s.solve(((x-3)**2-1)*(x-3)))
V["r8"] = isqrt(17)
V["r9"] = sum(a**3 for a in s.solve(x*x-2*x-1))
V["r10"] = len(s.solve((x-2)**4-5*(x-2)**2+4))
V["r11"] = R(13-7,2)
V["r12"] = len(s.solve(x**4-10*x*x+9))
V["h1"] = -sum([4,12,8,16])//2
V["h2"] = len(s.solve((x*x+4)**2-10*x*(x*x+4)+24*x*x))
V["h3"] = s.solve((2+x/2)-10,x)[0]
V["h4"] = sum(s.solve((x*x-4*x+1)**2-4*x*x))
V["h5"] = len(s.solve((s.sqrt(x+9)-s.sqrt(x))**4-5*(s.sqrt(x+9)-s.sqrt(x))**2+4,x))
V["m1"] = sum(a**4 for a in s.solve(x*x-3*x+1))
V["m2"] = sum(k*(k+1)*(k+5)*(k+6)==84 for k in range(-10,11))

finish("algebra-3/A3.1", V)
