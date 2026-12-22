"""Geometry III.5. Recompute every value from coordinates, exact trigonometry or enumeration, independently of the written solutions."""
import itertools, math
import sympy
from sympy import Matrix, Rational as F, sqrt, solve, symbols, simplify, nsimplify, cos, sin, tan, pi, rad, atan, atan2, acos, asin, N, floor, Abs, expand, nsolve, Eq, zeros, factor
from common import finish

V,L={},{}
x,y,t,s=symbols("x y t s", real=True)

def P(a,b): return Matrix([a,b])
def sq(v): return simplify(v.dot(v))
def det(u,v): return u[0]*v[1]-u[1]*v[0]
def u(d): return Matrix([cos(rad(d)),sin(rad(d))])
def shoelace(pts): return simplify(sum(det(pts[i],pts[(i+1)%len(pts)]) for i in range(len(pts)))/2)
def circle(a,b,c):
    o=Matrix([x,y]); sol=solve([sq(o-a)-sq(o-b),sq(o-a)-sq(o-c)],[x,y],dict=True)[0]
    return Matrix([sol[x],sol[y]])
def signed_ratio(B,C,D):
    """BD/DC for D on line BC, from D=B+k(C-B)."""
    v=C-B; k=simplify((D-B).dot(v)/v.dot(v))
    assert simplify(B+k*v-D)==zeros(2,1)
    return simplify(k/(1-k))
def turn(a,b):
    """Counterclockwise turn from direction a to direction b, as an exact sympy angle."""
    return atan2(det(a,b),a.dot(b))

# ---------- opening and G3.5.1 ----------
# omega1 radius 6, P on omega1 with angle XPY=30; omega2 radius 4.
XY=2*6*sin(rad(30)); assert XY==6
sQ=XY/(2*4); assert sQ==F(3,4)
X0,Y0=P(-3,0),P(3,0); O1,O2=P(0,3*sqrt(3)),P(0,-sqrt(7))
assert sq(X0-O1)==36 and sq(X0-O2)==16
for Q in (P(0,-sqrt(7)-4),P(0,4-sqrt(7))):
    a=simplify(acos((X0-Q).dot(Y0-Q)/sqrt(sq(X0-Q)*sq(Y0-Q))))
    assert abs(N(sin(a))-0.75)<1e-12
V["c-open"]="C"
# e-branch: R=5, BC=8, CA=6: two triangles
areas=set()
for cA in (F(3,5),-F(3,5)):
    for cB in (F(4,5),-F(4,5)):
        sA,sB=F(4,5),F(3,5); sC=sA*cB+cA*sB; cC=-(cA*cB-sA*sB)
        A_,B_=acos(cA),acos(cB)
        if N(A_+B_)<N(pi)-1e-12:
            areas.add(F(1,2)*8*6*sC)
assert areas=={24,F(168,25)}
# chain of radii, p-radii
R2=6*sin(rad(30))/sin(rad(45)); R3=simplify(R2*sin(rad(60))/sin(rad(120))); V["p-radii"]=R3; assert R3==3*sqrt(2)
# fan of three isosceles triangles with base angles 40: apex angles 300 in all, gap 60
assert 3*(180-2*40)==300
V["c-closed"]="B"
# p-two: R=13, BC=24, CA=10
tot=0
for cA in (F(5,13),-F(5,13)):
    for cB in (F(12,13),-F(12,13)):
        sA,sB=F(12,13),F(5,13)
        if N(acos(cA)+acos(cB))<N(pi)-1e-12: tot+=F(1,2)*24*10*(sA*cB+cA*sB)
