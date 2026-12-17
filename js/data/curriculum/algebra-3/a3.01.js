// A3.1 · Strategic Substitutions and Hidden Variables — see curriculum/packets/A3.1.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.1"] = {
  title: "Strategic Substitutions and Hidden Variables",
  opening: { body: String.raw`A2.21 ended with powers of $x$ and $1/x$. Once we knew $u=x+1/x$, we could find $x^2+1/x^2=u^2-2$. Could we go backwards just as easily?

Two dials each replace their input by the sum of that number and its reciprocal. The second takes the first one's reading. Start with $x=2$ and work through {{ref:fig:dials}}. Could a third starting number give the same final reading as $2$ and $1/2$?

{{fig:dials}}

{{item:c1}}

### What you need

Quadratic roots and ranges (A2.6.2), transformations of roots (A2.13.2) and restrictions on rational expressions (A2.14.1).` },
  sections: {
    "A3.1.1": { body: String.raw`__Builds on__ A2.6.2, A2.13.2.

Try running the dials backwards. The predecessors of $29/10$ are $5/2$ and $2/5$. Can the first dial ever read $2/5$?

:::theorem lifts | Counting real preimages | preimage
A __preimage__ of $u$ is an input giving $u$. For $x\ne0$, the rule $x+a/x=u$ has two, one or no real inputs according as $u^2-4a$ is positive, zero or negative, provided $a\ne0$.
:::

__Proof.__ Multiplication by $x$ gives $x^2-ux+a=0$. The product of the roots is $a$, so neither is zero. If $a<0$ the signs are opposite. If $a=0$ the original rule is the identity with zero missing. $\square$

{{item:e1}}

{{item:c2}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.1.2": { body: String.raw`__Builds on__ A3.1.1, A2.14.1.

What prevents $\sqrt{x+5}-\sqrt{x}$ from equalling $3$? Multiplying by the conjugate tells us the sum would have to be $5/3$, smaller than the difference.

For $h>0$ put $d=\sqrt{x+h}-\sqrt x$. Then $d>0$ and $2\sqrt x=h/d-d$. Thus $0<d\le\sqrt h$. Conversely in that interval $(h/d\pm d)/2$ are both nonnegative and their squares differ by $h$. Squaring the smaller gives the unique $x$. Zero is never attained.

{{item:e3}}

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.1.3": { body: String.raw`__Builds on__ A3.1.1, A2.6.4.

What does $y/x$ tell us about $x^2+y^2=25$? It determines $x^2$, but the simultaneous reversal of signs survives. First set $x=0$ in both equations to recover any missing pairs.

For nonzero right sides $A,B$, suppose homogeneous forms of degrees $2,3$ give $x^2F(1,t)=A$, $x^3G(1,t)=B$ with $t=y/x$. Neither factor vanishes. Write $U=A/F(1,t)$ and $V=B/G(1,t)$. Necessarily $U>0$ and $U^3=V^2$. Conversely $x=V/U$ then has square $U$ and cube $V$. If the second degree is four, the condition becomes $V=U^2$, and both signs survive.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.1.4": { body: String.raw`__Builds on__ A3.1.2, A2.3.3.

Replacing $2^x$ by $u$ and $2^{-x}$ by $v$ makes $u+v=5$ linear. Are all positive pairs on it possible? Their product must also be $1$. Conversely $uv=1$ and $u>0$ suffice, by $x=\log_2 u$.

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.1.5": { body: String.raw`__Builds on__ A3.1.3, A3.1.4.

Two inputs give $x+1/x=5$. Can we know $x^2$? Their squares differ, yet the sum of the squares is fixed. Distinguish a quantity constant on each group of inputs from a total over the group.

{{item:e9}}

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}` },
    "A3.1.6": { body: String.raw`__Builds on__ A3.1.5, A2.13.4.

Which pairing of $x+1,x+2,x+4,x+5$ gives two products differing by a constant? Their linear coefficients must agree. Thus the shifts in each pair must have the same sum, or equivalently the same midpoint. For ordered shifts only the outside and inside pairs can work unless ties make the pairings identical.

{{item:e11}}

{{item:e12}}

### Practice

{{item:p11}}

{{item:p12}}` },
  },
  close: { body: String.raw`### What this chapter established

Every substitution needs a return rule. For a composition, add the counts over distinct intermediate readings.

### Choosing a substitution

If the target survives the substitution, compute it directly. For a count, check signs, double roots and every value omitted by division.

### Where this goes next

A3.2 asks what a symmetric description forgets about order.

### Reference cards

[[vietas-quadratic]] gives the sum and product within a pair. [[quadratic-root-location]] helps decide which pairs survive.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`What does the second dial read for $x=2$?`,
      answer: "29/10",
      solution: String.raw`The first reads $5/2$, so the second reads $5/2+2/5=29/10$.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Count the inputs for every final reading $t$ of the identical dials.`,
      title: "Two inversions",
      solution: String.raw`Both rules are odd, so take $t\ge0$. We need $u\ge2$. For $t<2$ there is no real predecessor. Otherwise the smaller predecessor is at most $1$ since their product is $1$. The larger reaches $2$ at $t=5/2$ and increases thereafter by the quadratic formula. Thus below, at and above $|t|=5/2$ the counts are $0,1,2$.`
    },
    "c2": {
      kind: "checkpoint",
      q: "If two different intermediate values have two and three predecessors respectively, how many original inputs work?",
      choices: [String.raw`$6$`, String.raw`$5$`, String.raw`Possibly fewer than $5$`],
      answer: "B",
      solution: "A single input has only one intermediate value. Add the two disjoint counts. Multiplication would give every first choice three further choices."
    },
    "e2": {
      kind: "example",
      problem: String.raw`Change just the second rule to $u+9/u$. How many inputs give each $t$?`,
      title: "Two different thresholds",
      solution: String.raw`For $t\ge0$ the outer quadratic first has a root at $t=6$, a double $u=3$ giving two inputs. Above $6$ its larger root increases and the smaller decreases since their product stays $9$. The smaller hits $2$ when $t=2+9/2=13/2$. Equivalently, substituting $2$ in $u^2-tu+9$ gives $13-2t$, negative exactly when $2$ lies between the roots.

Thus for $|t|<6$, $=6$, between $6$ and $13/2$, at $13/2$, and beyond, the counts are $0,2,4,3,2$. At the second boundary the inner double root contributes once. Expanding to a quartic would hide which step caused the repetition.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`How many real $x$ give $x-4/x=-3$?`,
      answer: "2",
      solution: String.raw`The product is negative, so the two roots $1,-4$ both work.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Take $u=x+4/x$. How many $x$ give $u+25/u=41/4$?`,
      answer: "3",
      solution: String.raw`The outer roots are $4,25/4$. One is the inner threshold and the other is beyond it, giving $1+2=3$.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`Recover $x$ when $h=7,d=1$.`,
      title: "Recovering both radicals",
      solution: String.raw`The sum is $7$. Half the sum minus half the difference gives $\sqrt x=3$, hence $x=9$. Squaring twice would require a sign check.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`What changes for $h=-4$?`,
      title: "Changing the order",
      solution: String.raw`Set $y=x-4\ge0$. The difference is the negative of $\sqrt{y+4}-\sqrt y$, so its image is $[-2,0)$. The left endpoint occurs at $x=4$.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Find $x$ if $\sqrt{x+12}-\sqrt x=2$.`,
      answer: "4",
      solution: String.raw`The radicals have sum $6$ and difference $2$, so the smaller is $2$ and $x=4$.`
    },
    "p4": {
      kind: "practice",
      problem: String.raw`How many integer differences occur for real $x$ in $\sqrt{x-30}-\sqrt x$?`,
      answer: "5",
      solution: String.raw`The range is $[-\sqrt{30},0)$, giving $-5$ through $-1$.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`Solve $x^2+y^2=5$, $x(x^2+y^2)=10$.`,
      title: "Recovering scale first",
      solution: String.raw`Division immediately fixes $x=2$, then $y=\pm1$. The general compatibility test works, but the common factor saves the cubing.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Replace the second equation by $x^2(x^2+y^2)=20$.`,
      title: "An even constraint",
      solution: String.raw`Now $x^2=4$, so both signs of $2$ combine with both signs of $1$. All four satisfy both equations.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`How many real pairs have $x^2+y^2=9$ and $xy^2=0$?`,
      answer: "4",
      solution: String.raw`One coordinate vanishes and the other is $\pm3$. Dividing by $x$ would lose half the four pairs.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`Find the sum of $x$ over real pairs with $x^2+y^2=10$ and $y^2=9x^2$, $xy>0$.`,
      answer: "0",
      solution: String.raw`The ratio must be $3$, so $x=\pm1$. Both signs work and cancel.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Count solutions of $3^x+3^{-x}=4$ for $x\ge0$.`,
      title: "A restricted exponent",
      solution: String.raw`The two positive roots of $u^2-4u+1=0$ straddle $1$. Only $2+\sqrt3$ is at least $1$, and gives one logarithm.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`Use $(x-1)^2$ in place of $3^x$, allowing all real $x$.`,
      title: "A shifted square",
      solution: String.raw`Both positive roots now work. Each permits two signs for $x-1$, giving four inputs. Taking only the principal square root would halve the answer.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Count solutions of $4^x+4^{-x}=2$.`,
      answer: "1",
      solution: String.raw`The two candidates coincide at $1$ and $x=0$ is unique.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`For $x>0$, find the sum of the solutions of $2^{2x}+8=6\cdot2^x$.`,
      answer: "3",
      solution: String.raw`The quadratic in $2^x$ has roots $2,4$. The exponents are $1,2$, with sum $3$.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`Sum the distinct real $x$ with $u=x+1/x$ and $(u-2)(u-4)=0$.`,
      title: "A repeated input",
      solution: String.raw`The root $2$ contributes only $1$. The two inputs for $4$ sum to $4$ by Vieta. The total is $5$. Adding both quadratic root sums would count $1$ twice.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`How many positive inputs give $u^2=16$?`,
      title: "A sign-sensitive count",
      solution: String.raw`For either sign the product is $1$, so the two inputs have the sign of their sum. Only $u=4$ contributes, giving two.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Sum the distinct inputs for $u^2-3u-10=0$, $u=x+1/x$.`,
      answer: "4",
      solution: String.raw`The readings $5,-2$ contribute $5,-1$, giving $4$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Sum the squares of distinct inputs for $u^2-3u-10=0$, $u=x+1/x$.`,
      answer: "24",
      solution: String.raw`The pair contributes $5^2-2=23$ and the singleton $1$, giving $24$.`
    },
    "e11": {
      kind: "example",
      problem: String.raw`Solve $(x+1)(x+2)(x+4)(x+5)=40$ over the reals.`,
      title: "Centering four factors",
      solution: String.raw`With $u=(x+3)^2$ we need $(u-4)(u-1)=40$, giving $u=9,-4$. Only $9$ works, with $x=0,-6$.`
    },
    "e12": {
      kind: "example",
      problem: String.raw`Can the same pairing solve the zero-product equation if $5$ becomes $6$?`,
      title: "A broken symmetry",
      solution: String.raw`The sums $7,6$ differ. Eliminating $x$ through a square would require a sign choice. Here the original factors already give $-1,-2,-4,-6$.`
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Sum the real roots of $(x^2-1)(x^2-9)=0$.`,
      answer: "0",
      solution: "The four roots form opposite pairs, with total zero."
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Count integer roots of $(x^2-1)(x^2-9)=-7$.`,
      answer: "0",
      solution: String.raw`The reduced roots are $2,8$. Neither is a square of an integer, so none work.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Find the least positive value of $x+16/x$ for $x>0$.`,
      answer: "8",
      solution: String.raw`The discriminant requires $u\ge8$, attained at $4$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Solve $\sqrt{x+9}-\sqrt x=1$.`,
      answer: "16",
      solution: String.raw`The radicals sum to $9$, hence $x=4^2=16$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count real solutions to $x+0/x=0$.`,
      answer: "0",
      solution: "Zero is excluded, leaving none."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`How many real pairs satisfy $x^2+y^2=2$ and $x^2=y^2$?`,
      answer: "4",
      solution: String.raw`Each coordinate is independently $\pm1$, giving four.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Consider all solutions of $5^x+5^{-x}=7$. Enter the product of the corresponding $5^x$ values.`,
      answer: "1",
      solution: String.raw`The powers are the two positive roots of $u^2-7u+1$, with product $1$.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Count positive roots of $x^4-7x^2+1=0$.`,
      answer: "2",
      solution: String.raw`Dividing by $x^2$ gives $(x+1/x)^2=9$. Only $3$ gives positive inputs, two of them.`
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Sum the distinct roots of $((x-3)^2-1)(x-3)=0$.`,
      answer: "9",
      solution: String.raw`The roots $2,3,4$ sum to $9$.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the greatest integer in the image of $\sqrt{x+17}-\sqrt x$.`,
      answer: "4",
      solution: String.raw`The image ends at $\sqrt{17}$ and contains $4$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`For $x-1/x=2$, sum $x^3$ over both inputs.`,
      answer: "14",
      solution: String.raw`The sum is $2^3-3(-1)2=14$.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`How many real $x$ give $(x-2)^2+4/(x-2)^2=5$?`,
      answer: "4",
      solution: String.raw`The squares $1,4$ each give two, hence four.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the common midpoint of the shifts $-7,-3,9,13$ paired to give constant difference.`,
      answer: "3",
      solution: String.raw`The outer and inner sums are both $6$, hence midpoint $3$.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the number of integer roots of $x^4-10x^2+9=0$.`,
      answer: "4",
      solution: String.raw`The squares $1,9$ both work, giving four roots.`
    },
    "h1": {
      kind: "practice",
      slug: "2025-smt-algebra-4",
      answer: "-20",
      hints: ["How far apart are the four zeros on the left?"],
      solution: String.raw`The four shifts are $4,12,8,16$. Center at $10$ to get $(u-36)(u-4)$ for $u=(x+10)^2$. The right side exceeds $144$, so the quadratic has opposite-sign roots. The positive one gives two simple real roots centered at $-10$, with sum $-20$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For $u=x+4/x$, how many distinct inputs solve $u^2-10u+24=0$?`,
      answer: "3",
      solution: String.raw`The readings $4,6$ contribute one and two, hence three.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For what positive $b$ does $u+ b/u=10$ with $u=x+1/x$ give exactly three real inputs?`,
      answer: "16",
      hints: ["Which step could give an odd count?"],
      solution: String.raw`There must be one double inner root. Its reading is $2$ since both readings are positive. Then the other is $8$ and $b=16$, which works.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the sum of all distinct real roots of $(x^2-4x+1)^2=4x^2$.`,
      answer: "7",
      solution: String.raw`The two quadratics give readings $6,2$, hence total $6+1=7$.`
    },
    "h5": {
      kind: "practice",
      problem: String.raw`How many real $x$ have $u=\sqrt{x+9}-\sqrt x$ and $u^2+4/u^2=5$?`,
      answer: "2",
      solution: String.raw`Only positive $u$ count, and $u=1,2$ both lie in $(0,3]$. Each gives one input, hence two.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the sum of the fourth powers of the real solutions of $x^2-3x+1=0$.`,
      answer: "47",
      solution: String.raw`The squares sum to $7$ and multiply to $1$, so the answer is $49-2=47$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`How many integers $n$ satisfy $n(n+1)(n+5)(n+6)=84$?`,
      answer: "2",
      solution: String.raw`With $v=n(n+6)$ this is $v(v+5)=84$, so $v=7,-12$. Only $7$ is at least $-9$ and it gives $1,-7$, hence two.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
