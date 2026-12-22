// Algebra III: the volume review set, "Algebra III Review" (AUTHORING-STANDARD §15.1). Its Review Problems are
// not an eleventh chapter: each needs ideas from at least two chapters ("uses", never shown on the page), they
// come in mixed order, roughly easier first, and only the hardest carry hints. All twenty-five are archive problems
// no chapter places (curriculum/packets/A3-review.md lists them). tools/curriculum/check-matter.cjs checks the set,
// tools/curriculum/verify/a3_review.py every answer, and tools/curriculum/figures/a3_review.py draws the figures.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["algebra-3"] = {
  title: "Algebra III Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have hints.`,
  order: [
    "rv-hmmt05", "rv-bmt22", "rv-hmmt06b", "rv-cmimc17", "rv-hmmt06a", "rv-bmt17", "rv-smt21",
    "rv-lehigh20", "rv-hmmt12a", "rv-pumac22", "rv-smt20", "rv-cmimc16", "rv-hmmt12b", "rv-hmmt14",
    "rv-aime12", "rv-ahsme88", "rv-hmmt13", "rv-hmmt17", "rv-hmmt09", "rv-aime14", "rv-aime13",
    "rv-hmmt10", "rv-hmmt04", "rv-aime03", "rv-hmmt07"
  ],
  items: {
    "rv-hmmt05": {
      kind: "review", slug: "2005-hmmt-february-algebra-8", uses: ["A3.1", "A3.7"],
      answer: "1/2",
      solution: String.raw`An infinite sum of a rational function has a chance of telescoping if the denominator factors, so the first question is about $n^4+n^2+1$. It is a perfect square minus a square:
$$\begin{aligned}n^4+n^2+1&=\left(n^2+1\right)^2-n^2\\&=\left(n^2-n+1\right)\left(n^2+n+1\right).\end{aligned}$$

__Two values of one function.__ With $g(n)=n^2-n+1$ the second factor is $g(n+1)$. Their difference is $2n$, which is twice the numerator, so
$$\frac n{n^4+n^2+1}=\frac12\left(\frac1{g(n)}-\frac1{g(n+1)}\right).$$

__The sum.__ It telescopes ({{go:A3.7.1|telescoping through differences}}). The sum of the terms from $0$ to $N$ is $\frac12\left(\frac1{g(0)}-\frac1{g(N+1)}\right)$, and $g(0)=1$ while $g(N+1)\to\infty$. The value is $\frac12$. The first terms $0+\frac13+\frac2{21}+\frac3{91}\approx0.462$ agree.`
    },
    "rv-bmt22": {
      kind: "review", slug: "2022-bmt-algebra-8", uses: ["A3.3", "A3.10"],
      answer: "2022, 2022, 1", prompt: "The answer has the form $a!+2^b-c$ with positive integers $a$, $b$, $c$. Enter $a$, $b$, $c$.",
      solution: String.raw`The numbers $x_i$ cannot be found and are not wanted. All the data concern one polynomial, $P(t)=(t+x_1)(t+x_2)\cdots(t+x_{2022})$: it is monic of degree $2022$ and $P(k)=2^k$ for $k=0,1,\dots,2021$. The question is $P(2022)$, the next value.

__Values and one coefficient.__ There are $2022$ values, one fewer than a polynomial of degree $2022$ needs, and the known leading coefficient supplies the missing condition. Consecutive integers suggest finite differences ({{go:A3.3:thm-diff|differences of a polynomial}}): the $2022$nd difference of $P$ is the constant $2022!$.

__The difference table.__ For the values $2^k$, each difference is again $1,2,4,\dots$: every row of the table begins with $1$. So $\Delta^jP(0)=1$ for $j=0,1,\dots,2021$, and $\Delta^{2022}P(0)=2022!$. Newton's form of the polynomial gives
$$\begin{aligned}P(2022)&=\sum_{j=0}^{2021}\binom{2022}j+2022!\\&=2^{2022}-1+2022!.\end{aligned}$$

__A small case.__ With two numbers, $x_1x_2=1$ and $(x_1+1)(x_2+1)=2$ give $x_1+x_2=0$, and $(x_1+2)(x_2+2)=1+0+4=5=2^2-1+2!$, as the formula says.`
    },
    "rv-hmmt06b": {
      kind: "review", slug: "2006-hmmt-february-algebra-8", uses: ["A3.3", "A3.5"],
      answer: "7/4, 11/4", prompt: "The squares of the imaginary parts of the solutions take two values. Enter both.",
      solution: String.raw`The left side has only even powers, and completing the square shows a repetition:
$$z^4+4z^2+6=\left(z^2+2\right)^2+2.$$
With $f(z)=z^2+2$ the equation is $f(f(z))=z$: a number that returns after two steps ({{go:A3.5.3|iteration}}).

__The solutions that return after one step.__ If $f(z)=z$, then $f(f(z))=z$ as well. So the roots of $z^2-z+2$ are solutions, and this quadratic divides $z^4+4z^2-z+6$ ({{go:A3.3:thm-rem|remainders from roots}}, since its two roots are distinct).

__The quotient.__ Division gives
$$\begin{aligned}&z^4+4z^2-z+6\\&\quad=\left(z^2-z+2\right)\left(z^2+z+3\right).\end{aligned}$$
The two quadratics give
$$z=\frac{1\pm i\sqrt7}2,\qquad z=\frac{-1\pm i\sqrt{11}}2.$$
The last two are exchanged by $f$: their sum is $-1$, and $f(z)=z^2+2=-z-1$ is the other root. The squares of the imaginary parts are $\frac74$ and $\frac{11}4$.`
    },
    "rv-cmimc17": {
      kind: "review", slug: "2017-cmimc-algebra-6", uses: ["A3.4", "A3.9"],
      answer: "24+12sqrt(3)",
      solution: String.raw`Real coefficients and roots on the unit circle leave little freedom: roots that are not real come in {{go:A3.9.1|conjugate pairs}}, and the only real numbers of modulus $1$ are $\pm1$. First find the shape of $P$, then ask how small $P(2)$ can be.

__The shape.__ A pair $z,\bar z$ with $|z|=1$ gives the factor $x^2-2(\operatorname{Re}z)x+1$, with $-2<-2\operatorname{Re}z<2$. The number of real roots is odd, and $1$ is not a root because $P(1)=3$. So $-1$ is a root an odd number of times, and an extra pair $-1,-1$ gives the factor $x^2+2x+1$. In every case
$$P(x)=2(x+1)(x^2+px+1)(x^2+qx+1)$$
with $-2<p,q\le2$; the factor $2$ comes from $P(0)=2$.

__The condition and the target.__ Put $u=p+2$ and $v=q+2$, so $0<u,v\le4$. Then
$$\begin{gathered}P(1)=4uv=3,\quad\text{so }uv=\tfrac34,\\P(2)=6(1+2u)(1+2v)\\=6\left(1+2(u+v)+4uv\right)\\=24+12(u+v).\end{gathered}$$

__The bound.__ With the product fixed, $u+v\ge2\sqrt{uv}=\sqrt3$, with equality at $u=v=\frac{\sqrt3}2$, which is allowed. The least value is $24+12\sqrt3$, reached by a polynomial with two equal pairs of roots.`
    },
    "rv-hmmt06a": {
      kind: "review", slug: "2006-hmmt-february-algebra-6", uses: ["A3.2", "A3.3"],
      answer: "-37",
      solution: String.raw`The question asks for a polynomial in $s$, and it is cheaper to find an equation for $s$ than $s$ itself. Squaring $s$ produces $a+b+c$, which is known, and one new symmetric quantity.

__The roots are positive.__ The cubic is $-1$, $2$, $-7$ and $23$ at $0$, $1$, $2$ and $8$, so it has a root between each two neighbors, and the square roots are real. From the coefficients, $a+b+c=9$, $ab+bc+ca=11$, $abc=1$.

__Two squarings.__ Let $t=\sqrt{ab}+\sqrt{bc}+\sqrt{ca}$. These are the {{go:A3.2:triples|elementary symmetric values}} of the three square roots, with third value $\sqrt{abc}=1$. So
$$s^2=9+2t,\qquad t^2=11+2\sqrt{abc}\,s=11+2s.$$

__Eliminate $t$.__ $\left(s^2-9\right)^2=4t^2=44+8s$, that is, $s^4-18s^2+81=44+8s$. Hence
$$s^4-18s^2-8s=44-81=-37.$$

The quartic $s^4-18s^2-8s+37$ is the polynomial that the {{go:A3.3.6|radical root transformation}} predicts: changing the signs of two of the square roots keeps their product $1$, and the four sign choices give its four roots.`
    },
    "rv-bmt17": {
      kind: "review", slug: "2017-bmt-analysis-6", uses: ["A3.3", "A3.6"],
      answer: "-336",
      solution: String.raw`Applying a linear rule three times to roots that are not nice is unpleasant, so look first for what the rule preserves.

__The rule in terms of the sum.__ Let $s=x+y+z$. Each output is $s$ minus twice one entry:
$$f(x,y,z)=(s-2y,\;s-2z,\;s-2x).$$
The new sum is $3s-2s=s$, so $s$ is conserved ({{go:A3.6.6|conserved quantities and modes}}). Measure each entry from the average, $x=\frac s3+u$: the output $s-2y=\frac s3-2v$ is $-2$ times a deviation from the same average. So $f$ multiplies the deviations by $-2$ and moves them one place around.

__Three steps.__ The places return and the deviations are multiplied by $-8$: the new roots are $\frac s3-8u_i$, where $s=4$ and $u_i=r_i-\frac43$.

__The coefficient.__ For numbers $\frac s3+w_i$ with $\sum w_i=0$, the sum of products in pairs is $\frac{s^2}3+\sum w_iw_j$. For the original roots this is $0=\frac{16}3+\sum u_iu_j$, so $\sum u_iu_j=-\frac{16}3$. The new deviations have pair sum $64$ times this:
$$a_1=\frac{16}3-\frac{64\cdot16}3=-\frac{1008}3=-336.$$`
    },
    "rv-smt21": {
      kind: "review", slug: "2021-smt-algebra-9", uses: ["A3.1", "A3.4"],
      answer: "69",
      solution: String.raw`Everything is a function of $m^2$ and $n^2$, and the terms of highest degree are $-m^8-2m^4n^4-n^8$, a perfect square. Collect the rest the same way.

__Two squares.__ The remaining terms are $8m^4+24m^2n^2+18n^4=2\left(2m^2+3n^2\right)^2$. With $a=m^2\ge0$ and $b=n^2\ge0$,
$$f=-\left(a^2+b^2\right)^2+2(2a+3b)^2-100.$$

__One variable.__ Let $S=a^2+b^2$. By the Cauchy–Schwarz inequality, $(2a+3b)^2\le13S$, with equality when $a:b=2:3$. So
$$f\le-S^2+26S-100=69-(S-13)^2\le69.$$

__The bound is reached.__ Both steps must be equalities at once ({{go:A3.4.1|equality cases first}}): $a=2k$, $b=3k$ and $13k^2=13$, so $k=1$, $m^2=2$, $n^2=3$. There $f=-169+2\cdot169-100=69$. The answer is $69$.`
    },
    "rv-lehigh20": {
      kind: "review", slug: "2020-lehigh-math-contest-35", uses: ["A3.3", "A3.5"],
      answer: "-5",
      solution: String.raw`The map $\tau(x)=\frac1{1-x}$ has {{go:A3.5.3|order 3}}: it takes $2\mapsto-1\mapsto\frac12\mapsto2$. A condition along such an orbit relates values of $p$ at three points, but $4$ is on the orbit of neither $2$ nor $3$, so values alone will not reach it. The condition holds for all $x$, though, so it is an identity between polynomials.

__The condition for $p$.__ Since $\tau(x)\left(1-\tau(x)\right)=\frac{-x}{(1-x)^2}$, the equation $q(x)=q(\tau(x))$ becomes
$$(1-x)^3\,p\!\left(\frac1{1-x}\right)=-p(x).$$

__The degree.__ If $p$ had degree $N>3$, the left side would grow without bound as $x\to1$, like a multiple of $(1-x)^{3-N}$, and the right side does not. So $p(x)=ax^3+bx^2+cx+d$, and both sides are polynomials:
$$\begin{aligned}&a+b(1-x)+c(1-x)^2+d(1-x)^3\\&\quad=-ax^3-bx^2-cx-d.\end{aligned}$$

__Compare coefficients__ ({{go:A3.3:thm-zero|identity principle}}). $x^3$ gives $d=a$, and $x^2$ gives $c+3d=-b$, so $c=-3a-b$; the other two coefficients then agree. So $p(x)=ax^3+bx^2-(3a+b)x+a$, with two free numbers.

__The data.__ $p(2)=3a+2b=5$ and $p(3)=19a+6b=5$ give $a=-1$, $b=4$. So $p(x)=-x^3+4x^2-x-1$ and
$$p(4)=-64+64-4-1=-5.$$`
    },
    "rv-hmmt12a": {
      kind: "review", slug: "2012-hmmt-february-algebra-6", uses: ["A3.2", "A3.6"],
      answer: "1006, 2010, 2011", prompt: String.raw`The answer has the form $2^a\sqrt{2^b+2}-2^c$ with positive integers $a$, $b$, $c$. Enter $a$, $b$, $c$.`,
      solution: String.raw`The two rules differ only in the sign of a square root, so the sum and the product of $a_{n+1}$ and $b_{n+1}$ are free of radicals. That suggests following the sum and product instead of the terms.

__Two simple recurrences.__ Let $s_n=a_n+b_n$ and $p_n=a_nb_n$. Then
$$\begin{gathered}s_{n+1}=2s_n,\\p_{n+1}=(a_n+b_n)^2-\left(a_n^2+b_n^2\right)=2p_n.\end{gathered}$$
From $s_0=-1$ and $p_0=-2$: $s_n=-2^n$ and $p_n=-2^{n+1}$ ({{go:A3.6.3|nonlinear recurrences by substitution}}).

__Back to the terms.__ So $a_n$ and $b_n$ are the roots of $t^2+2^nt-2^{n+1}$ ({{go:A3.2:triples|two numbers from their sum and product}}). For $n\ge1$ the rule gives $a_n>b_n$, so $a_n$ is the larger root:
$$a_n=\frac{-2^n+\sqrt{4^n+2^{n+3}}}2.$$

__At $n=2012$.__ Halving the radical gives $\sqrt{2^{4022}+2^{2013}}=2^{1006}\sqrt{2^{2010}+2}$, so
$$a_{2012}=2^{1006}\sqrt{2^{2010}+2}-2^{2011}.$$

__Check.__ Directly, $a_1=-1+\sqrt5$, and the formula gives $\frac{-2+\sqrt{20}}2=-1+\sqrt5$. At $n=0$ the formula fails, since $a_0<b_0$; the choice of root is valid only from $n=1$.`
    },
    "rv-pumac22": {
      kind: "review", slug: "2022-pumac-division-a-algebra-6", uses: ["A3.2", "A3.10"],
      answer: "2205",
      hints: [String.raw`Each equation gives the square of a length. Which angles would make the first two equations the law of cosines?`],
      solution: String.raw`Three equations of the form "two squares minus a product" are three uses of the law of cosines ({{go:A3.10.5|algebra to geometry}}). Read the lengths as $2x$, $y$ and $\sqrt3z$:
$$\begin{gathered}(2x)^2+y^2-2(2x)y\cos60^\circ=8^2,\\y^2+(\sqrt3z)^2-2y(\sqrt3z)\cos30^\circ=6^2,\\(2x)^2+(\sqrt3z)^2=7^2.\end{gathered}$$

__The figure.__ Since $60^\circ+30^\circ=90^\circ$, the three fit together. Take a point $O$ and points $A$, $B$, $C$ with $OA=2x$, $OB=y$, $OC=\sqrt3z$, where $OB$ is inside the right angle $AOC$ with $\angle AOB=60^\circ$ and $\angle BOC=30^\circ$. Then $AB=8$, $BC=6$ and $CA=7$: triangle $ABC$ has fixed sides.

{{fig:review-pumac22}}

__The target is an area.__ The areas are $[AOB]=\frac{\sqrt3}2xy$, $[BOC]=\frac{\sqrt3}4yz$ and $[AOC]=\sqrt3xz$. So
$$\begin{gathered}2xy+yz-4zx\\=\frac4{\sqrt3}\bigl([AOB]+[BOC]-[AOC]\bigr).\end{gathered}$$
The bracket is $[ABC]$ if $B$ and $O$ are on opposite sides of $AC$, and $-[ABC]$ if they are on the same side. By Heron's formula with half-perimeter $\frac{21}2$,
$$[ABC]=\sqrt{\tfrac{21}2\cdot\tfrac52\cdot\tfrac92\cdot\tfrac72}=\frac{21\sqrt{15}}4.$$
The largest possible value is $\frac4{\sqrt3}\cdot\frac{21\sqrt{15}}4=21\sqrt5=\sqrt{2205}$.

__It is reached.__ Fix a triangle $ABC$ with these sides, which is acute, and move $O$ along the semicircle with diameter $AC$ on the side away from $B$, so that $\angle AOC=90^\circ$. Near $A$ the angle $AOB$ is close to $90^\circ-\angle A$, and near $C$ it is close to $\angle C$. Here $\cos A=\frac{11}{16}$ and $\cos C=\frac14$, so these are about $43^\circ$ and $76^\circ$, and in between some $O$ has $\angle AOB=60^\circ$. The answer is $2205$.`
    },
    "rv-smt20": {
      kind: "review", slug: "2020-smt-algebra-7", uses: ["A3.6", "A3.8"],
      answer: "-(sqrt(6)+sqrt(2))/2",
      solution: String.raw`The rule $a_n+a_{n-3}=a_{n-1}a_{n-2}$ has the shape of the product formula $2\cos(\alpha+\beta)+2\cos(\alpha-\beta)=(2\cos\alpha)(2\cos\beta)$, and $\sqrt3$ and $\sqrt2$ are $2\cos30^\circ$ and $2\cos45^\circ$. So look for angles.

__The angles.__ Put $a_n=2\cos\theta_n$. If $\theta_n=\theta_{n-1}+\theta_{n-2}$, then $\theta_{n-1}-\theta_{n-2}=\theta_{n-3}$, and the rule holds. It remains to match the three given terms. From $a_3=a_2a_1-a_0$, $a_2=\frac{\sqrt3-1}{\sqrt2}=\frac{\sqrt6-\sqrt2}2=2\cos75^\circ$. The angles $30^\circ,45^\circ,75^\circ$ do follow the Fibonacci rule, so all later terms agree: the recurrence of order $3$ is determined by three terms.

__The Fibonacci numbers.__ $\theta_n=15^\circ\cdot F_{n+3}$, with $F_3=2$, $F_4=3$, $F_5=5$. Only $F_{n+3}$ modulo $24$ matters.

__The period.__ Pairs of consecutive residues are the {{go:A3.6:repeat|states}}. Modulo $24$ the sequence from $F_{11}=89$ on is $17,0,17,17,10,3,13,16,5,21,2,23,1,0,1$: it returns to $0,1$ at index $24$. Since $2023=24\cdot84+7$, $F_{2023}\equiv F_7=13$.

__The value.__ $a_{2020}=2\cos195^\circ=-2\cos15^\circ=-\dfrac{\sqrt6+\sqrt2}2$.`
    },
    "rv-cmimc16": {
      kind: "review", slug: "2016-cmimc-algebra-8", uses: ["A3.3", "A3.9"],
      answer: "240",
      solution: String.raw`A symmetric sum over all the roots can be found without the roots. The denominators $r^2+1$ vanish at $\pm i$, so values of the polynomial $P(x)=x^{20}-7x^3+1$ near $\pm i$ should decide the sum.

__Partial fractions over the complex numbers.__
$$\frac1{r^2+1}=\frac1{2i}\left(\frac1{r-i}-\frac1{r+i}\right).$$

__One of the two sums.__ The numbers $r_k-i$ are the roots of $P(x+i)$ ({{go:A3.3:thm-transform|shifted roots}}). The sum of the reciprocals of the roots of a polynomial is minus its linear coefficient over its constant term. By the binomial theorem the constant term is
$$P(i)=i^{20}-7i^3+1=2+7i,$$
and the linear coefficient is $20i^{19}-21i^2=21-20i$. So
$$\begin{aligned}\sum\frac1{r_k-i}&=-\frac{21-20i}{2+7i}\\&=-\frac{(21-20i)(2-7i)}{53}=\frac{98+187i}{53}.\end{aligned}$$

__The other sum__ is the conjugate, because $P$ has real coefficients ({{go:A3.9.1|conjugate structure}}). The requested sum is
$$\frac1{2i}\cdot\frac{2\cdot187i}{53}=\frac{187}{53},$$
in lowest terms, and $m+n=240$.

__Grading note.__ CMIMC's answer is $235$. Its solution reaches the same quotient but writes $182$ where the product gives $147+40=187$. Computing the twenty roots numerically gives $3.5283\ldots=\frac{187}{53}$.`
    },
    "rv-hmmt12b": {
      kind: "review", slug: "2012-hmmt-february-algebra-7", uses: ["A3.1", "A3.5"],
      answer: "sqrt(2)", prompt: "Enter $y$.",
      solution: String.raw`Distributing over multiplication is a functional equation in the second argument, and logarithms turn products into sums ({{go:A3.1.4|substitutions that linearize}}).

__One argument at a time.__ Fix $a$ and write $x=2^s$. The function $g(s)=\log_2\left(a\otimes2^s\right)$ is continuous and satisfies $g(s+t)=g(s)+g(t)$, so $g(s)=k(a)\,s$, where $k(a)$ depends on $a$ only. (The additive equation gives this for rational $s$, and continuity extends it to all $s$.) So
$$\log_2(a\otimes b)=k(a)\log_2b.$$

__Symmetry.__ Commutativity says $k(a)\log_2b=k(b)\log_2a$ for all $a,b$. Put $b=2$: $k(a)=k(2)\log_2a$. The condition $2\otimes2=4$ gives $k(2)=2$, so
$$\log_2(a\otimes b)=2\log_2a\log_2b.$$

__The equation.__ $x\otimes y=x$ means $2\log_2x\log_2y=\log_2x$. For $x>1$ the logarithm is not $0$, so $\log_2y=\frac12$ and $y=\sqrt2$, the same for every $x$. The operation found does satisfy all the conditions, so the equation has this solution.`
    },
    "rv-hmmt14": {
      kind: "review", slug: "2014-hmmt-february-algebra-6", uses: ["A3.2", "A3.4", "A3.9"],
      answer: "41/2",
      solution: String.raw`All three expressions are symmetric in $w$ and $z$, so they are functions of the sum $s=w+z$ and the product $p=wz$. For any complex $s$ and $p$ there are numbers $w,z$ with that sum and product ({{go:A3.2:triples|reconstruction from symmetric values}}), so $s$ and $p$ are free.

__In the new variables.__
$$\begin{gathered}|s|=1,\qquad\left|s^2-2p\right|=14,\\w^3+z^3=s^3-3sp=s\left(s^2-3p\right).\end{gathered}$$
Since $|s|=1$, we want the least value of $\left|s^2-3p\right|$.

__One more substitution.__ The known quantity is $q=s^2-2p$, with $|q|=14$. Then $p=\frac{s^2-q}2$ and
$$s^2-3p=\frac{3q-s^2}2.$$
By the triangle inequality, $\left|3q-s^2\right|\ge3\cdot14-1=41$, so $\left|w^3+z^3\right|\ge\frac{41}2$.

__Equality__ needs $q$ to point in the direction of $s^2$ ({{go:A3.4.1|equality cases}}): take $s=1$ and $q=14$, so $p=-\frac{13}2$. Then $w$ and $z$ are the roots of $t^2-t-\frac{13}2$, and $w^3+z^3=1+\frac{39}2=\frac{41}2$. The least value is $\frac{41}2$.`
    },
    "rv-aime12": {
      kind: "review", slug: "2012-aime-ii-8", uses: ["A3.1", "A3.2", "A3.9"],
      answer: "40",
      solution: String.raw`Only $zw$ is asked for. Each equation contains $z$ or $w$ and the reciprocal of the other, and multiplying the equations leaves nothing but $t=zw$ and $\frac1t$.

__The product.__
$$\begin{aligned}\left(z+\frac{20i}w\right)\left(w+\frac{12i}z\right)&=t+32i-\frac{240}t,\\(5+i)(-4+10i)&=-30+46i.\end{aligned}$$
So $t-\frac{240}t=-30+14i$, a {{go:A3.1.1|reciprocal equation}}, that is, $t^2+(30-14i)t-240=0$.

__Solve.__ A quarter of the discriminant is $(15-7i)^2+240=416-210i$. To find its square root $a+bi$, use $a^2-b^2=416$, $2ab=-210$ and $a^2+b^2=\sqrt{416^2+210^2}=466$: $a^2=441$ and $b^2=25$, so the root is $\pm(21-5i)$. Hence
$$\begin{gathered}t=-15+7i\pm(21-5i),\\t=6+2i\quad\text{or}\quad t=-36+12i.\end{gathered}$$
The values of $|t|^2$ are $40$ and $1440$.

__Is $t=6+2i$ possible?__ Multiplying lost information, so go back. The first equation times $w$ is $t+20i=(5+i)w$, which gives $w=\frac{6+22i}{5+i}\ne0$; put $z=\frac tw$. The first equation then holds, and since the product of the two equations holds and $5+i\ne0$, so does the second. The least value is $40$.`
    },
    "rv-ahsme88": {
      kind: "review", slug: "1988-ahsme-30", uses: ["A3.5", "A3.6", "A3.8"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Iterating a quadratic usually gives polynomials of degree $2^n$ with no visible pattern. The coefficients here are special: $4x-x^2=x(4-x)$ takes the interval from $0$ to $4$ to itself, which suggests a square of a sine.

__A new variable.__ Put $x=4\sin^2\theta$. Then
$$\begin{aligned}f(x)&=4\sin^2\theta\left(4-4\sin^2\theta\right)\\&=16\sin^2\theta\cos^2\theta=4\sin^22\theta.\end{aligned}$$
One step of $f$ doubles the angle, so $x_n=4\sin^2\left(2^n\theta\right)$ ({{go:A3.8.1|trigonometric substitution}}, {{go:A3.5.3|iteration}}).

__Many finite orbits.__ Let $\theta=\frac{\pi}m$ for a positive integer $m$. Then $2^n\theta$ is a multiple of $\frac\pi m$, and $\sin^2$ has period $\pi$, so $x_n$ takes at most $m$ values ({{go:A3.6:repeat|finite states repeat}}). For $m=2,3,4,\dots$ the starting values $4\sin^2\frac\pi m$ are all different, since $\sin$ increases from $0$ to $\frac\pi2$. So there are infinitely many such $x_0$, choice (E).

For example, $m=7$ gives a cycle of length $3$: $2\theta$, $4\theta$ and $8\theta=\theta+\pi$.`
    },
    "rv-hmmt13": {
      kind: "review", slug: "2013-hmmt-february-algebra-7", uses: ["A3.6", "A3.7"],
      answer: "15309/256",
      solution: String.raw`The term depends only on the total $n=a_1+\dots+a_7$, so the seven sums become one sum over $n$, weighted by the number of ways to write $n$. A generating function does the counting by itself.

__The generating function.__ For $|x|<1$,
$$\begin{aligned}F(x)&=\sum_{a_1,\dots,a_7\ge0}x^{a_1+\dots+a_7}\\&=\left(\frac1{1-x}\right)^7=\sum_{n\ge0}\binom{n+6}6x^n\end{aligned}$$
({{go:A3.6.5|generating functions}}). The question is $\sum_nn\binom{n+6}6x^n$ at $x=\frac13$.

__The factor $n$.__ Absorb it into the binomial: $n\binom{n+6}6=7\binom{n+6}7$. The sum is then
$$7\sum_{n\ge1}\binom{n+6}7x^n=\frac{7x}{(1-x)^8}.$$

__At $x=\frac13$.__ $\dfrac73\cdot\left(\dfrac32\right)^8=\dfrac73\cdot\dfrac{6561}{256}=\dfrac{15309}{256}$.

__A second route.__ By symmetry the sum is $7$ times the sum with $a_1$ alone in the numerator. That is $7\cdot\left(\sum a\,3^{-a}\right)\left(\sum3^{-a}\right)^6=7\cdot\frac34\cdot\left(\frac32\right)^6$, an {{go:A3.7.4|arithmetic–geometric series}} times a sixth power, and it has the same value.`
    },
    "rv-hmmt17": {
      kind: "review", slug: "2017-hmmt-february-algebra-and-number-theory-7", uses: ["A3.4", "A3.6"],
      answer: "-1008/2017",
      solution: String.raw`Think of $x_{2017}$ as fixed and choose the other numbers to make the left side small. The variable $x_1$ meets only $x_2$, so it can be removed first by completing a square; then $x_2$ meets only $x_3$, and the same step repeats.

__One step.__ Suppose that after removing $x_1,\dots,x_{k-1}$ the terms with $x_k$ are $d_kx_k^2+x_kx_{k+1}$ with $d_k>0$. Then
$$d_kx_k^2+x_kx_{k+1}\ge-\frac{x_{k+1}^2}{4d_k},$$
with equality at $x_k=-\frac{x_{k+1}}{2d_k}$. The next square has coefficient $d_{k+1}=1-\frac1{4d_k}$, and $d_1=1$.

__The recurrence.__ The first values are $1,\frac34,\frac23,\frac58$, that is, $\frac22,\frac34,\frac46,\frac58$, so $d_k=\frac{k+1}{2k}$. This follows by induction: $1-\frac{2k}{4(k+1)}=\frac{k+2}{2(k+1)}$. It is a {{go:A3.6.3|nonlinear recurrence}} with a simple closed form, and every $d_k$ is positive, so each step is allowed.

__The last step.__ The sum stops at $i=2016$, and $x_{2017}^2$ has no term of its own. So the least value of the left side is
$$-\frac{x_{2017}^2}{4d_{2016}}=-\frac{2\cdot2016}{4\cdot2017}x_{2017}^2=-\frac{1008}{2017}x_{2017}^2.$$
All the squares can be $0$ at once: choose $x_{2016}$, then $x_{2015}$, and so on downward ({{go:A3.4.1|the equality case}}). So the largest constant is $c=-\frac{1008}{2017}$.`
    },
    "rv-hmmt09": {
      kind: "review", slug: "2009-hmmt-february-algebra-9", uses: ["A3.1", "A3.4"],
      answer: "8",
      solution: String.raw`The coefficients $1,14,52,56,16$ are not a palindrome, but $16=4^2$ and $56=4\cdot14$: replacing $x$ by $\frac4x$ keeps the set of roots. So the roots come in pairs with product $4$.

__The reciprocal substitution.__ Dividing by $x^2$ and putting $u=x+\frac4x$,
$$\begin{aligned}\frac{f(x)}{x^2}&=x^2+\frac{16}{x^2}+14\left(x+\frac4x\right)+52\\&=u^2+14u+44.\end{aligned}$$
So $u=-7\pm\sqrt5$. A value $u$ has two real preimages when $u^2>16$ ({{go:A3.1:lifts|preimage count}}), and both values are below $-4$. So all four roots are real and negative.

__Which pairing is least?__ Let the four numbers $|z_i|$ be $r_1<r_2<r_3<r_4$. The products are positive, so we want the least of the three sums $r_ar_b+r_cr_d$. By {{go:A3.4.3|rearrangement}}, it pairs the smallest with the largest: $r_1r_4+r_2r_3$.

__The value.__ The two pairs with product $4$ are $\{r_1,r_4\}$ and $\{r_2,r_3\}$: of two pairs with equal products, the pair with the larger sum is the outer one. So the least value is $4+4=8$.`
    },
    "rv-aime14": {
      kind: "review", slug: "2014-aime-i-14", uses: ["A3.1", "A3.2"],
      answer: "263",
      solution: String.raw`Clearing denominators gives a polynomial of degree $6$. But each numerator equals the number subtracted in its denominator, and there are four fractions: adding $1$ to each uses up the $-4$ on the right.

__A common factor.__ $\frac k{x-k}+1=\frac x{x-k}$, so the equation is
$$x\left(\tfrac1{x-3}+\tfrac1{x-5}+\tfrac1{x-17}+\tfrac1{x-19}\right)=x^2-11x.$$
Either $x=0$ or the bracket equals $x-11$.

__Center the variable.__ The numbers $3,5,17,19$ are symmetric about $11$. With $y=x-11$ the denominators are $y\pm8$ and $y\pm6$ ({{go:A3.1.6|paired factors}}):
$$\frac{2y}{y^2-64}+\frac{2y}{y^2-36}=y.$$
Either $y=0$ or, with $v=y^2$,
$$\begin{gathered}2(v-36)+2(v-64)=(v-64)(v-36),\\v^2-104v+2504=0,\\v=52\pm\sqrt{200}.\end{gathered}$$

__The largest solution.__ Neither value of $v$ is $64$ or $36$, so no denominator is $0$ ({{go:A3.2.3|rational systems}}). The solutions are $0$, $11$ and $11\pm\sqrt{52\pm\sqrt{200}}$, and the largest is $11+\sqrt{52+\sqrt{200}}$. The answer is $11+52+200=263$.`
    },
    "rv-aime13": {
      kind: "review", slug: "2013-aime-ii-12", uses: ["A3.3", "A3.9"],
      answer: "540",
      solution: String.raw`A cubic with real coefficients has one or three real roots, and the others form a conjugate pair ({{go:A3.9.1|conjugate structure}}). Counting polynomials means counting sets of roots that give integer coefficients.

__The real roots.__ A real root has absolute value $20$ or $13$, so it is one of the four integers $\pm20,\pm13$.

__Three real roots.__ Every choice of three from these four numbers, with repetition and without order, gives integer coefficients. There are $\binom{4+3-1}3=20$ choices.

__One real root and a pair.__ The pair $z,\bar z$ gives the factor $x^2-sx+N$ with $s=2\operatorname{Re}z$ and $N=|z|^2$, which is $400$ or $169$. With the real root $r$ the coefficients are
$$a=-(r+s),\qquad b=N+rs,\qquad c=-rN.$$
Since $r$ and $N$ are integers, all three are integers exactly when $s$ is. The pair is not real exactly when $|s|<2\sqrt N$:
- $N=400$: $|s|<40$, which gives $79$ integers;
- $N=169$: $|s|<26$, which gives $51$ integers.

With $4$ choices of $r$, this gives $4(79+51)=520$ polynomials.

__Total.__ Different sets of roots give different polynomials ({{go:A3.3:thm-zero|identity principle}}), so the number is $520+20=540$. The values $s=\pm40$ and $s=\pm26$ belong to double real roots, which the first case has counted.`
    },
    "rv-hmmt10": {
      kind: "review", slug: "2010-hmmt-february-algebra-5", uses: ["A3.1", "A3.3", "A3.9"],
      answer: "-90",
      hints: [String.raw`The two numbers are placed symmetrically about $\frac12$. What does that suggest as a variable, and which powers of it survive?`],
      solution: String.raw`The sum of all possible values of one quantity is a sum of roots, provided the quantity satisfies a polynomial equation and no root is repeated. So the plan is to find that polynomial's first two coefficients.

__A symmetric variable.__ Since $x+y=1$, put $x=\frac12+t$ and $y=\frac12-t$. The odd powers of $t$ cancel in $x^{20}+y^{20}$. With $w=t^2$,
$$\begin{aligned}x^{20}+y^{20}&=2t^{20}+2\binom{20}2\left(\tfrac12\right)^2t^{18}+\cdots\\&=2w^{10}+95w^9+\cdots,\end{aligned}$$
a polynomial of degree $10$ in $w$. Exchanging $x$ and $y$ changes $t$ to $-t$ and keeps $w$. The quantity asked for is $x^2+y^2=\frac12+2w$.

__The sum of the roots.__ Setting the polynomial equal to $20$ changes only the constant term, so the ten roots add to $-\frac{95}2$ ({{go:A3.3.1|Vieta's formulas}}). If they are distinct, the ten values of $x^2+y^2$ add to
$$10\cdot\frac12+2\left(-\frac{95}2\right)=5-95=-90.$$

__The roots are distinct.__ Write $S(t)=\left(\frac12+t\right)^{20}+\left(\frac12-t\right)^{20}$. A repeated value of $w$ is either $w=0$, where $S=2^{-19}\ne20$, or gives a repeated root $t\ne0$ of $S(t)-20$. Then the coefficient of $h$ in $S(t+h)$ is $0$, that is, $20\left(x^{19}-y^{19}\right)=0$. So $x=\zeta y$ with $\zeta^{19}=1$ and $\zeta\ne1$, which gives $y=\frac1{1+\zeta}$ and
$$x^{20}+y^{20}=y^{20}(1+\zeta)=\frac1{(1+\zeta)^{19}}.$$
For $\zeta=e^{2\pi ik/19}$ the modulus of this is $\left|2\cos\frac{\pi k}{19}\right|^{-19}$ ({{go:A3.9.2|roots of unity}}). The factor $\left|2\cos\frac{\pi k}{19}\right|$ is above $1$ for $1\le k\le6$ and at most $2\cos\frac{7\pi}{19}<0.81$ for $7\le k\le9$; larger $k$ repeat these values. So the modulus is below $1$ or above $50$, never $20$. The answer is $-90$.`
    },
    "rv-hmmt04": {
      kind: "review", slug: "2004-hmmt-february-algebra-10", uses: ["A3.2", "A3.3"],
      answer: "-2010012/2010013",
      solution: String.raw`$P$ must vanish at the squares of the five solutions of $z^5+2004z=1$. Its roots are transformed roots, and the transformation $w=z^2$ is not one-to-one, so the substitution needs care ({{go:A3.3.6|algebraic transformations}}).

__An equation for $w=z^2$.__ All the powers of $z$ on the left are odd, so take out one factor $z$: $z\left(z^4+2004\right)=1$. Squaring leaves only even powers:
$$w\left(w^2+2004\right)^2=1.$$
This eliminates $z$ ({{go:A3.2.4|elimination}}), and it has degree $5$ in $w$.

__These are all the roots.__ The five numbers $z^2$ satisfy the equation, and they are different. If two solutions had $z_1=-z_2$, adding their equations would give $0=2$. If $z$ were a repeated solution, then $5z^4+2004=0$ as well, so $z\left(-\frac{2004}5+2004\right)=1$ and $z$ would be a positive real number, for which $5z^4+2004\ne0$. So
$$P(w)=c\left(w\left(w^2+2004\right)^2-1\right)\quad\text{with }c\ne0.$$

__The quotient.__ The constant $c$ cancels:
$$\begin{aligned}\frac{P(1)}{P(-1)}&=\frac{2005^2-1}{-2005^2-1}\\&=-\frac{4020024}{4020026}=-\frac{2010012}{2010013}.\end{aligned}$$`
    },
    "rv-aime03": {
      kind: "review", slug: "2003-aime-ii-15", uses: ["A3.7", "A3.8", "A3.9"],
      answer: "15",
      hints: [String.raw`The coefficients rise by $1$ to $24$ and then fall by $1$. Which product of two simple polynomials has coefficients like that?`],
      solution: String.raw`The coefficients of $x,x^2,\dots,x^{47}$ are $1,2,\dots,23,24,23,\dots,2,1$. Numbers that climb by $1$ and descend by $1$ count the ways to write an exponent as a sum of two bounded numbers: a {{go:A3.7.3|product of two equal sums}}.

__The factorization.__ In $\left(1+x+\dots+x^{23}\right)^2$ the coefficient of $x^k$ is the number of pairs $(i,j)$ with $0\le i,j\le23$ and $i+j=k$, which is $1,2,\dots,24,\dots,2,1$ for $k=0,\dots,46$. So
$$P(x)=x\left(1+x+\dots+x^{23}\right)^2.$$

__The distinct zeros__ are $0$ and the $24$th {{go:A3.9.2|roots of unity}} other than $1$: $z=\operatorname{cis}(15k)^\circ$ for $k=1,\dots,23$. The square of $z$ has angle $30k^\circ$, so
$$\sum|b_k|=\sum_{k=1}^{23}\left|\sin30k^\circ\right|,$$
and the zero $0$ adds nothing.

__The sum.__ $\left|\sin30k^\circ\right|$ has period $6$ in $k$, with values $0,\frac12,\frac{\sqrt3}2,1,\frac{\sqrt3}2,\frac12$ and total $2+\sqrt3$. The range $k=0,\dots,23$ is four periods, and the term $k=0$ is $0$. So the sum is
$$4\left(2+\sqrt3\right)=8+4\sqrt3,$$
and $m+n+p=8+4+3=15$.`
    },
    "rv-hmmt07": {
      kind: "review", slug: "2007-hmmt-february-algebra-9", uses: ["A3.2", "A3.3"],
      answer: "-2, 1+sqrt(5), 1-sqrt(5)", prompt: "Enter the three numbers, separated by commas.",
      hints: [String.raw`A permutation of the four roots only permutes the three numbers. What does that say about their sum, their sum of products in pairs and their product?`, String.raw`Multiply the first two of the numbers out and look for the elementary symmetric values of the four roots in the result.`],
      solution: String.raw`The four roots are not needed: any permutation of $\alpha_1,\dots,\alpha_4$ only permutes the three numbers
$$\begin{gathered}A=\alpha_1\alpha_2+\alpha_3\alpha_4,\quad B=\alpha_1\alpha_3+\alpha_2\alpha_4,\\C=\alpha_1\alpha_4+\alpha_2\alpha_3.\end{gathered}$$
So the {{go:A3.2:triples|elementary symmetric values}} of $A,B,C$ are symmetric in the roots, and the coefficients of the quartic determine them.

__The data.__ For $x^4+2x^3+2$ the elementary symmetric values of the roots are $e_1=-2$, $e_2=0$, $e_3=0$, $e_4=2$.

__The sum.__ $A+B+C$ is the sum of all six products of two roots, $e_2=0$.

__The products in pairs.__ In $AB=(\alpha_1\alpha_2+\alpha_3\alpha_4)(\alpha_1\alpha_3+\alpha_2\alpha_4)$ every term has one root squared and two others once, such as $\alpha_1^2\alpha_2\alpha_3$. Altogether $AB+BC+CA$ is the sum of all $12$ such terms. The product $e_1e_3$ contains each of them once, and $\alpha_1\alpha_2\alpha_3\alpha_4$ four times. So
$$AB+BC+CA=e_1e_3-4e_4=-8.$$

__The product.__ Expanding $ABC$ gives eight terms: four of the form $\alpha_1^3\alpha_2\alpha_3\alpha_4=e_4\alpha_1^2$, and four of the form $\alpha_1^2\alpha_2^2\alpha_3^2=\frac{e_4^2}{\alpha_4^2}$, one for each root. The first four add to $e_4\left(e_1^2-2e_2\right)=2\cdot4=8$. The last four are the squares of the products of three roots, with sum $e_3^2-2e_2e_4=0$. So $ABC=8$.

__The cubic.__ $A,B,C$ are the roots of
$$t^3-8t-8=(t+2)\left(t^2-2t-4\right),$$
so the set is $\left\{-2,\;1+\sqrt5,\;1-\sqrt5\right\}$ ({{go:A3.3.6|transformations of the roots}}).`
    }
  }
};