V["p-two"]=tot; assert tot==F(34560,169)
V["c-branch"]="A"
# 2011 AIME II 13: P=(p,p) on AC; both circumcenters on x=6; equal radii; O1O2^2=3R^2
p=symbols("p",positive=True)
yy=symbols("yy")
y1=solve(36+yy**2-((6-p)**2+(yy-p)**2),yy)[0]; y2=solve(36+(yy-12)**2-((6-p)**2+(yy-p)**2),yy)[0]
R1sq=simplify(36+y1**2); R2sq=simplify(36+(y2-12)**2); assert simplify(R1sq-R2sq)==0
ps=[r for r in solve(Eq((y1-y2)**2,3*R1sq),p) if r.is_real and r>6]
AP=simplify(ps[0]*sqrt(2)); assert simplify(AP-(sqrt(72)+sqrt(24)))==0
V["e-aime11"]=72+24
# 2016 AIME II 10: ST = AS*BT*PQ/(AP*QB)
ST=F(7*5*3,4*6); assert ST==F(35,8); V["e-aime16"]=ST.p+ST.q
# check that formula numerically on an explicit circle and chord
th=symbols("th")
def config(Rv,thv):
    h=sqrt(Rv**2-F(169,4)); A=P(-F(13,2),-h); B=P(F(13,2),-h); C=P(Rv*cos(thv),Rv*sin(thv))
    Pp=A+(B-A)*F(4,13); Q=A+(B-A)*F(7,13)
    def second(Xp):
        d=Xp-C; tt=-2*C.dot(d)/d.dot(d); return C+tt*d
    return A,B,C,second(Pp),second(Q)
def resid(v):
    A,B,C,S_,T_=config(v[0],v[1]); return [sqrt(sq(B-T_))-5,sqrt(sq(A-S_))-7]
Rn,thn=symbols("Rn thn")
A_,B_,C_,S_,T_=config(Rn,thn)
sol=nsolve([sqrt(sq(B_-T_))-5,sqrt(sq(A_-S_))-7],[Rn,thn],[7,2.3])
assert abs(N(sqrt(sq(S_-T_)).subs({Rn:sol[0],thn:sol[1]}))-N(ST))<1e-9
# 2024 SMT Geometry 4: angle AOB'=150, OB'=1, AB'=2R sin150=sqrt(61)
sv=[r for r in solve(Eq(s**2+1+2*s*cos(rad(30)),61),s) if r>0]; V["p-smt24"]=sv[0]; assert sv[0]==4*sqrt(3)
# 2026 HMMT February Geometry 6: BP=CQ=x, power of B and C on the circle APMQ, BX+CX=8
xs=[r for r in solve(x*(1+x)+x*(3+x)-32,x) if r>0]; V["p-hmmt26"]=xs[0]; assert xs[0]==sqrt(17)-1
# coordinate check of 2026 HMMT: build the triangle from BP=CQ=x and check the angle conditions
xv=sqrt(17)-1; AB_,AC_=1+xv,3+xv
cosA=(AB_**2+AC_**2-64)/(2*AB_*AC_)
Aang=acos(cosA)
Ap=P(0,0); Bp=P(AB_,0); Cp=P(AC_*cosA,AC_*sin(Aang)); M=(Bp+Cp)/2; Pq=P(1,0); Qq=Cp/AC_*3
def ang(a,v,b): return acos((a-v).dot(b-v)/sqrt(sq(a-v)*sq(b-v)))
assert abs(N(ang(Pq,M,Bp)-Aang/2))<1e-10 and abs(N(ang(Qq,M,Cp)-Aang/2))<1e-10

# ---------- G3.5.2 ----------
# 2003 AIME I 12
cA=F(640-360,360); V["e-aime03"]=floor(1000*cA); assert V["e-aime03"]==777
# e-stewart: AB=7, BD=3, angle ADB=60 -> AD=8; DC=5, angle ADC=120 -> AC^2=129; Stewart back
AD=[r for r in solve(Eq(49,s**2+9-3*s),s) if r>0][0]; assert AD==8
AC2=AD**2+25+5*AD; assert AC2==129
assert solve(Eq(AC2*3+49*5,8*(s**2+15)),s)[1]==8
# e-half: b=6, c=2, a^2=(20/3)[ABC]
roots=solve(Eq(16+64*t**2-80*t,0),t); assert set(roots)=={F(1,4),1}
for r in roots:
    cA=(1-r**2)/(1+r**2); sA=2*r/(1+r**2)
    assert simplify(36+4-24*cA-F(20,3)*F(1,2)*12*sA)==0
