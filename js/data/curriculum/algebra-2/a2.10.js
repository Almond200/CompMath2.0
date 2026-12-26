// New curriculum, Algebra II, Chapter A2.10: Recursive Sequences (algebra-2/A2.10).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.10.md (batch plan:
// curriculum/batches/B9-sequences-and-inequalities.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_10.py; the figure by figures/a2_10.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.10"] = {
  title: "Recursive Sequences",
  opening: {
    body: String.raw`A sequence can be given by a rule that says how to get each term from the ones before it. The rule is easy to apply and hard to see through: to reach the hundredth term by applying it, we must compute all ninety-nine terms before it.

{{item:open-double}}

The terms were one less than powers of $2$, and seeing that turned a hundred steps into one. This chapter is about finding such changes of view on purpose. Each method replaces the given sequence by another one that is constant, arithmetic or geometric: a sum of differences, a product of ratios, a shift by a fixed point, a division by a growing product, a pair of geometric sequences, or a reciprocal. The last two sections ask what an infinite process converges to, and what has to be proved before an equation for the limit may be solved.

### What you need

- Arithmetic and geometric sequences and sums, telescoping sums, and infinite geometric series (A1.9).
- Quadratic equations, the discriminant and Vieta's formulas (A1.5).
- Iteration of a function and fixed points (A2.8.2).
- Induction and strong induction (A2.9.2).`
  },
  sections: {
    "A2.10.1": {
      body: String.raw`:::definition def-recurrence | Recurrence | ; recurrence relation
A __recurrence__ (or recurrence relation) for a sequence $a_1,a_2,a_3,\dots$ is a rule that gives each term from earlier ones. It has __order__ $k$ if each term is given from the $k$ terms just before it, as in $a_{n+1}=2a_n+1$ (order $1$) or $a_{n+2}=a_{n+1}+a_n$ (order $2$). A __closed form__ is a formula for $a_n$ in terms of $n$ alone.
:::

A recurrence of order $k$ and its first $k$ terms, the __initial terms__, determine the whole sequence: two sequences that agree in their first $k$ terms and obey the same recurrence agree everywhere, by strong induction (A2.9.2). So a closed form is proved by checking two things: it gives the initial terms, and it obeys the recurrence.

The simplest recurrences give the change from one term to the next.

{{item:c-diff}}

:::theorem thm-telescope | Adding differences, multiplying ratios | telescoping
For every sequence and every $n\ge1$,
$$a_n=a_1+\sum_{k=1}^{n-1}\left(a_{k+1}-a_k\right),$$
and if no term is $0$,
$$a_n=a_1\prod_{k=1}^{n-1}\frac{a_{k+1}}{a_k}.$$
:::

__Proof.__ In the sum, each of $a_2,\dots,a_{n-1}$ appears once with a plus sign and once with a minus sign, and what is left is $a_n-a_1$ (A1.9). In the product, each of $a_2,\dots,a_{n-1}$ appears once in a numerator and once in a denominator, and what is left is $\frac{a_n}{a_1}$. $\square$

So a recurrence $a_{n+1}=a_n+d(n)$ is solved by a sum, and $a_{n+1}=r(n)\,a_n$ by a product. In {{ref:c-diff}}, $a_n=1+(3+9+\dots+3^{n-1})=\frac{3^n-1}2$.

{{item:ex-lehigh16}}

A product telescopes when each term is a ratio whose numerator is the next denominator. The next Example has to discover that its terms are such ratios.

{{item:ex-gmy20}}

### Differences of differences

When the recurrence involves two earlier terms, the differences $d_n=a_{n+1}-a_n$ may obey a simpler rule than the terms themselves. In $a_{n+2}=2a_{n+1}-a_n+c$, subtracting $a_{n+1}$ from both sides gives $d_{n+1}=d_n+c$: the differences are arithmetic, and the terms are their running sums.

### Practice

{{item:p-chmmc15}}

{{item:p-hmmt07}}

{{item:p-umd26}}`
    },
    "A2.10.2": {
      body: String.raw`The recurrence $a_{n+1}=pa_n+q$ with constants $p$ and $q$ is the next simplest. With $p=1$ it is arithmetic and with $q=0$ it is geometric. For the others, look for the constant sequence that obeys the same rule.

{{item:c-fixed}}

:::theorem thm-affine | Shifting by the fixed point | first-order linear recurrence
Let $a_{n+1}=pa_n+q$ with $p\ne1$, and let $c=\dfrac q{1-p}$, the number with $c=pc+q$. Then $a_{n+1}-c=p\,(a_n-c)$ for every $n$, so
$$a_n=c+p^{\,n-1}\left(a_1-c\right).$$
:::

__Proof.__ Subtract $c=pc+q$ from $a_{n+1}=pa_n+q$: $a_{n+1}-c=p(a_n-c)$. So the sequence $a_n-c$ is geometric with ratio $p$, and $a_n-c=p^{n-1}(a_1-c)$ (A1.9). $\square$

The number $c$ is a __fixed point__ of the map $x\mapsto px+q$ (A2.8.2): a sequence that starts at $c$ stays there. Every other sequence is $c$ plus a geometric sequence, and the distance from $c$ is multiplied by $p$ at each step. In {{ref:open-double}}, $c=-1$ and $a_n+1=2^{n-1}(a_1+1)=2^n$.

{{item:ex-umd11}}

{{item:ex-amc26}}

### Two steps at a time

A process that alternates between two rules is a recurrence of the same kind if we look only at every other term: the composition of $x\mapsto p_1x+q_1$ and $x\mapsto p_2x+q_2$ is again of the form $x\mapsto px+q$. Its fixed point is not the fixed point of either rule, so it has to be found from the composition.

{{item:c-twostep}}

The odd-numbered terms form a second sequence of the same kind, with the two rules composed in the other order. {{ref:p-amc19}} needs both.

### Practice

{{item:p-smt13}}

{{item:p-lehigh26}}

{{item:p-amc19}}`
    },
    "A2.10.3": {
      body: String.raw`When the coefficient or the added term depends on $n$, the fixed point of the last section moves from step to step. Two ideas take its place.

{{item:c-normal}}

:::theorem thm-normal | Dividing by the product of the coefficients | ; normalization
Let $a_{n+1}=p_na_n+q_n$ for $n\ge0$, with every $p_n\ne0$. Put $P_0=1$ and $P_n=p_0p_1\cdots p_{n-1}$. Then $b_n=\dfrac{a_n}{P_n}$ satisfies $b_{n+1}=b_n+\dfrac{q_n}{P_{n+1}}$, so
$$a_n=P_n\left(a_0+\sum_{k=0}^{n-1}\frac{q_k}{P_{k+1}}\right).$$
:::

__Proof.__ Divide $a_{n+1}=p_na_n+q_n$ by $P_{n+1}=p_nP_n$: $\dfrac{a_{n+1}}{P_{n+1}}=\dfrac{a_n}{P_n}+\dfrac{q_n}{P_{n+1}}$. The differences of $b_n$ are known, and {{ref:thm-telescope}} adds them up; $b_0=a_0$. $\square$

In {{ref:c-normal}}, $P_n=2^n$ and $\frac{q_n}{P_{n+1}}=\frac{2^{n+1}}{2^{n+1}}=1$, so $b_n=n$ and $a_n=n\cdot2^n$. The method always works; the work is in the sum.

### A particular solution

When $p$ is constant and $q_n$ is a polynomial in $n$, or a power such as $2^n$, there is usually a quicker way. Find one sequence of the same shape that obeys the recurrence, a __particular solution__: a polynomial of the same degree, or a multiple of the same power. The difference of two solutions of $a_{n+1}=pa_n+q_n$ obeys $a_{n+1}=pa_n$, so every solution is the particular one plus $C\,p^n$. Then the constant $C$ is fixed by the initial term, or, as in the next Example, by a condition on the whole sequence.

{{item:c-partic}}

The guess fails in one case: when the power in $q_n$ is $p^n$ itself. In {{ref:c-normal}}, $C\cdot2^n$ cannot obey $a_{n+1}=2a_n+2^{n+1}$, since it would need $2C=2C+2$; normalization gave $n\cdot2^n$ instead. The reason is that $C\,p^n$ already solves $a_{n+1}=pa_n$, so it contributes nothing to the added term. The cure is to multiply the guess by $n$: $Cn\cdot2^n$ needs $2C(n+1)=2Cn+2$, so $C=1$, as normalization found. The same thing happens with polynomials when $p=1$. Then $a_{n+1}=a_n+q_n$ adds up the values of $q_n$, and the sum of a polynomial of degree $d$ has degree $d+1$, so the guess needs one more degree.

{{item:ex-pumac17}}

### An auxiliary sequence

Sometimes neither the terms nor the ratios are the right object, and a sequence built from them is. A rule that refers to the sum of all earlier terms is a recurrence for the partial sums.

{{item:ex-hmmt26}}

### Practice

{{item:p-pumac15}}

{{item:p-pumac10}}

{{item:p-amc24}}`
    },
    "A2.10.4": {
      body: String.raw`A recurrence of order two needs two initial terms. The Fibonacci numbers $F_1=F_2=1$, $F_{n+2}=F_{n+1}+F_n$ are the best known; with $F_0=0$ the rule also holds at $n=0$.

{{item:c-char}}

The terms $2,5,13,35,97$ are $2^n+3^n$. The reason: a geometric sequence $r^n$ obeys $a_{n+2}=5a_{n+1}-6a_n$ exactly when $r^{n+2}=5r^{n+1}-6r^n$, that is, when $r^2-5r+6=0$, and the roots are $2$ and $3$. A sum of two solutions is again a solution, and so is any multiple of one.

:::theorem thm-char | The characteristic equation | characteristic equation
Let $a_{n+2}=pa_{n+1}+qa_n$ for $n\ge0$, with $q\ne0$, and let $r_1,r_2$ be the roots of the __characteristic equation__ $r^2-pr-q=0$.

1. If $r_1\ne r_2$, then $a_n=Ar_1^{\,n}+Br_2^{\,n}$ for constants $A,B$.
2. If $r_1=r_2=r$, then $a_n=(A+Bn)\,r^n$ for constants $A,B$.

In both cases $A$ and $B$ are found from $a_0$ and $a_1$.
:::

__Proof.__ __Each formula obeys the recurrence.__ For a root $r$, $r^{n+2}-pr^{n+1}-qr^n=r^n\left(r^2-pr-q\right)=0$. The recurrence is __linear__: if two sequences obey it, so does $Ax_n+By_n$, since each side of the rule is multiplied by the same constants and added. That proves part 1, and the $A$ part of part 2. For the $B$ part of a repeated root, $r=\frac p2$ (the roots add to $p$) and
$$\begin{aligned}&(n+2)r^{n+2}-p(n+1)r^{n+1}-qnr^n\\&\quad=r^n\Bigl(n\left(r^2-pr-q\right)+r(2r-p)\Bigr)=0.\end{aligned}$$

__The initial terms can be matched.__ In part 1 we need $A+B=a_0$ and $Ar_1+Br_2=a_1$. Subtracting $r_1$ times the first equation from the second gives $B(r_2-r_1)=a_1-r_1a_0$, and $r_2\ne r_1$, so there is exactly one solution. In part 2 we need $A=a_0$ and $(A+B)r=a_1$; since $q=-r^2\ne0$, $r\ne0$ and $B=\frac{a_1}r-a_0$.

__Nothing else is a solution.__ The formula with these $A,B$ obeys the recurrence and has the right initial terms, so it is the sequence (Section A2.10.1). $\square$

{{item:c-double}}

A recurrence for $a_n$ with an added constant, $a_{n+2}=pa_{n+1}+qa_n+s$, is shifted to this form by a constant $c$ with $c=pc+qc+s$, as in Section A2.10.2. When $1$ is a root of the characteristic equation that constant does not exist, and the differences $a_{n+1}-a_n$ obey a recurrence of order one instead (Section A2.10.1; {{ref:ex-pumac11}}).

{{item:c-repeat}}

{{item:ex-fib}}

{{item:ex-pumac11}}

### When a condition replaces an initial term

A problem may give only one initial term and a condition on the whole sequence, such as "every term is positive". The general solution still has two constants, and the condition must fix the second.

{{item:ex-hmmt07}}

### Systems and closed forms read backward

Two sequences defined together, such as $a_{n+1}=-b_n$ and $b_{n+1}=2a_n-3b_n$, become one recurrence of order two when one sequence is eliminated: here $b_{n+2}=2a_{n+1}-3b_{n+1}=-2b_n-3b_{n+1}$. In the other direction, a closed form $Ar_1^{\,n}+Br_2^{\,n}$ tells us the recurrence: the one whose characteristic roots are $r_1$ and $r_2$. The characteristic roots can be complex. The theorem still holds then, with the complex numbers of Chapter A2.20, and the sequence may be periodic, as in Section A2.5.6.

### Practice

{{item:p-utah12}}

{{item:p-ahsme97}}

{{item:p-ahsme90}}

{{item:p-aime90}}

{{item:pp-cassini}}`
    },
    "A2.10.5": {
      body: String.raw`A recurrence $a_{n+1}=f(a_n)$ iterates the function $f$ (A2.8.2). When $f$ is linear we can solve it (Section A2.10.2). This section solves it for the next simplest functions, the __linear-fractional__ ones, $f(x)=\dfrac{px+q}{rx+s}$ with $r\ne0$ and $ps-qr\ne0$. The idea is the same: transform the sequence until it becomes arithmetic or geometric.

{{item:c-recip}}

:::theorem thm-lf | Linear-fractional recurrences | linear-fractional recurrence
Let $f(x)=\dfrac{px+q}{rx+s}$ with $r\ne0$, and let $\alpha$ be a fixed point, $f(\alpha)=\alpha$. Then for every $x$ with $rx+s\ne0$,
$$f(x)-\alpha=\frac{(p-r\alpha)(x-\alpha)}{rx+s}.$$
Consequently, for $a_{n+1}=f(a_n)$, as long as no denominator is $0$:

1. If $f$ has two fixed points $\alpha\ne\beta$, then $\dfrac{a_n-\alpha}{a_n-\beta}$ is geometric, with ratio $\dfrac{p-r\alpha}{p-r\beta}$.
2. If $f$ has one fixed point $\alpha$ (a double root of $rx^2+(s-p)x-q=0$), then $\dfrac1{a_n-\alpha}$ is arithmetic, with difference $\dfrac{2r}{p+s}$.
:::

__Proof.__ Since $p\alpha+q=\alpha(r\alpha+s)$, we have $q-s\alpha=r\alpha^2-p\alpha$, and
$$\begin{aligned}f(x)-\alpha&=\frac{px+q-\alpha(rx+s)}{rx+s}\\&=\frac{(p-r\alpha)x-\alpha(p-r\alpha)}{rx+s}.\end{aligned}$$
For part 1, divide this identity by the same identity for $\beta$; the factor $rx+s$ cancels. For part 2, the double root is $\alpha=\frac{p-s}{2r}$, so $p-r\alpha=\frac{p+s}2=r\alpha+s$. Write $rx+s=r(x-\alpha)+(r\alpha+s)$; then
$$\begin{aligned}\frac1{f(x)-\alpha}&=\frac{r(x-\alpha)+r\alpha+s}{(p-r\alpha)(x-\alpha)}\\&=\frac{2r}{p+s}+\frac1{x-\alpha}.\qquad\square\end{aligned}$$

In {{ref:c-recip}}, the only fixed point of $\frac x{1+x}$ is $0$, and $\frac{2r}{p+s}=1$: the reciprocals go up by $1$ at each step. A recurrence of order two can have the same structure. In the next Example the reciprocals form an arithmetic sequence, though the terms depend on the two terms before them.

{{item:ex-amc19a}}

{{item:ex-twofixed}}

__Exceptional values.__ The transformed sequence is defined only while no denominator vanishes. In {{ref:ex-twofixed}}, a start at $a_1=2$ would give the constant sequence $2$, where $\frac{a_n-1}{a_n-2}$ is undefined; a start at $a_1=-1$ gives no $a_2$ at all. A solution that divides by $a_n-\beta$ must say why $a_n$ never equals $\beta$.

### Practice

{{item:p-col19}}

{{item:p-mbmt22}}

{{item:p-umd23}}

{{item:ch-hmmt23}}

{{item:ch-pumac17}}`
    },
    "A2.10.6": {
      body: String.raw`Many processes are described most naturally by how one stage leads to the next. To use a recurrence, set it up from the smallest cases, state the initial terms, and check the rule against a case computed directly.

{{item:ex-hanoi}}

A recurrence also counts. The next Example counts the ways a process can go, by splitting on where it was one step earlier. Chapter C2.5 develops this way of counting; here the point is that the recurrence it produces can be solved.

{{item:ex-pass}}

{{item:c-model}}

### Reading off the rule

In each model, the recurrence came from a statement about one step: the largest disk moves once, the ball arrives from somewhere else, the culture triples and loses two. The initial term came from the start of the process, not from the formula, and the formula was checked against a stage counted by hand.

### Practice

{{item:p-cmimc18}}

{{item:p-amc23}}

{{item:p-fermat21}}`
    },
    "A2.10.7": {
      body: String.raw`Many problems ask what a sequence approaches. A sequence $a_n$ __converges__ to $L$, or has __limit__ $L$, if $\lvert a_n-L\rvert$ becomes and stays smaller than any positive number we name. This volume uses only the facts Chapter A1.9 used for infinite geometric series: if $0\le\lvert p\rvert<1$, then $p^n$ tends to $0$; and a sequence that is __increasing and bounded above__ (or decreasing and bounded below) converges. The second fact is a property of the real numbers; we use it without proof.

{{item:c-conv}}

:::theorem thm-conv | Convergence of $a_{n+1}=pa_n+q$ | convergence of a recurrence
Let $a_{n+1}=pa_n+q$ with $p\ne1$, and $c=\frac q{1-p}$.

1. If $a_1=c$, the sequence is constant.
2. If $\lvert p\rvert<1$, it converges to $c$ from any start.
3. If $p=-1$ and $a_1\ne c$, it alternates between $a_1$ and $2c-a_1$ and has no limit.
4. If $\lvert p\rvert>1$ and $a_1\ne c$, then $\lvert a_n-c\rvert$ grows without bound.
:::

__Proof.__ By {{ref:thm-affine}}, $a_n-c=p^{n-1}(a_1-c)$, and each case is a statement about $p^{n-1}$: it tends to $0$ when $\lvert p\rvert<1$, it alternates between $1$ and $-1$ when $p=-1$, and $\lvert p\rvert^{n-1}$ grows without bound when $\lvert p\rvert>1$. $\square$

### Possible limits and actual limits

For a recurrence $a_{n+1}=f(a_n)$, where $f$ is built from the arithmetic operations and roots and is defined at $L$: if the sequence converges to $L$, then $L=f(L)$. (The left side of $a_{n+1}=f(a_n)$ approaches $L$, and the right side approaches $f(L)$ because $f$ is continuous: its graph has no breaks, a fact about these functions that we use without proof.) So the fixed points are the only __possible__ limits. The equation $L=f(L)$ says nothing about whether there is a limit.

{{item:c-osc}}

{{item:ex-trap}}

So a limit is found in two steps. First prove that the sequence converges, usually by showing that it is monotone and bounded, or that its distance from the fixed point shrinks by a fixed factor. Then solve $L=f(L)$, and use the bounds to choose among the solutions.

{{item:ex-tworoots}}

The terms need not be monotone. In {{ref:ex-utah40}} they alternate about the limit, and every number $L$ solves the limit equation $L=\frac{L+L}2$, so that equation cannot choose the limit. A quantity that stays the same from step to step finds it instead.

{{item:ex-utah40}}

### Practice

{{item:p-utah33}}

{{item:p-chmmc16}}

{{item:p-col12}}`
    },
    "A2.10.8": {
      body: String.raw`An infinite expression such as $\sqrt{2+\sqrt{2+\sqrt{2+\cdots}}}$ or $1+\cfrac1{1+\cfrac1{1+\cdots}}$ has a value only as a limit: the limit of its finite __truncations__, which form a recurrence.

{{item:c-trunc}}

The truncations of $1+\cfrac1{1+\cdots}$ are $x_{n+1}=1+\frac1{x_n}$, and they approach $\frac{1+\sqrt5}2\approx1.618$, alternately from below and above. The quick method, "call the expression $x$; then $x=1+\frac1x$", solves the fixed-point equation of this recurrence. It gives the right answer when the truncations converge, and only then.

__A warning.__ Let $S=1+2+4+8+\cdots$. Then $S=1+2(1+2+4+\cdots)=1+2S$, so $S=-1$. The algebra is correct, and the conclusion is false: the truncations $1,3,7,15,\dots$ grow without bound, and there is no number $S$ to compute with.

{{item:ex-sqrt2}}

For a continued fraction, the truncations are not monotone, but a contraction estimate shows that they converge.

{{item:ex-lehigh21}}

### Practice

{{item:p-ahsme51}}

{{item:p-duke18}}

{{item:p-pumac12}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A recurrence and its initial terms determine a sequence, and a closed form is proved by checking both. Differences add and ratios multiply ({{ref:thm-telescope}}). The recurrence $a_{n+1}=pa_n+q$ becomes geometric after a shift by its fixed point ({{ref:thm-affine}}); variable coefficients yield to dividing by their product ({{ref:thm-normal}}), and a constant or polynomial term yields to a particular solution. A linear recurrence of order two is solved by its characteristic equation, with $(A+Bn)r^n$ for a repeated root ({{ref:thm-char}}). Linear-fractional recurrences become geometric or arithmetic after a transformation built from their fixed points ({{ref:thm-lf}}). The fixed points of $a_{n+1}=f(a_n)$ are the only possible limits; whether there is a limit has to be proved first ({{ref:thm-conv}}), and an infinite nested expression is the limit of its truncations.

### Signals to look for

- A difference or a ratio of consecutive terms given by a formula in $n$: add or multiply ({{ref:thm-telescope}}).
- $a_{n+1}=pa_n+q$: shift by $c=\frac q{1-p}$.
- A coefficient that depends on $n$: divide by the product of the coefficients, or multiply by $n$.
- An added polynomial or power: find a particular solution of the same shape.
- A rule involving all earlier terms: write it for the partial sums.
- Order two: solve $r^2=pr+q$; a root equal to $1$ means "look at the differences".
- "Every term positive" or "increasing" with one initial term: the condition kills a growing or alternating part.
- A fraction $\frac{a_{n-2}a_{n-1}}{\cdots}$ or $\frac{x}{1+x}$: take reciprocals.
- $x^2-2$, or $\sqrt{x-1}$ in the rule: substitute $x=t+\frac1t$ or $y=\sqrt{x-1}$.
- A limit or an infinite expression: prove convergence, then solve $L=f(L)$ and choose the root the bounds allow.

### Where this goes next

Chapter C2.5 sets up recurrences from counting problems. Chapter A2.11 turns to inequalities. Chapter A3.6 returns to recurrences of higher order, generating functions and nonlinear dynamics, and Chapter A2.21 views a linear recurrence of order two as a power of a matrix.

### Reference cards

- [[telescoping]] Differences that add, and ratios that multiply, down to the two ends.
- [[first-order-recurrence]] $a_{n+1}=pa_n+q$, made geometric by a shift by its fixed point.
- [[linear-recurrence]] Second-order linear recurrences, solved by the characteristic equation.
- [[binets-formula]] The Fibonacci numbers in closed form.
- [[infinite-nest]] An infinite nested expression as the limit of its truncations.`
  },
  items: {
    "open-double": {
      kind: "checkpoint",
      q: String.raw`A sequence starts with $a_1=1$, and each term is one more than twice the term before: $a_{n+1}=2a_n+1$. Find $a_{10}$.`,
      answer: "1023",
      solution: String.raw`The terms are $1,3,7,15,31,\dots$, each one less than a power of $2$. Indeed, adding $1$ to both sides of the rule gives $a_{n+1}+1=2(a_n+1)$: the numbers $a_n+1$ double at each step, starting from $2$. So $a_n+1=2^n$, and $a_{10}=2^{10}-1=1{,}023$.`
    },
    "c-diff": {
      kind: "checkpoint",
      q: String.raw`Let $a_1=1$ and $a_{n+1}=a_n+3^n$. Find $a_5$.`,
      answer: "121",
      solution: String.raw`$a_2=1+3=4$, $a_3=4+9=13$, $a_4=13+27=40$, $a_5=40+81=121$. Each term is $1$ plus the differences so far: $a_5=1+3+9+27+81$.`
    },
    "ex-lehigh16": {
      kind: "example", slug: "2016-lehigh-math-contest-15",
      title: "Adding the differences",
      solution: String.raw`The differences are $a_{k+1}-a_k=4k-1$. By {{ref:thm-telescope}},
$$\begin{aligned}a_{1000}&=5+\sum_{k=1}^{999}(4k-1)\\&=5+4\cdot\frac{999\cdot1{,}000}2-999\\&=5+1{,}998{,}000-999=1{,}997{,}006.\end{aligned}$$

__Check with a small case.__ The formula $a_n=5+\sum_{k=1}^{n-1}(4k-1)=2n^2-3n+6$ gives $a_1=5$, $a_2=8$, $a_3=15$, and the rule gives $5+3=8$ and $8+7=15$.`
    },
    "ex-gmy20": {
      kind: "example", slug: "2020-girls-in-math-at-yale-individual-6",
      title: "A product that telescopes in disguise",
      solution: String.raw`__Compute a few terms.__ $a_1=2$, $a_2=\frac32$, $a_3=\frac53$, $a_4=\frac85$. The numerators and denominators are Fibonacci numbers: it seems that $a_n=\dfrac{F_{n+2}}{F_{n+1}}$.

__Prove it.__ It holds for $n=0$, since $a_0=1=\frac{F_2}{F_1}$. If $a_{n-1}=\frac{F_{n+1}}{F_n}$, then
$$a_n=1+\frac{F_n}{F_{n+1}}=\frac{F_{n+1}+F_n}{F_{n+1}}=\frac{F_{n+2}}{F_{n+1}}.$$

__Multiply.__ Each numerator cancels the next denominator:
$$a_1a_2\cdots a_9=\frac{F_3}{F_2}\cdot\frac{F_4}{F_3}\cdots\frac{F_{11}}{F_{10}}=\frac{F_{11}}{F_2}=89.$$
The product had no obvious structure until each term was written as a ratio of consecutive terms of another sequence.`
    },
    "p-chmmc15": {
      kind: "practice", slug: "2015-chmmc-individual-6",
      answer: "1/120", prompt: "Enter a fraction.",
      solution: String.raw`Group the difference as two differences of the sequence $\frac1k$:
$$\begin{aligned}&-\frac2{n+2}+\frac4{n+1}-\frac2n\\&\quad=2\left[\left(\frac1{n+1}-\frac1{n+2}\right)-\left(\frac1n-\frac1{n+1}\right)\right].\end{aligned}$$
Adding for $n=1,\dots,14$, each difference in parentheses telescopes:
$$\begin{aligned}a_{15}&=1+2\left[\left(\frac12-\frac1{16}\right)-\left(1-\frac1{15}\right)\right]\\&=1+2\left(-\frac12+\frac1{240}\right)=\frac1{120}.\end{aligned}$$`
    },
    "p-hmmt07": {
      kind: "practice",
      slug: "2007-hmmt-february-algebra-4",
      answer: "43/63",
      solution: String.raw`Factor each fraction as a difference and a sum of cubes:
$$\frac{k^3-1}{k^3+1}=\frac{k-1}{k+1}\cdot\frac{k^2+k+1}{k^2-k+1}.$$
Each of the two factors telescopes when they are multiplied separately for $k=2,\dots,6$.

In $\frac13\cdot\frac24\cdot\frac35\cdot\frac46\cdot\frac57$, every numerator from $3$ on cancels a denominator two places earlier, which leaves $\frac{1\cdot2}{6\cdot7}=\frac1{21}$.

For the second factor let $b_k=k^2-k+1$. Then $b_{k+1}=k^2+k+1$, so the factor is $\frac{b_{k+1}}{b_k}$, a ratio of neighboring terms, and the product is $\frac{b_7}{b_2}=\frac{43}3$.

The whole product is $\frac1{21}\cdot\frac{43}3=\frac{43}{63}$.`
    },
    "p-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $d_n=a_{n+1}-a_n$. The rule says $a_{n+2}-a_{n+1}=a_{n+1}-a_n+1$, that is, $d_{n+1}=d_n+1$, and $d_0=1$. So $d_n=n+1$, and
$$a_{100}=a_0+\sum_{n=0}^{99}d_n=1+2+\dots+100=5050.$$
Choice (D). (In fact $a_n=\frac{n(n+1)}2$.)`
    },
    "c-fixed": {
      kind: "checkpoint",
      q: String.raw`For the rule $a_{n+1}=3a_n-4$, find the number $c$ such that the constant sequence $c,c,c,\dots$ obeys the rule.`,
      answer: "2",
      solution: String.raw`We need $c=3c-4$, so $c=2$. Subtracting $2=3\cdot2-4$ from the rule gives $a_{n+1}-2=3(a_n-2)$: the distance from $2$ triples at each step.`
    },
    "ex-umd11": {
      kind: "example", slug: "2011-umd-hsmc-part-i-17",
      title: "Running a machine backward",
      solution: String.raw`The machine's rule $x\mapsto2x+1$ has fixed point $c=-1$, and $x+1$ doubles at each application. After $12$ applications, $827{,}391+1=2^{12}(n+1)$, so
$$n+1=\frac{827{,}392}{4{,}096}=202,$$
and $n=201$, choice (C).

__The slow route.__ Without the shift we would have to undo the machine twelve times, $x\mapsto\frac{x-1}2$, and the same answer would appear only at the end.`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-10a-18",
      title: "When every term must be an integer",
      solution: String.raw`__The closed form.__ The fixed point of $x\mapsto\frac12x+2$ is $4$, so $a_k-4=\dfrac{a_0-4}{2^k}$ ({{ref:thm-affine}}).

__The conditions.__ The sequence decreases exactly when $a_0>4$ (if $a_0<4$ it increases, and if $a_0=4$ it is constant). Every term is an integer, so $a_{10}-4=\frac{a_0-4}{1024}$ is an integer, and $a_0-4$ is a positive multiple of $1024$. Conversely, if $a_0-4=1024m$ with $m\ge1$, every $a_k=4+2^{10-k}m$ is a positive integer.

The smallest $a_0$ is $1028$, and its digits add up to $11$: choice (D).`
    },
    "c-twostep": {
      kind: "checkpoint",
      q: String.raw`A number starts at $a_0=5$ and is alternately doubled and decreased by $3$: $a_1=2a_0$, $a_2=a_1-3$, $a_3=2a_2$, $a_4=a_3-3$, and so on. Find $a_{20}$.`,
      answer: "2051",
      solution: String.raw`Two steps send $x$ to $2x-3$. Its fixed point is $3$, while doubling alone fixes only $0$ and subtracting $3$ fixes nothing. So $a_{2k}-3=2^k(a_0-3)=2^{k+1}$, and $a_{20}=3+2^{11}=2{,}051$. By hand: $5,10,7,14,11$, and $a_4-3=8=2^3$.`
    },
    "p-lehigh26": {
      kind: "practice", slug: "2026-lehigh-math-contest-8",
      answer: "5/3", prompt: "Enter a fraction.",
      solution: String.raw`The fixed point of $x\mapsto7x+4$ is $c=\frac4{1-7}=-\frac23$. So $a_k+\frac23=7^k\left(1+\frac23\right)=\frac53\cdot7^k$, and
$$\frac{a_k}{7^k}=\frac53-\frac23\cdot\frac1{7^k}.$$
As $k$ grows, $\frac1{7^k}$ tends to $0$, and the ratio tends to $\frac53$.`
    },
    "p-smt13": {
      kind: "practice", slug: "2013-smt-algebra-2",
      answer: "10/11", prompt: "Enter a fraction.",
      solution: String.raw`Let $a_n$ be the weight at dawn on day $n$, with $a_0=10$. The bird takes $x$, and the rest grows by $10\%$: $a_{n+1}=1.1(a_n-x)=1.1a_n-1.1x$. The fixed point is $c=\frac{-1.1x}{1-1.1}=11x$, so
$$a_n-11x=1.1^n(10-11x).$$
If $10-11x<0$, the right side is negative and grows without bound, so eventually $a_n<x$ and the bird runs out. If $10-11x\ge0$, then $a_n\ge11x>x$ every morning. The largest $x$ is $\frac{10}{11}$, and then the tree stays at $10$ pounds every dawn.`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-10b-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Measure positions in kilometers from home. Walking $\frac34$ of the way to the gym from $x$ ends at $x+\frac34(2-x)=\frac x4+\frac32$; walking $\frac34$ of the way home from $y$ ends at $\frac y4$. Two legs together send a turning point near home, $x$, to $\frac14\left(\frac x4+\frac32\right)=\frac x{16}+\frac38$. This has the fixed point $c=\frac{3/8}{1-1/16}=\frac25$, and the turning points near home approach it ({{ref:thm-affine}}; the distance shrinks by a factor of $16$ every two legs). The turning points near the gym approach $\frac14\cdot\frac25+\frac32=\frac85$. So $\lvert A-B\rvert=\frac85-\frac25=\frac65=1\frac15$, choice (C).`
    },
    "c-normal": {
      kind: "checkpoint",
      q: String.raw`Let $a_0=0$ and $a_{n+1}=2a_n+2^{n+1}$. Find $a_5$.`,
      answer: "160",
      solution: String.raw`$a_1=2$, $a_2=4+4=8$, $a_3=16+8=24$, $a_4=48+16=64$, $a_5=128+32=160$. Dividing by $2^n$: $\frac{a_n}{2^n}=0,1,2,3,4,5$. The quotients go up by $1$, so $a_n=n\cdot2^n$.`
    },
    "c-partic": {
      kind: "checkpoint",
      q: String.raw`Let $a_0=1$ and $a_{n+1}=3a_n+2^n$. Find $a_{10}$.`,
      answer: "117074",
      solution: String.raw`Try a particular solution $C\cdot2^n$: $C\cdot2^{n+1}=3C\cdot2^n+2^n$, so $2C=3C+1$ and $C=-1$. Every solution is $D\cdot3^n-2^n$, and $a_0=1$ gives $D=2$. So $a_n=2\cdot3^n-2^n$ and
$$a_{10}=2\cdot59{,}049-1{,}024=117{,}074.$$
Check: the rule gives $a_1=4$ and $a_2=14$, and the formula gives $6-2$ and $18-4$.`
    },
    "ex-pumac17": {
      kind: "example", slug: "2017-pumac-division-a-algebra-4",
      title: "A condition on the whole sequence",
      solution: String.raw`__A particular solution.__ Try $a_n=An+B$: $An+B=11\bigl(A(n-1)+B\bigr)-n$. Comparing the coefficients of $n$, $A=11A-1$, so $A=\frac1{10}$; comparing constants, $B=-11A+11B$, so $B=\frac{11}{10}A=\frac{11}{100}$.

__Every solution.__ $a_n=\frac n{10}+\frac{11}{100}+C\cdot11^{n-1}$ for a constant $C$.

__Positivity.__ If $C<0$, then $C\cdot11^{n-1}$ eventually outweighs $\frac n{10}+\frac{11}{100}$, since $11^{n-1}=(1+10)^{n-1}\ge50(n-1)(n-2)$ by the binomial theorem, and some $a_n$ is negative. So $C\ge0$, and $a_1=\frac1{10}+\frac{11}{100}+C\ge\frac{21}{100}$. With $C=0$ every term $\frac n{10}+\frac{11}{100}$ is positive, so the smallest $a_1$ is $\frac{21}{100}$, and $p+q=121$.

__The lesson.__ The initial term was not given. A condition on all the terms forced the coefficient of the growing part to be $0$.`
    },
    "ex-hmmt26": {
      kind: "example", slug: "2026-hmmt-november-theme-4",
      title: "A recurrence for the running total",
      solution: String.raw`Let $S_n=a_1+\dots+a_n$ be the total after day $n$. The rule says $a_n=nS_{n-1}$, so
$$S_n=S_{n-1}+nS_{n-1}=(n+1)S_{n-1},\qquad S_1=1.$$
Multiplying the ratios ({{ref:thm-telescope}}), $S_n=3\cdot4\cdots(n+1)=\frac{(n+1)!}2$. Then
$$a_{2026}=2026\cdot S_{2025}=2026\cdot\frac{2026!}2=1013\cdot2026!.$$
__Check.__ $a_2=2\cdot1=2$ and $a_3=3(1+2)=9$; the formula $a_n=n\cdot\frac{n!}2$ gives $2$ and $9$.`
    },
    "p-pumac10": {
      kind: "practice", slug: "2010-pumac-division-b-algebra-7",
      hints: [String.raw`Which values of $f$ does the question involve, and what kind of recurrence do they satisfy?`],
      answer: "51", prompt: "Enter the last two digits.",
      solution: String.raw`__The closed form.__ On the integers, $a_n=f(n)$ satisfies $a_{n+1}=-a_n+2^n$. The particular solution $C\cdot2^n$ needs $2C=-C+1$, so $C=\frac13$, and
$$a_n=\frac{2^n}3+(-1)^n\left(2010-\frac13\right).$$
At $n=2010$: $a_{2010}=\dfrac{2^{2010}-1}3+2010$.

__The last two digits.__ $\dfrac{2^{2010}-1}3=\dfrac{4^{1005}-1}{4-1}=1+4+4^2+\dots+4^{1004}$. Modulo $100$ the powers $4^1,\dots,4^{10}$ are $4,16,64,56,24,96,84,36,44,76$, which add up to $500\equiv0$, and $4^{11}\equiv4$, so they repeat with period $10$. The terms $4^1,\dots,4^{1000}$ form $100$ full periods; $4^{1001},\dots,4^{1004}$ add $4+16+64+56=140$. So the sum is $\equiv1+0+40=41$, and $a_{2010}\equiv41+10=51\pmod{100}$.`
    },
    "p-pumac15": {
      kind: "practice", slug: "2015-pumac-division-a-algebra-4",
      answer: "7", prompt: "Enter $k$.",
      solution: String.raw`Let $r_n=\frac{a_n}{a_{n-1}}$, the ratio we must compare with $1$. Dividing the rule by $a_{n-1}$,
$$\frac1{r_n}=\frac{a_{n-1}+na_{n-2}}{na_{n-1}}=\frac1n+\frac1{r_{n-1}}.$$
So $\frac1{r_k}=\frac1{2015}+\frac13+\frac14+\dots+\frac1k$, and $a_k<a_{k-1}$ exactly when this exceeds $1$. Now $\frac13+\frac14+\frac15+\frac16=\frac{57}{60}$, and $\frac{57}{60}+\frac1{2015}<1$, while adding $\frac17$ gives more than $1$. So $k=7$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-12a-21",
      hints: [String.raw`Without the fractions, which multiple of $a_n$ appears on the left, and which multiple of $a_{n-1}$ on the right?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Normalize.__ Multiply by $n(n-1)$: $n(a_n-1)=(n-1)(a_{n-1}+1)$, that is, $na_n=(n-1)a_{n-1}+2n-1$. So $c_n=na_n$ has known differences, $c_n-c_{n-1}=2n-1$, and $c_1=2$. Adding, $c_n=2+(3+5+\dots+(2n-1))=n^2+1$, so $a_n=n+\frac1n$.

__The sum.__ $a_n^2=n^2+2+\frac1{n^2}$, so
$$\sum_{n=1}^{100}a_n^2=338{,}350+200+\sum_{n=1}^{100}\frac1{n^2}.$$
The last sum is more than $1$ and less than $1+\sum_{n=2}^{100}\frac1{n(n-1)}=2-\frac1{100}<2$ (the second sum telescopes). So the floor is $338{,}551$, choice (B).`
    },
    "c-char": {
      kind: "checkpoint",
      q: String.raw`Let $a_0=2$, $a_1=5$ and $a_{n+2}=5a_{n+1}-6a_n$. Find $a_4$.`,
      answer: "97",
      solution: String.raw`$a_2=25-12=13$, $a_3=65-30=35$, $a_4=175-78=97$. Compare with powers: $2=1+1$, $5=2+3$, $13=4+9$, $35=8+27$, $97=16+81$.`
    },
    "c-double": {
      kind: "checkpoint",
      q: String.raw`Which sequence can satisfy $a_{n+2}=4a_{n+1}-4a_n$ for all $n\ge0$?`,
      choices: [String.raw`$2^n+(-2)^n$`, String.raw`$(1+n)\,2^n$`, String.raw`$n^2\,2^n$`, String.raw`$3\cdot2^n+4^n$`],
      answer: "B",
      solution: String.raw`The characteristic equation is $r^2-4r+4=(r-2)^2=0$, with the double root $2$. By part 2 of the theorem every solution is $(A+Bn)2^n$, and $(1+n)2^n$ has this form with $A=B=1$: its terms $1,4,12,32$ obey the rule ($4\cdot12-4\cdot4=32$).

The tempting choice $2^n+(-2)^n$ treats the repeated root as the pair $\pm2$. Those are the roots of $r^2-4=0$, the equation of the different recurrence $a_{n+2}=4a_n$; here the terms $2,0,8,0$ fail the rule, since $4\cdot8-4\cdot0=32\ne0$. A double root contributes $2^n$ and $n2^n$, so $n^2\,2^n$ (which would need a triple root) fails too, and $4^n$ takes a coefficient of the rule for a root.`
    },
    "c-repeat": {
      kind: "checkpoint",
      q: String.raw`Let $a_0=1$, $a_1=4$ and $a_{n+2}=4a_{n+1}-4a_n$. Find $a_5$.`,
      answer: "192",
      solution: String.raw`The characteristic equation $r^2-4r+4=0$ has the double root $2$, so $a_n=(A+Bn)2^n$. Then $A=1$ and $2(1+B)=4$, so $B=1$ and $a_n=(n+1)2^n$, giving $a_5=6\cdot32=192$. By the rule: $a_2=12$, $a_3=32$, $a_4=80$, $a_5=4\cdot80-4\cdot32=192$.`
    },
    "ex-fib": {
      kind: "example",
      title: "Binet's formula",
      problem: String.raw`Find a closed form for the Fibonacci numbers $F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$, and show that $F_n$ is the integer nearest to $\dfrac1{\sqrt5}\left(\dfrac{1+\sqrt5}2\right)^n$.`,
      solution: String.raw`__The roots.__ The characteristic equation $r^2=r+1$ has roots $\varphi=\frac{1+\sqrt5}2$ and $\psi=\frac{1-\sqrt5}2$, with $\varphi-\psi=\sqrt5$.

__The constants.__ $F_n=A\varphi^n+B\psi^n$ with $A+B=0$ and $A\varphi+B\psi=1$. So $B=-A$ and $A(\varphi-\psi)=1$, giving
$$F_n=\frac{\varphi^n-\psi^n}{\sqrt5}.$$
The irrational parts cancel in every term, although the formula does not show it.

__The nearest integer.__ $\lvert\psi\rvert=\frac{\sqrt5-1}2<1$, so $\left\lvert\frac{\psi^n}{\sqrt5}\right\rvert\le\frac1{\sqrt5}<\frac12$. The integer $F_n$ differs from $\frac{\varphi^n}{\sqrt5}$ by less than $\frac12$. For example, $\frac{\varphi^{10}}{\sqrt5}\approx55.004$ and $F_{10}=55$. The Fibonacci numbers grow like a geometric sequence with ratio $\varphi$.`
    },
    "ex-pumac11": {
      kind: "example", slug: "2011-pumac-division-a-algebra-6",
      title: "A characteristic root equal to 1",
      solution: String.raw`__No constant shift.__ The characteristic equation $6r^2-11r+5=0$ has roots $1$ and $\frac56$. A constant $c$ with $6c=11c-5c+20$ would need $0=20$: there is no fixed point.

__Look at the differences.__ With $d_n=a_n-a_{n-1}$, the rule $6a_n-6a_{n-1}=5a_{n-1}-5a_{n-2}+20$ says $6d_n=5d_{n-1}+20$. This recurrence of order one has fixed point $20$, and $d_2=1$, so
$$d_n-20=-19\left(\tfrac56\right)^{n-2}.$$
__Add them up.__
$$\begin{aligned}a_{2011}&=a_1+\sum_{n=2}^{2011}d_n\\&=20\cdot2010-19\cdot\frac{1-\left(\frac56\right)^{2010}}{1-\frac56}\\&=40{,}086+114\left(\tfrac56\right)^{2010}.\end{aligned}$$
Since $\left(\frac56\right)^4=\frac{625}{1{,}296}<\frac12$, the last term is less than $114\cdot2^{-502}$, far below $\frac12$. The nearest integer is $40{,}086$.`
    },
    "ex-hmmt07": {
      kind: "example", slug: "2007-hmmt-february-algebra-7",
      title: "Positivity fixes a constant",
      solution: String.raw`__The general solution.__ The characteristic equation of $a_{n+2}=-a_{n+1}+6a_n$ is $r^2+r-6=0$, with roots $2$ and $-3$. So $a_n=A\cdot2^n+B(-3)^n$, where $A+B=1$ and $a_1$ is not given.

__Positivity.__ Suppose $B\ne0$. Then $a_n=(-3)^n\left(B+A\left(-\frac23\right)^n\right)$. For large $n$, $\lvert A\rvert\left(\frac23\right)^n<\lvert B\rvert$, so the factor in parentheses has the sign of $B$, and $a_n$ has the sign of $B(-3)^n$, which alternates. Some term would be negative. So $B=0$, $A=1$, and $a_n=2^n$, which is positive and obeys the rule.

$a_{2007}=2^{2007}$, the only possible value. The condition did the work of the missing initial term.`
    },
    "p-utah12": {
      kind: "practice", slug: "2012-utah-state-math-contest-senior-29",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The characteristic equation $r^2+6r+9=0$ has the double root $-3$, so $x_n=(A+Bn)(-3)^n$. From $x_0=1$, $A=1$; from $x_1=0$, $-3(1+B)=0$, so $B=-1$. Then $x_n=(1-n)(-3)^n$, and $x_5=(-4)(-243)=972$, choice (a).`
    },
    "p-ahsme97": {
      kind: "practice", slug: "1997-ahsme-14",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the populations be $P_n$ and the constant be $k$: $P_{n+2}-P_n=kP_{n+1}$. With $x$ the population in $1996$: $x-39=60k$ and $123-60=kx$. Substituting $x=39+60k$ into $kx=63$: $60k^2+39k-63=0$, that is, $20k^2+13k-21=0$, with roots $\frac34$ and $-\frac75$. The flock increases, so $k=\frac34$ and $x=39+45=84$, choice (B).`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-30",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The recurrence.__ $a$ and $b$ are the roots of $r^2-6r+1=0$ (their sum is $6$ and their product is $1$). So $R_n$ obeys the recurrence with this characteristic equation: $R_{n+2}=6R_{n+1}-R_n$, with $R_0=1$, $R_1=3$. In particular, every $R_n$ is an integer.

__The units digits.__ Modulo $10$: $1,3,7,9,7,3,1,3,\dots$. Two consecutive terms determine the rest, and $(1,3)$ returns at $n=6$, so the units digits repeat with period $6$. Since $12345=6\cdot2057+3$, the units digit of $R_{12345}$ is that of $R_3=99$, which is $9$: choice (E).`
    },
    "p-aime90": {
      kind: "practice", slug: "1990-aime-15",
      hints: [String.raw`The four given numbers are terms of one sequence $ax^n+by^n$. What kind of rule links its consecutive terms?`],
      answer: "20", prompt: "Enter the value.",
      solution: String.raw`Let $s_n=ax^n+by^n$, $P=x+y$ and $Q=-xy$. Since $x^2=Px+Q$, we get $ax^{n+2}=P\,ax^{n+1}+Q\,ax^n$, and the same for $y$; adding, $s_{n+2}=Ps_{n+1}+Qs_n$. From the data,
$$16=7P+3Q,\qquad42=16P+7Q.$$
Seven times the first minus three times the second gives $112-126=P$, so $P=-14$ and $Q=\frac{16+98}3=38$. Then $s_5=42P+16Q=-588+608=20$. The four values of $a,b,x,y$ are never needed.`
    },
    "pp-cassini": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $F_{n+1}F_{n-1}-F_n^2=(-1)^n$ for every $n\ge1$, where $F_0=0$, $F_1=1$ and $F_{n+2}=F_{n+1}+F_n$.`,
      solution: String.raw`__Base case.__ $n=1$: $F_2F_0-F_1^2=0-1=-1$.

__Step.__ Suppose $F_{n+1}F_{n-1}-F_n^2=(-1)^n$ for some $n\ge1$. Using $F_{n+2}=F_{n+1}+F_n$ and then $F_{n+1}-F_n=F_{n-1}$:
$$\begin{aligned}&F_{n+2}F_n-F_{n+1}^2\\&\quad=F_{n+1}F_n+F_n^2-F_{n+1}^2\\&\quad=F_n^2-F_{n+1}\left(F_{n+1}-F_n\right)\\&\quad=F_n^2-F_{n+1}F_{n-1}=-(-1)^n=(-1)^{n+1}.\end{aligned}$$
By induction the identity holds for every $n\ge1$.`
    },
    "c-recip": {
      kind: "checkpoint",
      q: String.raw`Let $x_1=1$ and $x_{n+1}=\dfrac{x_n}{1+x_n}$. Find $x_{10}$.`,
      answer: "1/10",
      solution: String.raw`The terms are $1,\frac12,\frac13,\frac14,\dots$. Taking reciprocals explains it: $\frac1{x_{n+1}}=\frac{1+x_n}{x_n}=\frac1{x_n}+1$, so the reciprocals are $1,2,3,\dots$ and $x_{10}=\frac1{10}$.`
    },
    "ex-amc19a": {
      kind: "example", slug: "2019-amc-10a-15",
      title: "Reciprocals in arithmetic progression",
      solution: String.raw`Take reciprocals: with $b_n=\frac1{a_n}$,
$$\begin{aligned}b_n&=\frac{2a_{n-2}-a_{n-1}}{a_{n-2}a_{n-1}}\\&=\frac2{a_{n-1}}-\frac1{a_{n-2}}\\&=2b_{n-1}-b_{n-2}.\end{aligned}$$
So $b_n-b_{n-1}=b_{n-1}-b_{n-2}$: the reciprocals are arithmetic. With $b_1=1$ and $b_2=\frac73$, the difference is $\frac43$, and $b_n=\frac{4n-1}3$. Then $a_{2019}=\frac3{8075}$, already in lowest terms because $8075$ is not a multiple of $3$, and $p+q=8078$: choice (E). No term is $0$ and no denominator vanishes, since every $b_n$ is positive.`
    },
    "ex-twofixed": {
      kind: "example",
      title: "Two fixed points",
      problem: String.raw`Let $a_1=3$ and $a_{n+1}=\dfrac{4a_n-2}{a_n+1}$. Find a closed form for $a_n$, and its limit.`,
      solution: String.raw`__The fixed points.__ $\alpha=\frac{4\alpha-2}{\alpha+1}$ gives $\alpha^2-3\alpha+2=0$, so $\alpha=1$ or $2$.

__The geometric ratio.__ By {{ref:thm-lf}}, with $p=4$, $r=1$:
$$a_{n+1}-1=\frac{3(a_n-1)}{a_n+1},\qquad a_{n+1}-2=\frac{2(a_n-2)}{a_n+1},$$
so $\dfrac{a_{n+1}-1}{a_{n+1}-2}=\dfrac32\cdot\dfrac{a_n-1}{a_n-2}$. Since every $a_n$ is greater than $2$ (if $a_n>2$, then $a_{n+1}-2=\frac{2(a_n-2)}{a_n+1}>0$), no denominator vanishes. At $n=1$ the ratio is $\frac21=2$, so
$$\frac{a_n-1}{a_n-2}=t_n,\qquad t_n=2\left(\tfrac32\right)^{n-1}.$$
__Solve for $a_n$.__ $a_n-1=t_n(a_n-2)$ gives $a_n=\dfrac{2t_n-1}{t_n-1}$. Check: $t_1=2$ gives $3$, and $t_2=3$ gives $\frac52$, which is $\frac{12-2}{3+1}$.

$t_n$ grows without bound, and $a_n=2+\frac1{t_n-1}$ decreases to $2$. The other fixed point, $1$, is never approached from this start.`
    },
    "p-col19": {
      kind: "practice", slug: "2019-columbus-state-tournament-27",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Taking reciprocals, $\frac1{x_{n+1}}=\frac1{x_n}+a$: the reciprocals form an arithmetic sequence with difference $a$. So $\frac1{x_{674}}=1+673a=2020$, and $a=\frac{2019}{673}=3$, choice (B).`
    },
    "p-mbmt22": {
      kind: "practice", slug: "2022-mbmt-upper-algebra-8",
      answer: "10004+200sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`Subtract $1$ from both sides: $x_{n+1}-1=(x_n-1)+2\sqrt{x_n-1}+1=\left(\sqrt{x_n-1}+1\right)^2$. So $y_n=\sqrt{x_n-1}$ satisfies $y_{n+1}=y_n+1$, an arithmetic sequence with $y_0=\sqrt3$. Then $y_{100}=100+\sqrt3$, and
$$x_{100}=1+\left(100+\sqrt3\right)^2=10{,}004+200\sqrt3.$$`
    },
    "p-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-22",
      hints: [String.raw`Which familiar expression in $t$ turns into one of the same shape when it is squared and $2$ is subtracted? Is $\frac52$ of that form?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $\left(t+\frac1t\right)^2-2=t^2+\frac1{t^2}$, the substitution $a_n=t_n+\frac1{t_n}$ turns the rule into $t_{n+1}=t_n^2$. With $a_1=\frac52=2+\frac12$, $t_1=2$, so $t_n=2^{2^{n-1}}$ and
$$a_{2023}=2^{2^{2022}}+2^{-2^{2022}}.$$
The second term is tiny, so $M=2^{2^{2022}}$. The last digits of powers of $2$ repeat $2,4,8,6$ with period $4$, and the exponent $2^{2022}$ is a multiple of $4$, so the last digit is $6$: choice (D).`
    },
    "ex-hanoi": {
      kind: "example",
      title: "The Tower of Hanoi",
      problem: String.raw`Three pegs hold $n$ disks of different sizes, stacked on the first peg from largest at the bottom to smallest at the top. A move takes the top disk of one peg to another peg, never onto a smaller disk. Find the least number $T_n$ of moves that transfer the stack to the third peg.`,
      solution: String.raw`__A recurrence from one move.__ The largest disk must move at least once. When it first moves, the other $n-1$ disks are all on the one peg it is not moving between, so they have been moved there as a stack: at least $T_{n-1}$ moves. After its last move, they must be moved onto it: at least $T_{n-1}$ more. So $T_n\ge2T_{n-1}+1$. Moving the top $n-1$ to the middle peg, the largest to the third, and the $n-1$ onto it takes exactly $2T_{n-1}+1$ moves, so $T_n=2T_{n-1}+1$, with $T_0=0$ (or $T_1=1$).

__Solve.__ The fixed point is $-1$: $T_n+1=2(T_{n-1}+1)$, so $T_n=2^n-1$.

__Check.__ $T_2=3$: small disk to the middle, large disk to the third peg, small disk onto it.`
    },
    "ex-pass": {
      kind: "example",
      title: "Passing a ball",
      problem: String.raw`Four people pass a ball. It starts with Ana, and each pass goes to one of the other three people. In how many of the $3^6$ sequences of six passes does the ball end with Ana?`,
      solution: String.raw`__Split on the step before.__ Let $a_n$ be the number of sequences of $n$ passes that end with Ana, so $a_0=1$. After $n+1$ passes the ball is with Ana exactly when after $n$ passes it was with someone else, and the last pass went to Ana (one choice). There are $3^n-a_n$ ways to be with someone else after $n$ passes, so
$$a_{n+1}=3^n-a_n.$$
__Solve.__ A particular solution $C\cdot3^n$ needs $3C=1-C$, so $C=\frac14$. Every solution is $\frac{3^n}4+D(-1)^n$, and $a_0=1$ gives $D=\frac34$:
$$a_n=\frac{3^n+3(-1)^n}4.$$
$a_6=\frac{729+3}4=183$. Check small cases: $a_1=0$ and $a_2=3$, the passes away and straight back.`
    },
    "c-model": {
      kind: "checkpoint",
      q: String.raw`A culture starts with $3$ cells. Each hour every cell splits into three, and then $2$ cells are removed. How many cells are there after $4$ hours?`,
      answer: "163",
      solution: String.raw`$a_0=3$ and $a_{n+1}=3a_n-2$, with fixed point $1$. So $a_n-1=2\cdot3^n$ and $a_4=163$. By hand: $7,19,55,163$.`
    },
    "p-cmimc18": {
      kind: "practice", slug: "2018-cmimc-computer-science-2",
      answer: "176", prompt: "Enter the number of calls.",
      solution: String.raw`Let $T(n)$ be the number of times FIB is called while FIB$(n)$ is evaluated, counting that call itself. Then $T(0)=T(1)=1$ and $T(n)=1+T(n-1)+T(n-2)$. The constant $-1$ is a fixed point, so $U(n)=T(n)+1$ obeys the Fibonacci rule $U(n)=U(n-1)+U(n-2)$, with $U(0)=U(1)=2$. Hence $U(n)=2F_{n+1}$, so $U(10)=2\cdot89=178$ and $T(10)=177$. The recursive calls are all the calls except the first: $176$.`
    },
    "p-fermat21": {
      kind: "practice", slug: "2021-fermat-contest-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The size.__ One side of Figure $1$ has $2$ dots, and each figure is twice as wide as the one before, so a side of Figure $n$ has $2^n$ dots.

__The recurrence.__ Let $s_n$ be the number of shaded dots, so $s_1=0$. Figure $n$ holds three copies of Figure $n-1$ and an inverted triangle in the gap. The gap lies between two copies whose sides have $2^{n-1}$ dots, so its longest row has $m=2^{n-1}-1$ dots (for $n=2$ this is $1$, as shown). Hence
$$s_n=3s_{n-1}+\tfrac12\,m(m+1)\quad\text{with }m=2^{n-1}-1.$$
The first values are $s_2=1$ and $s_3=3+6=9$.

__A shorter way to run it.__ The unshaded dots only triple, so there are $3^n$ of them. All the dots together form a full triangle with $2^n$ in each side. So
$$s_n=\tfrac12\cdot2^n\left(2^n+1\right)-3^n,$$
which agrees with $s_2=10-9$ and $s_3=36-27$. It also satisfies the recurrence, because the total of Figure $n$ is made of the same three copies and the same gap.

Now $s_8=128\cdot257-6{,}561=26{,}335$ and $s_9=256\cdot513-19{,}683=111{,}645$. The numbers $s_n$ increase, so the smallest $n$ is $9$: choice (B).`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-12a-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`__A recurrence for the row sums.__ Row $n$ has $n$ entries and sum $S_n$. Row $n+1$ has two end entries $1$ and $n-1$ interior entries, each $1$ more than the sum of an adjacent pair in row $n$. The pairs use each entry of row $n$ twice, except its two end entries, which are used once. So
$$S_{n+1}=2+(n-1)+(2S_n-2)=2S_n+n-1.$$
Check: $S_1,\dots,S_5=1,2,5,12,27$, as in the figure.

__Solve.__ The particular solution $An+B$ needs $A(n+1)+B=2An+2B+n-1$, so $A=-1$ and $B=0$. Then $S_n=C\cdot2^n-n$, and $S_1=1$ gives $C=1$: $S_n=2^n-n$.

__The units digit.__ $2^{2023}$ ends in $8$, since $2023\equiv3\pmod4$, and $2023$ ends in $3$. So $S_{2023}$ ends in $5$: choice (C).`
    },
    "c-conv": {
      kind: "checkpoint",
      q: String.raw`Let $a_1=0$ and $a_{n+1}=\dfrac{a_n}2+3$. What number do the terms approach?`,
      answer: "6",
      solution: String.raw`The fixed point is $6$, and $a_n-6=\left(\frac12\right)^{n-1}(0-6)$. The distance from $6$ halves at each step: $0,3,4.5,5.25,\dots$, and the terms approach $6$.`
    },
    "c-osc": {
      kind: "checkpoint",
      q: String.raw`Let $a_1=2$ and $a_{n+1}=\dfrac1{a_n}$. The equation $L=\frac1L$ has the solutions $L=1$ and $L=-1$. Which statement is true?`,
      choices: [String.raw`The sequence converges to $1$.`, String.raw`The sequence converges to $-1$.`, String.raw`The sequence has no limit.`, String.raw`The sequence converges to $2$.`],
      answer: "C",
      solution: String.raw`The terms are $2,\frac12,2,\frac12,\dots$. They alternate and never approach a single number. Both fixed points exist, but the sequence converges to neither. The equation $L=f(L)$ lists the possible limits; it cannot show that there is one.`
    },
    "ex-trap": {
      kind: "example",
      title: "The start decides",
      problem: String.raw`Let $a_{n+1}=a_n^2$. Describe the behavior of the sequence for $a_1=\frac12$, $a_1=1$, $a_1=-1$ and $a_1=2$.`,
      solution: String.raw`The fixed points are the solutions of $L=L^2$: $0$ and $1$. The closed form is $a_n=a_1^{\,2^{n-1}}$.

- $a_1=\frac12$: $a_n=\left(\frac12\right)^{2^{n-1}}$ tends to $0$.
- $a_1=1$: the sequence stays at the fixed point $1$.
- $a_1=-1$: $a_2=1$, and it stays there.
- $a_1=2$: $a_n=2^{2^{n-1}}$ grows without bound; there is no limit.

Starts near $1$ move away from it: $a_1=1.01$ gives terms that grow without bound, and $a_1=0.99$ gives terms that tend to $0$. Both fixed points solve $L=L^2$, but only the behavior near each one, and the start, decide which limit, if any, a sequence has.`
    },
    "ex-tworoots": {
      kind: "example",
      title: "Choosing between two fixed points",
      problem: String.raw`Let $a_{n+1}=\dfrac{a_n^2+6}5$. Decide whether the sequence converges, and find its limit if it does, for $a_1=1$, for $a_1=\frac{14}5$ and for $a_1=4$.`,
      solution: String.raw`__The possible limits.__ $L=\frac{L^2+6}5$ gives $L^2-5L+6=0$, so $L=2$ or $L=3$. There is no closed form to read the answer from, so we work with two facts about $f(x)=\frac{x^2+6}5$ for $x\ge0$. First, $f$ keeps order: if $0\le x<y$ then $f(x)<f(y)$, since $f(y)-f(x)=\frac{y^2-x^2}5>0$. Second, the step from $x$ to $f(x)$ has a known sign:
$$f(x)-x=\frac{x^2-5x+6}5=\frac{(x-2)(x-3)}5.$$
__From $a_1=1$.__ If $0<a_n<2$, then $a_{n+1}=f(a_n)<f(2)=2$, and $a_{n+1}-a_n=\frac{(a_n-2)(a_n-3)}5>0$, a product of two negative factors. By induction the terms $1,\frac75,\frac{199}{125},\dots$ increase and stay below $2$. So they converge, to a fixed point between $1$ and $2$, and the only one is $2$.

__From $a_1=\frac{14}5$.__ The start is nearer to $3$ than to $2$. If $2<a_n<3$, then $a_{n+1}>f(2)=2$ and $a_{n+1}-a_n<0$, since one factor is positive and the other negative. So the terms $\frac{14}5,\frac{346}{125},\dots$ decrease and stay above $2$. They converge to a fixed point between $2$ and $\frac{14}5$, which again can only be $2$.

__From $a_1=4$.__ If $a_n>3$, then $a_{n+1}>f(3)=3$ and $a_{n+1}-a_n>0$. The terms $4,\frac{22}5,\dots$ increase. If they converged, the limit would be a fixed point at least $4$, and there is none. So there is no limit: an increasing sequence that does not converge cannot be bounded above, and the terms grow without bound.

__What decided it.__ The sign of $f(x)-x$ pushes the terms toward $2$ from both sides and away from $3$ on both sides. The equation $L=f(L)$ found both candidates; the bounds proved in each case chose between them, or showed that neither is a limit.`
    },
    "ex-utah40": {
      kind: "example", slug: "2016-utah-state-math-contest-senior-40",
      title: "A quantity that does not change",
      solution: String.raw`__The behavior.__ The rule is $a_{n+2}=\frac{a_{n+1}+a_n}2$. Its characteristic equation $2r^2-r-1=0$ has roots $1$ and $-\frac12$, so $a_n=A+B\left(-\frac12\right)^n$: the terms converge to $A$, alternately above and below it.

__The limit without $B$.__ The quantity $a_{n+1}+\frac12a_n$ does not change:
$$\begin{aligned}a_{n+2}+\tfrac12a_{n+1}&=\tfrac12\left(a_{n+1}+a_n\right)+\tfrac12a_{n+1}\\&=a_{n+1}+\tfrac12a_n.\end{aligned}$$
At the start it is $9+\frac12=\frac{19}2$, and in the limit it is $A+\frac12A$. So $A=\frac{19}3$.

__The question.__ The terms above $\frac{19}3$ approach it from above. A number below $\frac{19}3$ is smaller than all of those, infinitely many; a number above $\frac{19}3$ is smaller than only finitely many terms. The number $\frac{19}3$ itself is smaller than infinitely many terms, so it is the answer: choice (b).`
    },
    "p-col12": {
      kind: "practice", slug: "2019-columbus-state-tournament-12",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The possible limits solve $L=2L(1-L)$: $L=0$ or $L=\frac12$. To choose, note that for $0<x<\frac12$, $2x(1-x)>x$ (since $2(1-x)>1$) and $2x(1-x)<\frac12$ (since $\frac12-2x(1-x)=\frac12(1-2x)^2>0$). Starting from $\frac1{2019}$, the terms increase and stay below $\frac12$, so the limit is at least $\frac1{2019}$ and cannot be $0$. So $L=\frac12$ and $L^{-1}=2$, choice (C).`
    },
    "p-utah33": {
      kind: "practice", slug: "2017-utah-state-math-contest-senior-33",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Subtract $x_{n-1}$ from both sides: $x_n-x_{n-1}=\frac12\left(x_{n-1}-x_{n-2}\right)$. The differences halve: $1,\frac12,\frac14,\dots$. So
$$x_n=1+1+\tfrac12+\dots+\left(\tfrac12\right)^{n-1},$$
which approaches $1+2=3$, choice (d). (The characteristic roots are $1$ and $\frac12$.)`
    },
    "p-chmmc16": {
      kind: "practice", slug: "2016-chmmc-individual-7",
      answer: "4/3", prompt: "Enter $L$, or none.",
      solution: String.raw`__The fixed points.__ $L=\dfrac{16}{16-3L}$ gives $3L^2-16L+16=0$, so $L=\frac43$ or $L=4$.

__The sequence stays below $\frac43$ and increases.__ On $0\le x<\frac43$, $f$ is increasing (its denominator $16-3x$ is positive and decreasing), so $f(x)<f\left(\frac43\right)=\frac43$. Also
$$f(x)-x=\frac{(3x-4)(x-4)}{16-3x}>0$$
there. So the terms $0,1,\frac{16}{13},\dots$ increase and stay below $\frac43$.

__The bound.__ An increasing sequence bounded above converges; its limit is a fixed point and at most $\frac43$, so it is $\frac43$. Every term is below $\frac43$, and the terms come arbitrarily close to it, so no smaller bound works: $L=\frac43$.`
    },
    "c-trunc": {
      kind: "checkpoint",
      q: String.raw`Let $x_1=1$ and $x_{n+1}=1+\dfrac1{x_n}$, the truncations of $1+\cfrac1{1+\cfrac1{1+\cdots}}$. Find $x_5$.`,
      answer: "8/5",
      solution: String.raw`$x_2=2$, $x_3=\frac32$, $x_4=\frac53$, $x_5=\frac85$: ratios of consecutive Fibonacci numbers, alternately below and above $\frac{1+\sqrt5}2\approx1.618$.`
    },
    "ex-sqrt2": {
      kind: "example",
      title: "A nested radical",
      problem: String.raw`Let $x_1=\sqrt2$ and $x_{n+1}=\sqrt{2+x_n}$, the truncations of $\sqrt{2+\sqrt{2+\sqrt{2+\cdots}}}$. Show that the sequence converges and find its limit.`,
      solution: String.raw`__Bounded.__ If $0<x_n<2$, then $x_{n+1}=\sqrt{2+x_n}<\sqrt4=2$. Since $x_1<2$, every term is below $2$, by induction.

__Increasing.__ For $0<x<2$,
$$\begin{aligned}\sqrt{2+x}>x&\iff2+x>x^2\\&\iff(2-x)(1+x)>0,\end{aligned}$$
which is true. So $x_{n+1}>x_n$.

The sequence is increasing and bounded above, so it converges to some $L$ with $\sqrt2\le L\le2$. Then $L=\sqrt{2+L}$, so $L^2-L-2=0$, and $L=2$ (the other root, $-1$, is negative). {{ref:fig:cobweb}} shows the terms climbing toward $2$.

{{fig:cobweb}}`
    },
    "ex-lehigh21": {
      kind: "example", slug: "2021-lehigh-math-contest-3",
      title: "A periodic continued fraction",
      solution: String.raw`__One period at a time.__ Two levels of the fraction apply $g(x)=6+\cfrac1{3+\cfrac1x}=6+\dfrac x{3x+1}$. The truncations ending in a $6$ are $y_1=6$, $y_{k+1}=g(y_k)$.

__They converge.__ For $x,y\ge6$,
$$g(x)-g(y)=\frac{x-y}{(3x+1)(3y+1)},$$
so $\lvert g(x)-g(y)\rvert\le\frac{\lvert x-y\rvert}{361}$, and $g$ sends numbers at least $6$ to numbers at least $6$. The equation $L=g(L)$ has a root $L=3+\sqrt{11}>6$ (below), and $\lvert y_k-L\rvert\le\frac{\lvert y_1-L\rvert}{361^{k-1}}$ tends to $0$. The truncations ending in a $3$ obey the same recurrence from $z_1=6+\frac13$, and they converge to the same number.

__The value.__ $L=6+\frac L{3L+1}$ gives $3L^2+L=18L+6+L$, that is, $L^2-6L-2=0$, so $L=3+\sqrt{11}$, the positive root.`
    },
    "p-ahsme51": {
      kind: "practice", slug: "1951-ahsme-42",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The truncations are $x_1=1$, $x_{n+1}=\sqrt{1+x_n}$. Let $\varphi=\frac{1+\sqrt5}2$, the positive root of $x^2=x+1$. If $0<x_n<\varphi$, then $x_{n+1}<\sqrt{1+\varphi}=\varphi$, and $x_{n+1}>x_n$ because $x_n^2-x_n-1<0$. So the truncations increase and stay below $\varphi$; they converge, and the limit solves $x^2=1+x$. Hence $x=\varphi\approx1.618$, choice (C).`
    },
    "p-duke18": {
      kind: "practice", slug: "2018-duke-math-meet-individual-7",
      answer: "sqrt(3)-1", prompt: "Enter the exact value.",
      solution: String.raw`The fraction repeats after two levels: $x=\cfrac1{1+\cfrac1{2+x}}=\dfrac{2+x}{3+x}$. (The truncations converge, by a contraction estimate as in {{ref:ex-lehigh21}}.) Then $x(3+x)=2+x$, so $x^2+2x-2=0$ and $x=\sqrt3-1$, the positive root.`
    },
    "p-pumac12": {
      kind: "practice", slug: "2012-pumac-division-a-algebra-1",
      answer: "43", prompt: "Enter $a$.",
      solution: String.raw`__The two values.__ For $a\ge1$ both truncation sequences converge (the radical's increase and are bounded, as in {{ref:ex-sqrt2}}; the fraction's contract). The radical $R$ solves $R^2=a+R$, so $R=\frac{1+\sqrt{1+4a}}2$. The fraction $y$ solves $y=\frac1{a+y}$, so $y^2+ay-1=0$ and $y=\frac{\sqrt{a^2+4}-a}2=\frac2{\sqrt{a^2+4}+a}$, which lies between $0$ and $\frac1a$.

__The inequality.__ $R-y>7$ means $\sqrt{1+4a}>13+2y$. For $a=42$, $\sqrt{169}=13<13+2y$: it fails, and it fails for smaller $a$ too, since then $\sqrt{1+4a}<13$. For $a=43$, $\sqrt{173}>13.15$ while $13+2y<13+\frac2{43}<13.05$: it holds. So $a=43$.`
    },
    "r-aime85": {
      kind: "practice", slug: "1985-aime-1",
      answer: "384", prompt: "Enter the product.",
      solution: String.raw`The rule says $x_{n-1}x_n=n$. Pair the factors: $(x_1x_2)(x_3x_4)(x_5x_6)(x_7x_8)=2\cdot4\cdot6\cdot8=384$. The starting value $97$ is never used.`
    },
    "r-amc08": {
      kind: "practice", slug: "2008-amc-10b-11",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $u_4=t$. Then $u_5=2t+9$ and $u_6=2(2t+9)+t=5t+18=128$, so $t=22$ and $u_5=53$, choice (B).`
    },
    "r-umd99": {
      kind: "practice", slug: "1999-umd-hsmc-part-i-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`If the cow eats a fraction $f$ each morning, the grass at $6$ am obeys $G_{n+1}=3(1-f)G_n$, a geometric sequence. It neither dies out nor grows exactly when the ratio is $1$: $3(1-f)=1$, so $f=\frac23$. That is not among (A)–(D): choice (E).`
    },
    "r-smt11": {
      kind: "practice", slug: "2011-smt-general-2",
      answer: "5*2^98", prompt: "Enter the value; you may use ^ for powers.",
      solution: String.raw`Add $a_{n-1}$ to both sides of the rule: $a_n+a_{n-1}=2\left(a_{n-1}+a_{n-2}\right)$. The sums of consecutive terms double, starting from $a_2+a_1=5$. So $a_n+a_{n-1}=5\cdot2^{n-2}$, and $a_{100}+a_{99}=5\cdot2^{98}$. (The characteristic roots are $2$ and $-1$; adding consecutive terms removes the $(-1)^n$ part.)`
    },
    "r-poly": {
      kind: "practice",
      problem: String.raw`Let $a_0=1$ and $a_{n+1}=2a_n+n$. Find $a_{10}$.`,
      answer: "2037",
      solution: String.raw`A particular solution $An+B$ needs $A(n+1)+B=2An+2B+n$, so $A=-1$ and $B=A=-1$. Then $a_n=C\cdot2^n-n-1$, and $a_0=1$ gives $C=2$: $a_n=2^{n+1}-n-1$. So $a_{10}=2{,}048-11=2{,}037$. Check: $a_1=2$, $a_2=5$, and the formula gives $4-2=2$ and $8-3=5$.`
    },
    "r-utah26": {
      kind: "practice", slug: "2016-utah-state-math-contest-senior-26",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $\varphi=\frac{1+\sqrt5}2$, the positive solution of $x^2=x+1$. For $x>\varphi$: $\sqrt{x+1}>\sqrt{\varphi+1}=\varphi$, and $\sqrt{x+1}<x$ because $x^2-x-1>0$. So from $63$ the terms decrease and stay above $\varphi$; they converge, and the limit solves $L=\sqrt{L+1}$, so $L=\varphi$: choice (b).`
    },
    "r-lehigh00": {
      kind: "practice", slug: "2000-lehigh-math-contest-34",
      answer: "(3+2sqrt(3))/2", prompt: "Enter the exact value.",
      solution: String.raw`Two levels apply $g(x)=3+\dfrac1{4+\frac1x}=3+\dfrac x{4x+1}$, a contraction for $x\ge3$ as in {{ref:ex-lehigh21}}, so the value $x$ exists and satisfies $x=3+\frac x{4x+1}$. Then $4x^2+x=12x+3+x$, that is, $4x^2-12x-3=0$, and the positive root is $x=\frac{12+\sqrt{192}}8=\frac{3+2\sqrt3}2$.`
    },
    "r-aime03": {
      kind: "practice", slug: "2003-aime-ii-13",
      hints: [String.raw`If the bug is at its starting vertex after $n$ moves, can it be there after $n+1$? How does the probability after $n+1$ moves depend on the one after $n$?`],
      answer: "683", prompt: "Enter $m+n$.",
      solution: String.raw`Let $P_n$ be the probability that the bug is at its starting vertex after $n$ moves. It is there after $n+1$ moves exactly when it was elsewhere after $n$ moves (probability $1-P_n$) and chose the starting vertex (probability $\frac12$). So $P_{n+1}=\frac12(1-P_n)$, with $P_0=1$ ({{ref:fig:bug-states}}).

{{fig:bug-states}}

The fixed point is $\frac13$, and $P_n-\frac13=\left(-\frac12\right)^n\cdot\frac23$. Then
$$P_{10}=\frac13+\frac23\cdot\frac1{1{,}024}=\frac{1{,}026}{3{,}072}=\frac{171}{512},$$
and $m+n=683$.`
    },
    "r-umd21": {
      kind: "practice", slug: "2021-umd-hsmc-part-i-19",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The differences $d_k=P_k-P_{k-1}$ satisfy $d_k=d_{k-1}-2$, with $d_2=-1$. So $d_k=3-2k$, and adding,
$$P_k=9999+\sum_{j=2}^{k}(3-2j)=9999-(k-1)^2.$$
This is positive exactly when $(k-1)^2<9999$, that is, $k-1\le99$. So $100$ terms are positive: choice (E).`
    },
    "r-hmmt99": {
      kind: "practice", slug: "1999-hmmt-february-advanced-topics-2",
      answer: "1023", prompt: "Enter $d$.",
      solution: String.raw`Each lottery and shop sends Stacy's money $x$ to $2x-1024$, with fixed point $1024$. So her money minus $1024$ doubles at each round: after ten rounds it is $2^{10}(d-1024)$. She ends with $0$, so $2^{10}(d-1024)=-1024$, and $d=1023$. (The answer is unique, so it is also the minimum.)`
    },
    "r-utah17": {
      kind: "practice", slug: "2017-utah-state-math-contest-senior-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Eliminate $a$: $b_{n+2}=2a_{n+1}-3b_{n+1}=-2b_n-3b_{n+1}$. Then $b_{n+2}+b_{n+1}=-2\left(b_{n+1}+b_n\right)$. With $b_1=2$ and $b_2=2(-1)-3\cdot2=-8$, the first sum is $-6$, so $b_{n+1}+b_n=-6(-2)^{n-1}$. At $n=2016$: $-6(-2)^{2015}=6\cdot2^{2015}=3\cdot2^{2016}$, choice (d).`
    },
    "r-pumac25": {
      kind: "practice", slug: "2025-pumac-division-a-algebra-1",
      answer: "2+sqrt(5)", prompt: "Enter the sum.",
      solution: String.raw`For $x\ge0$ let $A=\sqrt{x+\sqrt{x+\cdots}}$ and $B=\sqrt{x-\sqrt{x-\cdots}}$, the limits of their truncations (they exist for the value found below: the first increases and is bounded, and the second's truncations $\sqrt{x-t}$ contract). Then $A^2=x+A$ and $B^2=x-B$, so
$$A=\frac{1+\sqrt{1+4x}}2,\qquad B=\frac{-1+\sqrt{1+4x}}2.$$
The equation $A=x-B$ becomes $\sqrt{1+4x}=x$, so $x^2-4x-1=0$ and $x=2\pm\sqrt5$. The root $2-\sqrt5$ is negative, and $\sqrt x$ is not defined for it. So the only value is $2+\sqrt5$, and the sum is $2+\sqrt5$.`
    },
    "rp-fibsum": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $F_1+F_2+\dots+F_n=F_{n+2}-1$ for every $n\ge1$.`,
      solution: String.raw`By the Fibonacci rule, $F_k=F_{k+2}-F_{k+1}$ for each $k\ge1$. Adding for $k=1,\dots,n$, the sum telescopes ({{ref:thm-telescope}}):
