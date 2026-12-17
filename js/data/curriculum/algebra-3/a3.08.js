// A3.8 · Advanced Trigonometric Algebra — see curriculum/packets/A3.8.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.8"] = {
  title: "Advanced Trigonometric Algebra",
  opening: { body: String.raw`How can a degree-five equation in $\cos x$ yield ten different angles? Move a horizontal level from the middle of {{ref:fig:levels}} to its top.

{{fig:levels}}

{{item:c1}}

### What you need

Addition formulas (A2.16.4), multiple angles (A2.17.1), counting preimages (A3.1.1) and multiplicity (A3.3.2).` },
  sections: {
    "A3.8.1": { body: String.raw`__Builds on__ A2.17.1, A2.16.4, A3.1.1.

Write $u=\cos x$. The double-angle expression is $2u^2-1$. What happens at the next frequency? Adding the formulas for $\cos((n+1)x)$ and $\cos((n-1)x)$ gives twice $\cos x\cos(nx)$.

:::theorem cheb | Chebyshev polynomials | Chebyshev polynomial
Define $T_0=1,T_1=u$ and $T_{n+1}=2uT_n-T_{n-1}$. Then $T_n(\cos x)=\cos(nx)$ and $T_m(T_n(u))=T_{mn}(u)$.
:::

__Proof.__ Induction using the addition identity gives the first equality. Composition gives the second throughout $[-1,1]$, hence everywhere by polynomial identity. The recurrence raises the degree by one and doubles the leading coefficient at each step from $T_1$. Thus $T_n$ has degree $n$ and leading coefficient $2^{n-1}$ for $n\ge1$. $\square$

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.8.2": { body: String.raw`__Builds on__ A3.8.1, A2.19.3.

In $\cos5x=\cos3x$ subtraction gives $-2\sin4x\sin x=0$. All zeros of the second factor already occur in the first. On $[0,2\pi)$ count eight, on $[0,2\pi]$ nine.

{{item:e3}}

{{item:e4}}

{{fig:middle}}

### How large is the cancellation?

The mean of the middle cosines is half a difference of sines. For $0<t<\pi/2$, compare the three areas in {{ref:fig:sector}}. Doubling them gives $\sin t<t<\tan t$.

{{fig:sector}}

Also $\sin t\ge2t/\pi$. Indeed the average of $\sin(a-h)$ and $\sin(a+h)$ is $\sin a\cos h\le\sin a$ on the interval. Bisecting repeatedly puts sine above the chord joining the endpoints at every dyadic fraction of the interval, and continuity fills the gaps. Thus the absolute mean, by sum-to-product, is

$$\cos\frac{\pi m}{2(m^2-1)}\sin\frac{\pi}{2(m^2-1)}.$$

The cosine exceeds $1/2$ since its argument is less than $\pi/3$. The sine bounds put this expression strictly between $1/(2m^2)$ and $2/m^2$.

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.8.3": { body: String.raw`__Builds on__ A3.1.2, A2.17.2, N2.7.4.

In N2.7.4 a line through $B=(-1,0)$ gave the rational parameter on a circle. In {{ref:fig:slope}} its slope is $t=\sin\theta/(1+\cos\theta)=\tan(\theta/2)$ by A2.17.2.

{{fig:slope}}

Substitute $y=t(1+x)$ into $x^2+y^2=1$ and divide out $x+1$. The remaining point is $((1-t^2)/(1+t^2),2t/(1+t^2))$. Recover $\theta=2\arctan t$ modulo $2\pi$. The point $B$ needs a separate check.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.8.4": { body: String.raw`__Builds on__ A3.8.1, A2.17.5.

If a cosine occurs twice among $n$ equally spaced samples, should its factor occur twice? Each interior sample is a local maximum of $T_n$ at height one on $[-1,1]$. Thus its multiplicity is at least two. Angles zero and, for even $n$, $\pi$ give singletons. This accounts for all $n$ degrees.

$$T_n(u)-1=2^{n-1}\prod_{j=0}^{n-1}\left(u-\cos\frac{2\pi j}n\right).$$

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.8.5": { body: String.raw`__Builds on__ A3.8.3, A3.4.2.

Can the best bound survive a deleted angle? On $0\le\theta\le\pi/2$ the parameter in {{ref:fig:slope}} runs from zero to one. Look for a supporting line $3\cos\theta+4\sin\theta=M$. Clearing $1+t^2$ leaves $(M+3)t^2-8t+M-3$. Interior contact requires $64=4(M^2-9)$, hence the positive candidate is five.

{{item:e9}}

{{item:e10}}

{{item:c2}}

### Practice

{{item:p9}}

{{item:p10}}` },
  },
  close: { body: String.raw`### What this chapter established

{{ref:cheb}} encodes frequency by degree. A repeated cosine contributes twice to a product even if the corresponding equation asks for one distinct value.

### Choosing an interval

Count common angles once, keep endpoint conventions and test the pole of a rational parameter separately.

### Where this goes next

A3.9 reverses a product over roots of unity. A3.10 uses the middle-root estimate.

### Reference cards

[[product-sum]] converts the middle pair. [[half-angle-tangent-identity]] records the rational substitution.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`Count solutions of $\cos 5x=0$ on $[0,2\pi)$.`,
      answer: "10",
      solution: "There are five turns and two zeros per turn, hence ten."
    },
    "e1": {
      kind: "example",
      problem: String.raw`Compare the levels $0$ and $1$ in {{ref:fig:levels}}.`,
      title: "What degree counts",
      solution: String.raw`At zero the ten angles form five pairs $x,2\pi-x$. At one the five angles give three cosines since zero stands alone. At minus one the unpaired angle is $\pi$. The two interior cosines at each extreme give double roots since $T_5$ stays between the extremes and degree leaves room for no higher multiplicity.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Find $T_4$ without building $T_3$.`,
      title: "Doubling twice",
      solution: String.raw`Composition gives $2(2u^2-1)^2-1=8u^4-8u^2+1$. This is shorter than two recurrence steps.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Find the leading coefficient of $T_7$.`,
      answer: "64",
      solution: String.raw`Six doublings give $64$.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`How many distinct roots has $T_6(u)=1$?`,
      answer: "4",
      solution: String.raw`Six samples include two singletons $0,\pi$ as angles and two other pairs, giving four cosines.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`Count $\cos10x=\cos6x$ on $[0,3\pi/4)$.`,
      title: "A partial period",
      solution: String.raw`Put $y=2x$. On $[0,3\pi/2)$ take multiples of $\pi/4$ from zero through $5\pi/4$, giving six. Doubling a full-period count ignores the cutoff.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`Where are the middle two roots of $T_m(u)=u$ for $m=2^N$, $N\ge2$?`,
      title: "Two interleaved families",
      solution: String.raw`Write $u=\cos x$, $0\le x\le\pi$. The two families are $2\pi j/(m\pm1)$. Since the denominators are coprime they share only zero. They give $m$ distinct roots by counting, exhausting the degree. See {{ref:fig:middle}}.

Put $m=4h$. Below $\pi/2$ the larger denominator allows $j=0$ through $h$, the smaller through $h-1$, giving $2h$ distinct angles. Comparing the last fractions below and first above gives the middle angles $\pi/2-\pi/(2(m+1))$ and $\pi/2+\pi/(2(m-1))$, both with $j=h$. Cosine reverses their order.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Count solutions of $\cos7x=\cos x$ on $[0,2\pi)$.`,
      answer: "12",
      solution: String.raw`The factors $\sin4x,\sin3x$ give eight and six zeros with two shared, hence twelve.`
    },
    "p4": {
      kind: "practice",
      problem: String.raw`Count roots of $T_8(u)=u$ strictly above zero.`,
      answer: "4",
      solution: String.raw`The angle count gives four below $\pi/2$, hence four positive roots.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`Parametrize $\pi/2\le\theta\le3\pi/2$.`,
      title: "Two intervals",
      solution: String.raw`Split at $\pi$. Finite slopes lie in $[1,\infty)$ or $(-\infty,-1]$. Include $B$ separately. Joining the endpoints by $[-1,1]$ would select the opposite half.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Solve $\sin\theta=1+\cos\theta$ on that arc.`,
      title: "A missing solution",
      solution: String.raw`Substitution gives $2t=2$, hence $\theta=\pi/2$. The omitted angle $\pi$ also works. Dividing by $1+\cos\theta$ alone loses it.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`For $t=2$ find $\cos\theta$.`,
      answer: "-3/5",
      solution: String.raw`The formula gives $-3/5$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`For $\sin\theta=-4/5,\cos\theta=-3/5$ find $t$.`,
      answer: "-2",
      solution: String.raw`The slope is $(-4/5)/(2/5)=-2$.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Multiply $2-\cos(2\pi j/3)$ for $0\le j<3$.`,
      title: "One evaluation",
      solution: String.raw`Evaluate at two. The product is $(4\cdot8-6-1)/4=25/4$, with the repeated cosine counted twice.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`Multiply $\cos x\cos2x\cos4x$.`,
      title: "When telescoping wins",
      solution: String.raw`The angles double instead of advancing evenly. Repeated double angles give $\sin8x/(8\sin x)$ if $\sin x\ne0$. For $x=k\pi$ the original product is $(-1)^k$.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Find the analogous four-sample product at $u=2$.`,
      answer: "12",
      solution: String.raw`The samples are $1,0,-1,0$, giving $12$.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`Find the number of double roots of $T_9-1$.`,
      answer: "4",
      solution: "The eight nonzero angles pair into four interior values."
    },
    "e9": {
      kind: "example",
      problem: "Prove and attain the bound.",
      title: "Recovering equality",
      solution: String.raw`At five the gap numerator is $2(2t-1)^2$. Thus $t=1/2$ attains five at $\theta=2\arctan(1/2)$. The point in {{ref:fig:slope}} is exactly this one.`
    },
    "e10": {
      kind: "example",
      problem: "Remove the equality angle. Is there still a maximum?",
      title: "An attainable limit?",
      solution: String.raw`No other parameter makes the square vanish. Taking $t=1/2+1/n$ for $n\ge3$ makes the gap at most $8/n^2$. Five is the supremum only.`
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`If the parameter is restricted to $[0,1/4]$, is the bound five sharp?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`The equality value is excluded with a positive gap since $|2t-1|\ge1/2$. The unrestricted bound still holds but cannot be approached.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find $3\cos\theta+4\sin\theta$ at $t=1$.`,
      answer: "4",
      solution: "This is the right angle, giving four."
    },
    "p10": {
      kind: "practice",
      problem: String.raw`For $0\le\theta\le\pi/2$ maximize $4\cos\theta+3\sin\theta$.`,
      answer: "5",
      solution: String.raw`The gap from five has numerator $(3t-1)^2$, attained at $1/3$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Find $T_3(2)$.`,
      answer: "26",
      solution: String.raw`The recurrence gives $4(8)-6=26$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Find the degree of $T_3(T_7(u))$.`,
      answer: "21",
      solution: String.raw`Composition multiplies degrees, giving $21$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count solutions of $\cos4x=1$ on $[0,2\pi]$.`,
      answer: "5",
      solution: String.raw`Multiples of $\pi/2$ include both ends, giving five.`
    },
    "r4": {
      kind: "practice",
      problem: String.raw`For $t=-3$ find $\sin\theta$.`,
      answer: "-3/5",
      solution: String.raw`The formula gives $-6/10=-3/5$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Find the leading coefficient of $T_{10}$.`,
      answer: "512",
      solution: String.raw`It is $2^9=512$.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Count distinct real roots of $T_5+1$.`,
      answer: "3",
      solution: "One endpoint and two paired values give three."
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Compute $T_{12}(1/2)$.`,
      answer: "1",
      solution: String.raw`The angle is $\pi/3$, giving $\cos4\pi=1$.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find $\cos(\pi/8)\cos(\pi/4)$.`,
      answer: "sqrt(2+sqrt(2))*sqrt(2)/4",
      solution: String.raw`Double twice to get $1/(4\sin(\pi/8))$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Find $\cos(2\arctan 3)$.`,
      answer: "-4/5",
      solution: String.raw`The parameter gives $-8/10=-4/5$.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Count solutions of $\cos3x=\cos x$ on $[0,\pi]$.`,
      answer: "3",
      solution: String.raw`The multiples of $\pi/2$ include all three solutions.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find $T_{100}(0)$.`,
      answer: "1",
      solution: String.raw`The angle $\pi/2$ gives $\cos50\pi=1$.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the largest $\sin x+\cos x$ for real $x$.`,
      answer: "sqrt(2)",
      solution: String.raw`Cauchy gives $\sqrt2$ at $\pi/4$.`
    },
    "h1": {
      kind: "practice",
      problem: String.raw`Sum the distinct roots of $T_5(u)=1$.`,
      answer: "1/2",
      hints: ["Which factors should occur just once?"],
      solution: String.raw`Expansion gives $(u-1)(4u^2+2u-1)^2=0$. The distinct sum is $1-1/2=1/2$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`Count solutions of $\cos9x=\cos5x$ on $[0,\pi)$.`,
      answer: "8",
      hints: ["Which families overlap?"],
      solution: String.raw`The factors $\sin7x,\sin2x$ give seven and two zeros sharing zero, so eight.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`Find the product of $2-\cos(2\pi j/5)$ over $1\le j\le4$.`,
      answer: "361/16",
      hints: ["What does adding the missing index cost?"],
      solution: String.raw`The omitted factor is one. Evaluate $(T_5(2)-1)/16=361/16$.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the minimum of $3\cos x+4\sin x$ on $[0,\pi/2]$.`,
      answer: "3",
      solution: String.raw`Subtracting three leaves numerator $2t(4-3t)\ge0$, zero at $t=0$. The minimum is three.`
    },
    "h5": {
      kind: "practice",
      problem: String.raw`Show that $T_4(x)-1$ has a zero without a sign change and identify it.`,
      proof: true,
      solution: String.raw`Expansion gives $8x^2(x-1)(x+1)$. Only zero has even multiplicity. The sign is negative on either side near zero.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the product of $\cos(2\pi j/5)$ for $0\le j<5$.`,
      answer: "1/16",
      solution: String.raw`The constant coefficient of $T_5-1$ is $-1$, so the product is $1/16$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Find the number of real solutions of $T_2(T_2(x))=x$.`,
      answer: "4",
      solution: String.raw`The middle-root construction with $m=4$ gives four distinct solutions.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