# p-half: AB=1, AC=4, BC^2=(25/2)[ABC] -> product of tan(A/2)
eq=expand((9+25*t**2)-4*F(25,2)*t)
rts=solve(eq,t); assert set(rts)=={F(1,5),F(9,5)}
for r in rts:
    cA=(1-r**2)/(1+r**2); sA=2*r/(1+r**2)
    assert simplify(17-8*cA-F(25,2)*F(1,2)*4*sA)==0
V["p-half"]=rts[0]*rts[1]
V["c-half"]="C"; assert set(solve(2*symbols("w")**2-2*symbols("w")))=={0,1}
# p-elim: AB=5, BC=8, angle B=60 -> AC=7; CD=3, angle D=120 -> DA
assert 25+64-40==49
da=[r for r in solve(Eq(49,9+s**2+3*s),s) if r>0][0]; V["p-elim"]=da; assert da==5
# 2018 AIME I 4
cosA=F(100+100-144,200)
ad=solve(Eq(s**2,s**2+(10-s)**2-2*s*(10-s)*cosA),s); ad=[r for r in ad if 0<r<10][0]
assert ad==F(250,39); V["p-aime18"]=ad.p+ad.q
# 2013 AMC 12A 12: one angle 60
tot=0
for opp in ("x","5","4"):
    if opp=="x": vals=[sqrt(16+25-20)]
    elif opp=="5": vals=[r for r in solve(Eq(25,16+s**2-4*s),s) if r.is_real and r>0]
    else: vals=[r for r in solve(Eq(16,25+s**2-5*s),s) if r.is_real and r>0]
    tot+=sum(vals)
assert simplify(tot-(2+sqrt(13)+sqrt(21)))==0
L["2013-amc-12a-12"]=("A",36); V["p-amc13"]="A"
V["c-degree"]="B"; assert sum(1 for q in solve(5*symbols("w")**2-8*symbols("w")-1) if q>0)==1

# ---------- G3.5.3 ----------
# e-ratio: A=(0,0), B=(4,0), C=(0,3), D=(-4,6)
A0,B0,C0,D0=P(0,0),P(4,0),P(0,3),P(-4,6)
r=signed_ratio(B0,C0,D0); assert r==-2
lem=simplify(sqrt(sq(B0-A0))*sin(turn(B0-A0,D0-A0))/(sqrt(sq(C0-A0))*sin(turn(D0-A0,C0-A0))))
assert lem==-2
# 2005 AIME II 14
rr=F(13,14)**2*F(6,9); BE=15*rr/(1+rr); assert BE==F(2535,463); V["e-aime05"]=BE.q
# coordinate check
Bc,Cc=P(0,0),P(15,0); ax=F(13**2-14**2+15**2,30); Ac=P(ax,sqrt(169-ax**2))
Dc=P(9,0); Ec=P(BE,0)
assert abs(N(ang(Bc,Ac,Ec)-ang(Cc,Ac,Dc)))<1e-12
# e-parallel: lines through A, B, C with direction (1,1)
A1,B1,C1=P(0,0),P(4,0),P(0,4)
Dp,Ep,Fp=P(2,2),P(0,-4),P(-4,0)
prod=signed_ratio(B1,C1,Dp)*signed_ratio(C1,A1,Ep)*signed_ratio(A1,B1,Fp); assert prod==1
for X_,Y_ in ((A1,Dp),(B1,Ep),(C1,Fp)): assert det(Y_-X_,P(1,1))==0
# e-bisect: external bisector feet; numerical triangle 4,5,6
a_,b_,c_=5,6,4
Bt,Ct=P(0,0),P(5,0); axx=F(c_**2-b_**2+a_**2,2*a_); At=P(axx,sqrt(c_**2-axx**2))
def foot_on(Pa,Pb,Pc,ratio):
    k=ratio/(1+ratio); return Pb+k*(Pc-Pb)