$$\begin{aligned}\sum_{k=1}^nF_k&=\sum_{k=1}^n\left(F_{k+2}-F_{k+1}\right)\\&=F_{n+2}-F_2=F_{n+2}-1.\end{aligned}$$`
    },
    "rp-bound": {
      kind: "practice", proof: true,
      problem: String.raw`Let $a_1=1$ and $a_{n+1}=\sqrt{3+2a_n}$. Prove that the sequence is increasing and bounded above by $3$, and find its limit.`,
      solution: String.raw`__Bounded.__ If $0<a_n<3$, then $a_{n+1}<\sqrt{3+6}=3$; and $a_1=1<3$. By induction every term lies in $(0,3)$.

__Increasing.__ For $0<x<3$, $\sqrt{3+2x}>x$ exactly when $x^2-2x-3<0$, that is, $(x-3)(x+1)<0$, which holds. So $a_{n+1}>a_n$.

An increasing sequence bounded above converges, to some $L$ with $1\le L\le3$, and $L=\sqrt{3+2L}$ gives $L^2-2L-3=0$. The roots are $3$ and $-1$, so $L=3$.`
    },
    "ch-hmmt16": {
      kind: "practice", slug: "2016-hmmt-february-algebra-5",
      hints: [String.raw`The question asks for a sum, not a term. Which combination of the given relations involves $a_1+\dots+a_{100}$?`],
      answer: "3", prompt: "Enter the sum.",
      solution: String.raw`Let $S=a_1+\dots+a_{100}$. Adding the rule for $n=1,\dots,97$, each sum is $S$ minus three terms:
$$\begin{aligned}S-a_1-a_2-a_3&=\left(S-a_1-a_2-a_{100}\right)\\&\quad-2\left(S-a_1-a_{99}-a_{100}\right)\\&\quad+\left(S-a_{98}-a_{99}-a_{100}\right).\end{aligned}$$
On the right, $S$ and $a_{100}$ cancel, leaving $a_1-a_2+a_{99}-a_{98}$. So
$$S=2a_1+a_3+\left(a_{99}-a_{98}\right)=2+1+0=3.$$
The characteristic equation $r^3-r^2+2r-1=0$ has no rational root; adding the rule up avoids it entirely. The value $a_2$, which is determined by $a_{98}=a_{99}$, also cancels.`
    },
    "ch-duke22": {
      kind: "practice", slug: "2022-duke-math-meet-individual-9",
      hints: [String.raw`What does the general solution look like, and which part of it can change the sign of $a_{n+1}-a_n$?`],
      answer: "1/5", prompt: "Enter a fraction.",
      solution: String.raw`__The general solution.__ The particular solution $C\cdot2^n$ needs $2C=-3C+1$, so $C=\frac15$, and $a_n=\frac{2^n}5+c(-3)^n$ with $c=a_0-\frac15$.

__Monotonicity.__ $a_{n+1}-a_n=\frac{2^n}5-4c(-3)^n$. If $c>0$, take $n$ even and so large that $4c\cdot3^n>\frac{2^n}5$, that is, $\left(\frac32\right)^n>\frac1{20c}$; then $a_{n+1}<a_n$. If $c<0$, take $n$ odd and large in the same way; then $-4c(-3)^n=4c\cdot3^n<-\frac{2^n}5$, and again $a_{n+1}<a_n$. So $c=0$, and indeed $a_n=\frac{2^n}5$ is strictly increasing. The answer is $a_0=\frac15$.`
    },
    "ch-hmmt23": {
      kind: "practice", slug: "2023-hmmt-february-algebra-and-number-theory-6",
      hints: [String.raw`The rule has $a_{k-1}$ in a denominator. What does it look like for the reciprocals, and which multiple of $\frac1{a_k}$ behaves most simply?`],
      answer: "215", prompt: "Enter the value.",
      solution: String.raw`__The transformation.__ Taking reciprocals,
