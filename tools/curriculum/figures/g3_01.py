"""G3.1. Rebuild with python3 tools/curriculum/figures/g3_01.py."""
from math import sqrt, sin, radians
from figlib import add, sub, dot, mul, deg, foot, pt, dist, lerp, on_circle, unit
from geometry3 import rotate, meet, circum, close, Gallery

book = Gallery(1)
draw = book.draw
A = (0,0)
B = (12,0)
for sign in [1,-1]:
    C = (5*sign, 5*sqrt(3))
    D, E = foot(C,A,B), foot(B,A,C)
    O = lerp(B,C,.5)
    assert on_circle(O,dist(O,B),D) and on_circle(O,dist(O,B),E)
    assert close(dist(A,D)*12,dist(A,E)*10)
    pts = dict(A=A,B=B,C=C,D=D,E=E)
    if sign==1:
        draw("feet","Two altitudes and the line joining their feet",
             "The same five points serve both questions.",pts,"ABCA BE CD","DE",right="CDB BEC")
        draw("retry","The original two projections",
             "Trace the two angles in the original triangle before adding your construction.",
             pts,"ABCA BE CD DE",right="CDB BEC")
    draw("feet-circle" if sign==1 else "obtuse","The feet lie on the circle with diameter BC",
         r"The feet lie between the vertices." if sign==1 else r"Both feet now lie beyond $A$.",
         pts, "ABCA BE CD", "DE", "BC", "" if sign==1 else "DA AE",
         [(O,dist(O,B),"aux")], right="CDB BEC")

O = (0,0)
A,B,X,Y = map(deg,[210,330,90,270])
assert close(dist(A,B),sqrt(3))
draw("turn","Opposite arcs of a chord","The rays are taken in the same letter order at both vertices.",
     dict(A=A,B=B,X=X,Y=Y),"AB","AXB","AYB",circles=[(O,1,"given")],
     angles=[("AXB","60°",34),("AYB","",23)])

# Choose the outer triangle first, then B and C by equal power from P.
P=(0,0)
A=mul(deg(73),sin(radians(72)))
D=(sin(radians(35)),0)
B=mul(A,.22)
C=(dot(A,B)/D[0],0)
O=circum(A,B,C)
assert on_circle(O,dist(A,O),D) and C[0]<D[0]
draw("outside","Two external secants","The two triangles at $P$ share their opening angle.",
     dict(P=P,A=A,B=B,C=C,D=D),"PADP","BC",circles=[(O,dist(O,A),"given")],
     angles=[("BAD","35°",40),("ADC","72°",28)])

A,B,C,D=(1,4),(0,0),(5,0),(2,0)
E=lerp(A,D,.5)
F=meet(B,E,A,C)
X=meet(D,add(D,sub(F,B)),A,C)
assert close(dist(A,F),dist(F,X)) and close(dist(A,F)/dist(F,C),.4)
pts=dict(A=A,B=B,C=C,D=D,E=E,F=F)
draw("cevian","Two intersecting cevians","The equal pieces are on $AD$. The target is on $AC$.",
     pts,"ABCA AD BF",ticks="AE,ED")
draw("ratio","Parallel through D","The dashed line supplies a triangle with $EF$ as a midsegment.",
     dict(**pts,X=X),"ABCA AD","BF","AX","DX",ticks="AE,ED AF,FX")
A,T=(0,0),(10,0)
M=(5,0)
B=(3.4,sqrt(49-3.4**2))
C=sub(T,B)
assert close(dist(A,C),9)
draw("median","Extend a median by its own length","The half-turn about $M$ carries $AC$ to $TB$.",
     dict(A=A,B=B,C=C,M=M,T=T),"ABCA AM","BT","AC","MT TC",ticks="AM,MT",
     lengths=[("AB","7",1),("AC","9",-1),("AM","5",1)])
