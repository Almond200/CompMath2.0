"""G3.5. Shared chords and circumradii, metric elimination, directed sine ratios, feasible triangles, closure of linked triangles and polygons with prescribed edge directions."""
import math, re
from math import sqrt, cos, sin, radians, atan2, pi, tan, asin, acos
from figlib import add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, on_circle, circle_circle, line_circle
from geometry3 import Gallery, close, cross, meet, rotate, circum

gallery=Gallery(5)
def draw(*args, **kw):
    """Draw, and if a label finds no clear place, try other preferred directions for that label."""
    prefs=dict(kw.pop('prefs',None) or {})
    tried={}
    while True:
        try:
            return gallery.draw(*args, prefs=prefs, **kw)
        except AssertionError as e:
            m=re.search(r"no clear place for label '(.)'",str(e))
            if not m: raise
            k=m.group(1); n=tried.get(k,0)
            if n>=12: raise
            tried[k]=n+1; prefs[k]=30*n+15
def ang(a,v,b):
    u1,u2=unit(sub(a,v)),unit(sub(b,v)); return math.degrees(math.acos(max(-1,min(1,dot(u1,u2)))))
def walk(start,steps):
    """Vertices of a path from start with steps (length, direction in degrees)."""
    pts=[start]
    for l,d in steps: pts.append(pt(pts[-1],deg(d),l))
    return pts
def area(pts): return sum(cross(pts[i],pts[(i+1)%len(pts)]) for i in range(len(pts)))/2
def incenter(a,b,c):
    la,lb,lc=dist(b,c),dist(a,c),dist(a,b); s=la+lb+lc
    return ((la*a[0]+lb*b[0]+lc*c[0])/s,(la*a[1]+lb*b[1]+lc*c[1])/s)
def ratio_point(b,c,r):
    """The point D of line BC with signed ratio BD/DC = r."""
    k=r/(1+r); return lerp(b,c,k)

# ---------- opening: two circles through X and Y ----------
X,Y=(-3,0),(3,0); O1,O2=(0,3*sqrt(3)),(0,-sqrt(7))
P=(0,3*sqrt(3)+6); Q1=(0,-sqrt(7)-4); Q2=(0,4-sqrt(7))
assert close(ang(X,P,Y),30) and close(math.sin(math.radians(ang(X,Q1,Y))),.75) and close(ang(X,Q1,Y)+ang(X,Q2,Y),180)
draw('open','Two circles through $X$ and $Y$','$\\omega_1$ has radius $6$ and $\\angle XPY=30^\\circ$. $\\omega_2$ has radius $4$; $Q$ and $R$ are two positions on it.',
     dict(X=X,Y=Y,P=P,Q=Q1,R=Q2),'XY','PX PY','QX QY RX RY','',circles=[(O1,6,'given'),(O2,4,'aux')],prefs={'X':180,'Y':0,'R':90})

# ---------- G3.5.1 ----------
B,C=(-4,0),(4,0); O=(0,3)
A1,A2=circle_circle(O,5,C,6)
if A1[1]<A2[1]: A1,A2=A2,A1
assert close(dist(A1,C),6) and close(dist(A2,C),6)
draw('branch','Two triangles with $R=5$, $BC=8$ and $CA=6$','Both $A_1$ and $A_2$ lie on the circle of radius $5$ through $B$ and $C$, at distance $6$ from $C$. Here $A_1$ and $A_2$ are drawn as $A$ and $D$.',
     dict(B=B,C=C,A=A1,D=A2),'BC','ABCA','DBCD','',circles=[(O,5,'aux')],prefs={'D':270})
# fan of isosceles triangles with base angles 40 around P
Pf=(0,0); verts=[mul(deg(90+100*k),3) for k in range(4)]
assert close(dist(verts[0],verts[3]),2*3*sin(radians(30)))
draw('fan','Three isosceles triangles with base angles $40^\\circ$','The apex angles at $P$ add to $300^\\circ$, so $A_4$ misses $A_1$ even though every length fits. Here $A_1,\\dots,A_4$ are $A$, $B$, $C$, $D$.',
     dict(P=Pf,A=verts[0],B=verts[1],C=verts[2],D=verts[3]),'ABCD','PA PB PC PD','','AD',prefs={'P':270})
# 2011 AIME II 13
pp=(sqrt(72)+sqrt(24))/sqrt(2)
Aq,Bq,Cq,Dq,Pq=(0,0),(12,0),(12,12),(0,12),(pp,pp)
o1,o2=circum(Aq,Bq,Pq),circum(Cq,Dq,Pq)
assert close(ang(o1,Pq,o2),120) and close(o1[0],6) and close(o2[0],6)
draw('aime11','Two circumcenters on the midline $x=6$','$O_1$ and $O_2$ are the circumcenters of $ABP$ and $CDP$. Here they are $E$ and $F$.',
     dict(A=Aq,B=Bq,C=Cq,D=Dq,P=Pq,E=o1,F=o2),'ABCDA AC','EP FP','','',circles=[(o1,dist(o1,Aq),'aux'),(o2,dist(o2,Cq),'aux')],prefs={'P':0,'E':180,'F':180})
# 2016 AIME II 10: the configuration found by Newton's method
def config(R,th):
    h=sqrt(R*R-6.5**2); A=(-6.5,-h); B=(6.5,-h); C=(R*cos(th),R*sin(th))
    P_=lerp(A,B,4/13); Q_=lerp(A,B,7/13)
    def second(Xp):
        d=sub(Xp,C); t=-2*dot(C,d)/dot(d,d); return pt(C,d,t)
    return A,B,C,P_,Q_,second(P_),second(Q_)
