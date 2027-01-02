// Calculus: the review set, "Calculus Review" (AUTHORING-STANDARD §15.1). Its Review Problems are not a tenth
// chapter: each needs ideas from at least two chapters ("uses", never shown on the page), they come in mixed order,
// roughly easier first, and only the hardest carry hints. Seventeen are contest problems, some of which another book
// solves without calculus; eight are our own (curriculum/packets/K1-review.md lists them).
// tools/curriculum/check-matter.cjs checks the set and tools/curriculum/verify/k1_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["calculus"] = {
  title: "Calculus Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which ones. You have to decide what a problem calls for, as in a contest. They come in mixed order, roughly easier first. Many can also be solved without calculus. If you find such a way, compare it with the solution here. Only the hardest problems have hints.`,
  order: [
    "rv-cmimc16", "rv-tele", "rv-ahsme65", "rv-ahsme67", "rv-smt12g", "rv-line", "rv-leh02", "rv-inverse", "rv-hmmt23", "rv-prodder",
    "rv-aime83", "rv-cubic", "rv-powersums", "rv-leh26", "rv-smt23g", "rv-umd22", "rv-col20", "rv-ahsme81",
    "rv-smt14", "rv-smt12", "rv-coin", "rv-partial", "rv-amc18", "rv-hmmt15", "rv-smt23"
  ],
  items: {
    "rv-cmimc16": {
      kind: "review", slug: "2016-cmimc-algebra-4", uses: ["K1.1", "K1.6"],
      answer: "50",
      solution: String.raw`The line is determined by one number, its slope. Let the slope be $-m$ with $m>0$. The line $y=8-m(x-18)$ meets the axes at $a=18+\frac8m$ and $b=8+18m$. So
$$a+b=26+\frac8m+18m.$$

__The turning point.__ The derivative is $18-\frac8{m^2}$. It is negative for $m<\frac23$ and positive for $m>\frac23$, so the sum is smallest at $m=\frac23$ ({{go:K1.6.2|one variable}}). There it is $26+12+12=50$.`
    },
    "rv-tele": {
      kind: "review", uses: ["K1.3", "K1.8"],
      problem: String.raw`The area under the curve $y=\dfrac1{x+1}+\dfrac1{x+2}+\cdots+\dfrac1{x+9}$ from $x=0$ to $x=1$ is equal to $\ln m$. Find $m$.`,
      answer: "10",
      solution: String.raw`The sum is $\frac{P'(x)}{P(x)}$ for $P(x)=(x+1)(x+2)\cdots(x+9)$ ({{go:K1.3:thm-log|the logarithmic derivative}}). So an antiderivative is $\ln P(x)$, and the area is
$$\ln P(1)-\ln P(0)=\ln\frac{10!}{9!}=\ln10.$$
You can also integrate term by term. Then the sum $\sum\ln\frac{k+1}k$ telescopes.`
    },
    "rv-ahsme65": {
      kind: "review", slug: "1965-ahsme-34", uses: ["K1.1", "K1.6"],
      answer: "B",
      solution: String.raw`The expression is a fraction $\frac uv$ with $u=4x^2+8x+13$ and $v=6+6x$. At a turning point its value is $\frac{u'}{v'}$ ({{go:K1.6:thm-uv|turning point of a fraction}}). So
$$\frac{4x^2+8x+13}{6+6x}=\frac{8x+8}6.$$
This gives $4x^2+8x+13=8(x+1)^2$, or $4x^2+8x-5=0$. The only solution with $x\ge0$ is $x=\frac12$, and the value is $\frac{12}6=2$. At $x=0$ the value is $\frac{13}6$, and for large $x$ the expression grows without bound. So the smallest value is $2$, choice (B).`
    },
    "rv-ahsme67": {
      kind: "review", slug: "1967-ahsme-35", uses: ["K1.3", "K1.4"],
      answer: "B",
      solution: String.raw`Let $P$ be the polynomial. Three roots in arithmetic progression are symmetric about the middle one. So the middle root is the center of the cubic, where $P''=0$ ({{go:K1.4:thm-cubic|the shape of a cubic}}): $384x-288=0$ and $x=\frac34$.

__The distance.__ Let the roots be $\frac34-d$, $\frac34$ and $\frac34+d$. The derivative at a root is the leading coefficient times the product of the differences ({{go:K1.3:thm-proddiff|derivative at a root}}):
$$P'\left(\tfrac34\right)=64\cdot d\cdot(-d)=-64d^2.$$
And $P'(x)=192x^2-288x+92$ gives $P'\left(\frac34\right)=108-216+92=-16$. So $d=\frac12$. The largest and the smallest root differ by $2d=1$, choice (B).`
    },
    "rv-smt12g": {
      kind: "review", slug: "2012-smt-general-19", uses: ["K1.5", "K1.7"],
      answer: "-125",
      solution: String.raw`Let the roots be $r,s,t$. Their product is $64$, so none of them is $0$. We have $f(-1)=-(1+r)(1+s)(1+t)$, so the product of the three brackets should be as small as possible.

__A convex function.__ A fixed product becomes a fixed sum if we write $r=e^u$, and so on. Then the three exponents have the sum $\ln64$. Let $g(u)=\ln(1+e^u)$. We have $g'(u)=\frac{e^u}{1+e^u}=1-\frac1{1+e^u}$, and this rises. So $g$ is convex. By {{go:K1.7:thm-jensen|Jensen's inequality}} the sum of the three values of $g$ is at least $3g\left(\ln4\right)=3\ln5$.

So the product is at least $5^3=125$, and it is $125$ for $r=s=t=4$. The largest value of $f(-1)$ is $-125$.`
    },
    "rv-leh02": {
      kind: "review", slug: "2002-lehigh-math-contest-40", uses: ["K1.1", "K1.6"],
      answer: "2sqrt(6)",
      solution: String.raw`The difference $t=x-y$ is the useful variable, because $x^2+y^2=(x-y)^2+2xy=t^2+6$. So we look for the smallest value of
$$g(t)=\frac{t^2+6}t=t+\frac6t\qquad\text{for }t>0.$$
The derivative $1-\frac6{t^2}$ changes from negative to positive at $t=\sqrt6$ ({{go:K1.6.2|choosing the variable}}). There $g=2\sqrt6$.

__Is this $t$ possible?__ The equation $(y+t)y=3$ has a positive solution $y$ for every $t>0$, since its left side is $0$ at $y=0$ and grows without bound. So the smallest value is $2\sqrt6$.`
    },
    "rv-line": {
      kind: "review", uses: ["K1.6", "K1.8"],
      problem: String.raw`A line through the point $(1,2)$ and the parabola $y=x^2$ enclose a region. Find the smallest possible area of this region.`,
      answer: "4/3",
      solution: String.raw`Let the slope be $m$. The line $y=2+m(x-1)$ meets the parabola where $x^2-mx+m-2=0$. The two solutions differ by
$$\sqrt{m^2-4(m-2)}=\sqrt{(m-2)^2+4}.$$
The area is $\frac16$ times the cube of this distance ({{go:K1.8:thm-segment|parabolic segment}}). So it is smallest when the distance is smallest, for $m=2$. The distance is then $2$, and the area is $\frac86=\frac43$.

Note that $m=2$ is the slope of the parabola at $x=1$. The best line is parallel to the tangent there, and $(1,2)$ is the midpoint of the chord.`
    },
    "rv-hmmt23": {
      kind: "review", slug: "2023-hmmt-november-theme-6", uses: ["K1.2", "K1.4"],
      answer: "21/2",
      solution: String.raw`At $x=1$ we have $f(1)=16=(1+3)^2$. So $f(x)-(x+3)^2$ is $0$ at $x=1$ and never negative. It touches the axis there, so $x=1$ is a double root ({{go:K1.2:thm-rep|repeated roots}}):
$$f(x)=(x+3)^2+A(x-1)^2\qquad\text{with }A\ge0.$$

__The second condition.__ We need $f(x)-(x^2+9)=Ax^2+(6-2A)x+A\ge0$ for all $x$. This fails for $A=0$. For $A>0$ the limiting case is again a double root. The discriminant $(6-2A)^2-4A^2=36-24A$ must be at most $0$, so $A\ge\frac32$. Since $f(0)=9+A$, the minimum is $\frac{21}2$.`
    },
    "rv-prodder": {
      kind: "review", uses: ["K1.1", "K1.3"],
      problem: String.raw`Let $P(x)=x^3-3x+1$ have the roots $r$, $s$ and $t$. Find $P'(r)\,P'(s)\,P'(t)$.`,
      answer: "-81",
      solution: String.raw`The derivative is $P'(x)=3(x-1)(x+1)$. So the product is $27$ times the product of all $r-1$ and the product of all $r+1$. These are values of $P$:
$$\begin{aligned}(r-1)(s-1)(t-1)&=-P(1)=1,\\(r+1)(s+1)(t+1)&=-P(-1)=-3.\end{aligned}$$
So the result is $27\cdot1\cdot(-3)=-81$.

By {{go:K1.3:thm-proddiff|the derivative at a root}} the same product is $-(r-s)^2(s-t)^2(t-r)^2$. So the product of the squared differences is $81$.`
    },
    "rv-aime83": {
      kind: "review", slug: "1983-aime-9", uses: ["K1.4", "K1.6"],
      answer: "12",
      solution: String.raw`Only the quantity $u=x\sin x$ occurs. It is positive for $0<x<\pi$, and the expression is $9u+\frac4u$. The derivative with respect to $u$ is $9-\frac4{u^2}$, which changes from negative to positive at $u=\frac23$. The value there is $6+6=12$.

__Is this value of $u$ possible?__ At $x$ close to $0$ we have $u$ close to $0$, and at $x=\frac\pi2$ we have $u=\frac\pi2>\frac23$. Since $x\sin x$ is continuous, it takes the value $\frac23$ in between ({{go:K1.4:thm-ivt|intermediate value theorem}}). So the minimum is $12$.`
    },
    "rv-cubic": {
      kind: "review", uses: ["K1.2", "K1.8"],
      problem: String.raw`The tangent to the curve $y=x^3$ at the point $(1,1)$ meets the curve at a second point. Find the area of the region between the tangent and the curve.`,
      answer: "27/4",
      solution: String.raw`The tangent is $y=3x-2$. The difference $x^3-3x+2$ has the double root $1$ ({{go:K1.1:thm-tangent|tangent means a double root}}). The three roots have the sum $0$, so the third root is $-2$:
$$x^3-3x+2=(x-1)^2(x+2).$$
This is positive between $-2$ and $1$. So the area is
$$\int_{-2}^1(x^3-3x+2)\,\mathrm{d}x=\left[\tfrac{x^4}4-\tfrac{3x^2}2+2x\right]_{-2}^1.$$
The values are $\frac14-\frac32+2=\frac34$ at $1$ and $4-6-4=-6$ at $-2$. The area is $\frac34+6=\frac{27}4$.`
    },
    "rv-powersums": {
      kind: "review", uses: ["K1.3", "K1.4", "K1.9"],
      problem: String.raw`The equation $x^3-3x+1=0$ has three real roots $r$, $s$, $t$. Find
$$\sum_{k=0}^\infty\frac{r^k+s^k+t^k}{2^k}.$$`,
      answer: "6",
      solution: String.raw`For each root this is a geometric series with the ratio $\frac r2$. First check that it has a sum. For $P(x)=x^3-3x+1$ the values at $-2,0,1,2$ are $-1,1,-1,3$. The sign changes three times, so all three roots lie between $-2$ and $2$.

__The sum.__ The series for $r$ is $\frac1{1-\frac r2}=\frac2{2-r}$. So the total is
$$2\left(\frac1{2-r}+\frac1{2-s}+\frac1{2-t}\right)=2\cdot\frac{P'(2)}{P(2)}=2\cdot\frac93=6,$$
by {{go:K1.3:thm-log|the sum over the roots}}.`
    },
    "rv-leh26": {
      kind: "review", slug: "2026-lehigh-math-contest-16", uses: ["K1.5", "K1.6"],
      answer: "-4",
      solution: String.raw`Let $g(x)=\sqrt{(x+2)^2+4}-\sqrt{(x+1)^2+9}$. By the {{go:K1.5:thm-chain|chain rule}}, $g'(x)=0$ means
$$\frac{x+2}{\sqrt{(x+2)^2+4}}=\frac{x+1}{\sqrt{(x+1)^2+9}}.$$
Square and multiply out. The product of the two squares cancels, and $9(x+2)^2=4(x+1)^2$ is left. So $3(x+2)=\pm2(x+1)$, which gives $x=-4$ or $x=-\frac85$. Squaring can add solutions. At $-\frac85$ the two sides have different signs, so only $x=-4$ remains.

__Compare.__ At $x=-4$ we get $g=\sqrt8-\sqrt{18}=-\sqrt2$. For very large positive or negative $x$ the value of $g$ is close to $1$ or $-1$. So the largest absolute value is $\sqrt2$, at $x=-4$.

The roots are distances from $(x,0)$ to $(-2,2)$ and $(-1,3)$. The triangle inequality gives the same result: the difference is largest when the three points are on one line.`
    },
    "rv-smt23g": {
      kind: "review", slug: "2023-smt-general-22", uses: ["K1.2", "K1.4"],
      answer: "121/34",
      solution: String.raw`All terms have degree $2$, so only the ratio of $b$ to $a$ matters. On the circle $a\ge1$. Let $t=\left(\frac ba\right)^2$. The expression is
$$q(t)=\frac{1+7t}{2+t},\qquad q'(t)=\frac{7(2+t)-(1+7t)}{(2+t)^2}=\frac{13}{(2+t)^2}>0.$$
So $q$ rises ({{go:K1.4:thm-rise|sign of the derivative}}), and we need the largest slope $m=\frac ba$ of a line from the origin to the circle.

__The steepest line touches.__ Put $y=mx$ into $(x-5)^2+y^2=16$: $(1+m^2)x^2-10x+9=0$. For the steepest line this has a double root, so $100=36(1+m^2)$ and $m^2=\frac{16}9$. Then
$$q\left(\tfrac{16}9\right)=\frac{9+112}{18+16}=\frac{121}{34}.$$`
    },
    "rv-umd22": {
      kind: "review", slug: "2022-umd-hsmc-part-i-21", uses: ["K1.4", "K1.6"],
      answer: "D",
      solution: String.raw`The coefficients read the same from both ends. Divide by $x^2$ and put $t=x+\frac1x$. For $x>0$ we have $t\ge2$, and every $t\ge2$ is possible. The equation becomes $a(t^2-2)+bt+1=0$, so
$$b=\frac{2a-1}t-at.$$

__For a fixed $a$.__ The derivative with respect to $t$ is $-\frac{2a-1}{t^2}-a$. Since $a>\frac12$, it is negative, so $b$ falls. Its largest value is at the end $t=2$ ({{go:K1.6:thm-candidates|ends and turning points}}): $b=\frac{2a-1}2-2a=-a-\frac12$. So $a+b$ is at most $-\frac12$ for every $a$, and $-\frac12$ is reached. The answer is choice (D).`
    },
    "rv-inverse": {
      kind: "review", uses: ["K1.5", "K1.8"],
      problem: String.raw`The function $f(x)=x^3+x$ rises on the whole line. Let $g$ be its inverse. Find $\displaystyle\int_0^2g(y)\,\mathrm{d}y$.`,
      answer: "5/4",
      solution: String.raw`There is no simple formula for $g$. But the graph of an inverse function is the mirror image of the graph of $f$ in the line $y=x$ ({{go:K1.5:thm-inverse|slope of an inverse function}}), and a mirror does not change areas.

__Two parts of one rectangle.__ We have $f(0)=0$ and $f(1)=2$. Take the rectangle with the corners $(0,0)$ and $(1,2)$. The curve $y=f(x)$ cuts it into two parts. The part below the curve has the area
$$\int_0^1(x^3+x)\,\mathrm{d}x=\tfrac14+\tfrac12=\tfrac34$$
({{go:K1.8:def-int|the integral}}). The part to the left of the curve is the mirror image of the region under $y=g(x)$ from $0$ to $2$. So the integral we want is $2-\frac34=\frac54$.`
    },
    "rv-col20": {
      kind: "review", slug: "2020-columbus-state-tournament-31", uses: ["K1.6", "K1.7"],
      answer: "C",
      solution: String.raw`The function $x^3$ is convex for $x>0$. The three sums $a+b$, $b+c$ and $c+a$ have the average $\frac{2(a+b+c)}3$. By {{go:K1.7:thm-jensen|Jensen's inequality}}
$$(a+b)^3+(b+c)^3+(c+a)^3\ge3\left(\frac{2(a+b+c)}3\right)^3.$$

__The condition.__ With $abc=1$ the sum $a+b+c$ is at least $3$, by the inequality of arithmetic and geometric means. So the right side is at least $3\cdot2^3=24$. At $a=b=c=1$ the value is $24$. The answer is choice (C).`
    },
    "rv-ahsme81": {
      kind: "review", slug: "1981-ahsme-28", uses: ["K1.1", "K1.4"],
      answer: "D",
      solution: String.raw`If $r>0$ is a solution, then
$$r^3=-a_2r^2-a_1r-a_0\le2r^2+2r+2.$$
So $f(r)\le0$ for $f(x)=x^3-2x^2-2x-2$. If all three coefficients are $-2$, the equation is $f(x)=0$ itself. So $r$ is the largest root of $f$.

__One positive root.__ The derivative $f'(x)=3x^2-4x-2$ has one positive root, $\frac{2+\sqrt{10}}3\approx1.72$. From $f(0)=-2$ the function falls until this point and then rises ({{go:K1.4:thm-rise|sign of the derivative}}). So it has exactly one positive root. Now
$$f\left(\tfrac52\right)=15.625-12.5-5-2<0,\qquad f(3)=27-18-6-2>0.$$
The root lies between $\frac52$ and $3$, choice (D).`
    },
    "rv-smt14": {
      kind: "review", slug: "2014-smt-algebra-6", uses: ["K1.4", "K1.6"],
      answer: "5/cbrt(68)",
      solution: String.raw`Let $a=x-y$, $b=y-z$ and $s=a+b=x-z$. The condition is $ab\,s=17$. The expression depends only on $s$:
$$\frac1a+\frac1b+\frac1s=\frac s{ab}+\frac1s=\frac{s^2}{17}+\frac1s=:g(s).$$

__Which $s$ are possible?__ For a given $s$ the product $ab$ can have any value from just above $0$ up to $\frac{s^2}4$. So $17=ab\,s\le\frac{s^3}4$, which means $s\ge\sqrt[3]{68}$.

__The end wins.__ The derivative $g'(s)=\frac{2s}{17}-\frac1{s^2}$ is $0$ only for $s^3=\frac{17}2$, which is not in the allowed range. For $s^3\ge68$ it is positive, so $g$ rises, and the minimum is at the end $s=\sqrt[3]{68}$ ({{go:K1.6.1|ends and turning points}}):
$$\frac{s^3+17}{17s}=\frac{68+17}{17s}=\frac5{\sqrt[3]{68}}.$$`
    },
    "rv-smt12": {
      kind: "review", slug: "2012-smt-algebra-5", uses: ["K1.2", "K1.4"],
      answer: "-24",
      solution: String.raw`The word "maximum" says that $P(x)-3$ is never positive, and it is $0$ at $x=2$ and at $x=3$. At a largest value the derivative is $0$. So both are double roots of $P(x)-3$ ({{go:K1.2:thm-rep|repeated roots}}), and the degree leaves no room for more:
$$P(x)=3-c(x-2)^2(x-3)^2.$$
From $P(1)=3-4c=0$ we get $c=\frac34$. So $P(5)=3-\frac34\cdot9\cdot4=-24$.`
    },
    "rv-coin": {
      kind: "review", uses: ["K1.8", "K1.9"],
      problem: String.raw`A machine chooses a number $p$ at random between $0$ and $1$. Then it makes a coin that shows heads with the probability $p$, and this coin is flipped $10$ times. What is the probability that heads appears exactly $3$ times?`,
      answer: "1/11",
      solution: String.raw`For a fixed $p$ the generating function of the number of heads is $(1-p+px)^{10}$, since each flip has $1-p+px$. Now take the average over all $p$ ({{go:K1.8:def-average|average of a function}}):
$$\begin{aligned}G(x)&=\int_0^1\bigl(1+(x-1)p\bigr)^{10}\,\mathrm{d}p\\&=\frac{x^{11}-1}{11(x-1)}=\frac{1+x+x^2+\cdots+x^{10}}{11}.\end{aligned}$$
The coefficient of $x^3$ is $\frac1{11}$. All numbers of heads from $0$ to $10$ are equally likely.

__Another way.__ Choose $11$ random numbers between $0$ and $1$. Call the first one $p$, and count one of the others as heads if it is smaller than $p$. Then the number of heads is the number of values below the first one. Each rank of the first one is equally likely.`
    },
    "rv-partial": {
      kind: "review", uses: ["K1.2", "K1.6", "K1.9"], proof: true,
      problem: String.raw`Let $P(x)=1+x+\dfrac{x^2}{2!}+\cdots+\dfrac{x^n}{n!}$ with $n\ge1$. Prove that $P$ has no repeated root, real or complex. Then prove that $P$ has no real root if $n$ is even.`,
      hints: [String.raw`What is $P(x)-P'(x)$?`],
      solution: String.raw`In the derivative every term turns into the one before it. So $P'$ is $P$ without its last term:
$$P(x)-P'(x)=\frac{x^n}{n!}.$$

__No repeated root.__ At a repeated root $r$ both $P(r)$ and $P'(r)$ would be $0$ ({{go:K1.2:thm-rep|repeated roots}}). Then $\frac{r^n}{n!}=0$, so $r=0$. But $P(0)=1$. So there is no repeated root.

__Even $n$.__ Then $P(x)$ is large and positive for very large positive and negative $x$. So $P$ has a smallest value at some point $c$, and $P'(c)=0$. At this point $P(c)=\frac{c^n}{n!}\ge0$. If this were $0$, we would have $c=0$, but $P(0)=1$. So the smallest value is positive, and $P$ has no real root. $\square$`
    },
    "rv-amc18": {
      kind: "review", slug: "2018-amc-12a-24", uses: ["K1.6", "K1.8"],
      answer: "B",
      solution: String.raw`Let Carol choose $c$. Her chance of winning is a function of $c$ in three pieces.

__Between $\frac12$ and $\frac23$.__ Carol wins if Alice is below and Bob above, or Alice above and Bob below. Alice is below $c$ with the probability $c$. Bob is below $c$ with the probability $\frac{c-\frac12}{\frac16}=6c-3$. So the chance is
$$W(c)=c(4-6c)+(1-c)(6c-3)=-12c^2+13c-3.$$
Then $W'(c)=-24c+13$ is $0$ at $c=\frac{13}{24}$, which lies in the interval. The value is $\frac{25}{48}$, a little more than $\frac12$.

__Outside.__ For $c\le\frac12$ Bob is certainly above, and the chance is $c\le\frac12$. For $c\ge\frac23$ Bob is below, and the chance is $1-c\le\frac13$. So $c=\frac{13}{24}$ is best, choice (B).`
    },
    "rv-hmmt15": {
      kind: "review", slug: "2015-hmmt-february-geometry-5", uses: ["K1.5", "K1.8"],
      answer: "pi/3",
      hints: [String.raw`Which simple region does $I$ look like from very far away?`],
      solution: String.raw`For large $x$ and $y$ the number $2015$ hardly matters. Without it the condition is $x^4>\frac{y^4}9$ with $x>0$, which means $|y|<\sqrt3\,x$. This is a wedge between the rays at the angles $60^\circ$ and $-60^\circ$.

__Upper bound.__ Every point of $I$ is in the wedge. The wedge contains one third of the disk, so $f(r)<\frac\pi3r^2$.

__It cannot be improved.__ We show that $\frac{f(r)}{r^2}$ has the {{go:K1.5:def-limit|limit}} $\frac\pi3$. Move the wedge $7$ units to the right. Its points have $x>\frac{|y|}{\sqrt3}+7$, so $x^4>\frac{y^4}9+7^4>\frac{y^4}9+2015$. So the moved wedge lies in $I$. The disk of radius $r$ contains the disk of radius $r-7$ around $(7,0)$, and so at least the area $\frac\pi3(r-7)^2$ of the moved wedge. Therefore
$$\frac\pi3\left(1-\frac7r\right)^2\le\frac{f(r)}{r^2}<\frac\pi3\qquad\text{for }r>7.$$
The left side gets as close to $\frac\pi3$ as we like. So $L=\frac\pi3$.`
    },
    "rv-smt23": {
      kind: "review", slug: "2023-smt-algebra-8", uses: ["K1.2", "K1.6"],
      answer: "-1",
      hints: [String.raw`At the lowest value $m$, what kind of root does (numerator) $-\,m\,\cdot$ (denominator) have?`, String.raw`Replace $x,y$ by $2y,x$. What happens to the fraction?`],
      solution: String.raw`For $y=0$ the value is $0$. Otherwise divide by $y^4$ and let $t=\frac xy$. We need the smallest value $m$ of
$$\frac{12t^3+40t^2+24t}{t^4+4}.$$

__A double root.__ For the smallest value $m$ the polynomial
$$Q(t)=12t^3+40t^2+24t-m(t^4+4)$$
is never negative, and it is $0$ where the minimum is reached. So it has a double root there ({{go:K1.2:thm-rep|repeated roots}}).

__A symmetry.__ The fraction has the same value at $t$ and at $\frac2t$. So if $t$ is a place of the minimum, then $\frac2t$ is one too. If these are different, $Q$ has two double roots with the product $2$, and $Q(t)=-m(t^2+\alpha t+2)^2$. Compare the coefficients of $t^3$ and $t^2$:
$$-2m\alpha=12,\qquad-m(\alpha^2+4)=40.$$
Put $\alpha=-\frac6m$ into the second equation: $m^2+10m+9=0$, so $m=-1$ or $m=-9$.

__Check.__ For $m=-1$ we get $\alpha=6$, and $t^2+6t+2=0$ has the real solutions $-3\pm\sqrt7$. So
$$12t^3+40t^2+24t+t^4+4=(t^2+6t+2)^2\ge0,$$
which proves that the fraction is at least $-1$, and $-1$ is reached. (For $m=-9$ the square would have no real root, so this value is not reached.) The minimum is $-1$.`
    }
  }
};
