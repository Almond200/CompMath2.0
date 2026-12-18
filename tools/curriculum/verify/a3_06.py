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
V["r2"] = 1+sum(range(5))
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

# Compare the initial blocks, then distinguish observations from hidden states.
prefixes = []
for multiplier in (1,2):
    a = [0,0,1]
    for i in range(3):
        a.append(multiplier*a[i])
    prefixes.append(a)
assert prefixes[0][:5] == prefixes[1][:5] and [a[5] for a in prefixes] == [1,2]
assert s.cancel((1-z)/(1-3*z+2*z*z)-1/(1-2*z)) == 0
a = R(3)
for i in range(20):
    assert 0 < a-1 <= R(2,2**i)
    a = 2*a/(a+1)

V["factor"] = s.simplify((7*x+3*s.factorial(7))/s.factorial(7)-x/s.factorial(6))
V["commute"] = 2**2-3*1**2+2*0**2
V["back"] = min(s.solve(x*x-25*x+24))
V["neighborcheck"] = "ABCDE"[[1,2,4,5,10].index(next(a for a in range(1,16) for b in range(1,7) if a**3*b**5==4000))]
V["pair"] = next(j for j in range(1,8) if (s.fibonacci(j)%2,s.fibonacci(j+1)%2)==(0,1))
V["start"] = s.series((1+2*z)/(1-3*z+2*z*z),z,0,2).removeO().coeff(z,1)
V["delay"] = len(set(range(4)).union(range(4,4+3+3)))
V["osc"] = len({R(1,3),1-R(1,3)})
V["average"] = max((2+(d&-d).bit_length()-1) for d in range(1,2022))+sum(2*(2022-d) for d in range(1,2022) if d%1024==0)
V["unknown"] = "ABCDE"[[128,168,193,194,210].index(next(8*a+13*b for a in range(1,24) for b in range(a+1,16) if 5*a+8*b==120))]
assert min(5*a+8*b for a in range(9) for b in range(a,15) for c in range(a) for d in range(c,15) if 5*a+8*b==5*c+8*d)==104
assert -196+4*(51-2)==0
assert [s.Poly(4*x*(1-x)-a,x).sqf_part().count_roots(-s.oo,s.oo) for a in (0,1,R(1,2))]==[2,1,2]
finish("algebra-3/A3.6", V)