v=[6.91545878,2.33584897]
for _ in range(60):
    def Fn(w):
        A_,B_,C_,P_,Q_,S_,T_=config(*w); return (dist(B_,T_)-5,dist(A_,S_)-7)
    f0=Fn(v); J=[]
    for j in range(2):
        w=list(v); w[j]+=1e-7; f1=Fn(w); J.append(((f1[0]-f0[0])/1e-7,(f1[1]-f0[1])/1e-7))
    a,b,c,d=J[0][0],J[1][0],J[0][1],J[1][1]; dt=a*d-b*c
    v=[v[0]-(d*f0[0]-b*f0[1])/dt,v[1]-(-c*f0[0]+a*f0[1])/dt]
A_,B_,C_,P_,Q_,S_,T_=config(*v)
assert abs(dist(S_,T_)-35/8)<1e-9
draw('aime16','Two chords through $P$ and $Q$','Rays $CP$ and $CQ$ meet the circle again at $S$ and $T$.',
     dict(A=A_,B=B_,C=C_,P=P_,Q=Q_,S=S_,T=T_),'AB','ST','CS CT','AS BT',circles=[((0,0),v[0],'given')],prefs={'P':270,'Q':270,'S':270,'T':270})
# 2024 SMT Geometry 4
s4=4*sqrt(3); Os=(0,0); As=mul(deg(0),s4); Bs=mul(deg(60),s4); A2s=mul(deg(90),1); B2s=mul(deg(150),1)
assert close(dist(As,B2s)/(2*sin(radians(150))),sqrt(61))
draw('smt24','Two equilateral triangles at $O$','$OAB$ and $OCD$ are equilateral with $\\angle AOC=\\angle BOD=90^\\circ$; here $C$ and $D$ stand for $A\'$ and $B\'$.',
     dict(O=Os,A=As,B=Bs,C=A2s,D=B2s),'OABO OCDO','AD','','',prefs={'O':270,'C':0,'D':180})
# 2026 HMMT February Geometry 6
xv=sqrt(17)-1; c_,b_=1+xv,3+xv; cA=(c_*c_+b_*b_-64)/(2*c_*b_); aA=math.acos(cA)
Ah,Bh=(0,0),(c_,0); Ch=mul(deg(math.degrees(aA)),b_); Mh=lerp(Bh,Ch,.5); Ph=(1,0); Qh=mul(deg(math.degrees(aA)),3)
assert close(ang(Ph,Mh,Bh),math.degrees(aA)/2) and close(ang(Qh,Mh,Ch),math.degrees(aA)/2)
oc=circum(Ah,Ph,Mh); assert close(dist(oc,Qh),dist(oc,Ah))
Xh=line_circle(Bh,unit(sub(Ch,Bh)),oc,dist(oc,Ah)); Xh=[pt(Bh,unit(sub(Ch,Bh)),t) for t in Xh]
Xh=min(Xh,key=lambda p:dist(p,Mh) if dist(p,Mh)>1e-6 else 99)
assert dist(Bh,Xh)<8 and close(dist(Bh,Xh)+dist(Xh,Ch),8)
draw('hmmt26','The circle through $A$, $P$, $M$, $Q$','$\\angle PMQ=180^\\circ-\\angle A$, so $APMQ$ is cyclic; it meets $BC$ again at $X$.',
     dict(A=Ah,B=Bh,C=Ch,M=Mh,P=Ph,Q=Qh,X=Xh),'ABCA','PM QM','','',circles=[(oc,dist(oc,Ah),'aux')],prefs={'X':270,'M':300})
# p-radii: a chain of three circles
R2=3*sqrt(2); c2=(0,0)
X3,Y3=mul(deg(200),R2),mul(deg(200+90),R2)     # chord of length 6 subtends 90 at the center
assert close(dist(X3,Y3),6)
mxy=lerp(X3,Y3,.5)
c1=pt(mxy,unit(sub(c2,mxy)),-sqrt(36-9))
assert close(dist(c1,X3),6)
Z3,W3=mul(deg(20),R2),mul(deg(20+120),R2)      # chord subtending 120 at the center: angle 60 on omega2
assert close(dist(Z3,W3),3*sqrt(6))
mzw=lerp(Z3,W3,.5); c3=pt(c2,unit(sub(mzw,c2)),2*dist(c2,mzw))
assert close(dist(c3,Z3),R2)
draw('radii','A chain of three circles','$\\omega_1$ and $\\omega_2$ share the chord $XY$; $\\omega_2$ and $\\omega_3$ share the chord $ZW$.',
     dict(X=X3,Y=Y3,Z=Z3,W=W3),'XY ZW','','','',circles=[(c1,6,'given'),(c2,R2,'given'),(c3,R2,'given')],prefs={'X':180,'Y':270,'Z':0,'W':90})
# p-two: R=13, BC=24, CA=10
Bt,Ct=(-12,0),(12,0); Ot=(0,5)
T1,T2=circle_circle(Ot,13,Ct,10)
if T1[1]<T2[1]: T1,T2=T2,T1
draw('two13','The two triangles with $R=13$, $BC=24$, $CA=10$','$A$ is the right-angled position and $D$ the obtuse one.',
     dict(B=Bt,C=Ct,A=T1,D=T2),'BC','ABCA','DBCD','',circles=[(Ot,13,'aux')],prefs={'D':270})

# ---------- G3.5.2 ----------
# 2003 AIME I 12: one convex quadrilateral with AD=100, BC=180? use AD+BC=280 with AD != BC
cA=7/9; Aa=(0,0); Ba=mul(deg(0),180); AD=120; BC=160
Da=mul(deg(math.degrees(math.acos(cA))),AD)
bd=dist(Ba,Da)
# C with CD=180, CB=160
Cs=circle_circle(Ba,BC,Da,180); Ca=max(Cs,key=lambda p:p[1])
assert close(ang(Ba,Ca,Da),math.degrees(math.acos(cA)))
draw('aime03','A quadrilateral with $\\angle A=\\angle C$','$AB=CD=180$, and the diagonal $BD$ is shared by triangles $ABD$ and $CDB$.',
     dict(A=Aa,B=Ba,C=Ca,D=Da),'ABCDA','BD','','',lengths=[('AB','180',-1),('CD','180',-1)],prefs={'A':225})