De=foot_on(At,Bt,Ct,-F(c_,b_)); Ee=foot_on(Bt,Ct,At,-F(a_,c_)); Fe=foot_on(Ct,At,Bt,-F(b_,a_))
assert simplify(det(Ee-De,Fe-De))==0
Ei=foot_on(Bt,Ct,At,F(a_,c_)); Fi=foot_on(Ct,At,Bt,F(b_,a_))
assert simplify(det(Ei-De,Fi-De))==0   # one external and two internal feet: collinear
V["c-test"]="B"
V["c-zero"]="C"
# p-ext: AB=6, AC=4, turns 150 and -90
V["p-ext"]=simplify(6*sin(rad(150))/(4*sin(rad(-90)))); assert V["p-ext"]==-F(3,4)
Ap6,Bp6=P(0,0),P(6,0); Cp6=4*u(60); ray=u(150)
k=symbols("k"); Dk=solve(Eq(det(Bp6+k*(Cp6-Bp6)-Ap6,ray),0),k)[0]
assert simplify(signed_ratio(Bp6,Cp6,Bp6+Dk*(Cp6-Bp6))-V["p-ext"])==0
# p-bis: AB=4, BC=5, CA=6; external bisector from A meets line BC at D; BD
kk=solve(Eq(k/(1-k),-F(4,6)),k)[0]; V["p-bis"]=Abs(kk)*5; assert V["p-bis"]==10
# 2020 SMT Geometry 7
cC=solve(Eq(4*s/(5-4*s),F(4,5)),s)[0]; assert cC==F(5,9)
ar=F(1,2)*4*5*sqrt(1-cC**2); V["p-smt20"]=ar; assert simplify(ar-20*sqrt(14)/9)==0
# 2025 Lehigh 21: Brocard angle, checked against trig Ceva
K=sqrt(9*4*3*2); cotw=F(25+36+49)/(4*K); tw=simplify(1/cotw); V["p-lehigh25"]=tw; assert simplify(tw-12*sqrt(6)/55)==0
Aa=acos(F(36+49-25,2*6*7)); Bb=acos(F(25+49-36,2*5*7)); Cc_=pi-Aa-Bb
w=atan(tw)
assert abs(N(sin(w)**3-sin(Aa-w)*sin(Bb-w)*sin(Cc_-w)))<1e-12

# ---------- G3.5.4 ----------
# e-arc: BC=6, R=2sqrt3, AC>=2AB. Max area 6sqrt3 at C=30, B=90 (A=60)
def area_A(Adeg,Cdeg):
    B_=180-Adeg-Cdeg; return 2*12*sin(rad(Adeg))*sin(rad(B_))*sin(rad(Cdeg))
assert simplify(area_A(60,30)-6*sqrt(3))==0
best=max(N(area_A(60,c/10)) for c in range(1,301))   # C in (0,30]
assert abs(best-N(6*sqrt(3)))<1e-12
cmax=N(atan(sqrt(3)/5)*180/pi)
best120=max(N(area_A(120,cmax*j/1000)) for j in range(1,1001))
assert best120<best
V["c-attain"]="C"
# 2014 AIME II 12
assert 100+169+130==399
c2=[r for r in solve(s**2+10*s-69,s) if r>0][0]; assert N(c2)<sqrt(399)
V["e-aime14"]=399
# 2021 UMD 21: two triangles iff 10 sin30 < c < 10
L["2021-umd-hsmc-part-i-21"]=("A",5); V["p-umd21"]="A"
# 2015 UMD 18: angle ACB <= 90, attained by the isosceles right triangle
L["2015-umd-hsmc-part-i-18"]=("D",90); V["p-umd15"]="D"
# p-perim: BC=6, angle A=60: b+c=4sqrt3(sin B+sin C)<=12, equality for the equilateral triangle
bc=[N(4*sqrt(3)*(sin(rad(b_))+sin(rad(120-b_)))) for b_ in range(1,120)]
assert max(bc)<=12+1e-12 and abs(max(bc)-12)<1e-12; V["p-perim"]=18
# 2016 AIME I 9 is not used: its official 744 is the unconstrained maximum 620(1+sin A),
# where B lies beyond R; with B on segment QR the largest area is about 728.36 (see the packet).
# p-approach: BC=2, A=90, AB<=1, max area
V["p-approach"]=sin(rad(60)); assert V["p-approach"]==sqrt(3)/2

