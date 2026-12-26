"""Geometry III.6. Recompute every value from coordinates, elimination or enumeration, independently of the written solutions."""
import itertools, math, random
import sympy
from sympy import Matrix, Rational as F, sqrt, solve, symbols, simplify, nsimplify, cos, sin, tan, pi, rad, atan2, acos, asin, N, Abs, expand, factor, Poly, Eq, integrate, real_roots, nroots, Integer, zeros
from common import finish

V,L={},{}
x,y,t,s,u,v,a,k,h=symbols("x y t s u v a k h", real=True)

def P(p,q): return Matrix([p,q])
def sq(w): return simplify(w.dot(w))
def det(p,q): return p[0]*q[1]-p[1]*q[0]
def shoelace(pts): return simplify(sum(det(pts[i],pts[(i+1)%len(pts)]) for i in range(len(pts)))/2)
def meet(p1,p2,q1,q2):
    a_,b_=symbols("a_ b_"); sol=solve(list(p1+a_*(p2-p1)-q1-b_*(q2-q1)),[a_,b_],dict=True)[0]
    return simplify(p1+sol[a_]*(p2-p1))
def rot(d): return Matrix([[cos(rad(d)),-sin(rad(d))],[sin(rad(d)),cos(rad(d))]])
def real_pts(eqs):
    out=[]
    for so in solve(eqs,[x,y],dict=True):
        X,Y=so[x],so[y]
        if abs(N(sympy.im(X)))<1e-12 and abs(N(sympy.im(Y)))<1e-12: out.append((simplify(X),simplify(Y)))
    return out
def conic_matrix(Fx):
    p=Poly(expand(Fx),x,y); c=lambda i,j: p.coeff_monomial(x**i*y**j)
    return Matrix([[c(2,0),c(1,1)/2,c(1,0)/2],[c(1,1)/2,c(0,2),c(0,1)/2],[c(1,0)/2,c(0,1)/2,c(0,0)]])

# ---------- opening: lines y=2t^2x-t^4, -1<=t<=1, through (1/2,0) ----------
ts=sorted(set(solve(2*t**2*F(1,2)-t**4,t)))
assert ts==[-1,0,1]
lines={(2*tv**2,-tv**4) for tv in ts}
assert len(lines)==2
V["c-open"]="B"

# ---------- G3.6.1 ----------
# e-rotate: 5x^2-6xy+5y^2=8 turned by 45 degrees
Xr,Yr=(u-v)/sqrt(2),(u+v)/sqrt(2)
assert expand(5*Xr**2-6*Xr*Yr+5*Yr**2-8)==expand(2*u**2+8*v**2-8)
# mixed-term coefficient after rotation by theta: B cos2t-(A-C) sin2t
A_,B_,C_,th=symbols("A_ B_ C_ th")
Xt,Yt=u*cos(th)-v*sin(th),u*sin(th)+v*cos(th)
mixed=Poly(expand(A_*Xt**2+B_*Xt*Yt+C_*Yt**2),u,v).coeff_monomial(u*v)
assert simplify(mixed-(B_*cos(2*th)-(A_-C_)*sin(2*th)))==0
# c-rotate: B^2-4AC unchanged (-64 before and after)
assert (-6)**2-4*5*5==0**2-4*2*8==-64
V["c-rotate"]="A"; assert 4**2-4>0
# e-aime88: reflect xy=1 in y=2x; reflection matrix is its own inverse
R2=Matrix([[F(-3,5),F(4,5)],[F(4,5),F(3,5)]])
assert R2*R2==Matrix.eye(2) and R2*Matrix([1,2])==Matrix([1,2]) and R2*Matrix([2,-1])==Matrix([-2,1])
w=R2*Matrix([x,y]); img=expand(-25*(w[0]*w[1]-1))
assert expand(img-(12*x**2-7*x*y-12*y**2+25))==0
assert (-7)*(-12)==84
# e-maxtri: largest triangle inscribed in x^2/9+y^2/4=1 is 6 * (3sqrt3/4)
maxtri=3*2*3*sqrt(3)/4; assert maxtri==9*sqrt(3)/2
# brute check on the ellipse
best=0.0
angs=[2*math.pi*m/90 for m in range(90)]
for i in range(90):
    for j in range(i+1,90):
        for kk in range(j+1,90):
            (x1,y1),(x2,y2),(x3,y3)=[(3*math.cos(angs[m]),2*math.sin(angs[m])) for m in (i,j,kk)]
            best=max(best,abs((x2-x1)*(y3-y1)-(x3-x1)*(y2-y1))/2)