A,C,T=(0,0),(19,0),(14,0)
B=mul(deg(70),14)
N,M=lerp(B,T,.5),lerp(B,C,.5)
assert close(dist(N,M),2.5)
draw("mirror","A reflected side creates two midpoints","The dashed extension ends at the mirror image of $B$.",
     dict(A=A,B=B,C=C,T=T,N=N,M=M),"ABCA AN BN","MN","TC","NT",
     right="BNA",ticks="BN,NT BM,MC")

# Both senses of rotation preserve the first length.
A,B,C,P=(0,0),(8,0),mul(deg(60),8),(3.2,2.6)
Q,R=rotate(P,A,-60),rotate(P,A,60)
assert close(dist(C,P),dist(B,Q)) and close(dist(B,P),dist(C,R))
draw("fork","The two equilateral triangles on AP",
     "Each candidate is a possible third vertex. The length to be copied is $PC$.",
     dict(A=A,B=B,C=C,P=P,Q=Q,R=R),"ABCA AP","PB","PC","AQP ARP",
     ticks="AP,PQ,AQ,AR,PR")

# Three distances, rotated about A.
s=sqrt(25+12*sqrt(3))
A,B,C=(0,0),(s,0),mul(deg(60),s)
x=(s*s+9-16)/(2*s)
P=(x,sqrt(9-x*x))
Q=rotate(P,A,-60)
assert close(dist(C,P),5) and close(dist(B,Q),5) and close(dist(Q,P),3)
draw("three","A rotation assembles a right triangle","The turn takes $C$ to $B$ and $P$ to $Q$.",
     dict(A=A,B=B,C=C,P=P,Q=Q),"ABCA AP","PBQ","CP PQ","AQ",right="BPQ",
     lengths=[("AP","3",1),("PB","4",1),("PC","5",-1)])
s=sqrt(93)
B,C,A=(0,0),(s,0),mul(deg(60),s)
P=(30/s,-sqrt(16-900/93))
Q=rotate(P,B,60)
O=circum(A,B,C)
assert on_circle(O,dist(O,A),P) and close(dist(A,P),11) and close(dist(A,Q),7)
draw("arc","A rotation onto a diagonal","The image of $P$ falls on the long diagonal.",
     dict(A=A,B=B,C=C,P=P,Q=Q),"ABCA BP","PQ","PC QA","BQ",
     [(O,dist(O,A),"given")],ticks="BP,PQ")
A,C,B,D,T=(-3,0),(5,0),(0,4),(0,-3.75),(0,0)
O=circum(A,B,C)
assert on_circle(O,dist(A,O),D)
draw("axis","Chords as axes","Both axes pass through $T$.",dict(A=A,B=B,C=C,D=D,T=T),
     "ABCDA","AC","BD",circles=[(O,dist(A,O),"given")],right="BTC",
     lengths=[("AT","3",1),("TC","5",1),("TB","4",-1)])
A,B,C,H,T=(5,12),(0,0),(14,0),(5,0),(6.5,0)
assert close(dist(B,T)/dist(T,C),dist(A,B)/dist(A,C))
draw("gap","Altitude and bisector","The two feet are close but distinct.",
     dict(A=A,B=B,C=C,H=H,T=T),"ABCA","AH","AT",right="AHB",
     lengths=[("AB","13",-1),("CA","15",-1)],prefs={"H":240,"T":300})

# The unsolved diagrams contain only the givens.
D=(10,0)
E,F=foot(D,A,B),foot(D,A,C)
O=lerp(A,D,.5)
assert all(on_circle(O,dist(A,O),u) for u in (E,F))
assert close(dist(E,F),dist(A,D)*56/65)
draw("slide","Feet on the two sides","One possible position of $D$.",
     dict(A=A,B=B,C=C,D=D,E=E,F=F),"ABCA ED DF","EF",right="DEB DFC")
draw("slide-circle","One diameter changes with the base point",
     "The chord is a fixed fraction of the moving diameter.",
     dict(A=A,B=B,C=C,D=D,E=E,F=F,H=H),"ABCA ED DF","EF","AD","AH",
     [(O,dist(A,O),"aux")],right="DEB DFC AHB")