# e-stewart: AB=7, BD=3, angle ADB=60, AD=8, DC=5
Ds=(0,0); Bs_=(-3,0); Cs_=(5,0); As_=mul(deg(120),8)
assert close(dist(As_,Bs_),7) and close(dist(As_,Cs_),sqrt(129))
draw('stewart','A cevian with a known angle','$AD=8$ makes $60^\\circ$ with $DB$ and $120^\\circ$ with $DC$.',
     dict(A=As_,B=Bs_,C=Cs_,D=Ds),'ABCA','AD','','',angles=[('ADB','60°',22)],lengths=[('BD','3',-1),('DC','5',-1),('AB','7',1)],prefs={'D':270})
# e-half: b=6, c=2: A=90 and tan(A/2)=1/4
Ah2=(0,0); Bh2=(2,0)
C90=mul(deg(90),6); cA2=(1-1/16)/(1+1/16); Cac=mul(deg(math.degrees(math.acos(cA2))),6)
draw('half','The two triangles with $AB=2$, $AC=6$ and $BC^2=\\tfrac{20}3[ABC]$','The right angle at $A$ uses $C$; the acute angle with $\\tan\\tfrac A2=\\tfrac14$ uses $D$.',
     dict(A=Ah2,B=Bh2,C=C90,D=Cac),'ABC ABD','BC','BD','',right='BAC',prefs={'A':225})
# p-elim
Be=(0,0); Ae=(5,0); Ce=mul(deg(60),8)
assert close(dist(Ae,Ce),7)
De_s=circle_circle(Ae,5,Ce,3); De=max(De_s,key=lambda p:p[0])
assert close(ang(Ae,De,Ce),120)
draw('elim','A quadrilateral with diagonal $AC$','$\\angle B=60^\\circ$ and $\\angle D=120^\\circ$.',
     dict(A=Ae,B=Be,C=Ce,D=De),'ABCDA','AC','','',lengths=[('AB','5',-1),('BC','8',1),('CD','3',-1)],prefs={'B':225})
# 2018 AIME I 4
Ar,Br,Cr=(0,8),(-6,0),(6,0); x=250/39
Dr=pt(Ar,unit(sub(Br,Ar)),x); Er=pt(Cr,unit(sub(Ar,Cr)),x)
assert close(dist(Dr,Er),x)
draw('aime18','$AD=DE=EC$ in an isosceles triangle','$AB=AC=10$ and $BC=12$.',
     dict(A=Ar,B=Br,C=Cr,D=Dr,E=Er),'ABCA','DE','','',ticks='AD,DE,EC',prefs={'D':180,'E':0})
# 2013 AMC 12A 12: x=sqrt21 (60 between 4 and 5) and x=2+sqrt13 (60 opposite 5)
B1=(0,0); C1=(5,0); A1_=mul(deg(60),4)
B2=(7.4,0); A2_=pt(B2,deg(60),4); C2_=pt(B2,deg(0),2+sqrt(13))
assert close(dist(A2_,C2_),5)
draw('amc13','The two triangles with angles in arithmetic progression','In $ABC$ the $60^\\circ$ angle is between the sides $4$ and $5$; in $DEF$ it is opposite the side $5$.',
     dict(A=A1_,B=B1,C=C1,D=A2_,E=B2,F=C2_),'ABCA DEFD','','','',angles=[('CBA','60°',18),('FED','60°',18)],lengths=[('AB','4',1),('BC','5',-1),('DE','4',1),('DF','5',1)])

# ---------- G3.5.3 ----------
A0,B0,C0,D0=(0,0),(4,0),(0,3),(-4,6)
draw('ratio','A cevian meeting line $BC$ outside the segment','$D=(-4,6)$ lies on line $BC$ beyond $C$.',
     dict(A=A0,B=B0,C=C0,D=D0),'ABCA','AD','CD','',prefs={'A':225,'C':0})
# 2005 AIME II 14
Bc,Cc=(0,0),(15,0); ax=(169-196+225)/30; Ac=(ax,sqrt(169-ax*ax)); Dc=(9,0); Ec=(15*(169/196*6/9)/(1+169/196*6/9),0)
assert close(ang(Bc,Ac,Ec),ang(Cc,Ac,Dc))
draw('aime05','Isogonal cevians $AE$ and $AD$','$\\angle BAE=\\angle CAD$.',
     dict(A=Ac,B=Bc,C=Cc,D=Dc,E=Ec),'ABCA','AD AE','','',angles=[('BAE','',30),('DAC','',30)],lengths=[('AB','13',1),('CA','14',1)],prefs={'D':270,'E':270})
# e-parallel
A1p,B1p,C1p=(0,0),(4,0),(0,4); Dp,Ep,Fp=(2,2),(0,-4),(-4,0)
draw('parallel','Three parallel cevians','Lines $AD$, $BE$, $CF$ all have slope $1$.',
     dict(A=A1p,B=B1p,C=C1p,D=Dp,E=Ep,F=Fp,d=(3.2,3.2),e=(4.8,0.8),f=(1.2,5.2)),'ABCA','Ad Ee Ff','CE BF','',prefs={'A':300})
# e-bisect: sides AB=4, BC=5, CA=6
Bb,Cb=(0,0),(5,0); axb=(16-36+25)/10; Ab=(axb,sqrt(16-axb*axb))
De_=ratio_point(Bb,Cb,-4/6); Ei=ratio_point(Cb,Ab,5/4); Fi=ratio_point(Ab,Bb,6/5)
assert abs(cross(sub(Ei,De_),sub(Fi,De_)))<1e-9
draw('bisect','One external and two internal bisectors','$AD$ bisects the exterior angle at $A$; $BE$ and $CF$ bisect interior angles. $D$, $E$, $F$ are collinear.',
     dict(A=Ab,B=Bb,C=Cb,D=De_,E=Ei,F=Fi),'ABCA','DEF','AD BE CF','CD',prefs={'D':270})