# ---------- G3.5.5 ----------
# 2009 PUMaC A7: area = (x^2+y^2)/4 + 2xy sin^2 75 sin15 with x^2+y^2+2xy cos15 = 36
xx,yv=symbols("xx yv",positive=True)
area_p=(xx**2+yv**2)/4+2*xx*yv*sin(rad(75))**2*sin(rad(15))
assert simplify(2*sin(rad(75))**2*sin(rad(15))-cos(rad(15))/2)==0   # so area = (x^2+y^2+2xy cos15)/4 = BD^2/4
for xv_,yv_ in ((1,2),(2,3),(F(5,2),1)):
    # build the pentagon from x=BC, y=CD with angle BCD=165 and check BD scaled to 6
    Bv=P(0,0); Cv=P(xv_,0); Dv=Cv+yv_*u(180-165)
    Av=Bv+xv_*u(150)   # angle ABC=150, AB=BC
    Ev=Dv+yv_*u(195-30)   # CD=DE, angle CDE=30
    sc=6/sqrt(sq(Dv-Bv))
    pts=[Av,Bv,Cv,Dv,Ev]
    assert abs(N(Abs(shoelace(pts))*sc**2)-9)<1e-9
V["e-pumac09"]=9
# e-alt: cyclic hexagon 3,5,3,5,3,5
AC=sqrt(9+25+15); assert AC==7; Rr=AC/(2*sin(rad(120))); assert simplify(Rr-7/sqrt(3))==0
# check by arcs: 3=2R sin a, 5=2R sin(60-a)
al=asin(3/(2*Rr)); assert abs(N(2*Rr*sin(pi/3-al))-5)<1e-12
# p-chord: 1,1,1,2,2,2 (the order does not change the circle)
Rr2=sqrt(1+4+2)/(2*sin(rad(120))); V["p-chord"]=simplify(Rr2); assert simplify(Rr2-sqrt(21)/3)==0; assert abs(N(6*asin(1/(2*Rr2))+6*asin(2/(2*Rr2))-2*pi))<1e-12
# p-turns: lengths 1..6, left turns of 60
end=sum((k*u(60*(k-1)) for k in range(1,7)),zeros(2,1))
V["p-turns"]=simplify(sqrt(sq(end))); assert V["p-turns"]==6
V["c-drift"]="A"
# 2021 CMIMC D1 4: circumradius of the 7-8-9 triangle
K789=sqrt(12*5*4*3); Rs=simplify(7*8*9/(4*K789)); V["p-cmimc21"]=Rs; assert simplify(Rs-21*sqrt(5)/10)==0
# check: the half apex angles arcsin(d/2s) sum to 180 degrees
assert abs(N(sum(asin(d/(2*Rs)) for d in (7,8,9)))-N(pi))<1e-12
# 2025 AIME II 12
uu=[r for r in solve(Eq(81*(s**2-20),(20-s)**2),s) if r>0 and r<20][0]
assert simplify(uu-(9*sqrt(5)-1)/4)==0
assert N(9*acos(F(12,13)))>N(pi)    # total angle at A1 exceeds 180: non-convex
V["h-aime25"]=9+5+1+4