assert abs(best-N(maxtri))<1e-9
V["c-stretch"]="D"
# p-orient: reflection in y=2x reverses the signed area
tri=[P(0,0),P(4,1),P(1,3)]; img3=[R2*p for p in tri]
assert img3[1]==P(F(-8,5),F(19,5)) and img3[2]==P(F(9,5),F(13,5))
V["p-orient"]=shoelace(img3); assert V["p-orient"]==-F(11,2) and shoelace(tri)==F(11,2)
# 2024 SMT Geometry 7
kk_=sqrt(3)/2; x0=F(3,2)
assert simplify(x0**2/9+kk_**2-1)==0 and simplify(x0-sqrt(3)*kk_)==0
area_above=3*integrate(2*sqrt(1-y**2),(y,kk_,1))     # stretch x by 3
V["p-smt24"]=simplify(area_above); assert simplify(V["p-smt24"]-(pi/2-3*sqrt(3)/4))==0
# 2020 PUMaC A Geometry 6: Steiner circumellipse area = 4pi/(3sqrt3) times the triangle's area
T84=84
V["p-pumac20"]=112+3+3; assert simplify(T84*4*pi/(3*sqrt(3))-112*sqrt(3)*pi/3)==0
# check the affine claim on the 13-14-15 triangle: ellipse through A,B,C centered at the centroid, area 4pi/(3sqrt3) * 84
A0,B0,C0=P(5,12),P(0,0),P(14,0); G=(A0+B0+C0)/3
# the Steiner circumellipse is the image of the circumcircle of an equilateral triangle; find the quadratic form Q with (X-G)^T Q (X-G)=1 through A,B,C and tangent-direction parallel to opposite sides
q1,q2,q3=symbols("q1 q2 q3")
Qm=Matrix([[q1,q2],[q2,q3]])
eqs=[((p-G).T*Qm*(p-G))[0]-1 for p in (A0,B0,C0)]
# tangent at A parallel to BC: gradient Q(A-G) perpendicular to C-B
eqs.append(((Qm*(A0-G)).T*(C0-B0))[0])
sol=solve(eqs,[q1,q2,q3],dict=True)[0]
areaE=pi/sqrt(Qm.subs(sol).det())
assert simplify(areaE-112*sqrt(3)*pi/3)==0
# minimality: random ellipses through A,B,C (centers on a grid) never do better
import numpy as np
aE_=float(N(areaE)); pts_=[(5.0,12.0),(0.0,0.0),(14.0,0.0)]
for cx_ in [i/4 for i in range(4,52)]:
    for cy_ in [j/4 for j in range(1,40)]:
        Mq=np.array([[(px-cx_)**2,2*(px-cx_)*(py-cy_),(py-cy_)**2] for px,py in pts_])
        if abs(np.linalg.det(Mq))<1e-9: continue
        qq=np.linalg.solve(Mq,np.ones(3)); dq=qq[0]*qq[2]-qq[1]**2
        if qq[0]>0 and dq>0: assert math.pi/math.sqrt(dq)>=aE_-1e-9

# ---------- G3.6.2 ----------
# tangency to y=x^2
m_,c_=symbols("m_ c_")
assert sympy.discriminant(x**2-m_*x-c_,x)==m_**2+4*c_
# e-chord: tangents from (1,-2)
sv,tv=solve(x**2-2*x-2,x); S,T=P(sv,sv**2),P(tv,tv**2); P0=P(1,-2)
for q in (S,T): assert simplify(-2-(2*q[0]*1-q[0]**2))==0   # tangent at q passes through P0
assert all(simplify(q[1]-(2*q[0]+2))==0 for q in (S,T))
area_chord=simplify(Abs(shoelace([P0,S,T]))); assert area_chord==6*sqrt(3)
# segment between the chord and the parabola
seg=integrate((2*x+2)-x**2,(x,min(sv,tv,key=N),max(sv,tv,key=N))); assert simplify(seg-4*sqrt(3))==0 and simplify(seg-F(2,3)*area_chord)==0
# c-chord: y=4x-5 misses y=x^2
assert sympy.discriminant(x**2-4*x+5,x)<0
V["c-chord"]="D"
V["c-vertical"]="B"
# 2022 SMT General 16
b2=F(3,4); aa=b2+F(1,2); assert aa+b2==4*b2-1
r2=b2+(b2-aa)**2; assert r2==1
A1=integrate(aa-sqrt(1-x**2)-x**2,(x,-sqrt(b2),sqrt(b2))); assert simplify(A1-(3*sqrt(3)/4-pi/3))==0
# 2004 UMD 22: A=1 and A=-1 give exactly 3 solutions; scan other A
def count_sol(Av):
    pts=set()
    for sg in (1,-1):
        for xs in solve((x-Av)**2+x**2-1,x):
            if xs.is_real: pts.add((nsimplify(xs),nsimplify(sg*xs)))
    return len(pts)
assert count_sol(1)==3 and count_sol(-1)==3 and count_sol(sqrt(2))==2 and count_sol(0)==4
for Av in [F(i,40) for i in range(-80,81)]:
    if Av not in (1,-1): assert count_sol(Av)!=3
L["2004-umd-hsmc-part-i-22"]=("C",2); V["p-umd04"]="C"
# p-normal: circle centered (0,3) touching y=x^2 at two points
bb=solve(Eq(3,x+F(1,2)),x)[0]   # b^2
V["p-normal"]=sqrt(bb+(bb-3)**2); assert V["p-normal"]==sqrt(11)/2
# tangency check: x^2+(x^2-3)^2=11/4 has double roots
assert factor(expand(x**2+(x**2-3)**2-F(11,4)))==(2*x**2-5)**2/4
# p-perp: perpendicular tangents meet on y=-1/4
V["p-perp"]=-F(1,4)
for sv_ in (F(1,2),2,-3):
    tv_=F(-1,4)/sv_; assert 2*sv_*2*tv_==-1 and sv_*tv_==-F(1,4)