# 2020 SMT Geometry 7: cos C=5/9
cC=5/9; Cs7=(0,0); Bs7=(4,0); As7=mul(deg(math.degrees(math.acos(cC))),5)
D7=lerp(Bs7,Cs7,.5); E7=foot(Bs7,Cs7,As7); F7=ratio_point(As7,Bs7,5/4)
P7=meet(As7,D7,Bs7,E7); assert abs(cross(sub(F7,Cs7),sub(P7,Cs7)))<1e-9
draw('smt20','A median, an altitude and a bisector through one point','$D$ is the midpoint of $BC$, $BE\\perp AC$, and $CF$ bisects $\\angle C$.',
     dict(A=As7,B=Bs7,C=Cs7,D=D7,E=E7,F=F7,P=P7),'ABCA','AD BE CF','','',right='BEC',prefs={'P':300})
# 2025 Lehigh 21 Brocard point
a,b,c=5.0,6.0,7.0
Bl,Cl=(0,0),(5,0); axl=(49-36+25)/10; Al=(axl,sqrt(49-axl*axl))
w=math.atan(12*sqrt(6)/55)
# P with angle PAB = w: rays from A rotated toward B and from B toward C
def rot_toward(v,a,b,t):
    d=unit(sub(a,v)); s=1 if cross(sub(a,v),sub(b,v))>0 else -1
    return rotate(pt(v,d,1),v,math.degrees(t)*s)
Pl=meet(Al,rot_toward(Al,Bl,Cl,w),Bl,rot_toward(Bl,Cl,Al,w))
assert close(ang(Cl,Pl,Al)+ang(Al,Pl,Bl)+ang(Bl,Pl,Cl),360) and close(ang(Pl,Cl,Al),math.degrees(w))
draw('lehigh','The point with three equal angles','$\\angle PAB=\\angle PBC=\\angle PCA=\\alpha$; the sides are $BC=5$, $CA=6$, $AB=7$.',
     dict(A=Al,B=Bl,C=Cl,P=Pl),'ABCA','PA PB PC','','',angles=[('BAP','',22),('CBP','',22),('ACP','',22)],prefs={'P':300})
# p-ext: AB=6, AC=4, angle A=60, ray at 150
Ae6,Be6=(0,0),(6,0); Ce6=mul(deg(60),4)
Dx=meet(Be6,Ce6,Ae6,deg(150))
draw('ext','A ray from $A$ outside the angle $BAC$','The ray from $A$ at $150^\\circ$ to ray $AB$ meets line $BC$ at $D$.',
     dict(A=Ae6,B=Be6,C=Ce6,D=Dx),'ABCA','AD','CD','',lengths=[('AB','6',-1),('AC','4',1)],prefs={'A':270})
# p-bis: AB=4, BC=5, CA=6, external bisector from A
Dq=ratio_point(Bb,Cb,-4/6); assert close(dist(Bb,Dq),10)
draw('bis','The external bisector at $A$','$AD$ bisects the angle between $AC$ and the extension of $BA$.',
     dict(A=Ab,B=Bb,C=Cb,D=Dq,e=pt(Ab,unit(sub(Ab,Bb)),2.5)),'ABCA','AD','DB Ae','',lengths=[('AB','4',1),('BC','5',-1),('CA','6',1)],prefs={'D':270})


# ---------- G3.5.4 ----------
# e-arc: BC=6, R=2sqrt3; the best triangle has A=60, C=30, B=90
Bk,Ck=(-3,0),(3,0); Ok=(0,sqrt(3)); Ak=(-3,2*sqrt(3)); Dk=(-1.6,-sqrt(12-1.6**2)+sqrt(3))
assert close(dist(Ok,Ak),2*sqrt(3)) and close(ang(Bk,Ak,Ck),60) and close(ang(Bk,Dk,Ck),120)
assert close(dist(Ak,Ck),2*dist(Ak,Bk))
draw('arc','The circle of radius $2\\sqrt3$ through $B$ and $C$','The best triangle has $A$ on the major arc with $\\angle B=90^\\circ$; $D$ is a point of the minor arc, where $\\angle D=120^\\circ$.',
     dict(B=Bk,C=Ck,A=Ak,D=Dk),'BC','ABCA','DB DC','',circles=[(Ok,2*sqrt(3),'aux')],right='ABC',prefs={'D':270,'A':135})
# 2014 AIME II 12: the 120 degree angle between 10 and 13
Ca,Ba=(0,0),(13,0); Aa14=mul(deg(120),10)
assert close(dist(Aa14,Ba)**2,399)
draw('aime14','The longest third side','The angle of $120^\\circ$ sits between the sides $10$ and $13$.',
     dict(C=Ca,B=Ba,A=Aa14),'CBAC','','','',angles=[('BCA','120°',18)],lengths=[('CB','13',-1),('CA','10',-1)],prefs={'C':270})
# 2021 UMD 21: AC=10, angle C=30, the circle about A of radius c meets ray CB twice
Cu,Au=(0,0),mul(deg(30),10); cu=7.0
ts=line_circle(Cu,(1,0),Au,cu); B1u,B2u=pt(Cu,(1,0),ts[0]),pt(Cu,(1,0),ts[1])
assert ts[0]>0 and close(dist(Au,B1u),cu)
draw('umd21','Two triangles with $AC=10$, $\\angle C=30^\\circ$, $AB=c$','For $5<c<10$ the circle about $A$ of radius $c$ meets the ray from $C$ twice, at $B$ and $D$.',
     dict(C=Cu,A=Au,B=B1u,D=B2u,e=(15,0)),'CA','AB AD','Ce','',circles=[(Au,cu,'aux')],angles=[('BCA','30°',30)],prefs={'C':180,'B':300,'D':300})
