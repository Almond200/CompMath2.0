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
V["r3"] = 9//gcd(9,2)
V["r4"] = 1-3*4
V["r6"] = 1/(2-R(1,2))
V["r7"] = roots([0,1,2])
V["r8"] = 2*3**2
V["r10"] = len({R(-1,j) for j in range(1,6)})
V["r11"] = 2+5*(-1)**100
V["r12"] = R(3,2)+R(1,2)*(-1)**101
V["h1"] = sum(sum(direction)==2 for direction in product(range(2),repeat=4))*len(list(permutations(range(4))))**2
V["h2"] = roots([1,2,0,4,5,3])
V["h3"] = sum(all(p[p[i]]==i for i in range(5)) and sum(p[i]==i for i in range(5))==1 for p in permutations(range(5)))
V["h4"] = roots([1,0,3,2,5,4,7,6])
V["m1"] = s.solve([x+2*y-2,y+2*x+2],[x,y])[x]
V["m2"] = len({1,*s.solve(1/(1-x)-1,x)})

# Iterates as rational functions and domains before cancellation.
f = x
poles = set()
for step in range(1,6):
    poles.update(s.solve(s.together(1+f).as_numer_denom()[0], x))
    f = s.cancel(f/(1+f))
    assert s.cancel(f-x/(1+step*x)) == 0
    assert poles == {R(-1,k) for k in range(1,step+1)}
assert all(5*2**(i+1)-(i+1)-1 == 2*(5*2**i-i-1)+i for i in range(9))
assert s.expand((3-(3-2*x))/2) == x

V["circuit"] = s.solve(2*x-4-x)[0]
V["additive"] = sum(R(e,p) for p,e in s.factorint(277945762500).items())
V["odd"] = next(k for k in range(1,6) if 2*k%5==1)
V["pole"] = len(set(s.solve((x+1)*(3*x+1),x)))
V["seed"] = sum(a.q==1 for a in [R(3),R(3,2),R(-1,2)])
V["increasing"] = next(p[3] for p in permutations(range(5)) if list(p)==sorted(p) and all(p[p[j]]==j for j in range(5)))
V["double"] = __import__('functools').reduce(lambda u,_:(u*u-2)%100,range(2020),3)
V["iterate"] = abs(s.log(R(8,2**99),2))
assert [1-R(1,3)/b for b in [1,R(2,3),R(1,2),R(1,3)]]==[R(2,3),R(1,2),R(1,3),0]
assert sum(map(int,str(__import__('functools').reduce(lambda u,_:10*u-1,range(2011),1))))==16089
assert s.expand((x+5)**2-5)==x*x+10*x+20
finish("algebra-3/A3.5", V)
