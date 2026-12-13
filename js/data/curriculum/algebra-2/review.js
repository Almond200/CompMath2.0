// Algebra II: the volume review set, "Algebra II Review" (curriculum/batches/B13-algebra-ii-review.md; AUTHORING-STANDARD
// §15.1). Its Review Problems are not a twenty-second chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems are ones no
// chapter places (curriculum/packets/A2-review.md lists them); the others are our own.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/a2_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["algebra-2"] = {
  title: "Algebra II Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have a hint.`,
  order: [
    "rv-columbus09", "rv-gmy23", "rv-umd99", "rv-utah15", "rv-idem", "rv-mmaths14", "rv-cs",
    "rv-pumac09", "rv-pumac19b", "rv-turn", "rv-utah16", "rv-pumac19", "rv-umd06", "rv-amc04",
    "rv-pumac12", "rv-ahsme91", "rv-smt23", "rv-floor", "rv-ahsme72", "rv-amc20", "rv-arml10",
    "rv-smt14", "rv-umd23", "rv-amc19", "rv-hmmt98", "rv-aime25", "rv-amc10", "rv-amc24", "rv-aime88"
  ],
  items: {
    "rv-columbus09": {
      kind: "review", slug: "2009-columbus-state-tournament-39", uses: ["A2.16", "A2.11"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The angle asked for is a difference of two angles whose tangents are tied together, so take its tangent; the {{go:A2.16:thm-tan|tangent of a difference}} turns out to be a quotient whose denominator is a sum that AM–GM bounds.

Put $t=\tan y\ge0$, so that $\tan x=3t$. Since $0\le y<x<\frac\pi2$, the difference $x-y$ lies in $\left(0,\frac\pi2\right)$, and
$$\tan(x-y)=\frac{3t-t}{1+3t^2}=\frac{2t}{1+3t^2}.$$
This is $0$ when $t=0$. For $t>0$ it equals $\dfrac2{\frac1t+3t}$, and by {{go:A2.11:thm-amgm2|AM–GM}} $\frac1t+3t\ge2\sqrt3$, with equality when $3t=\frac1t$, that is $t=\frac1{\sqrt3}$. So $\tan(x-y)\le\frac1{\sqrt3}$, with equality at $y=\frac\pi6$, $x=\frac\pi3$. The tangent increases on $\left(0,\frac\pi2\right)$, so the greatest value of $x-y$ is $\frac\pi6$: answer (A).`
    },
    "rv-gmy23": {
      kind: "review", slug: "2023-girls-in-math-at-yale-individual-4", uses: ["A2.3", "A2.10"],
      answer: "6", prompt: "Enter the product.",
      solution: String.raw`Every base and every argument is a power of $2$, so write each logarithm in base $2$ by the {{go:A2.3:thm-cob|change of base}}; a product of quotients that share their numbers is then likely to {{go:A2.10:thm-telescope|telescope}}.

For $x=2^k$,
$$f(2^k)=\log_{2^k}2^{k+1}=\frac{\log_22^{k+1}}{\log_22^k}=\frac{k+1}k.$$
The arguments $4,8,\dots,2048$ are $2^2,\dots,2^{11}$, so the product is
$$\frac32\cdot\frac43\cdot\frac54\cdots\frac{12}{11}=\frac{12}2=6.$$`
    },
    "rv-umd99": {
      kind: "review", slug: "1999-umd-hsmc-part-i-7", uses: ["A2.2", "A2.4"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Three very large numbers in three different shapes cannot be computed, only compared. The way to compare is to write them as powers of one base, or of one number, and use that powers and logarithms increase.

Taking $\log_2$ shows that $10^{\log_21999}=1999^{\log_210}$: both have logarithm $\log_210\cdot\log_21999$. Since $\log_210>\log_28=3>2$ and $1999>1$, the power $1999^{y}$ increases with $y$ ({{go:A2.2:thm-exp|monotonicity of exponentials}}), so $c=1999^{\log_210}>1999^2=b$.

For the other comparison, $1999<2^{11}$ and $\log_210<\log_216=4$, so
$$c=1999^{\log_210}<\left(2^{11}\right)^4=2^{44}<2^{1999}=a.$$
So $b<c<a$, the order $b,c,a$: answer (B).`
    },
    "rv-utah15": {
      kind: "review", slug: "2015-utah-state-math-contest-senior-13", uses: ["A2.9", "A2.10"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The rule relates $f$ at $n^2$ to $f$ at $n$, and $2$, $4$, $16$, $256$ are each the square of the one before, so the values of $f$ along this chain form a sequence with the recurrence $u_{k+1}=2u_k+1$. Adding the right constant makes it geometric, as for any {{go:A2.10:thm-affine|first-order linear recurrence}}.

The fixed point of $u\mapsto2u+1$ is $-1$, so put $g(n)=f(n)+1$. Then $g(n^2)=f(n^2)+1=2f(n)+2=2g(n)$. Starting from $g(2)=4$:
$$g(4)=8,\qquad g(16)=16,\qquad g(256)=32.$$
So $f(256)=31$: answer (E). Nothing else about $f$ is needed, or can be found: the rule fixes $f$ only along chains of squares.`
    },
    "rv-idem": {
      kind: "review", uses: ["A2.1", "A2.8"],
      problem: String.raw`How many functions $f$ from $\{1,2,3,4\}$ to itself satisfy $f\bigl(f(x)\bigr)=f(x)$ for every $x$?`,
      answer: "41", prompt: "Enter the number of functions.",
      solution: String.raw`A condition on the composite $f\circ f$ is a condition on the image of $f$: it says that $f$ fixes every value it takes. So count by the image ({{go:A2.1:def-mapping|mappings}}).

If $y=f(x)$ is a value of $f$, the condition says $f(y)=y$. Conversely, if $f$ fixes every element of its image, then $f(f(x))=f(x)$ for every $x$. So a function with the property is chosen as follows: an image $S$ with $k$ elements ($\binom4k$ ways), on which $f$ is the identity, and for each of the other $4-k$ numbers a value in $S$ ($k^{4-k}$ ways). The total is
$$\begin{gathered}\binom41\cdot1^3+\binom42\cdot2^2+\binom43\cdot3^1+\binom44\cdot4^0\\=4+24+12+1=41.\end{gathered}$$`
    },
    "rv-mmaths14": {
      kind: "review", slug: "2014-mmaths-individual-3", uses: ["A2.9", "A2.20", "A2.13"],
      answer: "0", prompt: "Enter the sum.",
      solution: String.raw`A {{go:A2.9:def-operation|defined operation}} is evaluated from the inside out. What results is a polynomial equation, and the sum of all its complex roots is read from a coefficient, without finding the roots.

The operation needs $xy\ne0$, so $x\ne0$. First $x\star2x=x-\frac1{2x^2}=\frac{2x^3-1}{2x^2}$, which must also be nonzero. Then, with $y=x\star2x$, we have $xy=\frac{2x^3-1}{2x}$, and
$$x\star y=x-\frac{2x}{2x^3-1}.$$
Setting this equal to $2x$ gives $-x=\frac{2x}{2x^3-1}$, and dividing by $x\ne0$, $2x^3-1=-2$, that is $x^3=-\frac12$. Its three roots are $-\frac1{\sqrt[3]2}$ times $1$, $\omega$ and $\omega^2$, all allowed (none makes $2x^3-1$ zero), and their sum is $0$ by {{go:A2.20:thm-cancel|the sum of the cube roots of unity}}, or by {{go:A2.13:thm-vieta|Vieta's formulas}}, since $x^3+\frac12$ has no $x^2$ term.`
    },
    "rv-cs": {
      kind: "review", uses: ["A2.12", "A2.16", "A2.17"],
      problem: String.raw`Find the greatest value of $3\sin x\cos y+4\sin x\sin y+12\cos x$ over all real numbers $x$ and $y$.`,
      answer: "13", prompt: "Enter the greatest value.",
      solution: String.raw`The expression is a sum of fixed numbers times three quantities whose squares add up to a constant, which is the shape of the {{go:A2.12:thm-cs|Cauchy–Schwarz inequality}}.

Put $u=\sin x\cos y$, $v=\sin x\sin y$ and $w=\cos x$. By the Pythagorean identity, twice,
$$\begin{aligned}u^2+v^2+w^2&=\sin^2x\left(\cos^2y+\sin^2y\right)+\cos^2x\\&=1.\end{aligned}$$
So $(3u+4v+12w)^2\le(9+16+144)(u^2+v^2+w^2)=169$, and the expression is at most $13$. Equality needs $(u,v,w)$ proportional to $(3,4,12)$, so $(u,v,w)=\left(\frac3{13},\frac4{13},\frac{12}{13}\right)$: take $\cos x=\frac{12}{13}$, $\sin x=\frac5{13}$, $\cos y=\frac35$, $\sin y=\frac45$. The greatest value is $13$.

__One variable at a time.__ The {{go:A2.17:thm-aux|auxiliary angle}} gives $\lvert3\cos y+4\sin y\rvert\le5$, so the expression is at most $5\lvert\sin x\rvert+12\cos x$. Replacing $x$ by $-x$ if needed, this is $5\sin x+12\cos x\le13$, by the auxiliary angle again. Both routes reach $13$ with the same $x$ and $y$.`
    },
    "rv-pumac09": {
      kind: "review", slug: "2009-pumac-division-b-algebra-2", uses: ["A2.10", "A2.13"],
      answer: "17", prompt: "Enter the value.",
      solution: String.raw`An infinite nested radical is the limit of a recurrence, so it is a fixed point: it satisfies the equation got by putting it back into itself (Section A2.10.8). That equation is a polynomial with rational coefficients, and the question is whether a smaller one exists.

The radicals $a_1=\sqrt3$, $a_{n+1}=\sqrt{3+a_n}$ increase and stay below $3$, and their limit $y$ satisfies $y=\sqrt{3+y}$, so $y^2-y-3=0$ and $y=\frac{1+\sqrt{13}}2$. No polynomial of degree $1$ with rational coefficients vanishes at $y$, because $\sqrt{13}$ is irrational. A monic quadratic with rational coefficients that vanishes at $y$ also vanishes at the {{go:A2.13:thm-conj|conjugate}} $\frac{1-\sqrt{13}}2$, so it is $\left(x-\frac{1+\sqrt{13}}2\right)\left(x-\frac{1-\sqrt{13}}2\right)=x^2-x-3$. Hence $p(x)=x^2-x-3$ and $p(5)=25-5-3=17$.`
    },
    "rv-pumac19b": {
      kind: "review", slug: "2019-pumac-division-b-algebra-2", uses: ["A2.2", "A2.3"],
      answer: "81", prompt: "Enter the value.",
      solution: String.raw`The equation $3^x=27x$ cannot be solved exactly, so the expression must be computable from the equation alone. Taking $\log_3$ of the expression brings both exponents down, and taking $\log_3$ of the equation gives the value of $\log_3x$ that is needed ({{go:A2.3:thm-laws|laws of logarithms}}).

The equation has a solution: $3^x-27x$ is $1$ at $x=0$ and $-24$ at $x=1$. For such an $x$ (necessarily positive, since $3^x>0$),
$$\log_3\frac{3^{3^x}}{x^{27}}=3^x-27\log_3x.$$
Taking $\log_3$ of $3^x=27x$ gives $x=3+\log_3x$, so $\log_3x=x-3$. With $3^x=27x$, the expression is $27x-27(x-3)=81$, whichever solution is taken.`
    },
    "rv-turn": {
      kind: "review", uses: ["A2.21", "A2.20"],
      problem: String.raw`Sequences are defined by $a_0=1$, $b_0=0$ and
$$\begin{gathered}a_{n+1}=a_n-\sqrt3\,b_n,\\b_{n+1}=\sqrt3\,a_n+b_n\end{gathered}$$
for $n\ge0$.
Find $a_{10}$.`,
      answer: "-512", prompt: "Enter the value.",
      solution: String.raw`Two sequences that are mixed linearly at every step are one vector multiplied by a fixed matrix, so the tenth term is a matrix power. This matrix is a rotation followed by a stretch, and powers of a rotation are rotations.

The step is $\begin{pmatrix}a_{n+1}\\b_{n+1}\end{pmatrix}=M\begin{pmatrix}a_n\\b_n\end{pmatrix}$ with
$$\begin{aligned}M&=\begin{pmatrix}1&-\sqrt3\\\sqrt3&1\end{pmatrix}\\&=2\begin{pmatrix}\cos60^\circ&-\sin60^\circ\\\sin60^\circ&\cos60^\circ\end{pmatrix}=2R_{60^\circ}\end{aligned}$$
({{go:A2.21:thm-rot|rotation matrices}}). So $M^{10}=2^{10}R_{600^\circ}=1024R_{240^\circ}$, which sends $(1,0)$ to $1024\left(\cos240^\circ,\sin240^\circ\right)=\left(-512,-512\sqrt3\right)$. Hence $a_{10}=-512$.

__With complex numbers.__ Put $z_n=a_n+b_ni$. The step says $z_{n+1}=\left(1+\sqrt3\,i\right)z_n$, and $1+\sqrt3\,i=2\left(\cos60^\circ+i\sin60^\circ\right)$, so by {{go:A2.20:thm-dm|de Moivre's formula}} $z_{10}=2^{10}\left(\cos600^\circ+i\sin600^\circ\right)=-512-512\sqrt3\,i$.`
    },
    "rv-utah16": {
      kind: "review", slug: "2016-utah-state-math-contest-senior-33", uses: ["A2.20", "A2.6"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Only $z^4$ appears, so the polynomial is a quadratic in $w=z^4$. Each root $w$ then has four fourth roots, a quarter turn apart ({{go:A2.20:thm-roots|roots of a complex number}}), and exactly one of them lies in each quadrant unless one is on an axis.

From $w^2+4w+16=0$, $w=-2\pm2\sqrt3\,i=4\left(\cos120^\circ\pm i\sin120^\circ\right)$, that is, $4$ at the angles $120^\circ$ and $240^\circ$.

- $z^4=4(\cos120^\circ+i\sin120^\circ)$: $z=\sqrt2$ at the angles $30^\circ+90^\circ k$; in the first quadrant, $\sqrt2$ at $30^\circ$.
- $z^4=4(\cos240^\circ+i\sin240^\circ)$: $z=\sqrt2$ at the angles $60^\circ+90^\circ k$; in the first quadrant, $\sqrt2$ at $60^\circ$.

Moduli multiply and arguments add, so the product is $2$ at $90^\circ$, which is $2i$: answer (E).`
    },
    "rv-pumac19": {
      kind: "review", slug: "2019-pumac-division-a-algebra-2", uses: ["A2.8", "A2.6"],
      answer: "35", prompt: "Enter $a+p+q$.",
      solution: String.raw`Composing a quadratic with itself four times gives degree $16$, far too high to solve directly. But this quadratic is a shifted square, $f(x)=(x+2)^2-2$ ({{go:A2.6:thm-forms|vertex form}}), and after the shift by $2$ each composition only squares.

Since $f(x)+2=(x+2)^2$, applying this to $f(x)$ in place of $x$ gives $f(f(x))+2=\left(f(x)+2\right)^2=(x+2)^4$, and in the same way
$$f\bigl(f(f(f(x)))\bigr)+2=(x+2)^{16}.$$
So the equation is $(x+2)^{16}=2$, whose real solutions are $x=-2\pm2^{1/16}$. Their difference is $r=2\cdot2^{1/16}=2^{17/16}$, so $a=2$, $p=17$, $q=16$, and $a+p+q=35$.`
    },
    "rv-umd06": {
      kind: "review", slug: "2006-umd-hsmc-part-i-18", uses: ["A2.18", "A2.5"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`An equation that sets a sine equal to a polynomial cannot be solved, only counted: draw both graphs and count the crossings arch by arch (Section A2.18.3). Both sides are {{go:A2.5:def-parity|odd functions}}, so the negative solutions mirror the positive ones.

__Bound.__ A solution has $\lvert x\rvert=100\lvert\sin x\rvert\le100$.

__The positive solutions.__ For $0<x\le100$ the line $y=\frac x{100}$ lies in $(0,1]$, so there are no solutions where the sine is negative. The arches above the axis are $(2k\pi,(2k+1)\pi)$; the last one inside $(0,100]$ has $k=15$, since $31\pi\approx97.4$ and $32\pi\approx100.5$. On the first arch the line and the sine already meet at the origin, and a line meets an arch at most twice, so there is one more crossing, between the top ($\sin x=1>\frac x{100}$) and the end ($\sin\pi=0<\frac\pi{100}$). On each of the arches $k=1,\dots,15$ the sine is below the line at both ends and above it at the top, so there are exactly two crossings. That makes $1+2\cdot15=31$ positive solutions.

With the $31$ negative ones and $x=0$, there are $63$ solutions: answer (D).`
    },
    "rv-amc04": {
      kind: "review", slug: "2004-amc-12b-17", uses: ["A2.13", "A2.3"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A sum of logarithms of the roots is the logarithm of their product ({{go:A2.3:thm-laws|laws of logarithms}}), and the product of the roots of a polynomial is read from its coefficients ({{go:A2.13:thm-vieta|Vieta's formulas}}).

If the roots are $r$, $s$ and $t$, then $\log_2r+\log_2s+\log_2t=\log_2(rst)=5$, so $rst=32$. For $8x^3+4ax^2+2bx+a$, the product of the roots is $-\frac a8$. So $-\frac a8=32$ and $a=-256$: answer (A). The coefficient $b$ is never needed.`
    },
    "rv-pumac12": {
      kind: "review", slug: "2012-pumac-division-a-algebra-5", uses: ["A2.20", "A2.13"],
      answer: "2015", prompt: "Enter $n$.",
      solution: String.raw`Divisibility by a polynomial with distinct roots is tested at its roots, and the roots of $x^4+x^2+1$ are roots of unity, whose powers depend only on the remainder of the exponent (Section A2.20.4).

__The roots.__ If $\zeta^4+\zeta^2+1=0$, then $y=\zeta^2$ satisfies $y^2+y+1=0$, so $y$ is $\omega$ or $\omega^2$, with $y^3=1$ and $1+y=-y^2$. The four roots are distinct, so $g$ divides $f$ exactly when $f(\zeta)=0$ at each of them (the factor theorem).

__The value at a root.__ Write $f(x)=x^{4n}\left(x^2+1\right)^n-x^{4n}-x^6$. At $\zeta$: $\zeta^{4n}=y^{2n}$, $\zeta^2+1=-y^2$ and $\zeta^6=y^3=1$, so
$$\begin{aligned}f(\zeta)&=y^{2n}\left(-y^2\right)^n-y^{2n}-1\\&=(-1)^ny^{4n}-y^{2n}-1\\&=(-1)^ny^{n}-y^{2n}-1.\end{aligned}$$

__The cases.__ If $n$ is odd, $f(\zeta)=-\left(y^n+y^{2n}+1\right)$, which is $0$ exactly when $3\nmid n$ ({{go:A2.20:thm-cancel|sums of roots of unity}}) and $-3$ when $3\mid n$. If $n$ is even, $f(\zeta)$ is $-1$, $2y$ or $2y^2$ (as $n\equiv0$, $1$, $2\pmod3$, using $-1=y+y^2$), never $0$. So $g$ divides $f$ exactly when $n$ is odd and not a multiple of $3$. The value of $f(\zeta)$ depends only on $y$, so this holds at all four roots at once.

Above $2012$: $2013=3\cdot671$ is a multiple of $3$, $2014$ is even, and $2015$ works. The answer is $2015$.`
    },
    "rv-ahsme91": {
      kind: "review", slug: "1991-ahsme-21", uses: ["A2.8", "A2.15"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`An equation that gives $f$ at an expression in $x$ is solved by inverting that expression: put $s=\frac x{x-1}$ and write $x$ in terms of $s$.

From $s(x-1)=x$ we get $x=\frac s{s-1}$: the map $x\mapsto\frac x{x-1}$ is {{go:A2.8:thm-selfinv|its own inverse}}. As $x$ runs over the numbers other than $0$ and $1$, $s$ runs over the numbers other than $0$ and $1$, and
$$f(s)=\frac1x=\frac{s-1}s=1-\frac1s.$$
For $0<\theta<\frac\pi2$, $\sec^2\theta>1$, so $f\left(\sec^2\theta\right)=1-\cos^2\theta=\sin^2\theta$ by the {{go:A2.15:thm-pyth|Pythagorean identity}}: answer (A).`
    },
    "rv-smt23": {
      kind: "review", slug: "2023-smt-algebra-4", uses: ["A2.6", "A2.3", "A2.10"],
      answer: "1012/2023", prompt: "Enter the value.",
      solution: String.raw`Each equation is a quadratic in $2^x$; the sum of its roots $x$ is the logarithm of a product of values of $2^x$; and $2^N$ is then a product over $k$, which telescopes.

__One equation.__ The equation is $\left(2^x-1\right)^2=\frac1{k^2}$, so $2^x=1\pm\frac1k$. For $k\ge2$ both values are positive, so there are two real roots, $\log_2\left(1+\frac1k\right)$ and $\log_2\left(1-\frac1k\right)$, with sum $\log_2\left(1-\frac1{k^2}\right)$.

__The product.__ So
$$\begin{aligned}2^N&=\prod_{k=2}^{2023}\frac{(k-1)(k+1)}{k^2}\\&=\left(\prod_{k=2}^{2023}\frac{k-1}k\right)\left(\prod_{k=2}^{2023}\frac{k+1}k\right)\\&=\frac1{2023}\cdot\frac{2024}2=\frac{1012}{2023}.\end{aligned}$$`
    },
    "rv-floor": {
      kind: "review", slug: "2012-pumac-division-a-algebra-7", uses: ["A2.7", "A2.9", "A2.10"],
      answer: "2037", prompt: "Enter the last four digits.",
      solution: String.raw`The recurrence adds to $a_n$ the integer nearest $\sqrt{a_n}$, which changes only when $a_n$ passes a square or a number of the form $m^2+m$. Computing a few terms shows a pattern, and induction proves it.

__The pattern.__ Since $a_n$ is an integer, $a_{n+1}=a_n+\left\lfloor\sqrt{a_n}+\frac12\right\rfloor$ ({{go:A2.7:def-floor|floor}}). The terms are $1,2,3,5,7,10,13,17,21,\dots$, which suggests
$$a_{2m}=m^2+1,\qquad a_{2m+1}=m^2+m+1$$
for $m\ge1$.

__The proof__, by {{go:A2.9:thm-induction|induction}} on $m$. It holds for $m=1$: $a_2=2$, $a_3=3$. If $a_{2m}=m^2+1$, then $m^2<m^2+1<m^2+m+\frac14=\left(m+\frac12\right)^2$, so $m<\sqrt{a_{2m}}<m+\frac12$, the floor is $m$, and $a_{2m+1}=m^2+m+1$. Then $\left(m+\frac12\right)^2<m^2+m+1<(m+1)^2$, so $m+\frac12<\sqrt{a_{2m+1}}<m+1$, the floor is $m+1$, and $a_{2m+2}=m^2+2m+2=(m+1)^2+1$.

So $a_{2012}=1006^2+1=1012037$, whose last four digits are $2037$.`
    },
    "rv-ahsme72": {
      kind: "review", slug: "1972-ahsme-29", uses: ["A2.3", "A2.8"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f$ is the logarithm of the ratio $\frac{1+x}{1-x}$, so to {{go:A2.8:def-compose|compose}} it with $g(x)=\frac{3x+x^3}{1+3x^2}$, find what $g$ does to that ratio. The coefficients $1,3,3,1$, split between the numerator and the denominator, are the binomial coefficients of $(1\pm x)^3$.

$$\begin{aligned}1+g(x)&=\frac{1+3x+3x^2+x^3}{1+3x^2}=\frac{(1+x)^3}{1+3x^2},\\1-g(x)&=\frac{(1-x)^3}{1+3x^2}.\end{aligned}$$
So $\frac{1+g(x)}{1-g(x)}=\left(\frac{1+x}{1-x}\right)^3$, which is positive for $-1<x<1$; hence $g(x)$ also lies in $(-1,1)$, and by the {{go:A2.3:thm-laws|laws of logarithms}}
$$f\bigl(g(x)\bigr)=\log\left(\frac{1+x}{1-x}\right)^3=3f(x).$$
Answer (C).`
    },
    "rv-amc20": {
      kind: "review", slug: "2020-amc-12b-17", uses: ["A2.20", "A2.13"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Multiplying a root by $\omega=\frac{-1+i\sqrt3}2$ gives a root, so the roots come in whole orbits $r,\omega r,\omega^2r$; a polynomial with real coefficients also has its nonreal roots in {{go:A2.20:thm-pairs|conjugate pairs}}. Together these leave very little room.

__The roots.__ The constant term is $2020\ne0$, so $0$ is not a root. For $r\ne0$ the numbers $r$, $\omega r$, $\omega^2r$ are distinct, and two orbits would give six distinct roots, too many for degree $5$. So the distinct roots are exactly $r$, $\omega r$, $\omega^2r$, the roots of $x^3=c$ with $c=r^3$. Conjugation must send this set to itself, so $c$ is real, and the roots are $\rho$, $\rho\omega$, $\rho\omega^2$ with $\rho$ the real cube root of $c$.

__The multiplicities.__ $\rho\omega$ and $\rho\omega^2$ are conjugates, so they have the same multiplicity $k$, and $\rho$ has multiplicity $m$ with $m+2k=5$. So $(m,k)$ is $(1,2)$ or $(3,1)$, and the polynomial is
$$\begin{gathered}(x-\rho)\left(x^2+\rho x+\rho^2\right)^2\\\text{or}\quad(x-\rho)^3\left(x^2+\rho x+\rho^2\right).\end{gathered}$$
Each has constant term $-\rho^5$, which must be $2020$, so $\rho=-\sqrt[5]{2020}$ is fixed. There are $2$ polynomials: answer (C).`
    },
    "rv-arml10": {
      kind: "review", slug: "2010-arml-individual-4", uses: ["A2.13", "A2.15"],
      answer: "567/4", prompt: "Enter $T(5)$.",
      solution: String.raw`The roots are given through one angle, and the coefficient of $x^2$ is known, so {{go:A2.13:thm-vieta|Vieta's formula}} for the sum of the roots gives an equation in $\alpha$, which the Pythagorean identities solve.

The sum of the roots is $-1$:
$$\sin^2\alpha+\cos^2\alpha-\csc^2\alpha=-1.$$
Since $\sin^2\alpha+\cos^2\alpha=1$ ({{go:A2.15:thm-pyth|Pythagorean identity}}), $\csc^2\alpha=2$, so $\sin^2\alpha=\frac12$ and $\cos^2\alpha=\frac12$. The roots are $\frac12$, $\frac12$ and $-2$, so
$$\begin{gathered}T(x)=\left(x-\tfrac12\right)^2(x+2),\\T(5)=\frac{81}4\cdot7=\frac{567}4.\end{gathered}$$`
    },
    "rv-smt14": {
      kind: "review", slug: "2014-smt-algebra-5", uses: ["A2.19", "A2.17", "A2.5"],
      answer: "10pi-29", prompt: "Enter the smallest value of $a$.",
      hints: [String.raw`Put $x=0$ to find what $b$ can be. Then compare the equations for $x=1$ and $x=2$.`, String.raw`From $x=1$ and $x=2$, using $\sin2a=2\sin a\cos a$, show that $\cos a=\cos29$.`],
      solution: String.raw`An identity between sines that must hold at infinitely many points: a few well-chosen values of $x$ force equal cosines, and {{go:A2.19:thm-same|equal cosines}} pin $a$ down to two families, $\pm29$ plus multiples of $2\pi$.

__What $b$ can be.__ At $x=0$, $\sin b=\sin0=0$, so $b$ is a multiple of $\pi$, and $\sin(ax+b)=s\sin(ax)$ with $s=1$ if $b$ is an even multiple of $\pi$ and $s=-1$ if odd. So $s\sin(ax)=\sin(29x)$ for every integer $x$.

__A condition on $a$.__ At $x=1$ and $x=2$, using the {{go:A2.17:thm-dbl|double-angle formula}},
$$\begin{gathered}s\sin a=\sin29,\\2s\sin a\cos a=2\sin29\cos29.\end{gathered}$$
Now $\sin29\ne0$, since $29$ is not a multiple of $\pi$, so dividing gives $\cos a=\cos29$, and $a=\pm29+2k\pi$ for an integer $k$.

__The smallest $a$.__ The nonnegative candidates nearest $0$ are $29-8\pi\approx3.87$ and $10\pi-29\approx2.42$. For $a=10\pi-29$ take $b=\pi$: for every integer $x$, $\sin(ax+\pi)=-\sin\bigl(10\pi x-29x\bigr)=-\sin(-29x)=\sin29x$, since $10\pi x$ is a whole number of turns ({{go:A2.5:def-period|period}} $2\pi$). So the smallest value is $10\pi-29$.`
    },
    "rv-umd23": {
      kind: "review", slug: "2023-umd-hsmc-part-i-23", uses: ["A2.16", "A2.17"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Two sides are known and two angles differ by $90^\circ$, so the law of sines (G2.7) gives an equation in one angle, and a {{go:A2.16:thm-red|reduction formula}} turns $\sin(C+90^\circ)$ into $\cos C$. The third angle is then a double angle.

Write $B=C+90^\circ$. The side $AC=2$ is opposite $B$ and $AB=1$ opposite $C$, so
$$\frac2{\sin(C+90^\circ)}=\frac1{\sin C},$$
that is, $\dfrac2{\cos C}=\dfrac1{\sin C}$,
and $\tan C=\frac12$. The third angle is $A=180^\circ-B-C=90^\circ-2C$, so $\sin A=\cos2C$, and by the {{go:A2.17:thm-dbl|double-angle formula}} in terms of the tangent,
$$\cos2C=\frac{1-\tan^2C}{1+\tan^2C}=\frac{3/4}{5/4}=\frac35.$$
The area is $\frac12\cdot AB\cdot AC\cdot\sin A=\frac12\cdot1\cdot2\cdot\frac35=\frac35$: answer (E).`
    },
    "rv-amc19": {
      kind: "review", slug: "2019-amc-12a-23", uses: ["A2.9", "A2.3", "A2.10"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Both {{go:A2.9:def-operation|operations}} are defined through exponents and $\log_7$, so take $\log_7$ of everything: they become multiplication and division of logarithms, and the recurrence becomes a product that telescopes.

Write $L(x)=\log_7x$. Then $L(a\diamondsuit b)=L(a)L(b)$ and $L(a\heartsuit b)=\frac{L(a)}{L(b)}$. So $L(a_3)=\frac{L(3)}{L(2)}$ and, for $n\ge4$,
$$L(a_n)=\frac{L(n)}{L(n-1)}\,L(a_{n-1}).$$
By induction $L(a_n)=\frac{L(n)}{L(2)}$: the factors $\frac{L(4)}{L(3)}\cdot\frac{L(3)}{L(2)}\cdots$ telescope. So
$$\log_7a_{2019}=\frac{\log_72019}{\log_72}=\log_22019$$
by the {{go:A2.3:thm-cob|change of base}}. Since $2^{10}=1024<2019<2048=2^{11}$ and $2019>2^{10.5}\approx1448$, it lies between $10.5$ and $11$, so the nearest integer is $11$: answer (D).`
    },
    "rv-hmmt98": {
      kind: "review", slug: "1998-hmmt-february-algebra-9", uses: ["A2.9", "A2.21"],
      answer: "67/20", prompt: "Enter $f(-2)$.",
      solution: String.raw`The equation relates $f(x)$ and $f\left(\frac1x\right)$, and replacing $x$ by $\frac1x$ swaps them. That gives a second equation, and the two are a {{go:A2.21:thm-sys|linear system}} in the unknowns $f(x)$ and $f\left(\frac1x\right)$.

With $u=f(x)$ and $v=f\left(\frac1x\right)$, the given equation and the one for $\frac1x$ are
$$\frac2xu+3v=x^2,\qquad3u+2xv=\frac1{x^2}.$$
The determinant is $\frac2x\cdot2x-3\cdot3=-5\ne0$, so there is exactly one solution, and
$$u=\frac{x^2\cdot2x-3\cdot\frac1{x^2}}{-5}=\frac{\frac3{x^2}-2x^3}5.$$
Replacing $x$ by $\frac1x$ swaps the two equations, so the unique solution also has $v$ equal to this formula at $\frac1x$; hence the formula, a rational function, does satisfy the given equation. So $f(-2)=\frac{\frac34+16}5=\frac{67}{20}$.`
    },
    "rv-aime25": {
      kind: "review", slug: "2025-aime-ii-4", uses: ["A2.3", "A2.10"],
      answer: "106", prompt: "Enter $m+n$.",
      solution: String.raw`Every factor is a quotient of logarithms of powers of $5$. Bring the exponents down and change every logarithm to base $5$ ({{go:A2.3:thm-cob|change of base}}); each factor splits into two quotients, and each kind {{go:A2.10:thm-telescope|telescopes}}.

Since $\log_k5^{e}=\frac e{\log_5k}$, the $k$th factor is
$$\begin{aligned}&\frac{(k^2-1)/\log_5k}{(k^2-4)/\log_5(k+1)}\\&\quad=\frac{(k-1)(k+1)}{(k-2)(k+2)}\cdot\frac{\log_5(k+1)}{\log_5k}.\end{aligned}$$
Over $k=4,\dots,63$:
$$\begin{gathered}\prod\frac{k-1}{k-2}=\frac{62}2=31,\\\prod\frac{k+1}{k+2}=\frac5{65}=\frac1{13},\\\prod\frac{\log_5(k+1)}{\log_5k}=\frac{\log_564}{\log_54}=3.\end{gathered}$$
The product is $\frac{93}{13}$, and $m+n=106$.`
    },
    "rv-amc10": {
      kind: "review", slug: "2010-amc-12b-24", uses: ["A2.14", "A2.13"],
      answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Each term $\frac1{x-c}$ decreases on each interval of its domain. What does the left side do between two consecutive poles?`, String.raw`On each of the three intervals where the inequality holds, the left end is a pole and the right end is a root of a cubic. The total length is the sum of the roots minus the sum of the poles.`],
      solution: String.raw`A rational inequality is decided by the sign of a rational function between its poles and zeros ({{go:A2.14:thm-points|poles}}). The total length needs only the sum of the endpoints, and the sum of the roots of a polynomial is a coefficient ({{go:A2.13:thm-vieta|Vieta's formulas}}).

Shift by $2010$: with $y=x-2010$ the inequality is $h(y)\ge1$, where $h(y)=\frac1{y+1}+\frac1y+\frac1{y-1}$; lengths do not change.

__Where it holds.__ Each term decreases on each interval of its domain, so $h$ decreases on each of $(-\infty,-1)$, $(-1,0)$, $(0,1)$, $(1,\infty)$. On $(-\infty,-1)$ every term is negative, so $h<1$. On each of the other three intervals $h$ starts near $+\infty$ just right of its pole and ends below $1$ (near $-\infty$, or near $0$ on $(1,\infty)$), so $h\ge1$ exactly on an interval from the pole to the one point where $h=1$. Call these points $p_1\in(-1,0)$, $p_2\in(0,1)$, $p_3\in(1,\infty)$.

__The total length.__ It is $(p_1+1)+(p_2-0)+(p_3-1)=p_1+p_2+p_3$. Clearing denominators in $h(y)=1$,
$$\begin{gathered}y(y-1)+(y+1)(y-1)+y(y+1)=y^3-y,\\y^3-3y^2-y+1=0,\end{gathered}$$
whose three roots are $p_1$, $p_2$, $p_3$. Their sum is $3$: answer (C).`
    },
    "rv-amc24": {
      kind: "review", slug: "2024-amc-12a-23", uses: ["A2.20", "A2.13", "A2.15"],
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`For $\theta$ an odd multiple of $\frac\pi{16}$, $\cos8\theta=0$. Write $\cos8\theta$ as $\cos^8\theta$ times a polynomial in $\tan\theta$, using $(\cos\theta+i\sin\theta)^8$.`, String.raw`The four values $\tan^2\frac{k\pi}{16}$ are the roots of one quartic. The sum asked for is missing two of the six products in $e_2$; what are those two?`],
      solution: String.raw`The squared tangents of the odd multiples of $\frac\pi{16}$ are the roots of one polynomial, which {{go:A2.20:thm-dm|de Moivre's formula}} produces from $\cos8\theta=0$. The sum asked for is almost an elementary symmetric sum of those roots ({{go:A2.13:thm-vieta|Vieta's formulas}}).

__The quartic.__ Let $\theta=\frac{k\pi}{16}$ with $k=1,3,5,7$ and $t=\tan\theta$. Then $8\theta$ is an odd multiple of $\frac\pi2$, so $\cos8\theta=0$. By de Moivre, $\cos8\theta+i\sin8\theta=(\cos\theta+i\sin\theta)^8=\cos^8\theta\,(1+it)^8$, and taking real parts,
$$\begin{aligned}0=\cos8\theta&=\cos^8\theta\,\bigl(1-28t^2+70t^4\\&\qquad-28t^6+t^8\bigr).\end{aligned}$$
So $u=t^2$ satisfies $u^4-28u^3+70u^2-28u+1=0$. The four values $\tan^2\frac{k\pi}{16}$ are distinct, since the tangent increases on $\left(0,\frac\pi2\right)$, so they are its four roots.

__The sum.__ The sum of all six products of two roots is $e_2=70$. The sum asked for leaves out $\tan^2\frac\pi{16}\tan^2\frac{7\pi}{16}$ and $\tan^2\frac{3\pi}{16}\tan^2\frac{5\pi}{16}$, and each of these is $1$, since $\tan\left(\frac\pi2-\theta\right)=\cot\theta$ ({{go:A2.15:thm-co|complementary angles}}). So the sum is $70-2=68$: answer (B).`
    },
    "rv-aime88": {
      kind: "review", slug: "1988-aime-13", uses: ["A2.10", "A2.13", "A2.21"],
      answer: "987", prompt: "Enter $a$.",
      hints: [String.raw`If $\varphi^2=\varphi+1$, show by induction that $\varphi^n=F_n\varphi+F_{n-1}$, with $F_n$ the Fibonacci numbers.`, String.raw`Substitute $\varphi$ and use that $\varphi$ is irrational: you get two linear equations in $a$ and $b$. Their determinant is a famous identity.`],
      solution: String.raw`$x^2-x-1$ has the roots $\varphi=\frac{1+\sqrt5}2$ and $\psi=\frac{1-\sqrt5}2$, so the factor condition means the polynomial vanishes at both (the factor theorem). Powers of $\varphi$ reduce, by $\varphi^2=\varphi+1$, to Fibonacci numbers (Section A2.10.4), and the two conditions that result are a linear system in $a$ and $b$.

__Reducing powers.__ By induction, $\varphi^n=F_n\varphi+F_{n-1}$ for $n\ge1$, where $F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$: if it holds for $n$, then $\varphi^{n+1}=F_n\varphi^2+F_{n-1}\varphi=(F_n+F_{n-1})\varphi+F_n$.

__The system.__ So $a\varphi^{17}+b\varphi^{16}+1=0$ becomes
$$\left(aF_{17}+bF_{16}\right)\varphi+\left(aF_{16}+bF_{15}+1\right)=0.$$
The coefficients are integers and $\varphi$ is irrational, so both are $0$:
$$1597a+987b=0,\qquad987a+610b=-1.$$
The determinant is $F_{17}F_{15}-F_{16}^2=1$ ({{go:A2.21:thm-fib|Cassini's identity}}), so by Cramer's rule $a=\frac{0\cdot610-987\cdot(-1)}1=987$ and $b=\frac{1597\cdot(-1)-0}1=-1597$. These also make the polynomial vanish at $\psi$, since $\psi$ satisfies the same equation $\psi^2=\psi+1$. So $a=987$.`
    }
  }
};