# 2015 UMD 18: C on the circle with diameter AB at height AB/2
Ah5,Bh5=(-2,0),(2,0); Ch5=(0,2); Hh5=(0,0)
draw('umd15','$CH\\ge \\tfrac12 AB$ with equality','The circle on diameter $AB$ reaches height $\\tfrac12AB$ only at its top point $C$.',
     dict(A=Ah5,B=Bh5,C=Ch5,H=Hh5),'ABCA','CH','','',circles=[(Hh5,2,'aux')],right='CHB',prefs={'H':270})
# p-perim: BC=6, angle A=60; the largest perimeter is the equilateral triangle
Bm,Cm=(-3,0),(3,0); Om=(0,sqrt(3)); Am=(0,3*sqrt(3)); Dm=pt(Om,deg(150),2*sqrt(3))
assert close(ang(Bm,Dm,Cm),60)
draw('perim','The arc where $\\angle A=60^\\circ$','$A$ moves on the arc; the perimeter is largest at the top point, drawn as $A$, and smaller at a point such as $D$.',
     dict(B=Bm,C=Cm,A=Am,D=Dm),'BC','ABCA','DB DC','',circles=[(Om,2*sqrt(3),'aux')],prefs={'D':150})
# p-approach: BC=2, A=90, AB<=1
Bp2,Cp2=(-1,0),(1,0); Ap2=pt(Bp2,deg(60),1)
assert close(ang(Bp2,Ap2,Cp2),90)
draw('approach','A right angle at $A$ on the semicircle','The constraint $AB\\le1$ keeps $A$ on the arc from $B$ to the position drawn.',
     dict(B=Bp2,C=Cp2,A=Ap2),'BC','ABCA','','',circles=[((0,0),1,'aux')],right='BAC',lengths=[('AB','1',1)],prefs={'B':180,'C':0})

# ---------- G3.5.5 ----------
# e-alt: cyclic hexagon 3,5,3,5,3,5
Rh=7/sqrt(3); a3=2*math.degrees(math.asin(3/(2*Rh))); a5=120-a3
pts=[]; th=90
for k in range(6):
    pts.append(mul(deg(th),Rh)); th+= a3 if k%2==0 else a5
names='ABCDEF'; P6=dict(zip(names,pts))
assert close(dist(P6['A'],P6['B']),3) and close(dist(P6['B'],P6['C']),5) and close(dist(P6['A'],P6['C']),7)
draw('alt','A cyclic hexagon with sides $3,5,3,5,3,5$','Triangle $ACE$ is equilateral because the arcs $ABC$, $CDE$, $EFA$ are equal.',
     P6,'ABCDEFA','ACEA','','',circles=[((0,0),Rh,'aux')])
# p-chord: sides 1,2 alternating
Rc=sqrt(21)/3; a1=2*math.degrees(math.asin(1/(2*Rc)))
pts=[]; th=90
for k in range(6):
    pts.append(mul(deg(th),Rc)); th+= a1 if k<3 else 120-a1
P6c=dict(zip(names,pts)); assert close(dist(P6c['C'],P6c['D']),1) and close(dist(P6c['D'],P6c['E']),2) and close(dist(P6c['F'],P6c['A']),2)
draw('chord','A cyclic hexagon with sides $1,1,1,2,2,2$','$AB=BC=CD=1$ and $DE=EF=FA=2$. The angle at $D$, between a side $1$ and a side $2$, is $120^\\circ$.',
     P6c,'ABCDEFA','CE','','',circles=[((0,0),Rc,'aux')])
# p-turns: lengths 1..6, left turns of 60
tp=walk((0,0),[(k,60*(k-1)) for k in range(1,7)])
assert close(dist(tp[0],tp[6]),6)
draw('turns','Steps of lengths $1,2,\\dots,6$ with left turns of $60^\\circ$','The path starts at $A$ and ends at $G$.',
     dict(zip('ABCDEFG',tp)),'ABCDEFG','','','AG',prefs={'A':270,'G':225})
# 2021 CMIMC D1 4: B, D, F are the reflections of the circumcenter of ACE
Ac2,Cc2=(0,0),(7,0); xe=(81-64+49)/14; Ec2=(xe,sqrt(81-xe*xe))
Oc=circum(Ac2,Cc2,Ec2)
def refl(p,a,b): f=foot(p,a,b); return sub(mul(f,2),p)
Bc2,Dc2,Fc2=refl(Oc,Ac2,Cc2),refl(Oc,Cc2,Ec2),refl(Oc,Ec2,Ac2)
sh=dist(Ac2,Bc2); assert close(sh,21*sqrt(5)/10) and all(close(dist(p,q),sh) for p,q in ((Bc2,Cc2),(Cc2,Dc2),(Dc2,Ec2),(Ec2,Fc2),(Fc2,Ac2)))
assert close(dist(Dc2,Fc2),7) and close(dist(Fc2,Bc2),8) and close(dist(Bc2,Dc2),9)
draw('cmimc21','The equilateral hexagon','$B$, $D$, $F$ are the reflections of $O$, the circumcenter of $ACE$, in $AC$, $CE$, $EA$.',
     dict(A=Ac2,B=Bc2,C=Cc2,D=Dc2,E=Ec2,F=Fc2,O=Oc),'ABCDEFA','ACEA','','OA OC OE',prefs={'O':90})
# 2025 AIME II 12: the 11-gon with fan angle alpha, cos alpha=12/13
al=math.degrees(math.acos(12/13)); S=(9*sqrt(5)-1)/4
xa=(S+sqrt(S*S-4*26/5))/2; ya=S-xa
assert close(xa*ya,26/5)
fan={'A':(0,0)}
for i in range(2,12):
    fan['ABCDEFGHIJK'[i-1]]=mul(deg(-100+al*(i-2)),xa if i%2==0 else ya)