A,B,C=(0,0),(7,0),(-9,12)
D=rotate(B,A,-90)
E=add(D,B)
F=rotate(C,A,90)
G=add(F,C)
X,Y=lerp(A,E,.5),lerp(A,G,.5)
assert close(dist(B,C),20) and close(dist(X,Y)**2,221)
assert close(dist(mul(rotate(Y,A,45),sqrt(2)),F),0)
assert close(dist(mul(rotate(X,A,45),sqrt(2)),B),0)
draw("squares","Two exterior squares","The dots mark the square centers.",
     dict(A=A,B=B,C=C,D=D,E=E,F=F,G=G,X=X,Y=Y),"ABCA BEDA AFGC","XY")
draw("quarter","Two rays turned together",
     "The same turn and stretch sends $X$ to $B$ and $Y$ to $F$.",
     dict(A=A,B=B,C=C,X=X,Y=Y,F=F),"ABCA","XY","BF","XA YA AF",
     right="CAF",angles=[("XAB","",35),("YAF","",38)])
A,B,H,K=(0,5),(13,7),(0,0),(13,0)
draw("tracks","Two heights on one side of a line",
     "The two moving points have yet to be placed.",
     dict(A=A,B=B,H=H,K=K,L=(-2,0),M=(15,0)),"AH BK LM",
     right="AHK BKH",lengths=[("AH","5",-1),("KB","7",-1),("HK","13",1)])
T=(9,-7)
P=meet(A,T,H,K)
Q=add(P,(4,0))
assert close(dist(B,Q),dist(P,T)) and close(dist(A,P)*dist(B,Q),875/16)
draw("joined","A single path of length fifteen",
     "Translation and reflection carry the segment $QB$ to $PT$.",
     dict(A=A,B=B,H=H,K=K,P=P,Q=Q,T=T,U=(9,0)),"AH HK KB","APT","QB","TU",
     right="AHK BKH TUK",ticks="PQ,UK")
X=(3,0)
assert close(P[0],15/4) and P[0]>X[0]
draw("limit","A restricted part of the line","Only the heavy segment is available to $P$.",
     dict(A=A,B=B,H=H,K=K,X=X),"AH HK KB","HX",right="AHK BKH",
     lengths=[("AH","5",-1),("KB","7",-1),("HX","3",1)])
S_=meet(A,T,H,K)
assert close(S_[0],15/4) and S_[0]>X[0] and close(T[0],K[0]-4) and close(T[1],-7)
draw("beyond","The straight path crossing the line beyond the allowed part",
     "The straight path from $A$ to $T$ crosses the line beyond $X$.",
     dict(A=A,B=B,H=H,K=K,T=T,U=(9,0),X=X),"AH HK KB","HX","AT","TU",right="AHK BKH TUK")
P=(.5,0)
Y=meet(T,X,A,P)
assert 0<Y[1]<5 and 0<Y[0]<P[0] and close(dist(T,Y),dist(T,X)+dist(X,Y))
assert dist(A,X)+dist(X,T)<dist(A,P)+dist(P,T)
draw("shorter","Comparing two paths through the line",
     "Extend $TX$ to $Y$ on the longer path.",dict(A=A,P=P,T=T,X=X,Y=Y),
     "APT","AXT","","XY PX",width=420)
A,B,T,P,U=(0,3),(8,1),(8,-1),(2,0),(4,0)
assert close(meet(A,T,P,U)[0],6)
draw("wall","A straight path missing the allowed interval",
     "Only the heavy segment $OU$ of the line $OI$ is available.",dict(A=A,B=B,P=P,T=T,U=U,O=(0,0),I=(8,0)),
     "APB BT","OU","AU UT","AT PT UI",lengths=[])
