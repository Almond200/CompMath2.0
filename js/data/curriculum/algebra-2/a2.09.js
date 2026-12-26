// New curriculum, Algebra II, Chapter A2.9: Functional Equations and Mathematical Induction (algebra-2/A2.9).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.9.md (batch plan:
// curriculum/batches/B8-functions-ii.md, §7). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_09.py; the figure by figures/a2_09.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.9"] = {
  title: "Functional Equations and Mathematical Induction",
  opening: {
    body: String.raw`Until now a function has been given by a rule that computes its values. In a __functional equation__ it is given only by a condition its values satisfy, such as $f(x)+2f(1-x)=3x$ for every $x$. The condition is not one equation but infinitely many, one for each $x$, and the art is to choose which of them to use.

{{item:open-two}}

Two well-chosen inputs gave two equations in two unknowns. This chapter is about the two kinds of "for every" that contest problems rely on: a condition that holds for every input, and a statement to be proved for every integer. The second is the business of __induction__. Both need the logic of Section A2.9.1 first: what a statement claims, what its converse claims, and what one counterexample can and cannot do.

### What you need

- Linear systems (A1.2) and arithmetic and geometric sums (A1.9).
- Prime factorization, gcd and lcm, and representations in base $2$ and $3$ (N1.2, N1.3, N1.5).
- Even, odd and increasing functions, and relations that force a period (A2.5).
- Composition, one-to-one functions and inverses (A2.8).`
  },
  sections: {
    "A2.9.1": {
      body: String.raw`:::definition def-implication | Implication, converse and contrapositive | ; implication
A statement "if $P$, then $Q$", written $P\Rightarrow Q$, says that $Q$ holds in every case in which $P$ holds. Its __converse__ is "if $Q$, then $P$", and its __contrapositive__ is "if not $Q$, then not $P$".
:::

An implication fails only in a case where $P$ is true and $Q$ is false, and so does its contrapositive: the two say the same thing. The converse is a different statement, and it can be false when the implication is true: "if $x=2$, then $x^2=4$" is true, but $x=-2$ shows that its converse is not.

When $P\Rightarrow Q$, we say that $P$ is __sufficient__ for $Q$ and that $Q$ is __necessary__ for $P$. A statement that holds in both directions is written "$P$ exactly when $Q$" or $P\Leftrightarrow Q$.

Most statements in this chapter are about every member of a set: every $x$, every function of a certain kind, every integer $n$. Such a statement is disproved by a single __counterexample__, one case in which the hypothesis holds and the conclusion fails. Examples do not prove it, unless they cover every member of the set.

{{item:c-converse}}

### Hypotheses do work

Each hypothesis of a statement should have something to do. If your proof never uses one, check the reasoning carefully. If the proof still works, you can drop that hypothesis, and the theorem covers more cases. For example, "if $n$ is positive and even, then $n^2$ is even" does not need $n$ to be positive. Often, though, a true statement becomes false when a hypothesis is removed, and finding the case that breaks it shows what the hypothesis was for.

{{item:ex-oddzero}}

The opposite mistake is a condition that says too much. A condition that holds "for every $x$" includes the awkward values of $x$, and an equation that fails at one of them describes no function at all.

{{item:ex-umd11}}

{{item:c-counter}}

### Practice

{{item:p-utah13}}

{{item:p-necsuff}}

{{item:p-ahsme75}}`
    },
    "A2.9.2": {
      body: String.raw`{{item:c-sumodd}}

The pattern $1$, $4$, $9$, $16$, … is convincing, but checking cases does not prove a statement about every $n$. Induction does.

:::theorem thm-induction | The principle of induction | = mathematical induction
Let $P(n)$ be a statement about each integer $n\ge n_0$. Suppose that
- $P(n_0)$ is true (the __base case__), and
- for every $n\ge n_0$, if $P(n)$ is true then $P(n+1)$ is true (the __induction step__).

Then $P(n)$ is true for every integer $n\ge n_0$.
:::

__Proof.__ Suppose not. Among the integers $n\ge n_0$ for which $P(n)$ is false, take the smallest. It is not $n_0$, by the base case, so $n-1\ge n_0$ and $P(n-1)$ is true because $n$ was the smallest failure. The induction step then makes $P(n)$ true, a contradiction. $\square$

For the odd numbers, $P(n)$ is the statement $1+3+\dots+(2n-1)=n^2$. The base case is $1=1^2$. For the step, assume $P(n)$; this assumption is the __induction hypothesis__. Adding the next odd number, $1+3+\dots+(2n-1)+(2n+1)=n^2+2n+1=(n+1)^2$, which is $P(n+1)$. The step assumes the statement for one $n$ and proves it for the next; it never assumes the statement for every $n$.

{{item:ex-geom}}

### Guess, then prove

A sequence or function defined by a rule can often be computed for small inputs, and the values suggest a formula. Induction turns the guess into a fact.

{{item:ex-amc02}}

### Where to start, and how a step can fail

{{item:c-start}}

The base case is the first index the claim is about, and the step must work for every $n$ from there on. One broken step breaks everything after it. A well-known false proof shows how: "In any group of $n$ horses, all have the same color. This is true for $n=1$. Given $n+1$ horses, the first $n$ have one color, and so do the last $n$; the groups overlap, so all $n+1$ have one color." The step from $n=1$ to $n=2$ fails, because the first horse and the last horse do not overlap. Every later step is valid, but none of them is ever reached.

### Strong induction

Sometimes the case $n$ needs not the case $n-1$ but an earlier one, such as the case $\frac n2$.

:::theorem thm-strong | Strong induction | strong induction
Let $P(n)$ be a statement about each integer $n\ge n_0$. Suppose that $P(n_0)$ is true and that, for every $n>n_0$, if $P(n_0),P(n_0+1),\dots,P(n-1)$ are all true then $P(n)$ is true. Then $P(n)$ is true for every integer $n\ge n_0$.
:::

__Proof.__ As for {{ref:thm-induction}}: at the smallest $n$ for which $P(n)$ fails, all the earlier cases are true, and so $P(n)$ is true after all. $\square$

Here is the standard example. __Every integer $n\ge2$ is a product of primes.__ If $n$ is prime, it is a product of one prime. Otherwise $n=ab$ with $2\le a,b<n$. By the induction hypothesis $a$ and $b$ are products of primes, so $n$ is too. Ordinary induction would be no help here, since knowing about $n-1$ says nothing about $n$.

{{item:ex-hmmt19}}

### Practice

{{item:p-hmmt24}}

{{item:p-amc04}}

{{item:pp-power}}`
    },
    "A2.9.3": {
      body: String.raw`A functional equation states a relation for every input in some domain. The method is to choose the inputs: zero or one, two equal inputs, two opposite inputs, or the value that makes two arguments equal or one of them zero. Find particular values first, and a formula only after that. A formula found this way used only some instances of the equation, so it must be checked in the original equation.

{{item:ex-ahsme98}}

### Systems from substitution

When an equation links $f(x)$ with $f\bigl(u(x)\bigr)$ for a fixed function $u$, write it again at $u(x)$. If $u$ undoes itself, as $8-x$ and $\frac1x$ do, the two equations involve only $f(x)$ and $f\bigl(u(x)\bigr)$, and they can be solved like any linear system.

{{item:ex-smt13}}

If instead $u$ returns to $x$ after three steps, a cycle of the kind met in Section A2.8.2, three substitutions close the system ({{ref:fig:cycle}}).

{{fig:cycle}}

{{item:ex-smt11}}

### Cauchy's equation

{{item:c-cauchy}}

:::theorem thm-cauchy | Cauchy's equation on the rationals | Cauchy's functional equation
If $f(x+y)=f(x)+f(y)$ for all rational $x$ and $y$, then $f(x)=cx$ for every rational $x$, where $c=f(1)$.
:::

__Proof.__ With $x=y=0$, $f(0)=2f(0)$, so $f(0)=0$. With $y=1$, $f(n+1)=f(n)+c$, so $f(n)=nc$ for every positive integer $n$ by induction. With $y=-x$, $f(-x)=-f(x)$, which covers the negative integers. Finally let $q>0$. Adding $q$ copies of $\frac pq$ and using the equation $q-1$ times (an induction again), $q\,f\left(\frac pq\right)=f(p)=pc$, so $f\left(\frac pq\right)=c\cdot\frac pq$. Conversely, $f(x)=cx$ satisfies the equation. $\square$

Two variants appear as often as the equation itself. If the equation has an extra term, subtract a known solution: $\frac{x^2}2$ satisfies $f(x+y)=f(x)+f(y)+xy$, so $g(x)=f(x)-\frac{x^2}2$ satisfies Cauchy's equation. And $f(xy)=f(x)+f(y)$ for positive $x$ and $y$ is the rule of a logarithm (A2.3); on the positive rationals it determines $f$ from its values at the primes.

{{item:ex-pumac10}}

{{item:c-mult}}

__Optional: the real numbers.__ On all real numbers, Cauchy's equation alone does not force $f(x)=cx$. Other solutions exist, although none can be written down by a formula. Any one extra condition, such as $f$ being increasing, rules them out; the proof is beyond this volume. Contest problems that state the equation for every real number either give such a condition or need the values only at rational points.

### Practice

{{item:p-amc01}}

{{item:p-hmmt08}}

{{item:p-amc21}}

{{item:p-chmmc15}}

{{item:p-columbus12}}

{{item:p-ahsme79}}`
    },
    "A2.9.4": {
      body: String.raw`Section A2.5.6 showed that some relations between $f(x)$ and a shifted value force a period: $f(x+a)=-f(x)$ gives the period $2a$, and two axes of symmetry give twice the distance between them. This section is about relations that fix a difference, a sum or a ratio instead. They force no period, but they still let us compute $f(x+nh)$ from $f(x)$ one step at a time. At the end of the section, two inequalities do the work of one equation.

### Differences that telescope

If $f(x+h)-f(x)=g(x)$ for every $x$, then adding the relation at $x,x+h,\dots,x+(n-1)h$ gives
$$\begin{aligned}f(x+nh)=f(x)&+g(x)+g(x+h)\\&+\dots+g\bigl(x+(n-1)h\bigr).\end{aligned}$$

{{item:ex-columbus10}}

### Sums that alternate

{{item:c-alt}}

Each value in {{ref:c-alt}} needed the one before it, and an error early on would spoil every later value. Look instead at every second value: $f(2)$, $f(4)$, $f(6)$ are $3$, $10$, $21$, and the gaps $7$ and $11$ are $4^2-3^2$ and $6^2-5^2$. The odd-indexed values are skipped entirely.

The reason is general. If $f(x)+f(x-1)=g(x)$, subtract the same relation written at $x-1$. The term $f(x-1)$ cancels:
$$f(x)-f(x-2)=g(x)-g(x-1).$$
This is a difference with step $2$, and it telescopes, so a value far away is reached by one sum instead of many separate steps. Points whose distance is odd are joined by one use of the original relation.

{{item:ex-aime94}}

### Ratios that multiply

{{item:c-ratio}}

If $f(x+1)=r(x)f(x)$, then $f(x+n)=r(x)r(x+1)\cdots r(x+n-1)\,f(x)$. The relation can also be used backward, as $f(x)=\frac{f(x+1)}{r(x)}$, wherever $r(x)\ne0$.

### Inequalities that squeeze

A condition may bound $f$ without fixing it. One inequality gives a bound, never a value; a value appears only when a second inequality supplies the bound in the other direction.

{{item:ex-squeeze}}

A chain of inequalities that starts and ends at the same quantity works the same way. If $A\le B\le C\le A$, the two ends are equal, so every link in the chain is an equality, and each link is an equation we can use.

### Practice

{{item:p-columbus18}}

{{item:p-umd10}}

{{item:p-lehigh00}}`
    },
    "A2.9.5": {
      body: String.raw`An equation that contains $f\bigl(f(x)\bigr)$ cannot be solved by substituting values for $x$ alone, because the inner value $f(x)$ is unknown. Two moves help: apply $f$ to both sides, and look at the points the equation fixes.

{{item:c-commute}}

:::theorem thm-ff | Applying f to both sides | ; applying a function to both sides
If $f\bigl(f(x)\bigr)=g(x)$ for every $x$, then $f\bigl(g(x)\bigr)=g\bigl(f(x)\bigr)$ for every $x$.
:::

__Proof.__ Both sides equal $f\bigl(f(f(x))\bigr)$: grouped as $f\bigl((f\circ f)(x)\bigr)$ it is $f\bigl(g(x)\bigr)$, and grouped as $(f\circ f)\bigl(f(x)\bigr)$ it is $g\bigl(f(x)\bigr)$ (associativity, A2.8.2). $\square$

Two consequences are used constantly. If $g(a)=a$, then $g\bigl(f(a)\bigr)=f\bigl(g(a)\bigr)=f(a)$: __$f$ sends the fixed points of $g$ to fixed points of $g$__. And if $g$ is one-to-one, so is $f$, since $f(a)=f(b)$ gives $g(a)=g(b)$ (the argument of the last Review Problem of A2.8).

{{item:ex-fixed}}

### Definitions that refer to themselves

A rule such as $f(n)=f\bigl(f(n+5)\bigr)$ defines a value through values at larger arguments. Try a small one before reading on.

{{item:c-selfref}}

Starting from $f(5)$ leads nowhere at first: it asks for $f\bigl(f(8)\bigr)$, and $f(8)$ is not yet known. Starting just below the boundary $10$, each value needs only the given formula or a value already found. So the order of computation matters, and the right order runs away from the boundary.

Such a rule determines $f$ only if the computation always reaches the region where $f$ is given directly. The working method is to compute near the boundary of that region, guess the pattern, and prove it by induction moving away from the boundary. In {{ref:c-selfref}} every value below $10$ turns out to be $8$; in {{ref:ex-aime84}} the values alternate.

{{item:ex-aime84}}

### Practice

{{item:p-umd99}}

{{item:p-lehigh20}}

{{item:p-umd17}}`
    },
    "A2.9.6": {
      body: String.raw`Every claim in this chapter carries a __quantifier__: "for every $x$" or "there is an $x$". A "for every" statement is disproved by one counterexample and proved only by an argument. A "there is" statement is proved by one example. Negation exchanges the two: the negation of "for every $x$, $P(x)$" is "there is an $x$ for which $P(x)$ fails".

{{item:c-negate}}

### Necessary and sufficient

To solve an equation is to find every $x$ for which it holds, and no others. If each step is reversible, the last line is equivalent to the first. Two common steps are not reversible: squaring both sides, and multiplying both sides by an expression that can be zero. After such a step, the results are only candidates, and each must be checked in the original equation.

{{item:ex-sqrt}}

Functional equations work the same way. Each substitution gives a __necessary__ condition, something every solution must satisfy. A candidate found this way is a solution only if it satisfies the original equation for every input, and checking that is the __sufficiency__ half of the argument.

{{item:ex-hmmt17}}

### "Can take any value"

A problem that asks whether a value is forced is asking about existence: a value $m$ is possible when there is a function satisfying the conditions with that value. Showing that every $m$ is possible means building such a function for each $m$. Showing that some $m$ is impossible means deriving a contradiction from it.

{{item:ex-hmmt15}}

### A pattern is not a proof

Checking cases can prove a "there is" statement, by exhibiting the case, and can disprove a "for every" statement, by finding the counterexample. It never proves a "for every" statement about infinitely many cases. Induction can turn a pattern into a proof, but only by proving the step from each case to the next. Where no such step can be found, the pattern proves nothing, however many cases it covers.

### Practice

{{item:p-smt21}}

{{item:p-amc23}}

{{item:p-euler}}`
    },
    "A2.9.7": {
      body: String.raw`{{item:c-star}}

The answer $23$ is $2\cdot3\cdot4-1$, which is no accident.

{{item:ex-star}}

The questions asked there have names.

:::definition def-operation | Properties of an operation | ; binary operation
Let $\ast$ be an operation on a set $S$, so that $a\ast b$ is defined for all $a$ and $b$ in $S$. The operation is __closed__ on $S$ if $a\ast b$ is always in $S$, __commutative__ if $a\ast b=b\ast a$ for all $a,b$, and __associative__ if $(a\ast b)\ast c=a\ast(b\ast c)$ for all $a,b,c$. An element $e$ is a __left identity__ if $e\ast a=a$ for every $a$, a __right identity__ if $a\ast e=a$ for every $a$, and an __identity__ if it is both. If $\ast$ has an identity $e$, then $b$ is an __inverse__ of $a$ when $a\ast b=b\ast a=e$.
:::

Each property is a "for every" statement. It is proved by algebra with letters, and refuted by one triple of numbers, as in Section A2.9.6. Many contest operations turn out to be ordinary arithmetic after a change of variable. Thus $x+y+xy$ is multiplication of the numbers $x+1$, $\frac{xy}{x+y}$ is addition of reciprocals, and $\sqrt{x^2+y^2}$ is addition of squares.

{{item:ex-cmimc17}}

{{item:c-identity}}

### An element that erases the past

Sometimes one element makes the result independent of the other input. A long chain of operations then collapses at that element.

{{item:ex-columbus20}}

### Practice

{{item:p-ahsme82}}

{{item:p-amc11}}

{{item:p-ahsme74}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

An implication can be true while its converse is false, a single counterexample refutes a "for every" statement, and a hypothesis that a proof never uses is a reason to check the proof. Induction proves a statement for every integer from a base case and a step ({{ref:thm-induction}}), and strong induction allows the step to use every earlier case ({{ref:thm-strong}}). A functional equation is solved by choosing inputs, by solving the systems that substitutions produce, and, for $f(x+y)=f(x)+f(y)$ on the rationals, by {{ref:thm-cauchy}}. Shift relations are telescoped, alternated or multiplied out. An equation in $f\circ f$ yields to {{ref:thm-ff}}, and $f$ sends fixed points to fixed points. Candidates from necessary conditions are solutions only after they are checked. A defined operation is tested property by property, and is often ordinary arithmetic in disguise.

### Signals to look for

- "For every $x$": choose $x$ (zero, one, equal or opposite inputs, or the value that makes two arguments agree).
- $f(x)$ linked with $f(8-x)$, $f\left(\frac1x\right)$ or $f\left(1-\frac1x\right)$: follow the substitution until it returns, then solve the linear system.
- An extra term in an additive equation: subtract a known solution.
- $f(x+1)$ against $f(x)$: telescope a difference, alternate a sum, multiply a ratio; a sign change or two symmetries means a period (A2.5.6).
- $f\bigl(f(x)\bigr)$ given: apply $f$ to both sides and find the fixed points.
- A formula from small cases: prove it by induction, strong induction if the rule halves or divides.
- A strange operation: look for the change of variable that makes it multiplication or addition.

### Where this goes next

Chapter A2.10 studies sequences defined by recurrences, and replaces the guessing of this chapter with methods that find the formula directly. Volume III returns to functional equations at a higher level, with injectivity and surjectivity arguments, iteration and hidden symmetry (A3.5).

### Reference cards

- [[induction]] A base case and a step prove a statement for every integer from the base on.
- [[strong-induction]] Induction whose step may use every earlier case.
- [[functional-substitution]] Choosing inputs, and solving the systems that the substitutions produce.
- [[cauchy-functional-equations]] The equation $f(x+y)=f(x)+f(y)$ and its relatives.
- [[defined-operation]] A newly defined operation, tested property by property.`
  },
  items: {
    "open-two": {
      kind: "checkpoint",
      q: String.raw`A function $f$ satisfies $f(x)+2f(1-x)=3x$ for every real $x$. Find $f(0)$.`,
      answer: "2",
      solution: String.raw`With $x=0$: $f(0)+2f(1)=0$. With $x=1$: $f(1)+2f(0)=3$. From the first, $f(1)=-\tfrac12f(0)$, and the second becomes $\tfrac32f(0)=3$, so $f(0)=2$. (The same pair of substitutions at a general $x$, namely $x$ and $1-x$, gives $f(x)=2-3x$, and indeed $2-3x+2\bigl(2-3(1-x)\bigr)=3x$.)`
    },
    "c-converse": {
      kind: "checkpoint",
      q: String.raw`Which of these statements has a true converse?`,
      choices: [String.raw`If $f$ is odd and $0$ is in its domain, then $f(0)=0$.`, String.raw`If $f$ is increasing, then $f$ is one-to-one.`, String.raw`If $x=2$, then $x^2=4$.`, String.raw`If $f$ is its own inverse, then its graph is symmetric about the line $y=x$.`],
      answer: "D",
      solution: String.raw`Converse of (D): if the graph of $f$ is symmetric about $y=x$, then whenever $f(a)=b$ the point $(b,a)$ is also on the graph, so $f(b)=a$; hence $f\bigl(f(a)\bigr)=a$ for every $a$ in the domain, and $f$ is its own inverse. The other converses fail: $f(x)=x^2$ has $f(0)=0$ and is not odd; $f(x)=-x$ is one-to-one and not increasing; $x=-2$ has $x^2=4$.`
    },
    "ex-oddzero": {
      kind: "example",
      title: "A hypothesis that does work",
      problem: String.raw`Prove that if $f$ is odd and $0$ is in its domain, then $f(0)=0$. Show that the converse is false, and that the hypothesis "$0$ is in its domain" cannot be dropped.`,
      solution: String.raw`__The proof.__ An odd function satisfies $f(-x)=-f(x)$ for every $x$ in its domain. Since $0$ is in the domain, we may take $x=0$: $f(0)=-f(0)$, so $f(0)=0$.

__The converse is false.__ The converse says that a function with $f(0)=0$ is odd. One counterexample refutes it: $f(x)=x^2$ has $f(0)=0$, but $f(-1)=1\ne-1=-f(1)$.

__The hypothesis is needed.__ The function $f(x)=\frac1x$ is odd, and $f(0)$ is not $0$; it is not defined at all. The proof used the hypothesis at the moment it wrote $f(0)$. Without it, "the graph of an odd function passes through the origin" is false.`
    },
    "ex-umd11": {
      kind: "example", slug: "2011-umd-hsmc-part-i-7",
      title: "A condition that says too much",
      solution: String.raw`__Read the condition literally.__ "Any two numbers" includes $0$. With $x=0$, the condition says $f(0)=f(0)+f(y)$, so $f(y)=0$ for every $y$, and then $f(10)=6$ is impossible. No function satisfies the conditions as printed.

__Repair.__ The intended hypothesis is "any two positive numbers", the rule of a logarithm (A2.3). With it, no input is awkward.

__Solve.__ $f(2)=f(20)-f(10)=4$ and $f(5)=f(10)-f(2)=2$. Then $f(25)=f(5)+f(5)=4$, choice (A).

__The lesson.__ Before using a condition for every $x$, try the special inputs $0$ and $1$. A contradiction there means that the statement needs a hypothesis it does not state.`
    },
    "c-counter": {
      kind: "checkpoint",
      q: String.raw`Claim: for all nonzero real numbers $a$ and $b$, if $a<b$ then $\dfrac1a>\dfrac1b$. Which pair $(a,b)$ is a counterexample?`,
      choices: [String.raw`$(1,2)$`, String.raw`$(-2,-1)$`, String.raw`$(-1,1)$`, String.raw`$(2,5)$`],
      answer: "C",
      solution: String.raw`For $(-1,1)$, $a<b$ but $\frac1a=-1<1=\frac1b$. In the other three pairs $a$ and $b$ have the same sign, and there the claim is true. So the claim needs the hypothesis that $a$ and $b$ have the same sign.`
    },
    "p-ahsme75": {
      kind: "practice", slug: "1975-ahsme-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`I: with $a=b=0$, $f(0)^2=f(0)$, and $f(0)>0$, so $f(0)=1$. II: with $b=-a$, $f(a)f(-a)=f(0)=1$. III: $f(3a)=f(2a)f(a)=f(a)^3$, and $f(a)>0$, so $f(a)=\sqrt[3]{f(3a)}$. IV is not forced: the constant function $f(x)=1$ satisfies every hypothesis and is not increasing. One counterexample is enough to refute a statement about every such $f$, even though $2^x$ satisfies all four. Choice (D).`
    },
    "p-necsuff": {
      kind: "practice",
      problem: String.raw`For the quadratic $x^2+bx+c$, consider the conditions (i) $c>0$, (ii) $b<0$, (iii) $b^2\ge4c$, (iv) $b+c<0$. How many of them are necessary for both roots to be real and positive?`,
      answer: "3",
      solution: String.raw`If both roots $r,s$ are real and positive, then $c=rs>0$, $b=-(r+s)<0$ and the discriminant $b^2-4c\ge0$: (i), (ii) and (iii) are necessary. (iv) is not: the roots $2$ and $3$ give $b=-5$, $c=6$, and $b+c=1$. So $3$. Together (i)–(iii) are also sufficient: the roots are real, their product is positive, so they have the same sign, and their sum $-b$ is positive. Each alone is not sufficient; $x^2+x+1$ satisfies (i) and has no real roots.`
    },
    "p-utah13": {
      kind: "practice", slug: "2013-utah-state-math-contest-senior-21",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $a<b$ and $n$ be a positive integer, and cut $[a,b]$ into $n$ pieces of length $h=\frac{b-a}n$ at the points $a=x_0<x_1<\dots<x_n=b$. Then
$$\begin{aligned}\lvert f(b)-f(a)\rvert&\le\sum_{k=1}^n\lvert f(x_k)-f(x_{k-1})\rvert\\&\le n\cdot h^2=\frac{(b-a)^2}n.\end{aligned}$$
This holds for every $n$, and a fixed nonnegative number that is at most $\frac{(b-a)^2}n$ for every $n$ is $0$. So $f(a)=f(b)$ for all $a,b$: $f$ is constant, choice (B).`
    },
    "c-sumodd": {
      kind: "checkpoint",
      q: String.raw`Compute $1+3+5+\dots+19$, the sum of the first ten odd numbers.`,
      answer: "100",
      solution: String.raw`$100=10^2$. The sums of the first $1,2,3,4$ odd numbers are $1,4,9,16$: the first $n$ odd numbers seem to add up to $n^2$.`
    },
    "ex-geom": {
      kind: "example",
      title: "A sum proved by induction",
      problem: String.raw`Prove that for every real $r\ne1$ and every integer $n\ge1$, $1+r+r^2+\dots+r^{n-1}=\dfrac{r^n-1}{r-1}$.`,
      solution: String.raw`__Base case.__ For $n=1$ the left side is $1$ and the right side is $\frac{r-1}{r-1}=1$.

__Step.__ Assume the formula for some $n\ge1$. Adding $r^n$ to both sides,
$$\begin{aligned}&1+r+\dots+r^{n-1}+r^n\\&\quad=\frac{r^n-1}{r-1}+r^n=\frac{r^n-1+r^{n+1}-r^n}{r-1}\\&\quad=\frac{r^{n+1}-1}{r-1},\end{aligned}$$
which is the formula for $n+1$. By {{ref:thm-induction}}, it holds for every $n\ge1$.

__What induction does and does not do.__ Chapter A1.9 found this formula by multiplying the sum by $r$ and subtracting. Induction could not have found it; it can only confirm a formula once one is known.`
    },
    "ex-amc02": {
      kind: "example", slug: "2002-amc-10b-23",
      title: "Guess, then prove",
      solution: String.raw`__Small cases.__ With $m=1$ the rule says $a_{n+1}=a_n+a_1+n=a_n+n+1$. So $a_2=3$, $a_3=6$, $a_4=10$: the triangular numbers.

__Guess.__ $a_n=\dfrac{n(n+1)}2$.

__Proof.__ The base case $a_1=1$ holds. If $a_n=\frac{n(n+1)}2$, then $a_{n+1}=\frac{n(n+1)}2+n+1=\frac{(n+1)(n+2)}2$. So $a_{12}=78$, choice (D).

__Does such a sequence exist?__ The case $m=1$ alone determined the sequence; the full condition, for all $m$ and $n$, might have been contradictory. It is not: $\frac{(m+n)(m+n+1)}2=\frac{m(m+1)}2+\frac{n(n+1)}2+mn$.`
    },
    "c-start": {
      kind: "checkpoint",
      q: String.raw`What is the smallest positive integer $n_0$ such that $2^n>n^2$ for every integer $n\ge n_0$?`,
      answer: "5",
      solution: String.raw`For $n=1,2,3,4,5$: $2>1$, $4=4$, $8<9$, $16=16$, $32>25$. The inequality holds at $n=1$ but fails at $2$, $3$ and $4$, and from $5$ on it always holds ({{ref:pp-power}}). So $n_0=5$.`
    },
    "ex-hmmt19": {
      kind: "example", slug: "2019-hmmt-february-algebra-and-number-theory-4",
      title: "A rule that halves",
      solution: String.raw`__Small cases.__ $f(1),\dots,f(8)$ are $1,2,1,4,3,2,1,8$. On each block $2^k\le n<2^{k+1}$ the values count down from $2^k$ to $1$.

__Guess.__ $f(n)=2^{k+1}-n$ whenever $2^k\le n<2^{k+1}$.

__Proof by strong induction.__ The case $n=1$ ($k=0$) holds. Let $n\ge2$ with $2^k\le n<2^{k+1}$ (so $k\ge1$), and write $n=2m$ or $n=2m+1$. Then $1\le m<n$ and $2^{k-1}\le m<2^k$, so by the induction hypothesis $f(m)=2^k-m$. Hence $f(2m)=2^{k+1}-2m$ and $f(2m+1)=2^{k+1}-2m-1$, as claimed. The step used the case $m$, about half of $n$, which is why strong induction ({{ref:thm-strong}}) is needed.

__Solve.__ $f(x)=19$ means $x=2^{k+1}-19$ with $2^k\le x$, that is, $2^k\ge19$, so $k\ge5$. The solutions are $45,109,237,493,1005,2029,\dots$, and those not exceeding $2019$ have sum $1889$.`
    },
    "p-amc04": {
      kind: "practice", slug: "2004-amc-12a-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`We prove $f(2^n)=2^{n(n-1)/2}$ for $n\ge0$. The base case is $f(1)=1$. If it holds for $n$, then $f(2^{n+1})=2^n\,f(2^n)=2^{n+n(n-1)/2}=2^{(n+1)n/2}$. At $n=100$: $2^{4950}$, choice (D).`
    },
    "p-hmmt24": {
      kind: "practice", slug: "2024-hmmt-november-general-5",
      answer: "156", prompt: "Enter the sum.",
      solution: String.raw`__The rule.__ The conditions say $f(3n)=3f(n)$ and $f(3n+1)=f(3n+2)=3f(n)+1$.

__The pattern.__ We claim that $f(m)$ is the number whose base-$3$ digits are those of $m$, with every $2$ replaced by $1$. This holds for $m=0$. For $m\ge1$, write $m=3n+d$ with last digit $d$, so that $n<m$ and $n$ has the remaining digits of $m$. By strong induction $f(n)$ is $n$ with its $2$s replaced by $1$s, and the rule appends the digit $0$ when $d=0$ and $1$ when $d=1$ or $2$.

__Count.__ $13=111_3$, so $f(m)=13$ exactly when $m$ has three base-$3$ digits, each $1$ or $2$. There are $8$ such numbers, and each digit position takes the value $1$ four times and $2$ four times. The sum is $(1+2)\cdot4\cdot(9+3+1)=156$.`
    },
    "pp-power": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $2^n>n^2$ for every integer $n\ge5$.`,
      solution: String.raw`The base case is $32>25$. Suppose $2^n>n^2$ for some $n\ge5$. Then $2^{n+1}>2n^2$, and $2n^2\ge(n+1)^2$ because $n^2-2n-1=(n-1)^2-2\ge14>0$. So $2^{n+1}>(n+1)^2$. The step is valid from $n=3$ on, but the inequality is false at $n=3$ and $n=4$; the base case and the step are both needed.`
    },
    "ex-ahsme98": {
      kind: "example", slug: "1998-ahsme-17",
      title: "One substitution settles it",
      solution: String.raw`__Choose $y$.__ With $y=0$: $f(x)=x+f(0)=x+2$ for every $x$. So $f(1998)=2000$, choice (E).

__Check.__ The substitution used only the instances with $y=0$. The formula satisfies all of them: $f(x+y)=x+y+2=x+f(y)$. So exactly one function has both properties.`
    },
    "ex-smt13": {
      kind: "example", slug: "2013-smt-algebra-4",
      title: "A pair of equations",
      solution: String.raw`__Two instances.__ The map $x\mapsto8-x$ swaps $2$ and $6$. With $x=2$ and $x=6$,
$$f(2)+2f(6)=4,\qquad f(6)+2f(2)=36.$$

__Solve.__ From the second, $f(6)=36-2f(2)$, and the first becomes $f(2)+72-4f(2)=4$, so $f(2)=\tfrac{68}3$.

__The whole function.__ The same elimination at a general $x$ gives $f(x)=\frac{2(8-x)^2-x^2}3$, and indeed $f(x)+2f(8-x)=\frac{2(8-x)^2-x^2+4x^2-2(8-x)^2}3=x^2$. At $x=2$ this is $\frac{72-4}3$, as found.`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-general-1",
      title: "A cycle of three",
      solution: String.raw`__The cycle.__ Let $u(x)=\frac{x-1}x$. Then $u(2)=\frac12$, $u\left(\frac12\right)=-1$ and $u(-1)=2$ ({{ref:fig:cycle}}). In general $u\bigl(u(x)\bigr)=\frac1{1-x}$ and $u\bigl(u(u(x))\bigr)=x$.

__Three instances.__ At $x=2,\frac12,-1$:
$$\begin{aligned}F(2)+F\left(\tfrac12\right)&=3,\\ F\left(\tfrac12\right)+F(-1)&=\tfrac32,\\ F(-1)+F(2)&=0.\end{aligned}$$

__Solve.__ Adding all three, $2\bigl(F(2)+F(\tfrac12)+F(-1)\bigr)=\tfrac92$, so the sum of the three values is $\tfrac94$. Subtracting the middle equation, $F(2)=\tfrac94-\tfrac32=\tfrac34$.`
    },
    "c-cauchy": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f(x+y)=f(x)+f(y)$ for all rational $x$ and $y$, and $f(1)=3$. Find $f(5)+f\left(\frac12\right)$.`,
      answer: "33/2",
      solution: String.raw`$f(2)=f(1)+f(1)=6$, and continuing, $f(5)=15$. Also $f\left(\frac12\right)+f\left(\frac12\right)=f(1)=3$, so $f\left(\frac12\right)=\frac32$. The sum is $\frac{33}2$. In both cases $f(x)=3x$.`
    },
    "ex-pumac10": {
      kind: "example", slug: "2010-pumac-division-a-algebra-6",
      title: "Subtract a known solution",
      solution: String.raw`__A known solution.__ $\frac{x^2}2$ satisfies the equation, since $\frac{(a+b)^2}2=\frac{a^2}2+\frac{b^2}2+ab$. So $g(x)=f(x)-\frac{x^2}2$ satisfies $g(a+b)=g(a)+g(b)$.

__Cauchy on the integers.__ As in the proof of {{ref:thm-cauchy}}, $g(n)=n\,g(1)$ for every integer $n$. Write $c=g(1)$.

__The data.__ $f(75)-f(51)=24c+\frac{75^2-51^2}2=24c+1512=1230$, so $c=-\frac{282}{24}=-\frac{47}4$.

__The answer.__ $f(100)=100c+5000=-1175+5000=3825$.`
    },
    "c-mult": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f(xy)=f(x)+f(y)$ for all positive $x$ and $y$, with $f(2)=1$ and $f(3)=2$. Find $f(18)+f\left(\frac16\right)$.`,
      answer: "2",
      solution: String.raw`$f(18)=f(2)+f(3)+f(3)=5$. With $x=y=1$, $f(1)=0$, so $f(6)+f\left(\frac16\right)=f(1)=0$ and $f\left(\frac16\right)=-f(6)=-3$. The sum is $2$.`
    },
    "p-amc01": {
      kind: "practice", slug: "2001-amc-12-9",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$600=500\cdot\frac65$, so $f(600)=\dfrac{f(500)}{6/5}=\dfrac52$, choice (C).`
    },
    "p-columbus12": {
      kind: "practice", slug: "2012-columbus-state-tournament-42",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Replacing $x$ by $\frac1x$: $f\left(\frac1x\right)-4f(x)=\frac1x$. Multiply this by $4$ and add it to the original: $-15f(x)=x+\frac4x$, so $f(x)=-\frac1{15}\left(x+\frac4x\right)$. For $x>0$, $x+\frac4x-4=\left(\sqrt x-\frac2{\sqrt x}\right)^2\ge0$, with equality at $x=2$. So the least value of $\lvert f(x)\rvert$ is $\frac4{15}$, choice (a).`
    },
    "p-hmmt08": {
      kind: "practice", slug: "2008-hmmt-february-algebra-4",
      answer: "-49", prompt: "Enter $f(10)$.",
      solution: String.raw`Choose $y$ to make the two unknown arguments agree: $2x+y=3x-y$ when $y=\frac x2$. Then $f(2x+y)$ and $f(3x-y)$ cancel, leaving $f(x)+\frac52x^2=2x^2+1$, so $f(x)=1-\frac{x^2}2$. Check: with this $f$, the two sides differ by $-\frac{x^2}2-\frac{(2x+y)^2}2+5xy+\frac{(3x-y)^2}2-2x^2=0$. So $f(10)=-49$.`
    },
    "p-ahsme79": {
      kind: "practice", slug: "1979-ahsme-26",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $x=y=0$: $2f(0)=f(0)-1$, so $f(0)=-1$. With $y=1$: $f(x+1)=f(x)+x+2$. Induction in both directions from $f(0)=-1$ gives $f(n)=\frac{n(n+3)}2-1$ for every integer $n$ (the difference of consecutive values of this formula is $n+2$). Then $f(n)=n$ means $n^2+n-2=0$, so $n=1$ or $n=-2$: one integer other than $1$, choice (B).`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-spring-amc-10a-18",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(1)=f(1)+f(1)$ gives $f(1)=0$, and then $f\left(\frac1b\right)=-f(b)$. So for $x=p_1^{e_1}\cdots p_k^{e_k}$ with integer exponents, $f(x)=e_1p_1+\dots+e_kp_k$. The choices give $17-5\cdot2=7$, $11-4\cdot2=3$, $7-2\cdot3=1$, $7-2-3=2$ and $2\cdot5-11=-1$. Only $\frac{25}{11}$ gives a negative value, choice (E).`
    },
    "p-chmmc15": {
      kind: "practice", slug: "2015-chmmc-individual-9",
      hints: [String.raw`Starting from $3$, where do $x\mapsto\frac1{1-x}$ and $x\mapsto1-\frac1x$ lead?`],
      answer: "113/9", prompt: "Enter $f(3)$.",
      solution: String.raw`The map $x\mapsto\frac1{1-x}$ sends $3\mapsto-\frac12\mapsto\frac23\mapsto3$, and $1-\frac1x$ is its inverse. Writing the equation at the three points of the cycle:
$$\begin{aligned}f(3)+f\left(-\tfrac12\right)-f\left(\tfrac23\right)&=25,\\ f\left(-\tfrac12\right)+f\left(\tfrac23\right)-f(3)&=4,\\ f\left(\tfrac23\right)+f(3)-f\left(-\tfrac12\right)&=\tfrac19.\end{aligned}$$
Adding the first and third, $2f(3)=25+\frac19$, so $f(3)=\frac{113}9$.`
    },
    "ex-columbus10": {
      kind: "example", slug: "2010-columbus-state-tournament-32",
      title: "A difference that telescopes",
      solution: String.raw`__Rewrite with one argument.__ Put $t=2x+1$. The equation says $f(t)-f(t-2)=\frac{t-1}2$ for every $t$.

__Telescope.__ Stepping from $1$ to $2011$ by $2$,
$$\begin{aligned}f(2011)&=f(1)+\sum_{\substack{t=3\\t\text{ odd}}}^{2011}\frac{t-1}2\\&=0+(1+2+\dots+1005)\\&=\frac{1005\cdot1006}2=505515,\end{aligned}$$
choice (C).`
    },
    "ex-aime94": {
      kind: "example", slug: "1994-aime-3",
      title: "A sum that alternates",
      solution: String.raw`__Step two at a time.__ Subtracting the equation at $x-1$ from the equation at $x$: $f(x)-f(x-2)=x^2-(x-1)^2=2x-1$.

__Reach the right parity.__ $94-19$ is odd, so first use the original equation once: $f(20)=400-f(19)=306$.

__Telescope.__ From $20$ to $94$ in steps of $2$:
$$\begin{aligned}f(94)&=f(20)+\sum_{x=22,24,\dots,94}(2x-1)\\&=306+2\cdot\frac{37(22+94)}2-37\\&=306+4255=4561.\end{aligned}$$
The remainder on division by $1000$ is $561$.`
    },
    "c-ratio": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f(x+1)=2f(x)$ for every $x$, and $f(0)=3$. Find $f(5)+f(-1)$.`,
      answer: "195/2",
      solution: String.raw`Forward, $f(5)=2^5\cdot3=96$. Backward, $f(-1)=\frac{f(0)}2=\frac32$. The sum is $\frac{195}2$.`
    },
    "c-alt": {
      kind: "checkpoint",
      q: String.raw`A function on the integers satisfies $f(x)+f(x-1)=x^2$ for every integer $x$, and $f(0)=0$. Find $f(6)$.`,
      answer: "21",
      solution: String.raw`One step at a time, $f(x)=x^2-f(x-1)$: $f(1)=1$, $f(2)=4-1=3$, $f(3)=9-3=6$, $f(4)=16-6=10$, $f(5)=25-10=15$, $f(6)=36-15=21$. (These are the triangular numbers $\frac{x(x+1)}2$, and indeed $\frac{x(x+1)}2+\frac{(x-1)x}2=x^2$.)`
    },
    "ex-squeeze": {
      kind: "example",
      title: "Two inequalities make an equation",
      problem: String.raw`A function $f$ on the real numbers satisfies $f(x)\le x$ and $f(x+y)\le f(x)+f(y)$ for all real $x$ and $y$. Prove that $f(x)=x$ for every $x$.`,
      solution: String.raw`__Neither condition is enough alone.__ The function $x-1$ satisfies the first condition but not the second, since at $x=y=0$ it would need $-1\le-2$. The function $2x$ satisfies the second, with equality, but not the first, since $2>1$ at $x=1$. So the proof must use both, and what it needs is a bound on $f(x)$ from below, to set against $f(x)\le x$.

__The value at $0$.__ With $x=y=0$ the second condition says $f(0)\le2f(0)$, so $f(0)\ge0$. The first says $f(0)\le0$. So $f(0)=0$.

__A bound from below.__ With $y=-x$ the second condition gives $f(0)\le f(x)+f(-x)$, and the first condition at $-x$ gives $f(-x)\le-x$. So
$$0\le f(x)+f(-x)\le f(x)-x,$$
that is, $f(x)\ge x$.

__The squeeze.__ Now $x\le f(x)\le x$, so $f(x)=x$ for every $x$. Conversely $f(x)=x$ satisfies both conditions, the second with equality, so exactly one function has both properties.

__What signaled it.__ The conditions are inequalities, yet the problem asks for the function. An inequality can only give a value when it is paired with an inequality the other way, so the search is for a substitution that turns the bound around; here $y=-x$ did it, by bringing $f(-x)$ in where the first condition could bound it.`
    },
    "p-columbus18": {
      kind: "practice", slug: "2018-columbus-state-tournament-30",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x\ge4$, $f(x+1)=\frac x{x-3}f(x)$, so for $n\ge5$
$$\begin{aligned}f(n)&=6\prod_{x=4}^{n-1}\frac x{x-3}=6\cdot\frac{(n-1)(n-2)(n-3)}{3\cdot2\cdot1}\\&=(n-1)(n-2)(n-3),\end{aligned}$$
since the product telescopes to its last three numerators over its first three denominators. This also holds at $n=4$. The product $f(5)f(8)\cdots f(2018)$ is $(4\cdot3\cdot2)(7\cdot6\cdot5)\cdots(2017\cdot2016\cdot2015)=2017!$, choice (C).`
    },
    "p-umd10": {
      kind: "practice", slug: "2010-umd-hsmc-part-i-16",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Going up one step at a time, $f(x+3)\le f(x+2)+1\le f(x+1)+2\le f(x)+3\le f(x+3)$. The two ends are equal, so every inequality in the chain is an equality, and in particular $f(x+1)=f(x)+1$ for every $x$. Hence $f(2010)=f(1)+2009=2009$, choice (C).`
    },
    "p-lehigh00": {
      kind: "practice", slug: "2000-lehigh-math-contest-20",
      hints: [String.raw`How is $f(2)+f(3)+\dots+f(2001)$ related to the sum you want?`],
      answer: "-1000/3", prompt: "Enter the sum.",
      solution: String.raw`Let $S=f(1)+\dots+f(2000)$. Adding the equation for $m=1,\dots,2000$, the left side is $f(2)+\dots+f(2001)=S-f(1)+f(2001)=S$. The right side is $(1-2+3-4+\dots-2000)-2S=-1000-2S$. So $3S=-1000$ and $S=-\frac{1000}3$.`
    },
    "c-commute": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f\bigl(f(x)\bigr)=x+2$ for every $x$, and $f(0)=5$. Find $f(4)$.`,
      answer: "9",
      solution: String.raw`Apply $f$ to both sides: $f\bigl(f(f(x))\bigr)=f(x+2)$. The left side is also $f(f(\,\cdot\,))$ applied to $f(x)$, which is $f(x)+2$. So $f(x+2)=f(x)+2$, and $f(2)=7$, $f(4)=9$.`
    },
    "ex-fixed": {
      kind: "example",
      title: "Fixed points go to fixed points",
      problem: String.raw`A function $f$ satisfies $f\bigl(f(x)\bigr)=x^2-x+1$ for every real $x$. Find $f(1)$ and $f(0)$.`,
      solution: String.raw`__The fixed points of $g(x)=x^2-x+1$.__ $g(x)=x$ means $(x-1)^2=0$, so $1$ is the only fixed point.

__$f(1)$.__ By {{ref:thm-ff}}, $g\bigl(f(1)\bigr)=f\bigl(g(1)\bigr)=f(1)$, so $f(1)$ is a fixed point of $g$. Hence $f(1)=1$.

__$f(0)$.__ Since $g(0)=1$, the theorem at $x=0$ gives $g\bigl(f(0)\bigr)=f(1)=1$, that is, $f(0)^2-f(0)=0$. So $f(0)=0$ or $f(0)=1$. If $f(0)=0$, then $f\bigl(f(0)\bigr)=f(0)=0$, but $g(0)=1$. So $f(0)=1$.

__What was not used.__ We never found a formula for $f$, and the problem does not need one. Whether some function satisfies the equation is a separate, harder question; what we proved is that any such function has $f(0)=f(1)=1$.`
    },
    "ex-aime84": {
      kind: "example", slug: "1984-aime-7",
      title: "Working down from the boundary",
      solution: String.raw`__Near $1000$.__ $f(999)=f\bigl(f(1004)\bigr)=f(1001)=998$, $f(998)=f\bigl(f(1003)\bigr)=f(1000)=997$, $f(997)=f\bigl(f(1002)\bigr)=f(999)=998$, $f(996)=f\bigl(f(1001)\bigr)=f(998)=997$, $f(995)=f\bigl(f(1000)\bigr)=f(997)=998$.

__Guess.__ For $n<1000$, $f(n)=997$ when $n$ is even and $998$ when $n$ is odd.

__Proof by induction downward.__ The guess holds for $995\le n\le999$. Let $n\le994$ and suppose it holds for every integer from $n+1$ to $999$. Then $n+5\le999$ has the opposite parity to $n$. If $n$ is even, $f(n+5)=998$ and $f(n)=f(998)=997$; if $n$ is odd, $f(n+5)=997$ and $f(n)=f(997)=998$. (This is strong induction counted downward: the case $n$ uses the cases $n+5$, $997$ and $998$.)

So $f(84)=997$.`
    },
    "c-selfref": {
      kind: "checkpoint",
      q: String.raw`For integers $n$, let $f(n)=n-2$ when $n\ge10$ and $f(n)=f\bigl(f(n+3)\bigr)$ when $n<10$. Find $f(5)$.`,
      answer: "8",
      solution: String.raw`Work down from the boundary. $f(9)=f\bigl(f(12)\bigr)=f(10)=8$, $f(8)=f\bigl(f(11)\bigr)=f(9)=8$, $f(7)=f\bigl(f(10)\bigr)=f(8)=8$, $f(6)=f\bigl(f(9)\bigr)=f(8)=8$, and $f(5)=f\bigl(f(8)\bigr)=f(8)=8$.`
    },
    "p-umd17": {
      kind: "practice", slug: "2017-umd-hsmc-part-i-22",
      hints: [String.raw`Which number does $f$ send to $-552$, and what does $f$ do to order?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(x)=x^3+4x-8$ is increasing (a sum of increasing functions, A2.5.1), so $f(u)<f(v)$ exactly when $u<v$. Since $f(-8)=-512-32-8=-552$, the inequality reads $f(-8)<f\bigl(f(x)\bigr)<f(4x)$, which is equivalent to $-8<f(x)<4x$. The first part is $x^3+4x>0$, that is, $x>0$; the second is $x^3<8$, that is, $x<2$. So $0<x<2$ and $b-a=2$, choice (B).`
    },
    "p-umd99": {
      kind: "practice", slug: "1999-umd-hsmc-part-i-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By (ii), $f$ is increasing, so it is one-to-one. Then (iii), $f\bigl(f(n)\bigr)=f(n)$, gives $f(n)=n$ for every $n$. The identity function satisfies all three conditions, so there is exactly one such function, choice (B).`
    },
    "p-lehigh20": {
      kind: "practice", slug: "2020-lehigh-math-contest-30",
      answer: "2201", prompt: "Enter $f(2020)$.",
      solution: String.raw`Near the boundary: $f(2200)=f(2203)=2201$, $f(2199)=f(2202)=2200$, $f(2198)=f(2201)=2199$, $f(2197)=f(2200)=2201$, $f(2196)=f(2199)=2200$. The values repeat with period $3$: for $n\le2200$, $f(n)$ is $2201$, $2200$ or $2199$ according as $2200-n$ is $0$, $1$ or $2$ modulo $3$. A downward induction as in {{ref:ex-aime84}} proves it: for $n\le2195$, $n+5\le2200$, and $f(n)=f\bigl(f(n+5)\bigr)$ is a value of $f$ at $2199$, $2200$ or $2201$. Since $2200-2020=180$ is divisible by $3$, $f(2020)=2201$.`
    },
    "c-negate": {
      kind: "checkpoint",
      q: String.raw`Which is the negation of "for every $x$ there is a $y$ with $f(y)>f(x)$"?`,
      choices: [String.raw`There is an $x$ such that $f(y)\le f(x)$ for every $y$.`, String.raw`For every $x$ and every $y$, $f(y)\le f(x)$.`, String.raw`There are $x$ and $y$ with $f(y)\le f(x)$.`, String.raw`For every $x$ there is a $y$ with $f(y)\le f(x)$.`],
      answer: "A",
      solution: String.raw`The outer "for every" becomes "there is", the inner "there is" becomes "for every", and $>$ becomes $\le$. The statement says that $f$ has no largest value; its negation says that $f$ has a largest value, attained at $x$.`
    },
    "ex-sqrt": {
      kind: "example",
      title: "Squaring is not reversible",
      problem: String.raw`Solve $\sqrt{x+5}=x-1$.`,
      solution: String.raw`__Square.__ $x+5=x^2-2x+1$, so $x^2-3x-4=0$ and $(x-4)(x+1)=0$.

__Check.__ At $x=4$: $\sqrt9=3=4-1$. At $x=-1$: $\sqrt4=2$, but $x-1=-2$. So the only solution is $x=4$.

__Why a false root appeared.__ Squaring turns $a=b$ into $a^2=b^2$, which also holds when $a=-b$; and $x=-1$ solves $\sqrt{x+5}=-(x-1)$. The step was an implication, not an equivalence. It becomes one if the condition $x-1\ge0$ is kept beside the squared equation, and that condition rejects $x=-1$ at once.`
    },
    "ex-hmmt17": {
      kind: "example", slug: "2017-hmmt-february-algebra-and-number-theory-3",
      title: "Candidates, then checks",
      solution: String.raw`__Necessary conditions.__ With $y=x$: $f(x)^2=f(0)$ for every $x$. With $x=y=0$: $f(0)^2=f(0)$, so $f(0)$ is $0$ or $1$.
- If $f(0)=0$, then $f(x)^2=0$, so $f(x)=0$ for every $x$.
- If $f(0)=1$, then $x=0$ gives $f(-y)=f(y)$, and $y=-x$ gives $f(2x)=f(x)f(-x)=f(x)^2=1$ for every $x$. So $f(x)=1$ for every $x$.

__Sufficiency.__ Both candidates satisfy the equation: $0\cdot0=0$ and $1\cdot1=1$.

__Answer.__ $f(2017)$ is $0$ or $1$. The check matters: the necessary conditions alone do not show that either constant really is a solution.`
    },
    "ex-hmmt15": {
      kind: "example", slug: "2015-hmmt-november-general-6",
      title: "A value that is free",
      solution: String.raw`__What "good" means.__ $n$ is good if for every integer $m$ there is a function satisfying the equation with $f(n)=m$. So $n$ is not good if some $m$ is impossible.

__One value is almost always impossible.__ Take $x=n$: $f\bigl(f(n)+2n+20\bigr)=15$. If $f(n)=-n-20$, the inner argument is $n$ itself, so the equation says $f(n)=15$, and then $-n-20=15$, that is, $n=-35$. So for every $n\ne-35$, the value $m=-n-20$ is impossible, and $n$ is not good.

__$-35$ is good.__ Given $m$, let $f(-35)=m$ and $f(x)=15$ for every other $x$. For $x\ne-35$ the argument is $15+2x+20=2x+35$, which is not $-35$, so $f$ of it is $15$. For $x=-35$ the argument is $m-50$; if $m\ne15$ it is not $-35$ and $f$ of it is $15$, and if $m=15$ it is $-35$ and $f(-35)=15$. The equation holds in every case.

So $-35$ is the only good integer, and the sum is $-35$.`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-general-19",
      answer: "8", prompt: "Enter $f(3)$.",
      solution: String.raw`With $y=0$: $f(1)=f(x)\bigl(f(0)+1\bigr)$ for every $x$. A quadratic is not constant, so $f(0)=-1$, and then $f(1)=0$. Write $f(x)=ax^2+bx-1$ with $a\ne0$ and $a+b=1$. Comparing the coefficients of $x^2y^2$ on the two sides, $a=a^2$, so $a=1$ and $b=0$. Check: with $f(x)=x^2-1$, both sides are $x^2y^2+2xy$. So $f(3)=8$. The hypothesis "quadratic" is needed: $f(x)=x-1$ also satisfies the equation, with $f(0)\ne0$.`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-12b-22",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $a=b=0$: $2f(0)=2f(0)^2$, so $f(0)$ is $0$ or $1$. With $a=b=\frac12$: $f(1)+f(0)=2f\left(\frac12\right)^2\ge0$, so $f(1)\ge-f(0)\ge-1$. Hence $f(1)=-2$ is impossible, choice (E). The question asks only which value cannot occur, but the others do: the constants $0$ and $1$ are solutions, $\frac{t^x+t^{-x}}2$ with $t=2+\sqrt3$ is a solution with $f(1)=2$, and $\cos\pi x$ (A2.18) gives $f(1)=-1$.`
    },
    "p-euler": {
      kind: "practice",
      problem: String.raw`The numbers $n^2+n+41$ are prime for $n=0,1,2,\dots,39$. Find the smallest $n\ge0$ for which $n^2+n+41$ is not prime.`,
      answer: "40",
      solution: String.raw`At $n=40$, $n^2+n+41=40\cdot41+41=41^2$. Forty cases of a pattern did not prove it; one counterexample refuted it. (At $n=41$ the value is $41\cdot43$.)`
    },
    "c-star": {
      kind: "checkpoint",
      q: String.raw`Define $x\star y=x+y+xy$. Compute $(1\star2)\star3$.`,
      answer: "23",
      solution: String.raw`$1\star2=1+2+2=5$, and $5\star3=5+3+15=23$.`
    },
    "ex-star": {
      kind: "example",
      title: "The disguise removed",
      problem: String.raw`For $x\star y=x+y+xy$, show that $(x\star y)+1=(x+1)(y+1)$. Use it to compute $1\star2\star3\star\dots\star10$, and to find the identity of $\star$ and the numbers that have inverses.`,
      solution: String.raw`__The disguise.__ $(x\star y)+1=x+y+xy+1=(x+1)(y+1)$. Write $\hat x=x+1$. Then $\widehat{x\star y}=\hat x\,\hat y$: the operation is ordinary multiplication, seen through the shift by $1$.

__Consequences.__ Multiplication is commutative and associative, so $\star$ is too, and parentheses do not matter. Hence $1\star2\star\dots\star10=2\cdot3\cdots11-1=11!-1=39{,}916{,}799$.

__Identity and inverses.__ $e$ is an identity when $(e+1)(y+1)=y+1$ for every $y$, that is, $e=0$. An inverse of $x$ is a $y$ with $(x+1)(y+1)=1$, that is, $y=\frac1{x+1}-1=-\frac x{x+1}$; it exists unless $x=-1$. The number $-1$ has the opposite property: $(-1)\star y=-1$ for every $y$.`
    },
    "c-identity": {
      kind: "checkpoint",
      q: String.raw`Let $a\circ b=a+2b$ on the real numbers. How many of these are true: (i) $\circ$ is commutative; (ii) $0$ is a left identity; (iii) $0$ is a right identity; (iv) $\circ$ is associative?`,
      answer: "1",
      solution: String.raw`(i) is false: $1\circ0=1$ but $0\circ1=2$. (ii) is false: $0\circ b=2b$. (iii) is true: $a\circ0=a$. (iv) is false: $(a\circ b)\circ c=a+2b+2c$ but $a\circ(b\circ c)=a+2b+4c$. So one is true; $0$ is a right identity without being an identity.`
    },
    "ex-columbus20": {
      kind: "example", slug: "2020-columbus-state-tournament-25",
      title: "An element that erases the past",
      solution: String.raw`__Look for a special element.__ For every $x\ne-2$, $x\circ2=\dfrac{x+2}{2x+4}=\dfrac12$. Whatever the long computation produces before "$\circ\,2$", the result after it is $\frac12$, provided that value is not $-2$. It is not: $a\circ b$ is positive when $a$ and $b$ are, and every number from $2020$ down to $3$ is positive.

__Finish.__ $\frac12\circ1=\dfrac{3/2}{9/2}=\dfrac13$, and $\frac13\circ0=\dfrac{1/3}{4}=\dfrac1{12}$, choice (D).

__Why the parentheses matter.__ $\circ$ is commutative, but it is not associative: $(1\circ1)\circ0=\frac25\cdot\frac14=\frac1{10}$, while $1\circ(1\circ0)=1\circ\frac14=\frac{5/4}{17/4}=\frac5{17}$. The problem fixes the order, and the order is what makes the collapse at $2$ useful.`
    },
    "p-ahsme82": {
      kind: "practice", slug: "1982-ahsme-7",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`This is the operation of {{ref:ex-star}}: $(x\ast y)+1=(x+1)(y+1)$. So (A) and (E) hold, (D) holds because $0$ is the identity, and (C) holds because both sides are $x^2+2x-1$. For (B), $x\ast (y+z)-\bigl((x\ast y)+(x\ast z)\bigr)=(x+1)(y+z+1)-1-(x+1)(y+z+2)+2=-x$, which is not $0$ at $x=1$. Choice (B).`
    },
    "p-ahsme74": {
      kind: "practice", slug: "1974-ahsme-6",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\dfrac1{x\ast y}=\dfrac{x+y}{xy}=\dfrac1x+\dfrac1y$: in reciprocals, $\ast$ is addition. Addition is commutative and associative, so $\ast$ is too; for example $\frac1{(x\ast y)\ast z}=\frac1x+\frac1y+\frac1z=\frac1{x\ast (y\ast z)}$. Choice (D).`
    },
    "ex-cmimc17": {
      kind: "example",
      title: "Two thousand operations at once",
      slug: "2017-cmimc-algebra-2",
      solution: String.raw`__Undo the disguise.__ For nonzero $x,y$ with $x+y\ne0$, $\frac1{x\circ y}=\frac{x+y}{xy}=\frac1x+\frac1y$. So $\circ$ is addition of reciprocals, and the nested expression has reciprocal
$$\frac1{2^1}+\frac1{2^2}+\dots+\frac1{2^{2017}}=1-\frac1{2^{2017}}.$$
Every intermediate value is positive, so no step divides by $0$.

The value is $\dfrac1{1-2^{-2017}}=\dfrac{2^{2017}}{2^{2017}-1}$.`
    },

    "p-amc11": {
      kind: "practice", slug: "2011-amc-10b-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`I: $x@(y+z)=\frac{x+y+z}2$, but $(x@y)+(x@z)=\frac{2x+y+z}2$; they differ when $x\ne0$. II: $x+\frac{y+z}2=\frac{(x+y)+(x+z)}2$, true. III: $x@(y@z)=\frac{2x+y+z}4$ and $(x@y)@(x@z)=\frac{2x+y+z}4$, true. Choice (E).`
    },
    "r-lehigh25": {
      kind: "practice", slug: "2025-lehigh-math-contest-6",
      answer: "2/3", prompt: "Enter the sum.",
      solution: String.raw`The sum of the coefficients is $f(1)$. With $x=1$: $2f(1)+f(0)=1$; with $x=0$: $2f(0)+f(1)=0$. So $f(0)=-\frac12f(1)$ and $\frac32f(1)=1$, giving $f(1)=\frac23$.`
    },
    "r-duke07": {
      kind: "practice", slug: "2007-duke-math-meet-individual-6",
      answer: "31/24", prompt: "Enter $f(2)$.",
      solution: String.raw`The maps $x\mapsto1-\frac1x$ and $x\mapsto\frac1{1-x}$ send $2$ to $\frac12$ and $-1$, and the three numbers $2,\frac12,-1$ form a cycle. At $x=2$, $\frac12$ and $-1$ the equation gives
$$\begin{aligned}f\left(\tfrac12\right)+2f(-1)+3f(2)&=4,\\ f(-1)+2f(2)+3f\left(\tfrac12\right)&=\tfrac14,\\ f(2)+2f\left(\tfrac12\right)+3f(-1)&=1.\end{aligned}$$
Solving the system, $f(2)=\frac{31}{24}$ (with $f\left(\frac12\right)=-\frac{23}{24}$ and $f(-1)=\frac{13}{24}$, which satisfy all three).`
    },
    "r-utah14": {
      kind: "practice", slug: "2014-utah-state-math-contest-senior-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Use the relation backward, $\Gamma(t)=\frac{\Gamma(t+1)}t$: $\Gamma\left(-\frac12\right)=\frac{\Gamma(1/2)}{-1/2}=-2\sqrt\pi$, and $\Gamma\left(-\frac32\right)=\frac{-2\sqrt\pi}{-3/2}=\frac{4\sqrt\pi}3$, choice (E).`
    },
    "r-period": {
      kind: "practice",
      problem: String.raw`A function satisfies $f(x+2)=-f(x)$ for every $x$, with $f(1)=3$ and $f(2)=5$. Find $f(2025)+f(2026)$.`,
      answer: "8",
      solution: String.raw`$f(x+4)=-f(x+2)=f(x)$, so $f$ has period $4$ (A2.5.6). Since $2025=1+4\cdot506$ and $2026=2+4\cdot506$, the sum is $f(1)+f(2)=8$.`
    },
    "r-umd00": {
      kind: "practice", slug: "2000-umd-hsmc-part-i-24",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`By symmetry, $f(0,y)=f(y,0)=y$. Stepping $x$ up from $0$, each step adds $y+1$, so $f(x,y)=y+x(y+1)$. Then $f(12,5)=5+72=77$, choice (E).`
    },
    "r-ahsme73": {
      kind: "practice", slug: "1973-ahsme-5",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $a@b=\frac{a+b}2$. I is false: $(a@b)@c=\frac{a+b+2c}4$ and $a@(b@c)=\frac{2a+b+c}4$. II is true. III is false: $a@(b+c)=\frac{a+b+c}2$, but $(a@b)+(a@c)=\frac{2a+b+c}2$. IV is true: $a+(b@c)=\frac{2a+b+c}2=(a+b)@(a+c)$. V is false: $a@e=a$ needs $e=a$, which depends on $a$. Choice (D).`
    },
    "r-amc03": {
      kind: "practice", slug: "2003-amc-10a-6",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$x\heartsuit0=\lvert x\rvert$, which is not $x$ when $x=-1$. So (C) is not true. The others hold for all $x$ and $y$.`
    },
    "r-ahsme70": {
      kind: "practice", slug: "1970-ahsme-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(a\ast b)^n=(a^b)^n=a^{bn}=a\ast(bn)$, so (D) holds. The others fail: $2^3\ne3^2$; $2^{(3^2)}=512$ but $(2^3)^2=64$; and $a\ast b^n=a^{b^n}$ but $(a\ast n)\ast b=a^{nb}$.`
    },
    "r-umd06": {
      kind: "practice", slug: "2006-umd-hsmc-part-i-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`We prove $f(x,y)=x$ by induction on $y$. It holds for $y=0$. If $f(x,y)=x$ for every $x$, then $f(x,y+1)=f\bigl(f(x,y),y\bigr)=f(x,y)=x$. So the five values are $10,11,12,13,14$, and the largest is $f(14,11)$, choice (E).`
    },
    "r-ahsme71": {
      kind: "practice", slug: "1971-ahsme-6",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2ab$ is commutative and associative ($(a\ast b)\ast c=4abc=a\ast (b\ast c)$), and $\frac12$ is the identity since $a\ast \frac12=a$. The inverse of $a$ satisfies $2ab=\frac12$, so it is $\frac1{4a}$, not $\frac1{2a}$: $a\ast \frac1{2a}=1$. So (E) is not true.`
    },
    "r-umd09": {
      kind: "practice", slug: "2009-umd-hsmc-part-i-20",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`At $x=4$ and $x=\frac14$: $f(4)+5f\left(\frac14\right)=7$ and $f\left(\frac14\right)+5f(4)=\frac{13}4$. From the second, $f\left(\frac14\right)=\frac{13}4-5f(4)$, and the first becomes $-24f(4)+\frac{65}4=7$, so $f(4)=\frac{37}{96}$, choice (E).`
    },
    "r-factorial": {
      kind: "practice",
      problem: String.raw`Compute $1\cdot1!+2\cdot2!+3\cdot3!+\dots+7\cdot7!$.`,
      answer: "40319",
      solution: String.raw`Small cases suggest $\sum_{k=1}^nk\cdot k!=(n+1)!-1$: $1$, $5$, $23$. By induction, $(n+1)!-1+(n+1)(n+1)!=(n+2)(n+1)!-1=(n+2)!-1$. At $n=7$: $8!-1=40{,}319$.`
    },
    "rp-cubes": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $1^3+2^3+\dots+n^3=\left(\dfrac{n(n+1)}2\right)^2$ for every integer $n\ge1$.`,
      solution: String.raw`For $n=1$ both sides are $1$. If the formula holds for $n$, then
$$\begin{aligned}&\left(\frac{n(n+1)}2\right)^2+(n+1)^3\\&\quad=(n+1)^2\left(\frac{n^2}4+n+1\right)\\&\quad=(n+1)^2\cdot\frac{(n+2)^2}4,\end{aligned}$$
which is the formula for $n+1$.`
    },
    "rp-ffinj": {
      kind: "practice", proof: true,
      problem: String.raw`A function $f$ on the real numbers satisfies $f\bigl(f(x)\bigr)=x+1$ for every $x$. Prove that $f$ is one-to-one and that $f(x+1)=f(x)+1$ for every $x$.`,
      solution: String.raw`If $f(a)=f(b)$, then $f\bigl(f(a)\bigr)=f\bigl(f(b)\bigr)$, so $a+1=b+1$ and $a=b$. By {{ref:thm-ff}} with $g(x)=x+1$, $f(x+1)=f\bigl(g(x)\bigr)=g\bigl(f(x)\bigr)=f(x)+1$.`
    },
    "ch-ahsme87": {
      kind: "practice", slug: "1987-ahsme-29",
      hints: [String.raw`For which $n$ is $t_n>1$, and for which is $t_n<1$?`, String.raw`Which value comes just before $\frac{19}{87}$ in the sequence, and which before that?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Which side of $1$.__ By strong induction, every $t_n$ is positive, $t_n>1$ for even $n$ (it is $1$ plus a positive number) and $t_n<1$ for odd $n>1$ (it is the reciprocal of a number greater than $1$). So the value of $t_n$ tells us whether $n$ is even or odd.

__Backward.__ A value below $1$ comes from an odd $n$, and $t_{n-1}$ is its reciprocal; a value above $1$ comes from an even $n$, and $t_{n/2}$ is $1$ less. Starting from $\frac{19}{87}$, the values run back
$$\begin{gathered}\tfrac{19}{87},\tfrac{87}{19},\tfrac{68}{19},\tfrac{49}{19},\tfrac{30}{19},\tfrac{11}{19},\\\tfrac{19}{11},\tfrac8{11},\tfrac{11}8,\tfrac38,\tfrac83,\tfrac53,\\\tfrac23,\tfrac32,\tfrac12,2,1.\end{gathered}$$

__Forward again.__ The value $1$ is $t_1$. Reading the chain from the end, each step either doubles the index or adds $1$: the indices are $1$, $2$, $3$, $6$, $7$, $14$, $28$, $29$, $58$, $59$, $118$, $119$, $238$, $476$, $952$, $1904$, $1905$. So $n=1905$, whose digit sum is $15$, choice (A).`
    },
    "ch-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-algebra-8",
      hints: [String.raw`Starting from $2007$, where does $x\mapsto1-\frac1x$ lead after one, two and three steps?`],
      answer: "ln(2007/2006)", prompt: "Enter $f(2007)$, writing ln for the natural logarithm.",
      solution: String.raw`The map $u(x)=1-\frac1x$ sends $2007\mapsto\frac{2006}{2007}\mapsto-\frac1{2006}\mapsto2007$, and all three numbers are in $A$. Writing $a,b,c$ for $f$ at these points,
$$\begin{aligned}a+b&=\log2007,\\ b+c&=\log\tfrac{2006}{2007},\\ c+a&=\log\tfrac1{2006}.\end{aligned}$$
So $a=\frac12\left(\log2007-\log\tfrac{2006}{2007}+\log\tfrac1{2006}\right)=\frac12\cdot2\log\tfrac{2007}{2006}=\log\tfrac{2007}{2006}$.`
    },
    "ch-aime01": {
      kind: "practice", slug: "2001-aime-ii-8",
      hints: [String.raw`What does the graph of $f$ look like on $[3^k,3^{k+1}]$?`],
      answer: "429", prompt: "Enter $x$.",
      solution: String.raw`__The shape.__ For $x$ in $[3^k,3^{k+1}]$, $f(x)=3^kf\left(\frac x{3^k}\right)=3^k-\lvert x-2\cdot3^k\rvert$: a tent of height $3^k$ over that interval, with its peak at $2\cdot3^k$.

So $2001$ lies in $[729,2187]$, so $f(2001)=729-\lvert2001-1458\rvert=186$.

__The first $x$.__ On the interval with $3^k<186$ every value is below $186$, so the smallest solution lies in $[243,729]$, where $243-\lvert x-486\rvert=186$ gives $x=486\pm57$. The smaller is $429$.`
    },
    "ch-pumac14": {
      kind: "practice", slug: "2014-pumac-division-b-algebra-2",
      hints: [String.raw`What happens along the chain $n,f(n),f\bigl(f(n)\bigr),\dots$? How does each step compare with the step before it?`],
      answer: "2015", prompt: "Enter $f(2014)$.",
      solution: String.raw`__An orbit.__ Fix $n$ and let $a_0=n$, $a_{k+1}=f(a_k)$. The equation at $a_k$ says $a_{k+2}+a_{k+1}=2a_k+3$. Let $e_k=a_{k+1}-a_k-1$. Then $e_{k+1}=a_{k+2}-a_{k+1}-1=2a_k+2-2a_{k+1}=-2e_k$, so $e_k=(-2)^ke_0$.

__The values.__ Adding the differences, $a_k=n+k+e_0\left(1+(-2)+\dots+(-2)^{k-1}\right)=n+k+e_0\cdot\frac{1-(-2)^k}3$ (the geometric sum, {{ref:ex-geom}}).

__Only $e_0=0$ is possible.__ If $e_0>0$, take $k$ even: $a_k=n+k-e_0\frac{2^k-1}3$, which is negative for large $k$, since $2^k$ grows faster than $k$. If $e_0<0$, take $k$ odd: $a_k=n+k+e_0\frac{2^k+1}3$, again negative for large $k$. Both contradict $a_k\ge0$. So $e_0=0$, that is, $f(n)=n+1$ for every $n$.

__Check.__ $f(n)=n+1$ gives $f\bigl(f(n)\bigr)+f(n)=(n+2)+(n+1)=2n+3$. So $f(2014)=2015$.`
    },
    "ch-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-algebra-6",
      hints: [String.raw`What is $f(0)$? What does the equation say when $k=1$?`, String.raw`What does $h=2$, $k=-1$ say about $f(-2)$?`],
      answer: "3", prompt: "Enter the number of functions.",
      solution: String.raw`__$f(0)$.__ With $h=k=0$: $2f(0)=f(0)^2+1$, so $f(0)=1$.

__A recursion.__ Let $c=f(1)$. With $k=1$: $f(h+1)=(c-1)f(h)+1$ for every $h$. At $h=-1$: $1=(c-1)f(-1)+1$, so $c=1$ or $f(-1)=0$.

__Case $c=1$.__ Then $f(h+1)=1$ for every $h$: $f$ is the constant $1$.

__Case $c\ne1$ and $f(-1)=0$.__ The recursion run backward gives $f(-2)=\frac{f(-1)-1}{c-1}=-\frac1{c-1}$, and $f(2)=(c-1)c+1$. With $h=2$, $k=-1$: $f(1)+f(-2)=f(2)f(-1)+1=1$, so $-\frac1{c-1}=1-c$, that is, $(c-1)^2=1$, and $c=0$ or $c=2$. For $c=2$ the recursion gives $f(n)=n+1$; for $c=0$ it gives $f(h+1)=1-f(h)$, so $f(n)$ is $1$ for even $n$ and $0$ for odd $n$. Each case determines $f$ on all of $\mathbb Z$, forward and backward.

__Check.__ All three satisfy the equation: for the constant $1$, $1+1=1+1$; for $n+1$, $(h+k+1)+(hk+1)=(h+1)(k+1)+1$; for the parity function, both sides equal $2$ when $h$ and $k$ are both even, and $1$ when one or both of them are odd. So there are $3$ functions.`
    },
    "ch-aime88": {
      kind: "practice", slug: "1988-aime-8",
      hints: [String.raw`What are $f(1,2)$, $f(2,3)$ and $f(2,4)$? Which familiar function of two integers do they match?`],
      answer: "364", prompt: "Enter $f(14, 52)$.",
      solution: String.raw`__The step.__ The third rule says $f(x,x+y)=\frac{x+y}y\,f(x,y)$. Let $L(x,y)=\operatorname{lcm}(x,y)$. Since $\gcd(x,x+y)=\gcd(x,y)$, we have $L(x,x+y)=\frac{x(x+y)}{\gcd(x,y)}=\frac{x+y}y\,L(x,y)$. So the ratio $\frac fL$ is unchanged when $(x,y)$ becomes $(x,x+y)$, and by symmetry when the larger entry is reduced by the smaller.

__Down to the gcd.__ Reducing the larger entry by the smaller one is the Euclidean algorithm (N1.3); it ends at $(g,g)$ with $g=\gcd(x,y)$, where $\frac fL=\frac gg=1$. So $f=L$ everywhere (strong induction on $x+y$).

So $f(14,52)=\operatorname{lcm}(14,52)=364$.`
    }
  },
  review: { title: "Review Problems", items: ["r-lehigh25", "r-umd09", "r-amc03", "r-period", "r-utah14", "r-umd00", "r-factorial", "r-ahsme70", "r-duke07", "r-ahsme73", "r-umd06", "r-ahsme71", "rp-cubes", "rp-ffinj"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac14", "ch-pumac09", "ch-aime88", "ch-ahsme87", "ch-aime01", "ch-hmmt07"] },
  marks: { hard: ["ch-aime01"] }
};