$$\frac1{a_k}=\frac{a_{k-1}-(k-1)}{ka_{k-1}}=\frac1k-\frac{k-1}{k\,a_{k-1}},$$
so $c_k=\frac k{a_k}$ satisfies $c_k=1-c_{k-1}$. Applied twice, $c_k=c_{k-2}$: the sequence $c_k$ alternates between two values $c$ and $1-c$.

__The condition.__ $c_{20}$ and $c_{23}$ are of opposite parity, so $c_{23}=1-c_{20}$. With $a=a_{20}=a_{23}$: $\frac{23}a=1-\frac{20}a$, so $a=43$ and $c_{20}=\frac{20}{43}$.

$c_{100}=c_{20}=\frac{20}{43}$, so $a_{100}=\frac{100\cdot43}{20}=215$. Every $c_k$ is $\frac{20}{43}$ or $\frac{23}{43}$, so every $a_k$ is positive and no denominator vanishes.`
    },
    "ch-fall21": {
      kind: "practice", slug: "2021-fall-amc-12b-18",
      hints: [String.raw`Which fixed point is the limit, and how does the distance from it change at each step?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The distance from the fixed point.__ The fixed points of $u\mapsto2u-2u^2$ are $0$ and $\frac12$, and
$$\tfrac12-u_{k+1}=\tfrac12-2u_k+2u_k^2=2\left(\tfrac12-u_k\right)^2.$$
With $e_k=2\left(\frac12-u_k\right)$ this is $e_{k+1}=e_k^2$, and $e_0=\frac12$. So $e_k=2^{-2^k}$, and $\frac12-u_k=2^{-2^k-1}$ tends to $0$: $L=\frac12$.