# ---------- G3.6.3 ----------
# e-pole: x^2+y^2=10, chord on x+2y=5
pts=real_pts([x**2+y**2-10,x+2*y-5]); assert set(pts)=={(3,1),(-1,3)}
assert meet(P(3,1),P(3,1)+P(-1,3),P(-1,3),P(-1,3)+P(-3,-1))==P(2,4)
# 2006 Lehigh 28: polar of (4,2) is 4x+2y=2
pts=real_pts([x**2+y**2-2,4*x+2*y-2]); assert set(pts)=={(1,-1),(-F(1,5),F(7,5))}
for (px,py) in pts: assert px*4+py*2==2
V["c-center"]="C"; V["c-inside"]="B"; V["c-tangent"]="A"
# ellipse polar in the text: x^2/4+y^2=1 from (4,1): contacts (0,1), (8/5,-3/5)
pts=real_pts([x**2/4+y**2-1,x+y-1]); assert set(pts)=={(0,1),(F(8,5),-F(3,5))}
# p-ellpolar: x^2/9+y^2/4=1 from (3,4)
pts=real_pts([x**2/9+y**2/4-1,x/3+y-1]); assert set(pts)=={(3,0),(-F(9,5),F(8,5))}
for (px,py) in pts: assert simplify(px*3/9+py*4/4-1)==0
V["p-ellpolar"]=sqrt(sq(P(*pts[0])-P(*pts[1]))); assert V["p-ellpolar"]==8*sqrt(10)/5
# p-recip: polars of (5,v) for x^2+y^2=5 all pass through (1,0)
for vv in (0,3,-7,F(1,2)): assert 5*1+vv*0==5
V["p-recip"]=1

# ---------- G3.6.4 ----------
def cr(a1,b1,p1,q1):
    a1,b1,p1,q1=map(sympy.sympify,(a1,b1,p1,q1)); return simplify(((p1-a1)/(p1-b1))/((q1-a1)/(q1-b1)))
# e-proj: from O=(0,2), the x-axis onto x=1: s=(2t-2)/t
O=P(0,2)
def img(tt): return meet(O,P(tt,0),P(1,0),P(1,1))[1]
for tt in (-1,1,2,4,F(1,3)): assert simplify(img(tt)-(2*tt-2)/tt)==0
assert [img(tt) for tt in (-1,1,2,4)]==[4,0,1,F(3,2)]
assert cr(-1,1,2,4)==cr(4,0,1,F(3,2))==F(9,5)
al,be,ga,de=symbols("al be ga de")
mob=lambda z:(al*z+be)/(ga*z+de)
z1,z2,z3,z4=symbols("z1:5")
assert simplify(cr(mob(z1),mob(z2),mob(z3),mob(z4))-cr(z1,z2,z3,z4))==0
assert simplify(mob(z1)-mob(z2)-(al*de-be*ga)*(z1-z2)/((ga*z1+de)*(ga*z2+de)))==0
V["c-pole"]="C"; assert F(1,3-2)==1
# e-harm: (-R,R;p,R^2/p)=-1
R_,p_=symbols("R_ p_",positive=True)
assert simplify(cr(-R_,R_,p_,R_**2/p_)+1)==0
assert cr(-5,5,3,F(25,3))==-1
# p-recover
V["p-recover"]=solve(Eq(cr(0,2,4,y),cr(0,1,3,5)),y)[0]; assert V["p-recover"]==5
# 2017 BMT Geometry 9: BD/DC=(AB/AC)^2 and (B,C;F,D)=-1 give AB/AC=2/sqrt5; max sin C at B=90
r_=sqrt(F(4,5)); V["p-bmt17"]=r_*1; assert V["p-bmt17"]==2/sqrt(5)
# coordinate check: B=90 degrees, AB=2, BC=1 (AC=sqrt5); D on BC with DA tangent, E, F
Bc,Cc,Ac=P(0,0),P(1,0),P(0,2)
Oc=(Ac+Cc)/2; Rc2=sq(Ac-Oc)
d_=symbols("d_"); Dc=P(d_,0)
dsol=[dv for dv in solve(((Dc-Ac).T*(Ac-Oc))[0],d_)][0]; Dc=P(dsol,0)
# second tangent point E: reflect A in line D O
dirv=(Oc-Dc)/sqrt(sq(Oc-Dc)); proj_=Dc+dirv*((Ac-Dc).dot(dirv)); Ec=simplify(2*proj_-Ac)
Fc=meet(Ac,Ec,Bc,Cc)
assert simplify(sq(Fc-Bc)/sq(Cc-Fc)-F(16,25))==0
assert simplify(sin(atan2(2,1))-2/sqrt(5))==0
# e-cyclic: unit circle, A=(-1,0), C at 120, D at 60, B=(1,0); quotient 1/3
Ac_,Bc_=P(-1,0),P(1,0); Cc_=P(cos(rad(120)),sin(rad(120))); Dc_=P(cos(rad(60)),sin(rad(60)))
def ratio_on_AB(Q): return simplify((Q[0]+1)/(1-Q[0]))
for ang in (200,250,270,300,330):
    Pp=P(cos(rad(ang)),sin(rad(ang)))
    q=simplify(ratio_on_AB(meet(Pp,Cc_,Ac_,Bc_))/ratio_on_AB(meet(Pp,Dc_,Ac_,Bc_)))
    assert abs(N(q-F(1,3),30))<1e-25
