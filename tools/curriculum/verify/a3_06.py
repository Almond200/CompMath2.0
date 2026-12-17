"""Independent computations for A3.6."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = [0,0,1][5%3]
V["p1"] = factorial(5)
V["p2"] = 4**2
V["p3"] = s.degree(x**2)+1
V["p4"] = s.degree(s.cancel((x-1)**4*(x**4-1)/(x-1)))
V["p5"] = (120+s.sqrt(21*24**2+4))/2
V["p6"] = 1/(R(1,2)+5)
V["c2"] = "AB"[int(1 not in [2**i%4 for i in range(1,6)])]
V["p7"] = next(i for i in range(1,16) if 6*i%15==0)
V["p8"] = next(i for i in range(10) if 2**i%32==0)
V["p9"] = s.degree(s.cancel((1-x*x)/(1-x)**3).as_numer_denom()[1])
V["p10"] = s.degree(1+(1-2*x)*x**7)+1
V["p11"] = 6*(-1)
V["p12"] = 1/(1-R(2,3)/8)
V["r1"] = 2**4
V["r2"] = 1+sum(range(5))
V["r3"] = next(i for i in [1,2] if (-1)**i==1)
V["r4"] = s.degree(1-2*x)
V["r5"] = s.series((1+x)/(1-x),x,0,4).coeff(x,3)
V["r6"] = max(s.solve(x*x-120*x+575,x))
V["r7"] = next(i for i in range(1,8) if pow(2,i,7)==1)
V["r8"] = 4*16-2*3*8
V["r9"] = s.degree(s.fraction(x+x**20)[1])
V["r10"] = s.degree(x**5-1)
V["r11"] = s.limit(4+R(1,2)**x,x,s.oo)
V["r12"] = next(k for k in range(1,5) if all(((i+k)**2-i*i)%4==0 for i in range(4)))
V["h1"] = s.degree(s.cancel(1/(1-2*x)+x*(1+x)/(1-x)**3).as_numer_denom()[1])
V["h2"] = sum(j*3**j*3**(4-j) for j in range(5))
V["h3"] = (5*115-24)*24-115**2
V["h4"] = s.degree(s.cancel((1-x**6)/(1-x*x)**3).as_numer_denom()[1])
V["m1"] = (R(1,2)+10)-(R(1,2)+2)
V["m2"] = s.degree(s.cancel(1/(1-2*x)+1/(1+2*x)).as_numer_denom()[1])

finish("algebra-3/A3.6", V)