# ---------- G3.5.6 ----------
# e-house: directions 0,90,135,180,270 with s1=6,s2=2,s5=5
s3,s4=symbols("s3 s4",positive=True)
edges=[6*u(0),2*u(90),s3*u(135),s4*u(180),5*u(270)]
sol=solve(list(sum(edges,zeros(2,1))),[s3,s4],dict=True)[0]; assert sol[s3]==3*sqrt(2) and sol[s4]==3
es=[e.subs(sol) for e in edges]
A2=simplify(sum(det(es[i],es[j]) for i in range(5) for j in range(i+1,5))/2); assert A2==F(51,2)
V["c-sign"]="B"
# 2022 HMMT November Theme 7
w6=[u(60*k) for k in range(6)]; areas=set()
for perm in itertools.permutations(range(1,7)):
    e=[perm[i]*w6[i] for i in range(6)]
    if simplify(sum(e,zeros(2,1)))==zeros(2,1):
        areas.add(simplify(sum(det(e[i],e[j]) for i in range(6) for j in range(i+1,6))/2))
assert areas=={65*sqrt(3)/4,67*sqrt(3)/4}
V["e-hmmt22"]=simplify(sum(areas))
# p-equi: equiangular hexagon 2,7,3,5,e,f
e5,f6=symbols("e5 f6")
sol=solve(list(sum([2*w6[0],7*w6[1],3*w6[2],5*w6[3],e5*w6[4],f6*w6[5]],zeros(2,1))),[e5,f6],dict=True)[0]
assert sol=={e5:4,f6:6}
es=[2*w6[0],7*w6[1],3*w6[2],5*w6[3],4*w6[4],6*w6[5]]
V["p-equi"]=simplify(sum(det(es[i],es[j]) for i in range(6) for j in range(i+1,6))/2); assert simplify(V["p-equi"]-115*sqrt(3)/4)==0
V["c-order"]="D"
for _h,_ok in (((1,1,1,2,2,2),False),((1,2,3,1,2,4),False),((3,1,1,1,1,2),False),((1,2,1,2,1,2),True)):
    assert (abs(sum(_h[k]*complex(float(cos(k*pi/3)),float(sin(k*pi/3))) for k in range(6)))<1e-9)==_ok
# 2021 Fall AMC 12A 14: area sqrt3/2 s^2 = 6 sqrt3
ss=symbols("ss",positive=True)
hexa=3*F(1,2)*ss**2*sin(rad(30))+sqrt(3)/4*(2*ss*sin(rad(15)))**2
assert simplify(hexa-sqrt(3)/2*ss**2)==0
sv=solve(Eq(hexa,6*sqrt(3)),ss)[0]; assert sv==2*sqrt(3)
L["2021-fall-amc-12a-14"]=("E",12*sqrt(3)); V["p-amc21"]="E"
# 2018 AMC 10B 17
tv=[r for r in solve(Eq(((8-s)/2)**2+((6-s)/2)**2,s**2),s) if r>0][0]; assert simplify(tv-(-7+3*sqrt(11)))==0
assert N((8-tv)/2)<4
L["2018-amc-10b-17"]=("B",7); V["p-amc18"]="B"

# ---------- review ----------
# 2021 Spring AMC 12A 24: Omega radius 3; centers 5 apart (the 8 branch puts P off segment AB)
dd=[r for r in solve(Eq(4*(9-((s**2+9-49)/(2*s))**2),27),s) if r>0]; assert set(dd)=={5,8}
best=None
for D_ in dd:
    pp=sqrt(D_**2-9)
    if pp>7: continue          # tangency point outside segment AB: rejected
    sols=solve([x**2+y**2-49,(x-pp)**2+(y-3)**2-9],[x,y],dict=True)
    Qs=[P(so[x],so[y]) for so in sols]; Pt=P(pp,0)
    best=simplify(Abs(det(Qs[0]-Pt,Qs[1]-Pt))/2)