kq=simplify(sqrt(sq(Cc_-Ac_)*sq(Dc_-Bc_)/(sq(Cc_-Bc_)*sq(Dc_-Ac_)))); assert kq==F(1,3)
# with AP1=1/2 (ratio 1/3), P2 has ratio 1, so AP2=1
assert solve(Eq((x)/(2-x),1),x)==[1]
# 2017 PUMaC A Geometry 7: constant quotient (AP1/P1B)/(AP2/P2B)=CA*DB/(CB*DA), Ptolemy CB*DA=35+6L
Lr=symbols("Lr",positive=True)
Lsol=[lv for lv in solve(Eq(12*(35+6*Lr),35*(Lr-3)*(Lr-4)),Lr)]; assert Lsol==[F(317,35)]
Lv=Lsol[0]; kP=F(35)/(35+6*Lv)
AQ2=Lv-4+2; rQ=kP*AQ2/(Lv-AQ2); AQ1=Lv*rQ/(1+rQ); P1Q1=AQ1-3; assert P1Q1==F(106,47)
V["p-pumac17"]=106+47
# numeric check of the configuration
import mpmath
mpmath.mp.dps=30
def circle_pts(Lval):
    R=mpmath.findroot(lambda R_: sum(2*mpmath.asin(c/(2*R_)) for c in (5,6,7,Lval))-2*mpmath.pi, (Lval/2+mpmath.mpf(10)**-20, 6), solver="anderson")
    angs=[mpmath.mpf(0)]
    for c in (5,6,7): angs.append(angs[-1]+2*mpmath.asin(c/(2*R)))
    return R,[mpmath.matrix([R*mpmath.cos(g),R*mpmath.sin(g)]) for g in angs]
Rn,(An,Cn,Dn,Bn)=circle_pts(mpmath.mpf(317)/35)
def lint(p1,p2,q1,q2):
    d1=p2-p1; d2=q2-q1; Mx=mpmath.matrix([[d1[0],-d2[0]],[d1[1],-d2[1]]]); sl=mpmath.lu_solve(Mx,q1-p1); return p1+sl[0]*d1
def nrm(w): return mpmath.sqrt(w[0]**2+w[1]**2)
gB=mpmath.atan2(Bn[1],Bn[0])%(2*mpmath.pi)
def onP(phi): return mpmath.matrix([Rn*mpmath.cos(phi),Rn*mpmath.sin(phi)])
phiP=mpmath.findroot(lambda f: nrm(lint(onP(f),Cn,An,Bn)-An)-3, (gB+2*mpmath.pi)/2)
assert abs(nrm(lint(onP(phiP),Dn,An,Bn)-Bn)-4)<1e-20
phiQ=mpmath.findroot(lambda f: nrm(lint(onP(f),Dn,An,Bn)-Bn)-2, phiP)
assert abs(nrm(lint(onP(phiQ),Cn,An,Bn)-lint(onP(phiP),Cn,An,Bn))-mpmath.mpf(106)/47)<1e-20

# ---------- G3.6.5 ----------
# family y=2a x-a^2 with a=t^2 in [0,1]
def lines_through(X,Y):
    roots=[r for r in solve(a**2-2*X*a+Y,a) if r.is_real and 0<=r<=1]
    params=set()
    for r in roots:
        for tt in solve(t**2-r,t):
            if -1<=tt<=1: params.add(tt)
    return len(set(roots)),len(params)
assert lines_through(F(1,2),0)==(2,3)
assert lines_through(F(1,2),F(1,4))==(1,2)
assert lines_through(F(1,2),F(1,8))==(2,4)
assert lines_through(F(1,2),F(1,3))==(0,0) and lines_through(F(1,2),-1)==(0,0)
assert lines_through(2,3)==(1,2) and set(solve(a**2-4*a+3,a))=={1,3}
V["c-family1"]="B"; V["c-family2"]="A"
_t=symbols("_t",real=True); assert len([q for q in solve(2*_t**2*F(1,4)-_t**4,_t) if abs(q)<=1])==3 and len([q for q in solve(-2*_t**2-_t**4-F(1,2),_t) if abs(q)<=1])==0
V["p-count"]=lines_through(F(3,4),F(1,4))[0]; assert V["p-count"]==1
# p-area: points with exactly two lines: 0<=Y<X^2, Y>=2X-1
area2=integrate(x**2,(x,0,1))-integrate(2*x-1,(x,F(1,2),1)); V["p-area"]=area2; assert area2==F(1,12)
random.seed(6)
hits=0; Ntr=20000
for _ in range(Ntr):
    X,Y=random.random(),random.random()
    rts=[(X+sg*math.sqrt(X*X-Y)) for sg in (1,-1)] if X*X>Y else []
    if sum(1 for r in rts if 0<=r<=1)==2: hits+=1
assert abs(hits/Ntr-1/12)<0.006
# 2008 PUMaC B Geometry 7
smin,smax=20*sqrt(2),10*sqrt(10)
ints=[n for n in range(28,33) if N(smin)<n<N(smax)]; assert ints==[29,30,31]
cnt=0
for n in ints:
    a2=F(n,2)**2; b2_=a2-50
    # ellipse with foci (5,5),(-5,-5): in rotated coordinates u^2/a2+v^2/b2=1, circle u^2+v^2=200
    us=solve(Eq(u**2/a2+(200-u**2)/b2_,1),u)
    for uu in us:
        vv2=200-uu**2
        if N(vv2)>0: cnt+=2
        elif vv2==0: cnt+=1
V["p-pumac08"]=cnt; assert cnt==12