A,B,C=mul(deg(90),3),mul(deg(210),4),mul(deg(330),5)
P=(0,0)
Q=rotate(P,A,-60)
K=rotate(B,A,-60)
assert close(dist(C,K),12) and close(dist(Q,K),4)
draw("path","The straightened three-distance path",
     "At equality the colored pieces lie in order along one segment.",
     dict(A=A,B=B,C=C,K=K,P=P,Q=Q),"ABCA PA PB","CPQ","QK","AK KB AQ",ticks="AP,PQ,AQ")
O=circum(A,B,K)
assert on_circle(O,dist(O,A),P) and dist(C,O)>dist(A,O)
T=meet(A,B,K,C)
assert close(dist(A,T)+dist(B,T),dist(A,B))
assert close(dist(K,T)+dist(T,P)+dist(P,C),dist(K,C))
draw("locus","Recover the minimizing point by a circle and a line",
     "The ray from $K$ crosses $AB$ at $T$ before it leaves the disk at $P$.",
     dict(A=A,B=B,C=C,P=P,K=K,T=T),"ABCA AKB","CK","APB",circles=[(O,dist(O,A),"aux")])
# Enlarge triangle ABP for the hypothetical order, keeping the orientation.
C=lerp(T,P,.5)
assert close(dot(unit(sub(A,P)),unit(sub(B,P))),-.5)
draw("order","Testing the excluded order T, C, P",
     "Hypothetical position only. The two angles at the base would both shrink.",
     dict(A=A,B=B,C=C,T=T,P=P),"AB APB","ACB","","PT",
     angles=[("APB","",25)],prefs={"C":10})
A,B,C=(0,0),(4,0),(0,3)
K=rotate(B,A,-60)
assert close(dist(K,C)**2,25+12*sqrt(3))
draw("right-min","An equilateral triangle outside a right triangle",
     "The straightened length joins $C$ to the exterior apex.",dict(A=A,B=B,C=C,K=K),"ABCA","CK","","AKB",
     right="BAC",lengths=[("AB","4",1),("AC","3",1)])
A,B,C,K=(5,12),(0,0),(14,0),(7,-7*sqrt(3))
assert close(dist(A,K)**2,295+168*sqrt(3))
draw("base-min","Exterior apex on a side of length fourteen",
     "The two altitudes are on opposite sides of the base.",dict(A=A,B=B,C=C,K=K),"ABCA","AK","","BKC")

R=2*sqrt(3)
A,B,C,O,T=(0,1.5*R),(-3,0),(3,0),(0,.5*R),(0,-.5*R)
P=(2.5,-sqrt(3)+sqrt(23)/2)
X=pt(T,unit(sub(P,T)),sqrt(23))
assert on_circle(T,R,P) and on_circle(O,R,X) and close(dist(X,A),5)
draw("second","Two reflected circles","The two centers are on the altitude. $P$ and $X$ lie on a line through $T$.",
     dict(A=A,B=B,C=C,O=O,T=T,P=P,X=X),"ABCA AP","AX","TX","AT",
     [(T,R,"aux"),(O,R,"given")],right="AXT")
A,B,C,D=(0,sqrt(135)/8),(0,0),(11/8,0),(3/8,0)
assert close(dist(A,C),2) and close(dist(A,D),1.5)
draw("third","Two parts of the angle","The small angle is $t$. The other part is twice as large.",
     dict(A=A,B=B,C=C,D=D),"ABCA","AD",right="ABC",angles=[("BAD","t",72),("DAC","2t",60)],
     lengths=[("AC","2",1),("DC","1",-1)])
P,U,V=(0,0),(6,0),(-11/3,sqrt(64-121/9))
W=mul(V,-1)
H=foot(P,U,W)
Q=mul(H,2)
R=mul(Q,-1)
assert close(dist(V,U),12) and on_circle(V,8,R) and on_circle(U,6,Q) and close(dist(P,Q)**2,130)
draw("half","Half-turn about a chord midpoint","The dashed circle is the image of the circle centered at $V$.",
     dict(P=P,U=U,V=V,W=W,H=H,Q=Q,R=R),"UV","RPQ","UW","VW UP UQ",
     [(U,6,"given"),(V,8,"given"),(W,8,"aux")],right="PHU")

