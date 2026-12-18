"""Independent computations for A3.7."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = 3*2+2*5+1
V["p1"] = sum(k*factorial(k) for k in range(3,7))
V["p2"] = prod(R(k+1,k)**k for k in range(1,5))
V["p3"] = sum(k*k for k in range(10))
V["p4"] = sum(comb(k,3) for k in range(2,10))
V["p5"] = 13-2-2*(5-2)
V["p6"] = sum(36%i==0 for i in range(1,37))
V["p7"] = s.summation(x/3**x,(x,1,s.oo))
V["p8"] = next(j for j in range(1,15) if 2-sum(R(k,2**k) for k in range(1,j+1))<R(1,20))
V["c2"] = "ABC"[next(j for j in range(3) if j%3==0)]
V["p9"] = sum(comb(4,j)*2**(4-j) for j in range(0,5,2))
V["p10"] = sum(comb(9,j) for j in range(2,10,3))
V["p11"] = R(1,2*7-3)
V["p12"] = prod(1-R(1,k*k) for k in range(3,10))
V["r2"] = sum(R(k,factorial(k+1)) for k in range(1,5))
V["r4"] = sum(comb(i,2) for i in range(7))
V["r5"] = sum((-1)**i*i for i in range(1,20))
V["r6"] = s.expand(sum(x**k for k in range(7))**2).coeff(x,6)
V["r7"] = s.summation(x/4**x,(x,1,s.oo))
V["r8"] = prod(R(j+2,j) for j in range(1,6))
V["r9"] = sum(comb(8,j)*3**(8-j)*(-2)**j for j in range(9))
V["r10"] = sum((-1)**i*comb(5,i) for i in range(6))
V["r11"] = len(s.divisors(15))
V["r12"] = sum(comb(5,k)*2**k for k in [1,3,5])
V["h1"] = sum(comb(6,k)*(-1)**(6-k)*4**k for k in range(7))
V["h2"] = s.summation(x*(x-1)/2**x,(x,1,s.oo))
V["h3"] = sum(comb(7,j)*(-1)**(7-j)*(j*2**(j-1)+(j==2)) for j in range(1,8))
V["h4"] = sum(comb(12,j) for j in range(0,13,3))
a,b=1,5
partial=R(0)
for _ in range(20):
    a,b=b,5*b-a
    assert b>a and a*a+b*b-5*a*b==1
    partial+=R(1,a*b)
assert abs(partial-(23-5*s.sqrt(21))/10)<R(1,10**25)
V["h5"] = (5-s.sqrt(21))/2-R(1,5)
V["m1"] = next(n for n in range(2,100) if prod(1-R(1,k*k) for k in range(2,n+1))<R(51,100))
V["m2"] = sum(R(1,k+1) for k in range(1,11))

# The arctangent sum is in quadrant II. Multiply the three complex factors.
w = s.expand(prod(k*k+2*s.I for k in (1,2,3)))
assert s.re(w)<0<s.im(w) and s.im(w)/s.re(w)==R(-9,2)
for n in range(1,10):
    assert sum(j*j for j in range(n))==comb(n,2)+2*comb(n,3)
    assert prod(1-R(1,k*k) for k in range(2,n+1)) == R(n+1,2*n)
    lhs = (1-x)**2*sum(k*x**k for k in range(1,n+1))
    assert s.expand(lhs-x+(n+1)*x**(n+1)-n*x**(n+2))==0

V["first"] = 4*(7-2)+3*(8-7)
V["squares"] = sum(R(2*j+1,j*j*(j+1)**2) for j in range(1,15))
V["diff"] = s.diff(x**3,x,0).subs(x,2)-2*s.Integer(1)
V["missing"] = (-1)**3*comb(3,0)*2
V["divisor"] = s.cancel((s.summation(1/x**2,(x,1,s.oo))**2).subs(s.pi,6))
V["tail"] = s.summation(x/2**x,(x,5,s.oo))
V["geometric"] = s.simplify(sum(12/(1+u) for u in s.solve(144/(1-x*x)-2016,x)))
V["parity"] = s.solve([x+y-18,x-y-8],[x,y])[y]
V["harmonic"] = 2/(R(1,2)+R(1,6))
assert s.summation(x**2/3**(x-1),(x,1,s.oo))==R(9,2)
assert all(prod((1-R(1,j*j))**j for j in range(2,k+1))==R(k+1,k)**k/(2*k) for k in range(2,16))
finish("algebra-3/A3.7", V)