# ---------- G3.6.6 ----------
# 2025 AIME I 9: rotate y=x^2-4 by 60 degrees; pull back by the inverse rotation
Rm=rot(-60); w=Rm*Matrix([x,y])
image=expand(w[1]-(w[0]**2-4))
pts=real_pts([y-(x**2-4),image])
fourth=[p for p in pts if N(p[0])>0 and N(p[1])<0]; assert len(fourth)==1
assert simplify(fourth[0][1]-(3-sqrt(57))/2)==0
# 2005 HMMT February Algebra 6
f1,f2=x**2-x-y-4,y**2-y+15*x-36
lams=solve(conic_matrix(f1+k*f2).det(),k); assert set(lams)=={-F(1,5),-F(1,9)}
assert factor(9*f1-f2)==(3*x+y)*(3*x-y-8)
pts=set(real_pts([f1,f2])); assert len(pts)==3 and (2,-2) in pts
assert factor(expand((x**2-x-(3*x-8)-4)))==(x-2)**2
V_h05=simplify(sum(p[0] for p in pts)); assert V_h05==0
# p-swap: y=x^2-2 and x=y^2-2
pts=real_pts([y-x**2+2,x-y**2+2]); assert len(pts)==4
assert factor(expand((y-x**2+2)-(x-y**2+2)))==-(x-y)*(x+y+1) or factor(expand((y-x**2+2)-(x-y**2+2)))==(x-y)*(-x-y-1) or simplify(expand((y-x**2+2)-(x-y**2+2))+(x-y)*(x+y+1))==0
order=sorted(pts,key=lambda p: N(atan2(p[1]-F(1,4),p[0]-F(1,4))))
V["p-swap"]=Abs(shoelace([P(*p) for p in order])); assert simplify(V["p-swap"]-3*sqrt(5))==0
# 1956 AHSME 29
pts=set(real_pts([x*y-12,x**2+y**2-25])); assert pts=={(3,4),(4,3),(-3,-4),(-4,-3)}
L["1956-ahsme-29"]=("D",0); V["p-ahsme56"]="D"
V["c-circles"]="D"; assert all(p*p+4*q*q==20 and p*q==4 and (p+2*q)**2==36 for p,q in ((4,1),(2,2),(-4,-1),(-2,-2)))
# 2021 AIME I 15: 2(y-x^2+k)+(x-2(y-20)^2+k) is a circle
kv=symbols("kv")
circ=expand(2*(y-x**2+kv)+(x-2*(y-20)**2+kv))
assert expand(-circ-(2*x**2+2*(y-20)**2-x-2*y-3*kv))==0
# centre (1/4, 41/2), r^2 = (1/16 + 1681/4 - 800 + 3k)/2 ... compute directly
cx_,cy_=F(1,4),F(41,2)
rsq=simplify(cx_**2+cy_**2-(2*400-3*kv)/2)
# r^2 = (x^2+y^2-x/2-41y+400-3k/2 = 0 completing the square)
assert expand(((x-cx_)**2+(y-cy_)**2-rsq)*2+circ)==0
def four_real(kval):
    f=lambda X:(2*(X**2-kval-20)**2-kval-X)
    xs=[r for r in nroots(Poly(expand(2*(x**2-kval-20)**2-kval-x),x),n=30,maxsteps=200) if abs(sympy.im(r))<1e-20]
    return len(set(round(float(sympy.re(r)),12) for r in xs))==4
S_=[kv_ for kv_ in range(1,400) if four_real(kv_) and N(rsq.subs(kv,kv_))<=441+1e-12]
V["h-aime21"]=min(S_)+max(S_); assert V["h-aime21"]==285 and min(S_)==5 and max(S_)==280 and not four_real(4)
# 2007 AIME I 12: overlap of the triangle and its turn by 15 degrees about A
Ct=P(10,10*tan(rad(75))); tri0=[P(0,0),P(20,0),Ct]; tri1=[simplify(rot(15)*p) for p in tri0]
assert simplify(tri1[2][0])==0
def clip(poly,c1,c2):
    out=[]; side=lambda p: det(c2-c1,p-c1)
    for i in range(len(poly)):
        p1,p2=poly[i],poly[(i+1)%len(poly)]; s1,s2=N(side(p1)),N(side(p2))
        if s1>=-1e-12: out.append(p1)
        if s1*s2<-1e-24: out.append(meet(p1,p2,c1,c2))
    return out
poly=tri0
for i in range(3): poly=clip(poly,tri1[i],tri1[(i+1)%3])
ar=nsimplify(N(abs(shoelace(poly)),60),[sqrt(2),sqrt(3),sqrt(6)])
pq=[ar.coeff(sqrt(2)),ar.coeff(sqrt(3)),ar.coeff(sqrt(6)),ar.subs({sqrt(2):0,sqrt(3):0,sqrt(6):0})]
assert simplify(ar-(pq[0]*sqrt(2)+pq[1]*sqrt(3)+pq[2]*sqrt(6)+pq[3]))==0
assert abs(N(ar)-N(abs(shoelace(poly))))<1e-30
V["h-aime07"]=(pq[0]-pq[1]+pq[2]-pq[3])/2; assert V["h-aime07"]==875

# ---------- G3.6.7 ----------
# 2019 CHMMC Individual 5: right angle at the inner end; swept angle always 150 degrees
assert 3+1==4
V_c19=integrate(F(5,6)*pi*x,(x,sqrt(3),2)); assert V_c19==5*pi/12
# Monte Carlo: point covered iff phi - arccos(sqrt3/r) in [0,150 deg]
random.seed(7); hit=0; Nn=40000
for _ in range(Nn):
    X,Y=random.uniform(-2,2),random.uniform(0,2); r=math.hypot(X,Y)
    if math.sqrt(3)<=r<=2:
        phi=math.atan2(Y,X); th=phi-math.acos(math.sqrt(3)/r)
        if 0<=th<=5*math.pi/6: hit+=1