O=(0,0)
A,B=deg(147),deg(22)
assert close(dot(A,B),deg(125)[0])
draw("rays","Two rays and the opposite of the first ray",
     r"The horizontal is the reference direction. $OT$ continues $AO$.",
     dict(O=O,A=A,B=B,T=mul(A,-1),H=(1,0)), "OH","OA","OB","OT",
     angles=[("HOA","",44),("HOB","",28)])
draw("lines","Four lines through a common point",
     r"The horizontal line is $l$. The lines $m$ and $n$ have points $M$ and $N$. The line $k$ has point $K$.",
     dict(O=O,M=deg(133),N=deg(85),K=deg(175),L=(1,0)),"OL OM","ON","OK",right="NOK")
# A mixed review problem. No auxiliary circle or radii in the question.
A,B,C=(0,0),(20,0),(14.4,19.2)
D,E=foot(C,A,B),foot(B,A,C)
F,G=lerp(A,D,.5),lerp(A,E,.5)
N=lerp(D,E,.5)
X=meet(B,C,N,add(N,rotate(sub(E,D),A,90)))
assert close(dist(F,G),6) and close(dist(B,C),20) and close(dist(X,N),8)
assert all(on_circle(X,10,p) for p in (B,C,D,E))
draw("pair","Two midpoints and an intersection",
     "The marked pairs of segments have equal lengths.",
     dict(A=A,B=B,C=C,D=D,E=E,F=F,G=G,X=X,N=N),"ABCA CD BE DE FG XN",
     right="CDA BEA XND",ticks="AF,FD AG,GE")
draw("pair-circle","The center lies on two known lines",
     r"The perpendicular from $X$ to the chord meets it at $N$.",
     dict(B=B,C=C,D=D,E=E,N=N,X=X),"BC CD DB BE EC","DXE","DE","XN",
     circles=[(X,10,"aux")],right="CDB BEC XND")
# Changed data for the minimum: the third side d varies; drawn with d=5.5.
from math import acos, degrees
th=degrees(acos((9+16-5.5**2)/24))
C,A=(0,0),(3,0)
B=rotate((4,0),C,th)
assert close(dist(A,B),5.5)
draw("threshold","Two fixed sides and a third that can change",
     "Only the side $AB$ changes. The angle at $C$ grows with it.",
     dict(A=A,B=B,C=C),"BCA","AB","",lengths=[("CA","3",-1),("CB","4",1),("AB","d",1)])
# Building the point first (Section G3.1.5)
from math import tan, cos
A,B,C,D=(0,0),(6,0),(6,6),(0,6)
Q=(3,6-3*sqrt(3))
assert close(Q[1]/3,tan(radians(15))) and close(dist(Q,D),6) and close(dist(Q,C),6)
draw("phantom","A square ABCD with a point Q inside. Triangle QDC is equilateral, and QA and QB are drawn",
     r"$Q$ is built so that $QDC$ is equilateral. The marked sides are equal.",
     dict(A=A,B=B,C=C,D=D,Q=Q),"ABCDA","QD QC","AQB","",ticks="DA,DQ,DC,QC",width=330,prefs=dict(Q=90))
L,O,V,E=(0,23),(0,0),(20,0),(20,23)
R=(10,23+sqrt(23**2-100)); X=sub(R,(0,23))
assert all(close(dist(X,p),23) for p in (O,V,R)) and close(dist(R,E),23)
draw("lover","A rectangle LOVE with a point R above side LE. The point X is R moved down by the length of LO",
     "All the marked segments have length $23$.",
     dict(L=L,O=O,V=V,E=E,R=R,X=X),"LOVERL","XO XV XR","","LE",ticks="LO,VE,RE,RL,XO,XV,XR",width=330,prefs=dict(X=-90))
