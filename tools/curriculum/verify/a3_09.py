"""Independent computations for A3.9."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = round(abs(prod(2-complex(s.exp(2*s.pi*s.I*k/5)) for k in range(5))))
V["p1"] = prod(a-3 for a in [1,-1,s.I,-s.I])
V["p2"] = s.resultant(x**3-4,(x-1)**2,x)
V["p3"] = s.binomial(7,2)/7
V["p4"] = s.simplify(sum(1/(1-a)**2 for a in [s.I,-s.I,s.Integer(-1)]))
V["c2"] = "AB"[int(all(a**4==1 for a in [1,-1,s.I,-s.I]))]
V["p5"] = sum((1+a)**8 for a in [1,-1,s.I,-s.I])/4
V["p6"] = sum(2**j for j in [1,4,7])
V["p7"] = 2*R(1,2)
V["p8"] = 2*R(1,2)
V["p9"] = int((s.Matrix([[1,1,0],[0,1,1],[1,0,1]])**4)[0,0])
V["p10"] = sum((s.Matrix([[1,1,0],[0,1,1],[1,0,1]])**10)*s.Matrix([1,2,3]))
V["r1"] = sum(1**j for j in range(7))
V["r2"] = s.re(1/(1-s.I))
V["r3"] = sum(a**6 for a in [1,-1,s.I,-s.I])
V["r4"] = s.resultant(x**3-5,2-x,x)
V["r5"] = 1-2*R(1,3)
V["r6"] = 1+2*(-1)**3+3*(-1)**6
V["r7"] = 4//gcd(14,4)
V["r8"] = comb(6,2)+1
V["r9"] = s.resultant(x**4-2,x*x+1,x)
V["r10"] = s.binomial(11,2)/11
V["r11"] = 1/(1-R(1,2))
V["r12"] = sum(comb(7,j) for j in range(8))
V["h1"] = s.resultant(x**6-1,3-x*x,x)
V["h2"] = sum(1/(2-2*s.cos(2*s.pi*j/7)) for j in range(1,7))
V["h3"] = sum(comb(16,k) for k in range(0,17,4))
V["h4"] = int(s.resultant(x**13-1,x*x-2*x+2,x))%1000
V["h5"] = 101*sum(1/(1+s.cos(2*s.pi*j/101).evalf(45)) for j in range(101))
V["m1"] = s.resultant(x**5-1,x+2,x)
V["m2"] = s.solve([x+y-5,2*x+32*y-40],[x,y])[y]

finish("algebra-3/A3.9", V)