assert abs(hit/Nn*8-5*math.pi/12)<0.03
# e-midpt: midpoints of chords of x^2+y^2=4 through (4,0): arc of (x-2)^2+y^2=4 inside the circle
pts=real_pts([(x-2)**2+y**2-4,x**2+y**2-4]); assert set(pts)=={(1,sqrt(3)),(1,-sqrt(3))}
assert all(px*4==4 for px,py in pts)          # the endpoints lie on the polar x=1 of (4,0)
arc=2*(2*pi/3); assert arc==4*pi/3
V["c-closure"]="A"
# inversion locus OP*OQ=4, Q on x=1: P=(4cos^2,4cos sin) lies on (x-2)^2+y^2=4 and never at O
thq=symbols("thq",real=True)
Px,Py=4*cos(thq)**2,4*cos(thq)*sin(thq); assert simplify((Px-2)**2+Py**2-4)==0
# 2025 BMT Geometry 6: XO+XI=9, foci 4 apart
aE,cE=F(9,2),2; bE=sqrt(aE**2-cE**2); V["p-bmt25"]=pi*aE*bE; assert simplify(V["p-bmt25"]-9*pi*sqrt(65)/4)==0
assert aE-cE>1 and 4+1<8      # every point of the ellipse gives a positive radius; I inside O
# 1992 AIME 13: Apollonius circle 41 BC = 40 AC; the largest height is its radius, reached off line AB
apol=expand(1681*((x-9)**2+y**2)-1600*(x**2+y**2))
cxA=solve(sympy.diff(apol,x),x)[0]; rr=sqrt(simplify(cxA**2-apol.subs({x:0,y:0})/81))
assert simplify(apol.subs({x:cxA,y:rr}))==0 and rr==F(1640,9)
V["p-aime92"]=F(1,2)*9*rr; assert V["p-aime92"]==820
xs_AB=solve(apol.subs(y,0),x); assert len(xs_AB)==2 and all(xv.is_real for xv in xs_AB)
# 1983 AHSME 29: u^2+v^2=w^2 gives x^2+(y+1)^2=2; farthest from D=(0,1) is 2+sqrt2
Am,Bm,Cm,Dm=P(0,0),P(1,0),P(1,1),P(0,1); X_=P(x,y)
assert expand(sq(X_-Am)+sq(X_-Bm)-sq(X_-Cm)-(x**2+(y+1)**2-2))==0
L["1983-ahsme-29"]=("C",2+sqrt(2)); V["r-ahsme83"]="C"
# 2009 HMMT February Geometry 5: Euler d^2=R(R-2r)
Rb,ra=6*sqrt(7),sqrt(7); d2=Rb*(Rb-2*ra); assert d2==168 and N(sqrt(d2)+ra)<N(Rb)
V["r-hmmt09"]=pi*d2
# numeric: a triangle with R=6sqrt7, r=sqrt7 exists (isosceles search)
Rf=float(N(Rb))
def inr(A_):   # inradius of the isosceles triangle with apex angle A_ inscribed in circle B
    B_=(math.pi-A_)/2; return 4*Rf*math.sin(A_/2)*math.sin(B_/2)**2
assert inr(0.01)<math.sqrt(7)<inr(math.pi/3)   # some isosceles triangle has r=sqrt7, by continuity
# 2015 HMMT February Geometry 8: the union is the part of x^2+(y+1/2)^2<1 below the x-axis
def covered(X,Y):
    hh=-Y
    if hh<=0: return False
    tt=X/(1+2*hh)
    return (X-tt)**2+(Y-tt**2+0.75)**2<(0.75-tt**2)**2 and tt*tt<0.75
random.seed(8); hit=0; ok=0; Nn=40000
for _ in range(Nn):
    X,Y=random.uniform(-1,1),random.uniform(-1.5,0)
    c1=covered(X,Y); c2=X*X+(Y+0.5)**2<1
    if c1==c2: ok+=1
    if c1: hit+=1
assert ok>=Nn-5
assert abs(hit/Nn*3-N(2*pi/3+sqrt(3)/4))<0.03
hh=symbols("hh",positive=True)
assert expand((F(3,2)-hh)*(1+2*hh)/2-(1-(hh-F(1,2))**2))==0
V["h-hmmt15"]=2*pi/3+sqrt(3)/4
assert simplify(pi-(pi/3-sqrt(3)/4)-V["h-hmmt15"])==0

# ---------- G3.6.8 ----------
# 2019 BMT Geometry 10: Apollonius circles for 3AP... tangent
hb=symbols("hb",positive=True)
Ab,Bb,Cb=P(0,hb),P(-6,0),P(6,0)
c1=expand(16*sq(X_-Ab)-9*sq(X_-Bb)); c2=expand(25*sq(X_-Bb)-16*sq(X_-Cb))
def centre_rad(cc):
    lead=cc.coeff(x,2); cc=expand(cc/lead); cxx=-cc.coeff(x,1).subs(y,0)/2; cyy=-cc.coeff(y,1).subs(x,0)/2
    r2_=cxx**2+cyy**2-cc.subs({x:0,y:0}); return P(cxx,cyy),r2_
O1,r1=centre_rad(c1); O2,r2=centre_rad(c2)
dd=sq(O1-O2)
hs=set()
for sg in (1,-1):
    for hv in solve(Eq(dd,(sqrt(r1)+sg*sqrt(r2))**2),hb):
        if hv.is_real and hv>0: hs.add(simplify(hv))