B,C=(0,0),(10,0)
A=(5,5*tan(radians(50))); D=(5,5*sqrt(3))
P=meet(B,deg(10),C,add(C,deg(150)))
assert close(dist(B,P),dist(B,A)) and close(dist(B,D),10)
draw("ten","Triangle ABC with the point P inside and the equilateral triangle BCD, whose vertex D lies above A",
     r"The equilateral triangle $BCD$. The triangles $ABD$ and $PBC$ are congruent.",
     dict(A=A,B=B,C=C,D=D,P=P),"ABCA","BPC","BDA","DC AP",width=430,prefs=dict(A=0,P=80))
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in book.figs, f.name
    book.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"A": O, "B": (6.0, 0.0), "C": (6.0, 6.0), "D": (0.0, 6.0), "P": (3.0, 6 + 3 * s)}; assert near(angle_at(Z["A"], Z["P"], Z["B"]), 75)
keep(draw("p-far", "The square with the equilateral triangle PDC built outside on DC", "$PDC$ is equilateral, and $\\angle PAB=\\angle PBA=75^\\circ$.", Z, given="ABCDA", key="DPC", aux="PA PB", ticks="PD PC DC", ang="A:BP=75°"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"A": O, "B": (4.0, 0.0), "K": (2.0, -2 * s), "P": None}; ce = circum(Z["A"], Z["B"], Z["K"]); R_ = dist(ce, Z["A"]); Z["P"] = add(ce, mul(deg(75), R_)); Z["O"] = ce; assert near(angle_at(Z["P"], Z["A"], Z["B"]), 120)
keep(draw("c-locus", "The equilateral triangle ABK and its circumcircle with P on the short arc AB", "On the circle around $ABK$, the points across $AB$ from $K$ see $AB$ under $120^\\circ$.", Z, given="ABKA", key="APB", curves=[(arcp(ce, R_, 30, 150), "key"), (arcp(ce, R_, 150, 390), "aux")], ang2="P:AB=120°", hide="O", text=[(add(Z["K"], (0, .95)), "60°")]))
Z = {"A": (1.4, 4.0), "B": O, "C": (5.0, 0.0)}; Z["D"] = lerp(Z["B"], Z["C"], .4); Z["E"] = mid(Z["A"], Z["D"]); Z["F"] = meet(Z["B"], Z["E"], Z["A"], Z["C"]); Z["G"] = meet(Z["D"], add(Z["D"], sub(Z["F"], Z["B"])), Z["A"], Z["C"]); assert near(dist(Z["A"], Z["F"]), dist(Z["F"], Z["G"]))
keep(draw("c-parallel", "Triangle ABC with the line through D parallel to BE, meeting AC at G", "With $DG\\parallel BF$, the point $F$ is the midpoint of $AG$.", Z, given="ABCA AD", key="BF DG", ticks="AE ED AF*2 FG*2", at={"E": -50, "G": 40, "F": 40}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
def farp(p, d): u = deg(d); k = dot(p, u); return sub(p, mul(u, 2 * k))
tX = min((k / 2 for k in range(720)), key=lambda t: abs((math.degrees(math.atan2(*reversed(sub(farp(deg(t), 140), farp(deg(t), 25))))) - 100 + 90) % 180 - 90))
D11 = {"X": deg(tX)}; D11["A"] = farp(D11["X"], 25); D11["B"] = farp(D11["X"], 140); D11["Y"] = farp(D11["A"], 70)
dr = lambda p, q: math.degrees(math.atan2(q[1] - p[1], q[0] - p[0])) % 180
assert near(dr(D11["A"], D11["B"]), 100) and near(dr(D11["X"], D11["Y"]), 110) and near(dr(D11["Y"], D11["B"]), 5)
keep(draw("p-direction", "The four points on their circle with the six lines through them", "The four points on their circle, with line $XY$ in color.", D11, given="XA XB YA AB", key="XY", aux="YB", circ=(((0.0, 0.0), 1.0, "aux"),)))
# ---- end of the added practice ----
book.write()
