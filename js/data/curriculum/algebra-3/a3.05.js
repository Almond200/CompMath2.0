// A3.5 · Functional Equations, Iteration and Hidden Symmetry — see curriculum/packets/A3.5.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.5"] = {
  title: "Functional Equations, Iteration and Hidden Symmetry",
  opening: { body: String.raw`Can doing the same shuffle twice exchange just two cards and leave all the others in place? Try four cards. Write $(a\,c\,b\,d)$ for the shuffle sending each letter to the next, the last back to the first. Follow {{ref:fig:shuffle}} twice.

{{fig:shuffle}}

{{item:c1}}

### What you need

Composition and inverses (A2.8.1, A2.8.4), special values (A2.9.4) and shifts (A3.3.5).` },
  sections: {
    "A3.5.1": { body: String.raw`__Builds on__ A2.9.4, A2.8.1.

If $f(-x)=2f(x)+3$, choosing $f(1)$ seems to fix $f(-1)$. But the equation must also hold at $-1$. Two applications give $f(1)=4f(1)+9$, forcing $-3$.

The successive inputs under a map form an __orbit__. On a cycle of length $m$, compose the updates $v\mapsto a_i v+b_i$ in order. The result is affine since composing with $av+b$ replaces $(A,B)$ by $(aA,aB+b)$. Returning requires $(1-A)v=B$. This is sufficient too. Propagate from that value and the last step agrees.

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.5.2": { body: String.raw`__Builds on__ A3.5.1, A2.8.4.

If $g^2=g\circ g$ permutes a finite set, equal images under $g$ would give equal images under $g^2$, proving injectivity. Every output of $g^2$ is an output of $g$, proving surjectivity. Thus $g$ too is a permutation.

:::theorem cycles | Square roots of permutations | permutation square root
A finite permutation has a square root precisely when cycles of each even length occur an even number of times.
:::

__Proof.__ Squaring takes steps of two. On an odd cycle this visits every position. On a cycle of length $2m$ it gives two cycles of length $m$, one for each parity. Hence every even length must come in pairs. Conversely interleave each such pair as in {{ref:fig:shuffle}}. For an odd cycle $C$ of length $m$, use $C^{(m+1)/2}$, whose square is $C^{m+1}=C$. The disjoint constructions combine. $\square$

{{item:e3}}

{{item:e4}}

{{item:c2}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.5.3": { body: String.raw`__Builds on__ A3.5.2.

What goes wrong if we iterate $T(x)=(ax+b)/(cx+d)$ as if it permuted the reals? Assume $ad-bc\ne0$, $c\ne0$. The pole $-d/c$ is absent. Fixed points solve $cx^2+(d-a)x-b=0$. For each root $p$, subtraction gives

$$T(x)-p=\frac{(a-cp)(x-p)}{cx+d}.$$

For distinct real roots $p,q$, division cancels the denominator. The ratio $(x-p)/(x-q)$ is multiplied by $(a-cp)/(a-cq)$ each step. Handle $q$ separately. For a double root $2cp=a-d$, so $cp+d=a-cp$ and

$$\frac1{T(x)-p}=\frac1{x-p}+\frac c{a-cp}.$$

Exclude $p$ from this calculation and keep it as a fixed orbit. For $n$ steps reject the pole and all inputs reaching it before step $n$.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.5.4": { body: String.raw`__Builds on__ A3.5.1, A3.3.5.

If $f(x+1)-f(x)=2x+1$, A3.3.5 found a particular answer $x^2$. The residual repeats every unit. On the integers this is one constant. On the reals every $u\in[0,1)$ starts a separate orbit $u+\mathbb Z$.

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.5.5": { body: String.raw`__Builds on__ A3.5.3, A3.5.4.

Can we prescribe $g$ on half an interval and demand $g(g(x))=x$? On the other half the rule must undo the first one. This turns a construction problem into a test of the two ranges.

{{item:e9}}

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}` },
  },
  close: { body: String.raw`### What this chapter established

An orbit returning to its initial input must also restore its initial value. {{ref:cycles}} makes that requirement constructive.

### Choosing the domain

For a shift choose one representative per class. For a rational iterate trace all earlier poles. For a piecewise inverse compare both ranges.

### Where this goes next

A3.6 asks whether an observed sequence remembers enough of its state to predict the next value.

### Reference cards

[[functional-substitution]] summarizes input choices. [[inverse-function-properties]] records the conditions for undoing a rule.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "How many cards move after these two shuffles?",
      answer: "4",
      solution: "Each goes to the opposite position. All four move, in two separate exchanges."
    },
    "e1": {
      kind: "example",
      problem: String.raw`Compare a fixed point and a pair for $f(-x)=1-f(x)$.`,
      title: "One orbit at a time",
      solution: String.raw`Zero forces $1/2$. Each positive input can have any value, since two updates give the identity. The negative input receives its complement.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Can $f(-x)=f(x)+1$ hold even just for $x=\pm2$?`,
      title: "A failed circuit",
      solution: String.raw`Returning adds two. The equation $0v=2$ fails, so no initial choice works.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`If $f(-x)=3f(x)-4$, find $f(7)$.`,
      answer: "2",
      solution: String.raw`Returning gives $v=9v-16$, hence $2$, realized by the constant function.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`A three-cycle updates by $v\mapsto2v+7$. Find the starting value.`,
      answer: "-7",
      solution: String.raw`One circuit gives $8v+49=v$, hence $-7$.`
    },
    "e3": {
      kind: "example",
      problem: "Can the opening exchange be done?",
      title: "An obstruction",
      solution: "No. Fixed cards supply cycles of length one, and there is exactly one cycle of length two. Adding more fixed cards cannot help."
    },
    "e4": {
      kind: "example",
      problem: String.raw`Count square roots of $(a\,b)(c\,d)$ on four letters.`,
      title: "Counting constructions",
      solution: String.raw`An interleaved four-cycle is necessary. Start at $a$. The third position is $b$, leaving two orders for $c,d$. Both work.`
    },
    "c2": {
      kind: "checkpoint",
      q: "Must a permutation with two even cycles have a square root?",
      choices: ["Always", "Only if those two lengths agree"],
      answer: "B",
      solution: "Pairing counts separately for each length. One two-cycle and one four-cycle cannot be interleaved to give those lengths upon squaring."
    },
    "p3": {
      kind: "practice",
      problem: "Count square roots of a specified three-cycle on three letters.",
      answer: "1",
      solution: "The only possibility is its inverse, whose square works. There is one."
    },
    "p4": {
      kind: "practice",
      problem: "Count roots of three disjoint transpositions on six letters.",
      answer: "0",
      solution: "An odd number of two-cycles is impossible, so zero."
    },
    "e5": {
      kind: "example",
      problem: String.raw`Iterate $T(x)=2x/(x+1)$ from $3$.`,
      title: "Two fixed points",
      solution: String.raw`The fixed points are $0,1$. The ratio $x/(x-1)$ starts at $3/2$ and doubles. Solving for the input gives $x_n=3\cdot2^n/(3\cdot2^n-2)$. Positivity keeps the pole away.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Find the domain of the third iterate of $T(x)=x/(1+x)$.`,
      title: "Earlier poles",
      solution: String.raw`Zero stays zero. For other inputs the reciprocal increases by one. The excluded inputs are $-1,-1/2,-1/3$. Simplifying to $x/(1+3x)$ hides the first two.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`For this last rule find the fourth iterate at $1/2$.`,
      answer: "1/6",
      solution: String.raw`The reciprocal increases from $2$ to $6$, giving $1/6$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`For $T(x)=2x/(x+1)$ find the input that reaches $-1$ in one step.`,
      answer: "-1/3",
      solution: String.raw`Solve $2x=-x-1$ to get $-1/3$, an allowed first input.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Solve $f(n+1)=2f(n)+n$ on the integers with $f(0)=4$.`,
      title: "Both directions",
      solution: String.raw`A linear trial gives $-n-1$. Subtraction leaves a sequence doubling at each step, so $f(n)=5\cdot2^n-n-1$. Halving reconstructs negative indices.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`What if a solution to $f(x+1)=2f(x)-3$ has positive integer period $m$?`,
      title: "When periodicity decides",
      solution: String.raw`Subtract $3$. Returning multiplies the residual by $2^m\ne1$, forcing zero on every orbit. Constant $3$ works.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`For $f(n+1)-f(n)=2n+1$ and $f(0)=5$, find $f(-3)$.`,
      answer: "14",
      solution: String.raw`The residual is $5$, so the value is $14$.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=-f(x)$ and $f$ has period five, find $f(2)$.`,
      answer: "0",
      solution: "Five steps negate and preserve the same value. Only zero works everywhere."
    },
    "e9": {
      kind: "example",
      problem: String.raw`Construct a decreasing involution on $[0,3]$ with $g(0)=3,g(1)=1$, linear on each side of $1$.`,
      title: "Joining two rules",
      solution: String.raw`On $[0,1]$ the endpoints force $3-2x$, covering $[1,3]$. Use its inverse $(3-x)/2$ there. Both give $1$ at the join and each composition returns $x$.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`Why does $g(x)=x/2$ on $[1,3]$ fail as a replacement?`,
      title: "A local rule fails",
      solution: String.raw`It disagrees at the join and even away from it sends $3$ to $3/2$ instead of zero. Thus $g(g(0))\ne0$. Checking only that values stay in the interval misses the error.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`For the constructed involution find $g(5/2)$.`,
      answer: "1/4",
      solution: String.raw`The inverse branch gives $1/4$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`An involution on $[0,5]$ equals $5-4x$ on $[0,1]$. Find $g(4)$.`,
      answer: "1/4",
      solution: String.raw`The given branch covers $[1,5]$. Its inverse agrees at $1$ and sends $4$ to $1/4$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`If $f(-x)=6-f(x)$ find $f(0)$.`,
      answer: "3",
      solution: String.raw`The fixed input gives $2f(0)=6$, hence $3$.`
    },
    "r2": {
      kind: "practice",
      problem: "How many cycles appear on squaring an eight-cycle?",
      answer: "2",
      solution: "Parity splits it into two."
    },
    "r3": {
      kind: "practice",
      problem: "Find the length of the cycle containing a given letter after squaring a nine-cycle.",
      answer: "9",
      solution: "Steps of two visit all nine."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`For $f(x+1)=f(x)+4$, $f(2)=1$, find $f(-1)$.`,
      answer: "-11",
      solution: String.raw`Three steps backwards subtract $12$, giving $-11$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Find the fixed point of $x/(1+x)$.`,
      answer: "0",
      solution: String.raw`Clearing gives $x^2=0$, allowed at zero.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $T(x)=1/(2-x)$ find $T^2(0)$.`,
      answer: "2/3",
      solution: String.raw`The inputs are $0,1/2$, giving $2/3$.`
    },
    "r7": {
      kind: "practice",
      problem: "Count involutions including the identity on three letters.",
      answer: "4",
      solution: String.raw`Either fix all or exchange one pair, giving $1+3=4$.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=3f(x)$ and $f(1/2)=2$, find $f(5/2)$.`,
      answer: "18",
      solution: String.raw`Two steps give $18$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Find $g(6)$ for an involution with $g(7)=6$.`,
      answer: "7",
      solution: String.raw`Applying $g$ again gives $7$.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`How many inputs are excluded from five steps of $x/(1+x)$?`,
      answer: "5",
      solution: String.raw`The negative reciprocals of $1$ through $5$ are exactly the five exclusions.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=4-f(x)$ find $f(100)$ given $f(0)=7$.`,
      answer: "7",
      solution: String.raw`Pairs of steps cancel, so $7$.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $g(x)=3-x$ find $g^{101}(2)$.`,
      answer: "1",
      solution: String.raw`An odd iterate acts once, giving $1$.`
    },
    "h1": {
      kind: "practice",
      slug: "2021-hmmt-february-combinatorics-4",
      answer: "288",
      hints: ["What are the possible return times?"],
      solution: String.raw`The third iterate is the identity, so only fixed points and three-cycles are possible. The residue condition forbids fixed points and forces each three-cycle to contain each class once. Anchor on multiples of three. Assign the other two classes independently in $3!$ ways each and choose either orientation per cycle, giving $288$.`
    },
    "h2": {
      kind: "practice",
      problem: "Count square roots of two disjoint three-cycles on six letters.",
      answer: "4",
      hints: ["Can one cycle account for both?"],
      solution: String.raw`Either square each cycle separately to obtain the two roots on their own supports together, or interleave. Fix the first letter of one cycle and choose any of three from the other to follow. This gives $1+3=4$.`
    },
    "h3": {
      kind: "practice",
      problem: "How many involutions on five letters fix exactly one?",
      answer: "15",
      solution: String.raw`Choose the fixed letter in five ways. The first remaining letter has three possible partners and the last pair is forced. Thus $15$.`
    },
    "h4": {
      kind: "practice",
      problem: "Count square roots of four disjoint transpositions on eight letters.",
      answer: "12",
      hints: ["Which cycles must share a predecessor?"],
      solution: String.raw`Pair the four cycles in three ways and interleave each pair in two ways. The total is $12$.`
    },
    "h5": {
      kind: "practice",
      problem: String.raw`Can a continuous decreasing involution of $[0,1]$ have two distinct fixed points? Prove your answer.`,
      proof: true,
      solution: String.raw`No. For fixed $a<b$, decreasing order gives $a=g(a)\ge g(b)=b$, impossible. Continuity is unnecessary.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Solve for $f(2)$ if $f(x)+2f(-x)=x$ for all real $x$.`,
      answer: "-2",
      solution: String.raw`Subtract twice the reversed equation to get $-3f(x)=3x$. The rule $-x$ works, giving $-2$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`How many real inputs are missing from the domain of $T^3$ for $T(x)=1/(1-x)$?`,
      answer: "2",
      solution: String.raw`The pole is $1$, reached from $0$. No finite input goes to zero, so precisely two are missing even though the simplified third iterate is the identity.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