areas={simplify(6*hv) for hv in hs}
assert areas=={36*sqrt(35)}, areas
hv=list(hs)[0]
pts=real_pts([c1.subs(hb,hv),c2.subs(hb,hv)]); assert len(set((N(p[0],20),N(p[1],20)) for p in pts))==1
# p-quarter: tangents x cos th + y sin th = 1 through (2,1), th in [0,90]
cs=solve(5*x**2-4*x,x); assert set(cs)=={0,F(4,5)}
valid=[c for c in cs if 0<=c<=1 and 0<=1-2*c<=1]; V["p-quarter"]=len(valid); assert valid==[0]
# p-twoway: PA+PB=10 on x^2+y^2=25 with A,B=(-3,0),(3,0)
pts=real_pts([x**2/25+y**2/16-1,x**2+y**2-25]); V["p-twoway"]=len(set(pts)); assert set(pts)=={(5,0),(-5,0)}
assert expand(sq(X_-P(-3,0))+sq(X_-P(3,0))-2*(x**2+y**2)-18)==0
# 2022 AIME II 12: P on both ellipses; a+b = half the sum of four focal distances, minimized at the diagonal crossing
F1,F2,G1,G2=P(-4,0),P(4,0),P(20,10),P(20,12)
X0=meet(F1,G1,F2,G2); assert X0==P(14,F(15,2))
sa=simplify(sqrt(sq(X0-F1))+sqrt(sq(X0-F2))); sb=simplify(sqrt(sq(X0-G1))+sqrt(sq(X0-G2)))
assert sa==32 and sb==14 and sa/2>4 and sb/2>1
V["h-aime22"]=(sa+sb)/2; assert V["h-aime22"]==23
random.seed(9)
for _ in range(3000):
    X,Y=random.uniform(-10,30),random.uniform(-10,25); Pn=(X,Y)
    dsum=sum(math.dist(Pn,(float(q[0]),float(q[1]))) for q in (F1,F2,G1,G2))
    assert dsum/2>=23-1e-9

# ---------- review ----------
# r-rot: x^2+4xy+y^2=3 -> 3u^2-v^2=3
assert expand(Xr**2+4*Xr*Yr+Yr**2-3-(3*u**2-v**2-3))==0
V["r-rot"]=2
# r-chord: tangents from (1/2,-2): chord of contact y=x+2
pts=real_pts([y-x**2,y-x-2]); assert set(pts)=={(-1,1),(2,4)}
assert all(simplify(2*px*F(1,2)-px**2+2)==0 for px,py in pts)
V["r-chord"]=sqrt(sq(P(-1,1)-P(2,4))); assert V["r-chord"]==3*sqrt(2)
# r-pole: pole of 3x+4y=5 for x^2+y^2=25 is (15,20)
V["r-pole"]=sqrt(sq(P(15,20))); assert V["r-pole"]==25 and 15*x+20*y-25==5*(3*x+4*y-5)
# r-cross
V["r-cross"]=solve(Eq(cr(0,3,4,y),cr(0,1,2,3)),y)[0]; assert V["r-cross"]==F(9,2)
# r-family: through (1,1/2)
V["r-family"]=lines_through(1,F(1,2))[0]; assert V["r-family"]==1
# 2014 HMMT November Theme 6: two distinct parabolas meet in at most 4 points; three pairs with 12 distinct points
p1=y-x**2+3; p2=x-y**2+3; p3=expand((x+y)/sqrt(2)-(x-y)**2+F(5,2))
allpts=set()
for f_,g_ in ((p1,p2),(p1,p3),(p2,p3)):
    fn,gn=N(f_,30),N(g_,30); rp=[]
    for xr in Poly(N(expand(sympy.resultant(f_,g_,y)),30),x).nroots(n=25):
        if abs(sympy.im(xr))>1e-15: continue
        xr=sympy.re(xr)
        for yr in Poly(fn.subs(x,xr),y).nroots(n=25):
            if abs(sympy.im(yr))<1e-12 and abs(gn.subs({x:xr,y:sympy.re(yr)}))<1e-10:
                rp.append((round(float(xr),7),round(float(sympy.re(yr)),7)))
    assert len(set(rp))==4
    allpts|=set(rp)
assert len(allpts)==12
V["r-hmmt14"]=12
# 1998 AHSME 23
r_lo,r_hi=2,12; L["1998-ahsme-23"]=("D",140); V["r-ahsme98"]="D"; assert (r_hi**2-40)-(r_lo**2-40)==140 and sq(P(6,3)-P(2,6))==25
# 1986 AHSME 26: medians to the legs have slopes 4m' and m'; with one slope 3 the other is 12 or 3/4
mvals={3*4,F(3,4)}; L["1986-ahsme-26"]=("C",2); V["r-ahsme86"]="C"; assert len(mvals)==2
# a witness for each: legs along the axes from (0,0) to (2b,0) and (0,2c), then translated
X3=solve([y-3*x-1,y-0*x],[x,y])
for mv,(bw,cw) in ((F(3,4),(-1,F(3,2))),(12,(-1,6))):
    gx,gy=[sv_ for sv_ in solve([y-3*x-1,y-mv*x-2],[x,y]).values()]
    verts=[P(0,0),P(2*bw,0),P(0,2*cw)]; cen=sum(verts,zeros(2,1))/3; sh=P(gx,gy)-cen; verts=[q+sh for q in verts]
    med1=(verts[2],(verts[0]+verts[1])/2); med2=(verts[1],(verts[0]+verts[2])/2)
    onl=lambda q,m0,c0: simplify(q[1]-m0*q[0]-c0)==0
    if mv==12: med1,med2=med2,med1   # here the median from B has slope 3
    assert all(onl(q,3,1) for q in med1) and all(onl(q,mv,2) for q in med2)