__The count.__ $\lvert u_k-L\rvert=2^{-2^k-1}\le2^{-1000}$ exactly when $2^k\ge999$, that is, $k\ge10$. Choice (A). The distance is squared at each step, so the number of correct binary digits roughly doubles.`
    },
    "ch-amc19b": {
      kind: "practice", slug: "2019-amc-10b-24",
      hints: [String.raw`What is the fixed point, and how does the distance from it change at each step?`, String.raw`By what factor does $x_n-4$ shrink at each step, and between which two constants does that factor lie?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The distance from $4$.__ The fixed point solves $x(x+6)=x^2+5x+4$, so it is $4$, and
$$x_{n+1}-4=\frac{x_n^2+x_n-20}{x_n+6}=\frac{(x_n-4)(x_n+5)}{x_n+6}.$$
With $y_n=x_n-4$: $y_{n+1}=y_n\left(1-\dfrac1{y_n+10}\right)$, and $y_0=1$.

__Bounds on the factor.__ By induction $0<y_n\le1$, so the factor $1-\frac1{y_n+10}$ lies between $\frac9{10}$ and $\frac{10}{11}$. Hence
$$\left(\tfrac9{10}\right)^n\le y_n\le\left(\tfrac{10}{11}\right)^n.$$
__The interval.__ $\left(\frac9{10}\right)^4=0.6561>\frac12$, so $y_{80}\ge\left(\frac9{10}\right)^{80}>2^{-20}$, and $m\ge81$. And $\left(\frac{11}{10}\right)^8\approx2.14>2$, so $y_{160}\le\left(\frac{10}{11}\right)^{160}<2^{-20}$, and $m\le160$. So $m$ lies in $[81,242]$: choice (C). (In fact $m=133$.)`
    },
    "ch-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-algebra-8",
      hints: [String.raw`Which point do both maps $x\mapsto2-\frac1x$ and $x\mapsto3-\frac2x$ fix? What do they do to the reciprocal of the distance from it?`, String.raw`In that coordinate both maps are simple. How is its value at the start of one block of the first map related to its value at the start of the next block?`],
      answer: "10091", prompt: "Enter $p+q$.",
      solution: String.raw`__The structure.__ Let $v$ be the denominator, so $\frac pq=\frac{2017}v$. Reading from the outside, $v$ applies $T(x)=2-\frac1x$, then $S(x)=3-\frac2x$, then $T$ twice, $S$, $T$ three times, $S$, and so on: blocks of $k$ copies of $T$ followed by one $S$, for $k=1,2,3,\dots$.