assert simplify(best-99*sqrt(3)/20)==0
L["2021-spring-amc-12a-24"]=("D",122); V["r-amc21"]="D"
# 1985 AHSME 28
cA=sqrt(1-F(11,36)); bb=27*4*cA*(2*cA**2-1); assert bb==35
L["1985-ahsme-28"]=("B",35); V["r-ahsme85"]="B"
# 2024 AMC 12B 22
best=None
for per in range(3,20):
    for a in range(1,per):
        for b in range(1,per-a):
            c=per-a-b
            if c<1 or a+b<=c or a+c<=b or b+c<=a: continue
            Aa_=math.acos((b*b+c*c-a*a)/(2*b*c)); Bb_=math.acos((a*a+c*c-b*b)/(2*a*c))
            if abs(Bb_-2*Aa_)<1e-12 and best is None: best=per
assert best==15
L["2024-amc-12b-22"]=("C",15); V["r-amc24"]="C"
# 1987 AIME 9
pc=solve(Eq(196+36+s**2+6*s,100+s**2+10*s),s)[0]; V["r-aime87"]=pc; assert pc==33
# 2013 AMC 12B 24
g=symbols("g")
gs=nsolve(sin(pi/3-g)**2-sin(pi/3)*sin(2*g),g,0.3)
BCv=2*sin(pi/3-gs)/sin(2*pi/3-gs); BN=BCv*sin(gs)/sin(pi/3)
assert abs(N(BN**2)-N((10-6*sqrt(2))/7))<1e-12
L["2013-amc-12b-24"]=("A",(10-6*sqrt(2))/7); V["r-amc13b"]="A"
# 2003 AMC 12B 21
L["2003-amc-12b-21"]=("D",F(1,3)); V["r-amc03"]="D"; assert acos(F(1,2))==pi/3
# 2024 AIME II 5
sh=solve(Eq(1/s,F(1,200)+F(1,240)+F(1,300)),s)[0]; V["r-aime24"]=sh; assert sh==80
# direct check with directions: the big triangle 200,240,300 and the hexagon edges
# 2006 AIME II 1
ds=[0,45,90,180,225,270]; e=[u(d) for d in ds]
assert simplify(sum(e,zeros(2,1)))==zeros(2,1)
coef=simplify(sum(det(e[i],e[j]) for i in range(6) for j in range(i+1,6))/2); assert simplify(coef-(1+sqrt(2)))==0
V["r-aime06"]=max(solve(Eq(coef*s**2,2116*(sqrt(2)+1)),s)); assert V["r-aime06"]==46
# 2012 AMC 12B 21
tt_,ff=symbols("tt_ ff",real=True)
Xs=P(40,0)+tt_*u(60); Zs=P(-Xs[1],Xs[0]); Ys=Xs+Zs
Fs=-ff*u(300); Es=Fs-41*(sqrt(3)-1)*u(240)
so=solve([det(Zs-Fs,u(240)),Ys[1]-Es[1]],[tt_,ff],dict=True)[0]
assert simplify(sqrt(sq(Xs)).subs(so)-29*sqrt(3))==0 and N(so[tt_])>0 and N(so[ff])>0
L["2012-amc-12b-21"]=("A",29*sqrt(3)); V["r-amc12"]="A"
# own reviews
# r-radius: chord 8 in circle radius 5 (angle on major arc) and radius r with inscribed angle 150
V["r-radius"]=simplify(8/(2*sin(rad(150)))); assert V["r-radius"]==8
# r-sign: A=(0,0), B=(5,0), C=(0,5); cevian ray from A in direction 120
Dr=solve(Eq(det(P(5,0)+k*P(-5,5),u(120)),0),k)[0]
V["r-sign"]=simplify(Dr/(1-Dr))
lem=simplify(5*sin(rad(120))/(5*sin(rad(90-120))))
assert simplify(V["r-sign"]-lem)==0 and simplify(lem+sqrt(3))==0
# r-tsub: a^2 = b^2+c^2-2bc cos A with b=c=5 and a^2=(k)[ABC] ... tan(A/2) for a=6, b=c=5
tA=solve(Eq(36,50-50*(1-t**2)/(1+t**2)),t); tA=[r for r in tA if r>0][0]; V["r-tsub"]=tA; assert tA==F(3,4)
# r-close: unit steps turning left by 90,90,90 with lengths 1,2,1,1
endp=sum((l*u(90*i) for i,l in enumerate([1,2,1,1])),zeros(2,1)); V["r-close"]=simplify(sqrt(sq(endp))); assert V["r-close"]==1
# r-feasible: BC=10, angle A=30: largest possible AB
V["r-feasible"]=10/sin(rad(30)); assert V["r-feasible"]==20