per=sum(dist(fan[a],fan[b]) for a,b in zip('ABCDEFGHIJK','BCDEFGHIJKA'))
assert close(per,20)
draw('aime25','The fan of nine triangles at $A_1$','Here $A_1,A_2,\\dots,A_{11}$ are $A,B,\\dots,K$; the nine angles at $A_1$ add to more than $180^\\circ$.',
     fan,'ABCDEFGHIJKA','','','AC AD AE AF AG AH AI AJ',prefs={'A':0})

# ---------- G3.5.6 ----------
hs=walk((0,0),[(6,0),(2,90),(3*sqrt(2),135),(3,180),(5,270)])
assert close(dist(hs[0],hs[5]),0) and close(area(hs[:5]),25.5)
draw('house','A pentagon with prescribed directions','The sides point at $0^\\circ,90^\\circ,135^\\circ,180^\\circ,270^\\circ$, in order from $A$.',
     dict(zip('ABCDE',hs[:5])),'ABCDEA','','','',lengths=[('AB','6',-1),('BC','2',-1),('EA','5',-1)],right='ABC EAB',prefs={'A':225})
eq=walk((0,0),[(l,60*k) for k,l in enumerate([1,6,2,4,3,5])])
assert close(dist(eq[0],eq[6]),0)
draw('hmmt22','An equiangular hexagon with sides $1,6,2,4,3,5$','Every interior angle is $120^\\circ$.',
     dict(zip('ABCDEF',eq[:6])),'ABCDEFA','','','',lengths=[(a+b,str(l),-1) for a,b,l in zip('ABCDEF','BCDEFA',[1,6,2,4,3,5])],prefs={'A':225})
eq2=walk((0,0),[(l,60*k) for k,l in enumerate([2,7,3,5,4,6])])
assert close(dist(eq2[0],eq2[6]),0)
draw('equi','An equiangular hexagon with four known sides','$AB=2$, $BC=7$, $CD=3$, $DE=5$, and every angle is $120^\\circ$.',
     dict(zip('ABCDEF',eq2[:6])),'ABCDEFA','','','',lengths=[('AB','2',-1),('BC','7',-1),('CD','3',-1),('DE','5',-1)],prefs={'A':225})
so=-7+3*sqrt(11)
oc=dict(P=(0,0),Q=(8,0),R=(8,6),S=(0,6),A=((8-so)/2,0),B=((8+so)/2,0),C=(8,(6-so)/2),D=(8,(6+so)/2),E=((8+so)/2,6),F=((8-so)/2,6),G=(0,(6+so)/2),H=(0,(6-so)/2))
assert close(dist(oc['B'],oc['C']),so) and close(dist(oc['A'],oc['B']),so)
draw('amc18','An equilateral octagon in a rectangle','$PQ=8$, $QR=6$, and $AP=BQ$.',
     oc,'PQRSP','ABCDEFGHA','','',prefs={'P':225,'Q':315,'R':45,'S':135})

# ---------- review ----------
# 2021 Spring AMC 12A 24
Pg=(4,0); Og=(4,3); sols=circle_circle((0,0),7,Og,3)
Qg,Rg=sorted(sols,key=lambda p:p[0])
assert close(dist(Qg,Rg),3*sqrt(3)) and close(ang(Qg,Pg,Rg),60)
draw('amc21s','A circle tangent to the diameter','$\\Omega$ touches $AB$ at $P$ and meets the semicircle at $Q$ and $R$.',
     dict(A=(-7,0),B=(7,0),P=Pg,Q=Qg,R=Rg),'AB','PQ PR QR','','',circles=[((0,0),7,'given'),(Og,3,'aux')],prefs={'P':270,'A':180,'B':0})
# 2024 AMC 12B 22: the 4,6,5 triangle with B=2A
Ab4,Bb4=(0,0),(5,0); xa4=(25+36-16)/10; Cb4=(xa4,sqrt(36-xa4*xa4))
assert close(ang(Ab4,Bb4,Cb4),2*ang(Bb4,Ab4,Cb4))
draw('amc24','The smallest triangle with $\\angle B=2\\angle A$','$BC=4$, $CA=6$, $AB=5$.',
     dict(A=Ab4,B=Bb4,C=Cb4),'ABCA','','','',angles=[('BAC','',30),('CBA','',22)],lengths=[('AB','5',-1),('BC','4',1),('CA','6',1)])
# 2013 AMC 12B 24: solve for the triangle numerically
def build(r,g):
    C=(0,0); A=(2,0); B=mul(deg(math.degrees(2*g)),r)
    N_=lerp(A,B,2/(2+r)); M_=(1,0); X_=meet(B,M_,C,N_); return A,B,C,N_,M_,X_
v=[1.0,0.5]
for _ in range(80):
    def Fz(w):
        A_,B_,C_,N_,M_,X_=build(*w); return (dist(B_,X_)-dist(X_,N_),dist(B_,N_)-dist(X_,N_))
    f0=Fz(v); J=[]
    for j in range(2):
        w=list(v); w[j]+=1e-8; f1=Fz(w); J.append(((f1[0]-f0[0])/1e-8,(f1[1]-f0[1])/1e-8))
    a,b,c,d=J[0][0],J[1][0],J[0][1],J[1][1]; dt=a*d-b*c
    v=[v[0]-(d*f0[0]-b*f0[1])/dt,v[1]-(-c*f0[0]+a*f0[1])/dt]
A_,B_,C_,N_,M_,X_=build(*v)
assert close(dist(B_,N_)**2,(10-6*sqrt(2))/7)
draw('amc13b','A median and a bisector meeting at $X$','$M$ is the midpoint of $AC$, $CN$ bisects $\\angle C$, and $BXN$ is equilateral.',
     dict(A=A_,B=B_,C=C_,N=N_,M=M_,X=X_),'ABCA','BM CN','BXNB','',prefs={'M':270,'X':0})
