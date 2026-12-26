// New curriculum, Algebra II, Chapter A2.5: Odd, Even and Periodic Functions (algebra-2/A2.5).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.5.md (batch plan:
// curriculum/batches/B8-functions-ii.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_05.py; figures by figures/a2_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.5"] = {
  title: "Odd, Even and Periodic Functions",
  opening: {
    body: String.raw`Most of the functions in Chapters A2.2 to A2.4 came with a formula, and a question about them was answered by computing. Many contest problems give no formula at all. They give a property, a relation that holds for every $x$, and one or two values, and ask for a value far away.

{{item:open-shift}}

No formula for $f$ was needed. The relation alone forced a pattern that repeats every $6$, and one value was enough to find another two thousand units away. This chapter studies such properties: a function that only goes up, a graph with a mirror line or a center, a pattern that repeats. Each lets us reason about a function from its shape instead of its values.

Section A2.5.1 treats increasing and decreasing functions in general. Sections A2.5.2 and A2.5.3 study even and odd functions and split any function into an even and an odd part. Section A2.5.4 moves the mirror and the center away from the origin. Sections A2.5.5 and A2.5.6 define periods and find them in relations like the one above.

### What you need

- Functions, domain and range (A1.6, Section A2.1.6); graphs and their translations (A1.6.3).
- Monotonicity of powers, exponentials and logarithms (Chapters A2.2 and A2.4).
- Vertex form and sign charts (A1.8); the remainder theorem (A1.10); the greatest common divisor and Euclid's algorithm (N1.3), in Section A2.5.5.`
  },
  sections: {
    "A2.5.1": {
      body: String.raw`Chapters A2.2 and A2.4 proved that $x^\alpha$ on the positive numbers, $b^x$ and $\log_bx$ are increasing or decreasing, and used it in three ways: to compare two values, to remove the function from both sides of an inequality, and to show that an equation has at most one solution. None of the three used anything about those functions except their direction. Here is the property for any function.

:::definition def-mono | Increasing and decreasing functions | increasing function
Let $f$ be defined on an interval $I$. Then $f$ is __increasing__ on $I$ if $f(x_1)<f(x_2)$ whenever $x_1<x_2$ in $I$, and __decreasing__ on $I$ if $f(x_1)>f(x_2)$ whenever $x_1<x_2$ in $I$. A function that is increasing or decreasing on $I$ is __monotonic__ there. If only $f(x_1)\le f(x_2)$ is required, $f$ is __non-decreasing__; similarly __non-increasing__.
:::

Increasing in this book always means strictly increasing. The definition is a statement about every pair of points, and that is what makes it hard to check by looking at a few values.

{{item:c-def}}

### Building monotonic functions

Few functions are proved monotonic from the definition. Most are built from ones already known.

:::theorem thm-rules | Rules for monotonic functions
Let $f$ and $g$ be defined on an interval $I$.
1. If $f$ and $g$ are increasing on $I$, so is $f+g$; and $cf$ is increasing for every constant $c>0$.
2. If $f$ is increasing on $I$, then $-f$ is decreasing on $I$; if moreover $f>0$ on $I$, then $\dfrac1f$ is decreasing on $I$.
3. Let $g$ be monotonic on $I$, with all its values in an interval $J$ on which $f$ is monotonic. Then $f(g(x))$ is monotonic on $I$: increasing if $f$ and $g$ have the same direction, decreasing if they have opposite directions.
:::

__Proof.__ Take $x_1<x_2$ in $I$. In part 1, $f(x_1)<f(x_2)$ and $g(x_1)<g(x_2)$; adding gives $(f+g)(x_1)<(f+g)(x_2)$, and multiplying the first by $c>0$ keeps it. In part 2, multiplying by $-1$ reverses the inequality, and for positive numbers $0<f(x_1)<f(x_2)$ gives $\dfrac1{f(x_1)}>\dfrac1{f(x_2)}$. In part 3, suppose both are increasing: then $g(x_1)<g(x_2)$, both in $J$, so $f(g(x_1))<f(g(x_2))$. Each decreasing function in the chain reverses the inequality once, so two reversals give an increasing function and one gives a decreasing one. $\square$

The theorem says nothing about $f-g$ or $fg$, and they need not be monotonic: $x$ and $x$ are increasing on $\mathbb R$, but $x\cdot x=x^2$ is not.

{{item:c-rules}}

### Three uses

:::theorem thm-once | What monotonicity gives | ; uses of monotonicity
Let $f$ be monotonic on an interval $I$, and let $u$ and $v$ be in $I$.
1. If $f(u)=f(v)$, then $u=v$. So $f$ takes each value at most once on $I$.
2. If $f$ is increasing on $I$, then $f(u)<f(v)$ exactly when $u<v$. If $f$ is decreasing on $I$, then $f(u)<f(v)$ exactly when $u>v$.
:::

__Proof.__ For part 1, if $u\ne v$, say $u<v$, then $f(u)<f(v)$ or $f(u)>f(v)$, so the values differ. For part 2 with $f$ increasing, $u<v$ gives $f(u)<f(v)$ by the definition; conversely, if $u\ge v$ then $f(u)\ge f(v)$ (equal values when $u=v$), so $f(u)<f(v)$ forces $u<v$. The decreasing case is the same with the inequality reversed. $\square$

Part 1 gives uniqueness: an equation $f(x)=c$ with $f$ monotonic has at most one solution, and if one is found by inspection there is no other. Whether a solution exists is a separate question. All the functions in this chapter are built from those of Chapters A2.2 to A2.4, whose graphs have no breaks (A2.2.6), so a monotonic one takes every value between its values at two points.

{{item:ex-smt23}}

When the same function appears on both sides of an equation or an inequality, part 2 removes it. The signal is two expressions with identical shape and different inputs.

{{item:ex-ineq}}

A composite is handled by part 3 of {{ref:thm-rules}}: find where the inner function rises and falls, and let the direction of the outer one decide.

{{item:ex-col17}}

### Practice

{{item:p-rules}}

{{item:p-own-eq}}

{{item:p-utah17}}`
    },
    "A2.5.2": {
      body: String.raw`{{item:c-table}}

The values at $x$ and $-x$ were opposite because every term of $x^3+5x$ has an odd power. For $x^4-3x^2$ they would be equal. These two behaviors have names.

:::definition def-parity | Even and odd functions | ; even function
Let $f$ have a domain $D$ that is symmetric about $0$: whenever $x$ is in $D$, so is $-x$. Then $f$ is __even__ if $f(-x)=f(x)$ for every $x$ in $D$, and __odd__ if $f(-x)=-f(x)$ for every $x$ in $D$.
:::

The condition on the domain is part of the definition: $f(-x)$ must exist whenever $f(x)$ does. Most functions are neither even nor odd; $x^2+x$ is neither, since its value at $-1$ is $0$ and its value at $1$ is $2$.

{{item:c-domain}}

{{item:c-both}}

The graph shows each property at a glance ({{ref:fig:parity}}). A point $(x,y)$ and its mirror image $(-x,y)$ in the $y$-axis are both on the graph of an even function, so the graph is symmetric in the $y$-axis. For an odd function the partner of $(x,y)$ is $(-x,-y)$, the image under a half-turn about the origin, so the graph is symmetric about the origin.

{{fig:parity}}

:::theorem thm-parity | Algebra of even and odd functions | ; algebra of parity
Let $f$ and $g$ have the same domain, symmetric about $0$.
1. A sum of even functions is even and a sum of odd functions is odd.
2. A product of two even functions or of two odd functions is even; a product of an even and an odd function is odd.
3. A polynomial whose terms all have even powers is even; one whose terms all have odd powers is odd.
4. If $f$ is odd and $0$ is in its domain, then $f(0)=0$.
:::

__Proof.__ Parts 1 and 2 are direct: for example, if $f$ and $g$ are odd, then $f(-x)g(-x)=(-f(x))(-g(x))=f(x)g(x)$. Part 3 follows because $(-x)^n=x^n$ for even $n$ and $(-x)^n=-x^n$ for odd $n$. For part 4, $f(0)=f(-0)=-f(0)$, so $f(0)=0$. $\square$

### Using the half you know

Parity relates the value at $-x$ to the value at $x$, so a value at one point gives the value at its opposite even when the function is only partly known. The signal is a function that is "almost" odd or even: odd except for a constant, or odd after a shift.

{{item:ex-ahsme82}}

{{item:ex-shift}}

### Practice

{{item:p-utah20}}

{{item:p-ahsme77}}

{{item:p-odd-own}}`
    },
    "A2.5.3": {
      body: String.raw`Most functions are neither even nor odd, but every one is built from an even and an odd piece.

{{item:c-discover}}

The other half, $\dfrac{(x+1)^3-(1-x)^3}2=x^3+3x$, is odd, and the two halves add up to $(x+1)^3$. Nothing in that computation used the cube.

:::theorem thm-decomp | Even and odd parts | ; even and odd parts
Let $f$ have a domain $D$ symmetric about $0$. Then $f=E+O$, where
$$\begin{gathered}E(x)=\frac{f(x)+f(-x)}2\quad\text{is even,}\\O(x)=\frac{f(x)-f(-x)}2\quad\text{is odd.}\end{gathered}$$
This is the only way to write $f$ as an even function plus an odd function on $D$.
:::

__Proof.__ Adding the two formulas gives $f(x)$. Replacing $x$ by $-x$ leaves $E$ unchanged and changes the sign of $O$, so $E$ is even and $O$ is odd. For uniqueness, suppose $f=E_1+O_1$ with $E_1$ even and $O_1$ odd. Then $f(-x)=E_1(x)-O_1(x)$, and adding and subtracting the two equations gives $E_1=E$ and $O_1=O$. $\square$

The proof is the method: to separate the parts, write the equation at $x$ and at $-x$ and add or subtract.

For a polynomial the even part is the sum of its even-power terms and the odd part the sum of its odd-power terms, by {{ref:thm-parity}}, part 3, and uniqueness. Two consequences are used constantly.

:::corollary cor-coef | Even and odd coefficients | ; coefficient sums
Let $p(x)=a_0+a_1x+\dots+a_nx^n$.
1. $a_0+a_2+a_4+\cdots=\dfrac{p(1)+p(-1)}2$ and $a_1+a_3+a_5+\cdots=\dfrac{p(1)-p(-1)}2$.
2. $p$ is an even function exactly when every odd-power coefficient is $0$, and an odd function exactly when every even-power coefficient is $0$.
:::

__Proof.__ Part 1 is $E(1)$ and $O(1)$. For part 2, if $p$ is even its odd part is the zero function, so the polynomial $a_1x+a_3x^3+\cdots$ has every real number as a root and is the zero polynomial (A1.10); the odd case is the same. $\square$

{{item:c-coef}}

### Reading the parts from a graph

{{item:ex-amc03b}}

### Recovering the parts

When a problem gives $f+g$ with $f$ even and $g$ odd, the substitution $x\to-x$ gives $f-g$, and the parts follow.

{{item:ex-parts}}

### Practice

{{item:p-lehigh10}}

{{item:p-amc07}}

{{item:p-own-fx2f}}

{{item:p-lehigh05}}`
    },
    "A2.5.4": {
      body: String.raw`An even function is symmetric in the line $x=0$. Most symmetric graphs have their mirror somewhere else.

{{item:c-axis}}

The reflection in the vertical line $x=a$ sends a point $(x,y)$ to $(2a-x,y)$: the same height, and the same distance from the line on the other side. The half-turn about the point $(a,b)$ sends $(x,y)$ to $(2a-x,2b-y)$, since $(a,b)$ is the midpoint of the two.

:::theorem thm-sym | Symmetry about a line and a point | ; symmetry of a graph
Let $f$ be defined on a domain $D$ that is symmetric about $a$: whenever $a+t$ is in $D$, so is $a-t$.
1. The graph of $f$ is symmetric in the line $x=a$ exactly when $f(a+t)=f(a-t)$ for every $t$, that is, $f(2a-x)=f(x)$ for every $x$ in $D$. Equivalently, $g(t)=f(a+t)$ is even.
2. The graph of $f$ is symmetric about the point $(a,b)$ exactly when $f(a+t)+f(a-t)=2b$ for every $t$, that is, $f(x)+f(2a-x)=2b$. Equivalently, $g(t)=f(a+t)-b$ is odd.
:::

__Proof.__ The graph is symmetric in $x=a$ when the image $(2a-x,f(x))$ of every point $(x,f(x))$ is on the graph, that is, when $f(2a-x)=f(x)$. Writing $x=a+t$ gives $f(a-t)=f(a+t)$, which says that $g$ is even. The point case is the same with the image $(2a-x,2b-f(x))$. $\square$

A shift turns the general case into the one at the origin, so everything in Sections A2.5.2 and A2.5.3 applies. The relations in the theorem are also how such symmetry appears in a problem: $f(x)+f(1-x)=10$ says that the graph is symmetric about $\left(\tfrac12,5\right)$, without any formula.

### The center of a cubic

Every quadratic has an axis. Every cubic has a center.

:::corollary cor-cubic | Center of a cubic | ; center of a cubic
Let $f(x)=ax^3+bx^2+cx+d$ with $a\ne0$, and let $h=-\dfrac b{3a}$. Then the graph of $f$ is symmetric about the point $(h,f(h))$.
:::

__Proof.__ Expand $f(h+t)$ in powers of $t$:
$$\begin{aligned}f(h+t)&=at^3+(3ah+b)t^2\\&\quad+\left(3ah^2+2bh+c\right)t+f(h).\end{aligned}$$
The choice of $h$ makes the coefficient of $t^2$ zero, so $f(h+t)-f(h)$ has only odd powers of $t$ and is odd ({{ref:thm-parity}}). By {{ref:thm-sym}}, part 2, the graph is symmetric about $(h,f(h))$. $\square$

{{item:ex-cubic}}

{{fig:cubic}}

### Pairing values

A sum over points placed symmetrically about the center can be computed in pairs. The signal is a relation $f(x)+f(c-x)=k$, or a list of inputs that is symmetric about some number.

{{item:ex-umd07}}

### Roots of a symmetric function

The roots of a function with an axis come in mirror pairs.

{{item:ex-ahsme84}}

### Practice

{{item:p-pumac17}}

{{item:p-amc24}}

{{item:p-abs-own}}`
    },
    "A2.5.5": {
      body: String.raw`In the opening, the relation $f(x+3)=-f(x)$ gave $f(x+6)=f(x)$: the function repeats every $6$.

:::definition def-period | Periodic function | periodic function
A number $T>0$ is a __period__ of $f$ if, for every $x$ in the domain, $x+T$ and $x-T$ are in the domain and $f(x+T)=f(x)$. A function with a period is __periodic__. The smallest positive period, if there is one, is the __fundamental period__.
:::

The condition on the domain says that the domain is unchanged by shifts of $T$; a function defined only for $x\ge0$ has no period in this sense. A periodic function is known everywhere once it is known on any interval of length $T$.

{{item:c-mult}}

### Combining periods

:::theorem thm-periods | Periods combine | ; combining periods
Let $f$ be periodic.
1. If $T$ is a period, then $f(x+nT)=f(x)$ for every integer $n$ and every $x$ in the domain; so every positive multiple of $T$ is a period.
2. If $S$ and $T$ are periods with $S>T$, then $S+T$ and $S-T$ are periods.
3. If two positive integers $p$ and $q$ are periods, then $\gcd(p,q)$ is a period.
:::

__Proof.__ For part 1, $f(x+T)=f(x)$ for every $x$, so $f(x+2T)=f((x+T)+T)=f(x+T)=f(x)$, and so on; replacing $x$ by $x-T$ gives $f(x-T)=f(x)$, so negative multiples work too. For part 2, $f(x+S-T)=f((x-T)+S)=f(x-T)=f(x)$, and $S+T$ is similar. For part 3, Euclid's algorithm (N1.3) reaches $\gcd(p,q)$ from $p$ and $q$ by repeatedly replacing the larger of two numbers by their difference; by part 2 each new number is still a period. $\square$

{{item:c-gcd}}

Not every periodic function has a fundamental period.

{{item:c-const}}

### Reducing a large input

To find $f$ at a large input, subtract a multiple of the period to land in the interval where $f$ is known. If the known piece is only half a period, a symmetry supplies the other half.

{{item:ex-evenper}}

The last observation in that Example, that an even function with period $4$ is also symmetric in the line $x=2$, is the first of several connections between symmetry and periodicity in Section A2.5.6.

### Practice

{{item:p-columbus09}}

{{item:p-gcd-own}}

{{item:p-humps}}`
    },
    "A2.5.6": {
      body: String.raw`Contest problems rarely state a period. They state a relation, and the period has to be found. The opening's relation $f(x+3)=-f(x)$ is the simplest kind: applying it twice undoes the sign.

{{item:c-rel}}

:::theorem thm-rel | Relations that force a period | ; relations that force a period
Let $f$ be defined for all real $x$, and let $a<b$.
1. If $f(x+k)=-f(x)$ for every $x$, where $k>0$, then $2k$ is a period. The same holds if $f$ is never $0$ and $f(x+k)=\dfrac1{f(x)}$ for every $x$.
2. If the graph of $f$ is symmetric in the lines $x=a$ and $x=b$, then $2(b-a)$ is a period.
3. If the graph of $f$ is symmetric about the points $(a,c)$ and $(b,c)$, then $2(b-a)$ is a period.
4. If the graph of $f$ is symmetric in the line $x=a$ and about the point $(b,c)$, then $4(b-a)$ is a period.

The same statements hold for a sequence, a function defined on the integers, with $k$, $a$ and $b$ integers.
:::

__Proof.__ For part 1, $f(x+2k)=-f(x+k)=f(x)$, and $f(x+2k)=\dfrac1{f(x+k)}=f(x)$ in the second case.

For parts 2 to 4, write each symmetry as in {{ref:thm-sym}} and apply one after the other. In part 2, $f(2a-x)=f(x)$ and $f(2b-y)=f(y)$; taking $y=2a-x$,
$$\begin{aligned}f(x+2(b-a))&=f(2b-(2a-x))\\&=f(2a-x)=f(x).\end{aligned}$$
In part 3 the same substitution in $f(2a-x)=2c-f(x)$ and $f(2b-y)=2c-f(y)$ gives $f(x+2(b-a))=2c-f(2a-x)=f(x)$. In part 4 it gives $f(x+2(b-a))=2c-f(2a-x)=2c-f(x)$, so $f-c$ satisfies part 1 with $k=2(b-a)$, and $4(b-a)$ is a period. $\square$

Two reflections in parallel mirrors make a translation by twice the distance between them; that is the geometry behind part 2.

### Two mirrors

{{item:ex-aime84}}

{{fig:axes}}

### Parity and a sign change

An odd function with $f(x+k)=-f(x)$ has both an axis and a center: $f(x+k)=-f(x)=f(-x)$ says the graph is symmetric in $x=\tfrac k2$.

{{item:ex-utah17}}

### Sequences

A recurrence that subtracts earlier terms often hides a relation $a_{n+k}=-a_n$. Writing the recurrence for two consecutive indices and combining them brings it out.

{{item:ex-aime85}}

### Practice

{{item:p-utah11}}

{{item:p-lehigh04}}

{{item:p-axis-center}}

{{item:p-aime01}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A function is increasing on an interval if larger inputs always give larger values ({{ref:def-mono}}). Sums, positive multiples and composites of monotonic functions are monotonic ({{ref:thm-rules}}), and a monotonic function takes each value at most once and can be removed from both sides of an inequality ({{ref:thm-once}}). An even function has $f(-x)=f(x)$ and an odd one $f(-x)=-f(x)$, on a domain symmetric about $0$ ({{ref:def-parity}}); every function on such a domain is uniquely an even part plus an odd part ({{ref:thm-decomp}}), and for a polynomial the parts give the sums of the even and odd coefficients ({{ref:cor-coef}}). A graph is symmetric in $x=a$ when $f(2a-x)=f(x)$ and about $(a,b)$ when $f(x)+f(2a-x)=2b$ ({{ref:thm-sym}}); every cubic has a center ({{ref:cor-cubic}}). Periods combine by sums, differences and greatest common divisors ({{ref:thm-periods}}), and $f(x+k)=-f(x)$, two axes, two centers, or an axis and a center each force a period ({{ref:thm-rel}}).

### Signals to look for

- "Exactly one solution", or a solution found by inspection: show the function is monotonic.
- The same expression with two different inputs, on both sides of an equation or inequality: remove the function by monotonicity.
- Only odd powers plus a constant, or a polynomial whose value is given at $-x$: use parity.
- A sum of coefficients of the even or odd powers: evaluate at $1$ and $-1$.
- $f$ even and $g$ odd with $f+g$ given: replace $x$ by $-x$.
- $f(a+x)=f(a-x)$ or $f(x)+f(c-x)=k$: an axis or a center; pair the inputs.
- A cubic: shift to its center $x=-\frac b{3a}$.
- A value at a huge input: find a period, from the relation if none is given.
- A recurrence with alternating signs: combine two consecutive instances to find $a_{n+k}=-a_n$.

### Where this goes next

Chapter A2.6 studies quadratic functions, where the axis of symmetry and monotonicity on each side of it decide extreme values, comparisons and the location of roots. Functional equations, in which symmetry and periodicity are found from more complicated relations, return in Chapter A2.9.

### Reference cards

- [[odd-even-functions]] Even and odd functions and the symmetry of their graphs.
- [[function-symmetry-equation]] Reading an axis or a center of symmetry from an equation in $f$.
- [[periodic-sequences]] A term far down a sequence, found from its period.`
  },
  items: {
    "open-shift": {
      kind: "checkpoint",
      q: String.raw`A function $f$ defined for all real numbers satisfies $f(x+3)=-f(x)$ for every $x$, and $f(1)=2$. What is $f(2026)$?`,
      answer: "-2",
      solution: String.raw`Apply the relation repeatedly from $x=1$: $f(4)=-2$, $f(7)=2$, $f(10)=-2$, and in general each step of $3$ changes the sign. Two steps restore it: $f(x+6)=-f(x+3)=f(x)$. Since $2026=1+3\cdot675$, the value is $(-1)^{675}f(1)=-2$.`
    },
    "c-def": {
      kind: "checkpoint",
      q: String.raw`A function $f$ is defined on $[0,2]$, and $f(0)<f(1)<f(2)$. Must $f$ be increasing on $[0,2]$?`,
      choices: [String.raw`Yes, because the values rise from left to right.`, String.raw`No: three values do not determine the values between them.`, String.raw`Yes, but only if $f(1)$ is the average of $f(0)$ and $f(2)$.`, String.raw`No, because an increasing function must be defined on all of $\mathbb R$.`],
      answer: "B",
      solution: String.raw`The definition compares every pair of points in the interval. A function can satisfy $f(0)<f(1)<f(2)$ and still fall in between: for example $f(x)=x$ except that $f\left(\tfrac12\right)=-1$. Choice (C) is not enough either, for the same reason; and (D) is false, since monotonicity is defined on any interval.`
    },
    "c-rules": {
      kind: "checkpoint",
      q: String.raw`Which of these functions is increasing on $(0,\infty)$?`,
      choices: [String.raw`$x^3-\dfrac1x$`, String.raw`$x+\dfrac1x$`, String.raw`$x^2-x$`, String.raw`$2^x-x$`],
      answer: "A",
      solution: String.raw`On $(0,\infty)$, $x^3$ is increasing and $\frac1x$ is decreasing, so $-\frac1x$ is increasing, and the sum is increasing ({{ref:thm-rules}}). The others are differences of increasing functions, which the theorem does not cover, and each fails: $x+\frac1x$ takes the value $\frac52$ at both $\frac12$ and $2$; $x^2-x$ is $0$ at $1$ and negative at $\frac12$; and $2^x-x$ is about $0.939$ at $\frac14$ but about $0.914$ at $\frac12$.`
    },
    "ex-smt23": {
      kind: "example", slug: "2023-smt-algebra-1",
      title: "A solution that must be the only one",
      solution: String.raw`The expression $x+\sqrt x$ is defined for $x\ge0$, where it is at least $0$, so the equation says $x+\sqrt x=4$ (not $-4$). On $[0,\infty)$, both $x$ and $\sqrt x$ are increasing, so $x+\sqrt x$ is increasing ({{ref:thm-rules}}) and takes the value $4$ at most once ({{ref:thm-once}}). That is the uniqueness the problem asserts.

To find the solution, write $t=\sqrt x\ge0$: then $t^2+t-4=0$, whose nonnegative root is $t=\dfrac{-1+\sqrt{17}}2$. So
$$x=t^2=\frac{18-2\sqrt{17}}4=\frac{9-\sqrt{17}}2.$$
As a check, $t\approx1.562$ and $t^2+t\approx2.438+1.562=4$.

The word "unique" in the statement was the signal: a sum of increasing functions takes a value once, and the work is only to find it.`
    },
    "ex-ineq": {
      kind: "example",
      title: "The same function on both sides",
      problem: String.raw`Solve $2^{x^2}+x^2<2^{3x-2}+3x-2$.`,
      solution: String.raw`The two sides have the same shape: each is $g(u)=2^u+u$, with $u=x^2$ on the left and $u=3x-2$ on the right. The function $g$ is defined for all real $u$ and is increasing, as a sum of the increasing functions $2^u$ (Chapter A2.2) and $u$. So by {{ref:thm-once}}, part 2,
$$\begin{aligned}g\left(x^2\right)<g(3x-2)&\iff x^2<3x-2\\&\iff(x-1)(x-2)<0\\&\iff1<x<2.\end{aligned}$$

Trying to solve directly fails: no algebra separates $2^{x^2}$ from $x^2$. Recognizing $g$ replaced a transcendental inequality by a quadratic one. As a check, $x=1.5$ gives $2^{2.25}+2.25\approx7.01<2^{2.5}+2.5\approx8.16$, and $x=3$ gives $2^9+9=521>2^7+7=135$.`
    },
    "ex-col17": {
      kind: "example", slug: "2017-columbus-state-tournament-31",
      title: "Two directions in one function",
      solution: String.raw`__The domain.__ The logarithm needs $-x^2-2x+3>0$, that is, $x^2+2x-3=(x+3)(x-1)<0$, so $-3<x<1$.

__The inner function.__ $u(x)=-x^2-2x+3=4-(x+1)^2$ rises on $(-3,-1]$ and falls on $[-1,1)$: on each side of $x=-1$, $(x+1)^2$ moves monotonically.

__The outer function.__ $\log_{1/2}u$ is decreasing (Chapter A2.4). By {{ref:thm-rules}}, part 3, the composite is decreasing where $u$ rises and increasing where $u$ falls. So $f$ is increasing on $[-1,1)$.

Of the choices, (D) $(-1,1)$ is an interval on which $f$ is increasing; (E) contains $1$, which is outside the domain, and (C) is where $f$ decreases. Choice (D).

A common error is to answer where the inner function increases, forgetting that a base below $1$ reverses the direction.`
    },
    "p-rules": {
      kind: "practice",
      problem: String.raw`The functions $f$ and $g$ are increasing on $\mathbb R$. Which of the following must be increasing on $\mathbb R$?
- I. $f(x)+g(x)$
- II. $f(x)g(x)$
- III. $f(g(x))$
- IV. $f(x)-g(x)$`,
      choices: [String.raw`I only`, String.raw`I and III only`, String.raw`I, II and III only`, String.raw`all four`],
      answer: "B",
      solution: String.raw`I and III are increasing by {{ref:thm-rules}}, parts 1 and 3. II can fail: with $f(x)=g(x)=x$ the product $x^2$ is not increasing on $\mathbb R$. IV can fail: with $f(x)=x$ and $g(x)=2x$ the difference $-x$ is decreasing. Choice (B).`
    },
    "p-own-eq": {
      kind: "practice",
      problem: String.raw`Find every real $x$ with $3^x+x^3=3^{2-x}+(2-x)^3$.`,
      answer: "1", prompt: "Enter the solution.",
      solution: String.raw`Both sides are $g(u)=3^u+u^3$, at $u=x$ and $u=2-x$. As a sum of increasing functions, $g$ is increasing on $\mathbb R$, so $g(x)=g(2-x)$ forces $x=2-x$ ({{ref:thm-once}}), that is, $x=1$. It does satisfy the equation, and there is no other solution.`
    },
    "p-utah17": {
      kind: "practice", slug: "2017-utah-state-math-contest-senior-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Split at $x=1$. For $0\le x\le1$, $f(x)=x^2-ax+a=\left(x-\tfrac a2\right)^2+a-\tfrac{a^2}4$, which is increasing on $[0,1]$ exactly when its vertex $\frac a2$ is at most $0$, that is, $a\le0$; otherwise it falls on $\left[0,\tfrac a2\right]$ (or on all of $[0,1]$). For $x\ge1$, $f(x)=x^2+ax-a$, increasing on $[1,\infty)$ exactly when its vertex $-\frac a2$ is at most $1$, that is, $a\ge-2$.

Both pieces increasing is necessary. It is also sufficient, because they meet at $f(1)=1$: if $x_1<1<x_2$ then $f(x_1)<f(1)<f(x_2)$. So $-2\le a\le0$: choice (b).`
    },
    "c-table": {
      kind: "checkpoint",
      q: String.raw`Let $h(x)=x^3+5x$. Then $h(2)=18$. What is $h(-2)$?`,
      answer: "-18",
      solution: String.raw`$h(-2)=(-2)^3+5(-2)=-8-10=-18$. Each term changed sign, because each has an odd power of $x$.`
    },
    "c-domain": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x^2$ with domain $[-1,2]$. Is $f$ even?`,
      choices: [String.raw`Yes, because $(-x)^2=x^2$.`, String.raw`No, because $f(2)$ is defined but $f(-2)$ is not.`, String.raw`No, because $f$ is increasing on $[0,2]$.`, String.raw`It is both even and odd.`],
      answer: "B",
      solution: String.raw`The domain $[-1,2]$ is not symmetric about $0$: it contains $2$ but not $-2$. So $f$ is neither even nor odd, although its formula is even. The formula and the domain together make the function.`
    },
    "c-both": {
      kind: "checkpoint",
      q: String.raw`Which function, with domain $\mathbb R$, is both even and odd?`,
      choices: [String.raw`$f(x)=0$`, String.raw`$f(x)=1$`, String.raw`$f(x)=x$`, String.raw`$f(x)=|x|$`],
      answer: "A",
      solution: String.raw`If $f$ is both, then $f(x)=f(-x)=-f(x)$, so $f(x)=0$ for every $x$. The zero function is the only one. The constant $1$ and $|x|$ are even, and $x$ is odd.`
    },
    "ex-ahsme82": {
      kind: "example", slug: "1982-ahsme-12",
      title: "Odd up to a constant",
      solution: String.raw`The three unknown coefficients cannot be found from one value, but they do not need to be. The function $g(x)=f(x)+5=ax^7+bx^3+cx$ has only odd powers, so it is odd ({{ref:thm-parity}}). Then
$$f(7)+5=g(7)=-g(-7)=-(f(-7)+5)=-12,$$
so $f(7)=-17$: choice (A).

The constant was what spoiled the parity; moving it aside made the rest odd. Choice (E) is the tempting wrong answer, since three unknowns and one equation look underdetermined.`
    },
    "ex-shift": {
      kind: "example",
      title: "Odd after a shift",
      problem: String.raw`Real numbers $a$ and $b$ satisfy $a^3-3a^2+5a=1$ and $b^3-3b^2+5b=5$. Find $a+b$.`,
      solution: String.raw`The two equations have the same left side, $p(x)=x^3-3x^2+5x$, with right sides $1$ and $5$, which are symmetric about $3$. That suggests a center. Shift by $1$ to remove the $x^2$ term: with $x=t+1$,
$$p(t+1)=t^3+2t+3.$$
So, with $s=a-1$ and $r=b-1$, the equations are $s^3+2s=-2$ and $r^3+2r=2$.

Let $g(t)=t^3+2t$. It is odd, and it is increasing on $\mathbb R$ as a sum of increasing functions. Then $g(r)=2=-g(s)=g(-s)$, and $g$ takes each value once ({{ref:thm-once}}), so $r=-s$. Hence $(a-1)+(b-1)=0$ and $a+b=2$.

Each equation has exactly one real solution, by the same monotonicity, so the pair $(a,b)$ exists and the answer does not depend on which root is meant. Solving the cubics would have needed Cardano's formula; parity and monotonicity together needed neither root. The shift that made $p$ odd plus a constant is the center of the cubic, which Section A2.5.4 finds in general.`
    },
    "p-utah20": {
      kind: "practice", slug: "2020-utah-state-math-contest-senior-6",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Multiplying the numerator and denominator by $e^x$,
$$f(-x)=\frac{e^{-x}-1}{e^{-x}+1}=\frac{1-e^x}{1+e^x}=-f(x),$$
so $f$ is odd. For the range, $f(x)=1-\dfrac2{e^x+1}$. As $x$ runs over $\mathbb R$, $e^x$ takes every positive value once (Chapter A2.2), so $e^x+1$ takes every value in $(1,\infty)$ and $\dfrac2{e^x+1}$ every value in $(0,2)$. The range is $(-1,1)$: choice (a).`
    },
    "p-ahsme77": {
      kind: "practice", slug: "1977-ahsme-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $a=b=0$: $2f(0)=4f(0)$, so $f(0)=0$. With $a=0$: $f(b)+f(-b)=2f(0)+2f(b)=2f(b)$, so $f(-b)=f(b)$ for every $b$: $f$ is even, choice (C).

The other choices are not forced, as one function shows: $f(x)=x^2$ satisfies the equation, since $(a+b)^2+(a-b)^2=2a^2+2b^2$, and it is not identically zero. It has $f(0)=0$, is not odd, does not satisfy $f(x+y)=f(x)+f(y)$, and is not periodic.`
    },
    "p-odd-own": {
      kind: "practice",
      problem: String.raw`Find every real $x$ with $(2x+1)^5+2x+1+x^5+x=0$.`,
      answer: "-1/3", prompt: "Enter the solution.",
      solution: String.raw`Let $g(t)=t^5+t$. The equation is $g(2x+1)+g(x)=0$. Since $g$ is odd, this is $g(2x+1)=-g(x)=g(-x)$, and since $g$ is increasing (a sum of increasing functions), $2x+1=-x$ ({{ref:thm-once}}). So $x=-\frac13$, the only solution. Check: $2x+1=\frac13$, and $g\left(\tfrac13\right)+g\left(-\tfrac13\right)=0$.`
    },
    "c-discover": {
      kind: "checkpoint", variable: "x",
      q: String.raw`Let $f(x)=(x+1)^3$. Find $\dfrac{f(x)+f(-x)}2$ as a polynomial in $x$.`,
      answer: "3x^2+1", prompt: "Enter an expression in x.",
      solution: String.raw`$f(-x)=(1-x)^3=1-3x+3x^2-x^3$ and $f(x)=1+3x+3x^2+x^3$. Their sum is $2+6x^2$, so the average is $3x^2+1$: the even-power terms of $f$.`
    },
    "c-coef": {
      kind: "checkpoint",
      q: String.raw`What is the sum of the coefficients of the odd powers of $x$ in the expansion of $(2+x)^{10}$?`,
      answer: "29524",
      solution: String.raw`By {{ref:cor-coef}}, it is $\dfrac{p(1)-p(-1)}2=\dfrac{3^{10}-1^{10}}2=\dfrac{59{,}049-1}2=29{,}524$.`
    },
    "ex-amc03b": {
      kind: "example", slug: "2003-amc-12b-20",
      title: "The even part at one point",
      solution: String.raw`The graph shows three points: $f(-1)=0$, $f(1)=0$ and $f(0)=2$. Four coefficients and three values look like too little information, but $b$ is a coefficient of an even power, and the even part of $f$ is $bx^2+d$. By {{ref:thm-decomp}},
$$b+d=E(1)=\frac{f(1)+f(-1)}2=0,$$
and $d=f(0)=2$. So $b=-2$: choice (B).

The odd part, $ax^3+cx$, is not determined, and the question does not ask for it. Writing out $f(1)=a+b+c+d=0$ and $f(-1)=-a+b-c+d=0$ and adding is the same computation; the decomposition explains why adding is the step to take.`
    },
    "ex-parts": {
      kind: "example",
      title: "Recovering the even and odd parts",
      problem: String.raw`An even function $f$ and an odd function $g$, both defined for $x\ne\pm1$, satisfy $f(x)+g(x)=\dfrac1{x-1}$. Find $f$ and $g$.`,
      solution: String.raw`Replace $x$ by $-x$ (the domain is symmetric, so this is allowed). Since $f$ is even and $g$ odd,
$$f(x)-g(x)=\frac1{-x-1}=-\frac1{x+1}.$$
Adding and subtracting the two equations,
$$\begin{aligned}f(x)&=\frac12\left(\frac1{x-1}-\frac1{x+1}\right)=\frac1{x^2-1},\\g(x)&=\frac12\left(\frac1{x-1}+\frac1{x+1}\right)=\frac x{x^2-1}.\end{aligned}$$
These are the even and odd parts of $\dfrac1{x-1}$ given by {{ref:thm-decomp}}, and by its uniqueness they are the only answer. Check: $\dfrac{1+x}{x^2-1}=\dfrac1{x-1}$, $f$ is even and $g$ is odd.`
    },
    "p-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-13", variable: "x",
      answer: "2x+1", prompt: "Enter the remainder as an expression in $x$.",
      solution: String.raw`The remainder has degree at most $2$: call it $r(x)=ax^2+bx+c$. Since $x^3-x=x(x-1)(x+1)$, the polynomial $P(x)=x^{135}+x^{125}-x^{115}+x^5+1$ and $r$ agree at $0$, $1$ and $-1$ (A1.10). Now $P(x)-1$ has only odd powers, so it is odd: $P(1)=3$, $P(-1)=-1$, $P(0)=1$. Then $c=1$; the even part of $r$ at $1$ is $a+c=\frac{3+(-1)}2=1$, so $a=0$; and the odd part is $b=\frac{3-(-1)}2=2$. The remainder is $2x+1$.`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-12b-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Split the series into its even-power and odd-power terms, $E=a+ar^2+ar^4+\cdots$ and $O=ar+ar^3+\cdots$. Each odd term is $r$ times the even term before it, so $O=rE$. Then $E+O=7$ and $O=3$ give $E=4$ and $r=\frac34$. From $\frac a{1-r}=7$, $a=\frac74$, so $a+r=\frac52$: choice (E). The ratio $\frac34$ is less than $1$ in absolute value, so the series converges.`
    },
    "p-own-fx2f": {
      kind: "practice",
      problem: String.raw`A function $f$ defined on $\mathbb R$ satisfies $f(x)+2f(-x)=x^3+x^2+1$ for every $x$. Find $f(2)$.`,
      answer: "-19/3",
      solution: String.raw`Write $f=E+O$ ({{ref:thm-decomp}}). Then $f(-x)=E-O$, and the equation becomes $3E(x)-O(x)=x^3+x^2+1$. The even and odd parts of the two sides must agree, by uniqueness: $3E(x)=x^2+1$ and $-O(x)=x^3$. So $f(x)=\dfrac{x^2+1}3-x^3$, and $f(2)=\dfrac53-8=-\dfrac{19}3$. Check: $f(-x)=\dfrac{x^2+1}3+x^3$, and $f(x)+2f(-x)=x^2+1+x^3$.`
    },
    "p-lehigh05": {
      kind: "practice", slug: "2005-lehigh-math-contest-28",
      answer: "16/15", prompt: "Enter the fraction.",
      solution: String.raw`Split $A$ into its odd-index terms, which sum to $B$, and its even-index terms, $\dfrac1{2^4}+\dfrac1{4^4}+\cdots=\dfrac1{16}\left(\dfrac1{1^4}+\dfrac1{2^4}+\cdots\right)=\dfrac A{16}$. So $A=B+\dfrac A{16}$, $B=\dfrac{15}{16}A$, and $\dfrac AB=\dfrac{16}{15}$.`
    },
    "c-axis": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x^2-6x+10$. Which statement is true for every real $t$?`,
      choices: [String.raw`$f(3+t)=f(3-t)$`, String.raw`$f(t)=f(-t)$`, String.raw`$f(3+t)=-f(3-t)$`, String.raw`$f(t+6)=f(t)$`],
      answer: "A",
      solution: String.raw`$f(x)=(x-3)^2+1$, so $f(3+t)=t^2+1=f(3-t)$: the graph is symmetric in the line $x=3$. It is not symmetric in the $y$-axis, since $f(1)=5$ but $f(-1)=17$. Choice (C) fails at $t=0$, where it says $f(3)=-f(3)$, and (D) fails at $t=1$: $f(7)=17$ but $f(1)=5$.`
    },
    "ex-cubic": {
      kind: "example",
      title: "The center of a cubic and a sum",
      problem: String.raw`Find the point about which the graph of $f(x)=x^3-6x^2+9x-1$ is symmetric, and compute $f(-2)+f(-1)+f(0)+\cdots+f(6)$.`,
      solution: String.raw`By {{ref:cor-cubic}} the center has $x=-\frac{-6}{3}=2$, and $f(2)=8-24+18-1=1$. In fact, with $x=2+t$,
$$f(2+t)=t^3-3t+1,$$
which is $1$ plus an odd function of $t$. So $f(2+t)+f(2-t)=2$ for every $t$ ({{ref:thm-sym}}), as {{ref:fig:cubic}} shows.

The nine inputs $-2,-1,\dots,6$ are symmetric about $2$. Pair $2-t$ with $2+t$ for $t=1,2,3,4$: four pairs, each with sum $2$, and the middle term $f(2)=1$. The sum is $4\cdot2+1=9$.

Computing the nine values would also work, but the pairing explains the answer and scales to any symmetric range: the sum of $f$ over $2-n,\dots,2+n$ is always $2n+1$.`
    },
    "ex-umd07": {
      kind: "example", slug: "2007-umd-hsmc-part-i-12",
      title: "A relation is a center",
      solution: String.raw`The relation $f(x)+f(1-x)=10$ says that the graph is symmetric about $\left(\tfrac12,5\right)$ ({{ref:thm-sym}}, part 2, with $a=\frac12$, $b=5$). The inputs $\frac1{100},\dots,\frac{99}{100}$ are symmetric about $\frac12$: pair $\frac k{100}$ with $\frac{100-k}{100}$ for $k=1,\dots,49$, which gives $49$ pairs, each with sum $10$. The middle input $\frac12$ is its own partner, and $x=\frac12$ in the relation gives $2f\left(\tfrac12\right)=10$, so $f\left(\tfrac12\right)=5$. The sum is $490+5=495$: choice (B).

Choice (E) is the trap: $f$ is not determined, but the sum is.`
    },
    "ex-ahsme84": {
      kind: "example", slug: "1984-ahsme-16",
      title: "Roots in mirror pairs",
      solution: String.raw`The relation says the graph is symmetric in $x=2$, so if $r$ is a root, so is $4-r$: $f(4-r)=f(2+(2-r))=f(2-(2-r))=f(r)=0$. The pairing $r\leftrightarrow4-r$ matches each root with a different root unless $r=2$. Four distinct roots form two pairs, unless $2$ is a root; but then the other three would have to pair among themselves, which is impossible for an odd number. So the roots are $r$, $4-r$, $s$, $4-s$, and their sum is $8$: choice (E).

The symmetry gave the sum without the roots, as Vieta's formulas do for a polynomial; here $f$ need not be a polynomial at all.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-12a-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Look for $a$ with $f(a+t)=f(a-t)$ for every $t$, where $f(x)=e^{x+1}+e^{-x}-2$:
$$e^{a+1}e^t+e^{-a}e^{-t}=e^{a+1}e^{-t}+e^{-a}e^t.$$
This holds for every $t$ when $e^{a+1}=e^{-a}$, that is, $a=-\frac12$ ({{ref:fig:p-amc24}}). (Then both sides are $e^{1/2}\left(e^t+e^{-t}\right)$.) The axis is $x=-\frac12$, and the reflection of $\left(-1,\tfrac12\right)$ is $\left(2\left(-\tfrac12\right)+1,\tfrac12\right)=\left(0,\tfrac12\right)$: choice (D).

{{fig:p-amc24}}`
    },
    "p-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-algebra-5",
      hints: [String.raw`For $h(x)=x^2(3-2x)$, how are $h(x)$ and $h(1-x)$ related?`],
      answer: "2018", prompt: "Enter the number.",
      solution: String.raw`Let $h(x)=x^2(3-2x)$. Then $h(1-x)=(1-x)^2(1+2x)=1-3x^2+2x^3=1-h(x)$: the graph of $h$ is symmetric about $\left(\tfrac12,\tfrac12\right)$. The same holds for every $f_n$. It is true for $f_0(x)=x$, and if $f_n(x)+f_n(1-x)=1$ for all $x$, then
$$\begin{aligned}f_{n+1}(1-x)&=f_n(h(1-x))\\&=f_n(1-h(x))\\&=1-f_n(h(x))=1-f_{n+1}(x).\end{aligned}$$
So each of the $2018$ pairs $f_n(a)+f_n(1-a)$ equals $1$, and the expression equals $2018$ for every $a$. The smallest number at least as large as it is $2018$.`
    },
    "p-abs-own": {
      kind: "practice",
      problem: String.raw`For which real number $a$ is the graph of $y=|x-1|+|x-a|$ symmetric in the line $x=3$?`,
      answer: "5", prompt: "Enter $a$.",
      solution: String.raw`Reflection in $x=\frac{1+a}2$ sends $x$ to $1+a-x$, and $|(1+a-x)-1|+|(1+a-x)-a|=|a-x|+|1-x|$, so the graph is symmetric in $x=\frac{1+a}2$ ({{ref:fig:p-abs-own}}). Conversely, the axis must be this line. For $a\ne1$, the function takes its smallest value, $|a-1|$, exactly on the segment between $1$ and $a$ (A1.8.5), and a symmetry in $x=3$ maps that set to itself, so its midpoint $\frac{1+a}2$ is $3$. For $a=1$ the minimum is at $x=1$ only, which would have to lie on the axis. So $a=5$.

{{fig:p-abs-own}}`
    },
    "c-mult": {
      kind: "checkpoint",
      q: String.raw`A function $f$ defined on $\mathbb R$ has period $4$. Which number must also be a period of $f$?`,
      choices: [String.raw`$2$`, String.raw`$8$`, String.raw`$6$`, String.raw`$1$`],
      answer: "B",
      solution: String.raw`$f(x+8)=f((x+4)+4)=f(x+4)=f(x)$, so $8$ is a period. None of the others must be: the function equal to $1$ at the multiples of $4$ and $0$ elsewhere has period $4$, but not $1$, $2$ or $6$, since its value at $0$ differs from its value at each of them.`
    },
    "c-gcd": {
      kind: "checkpoint",
      q: String.raw`A function on $\mathbb R$ has periods $12$ and $18$. What is the smallest positive number that must be a period?`,
      answer: "6",
      solution: String.raw`By {{ref:thm-periods}}, part 3, $\gcd(12,18)=6$ is a period (indeed $18-12=6$). No smaller number must be: the function equal to $1$ at the multiples of $6$ and $0$ elsewhere has periods $12$ and $18$, and no period below $6$.`
    },
    "c-const": {
      kind: "checkpoint",
      q: String.raw`Which statement is true?`,
      choices: [String.raw`Every periodic function has a fundamental period.`, String.raw`A constant function on $\mathbb R$ has every positive number as a period, so it has no fundamental period.`, String.raw`If $4$ is a period of $f$, then $2$ is a period of $f$.`, String.raw`A periodic function cannot be even.`],
      answer: "B",
      solution: String.raw`For a constant function, $f(x+T)=f(x)$ for every $T>0$, and there is no smallest positive number. So (A) is false. (C) fails for the function in the solution of {{ref:c-mult}}, and (D) fails for the function equal to $1$ at the even integers and $0$ elsewhere, which is even with period $2$.`
    },
    "ex-evenper": {
      kind: "example",
      title: "Half a period and a mirror",
      problem: String.raw`An even function $f$ on $\mathbb R$ has period $4$, and $f(x)=x^2$ for $0\le x\le2$. Find $f(2027.5)$ and $f(-9.25)$.`,
      solution: String.raw`__Reducing.__ $2027.5=4\cdot507-0.5$, so $f(2027.5)=f(-0.5)$ by {{ref:thm-periods}}, part 1. Then evenness gives $f(-0.5)=f(0.5)=0.25$.

__A point beyond the given piece.__ $-9.25=-12+2.75$, so $f(-9.25)=f(2.75)$. The formula covers only $[0,2]$, but $f(2.75)=f(2.75-4)=f(-1.25)=f(1.25)=1.5625$.

In both cases periodicity moved the input near $0$ and evenness moved it into $[0,2]$. Together they say more: $f(4-x)=f(-x)=f(x)$, so the graph is also symmetric in the line $x=2$. On $[2,4]$ it is the mirror image of the piece on $[0,2]$, and $f(x)=(4-x)^2$ there; for instance $f(2.75)=1.25^2$, as found. {{ref:fig:even-periodic}} shows both symmetries.

{{fig:even-periodic}}`
    },
    "p-columbus09": {
      kind: "practice", slug: "2009-columbus-state-tournament-45",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Replacing $x$ by $x+2$ in $f(x+2)=f(x-2)$ gives $f(x+4)=f(x)$: period $4$. With evenness, $f(4-x)=f(-x)=f(x)$, so the graph is symmetric in $x=2$, and the roots in $[0,4]$ come in pairs $r$, $4-r$. Since $4$ is a root, so is $0$. The third root must be its own partner, so it is $2$. The roots are therefore exactly the even integers, and in $(-8,10]$ they are $-6,-4,\dots,10$: nine roots, choice (D).`
    },
    "p-humps": {
      kind: "practice",
      answer: "10",
      problem: String.raw`The function $f$ has period $4$, and $f(x)=x(4-x)$ for $0\le x\le4$. How many real solutions does $f(x)=\frac x5$ have?`,
      solution: String.raw`On $[0,4]$ the values of $f$ run from $0$ to $4$ (the largest is $f(2)$), and by periodicity this holds everywhere. So a solution needs $0\le\frac x5\le4$, that is, $0\le x\le20$: only the five periods from $0$ to $20$ matter ({{ref:fig:p-humps}}).

{{fig:p-humps}}

Write $x=4n+u$ with $0\le u<4$ and $n=0,1,2,3,4$. Then $f(x)=u(4-u)$, and the equation becomes
$5u(4-u)=4n+u$, that is,
$$g(u)=5u^2-19u+4n=0.$$
Now $g(0)=4n\ge0$, $g(2)=4n-18<0$ and $g(4)=4n+4>0$. So $g$ has exactly one root between $2$ and $4$, and one root with $0\le u<2$ (it is $u=0$ when $n=0$). Each period gives two solutions, and $x=20$ gives none, since $f(20)=0$. The total is $5\cdot2=10$.`
    },
    "p-gcd-own": {
      kind: "practice",
      problem: String.raw`A function $f$ on $\mathbb R$ satisfies $f(x+15)=f(x)$ and $f(x+21)=f(x)$ for every $x$, and $f(x)=x^2-3x$ for $0\le x<3$. Find $f(100)$.`,
      answer: "-2",
      solution: String.raw`By {{ref:thm-periods}}, part 3, $\gcd(15,21)=3$ is a period. Since $100=3\cdot33+1$, $f(100)=f(1)=1-3=-2$.`
    },
    "c-rel": {
      kind: "checkpoint",
      q: String.raw`A function on $\mathbb R$ satisfies $f(x+2)=-f(x)$ for every $x$, and $f(1)=3$. What is $f(15)$?`,
      answer: "-3",
      solution: String.raw`$15=1+2\cdot7$: seven steps of $2$, each changing the sign, so $f(15)=(-1)^7\cdot3=-3$. Equivalently, $4$ is a period and $f(15)=f(3)=-f(1)$.`
    },
    "ex-aime84": {
      kind: "example", slug: "1984-aime-12",
      title: "Two axes make a period",
      solution: String.raw`__A period.__ The graph is symmetric in $x=2$ and $x=7$, so by {{ref:thm-rel}}, part 2, $2(7-2)=10$ is a period.

__The roots that are forced.__ Since $0$ is a root, so is its mirror image $4$ in $x=2$. Then every number congruent to $0$ or $4$ modulo $10$ is a root (by the period). Reflecting in $x=7$ adds nothing new: it sends $0$ to $14\equiv4$ and $4$ to $10\equiv0$. See {{ref:fig:axes}}.

__Counting.__ In $[-1000,1000]$ the multiples of $10$ are $-1000,\dots,1000$, which is $201$ numbers, and the numbers congruent to $4$ are $-996,\dots,994$, which is $200$. That gives $401$.

__The least number.__ The count is attained: the function equal to $0$ at the numbers congruent to $0$ or $4$ modulo $10$ and $1$ elsewhere satisfies both relations, because both reflections map this set to itself. So the least number of roots is $401$.`
    },
    "ex-utah17": {
      kind: "example", slug: "2017-utah-state-math-contest-senior-21",
      title: "An odd function with a sign change",
      solution: String.raw`__The symmetries.__ By {{ref:thm-rel}}, part 1, $f$ has period $4$. Since $f$ is odd, $f(x+2)=-f(x)=f(-x)$; replacing $x$ by $x-1$, $f(1+x)=f(1-x)$, so the graph is symmetric in $x=1$. The formula $2x$ on $[0,1]$ therefore extends to $[1,2]$ as $f(x)=f(2-x)=2(2-x)$, and oddness and the period fill in the rest ({{ref:fig:zigzag}}).

{{fig:zigzag}}

__Reducing.__ Since $289<300<324$, $17<10\sqrt3<18$, so $10\sqrt3=16+u$ with $1<u<2$. Then
$$\begin{aligned}f\left(10\sqrt3\right)&=f(u)=2(2-u)\\&=2\left(18-10\sqrt3\right)=36-20\sqrt3,\end{aligned}$$
choice (b).

The interval of the given formula was half of what was needed; the axis $x=1$, found from oddness and the sign change, supplied the other half. As a check, $36-20\sqrt3\approx1.36$, which lies between $0$ and $2$, the range of $f$ on $[1,2]$.`
    },
    "ex-aime85": {
      kind: "example", slug: "1985-aime-5",
      title: "A recurrence with a sign change",
      solution: String.raw`__The period.__ The recurrence for $n+1$ is $a_{n+1}=a_n-a_{n-1}$, and substituting $a_n=a_{n-1}-a_{n-2}$ gives $a_{n+1}=-a_{n-2}$. So $a_{m+3}=-a_m$, and by {{ref:thm-rel}}, part 1, the sequence has period $6$.

__Sums.__ With $a_1=p$ and $a_2=q$, the first six terms are $p$, $q$, $q-p$, $-p$, $-q$, $p-q$, whose sum is $0$. So the sum of the first $n$ terms depends only on $n$ modulo $6$. The partial sums of the first five terms are $p$, $p+q$, $2q$, $2q-p$, $q-p$.

__The data.__ $1492=6\cdot248+4$ and $1985=6\cdot330+5$, so $2q-p=1985$ and $q-p=1492$. Subtracting, $q=493$ (and $p=-999$). Since $2001=6\cdot333+3$, the requested sum is $2q=986$.

Finding the period from the recurrence, rather than from listed numbers, is what made it possible to work with the unknown first terms $p$ and $q$.`
    },
    "p-utah11": {
      kind: "practice", slug: "2011-utah-state-math-contest-senior-7",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`All terms are nonzero. From $a_{n+1}=\dfrac{a_n}{a_{n-1}}$ and $a_{n+2}=\dfrac{a_{n+1}}{a_n}$, $a_{n+2}=\dfrac1{a_{n-1}}$: so $a_{m+3}=\dfrac1{a_m}$ and the sequence has period $6$ ({{ref:thm-rel}}, part 1). Since $2011=6\cdot335+1$, $a_{2011}=a_1=7$: choice (d).`
    },
    "p-lehigh04": {
      kind: "practice", slug: "2004-lehigh-math-contest-16",
      answer: "-1/2", prompt: "Enter the value.",
      solution: String.raw`Apply the map twice: if $t'=\dfrac{t-1}{t+1}$, then
$$\frac{t'-1}{t'+1}=\frac{(t-1)-(t+1)}{(t-1)+(t+1)}=-\frac1t.$$
So $t_{n+2}=-\dfrac1{t_n}$, and $t_{n+4}=t_n$. The terms are $2$, $\frac13$, $-\frac12$, $-3$, $2,\dots$, never $0$ or $-1$, so every step is defined. Since $203=4\cdot50+3$, $t_{203}=t_3=-\frac12$.`
    },
    "p-axis-center": {
      kind: "practice",
      problem: String.raw`A function $f$ on $\mathbb R$ has a graph symmetric in the line $x=1$ and about the point $(3,0)$, and $f(x)=3-x$ for $1\le x\le3$. Find $f(2029.5)$.`,
      answer: "-3/2",
      solution: String.raw`By {{ref:thm-rel}}, part 4, $4(3-1)=8$ is a period. Since $2029.5=8\cdot253+5.5$, $f(2029.5)=f(5.5)$. The center gives $f(5.5)=-f(6-5.5)=-f(0.5)$, and the axis gives $f(0.5)=f(1.5)=1.5$. So $f(2029.5)=-\frac32$. The three points are marked in {{ref:fig:axis-center}}.

{{fig:axis-center}}`
    },
    "p-aime01": {
      kind: "practice", slug: "2001-aime-ii-3",
      hints: [String.raw`How is $x_{n+1}$ related to $x_{n-4}$?`],
      answer: "898", prompt: "Enter the value.",
      solution: String.raw`For $n\ge5$, $x_n=x_{n-1}-x_{n-2}+x_{n-3}-x_{n-4}$ and $x_{n+1}=x_n-x_{n-1}+x_{n-2}-x_{n-3}$. Adding, $x_{n+1}+x_n=x_n-x_{n-4}$, so $x_{n+1}=-x_{n-4}$, that is, $x_{m+5}=-x_m$ for $m\ge1$. The period is $10$ ({{ref:thm-rel}}, part 1). Now $531\equiv1$, $753\equiv3$ and $975\equiv5\pmod{10}$, and $x_5=523-420+375-211=267$. The sum is $211+420+267=898$.`
    },
    "r-ahsme54": {
      kind: "practice", slug: "1954-ahsme-42",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Replacing $x$ by $-x$ in (1) gives (2), so the graphs are mirror images in the $y$-axis ({{ref:fig:r-ahsme54}}). The vertex of (1) is at $x=\frac14$ and that of (2) at $x=-\frac14$, at the same height, so (1) is the graph of (2) moved $\frac12$ to the right: choice (D).

{{fig:r-ahsme54}}`
    },
    "r-ahsme55": {
      kind: "practice", slug: "1955-ahsme-28",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The second graph is $y=ax^2-bx+c$. At a common point, $ax^2+bx+c=ax^2-bx+c$, so $2bx=0$ and, since $b\ne0$, $x=0$. The only common point is $(0,c)$, on the $y$-axis and not at the origin because $c\ne0$: choice (E). The two graphs are mirror images in the $y$-axis, and a point on both is either on the mirror or one of a symmetric pair; here no pair exists.`
    },
    "r-amc03a": {
      kind: "practice", slug: "2003-amc-12a-9",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The reflections in the axes give $(\pm2,\pm3)$, and the reflection in $y=x$ gives $(3,2)$ and then $(\pm3,\pm2)$. Symmetry about the origin adds nothing new. These $8$ points form a set with all four symmetries, so the smallest $S$ has $8$ points: choice (D).`
    },
    "r-ahsme83": {
      kind: "practice", slug: "1983-ahsme-8",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(-x)=\dfrac{-x+1}{-x-1}=\dfrac{x-1}{x+1}=\dfrac1{f(x)}$, defined since $x^2\ne1$: choice (A). The function is neither even nor odd; its value at $-x$ is the reciprocal.`
    },
    "r-lehigh08": {
      kind: "practice", slug: "2008-lehigh-math-contest-8",
      answer: "2", prompt: "Enter the number of solutions.",
      solution: String.raw`The function $g(x)=x^4+|x|$ is even, so its solutions come in pairs $\pm x$, and $x=0$ is not one. For $x\ge0$, $g(x)=x^4+x$ is increasing, so it takes the value $5$ at most once; since $g(1)=2<5<g(2)=18$ and the graph has no breaks, it takes it exactly once, in $(1,2)$. So there are $2$ real solutions.`
    },
    "r-own-mono": {
      kind: "practice",
      problem: String.raw`A function $f$ is decreasing on $\mathbb R$ and $f(2)=0$. For which $x$ is $f\left(x^2-2\right)>0$?`,
      choices: [String.raw`$-2<x<2$`, String.raw`$x<-2$ or $x>2$`, String.raw`$-\sqrt2<x<\sqrt2$`, String.raw`$x<-\sqrt2$ or $x>\sqrt2$`],
      answer: "A",
      solution: String.raw`The condition is $f\left(x^2-2\right)>f(2)$. Since $f$ is decreasing, this holds exactly when $x^2-2<2$ ({{ref:thm-once}}), that is, $x^2<4$, or $-2<x<2$: choice (A). Choice (B) forgets that a decreasing function reverses the inequality.`
    },
    "r-own-parity": {
      kind: "practice", variable: "x",
      problem: String.raw`A function $f$ is odd on $\mathbb R$, and $f(x)=x^2-2x$ for $x>0$. Find $f(x)$ for $x<0$.`,
      answer: "-x^2-2x", prompt: "Enter an expression in x.",
      solution: String.raw`For $x<0$, $-x>0$, so $f(-x)=(-x)^2-2(-x)=x^2+2x$. Since $f$ is odd, $f(x)=-f(-x)=-x^2-2x$.`
    },
    "r-own-period": {
      kind: "practice",
      problem: String.raw`A function $f$ on $\mathbb R$ satisfies $f(x+1)=\dfrac{1+f(x)}{1-f(x)}$ for every $x$ (with $f(x)\ne1$), and $f(0)=2$. Find $f(2026)$.`,
      answer: "-1/2",
      solution: String.raw`Apply the relation twice. If $v=\dfrac{1+u}{1-u}$, then $\dfrac{1+v}{1-v}=\dfrac{(1-u)+(1+u)}{(1-u)-(1+u)}=-\dfrac1u$. So $f(x+2)=-\dfrac1{f(x)}$, and $f(x+4)=f(x)$. From $f(0)=2$: $f(1)=-3$, $f(2)=-\frac12$, $f(3)=\frac13$, $f(4)=2$. Since $2026=4\cdot506+2$, $f(2026)=f(2)=-\frac12$.`
    },
    "r-own-center": {
      kind: "practice",
      problem: String.raw`Let $f(x)=x^3+3x^2+5x+2$. Compute $f(-11)+f(-10)+\cdots+f(9)$.`,
      answer: "-21",
      solution: String.raw`The center of the cubic has $x=-\frac33=-1$ ({{ref:cor-cubic}}), and $f(-1+t)=t^3+2t-1$. So $f(-1+t)+f(-1-t)=-2$. The $21$ inputs $-11,\dots,9$ are symmetric about $-1$: ten pairs with sum $-2$ each and the middle term $f(-1)=-1$. The total is $-20-1=-21$.`
    },
    "r-own-dec": {
      kind: "practice",
      problem: String.raw`A function $f$ is even on $\mathbb R$ and increasing on $[0,\infty)$. For which $x$ is $f(2x-1)<f(3)$?`,
      choices: [String.raw`$x<2$`, String.raw`$-1<x<2$`, String.raw`$x<-1$ or $x>2$`, String.raw`$\tfrac12<x<2$`],
      answer: "B",
      solution: String.raw`Since $f$ is even, $f(2x-1)=f(|2x-1|)$, and both $|2x-1|$ and $3$ lie in $[0,\infty)$, where $f$ is increasing. So the inequality holds exactly when $|2x-1|<3$ ({{ref:thm-once}}), that is, $-1<x<2$: choice (B). Choice (A) applies monotonicity on all of $\mathbb R$, where $f$ is not increasing.`
    },
    "r-own-sum": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac{4^x}{4^x+2}$. Compute $f\left(\tfrac1{2027}\right)+f\left(\tfrac2{2027}\right)+\cdots+f\left(\tfrac{2026}{2027}\right)$.`,
      answer: "1013",
      solution: String.raw`$f(1-x)=\dfrac{4\cdot4^{-x}}{4\cdot4^{-x}+2}=\dfrac4{4+2\cdot4^x}=\dfrac2{2+4^x}$, so $f(x)+f(1-x)=1$: the graph is symmetric about $\left(\tfrac12,\tfrac12\right)$. The $2026$ inputs pair as $\frac k{2027}$ and $\frac{2027-k}{2027}$, giving $1{,}013$ pairs with sum $1$. The total is $1{,}013$.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      hints: [String.raw`What if $f(x)>x$ for some $x$? What does an increasing $f$ do to that inequality?`],
      problem: String.raw`A function $f$ is increasing on $\mathbb R$ and satisfies $f(f(x))=x$ for every real $x$. Prove that $f(x)=x$ for every $x$.`,
      solution: String.raw`Suppose $f(x)>x$ for some $x$. Applying the increasing function $f$ keeps the inequality: $f(f(x))>f(x)$. So $x=f(f(x))>f(x)>x$, a contradiction. If $f(x)<x$, the same argument gives $x=f(f(x))<f(x)<x$, again a contradiction. Hence $f(x)=x$.

Monotonicity is essential: the decreasing function $f(x)=-x$ also satisfies $f(f(x))=x$.`
    },
    "ch-duke16": {
      kind: "practice", slug: "2016-duke-math-meet-individual-3",
      hints: [String.raw`What are $f(2)$, $f(4)$, $f(8)$? How much room does a strictly increasing integer-valued function have between them?`],
      answer: "4031", prompt: "Enter the value.",
      solution: String.raw`From $f(2t)=f(t)+t$: $f(2)=2017$, $f(4)=2019$, $f(8)=2023$, and in general $f\left(2^k\right)=2015+2^k$, since $f\left(2^{k+1}\right)=f\left(2^k\right)+2^k$.

Between $2^k$ and $2^{k+1}$ there are $2^k$ steps, and $f$ rises by exactly $2^k$ over them. Each step raises an integer-valued increasing function by at least $1$, so each raises it by exactly $1$. Hence $f(n)=n+2015$ for every $n$ (this function does satisfy both conditions), and $f(2016)=4031$.`
    },
    "ch-amc18": {
      kind: "practice", slug: "2018-amc-10b-20",
      hints: [String.raw`Once $f(n-1)$ is eliminated, which earlier value of $f$ does $f(n)$ depend on?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $n\ge4$, $f(n)=f(n-1)-f(n-2)+n$ and $f(n-1)=f(n-2)-f(n-3)+n-1$. Substituting the second into the first, $f(n)=-f(n-3)+2n-1$. Applying this twice,
$$\begin{aligned}f(n)&=-\big(-f(n-6)+2(n-3)-1\big)+2n-1\\&=f(n-6)+6,\end{aligned}$$
valid for $n\ge7$. So $f$ is periodic up to a constant step: $g(n)=f(n)-n$ satisfies $g(n)=g(n-6)$. Since $2018=2+6\cdot336$, $f(2018)=f(2)+6\cdot336=1+2016=2017$: choice (B).`
    },
    "ch-ahsme97": {
      kind: "practice", slug: "1997-ahsme-27",
      hints: [String.raw`How is $f(x+12)$ related to $f(x)$?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Every such function has period $24$.__ Replacing $x$ by $x+4$, $f(x+8)=f(x+4)-f(x)$. Substituting $f(x+4)=f(x)-f(x-4)$, $f(x+8)=-f(x-4)$, that is, $f(y+12)=-f(y)$. By {{ref:thm-rel}}, part 1, $24$ is a period.

__No smaller common period.__ Let $a_k$ be the sequence $0,1,1,0,-1,-1$ repeated, which satisfies $a_{k+1}+a_{k-1}=a_k$, and let $f(x)=a_k$ for $4k\le x<4k+4$. For $x$ in that interval, $x\pm4$ lie in the neighboring intervals, so $f(x+4)+f(x-4)=a_{k+1}+a_{k-1}=a_k=f(x)$. On $[0,24)$ this $f$ is $0$ on $[0,4)$ and $[12,16)$, $1$ on $[4,12)$ and $-1$ on $[16,24)$. A period $p$ with $0<p<24$ would have to send $[0,4)$, where $f=0$, into the zero set, so $p=12$; but $f(4)=1\ne f(16)=-1$. So the least common period is $24$: choice (D).`
    },
    "ch-squeeze": {
      kind: "practice",
      hints: [String.raw`Which differences $f(x+k)-f(x)$ can be bounded both above and below by chaining the two inequalities?`],
      problem: String.raw`A function $f$ on $\mathbb R$ satisfies $f(x+3)\le f(x)+3$ and $f(x+2)\ge f(x)+2$ for every real $x$, and $f(1)=1$. Find $f(2026)$.`,
      answer: "2026",
      solution: String.raw`__Upper bound on one step.__ $f(x+3)\ge f(x+1)+2$ by the second inequality at $x+1$, and $f(x+3)\le f(x)+3$. So $f(x+1)\le f(x)+1$.

__Lower bound on one step.__ $f(x+4)\ge f(x+2)+2\ge f(x)+4$, and $f(x+4)\le f(x+1)+3$ by the first inequality at $x+1$. So $f(x+1)\ge f(x)+1$.

Hence $f(x+1)=f(x)+1$ for every $x$: the function $g(x)=f(x)-x$ has period $1$. Then $f(2026)=g(2026)+2026=g(1)+2026=0+2026=2026$.

Any $f(x)=x+g(x)$ with $g$ of period $1$ and $g(1)=0$ satisfies the hypotheses, so the value at $2026$ is all that is determined; at $2026.5$ it is not.`
    },
    "ch-aime20": {
      kind: "practice", slug: "2020-aime-ii-6",
      hints: [String.raw`Would the answer change if $t_1$ and $t_2$ were other positive numbers?`],
      answer: "626", prompt: "Enter $p+q$.",
      solution: String.raw`With $t_1=a$ and $t_2=b$:
$$\begin{gathered}t_3=\frac{5b+1}{25a},\qquad t_4=\frac{5a+5b+1}{125ab},\\t_5=\frac{5a+1}{25b}.\end{gathered}$$
For $t_4$: $5t_3+1=\dfrac{5a+5b+1}{5a}$, divided by $25b$. For $t_5$: $5t_4+1=\dfrac{(5a+1)(5b+1)}{25ab}$, divided by $25t_3=\dfrac{5b+1}a$. Continuing the same way, $5t_5+1=\dfrac{5a+5b+1}{5b}$ and $25t_4=\dfrac{5a+5b+1}{5ab}$, so $t_6=a$; and $5t_6+1=5a+1$, $25t_5=\dfrac{5a+1}b$, so $t_7=b$. Two consecutive terms repeat, so the sequence has period $5$ whatever $a$ and $b$ are (provided no denominator vanishes, as here, where every term is positive). Since $2020=5\cdot404$, $t_{2020}=t_5=\dfrac{101}{525}$, in lowest terms because $101$ is prime and does not divide $525$. So $p+q=626$.`
    },
    "ch-bmt14": {
      kind: "practice", slug: "2014-bmt-analysis-4",
      hints: [String.raw`Where is the middle root, and what does the symmetry of the roots about it say about the graph of $f$?`],
      answer: "-24", prompt: "Enter the value.",
      solution: String.raw`The five roots in arithmetic progression have mean equal to the middle root, and their sum is $20$ (Vieta, A1.5 and A1.10), so the middle root is $4$ and the roots are $4\pm2d$, $4\pm d$, $4$. Then
$$f(4+t)=t\left(t^2-d^2\right)\left(t^2-4d^2\right),$$
which is odd in $t$ (only odd powers). So the graph of $f$ is symmetric about $(4,0)$, and $f(8)=f(4+4)=-f(4-4)=-f(0)=-24$.

The common difference $d$ is real but irrational and never needed; the constant term $24$ was enough.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme54", "r-own-mono", "r-ahsme83", "r-own-sum", "r-amc03a", "r-own-parity", "r-lehigh08", "r-own-center", "r-ahsme55", "r-own-dec", "r-own-period", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-duke16", "ch-amc18", "ch-ahsme97", "ch-squeeze", "ch-aime20", "ch-bmt14"] },
  marks: { hard: ["ch-squeeze"] }
};