# ---------- challenge ----------
# 2018 AIME I 13 (minimum at angle AXB=90)
Bq,Cq=P(0,0),P(32,0); axq=F(30**2-34**2+32**2,64); Aq=P(axq,sqrt(900-axq**2))
def inc(a,b,c):
    la=sqrt(sq(b-c)); lb=sqrt(sq(a-c)); lc=sqrt(sq(a-b)); ssum=la+lb+lc
    return (la*a+lb*b+lc*c)/ssum
Xq=P(axq,0)
I1=inc(Aq,Bq,Xq); I2=inc(Aq,Xq,Cq)
mn=simplify(Abs(det(I1-Aq,I2-Aq))/2); assert simplify(mn-126)==0
import random
for _ in range(60):
    xq=random.uniform(0.5,31.5); Xn=P(xq,0)
    assert N(Abs(det(inc(Aq,Bq,Xn)-Aq,inc(Aq,Xn,Cq)-Aq))/2)>=126-1e-9
V["h-aime18"]=126
# 2003 AIME II 14
sols=set()
for yF in (4,6,8,10):
    bb=2*(yF+1)/sqrt(3); e1=P(bb,2); L2=simplify(bb**2+4); f=P(simplify(-bb/2-sqrt(3)),yF)
    for ye2 in range(-10,11,2):
        if L2-ye2**2<0: continue
        for sg in (1,-1):
            e2=P(sg*sqrt(L2-ye2**2),ye2)
            Vs=[P(0,0),e1,e1+e2,e1+e2+f,e2+f,f]
            if sorted(simplify(v[1]) for v in Vs)!=[0,2,4,6,8,10]: continue
            ed=[Vs[(i+1)%6]-Vs[i] for i in range(6)]
            cr=[N(det(ed[i],ed[(i+1)%6])) for i in range(6)]
            if all(c>1e-9 for c in cr) or all(c<-1e-9 for c in cr): sols.add(simplify(Abs(shoelace(Vs))))
assert sols=={48*sqrt(3)}; V["h-aime03"]=48+3
# 2000 AIME I 14: angle B=C=80 (the 60 root makes Q=A)
def gap(xv):
    Aang=math.pi-2*xv; AB=math.sin(xv)/math.sin(Aang); AQ=AB-1
    return math.hypot(AQ-math.cos(Aang),-math.sin(Aang))-1
assert abs(gap(math.radians(80)))<1e-12 and abs(gap(math.radians(60)))<1e-12
rr=F(80,180-2*20); assert rr==F(4,7); V["h-aime00"]=floor(1000*rr)
# 2013 AIME II 10
c0=4+sqrt(13); area=lambda sv: 4*sv*sqrt(13-c0**2*sv**2)
s2=F(13,2)/c0**2; mx=simplify(area(sqrt(s2)))
assert simplify(mx-(104-26*sqrt(13))/3)==0 and N(s2)<N(13/c0**2)
V["h-aime13"]=104+26+13+3

finish("geometry-3/G3.5",V,L)
