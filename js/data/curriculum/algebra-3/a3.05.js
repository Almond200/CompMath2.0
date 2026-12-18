// A3.5 · Functional Equations, Iteration and Hidden Symmetry — see curriculum/packets/A3.5.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.5"] = {
  title: "Functional Equations, Iteration and Hidden Symmetry",
  opening: { body: String.raw`A magician promises to perform exactly the same shuffle twice. At the end the top two cards will have exchanged places, and every other card will be back where it started. Is the promise possible? Would a larger pack help?

Label four positions $a,b,c,d$. Write $(a\,c\,b\,d)$ for the rule sending each letter to the next and the last back to the first. Follow one letter through two applications of the rule in {{ref:fig:shuffle}}. Then follow the other letters.

{{fig:shuffle}}

{{item:c1}}

Our experiment makes the exchange we wanted and a second exchange we did not ask for. Try to remove that extra exchange without disturbing the first. The obstruction will turn out to be a property of the lengths of the cycles.

A functional equation has a similar feature. A formula can tell us what to write at the next input. If that input has already been visited, the two instructions have to agree. If it has never been visited, we may still need to know whether we will return to it.

### What you need

Composition and inverses (A2.8.1, A2.8.4), special values (A2.9.4) and shifts (A3.3.5).` },
  sections: {
    "A3.5.1": { body: String.raw`__Builds on__ A2.9.4, A2.8.1.

Suppose $f(-x)=2f(x)+3$ for all real $x$. Start with $f(1)=v$. The equation at $1$ tells us $f(-1)=2v+3$. At $-1$ it tells us $v=2(2v+3)+3$. Thus $v=-3$. The same argument works for every pair $x,-x$, and at $0$ the equation $f(0)=2f(0)+3$ gives the same answer. The constant function $-3$ satisfies the original relation.

__Two rules are operating.__ One sends the input $x$ to $-x$. The other sends the value $v$ to $2v+3$. The successive inputs form an __orbit__. We have to follow the second rule only as long as it takes the first to return.

{{item:circuit}}

__One circuit.__ Suppose $x_0,\ldots,x_{m-1}$ are distinct and $x_m=x_0$. At step $i$ let the update be $v\mapsto a_i v+b_i$. If the value so far is $Av+B$, the new one is $(a_iA)v+(a_iB+b_i)$. Start at $A=1,B=0$. At the end of the circuit we require
$$(1-A)v=B.$$
If $A\ne1$ there is one possible seed. If $A=1$ a nonzero $B$ is impossible, and $B=0$ leaves every seed free. These conditions suffice because all intermediate points are distinct and the last equation was exactly the return test.

{{item:e1}}

{{item:e2}}

When a relation involves both $f(x)$ and $f(T(x))$, we can either solve for the next value or keep the whole small linear system. The latter can avoid a division by a variable coefficient.

{{item:reflect}}

### Practice

{{item:p1}}

{{item:p2}}

{{item:three}}

{{item:additive}}` },
    "A3.5.2": { body: String.raw`__Builds on__ A3.5.1, A2.8.4.

If $g^2=g\circ g$ permutes a finite set, equal images under $g$ would give equal images under $g^2$, proving injectivity. Every output of $g^2$ is an output of $g$, proving surjectivity. Thus $g$ too is a permutation.

Consider the converse problem. We know the result of moving two places along each cycle of an unknown shuffle. On the four letters of the introduction, the two-step motion leaves two separate lists. How could we weave the two lists back into one? Their lengths must agree because successive positions alternate between them.

{{item:odd}}

:::theorem cycles | Square roots of permutations | permutation square root
A finite permutation has a square root precisely when cycles of each even length occur an even number of times.
:::

__Proof.__ Squaring takes steps of two. On an odd cycle this visits every position. On a cycle of length $2m$ it gives two cycles of length $m$, one for each parity. Hence every even length must come in pairs. Conversely interleave each such pair as in {{ref:fig:shuffle}}. For an odd cycle $C$ of length $m$, use $C^{(m+1)/2}$, whose square is $C^{m+1}=C$. The disjoint constructions combine. $\square$

{{item:e3}}

{{item:e4}}

{{item:c2}}

__How many interleavings?__ For two specified $m$-cycles, write one as $(a_1\,\ldots\,a_m)$. Begin the proposed $2m$-cycle at $a_1$. There are $m$ choices of a letter from the other cycle to place second. Every remaining position is forced because moving two places must follow the given cycles. These $m$ choices are distinct and exhaust all interleavings. When $m$ is odd we can also leave the two cycles separate.

A square root $g$ of a permutation $P$ commutes with it, since $gP=g^3=Pg$. On a single $m$-cycle this means the image of one letter determines the rest by successive applications of $P$. The map is a shift through $k$ positions and $2k\equiv1\pmod m$ has exactly one solution for odd $m$.

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.5.3": { body: String.raw`__Builds on__ A3.5.2.

What goes wrong if we iterate $T(x)=(ax+b)/(cx+d)$ as if it permuted the reals? Assume $ad-bc\ne0$, $c\ne0$. The pole $-d/c$ is absent. Fixed points solve $cx^2+(d-a)x-b=0$. For each root $p$, subtraction gives

$$T(x)-p=\frac{(a-cp)(x-p)}{cx+d}.$$

For distinct real roots $p,q$, division cancels the denominator. The ratio $(x-p)/(x-q)$ is multiplied by $(a-cp)/(a-cq)$ each step. Handle $q$ separately. For a double root $2cp=a-d$, so $cp+d=a-cp$ and

$$\frac1{T(x)-p}=\frac1{x-p}+\frac c{a-cp}.$$

Exclude $p$ from this calculation and keep it as a fixed orbit. For $n$ steps reject the pole and all inputs reaching it before step $n$.

__Choosing the new variable.__ The ratio for two fixed points is useful because both numerator and denominator acquire the same variable denominator. Given its new value $w$, solve $w(x-q)=x-p$ to get $x=(wq-p)/(w-1)$. A value $w=1$ is impossible for finite $x$ since $p\ne q$. The fixed point $q$ itself must be checked before taking the ratio. At a double fixed point the ratio would be identically one, explaining the change to reciprocal displacement.

{{item:pole}}

{{item:e5}}

{{item:e6}}

__Working backwards through the domain.__ Let $D_n$ be the permitted starting inputs for $n$ applications. Then $D_1$ is the stated domain and $D_{n+1}$ consists of $x\in D_1$ with $T(x)\in D_n$. This definition handles restrictions even when there is no zero denominator in sight.

{{item:domain}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.5.4": { body: String.raw`__Builds on__ A3.5.1, A3.3.5.

A3.3.5 solved $f(x+1)-f(x)=2x+1$ by subtracting $x^2$. The remaining function has period one. How much does the single extra condition $f(0)=5$ buy us?

{{item:seed}}

On the integers the equation connects every input to zero. On the reals every $u$ with $0\le u<1$ starts a different orbit $u+\mathbb Z$. Every real number belongs to exactly one such orbit because $x=\lfloor x\rfloor+\{x\}$. Thus taking $f(x)=x^2+C(\{x\})$ for an arbitrary function $C$ on $[0,1)$ gives all solutions. Only $C(0)$ is fixed by the extra condition.

__A nonconstant change of scale.__ For $f(x+1)=af(x)+P(x)$ first look for a particular solution $g$. The difference $h=f-g$ then satisfies $h(x+1)=ah(x)$. For $a\ne0$ we may propagate in either direction, giving
$$f(u+n)=g(u+n)+a^nC(u)$$
for $0\le u<1$ and every integer $n$. Conversely substitution verifies every such choice. For $a=0$ the original equation simply reads $f(x)=P(x-1)$.

{{item:e7}}

{{item:e8}}

A shift is sometimes concealed by other operations. Simplify one complete step before applying it many times.

{{item:digits}}

{{item:fourth}}

### Practice


{{item:p7}}

{{item:p8}}

{{item:periodic}}` },
    "A3.5.5": { body: String.raw`__Builds on__ A3.5.3, A3.5.4.

Suppose $g(g(x))=x$ for every $x$ in an interval. If $g(u)=g(v)$, apply $g$ to get $u=v$. Also every $x$ is the image of $g(x)$. Thus an __involution__ is bijective and is its own inverse. Each point is fixed or belongs to a pair.

{{item:increasing}}

__Build the pairs.__ Split an interval at $c$. If a decreasing involution fixes $c$, then every point below $c$ must go above it and conversely. Choose a strictly decreasing bijection $h$ from the left closed part onto the right closed part taking $c$ to $c$. On the right use $h^{-1}$. Both prescriptions give $c$ at the join. On either side the first application takes us to the range of the other rule, so the second application really is the inverse.

{{item:e9}}

{{item:e10}}

__How much freedom remains?__ On $[0,3]$ we could instead prescribe $h(x)=3-2x^2$ on $[0,1]$. It covers $[1,3]$ exactly once, in decreasing order. For $1\le y\le3$ its inverse is $\sqrt{(3-y)/2}$. The nonnegative sign is forced by the range of the left piece. This example satisfies the same three specified values as the linear construction. A handful of function values need not imply uniqueness.

### Practice

{{item:p9}}

{{item:p10}}

{{item:build}}

{{item:missing}}` },
  },
  close: { body: String.raw`### What this chapter established

An equation along a cycle forces consistency on return. An affine return can force a unique value, contradict every value or preserve all of them. On a free orbit a seed suffices only when all required steps can be followed in both directions.

Squaring a permutation separates the alternating positions in every even cycle. Pairing equal even lengths reverses that operation. For a fractional linear rule the main obstacle is different. An intermediate value may make the very next step undefined.


### Signals to look for

1. Name the input map and calculate its short orbits before composing the rule on function values.
2. Distinguish the fixed points of a fractional linear map from its pole. Two fixed points suggest a ratio, one repeated fixed point a reciprocal distance.
3. In a shift problem subtract a particular solution. A given value may control just one residue class.
4. When building an involution, check the image of each piece, both compositions and the shared endpoints.


### Where this goes next

A3.6 starts with the same iteration problem written as a recurrence. Instead of computing a single iterate we shall ask how many initial terms force an entire future and what fails when the starting index is unknown.

### Reference cards

[[functional-substitution]] summarizes input choices. [[inverse-function-properties]] records the conditions for undoing a rule.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "How many cards move after these two shuffles?",
      answer: "4",
      solution: "Each goes to the opposite position. All four move, in two separate exchanges.",
    },
    "e1": {
      kind: "example",
      problem: String.raw`Compare a fixed point and a pair for $f(-x)=1-f(x)$.`,
      title: "One orbit at a time",
      solution: String.raw`Zero forces $1/2$. Each positive input can have any value, since two updates give the identity. The negative input receives its complement.`,
    },
    "e2": {
      kind: "example",
      problem: String.raw`Can $f(-x)=f(x)+1$ hold even just for $x=\pm2$?`,
      title: "A failed circuit",
      solution: String.raw`Returning adds two. The equation $0v=2$ fails, so no initial choice works.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`If $f(-x)=3f(x)-4$, find $f(7)$.`,
      answer: "2",
      solution: String.raw`Returning gives $v=9v-16$, hence $2$, realized by the constant function.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`A three-cycle updates by $v\mapsto2v+7$. Find the starting value.`,
      answer: "-7",
      solution: String.raw`One circuit gives $8v+49=v$, hence $-7$.`,
    },
    "e3": {
      kind: "example",
      problem: "Can the opening exchange be done?",
      title: "An obstruction",
      solution: "No. Fixed cards supply cycles of length one, and there is exactly one cycle of length two. Adding more fixed cards cannot help.",
    },
    "e4": {
      kind: "example",
      problem: String.raw`Count square roots of $(a\,b)(c\,d)$ on four letters.`,
      title: "Counting constructions",
      solution: String.raw`An interleaved four-cycle is necessary. Start at $a$. The third position is $b$, leaving two orders for $c,d$. Both work.

The choices give $(a\,c\,b\,d)$ and $(a\,d\,b\,c)$. Starting a written cycle at a different letter merely rotates the notation. It cannot give a third shuffle.`,
    },
    "c2": {
      kind: "checkpoint",
      q: "Must a permutation with two even cycles have a square root?",
      choices: ["Always", "Only if those two lengths agree"],
      answer: "B",
      solution: "Pairing counts separately for each length. One two-cycle and one four-cycle cannot be interleaved to give those lengths upon squaring.",
    },
    "p3": {
      kind: "practice",
      problem: "Count square roots of a specified three-cycle on three letters.",
      answer: "1",
      solution: "The only possibility is its inverse, whose square works. There is one.",
    },
    "p4": {
      kind: "practice",
      problem: "Count roots of three disjoint transpositions on six letters.",
      answer: "0",
      solution: "An odd number of two-cycles is impossible, so zero.",
    },
    "e5": {
      kind: "example",
      problem: String.raw`Iterate $T(x)=2x/(x+1)$ from $3$.`,
      title: "Two fixed points",
      solution: String.raw`The fixed points are $0,1$. The ratio $x/(x-1)$ starts at $3/2$ and doubles. Solving for the input gives $x_n=3\cdot2^n/(3\cdot2^n-2)$. Positivity keeps the pole away.

Indeed $T(x)-1=(x-1)/(x+1)$, so $T(x)/(T(x)-1)=2x/(x-1)$. Undoing this ratio at step zero gives $3$ and at step one gives $3/2$, the same as direct evaluation.`,
    },
    "e6": {
      kind: "example",
      problem: String.raw`Find the domain of the third iterate of $T(x)=x/(1+x)$.`,
      title: "Earlier poles",
      solution: String.raw`Zero stays zero. For other inputs the reciprocal increases by one. The excluded inputs are $-1,-1/2,-1/3$. Simplifying to $x/(1+3x)$ hides the first two.

At step $j$ the reciprocal is $1/x+j$. If this is zero, the attempted output is undefined. Each of $j=1,2,3$ gives a different excluded starting point and there are no others. For instance $x=-1$ would give $1/2$ in the simplified expression but has no first step at all.`,
    },
    "p5": {
      kind: "practice",
      problem: String.raw`For $T(x)=x/(1+x)$ find the fourth iterate at $1/2$.`,
      answer: "1/6",
      solution: String.raw`The reciprocal increases from $2$ to $6$, giving $1/6$.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`For $T(x)=2x/(x+1)$ find the input that reaches $-1$ in one step.`,
      answer: "-1/3",
      solution: String.raw`Solve $2x=-x-1$ to get $-1/3$, an allowed first input.`,
    },
    "e7": {
      kind: "example",
      problem: String.raw`Solve $f(n+1)=2f(n)+n$ on the integers with $f(0)=4$.`,
      title: "Both directions",
      solution: String.raw`A linear trial gives $-n-1$. Subtraction leaves a sequence doubling at each step, so $f(n)=5\cdot2^n-n-1$. Halving reconstructs negative indices.

To find the trial, insert $An+B$ into the equation. Then $A=2A+1$ and $A+B=2B$, giving $A=B=-1$. The remaining value at zero is $4-(-1)=5$. As a check $f(-1)=5/2$ leads back to $2(5/2)-1=4$.`,
    },
    "e8": {
      kind: "example",
      problem: String.raw`What if a solution to $f(x+1)=2f(x)-3$ has positive integer period $m$?`,
      title: "When periodicity decides",
      solution: String.raw`Subtract $3$. Returning multiplies the residual by $2^m\ne1$, forcing zero on every orbit. Constant $3$ works.`,
    },
    "p7": {
      kind: "practice",
      problem: String.raw`For $f(n+1)-f(n)=2n+1$ and $f(0)=5$, find $f(-3)$.`,
      answer: "14",
      solution: String.raw`The residual is $5$, so the value is $14$.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=-f(x)$ and $f$ has period five, find $f(2)$.`,
      answer: "0",
      solution: "Five steps negate and preserve the same value. Only zero works everywhere.",
    },
    "e9": {
      kind: "example",
      problem: String.raw`Construct a decreasing involution on $[0,3]$ with $g(0)=3,g(1)=1$, linear on each side of $1$.`,
      title: "Joining two rules",
      solution: String.raw`On $[0,1]$ the endpoints force $3-2x$, covering $[1,3]$. Use its inverse $(3-x)/2$ there. Both give $1$ at the join and each composition returns $x$.`,
    },
    "e10": {
      kind: "example",
      problem: String.raw`Why does $g(x)=x/2$ on $[1,3]$ fail as a replacement?`,
      title: "A local rule fails",
      solution: String.raw`It disagrees at the join and even away from it sends $3$ to $3/2$ instead of zero. Thus $g(g(0))\ne0$. Checking only that values stay in the interval misses the error.`,
    },
    "p9": {
      kind: "practice",
      problem: String.raw`For the constructed involution find $g(5/2)$.`,
      answer: "1/4",
      solution: String.raw`The inverse branch gives $1/4$.`,
    },
    "p10": {
      kind: "practice",
      problem: String.raw`An involution on $[0,5]$ equals $5-4x$ on $[0,1]$. Find $g(4)$.`,
      answer: "1/4",
      solution: String.raw`The given branch covers $[1,5]$. Its inverse agrees at $1$ and sends $4$ to $1/4$.`,
    },
    "r1": {
      kind: "practice",
      problem: String.raw`If $f(-x)=6-f(x)$ find $f(0)$.`,
      answer: "3",
      solution: String.raw`The fixed input gives $2f(0)=6$, hence $3$.`,
    },
    "r3": {
      kind: "practice",
      problem: "Find the length of the cycle containing a given letter after squaring a nine-cycle.",
      answer: "9",
      solution: "Steps of two visit all nine.",
    },
    "r4": {
      kind: "practice",
      problem: String.raw`For $f(x+1)=f(x)+4$, $f(2)=1$, find $f(-1)$.`,
      answer: "-11",
      solution: String.raw`Three steps backwards subtract $12$, giving $-11$.`,
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $T(x)=1/(2-x)$ find $T^2(0)$.`,
      answer: "2/3",
      solution: String.raw`The inputs are $0,1/2$, giving $2/3$.`,
    },
    "r7": {
      kind: "practice",
      problem: "Count involutions including the identity on three letters.",
      answer: "4",
      solution: String.raw`Either fix all or exchange one pair, giving $1+3=4$.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=3f(x)$ and $f(1/2)=2$, find $f(5/2)$.`,
      answer: "18",
      solution: String.raw`Two steps give $18$.`,
    },
    "r10": {
      kind: "practice",
      problem: String.raw`How many inputs are excluded from five steps of $x/(1+x)$?`,
      answer: "5",
      solution: String.raw`The negative reciprocals of $1$ through $5$ are exactly the five exclusions.`,
    },
    "r11": {
      kind: "practice",
      problem: String.raw`If $f(x+1)=4-f(x)$ find $f(100)$ given $f(0)=7$.`,
      answer: "7",
      solution: String.raw`Pairs of steps cancel, so $7$.`,
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $g(x)=3-x$ find $g^{101}(2)$.`,
      answer: "1",
      solution: String.raw`An odd iterate acts once, giving $1$.`,
    },
    "h1": {
      kind: "practice",
      problem: String.raw`How many functions $g$ on $\{1,\ldots,12\}$ satisfy $g^3(x)=x$ and $g(x)\not\equiv x\pmod3$ for every $x$, with exactly six inputs satisfying $g(x)\equiv x+1\pmod3$?`,
      answer: "3456",
      hints: ["What lengths are possible for a cycle?", "In one such cycle, how many inputs can advance by one residue?"],
      solution: String.raw`Since $g^2$ is its inverse, $g$ is a permutation with cycles of length one or three. Fixed points violate the residue condition. Each three-cycle uses the three residue classes exactly once, since all three pairs are neighbors in a cycle.

Anchor each cycle on its unique multiple of three. Assign the four numbers of residue one to the anchors in $4!$ ways and those of residue two independently in $4!$ ways. An oriented cycle either advances all three entries by one residue or advances none of them by one. Thus exactly two cycles must advance by one. Choosing those cycles determines every arrow. The number is $(4!)^2\binom42=3456$.`,
    },
    "h2": {
      kind: "practice",
      problem: "Count square roots of two disjoint three-cycles on six letters.",
      answer: "4",
      hints: ["Can one cycle account for both?"],
      solution: String.raw`Either take the unique square root on each three-cycle separately or interleave them into one six-cycle. Fix the first letter of one cycle and choose any of three from the other to follow. This gives $1+3=4$.

Separate cycles cannot mix just some of their letters. The square of a single cycle visits either the entire cycle or exactly its two parity classes. Hence the listed two cases exhaust the possibilities.`,
    },
    "h3": {
      kind: "practice",
      problem: "How many involutions on five letters fix exactly one?",
      answer: "15",
      solution: String.raw`Choose the fixed letter in five ways. The first remaining letter has three possible partners and the last pair is forced. Thus $15$.`,
    },
    "h4": {
      kind: "practice",
      problem: "Count square roots of four disjoint transpositions on eight letters.",
      answer: "12",
      hints: ["Which cycles must share a predecessor?"],
      solution: String.raw`Pair the four cycles in three ways and interleave each pair in two ways. The total is $12$.`,
    },
    "h5": {
      kind: "practice",
      problem: String.raw`Can a continuous decreasing involution of $[0,1]$ have two distinct fixed points? Prove your answer.`,
      proof: true,
      solution: String.raw`No. For fixed $a<b$, decreasing order gives $a=g(a)\ge g(b)=b$, impossible. Continuity is unnecessary.`,
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Solve for $f(2)$ if $f(x)+2f(-x)=x$ for all real $x$.`,
      answer: "-2",
      solution: String.raw`Subtract twice the reversed equation to get $-3f(x)=3x$. The rule $-x$ works, giving $-2$.`,
    },
    "m2": {
      kind: "practice",
      problem: String.raw`How many real inputs are missing from the domain of $T^3$ for $T(x)=1/(1-x)$?`,
      answer: "2",
      solution: String.raw`The pole is $1$, reached from $0$. No finite input goes to zero, so precisely two are missing even though the simplified third iterate is the identity.`,
    },
    circuit: {
      kind: "checkpoint",
      q: String.raw`An input returns after two steps. Its value first doubles, then decreases by $4$. What starting value is consistent?`,
      answer: "4",
      solution: String.raw`The return is $2v-4$. Equating it to $v$ gives $4$. The intermediate value is $8$. Reversing the updates would change which position carries each value.`,
    },
    reflect: {
      kind: "example",
      slug: "2002-lehigh-math-contest-36",
      title: "Reflect in a different point",
      solution: String.raw`The input $1-x$ returns to $x$ in one more step. Writing the equation at both inputs gives $2f(x)+f(1-x)=x^2$ and $f(x)+2f(1-x)=(1-x)^2$. Double the first and subtract the second. Thus

$$f(x)=\frac{2x^2-(1-x)^2}{3}=\frac{x^2+2x-1}{3}.$$

Replacing $x$ by $1-x$ in the first fraction and substituting checks the equation for all $x$. At $x=1/2$ the two equations describe the same input and the formula gives $1/12$, as required.`,
    },
    three: {
      kind: "practice",
      problem: String.raw`On $\mathbb R$ except $0,1$ set $T(x)=1/(1-x)$. Find all functions with $f(T(x))=2f(x)+x$.`,
      proof: true,
      hints: ["How many distinct arguments appear when the equation is repeated?"],
      solution: String.raw`Direct calculation gives $T^2(x)=(x-1)/x$ and $T^3(x)=x$. Neither excluded value occurs in the orbit. Three steps give $f(x)=8f(x)+4x+2T(x)+T^2(x)$. Hence the only candidate is $f(x)=-(4x+2T(x)+T^2(x))/7$. Replacing $x$ by $T(x)$ cycles the three terms, and subtraction gives $f(T(x))-2f(x)=x$.`,
    },
    additive: {
      kind: "practice",
      slug: "2020-duke-math-meet-individual-4",
      answer: "4",
      hints: ["Can the coefficients be removed by rescaling the values?"],
      solution: String.raw`The factors multiplying $f(m)$ and $f(n)$ suggest dividing by $mn$. Then $F(n)=f(n)/n$ obeys $F(mn)=F(m)+F(n)$ even when factors repeat. Thus $F(p^k)=k/p$. Each of the four prime powers contributes one, giving $4$.`,
    },
    odd: {
      kind: "checkpoint",
      q: String.raw`A shuffle is one five-cycle $C$. What least positive $k$ makes $(C^k)^2=C$?`,
      answer: "3",
      solution: String.raw`We require $2k$ to leave remainder $1$ on division by $5$. The first such $k$ is $3$. A step of six positions moves a letter just one position forward.`,
    },
    pole: {
      kind: "checkpoint",
      q: String.raw`How many starting inputs must be excluded to apply $T(x)=2x/(x+1)$ twice?`,
      answer: "2",
      solution: String.raw`The first step fails at $-1$. For a failure exactly at step two, $2x/(x+1)=-1$, so $x=-1/3$. These are distinct, although only the second survives in the simplified denominator.`,
    },
    domain: {
      kind: "example",
      slug: "2018-lehigh-math-contest-29",
      title: "When there is no next step",
      solution: String.raw`Each output is positive. If the current domain is $(-1,b)$ with $b>0$, requiring $1/[3(1-x)]<b$ gives $x<1-1/(3b)$. Intersect with the original domain each time. The successive upper endpoints for $D_1$ to $D_5$ are $1,2/3,1/2,1/3,0$.

Thus $D_5=(-1,0)$ is nonempty. Since no output is negative, $D_6$ is empty, and no longer composition can be defined. The answer is $5$. The last output need not itself serve as an input.`,
    },
    seed: {
      kind: "checkpoint",
      q: String.raw`Given $f(x+1)-f(x)=2x+1$ and $f(0)=5$, how many of $f(3),f(3/2),f(-1/2)$ are uniquely determined?`,
      answer: "1",
      solution: String.raw`Only $3$ belongs to the integer orbit. The other two values differ by a fixed amount, but changing the seed at $1/2$ changes both of them.`,
    },
    digits: {
      kind: "example",
      slug: "2011-amc-12b-17",
      title: "Simplifying one step",
      solution: String.raw`The first application gives $h_1(x)=\log_{10}(10^{10x}/10)=10x-1$. Starting at $1$ the successive values are $9,89,889$. Multiplying by ten and subtracting one replaces the final $9$ by $89$. By induction the $n$th result has $n-1$ eights and a final nine.

Its digit sum at $2011$ is $8\cdot2010+9=16089$, choice (B). This is a case where the digit pattern is quicker than the general affine formula.`,
    },
    periodic: {
      kind: "practice",
      problem: String.raw`Find all functions on the reals with $f(x+1)=4-f(x)$ and period six. What if the period is seven? A period need not be the least period.`,
      proof: true,
      solution: String.raw`Subtract $2$. The residual changes sign at every step, so every choice $f(u+n)=2+(-1)^nC(u)$ works for period six. Here $0\le u<1$ and $n$ is integral. For period seven each residual must equal its own negative. Thus only $f=2$ remains.`,
    },
    fourth: {
      kind: "example",
      slug: "2014-lehigh-math-contest-36",
      title: "Translate the output as well as the input",
      solution: String.raw`Completing the square gives $f(x)+5=(x+5)^2$. Thus by induction $f^n(x)+5=(x+5)^{2^n}$. The fourth iterate vanishes exactly when $(x+5)^{16}=5$. Both real choices $x=-5\pm5^{1/16}$ work. Forgetting to translate the target would have given a single spurious candidate.`,
    },
    increasing: {
      kind: "checkpoint",
      q: String.raw`An increasing involution maps $[0,4]$ to itself. Find $g(3)$.`,
      answer: "3",
      solution: String.raw`If $g(3)>3$, applying the increasing rule gives $3=g(g(3))>g(3)$, a contradiction. The opposite inequality fails the same way. Thus $3$ is fixed. The argument fixes every point.`,
    },
    build: {
      kind: "practice",
      problem: String.raw`Construct two different decreasing involutions of $[0,1]$ fixing $1/3$. Give both rules explicitly.`,
      proof: true,
      solution: String.raw`Use $h(x)=1-2x$ or $h(x)=1-6x^2$ on $[0,1/3]$. Both decrease from $1$ to $1/3$. On $[1/3,1]$ use respectively $(1-x)/2$ and $\sqrt{(1-x)/6}$. These inverse pieces agree with their first pieces at $1/3$. Every input crosses to the opposite piece and returns. At $1/6$ the two first pieces disagree.`,
    },
    missing: {
      kind: "practice",
      problem: String.raw`Can an involution of $[0,1]$ agree with $x^2$ on $[0,1/2]$? Does removing the requirement of continuity help?`,
      proof: true,
      solution: String.raw`The input $1/2$ must go to $1/4$, which is still in the prescribed domain and must go to $1/16$. That contradicts the required return to $1/2$. No choice elsewhere, continuous or otherwise, repairs it.`,
    },
    double: {
      kind: "practice",
      slug: "2020-bmt-algebra-5",
      answer: "47",
      hints: ["Which inputs make the two arguments on the right especially useful?"],
      solution: String.raw`At $y=1$, positivity gives $f(1)=2$. Set $y=x$ to obtain $f(x^2)=f(x)^2-2$. Thus the values at $2^{2^k}$ start at $3$ and update by $v\mapsto v^2-2$. Modulo $100$ we see $3,7,47,7$, since $47^2-2=2207$. Equal residues have equal successors, so the two-cycle persists. The positive even index $2020$ gives $47$.`,
    },
    iterate: {
      kind: "practice",
      slug: "2019-pumac-division-a-algebra-3",
      answer: "96",
      hints: ["Which coefficient changes when a constant target is subtracted?"],
      solution: String.raw`For any target $t$, the two roots of $Q(x)=t$ sum to $S$ counting multiplicity because changing the constant term preserves the linear and leading coefficients. To find the roots of $Q^{100}$, take the $2^{99}$ roots of $Q^{99}$ and take one such pair above each. Factoring the outer polynomial shows repeated targets contribute repeatedly. Thus $2^{99}S=8$, so $S=2^{-96}$ and the answer is $96$.`,
    },
    machine: {
      kind: "practice",
      problem: String.raw`On a set of $2m$ letters a permutation consists of $m$ disjoint exchanges. Determine the number of square roots as a function of $m$.`,
      proof: true,
      hints: ["Which cycles in the square root can produce exchanges?"],
      solution: String.raw`If $m$ is odd there is no root. If $m=2k$, pair the exchanges in $(2k)!/(2^kk!)$ ways. Each pair has exactly two interleavings. This gives $(2k)!/k!$ roots. Conversely each root consists of four-cycles, each determining its own pair of exchanges, so no root was counted twice.`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r1", "r3", "r4", "r6", "r7", "r8", "r10", "r11", "h3", "h4", "h5", "r12"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["h2", "machine", "double", "iterate", "h1"],
  },
  mixed: {
    title: "Mixed Problems",
    items: ["m1", "m2"],
  },
};