# 2003 AMC 12B 21
Aa3,Ba3=(0,0),(8,0); Ca3=pt(Ba3,deg(180-50),5)
draw('amc03','A path of $8$ then $5$','The turn at $B$ is $\\alpha$, so $\\angle ABC=\\pi-\\alpha$.',
     dict(A=Aa3,B=Ba3,C=Ca3,e=(11,0)),'AB BC','AC','Be','',angles=[('eBC','α',22)],lengths=[('AB','8',-1),('BC','5',1)],prefs={'A':180})
# 2024 AIME II 5
U,Vv=(0,0),(300,0); xw=(300**2+240**2-200**2)/600; W=(xw,sqrt(240**2-xw*xw))
LU,LV,LW=dist(Vv,W),dist(U,W),dist(U,Vv); sx=1/(1/LU+1/LV+1/LW); assert close(sx,80)
hx=[lerp(U,Vv,sx/LU),lerp(Vv,U,sx/LV),lerp(Vv,W,sx/LV),lerp(W,Vv,sx/LW),lerp(W,U,sx/LW),lerp(U,W,sx/LU)]
assert all(close(dist(hx[i],hx[(i+1)%6]),80) for i in range(6))
draw('aime24','The hexagon inside its triangle','The corner triangles at $P$, $Q$, $R$ are similar to $PQR$.',
     dict(P=U,Q=Vv,R=W,A=hx[0],B=hx[1],C=hx[2],D=hx[3],E=hx[4],F=hx[5]),'PQRP','ABCDEFA','','',prefs={'A':270,'B':270,'P':225,'Q':315})
# 2006 AIME II 1
h6=walk((0,0),[(1,d) for d in (0,45,90,180,225,270)])
assert close(dist(h6[0],h6[6]),0)
draw('aime06','An equilateral hexagon with right angles at $A$ and $D$','The other four angles are $135^\\circ$ each.',
     dict(zip('ABCDEF',h6[:6])),'ABCDEFA','','','',right='FAB CDE',ticks='AB,BC,CD,DE,EF,FA',prefs={'A':225})
# r-radius: chord 8, inscribed angle 150
Ro=8; Xr,Yr=(-4,-sqrt(48)),(4,-sqrt(48)); Zr=mul(deg(-100),8)
assert close(ang(Xr,Zr,Yr),150)
draw('rradius','An inscribed angle of $150^\\circ$ on a chord of length $8$','$Z$ lies on the minor arc of $XY$.',
     dict(X=Xr,Y=Yr,Z=Zr),'XY','XZY','','',circles=[((0,0),8,'aux')],prefs={'Z':270})
# r-sign
Ds=meet((5,0),(0,5),(0,0),deg(120))
draw('rsign','A ray from $A$ at $120^\\circ$ to $AB$','The ray meets line $BC$ at $D$, beyond $C$.',
     dict(A=(0,0),B=(5,0),C=(0,5),D=Ds),'ABCA','AD','CD','',right='BAC',prefs={'A':270})
# r-close
cl=walk((0,0),[(l,90*i) for i,l in enumerate([1,2,1,1])])
draw('rclose','Four steps with left turns of $90^\\circ$','The steps have lengths $1,2,1,1$ from $A$.',
     dict(zip('ABCDE',cl)),'ABCDE','','','AE',prefs={'A':270,'E':270})
# r-feasible: BC=10, A=30, longest AB when C=90
Bf,Cf=(0,0),(10,0); Af=(10,10*sqrt(3)); Of=circum(Af,Bf,Cf)
assert close(ang(Bf,Af,Cf),30) and close(dist(Af,Bf),20)
draw('rfeasible','The longest side $AB$','$A$ moves on the arc where $\\angle A=30^\\circ$; $AB$ is a diameter at the right angle $C$.',
     dict(A=Af,B=Bf,C=Cf),'BC','ABCA','','',circles=[(Of,10,'aux')],right='ACB',prefs={'C':315})

# ---------- challenge ----------
Bq,Cq=(0,0),(32,0); axq=(30**2-34**2+32**2)/64; Aq=(axq,sqrt(900-axq**2)); Xq=(12,0)
draw('aime18c','Two incenters on either side of $AX$','$X$ moves along $BC$; $I_1$ and $I_2$ are the incenters of $ABX$ and $ACX$, drawn as $I$ and $J$.',
     dict(A=Aq,B=Bq,C=Cq,X=Xq,I=incenter(Aq,Bq,Xq),J=incenter(Aq,Xq,Cq)),'ABCA','AIJA','AX','',prefs={'X':270})
# 2003 AIME II 14: search the hexagon
found=None
for yF in (4,6,8,10):
    bb=2*(yF+1)/sqrt(3); e1=(bb,2); L2=bb*bb+4; f=(-bb/2-sqrt(3),yF)
    for ye2 in range(-10,11,2):
        if L2-ye2**2<0: continue
        for sg in (1,-1):
            e2=(sg*sqrt(L2-ye2**2),ye2)
            Vs=[(0,0),e1,add(e1,e2),add(add(e1,e2),f),add(e2,f),f]
            if sorted(round(p[1],6) for p in Vs)!=[0,2,4,6,8,10]: continue
            ed=[sub(Vs[(i+1)%6],Vs[i]) for i in range(6)]
            cr=[cross(ed[i],ed[(i+1)%6]) for i in range(6)]
            if all(c>1e-9 for c in cr) or all(c<-1e-9 for c in cr): found=Vs
assert found and close(abs(area(found)),48*sqrt(3))
draw('aime03h','The hexagon with heights $0,2,\\dots,10$','$\\angle FAB=120^\\circ$ and opposite sides are parallel.',
     dict(zip('ABCDEF',found)),'ABCDEFA','','','',angles=[('BAF','120°',20)],prefs={'A':270})