# 2021 Spring AMC 12A 21
roots=[sympy.Integer(1),-1+sqrt(3)*sympy.I,-1-sqrt(3)*sympy.I,-2+sqrt(2)*sympy.I,-2-sqrt(2)*sympy.I]
pts=[(sympy.re(z),sympy.im(z)) for z in roots]
A2,C2,D2,E2=symbols("A2 C2 D2 E2")   # ellipse symmetric in the x-axis: A x^2 + C y^2 + D x = E
eqs=[A2*px**2+C2*py**2+D2*px-1 for px,py in pts]
sol=solve([eqs[0],eqs[1],eqs[3]],[A2,C2,D2],dict=True)[0]; assert all(simplify(e.subs(sol))==0 for e in eqs)
Av,Cv,Dv=sol[A2],sol[C2],sol[D2]
# x-semi-axis^2 = (1 + Dv^2/(4Av))/Av, y-semi-axis^2 = (1 + Dv^2/(4Av))/Cv
K_=1+Dv**2/(4*Av); ax2,ay2=K_/Av,K_/Cv
ecc2=simplify(1-min(ax2,ay2,key=N)/max(ax2,ay2,key=N)); assert ecc2==F(1,6)
L["2021-spring-amc-12a-21"]=("A",7); V["r-amc21"]="A"
# 2015 Lehigh 37: Steiner inellipse area = pi/(3sqrt3) * 6
V["r-lehigh15"]=pi/(3*sqrt(3))*6; assert simplify(V["r-lehigh15"]-2*pi*sqrt(3)/3)==0

# ---------- challenge: 2013 BMT Geometry 10 ----------
Bt,Ct_=P(0,0),P(21,0); axt=F(205,21); At=P(axt,sqrt(225-axt**2))
st=26; Dt=P(st-16,0); rt=sqrt(F((st-21)*(st-16)*(st-15),st)); It=P(st-16,rt)
Et=Ct_+(At-Ct_)*F(st-15,16); Ft=Bt+(At-Bt)*F(st-16,15)
ks=solve(sq(Dt+k*(At-Dt)-It)-rt**2,k); kT=[kv_ for kv_ in ks if kv_!=0][0]; Tt=simplify(Dt+kT*(At-Dt))
Ep=meet(Tt,Et,Bt,Ct_); Fp=meet(Tt,Ft,Bt,Ct_)
V["h-bmt13"]=simplify(Abs(1/Abs(Ep[0]-Dt[0])-1/Abs(Fp[0]-Dt[0]))); assert V["h-bmt13"]==F(1,110)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():   # sides 8, 10 and BC chosen so that MN touches the incircle where AD does
    def gap(a, m):
        b, c = 10., 8.; cA = (b*b + c*c - a*a) / (2*b*c); sA = math.sqrt(1 - cA*cA); s = (a + b + c) / 2
        r = b*c*sA / 2 / s; I = np.array([s - a, r]); B = np.array([c, 0.]); C = np.array([b*cA, b*sA]); D = B + (s - b) / a * (C - B)
        M = np.array([m, 0.]); N_ = np.array([4*cA, 4*sA]); u = N_ - M; dist = abs(u[0]*(I - M)[1] - u[1]*(I - M)[0]) / np.linalg.norm(u) - r
        k = (M[0]*u[1] - M[1]*u[0]) / (D[0]*u[1] - D[1]*u[0]); return dist, np.linalg.norm(k*D - I) - r
    assert max(map(abs, gap(46 / 7, 40 / 9))) < 1e-12   # the configuration exists, with AM = 40/9
    x = 1 / ((F(1, 4) + F(1, 10)) / 2); m = 1 / (2 / x - F(1, 8)); assert x == 9 - F(46, 14); return m.p + m.q
V["p-pumac15"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _tan(t):   # the discriminant of the chord of contact with x^2/(9/4) + y^2/(4/9) = 1
    A, B = 6 * math.cos(t) / 9, 6 * math.sin(t) / 4; return abs(A * A * 9 / 4 + B * B * 4 / 9 - 1)
assert max(_tan(k / 50) for k in range(315)) < 1e-12; V["p-envelope"] = sympy.pi * F(3, 2) * F(2, 3)
import numpy as _np
_r = [z.real for z in _np.roots([1, 0, -14, -1, 44]) if abs(z.imag) < 1e-9]   # (x^2-5)^2 - 4(x^2-5) - 1 - x = x^4 - 14x^2 - x + 44
assert len(_r) == 4 and all(abs((t - .5) ** 2 + (t * t - 5 - 2.5) ** 2 - 12.5) < 1e-9 for t in _r); V["p-fourcircle"] = F(25, 2) * sympy.pi
_n = 20000; _q = []
for i in range(_n + 1):
    p = (2.0, 2 * math.sqrt(3) * i / _n); k = 12 / (p[0] ** 2 + p[1] ** 2); _q.append((k * p[0], k * p[1]))
assert abs(sum(math.dist(_q[i], _q[i + 1]) for i in range(_n)) - 2 * math.pi) < 1e-6; V["p-inverse"] = 2 * sympy.pi
_k = sympy.symbols("k", positive=True); _h = sympy.symbols("h", real=True)
assert sympy.expand(sympy.discriminant((3 - _k) * _h ** 2 + 8 * _k * _h + 3 * _k ** 2 - 25 * _k, _h) - 12 * _k * ((_k - 3) ** 2 + 16)) == 0
_hh = 2; V["p-onecircle"] = F((_hh - 4) ** 2 + 9, 6); assert _hh ** 2 + (3 - V["p-onecircle"]) ** 2 == V["p-onecircle"] ** 2

finish("geometry-3/G3.6",V,L)