__A coordinate that linearizes both maps.__ Both fix $1$. With $u(x)=\frac1{x-1}$: $T(x)-1=\frac{x-1}x$, so $u(T(x))=\frac x{x-1}=u(x)+1$; and $S(x)-1=\frac{2(x-1)}x$, so $u(S(x))=\frac x{2(x-1)}=\frac{u(x)+1}2$.

__The blocks.__ Let $V_k$ be the value of $u$ at the start of block $k$. The block adds $k$ after an application of $S$:
$$V_k=k+\frac{V_{k+1}+1}2.$$
Unrolling from $V_1$ to $V_K$,
$$V_1=\sum_{k=1}^{K-1}\frac{k+\frac12}{2^{k-1}}+\frac{V_K}{2^{K-1}}.$$
A truncation stops inside some block $K$, and there $0<V_K<K+3$; so the last term tends to $0$, and the truncations converge to
$$V_1=\sum_{k\ge1}\frac k{2^{k-1}}+\frac12\sum_{k\ge1}\frac1{2^{k-1}}=4+1=5.$$
(The linear solution $V_k=2k+3$ of the block relation gives the same value.)

$u(v)=5$, so $v=1+\frac15=\frac65$, and $\frac pq=\frac{2017\cdot5}6=\frac{10{,}085}6$. These are coprime, and $p+q=10{,}091$.`
    }
  },
  review: { title: "Review Problems", items: ["r-aime85", "r-amc08", "r-umd99", "r-smt11", "r-poly", "r-utah26", "r-lehigh00", "r-aime03", "r-umd21", "r-hmmt99", "r-utah17", "r-pumac25", "rp-fibsum", "rp-bound"] },
  challenge: { title: "Challenge Problems", items: ["ch-fall21", "ch-hmmt16", "ch-duke22", "ch-amc19b"] },
  marks: { hard: ["ch-pumac17"] }
};