# 2000 AIME I 14
Bz,Cz=(0,0),(1,0); ABz=sin(radians(80))/sin(radians(20)); Az=pt(Bz,deg(80),ABz)
Qz=pt(Bz,deg(80),1); Pz=pt(Az,unit(sub(Cz,Az)),1)
assert close(dist(Pz,Qz),1)
draw('aime00','$AP=PQ=QB=BC$','Here $\\angle B=\\angle C=80^\\circ$ and $\\angle A=20^\\circ$.',
     dict(A=Az,B=Bz,C=Cz,P=Pz,Q=Qz),'ABCA','PQ','QC','',ticks='AP,PQ,QB,BC',prefs={'C':0,'B':180})
# 2013 AIME II 10: the optimal line
r13=sqrt(13); c0=4+r13; s2=6.5/c0**2; sv=sqrt(s2)
Ob=(0,0); Ab=(c0,0); Bb_=(r13,0); dirn=(-sqrt(1-s2),sv)
tl=line_circle(Ab,dirn,Ob,r13); Kb,Lb=pt(Ab,dirn,tl[0]),pt(Ab,dirn,tl[1])
draw('aime13','A secant from $A$','$B$ is the point of the circle nearest $A$; the line through $A$ meets the circle at $K$ and $L$.',
     dict(O=Ob,A=Ab,B=Bb_,K=Kb,L=Lb),'AKL','BKLB','OB','',circles=[(Ob,r13,'given')],prefs={'B':300,'O':270})

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"B": O, "C": (8.0, 0.0), "A": (0.0, 6.0), "O": (4.0, 3.0)}
keep(draw("c-branch", "The right triangle with BC = 8, CA = 10 in the circle of radius 5", "$CA=10$ is a diameter, so $\\angle B=90^\\circ$.", Z, given="ABCA", circ=[("O", 5, g)], right="B:AC", lens="BC=8; CA=10"))
Z = {"P": O, **{"A" + n: mul(deg(200 + 100 * i), 3) for i, n in enumerate("₁₂₃₄")}}
keep(draw("c-closed", "Three isosceles triangles with angle 100 degrees at P and a gap of 60 degrees", "Three angles of $100^\\circ$ leave a gap of $60^\\circ$.", Z, given="P-A₁-A₂-P-A₃-A₂ A₃-A₄-P", circ=[("P", 3, "aux")], ang="P:A₁-A₂ P:A₂-A₃ P:A₃-A₄", ang2="P:A₄-A₁=60°", rad=16))
Z = {"A": O, "C": (4.0, 0.0)}
for n, t in (("B", 1 / 5), ("B′", 9 / 5)):
    a = 2 * math.atan(t); Z[n] = (math.cos(a), math.sin(a)); assert near(dist(Z[n], Z["C"]) ** 2, 12.5 * 2 * math.sin(a))
keep(draw("p-half", "The two triangles with AB = 1 and AC = 4", "Both triangles exist: $\\tan\\frac A2=\\frac15$ and $\\tan\\frac A2=\\frac95$.", Z, given="AC", key="ABC", key2="A-B′-C", lens="AC=4"))
A, B, C = (0.0, 3.0), (-1.0, 0.0), (3.0, 0.0); Z = {"A": A, "B": B, "C": C, "D": mul(add(B, mul(C, 2)), 1 / 3), "E": mul(sub(mul(C, 3), A), .5), "F": add(A, mul(sub(B, A), 3))}; Z["X"] = meet(A, Z["D"], B, Z["E"]); assert near(pdist(Z["X"], C, Z["F"]), 0)
keep(draw("c-test", "Triangle ABC with E beyond C, F beyond B and the lines AD, BE, CF through one point", "$E$ is beyond $C$ and $F$ is beyond $B$.", Z, given="ABCA", key="AX BE CF", aux="BF CE", names={"X": ""}, hide=""))
Z = {"A": O, "C": (2.0, 0.0), **{"p%d" % i: deg(t) for i, t in enumerate((40, 80, 120, 150, 170))}}
keep(draw("c-attain", "Triangles with AB = 1 and AC = 2 and growing angle A", "$B$ moves on the circle toward the line $AC$ without reaching it.", Z, given="AC", key="A-p4-C", aux=" ".join("A-p%d-C" % i for i in range(4)), curves=[(arcp(O, 1, 0, 180), "key2")], lens="AC=2", names={"p%d" % i: "" for i in range(4)} | {"p4": "B"}))
q = [O]
for i in range(36): q.append(add(q[-1], deg(50 * i)))
assert near(dist(q[36], O), 0) and min(dist(p, O) for p in q[1:36]) > .1
Z = {"p%d" % i: p for i, p in enumerate(q[:36])}; Z["p36"] = q[36]
keep(draw("c-drift", "The path of the walker, which closes after 36 steps, with the first eight steps marked", "The first $8$ steps (blue) do not close. The path closes after $36$ steps.", Z, given="-".join("p%d" % i for i in range(8, 37)), key="-".join("p%d" % i for i in range(9)), hide=" ".join(Z)))
q = [O]
for i, a in enumerate((1, 2, 1, 2, 1, 2)): q.append(add(q[-1], mul(deg(60 * i), a)))
assert near(dist(q[6], O), 0); Z = {"p%d" % i: p for i, p in enumerate(q[:6])}
keep(draw("c-order", "The equiangular hexagon with sides 1, 2, 1, 2, 1, 2", "All angles are $120^\\circ$, and the path closes.", Z, key="-".join("p%d" % i for i in range(6)) + "-p0", lens="p0-p1!=1; p1-p2=2; p2-p3=1; p3-p4=2; p4-p5=1; p5-p0=2", ang="p1:p0-p2=120°", hide=" ".join(Z), rad=20))
Z = {"B": (-3.0, 0.0), "C": (3.0, 0.0), "A": (0.0, 4.0), "H": O}
keep(draw("r-tsub", "The triangle with sides 5, 5, 6 and its altitude 4", "$\\tan\\frac A2=\\frac34$ in the right triangle with sides $3$, $4$, $5$.", Z, given="ABCA", key="AH", right="H:AC", lens="AB=5; AC=5; HC=3; AH=4", names={"H": ""}))
# ---- end of the figure pass ----
gallery.write()
