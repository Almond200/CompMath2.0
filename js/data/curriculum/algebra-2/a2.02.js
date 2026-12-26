// New curriculum, Algebra II, Chapter A2.2: Power and Exponential Functions (algebra-2/A2.2).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.2.md (batch plan:
// curriculum/batches/B7-functions-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_02.py; figures by figures/a2_02.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.2"] = {
  title: "Power and Exponential Functions",
  opening: {
    body: String.raw`Two expressions can be built from the same two symbols and still behave completely differently. In $n^2$ the base changes and the exponent stays fixed; in $2^n$ it is the other way round.

{{item:open-race}}

For small $n$ the two take turns in the lead, but from $n=5$ on, $2^n$ stays ahead for good, and the reason is simple. Going from $n$ to $n+1$ multiplies $2^n$ by $2$ but multiplies $n^2$ by $\left(\tfrac{n+1}n\right)^2$, which for $n\ge5$ is at most $\left(\tfrac65\right)^2=1.44$. Once $2^n$ is ahead, it pulls further ahead at every step.

A function in which the base varies and the exponent is fixed is a __power function__; one in which the exponent varies and the base is fixed is an __exponential function__. Sections A2.2.1 to A2.2.3 study power functions: their domains, their graphs, and how to compare two powers without computing either. Section A2.2.4 revisits the exponent laws and records where they fail. Sections A2.2.5 and A2.2.6 study exponential functions, the number $e$, and exponential equations and inequalities.

### What you need

- Integer and rational exponents, roots and their laws (A1.4).
- Quadratic equations and polynomial inequalities (A1.5, A1.8).
- Functions, domains and graphs (A1.6, A2.1.6).`
  },
  sections: {
    "A2.2.1": {
      body: String.raw`:::definition def-power | Power function | ; power function
A __power function__ is a function $f(x)=x^\alpha$, where the exponent $\alpha$ is a fixed real number.
:::

The definition is strict: the coefficient is $1$, the base is the variable $x$ itself, and nothing is added. So $x^3$, $x^{-1}=\dfrac1x$, $x^{1/2}=\sqrt x$ and $x^{2/3}=\sqrt[3]{x^2}$ are power functions, while $2x^3$, $x^2+1$, $(x+1)^2$ and $2^x$ are not. The last one is the subject of Section A2.2.5.

{{item:c-which}}

### The domain depends on the exponent

Unlike a polynomial, a power function need not be defined for every real $x$. For a rational exponent written in lowest terms, $\alpha=\dfrac pq$ with $q>0$, we define $x^{p/q}=\left(\sqrt[q]{x}\right)^p$ wherever this makes sense:

- if $q$ is odd, $\sqrt[q]x$ exists for every real $x$, so $x^{p/q}$ is defined for all $x$ (all $x\ne0$ when $p<0$);
- if $q$ is even, $\sqrt[q]x$ needs $x\ge0$, so $x^{p/q}$ is defined for $x\ge0$ ($x>0$ when $p<0$).

For an irrational exponent, such as $x^{\sqrt2}$, the power is defined only for $x>0$ (and at $x=0$ when $\alpha>0$), as the limit of the rational powers $x^{1.4}$, $x^{1.41}$, $x^{1.414},\dots$; making that precise needs the theory of limits, which is beyond this book. Finally $x^0=1$, with domain $x\ne0$, because $0^0$ is left undefined.

"Lowest terms" matters. The exponent $\tfrac24$ is $\tfrac12$, so $x^{2/4}$ is $\sqrt x$, defined only for $x\ge0$, even though the expression $\sqrt[4]{x^2}$ makes sense for every $x$. Section A2.2.4 shows what goes wrong otherwise.

{{item:c-domain}}

{{item:ex-param}}

### Practice

{{item:p-domain}}

{{item:p-twelfths}}

{{item:p-fifthroot}}`
    },
    "A2.2.2": {
      body: String.raw`{{ref:fig:powers}} shows four power functions for $x>0$. Every one of them passes through $(1,1)$, because $1^\alpha=1$.

{{fig:powers}}

To the right of $x=1$ the larger exponent gives the higher graph; between $0$ and $1$ the order is reversed.

{{item:c-order}}

:::theorem thm-power | Powers on the positive numbers | the monotonicity of powers
Let $\alpha$ and $\beta$ be real numbers.
1. On $(0,\infty)$, $x^\alpha$ is increasing when $\alpha>0$ and decreasing when $\alpha<0$.
2. If $\alpha>\beta$, then $x^\alpha>x^\beta$ for every $x>1$, and $x^\alpha<x^\beta$ for every $0<x<1$.
:::

__Proof.__ We prove the theorem for rational exponents. Let $0<a<b$ and $\alpha=\tfrac pq>0$ with $p,q$ positive integers. If $a^{1/q}\ge b^{1/q}$, then multiplying $q$ copies of this inequality between positive numbers would give $a\ge b$, which is false; so $a^{1/q}<b^{1/q}$. Multiplying $p$ copies of this gives $a^{p/q}<b^{p/q}$. For $\alpha<0$, $a^\alpha=\dfrac1{a^{-\alpha}}>\dfrac1{b^{-\alpha}}=b^\alpha$, since $-\alpha>0$. That is part 1. For part 2, $\dfrac{x^\alpha}{x^\beta}=x^{\alpha-\beta}$ with $\alpha-\beta>0$; by part 1, $x^{\alpha-\beta}$ is greater than $1^{\alpha-\beta}=1$ when $x>1$ and less than $1$ when $0<x<1$. $\square$

For irrational exponents the powers are limits of rational ones, and the theorem holds for them too; we state this without proof and use the theorem for all real exponents from now on.

### Shape and symmetry

The graphs in {{ref:fig:powers}} show the typical shapes. For $\alpha>0$ the graph rises from the origin; for $\alpha<0$ it falls, approaching the $x$-axis as $x$ grows and the $y$-axis as $x\to0^+$. For $\alpha>1$ it climbs faster and faster, like $x^2$; for $0<\alpha<1$ it climbs more and more slowly, like $\sqrt x$. The theorem proves the rising and falling; the bending is only described here, and no solution in this chapter relies on it.

For negative $x$, symmetry does the work. When $\alpha=\tfrac pq$ in lowest terms with $q$ odd, $x^{p/q}=\left(\sqrt[q]x\right)^p$ and $\sqrt[q]{-x}=-\sqrt[q]x$, so
- $x^{p/q}$ is __even__ ($f(-x)=f(x)$, graph symmetric in the $y$-axis) when $p$ is even, and
- __odd__ ($f(-x)=-f(x)$, graph symmetric about the origin) when $p$ is odd.

When $q$ is even the function is not defined for $x<0$ and is neither. Chapter A2.5 studies even and odd functions in general.

{{item:c-sym}}

{{item:ex-graphs}}

### Practice

{{item:p-ahsme60}}

{{item:p-cube}}

{{item:p-threemeet}}`
    },
    "A2.2.3": {
      body: String.raw`Competition problems often ask which of several enormous numbers is largest, and computing them is out of the question. {{ref:thm-power}} gives two ways to compare powers, and every method in this section reduces to one of them:

- __same exponent:__ for a positive exponent, the larger base gives the larger power;
- __same base:__ for a base greater than $1$, the larger exponent gives the larger power (and for a base between $0$ and $1$, the smaller exponent does).

When neither the bases nor the exponents agree, make one of them agree. To compare $a^{1/m}$ with $b^{1/n}$, raise both to the power $mn$: since $x^{mn}$ is increasing on the positive numbers, the order is unchanged, and the roots disappear. To compare $2^{30}$ with $3^{20}$, write them with the common exponent $10$.

{{item:c-compare}}

{{item:ex-lehigh02}}

When the bases and exponents both differ and no common form is in sight, insert a number in between. For example $3^{40}<4^{40}<4^{50}$ compares $3^{40}$ with $4^{50}$ in two steps, changing one thing at a time.

{{item:ex-pumac08}}

{{item:ex-hmmt01}}

### Where comparisons go wrong

Raising both sides of an inequality to a power preserves it only when both sides are positive and the exponent is positive. With negative numbers, $-3<2$ but $(-3)^2>2^2$; with a negative exponent, $2<3$ but $2^{-1}>3^{-1}$. A negative number raised to an integer power is positive or negative according to the parity of the exponent, and it is usually fastest to sort the numbers by sign first.

### Practice

{{item:p-umd06}}

{{item:p-umd98}}

{{item:p-utah16}}

{{item:p-amc05}}

{{item:p-ahsme84}}`
    },
    "A2.2.4": {
      body: String.raw`Chapter A1.4 established the exponent laws for rational exponents. They hold for real exponents as well, provided the base is positive.

:::theorem thm-laws | The exponent laws | the exponent laws
For $a>0$, $b>0$ and all real $r$ and $s$:
$$\begin{gathered}a^ra^s=a^{r+s},\qquad \frac{a^r}{a^s}=a^{r-s},\qquad (a^r)^s=a^{rs},\\ (ab)^r=a^rb^r,\qquad a^{-r}=\frac1{a^r},\qquad a^0=1.\end{gathered}$$
:::

For rational $r$ and $s$ these are proved in Chapter A1.4, and they carry over to real exponents through the same limits (stated without proof). The condition $a>0$ is not decoration.

{{item:c-negbase}}

With a negative base, the laws are safe for integer exponents only. A fractional exponent applied to a negative base depends on how the exponent is written, and the law $(a^r)^s=a^{rs}$ can turn a negative number into a positive one. The commonest form of the error is $\sqrt{x^2}=x$: the correct statement is
$$\sqrt{x^2}=|x|\qquad\text{for every real }x,$$
because $\sqrt{\phantom{x}}$ always means the nonnegative root.

{{item:c-abs}}

### When is a power equal to $1$?

Exponent laws turn many equations into "a power equals $1$", and there are three ways for that to happen. Suppose $a^b$ is defined. Then $|a^b|=|a|^b$, and if $|a|\ne1$ and $b\ne0$, {{ref:thm-power}} shows that $|a|^b$ is greater than or less than $1^b=1$. (A base $a=0$ gives $0^b=0$ for $b>0$, and nothing for $b\le0$.) So
$$a^b=1\iff\begin{cases}a=1,\text{ or}\\ b=0\text{ and }a\ne0,\text{ or}\\ a=-1\text{ and }(-1)^b=1.\end{cases}$$
For an integer exponent the last case means $b$ is even. The third case is the one forgotten.

{{item:ex-bmt19}}

### Variable exponents

The laws apply just as well when the exponents are themselves expressions, and they often reveal a relation that is invisible in the original form.

{{item:ex-ahsme69}}

### Practice

{{item:p-amc07}}

{{item:p-ahsme94}}

{{item:p-hmmt19}}

{{item:p-amc05b}}

{{item:p-lehigh99}}`
    },
    "A2.2.5": {
      body: String.raw`:::definition def-exp | Exponential function | ; exponential function
An __exponential function__ is a function $f(x)=b^x$, where the base $b$ is a fixed number with $b>0$ and $b\ne1$, and $x$ ranges over all real numbers. More generally $f(x)=a\,b^x$ with $a\ne0$ is a scaled exponential function.
:::

Each condition has a reason. A negative base would leave $b^x$ undefined for most $x$ (for example $(-2)^{1/2}$), and $b=1$ gives the constant $1$. With $b>0$, $b^x$ is defined for every real $x$ by Section A2.2.1.

The difference from a power function is where the variable sits: $x^3$ is a power function, $3^x$ an exponential function, and $x^x$ is neither.

{{item:c-expwhich}}

### Growth and decay

Exponential functions describe quantities that are multiplied by the same factor in equal times. If a quantity is multiplied by $b$ every $T$ units of time, then after time $t$ it has been multiplied by $b^{t/T}$, whether or not $t$ is a multiple of $T$. A factor $b>1$ is growth; $0<b<1$ is decay, and the time to halve is the __half-life__.

{{item:ex-half}}

### The number $e$

Suppose one dollar earns interest at $100\%$ a year. Paid once at the end of the year, the interest gives $2$ dollars. Paid twice, at $50\%$ each half year, it gives $1.5^2=2.25$. Paid $n$ times, at $\tfrac{100}n\%$ each time, it gives $\left(1+\tfrac1n\right)^n$ dollars:

| $n$ | $1$ | $2$ | $4$ | $12$ | $365$ | $10^6$ |
|---|---|---|---|---|---|---|
| $\left(1+\frac1n\right)^n$ | $2$ | $2.25$ | $2.4414$ | $2.6130$ | $2.7146$ | $2.71828$ |

The values increase with $n$ but do not grow without bound: they approach the number
$$e=2.718281828\ldots$$
We state this as a fact; its proof belongs to the theory of limits. The exponential function $e^x$ is the natural exponential, and $e$ appears throughout the rest of mathematics, beginning with the natural logarithm in Chapter A2.3.

{{item:c-compound}}

### Practice

{{item:p-ahsme70}}

{{item:p-triple}}

{{item:p-cultures}}`
    },
    "A2.2.6": {
      body: String.raw`{{ref:fig:exps}} shows $2^x$, $3^x$ and their mirror images $\left(\tfrac12\right)^x=2^{-x}$ and $\left(\tfrac13\right)^x=3^{-x}$.

{{fig:exps}}

Every exponential function $b^x$ has domain $\mathbb R$ and range $(0,\infty)$; its graph passes through $(0,1)$ and approaches the $x$-axis on one side without reaching it. The graph of $\left(\tfrac1b\right)^x$ is the reflection of the graph of $b^x$ in the $y$-axis.

:::theorem thm-exp | Monotonicity of exponential functions | the monotonicity of exponentials
Let $b>0$, $b\ne1$.
1. If $b>1$, then $b^u<b^v$ exactly when $u<v$. If $0<b<1$, then $b^u<b^v$ exactly when $u>v$.
2. In particular $b^u=b^v$ exactly when $u=v$.
3. For $x>0$, a larger base gives a larger value: if $0<b<c$, then $b^x<c^x$.
:::

__Proof.__ For $u<v$, the exponent laws give $\dfrac{b^v}{b^u}=b^{v-u}$ with $v-u>0$, and by {{ref:thm-power}} (part 1, with exponent $v-u$) this is greater than $1^{v-u}=1$ if $b>1$ and less than $1$ if $b<1$. That proves part 1, and part 2 follows because two different exponents are never equal under it. Part 3 is part 1 of {{ref:thm-power}} with exponent $x$. $\square$

So an equation or inequality between two powers of the same base is an equation or inequality between the exponents, kept when the base exceeds $1$ and reversed when the base is less than $1$.

{{item:c-solve}}

We also use one fact about all the functions of this chapter, stated without proof: their graphs have no breaks (they are __continuous__). An increasing or decreasing continuous function on an interval therefore takes every value between its values at the two ends, and takes it exactly once.

### Substitution

When an equation involves $b^x$, $b^{2x}$, $b^{3x}$, the substitution $t=b^x$ turns it into a polynomial equation in $t$. Every solution must satisfy $t>0$, and each positive $t$ gives exactly one $x$, by {{ref:thm-exp}}. Two different bases can sometimes be reduced to one by dividing by a power.

{{item:ex-umd11}}

### Monotonicity decides the number of solutions

A strictly increasing or decreasing function takes each value at most once. Moving everything into one monotonic function often settles how many solutions an equation has without solving it.

{{item:ex-hmmt05}}

### Symmetry in sums of values

A sum of many values of a function can collapse when the values at $x$ and at $1-x$ add up to a constant.

{{item:ex-umd17}}

### Practice

{{item:p-param}}

{{item:p-lehigh03}}

{{item:p-ahsme72}}

{{item:p-pumac21}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A power function $x^\alpha$ has a fixed exponent; its domain depends on $\alpha$ written in lowest terms, every power function passes through $(1,1)$, and on the positive numbers it increases for $\alpha>0$ and decreases for $\alpha<0$ ({{ref:thm-power}}). Two powers are compared by matching their bases or their exponents, by raising both sides to a common positive power, or by inserting a number in between. The exponent laws hold for positive bases ({{ref:thm-laws}}); $\sqrt{x^2}=|x|$, and a power equals $1$ in three ways. An exponential function $b^x$ has a fixed base $b>0$, $b\ne1$; it is increasing for $b>1$ and decreasing for $b<1$ ({{ref:thm-exp}}), so equal powers of one base have equal exponents. Compounding more and more often leads to $e=2.71828\ldots$

### Signals to look for

- Several large powers to order: find a common exponent or a common base, or raise everything to one power.
- A variable base and a variable exponent: write both sides with one base, or set the exponents equal.
- An expression raised to an expression equal to $1$: three cases, including base $-1$.
- $b^x$, $b^{2x}$, $b^{3x}$ together, or $a^{2x}$, $(ab)^x$, $b^{2x}$: substitute $t=b^x$ (or $t=(a/b)^x$) and keep only $t>0$.
- An equation that cannot be solved in closed form but asks how many solutions: make one side monotonic.
- A sum of values at $\tfrac k n$: pair $x$ with $1-x$.

### Where this goes next

Chapter A2.3 inverts the exponential function: $\log_bx$ is the exponent to which $b$ must be raised to give $x$, and it solves every equation of the form $b^x=c$, including the ones this chapter could only handle when $c$ happened to be a power of $b$. Even and odd functions in general are Chapter A2.5.

### Reference cards

- [[exponent-laws]] How powers with a positive base multiply, divide and nest.
- [[substitute-repeated-block]] Substituting $t=b^x$ for a power that repeats.
- [[estimating-answers]] Comparing large numbers by their rough size.
- [[fx-pairing]] Pairing $f(x)$ with $f(1-x)$ in a sum of values.
- [[intermediate-value-theorem]] A continuous function that changes sign has a zero in between.`
  },
  items: {
    "open-race": {
      kind: "checkpoint",
      q: String.raw`For how many integers $n$ with $1\le n\le10$ is $2^n>n^2$?`,
      answer: "7",
      solution: String.raw`The pairs $(2^n,n^2)$ are $(2,1)$, $(4,4)$, $(8,9)$, $(16,16)$, $(32,25)$, $(64,36)$, $(128,49)$, $(256,64)$, $(512,81)$, $(1{,}024,\ 100)$. The inequality holds for $n=1$ and for $n=5,6,\dots,10$: seven values.`
    },
    "c-which": {
      kind: "checkpoint",
      q: String.raw`Which of the following is a power function?`,
      choices: [String.raw`$y=2x^3$`, String.raw`$y=3^x$`, String.raw`$y=x^{-2/3}$`, String.raw`$y=x^2+1$`, String.raw`$y=(2x)^2$`],
      answer: "C",
      solution: String.raw`Only $x^{-2/3}$ has the form $x^\alpha$. In $2x^3$ and in $(2x)^2=4x^2$ the coefficient is not $1$, $x^2+1$ has an added term, and in $3^x$ the variable is the exponent.`
    },
    "c-domain": {
      kind: "checkpoint",
      q: String.raw`What is the domain of $f(x)=x^{-3/4}$?`,
      choices: [String.raw`$\mathbb R$`, String.raw`all $x\ne0$`, String.raw`$[0,\infty)$`, String.raw`$(0,\infty)$`],
      answer: "D",
      solution: String.raw`$x^{-3/4}=\dfrac1{\left(\sqrt[4]x\right)^3}$. The fourth root needs $x\ge0$, and the denominator must not vanish, so $x>0$.`
    },
    "ex-param": {
      kind: "example",
      title: "A power function with a parameter",
      problem: String.raw`For which real numbers $m$ is $f(x)=(m^2-m-1)\,x^{m^2-2m-3}$ a power function that is decreasing on $(0,\infty)$?`,
      solution: String.raw`A power function has coefficient $1$, so $m^2-m-1=1$, that is, $m^2-m-2=(m-2)(m+1)=0$: $m=2$ or $m=-1$. These are the only candidates, and the exponent decides between them.

For $m=2$ the exponent is $4-4-3=-3$, and $f(x)=x^{-3}=\dfrac1{x^3}$: as $x$ grows, $x^3$ grows and its reciprocal falls, so $f$ is decreasing on $(0,\infty)$.

For $m=-1$ the exponent is $1+2-3=0$, and $f(x)=x^0=1$ for $x\ne0$, a constant function, which is not decreasing.

So $m=2$. The first condition alone would have given two answers; the coefficient fixes the candidates, and the monotonicity chooses among them.`
    },
    "p-fifthroot": {
      kind: "practice",
      answer: "-1/27",
      problem: String.raw`A power function $f$ satisfies $f(32)=\frac18$. Find $f(-243)$.`,
      solution: String.raw`Let $f(x)=x^\alpha$. Since $32=2^5$ and $\frac18=2^{-3}$, the condition is $2^{5\alpha}=2^{-3}$, so $\alpha=-\frac35$.

This is in lowest terms with an odd denominator, so $f$ is defined for every $x\ne0$, and $f(x)=\left(\sqrt[5]x\right)^{-3}$. Hence
$$f(-243)=(-3)^{-3}=-\frac1{27}.$$`
    },
    "p-twelfths": {
      kind: "practice",
      answer: "15",
      problem: String.raw`For how many integers $k$ with $1\le k\le60$ is $x^{k/12}$ defined for every real $x$?`,
      solution: String.raw`Write $\frac k{12}$ in lowest terms. The exponent is positive, so the function is defined for every real $x$ exactly when the denominator is odd. The denominator divides $12=4\cdot3$, so it is odd exactly when the factor $4$ cancels, that is, when $4$ divides $k$. There are $\frac{60}4=15$ such integers.

For example, $k=4$ gives $x^{1/3}$ and $k=12$ gives $x$, while $k=6$ gives $x^{1/2}$, which needs $x\ge0$.`
    },
    "p-domain": {
      kind: "practice",
      answer: "3",
      problem: String.raw`How many of the following functions have domain $\mathbb R$?
$$\begin{gathered}x^{1/2},\quad x^{2/3},\quad x^{-1},\quad x^{-2/5},\\ x^{3/4},\quad x^{5/3},\quad x^{4/2}.\end{gathered}$$`,
      solution: String.raw`Write each exponent in lowest terms. An odd denominator allows every real $x$, except $x=0$ when the exponent is negative; an even denominator needs $x\ge0$. So $x^{2/3}$, $x^{5/3}$ and $x^{4/2}=x^2$ have domain $\mathbb R$; $x^{-1}$ and $x^{-2/5}$ exclude $0$; $x^{1/2}$ and $x^{3/4}$ need $x\ge0$. The answer is $3$.`
    },
    "c-order": {
      kind: "checkpoint",
      q: String.raw`For $x=\tfrac14$, which of $x^2$, $x$ and $x^{1/2}$ is largest?`,
      choices: [String.raw`$x^2$`, String.raw`$x$`, String.raw`$x^{1/2}$`, String.raw`they are equal`],
      answer: "C",
      solution: String.raw`$x^2=\tfrac1{16}$, $x=\tfrac14$ and $x^{1/2}=\tfrac12$. Between $0$ and $1$ the smallest exponent gives the largest value; at $x=4$ the order is reversed ($16>4>2$).`
    },
    "c-sym": {
      kind: "checkpoint",
      q: String.raw`Is $f(x)=x^{2/3}$ even, odd or neither?`,
      choices: [String.raw`even`, String.raw`odd`, String.raw`neither`],
      answer: "A",
      solution: String.raw`$f(x)=\left(\sqrt[3]x\right)^2$ is defined for all $x$, and $f(-x)=\left(-\sqrt[3]x\right)^2=f(x)$. The numerator $2$ is even, so the function is even. By contrast $x^{-3/5}$ is odd and $x^{3/4}$ is neither.`
    },
    "ex-graphs": {
      kind: "example",
      title: "Two powers compared on their common domain",
      problem: String.raw`Solve $x^{2/3}>x^{1/2}$.`,
      solution: String.raw`First the domain: $x^{2/3}$ is defined for every $x$, but $x^{1/2}$ needs $x\ge0$, so only $x\ge0$ can be a solution. At $x=0$ and $x=1$ the two sides are equal.

For $x>1$, the larger exponent gives the larger value ({{ref:thm-power}}, part 2), so $x^{2/3}>x^{1/2}$. For $0<x<1$ the order is reversed. The solution set is $(1,\infty)$; compare $x^2$ and $\sqrt x$ in {{ref:fig:powers}}.

A tempting shortcut is to raise both sides to the sixth power, giving $x^4>x^3$, that is, $x^3(x-1)>0$, whose solutions are $x<0$ or $x>1$. The negative numbers satisfy $x^4>x^3$, but they are not in the domain of the original inequality. Raising to a power is safe only between positive quantities, and the domain must be settled first.`
    },
    "p-ahsme60": {
      kind: "practice", slug: "1960-ahsme-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The number $N(x)=8\cdot10^8\,x^{-3/2}$ of individuals with income above $x$ is a decreasing power function of $x$. It equals $800$ when $x^{-3/2}=10^{-6}$, that is, $x^{3/2}=10^6$, so $x=(10^6)^{2/3}=10^4$. For every $x\le10^4$ at least $800$ people earn more than $x$, so each of the wealthiest $800$ earns at least $10^4$ dollars: choice (A).`
    },
    "p-threemeet": {
      kind: "practice",
      answer: "11",
      problem: String.raw`For how many integers $k$ with $1\le k\le100$ does the equation $x^{k/12}=x^2$ have exactly three real solutions?`,
      solution: String.raw`If $k=24$, the two sides are the same and every real $x$ is a solution. So let $k\ne24$, and let $f(x)=x^{k/12}$.

__For $x\ge0$.__ Both sides are $0$ at $x=0$ and $1$ at $x=1$. The exponents differ, so by {{ref:thm-power}}, part 2, the powers differ at every other positive $x$. This gives exactly two solutions, $0$ and $1$.

__For $x<0$.__ If $f$ is not defined there, or if $f$ is odd, then there is no solution, because $x^2>0$ while an odd $f$ is negative for $x<0$. If $f$ is even, both graphs are symmetric in the $y$-axis, and the solution $1$ gives exactly one more, $-1$.

So there are three solutions exactly when $f$ is even: in lowest terms, $\frac k{12}$ has an even numerator and an odd denominator. The denominator is odd when $4$ divides $k$, and the numerator is then even when $8$ divides $k$. There are $12$ multiples of $8$ up to $100$, and $k=24$ is excluded, so the answer is $11$.`
    },
    "p-cube": {
      kind: "practice",
      answer: "B", prompt: "Enter the letter of your choice.",
      problem: String.raw`Which is the solution set of $x^{1/3}>x^3$?`,
      choices: [String.raw`$(0,1)$`, String.raw`$(-\infty,-1)\cup(0,1)$`, String.raw`$(-1,0)\cup(1,\infty)$`, String.raw`$(-\infty,-1)$`, String.raw`$(-1,1)$`],
      solution: String.raw`Both sides are defined for all $x$ and are odd functions. For $x>0$, {{ref:thm-power}} (part 2) gives $x^{1/3}>x^3$ exactly when $0<x<1$. For $x<0$, put $u=-x>0$; the inequality becomes $-u^{1/3}>-u^3$, that is, $u^{1/3}<u^3$, which holds exactly when $u>1$, that is, $x<-1$. At $x=0$ and $x=\pm1$ the two sides are equal. The solution set is $(-\infty,-1)\cup(0,1)$: choice (B).`
    },
    "c-compare": {
      kind: "checkpoint",
      q: String.raw`Which is larger, $2^{30}$ or $3^{20}$?`,
      choices: [String.raw`$2^{30}$`, String.raw`$3^{20}$`, String.raw`they are equal`],
      answer: "B",
      solution: String.raw`$2^{30}=(2^3)^{10}=8^{10}$ and $3^{20}=(3^2)^{10}=9^{10}$. With the same exponent, the larger base wins: $3^{20}$ is larger.`
    },
    "ex-lehigh02": {
      kind: "example", slug: "2002-lehigh-math-contest-5",
      title: "A common exponent",
      solution: String.raw`The exponents $1000$, $600$ and $300$ have the common factor $100$, and that is the exponent to match:
$$\begin{aligned}a&=(2^{10})^{100}=1024^{100},\\ b&=(3^6)^{100}=729^{100},\\ c&=(10^3)^{100}=1000^{100}.\end{aligned}$$
Since $x^{100}$ is increasing on the positive numbers and $729<1000<1024$, the order is $b<c<a$.

The choice of $100$ was not the only one, but it was the useful one: it leaves bases small enough to compute.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-a-algebra-4",
      title: "Intervals for one unknown",
      solution: String.raw`For $x>0$ the condition $k<x^k<k+1$ means $k^{1/k}<x<(k+1)^{1/k}$, because $t\mapsto t^{1/k}$ is increasing; and $x\le0$ fails already for $k=1$. So the system has a solution exactly when the largest of the left ends is less than the smallest of the right ends.

The left ends are $1$, $2^{1/2}$, $3^{1/3}$, $4^{1/4}=2^{1/2}$, $5^{1/5}$; the right ends are $2$, $3^{1/2}$, $4^{1/3}$, $5^{1/4}$, $6^{1/5}$. Comparing pairs by raising both to a common power:
- $3^{1/3}>2^{1/2}$ (sixth powers: $9>8$) and $3^{1/3}>5^{1/5}$ (fifteenth powers: $243>125$), so the largest left end is $3^{1/3}$;
- $5^{1/4}<4^{1/3}$ (twelfth powers: $125<256$) and $5^{1/4}<3^{1/2}<2$, so for $n=4$ the smallest right end is $5^{1/4}$.

For $n=4$: $3^{1/3}<5^{1/4}$ (twelfth powers: $81<125$), so a solution exists. For $n=5$: $3^{1/3}>6^{1/5}$ (fifteenth powers: $243>216$), so the interval for $k=5$ lies entirely below the interval for $k=3$, and there is no solution; adding more equations cannot help. The greatest $n$ is $4$.`
    },
    "ex-hmmt01": {
      kind: "example", slug: "2001-hmmt-february-advanced-topics-7",
      title: "A common exponent for three, a crude bound for the fourth",
      solution: String.raw`The exponents $56$, $35$ and $28$ are all multiples of $7$:
$$\begin{aligned}5^{56}&=(5^8)^7=390{,}625^7,\\ 17^{35}&=(17^5)^7=1{,}419{,}857^7,\\ 31^{28}&=(31^4)^7=923{,}521^7.\end{aligned}$$
So $5^{56}<31^{28}<17^{35}$.

The exponent $51$ shares no useful factor with the others, so compare $17^{35}$ with $10^{51}$ by a bound instead. Since $17^5=1{,}419{,}857<1.5\cdot10^6$,
$$17^{35}<(1.5\cdot10^6)^7=1.5^7\cdot10^{42}<10^2\cdot10^{42}<10^{51},$$
using $1.5^7\approx17.1$. The order from least to greatest is $5^{56},\ 31^{28},\ 17^{35},\ 10^{51}$.

The bound is deliberately generous: when one number is far larger than another, a rough estimate settles the comparison and exact arithmetic is wasted.`
    },
    "p-umd06": {
      kind: "practice", slug: "2006-umd-hsmc-part-i-4",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Compare $5^{1/3}$ with each of the others by raising both to a common power: with $2^{1/2}$, sixth powers $25>8$; with $8^{1/4}=2^{3/4}$, twelfth powers $5^4=625>2^9=512$; with $11^{1/5}$, fifteenth powers $5^5=3{,}125>11^3=1{,}331$; with $14^{1/6}$, sixth powers $25>14$. So $5^{1/3}$ is the largest: choice (B).`
    },
    "p-umd98": {
      kind: "practice", slug: "1998-umd-hsmc-part-i-7",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Sort by sign first. $A=(-2)^{-2}=\tfrac14$ and $C=(-4)^{-4}=\tfrac1{256}$ are positive, with $C<A$. $B=(-3)^{-3}=-\tfrac1{27}$ is negative, and $D=-77^{1/77}<-1$ because $77^{1/77}>1^{1/77}=1$. So $D<B<C<A$: choice (A).`
    },
    "p-utah16": {
      kind: "practice", slug: "2016-utah-state-math-contest-junior-22",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`All three are positive, so raising them to the sixth power preserves their order:
$$\begin{aligned}x^6&=(1+2\epsilon)^3=1+6\epsilon+12\epsilon^2+8\epsilon^3,\\ y^6&=(1+3\epsilon)^2=1+6\epsilon+9\epsilon^2,\\ z^6&=(1+\epsilon)^6=1+6\epsilon+15\epsilon^2+\dots,\end{aligned}$$
where the omitted terms of $z^6$ are positive. The terms $1+6\epsilon$ agree, and the differences are $x^6-y^6=3\epsilon^2+8\epsilon^3>0$ and $z^6-x^6=3\epsilon^2+12\epsilon^3+15\epsilon^4+6\epsilon^5+\epsilon^6>0$. So $y<x<z$: choice (d).`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-10a-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Take $100$th and $50$th roots, which preserve the order of positive numbers. $n^{100}>2^{200}=4^{100}$ means $n>4$. $(130n)^{50}>n^{100}=(n^2)^{50}$ means $130n>n^2$, that is, $n<130$. So $n=5,6,\dots,129$: $125$ integers, choice (E).`
    },
    "p-ahsme84": {
      kind: "practice", slug: "1984-ahsme-5",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$n^{200}<5^{300}$ is $(n^2)^{100}<(5^3)^{100}$, which for positive $n$ means $n^2<125$. The largest such integer is $11$ ($121<125<144$): choice (D).`
    },
    "c-negbase": {
      kind: "checkpoint",
      q: String.raw`Compute $\left((-8)^2\right)^{1/6}$.`,
      answer: "2",
      solution: String.raw`$(-8)^2=64$ and $64^{1/6}=2$. The law $(a^r)^s=a^{rs}$ would give $(-8)^{2/6}=(-8)^{1/3}=-2$ instead: with a negative base the law fails.`
    },
    "c-abs": {
      kind: "checkpoint",
      q: String.raw`Simplify $\sqrt{\left(1-\sqrt3\right)^2}$.`,
      answer: "sqrt(3)-1",
      solution: String.raw`$\sqrt{t^2}=|t|$, and $1-\sqrt3<0$, so the value is $\sqrt3-1$, not $1-\sqrt3$.`
    },
    "ex-bmt19": {
      kind: "example", slug: "2019-bmt-algebra-5",
      title: "Three ways to make $1$",
      solution: String.raw`Let $a=x^2-10x-12$ and $b=x^2+5x+2$. Every real solution has $|a|=1$ or $b=0$, so it is found in one of three cases.

__Base $1$.__ $x^2-10x-13=0$ has discriminant $100+52>0$: two real roots with sum $10$.

__Exponent $0$, base not $0$.__ $x^2+5x+2=0$ has discriminant $25-8>0$: two real roots with sum $-5$. At these roots $x^2=-5x-2$, so $a=-15x-14$, which vanishes only at $x=-\tfrac{14}{15}$, not a root of $x^2+5x+2$ (it gives $\tfrac{196}{225}-\tfrac{14}3+2\ne0$). Both roots count.

__Base $-1$, even exponent.__ $x^2-10x-11=(x-11)(x+1)=0$ gives $x=11$, with exponent $121+55+2=178$, and $x=-1$, with exponent $1-5+2=-2$. Both exponents are even integers, so both count.

No number is counted twice. The first and third cases give $a=1$ and $a=-1$. The third case's roots have exponents $178$ and $-2$, not $0$. A root common to the first two cases would satisfy the difference of the two equations, $-15x-15=0$, so $x=-1$, which is not a root of $x^2-10x-13$. The sum is $10-5+11-1=15$.`
    },
    "ex-ahsme69": {
      kind: "example", slug: "1969-ahsme-29",
      title: "A relation hidden in the exponents",
      solution: String.raw`The bases are positive, so the exponent laws apply freely. The two exponents differ by $\dfrac t{t-1}-\dfrac1{t-1}=1$, so
$$y=t^{\frac1{t-1}+1}=t^{\frac1{t-1}}\cdot t=tx.$$
Now compute both sides of choice (C) as powers of $t$:
$$x^y=\left(t^{\frac1{t-1}}\right)^y=t^{\frac y{t-1}},\qquad y^x=\left(t^{\frac t{t-1}}\right)^x=t^{\frac{tx}{t-1}}=t^{\frac y{t-1}}.$$
They agree, so $y^x=x^y$: choice (C). The pairs $(x,y)$ for $t=2$ and $t=3$ are $(2,4)$ and $\left(\sqrt3,3\sqrt3\right)$, the best-known solutions of $x^y=y^x$.`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-10a-9",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$81^{b+2}=3^{4b+8}$ and $125^b=5^{3b}$, and equal powers of one base have equal exponents (Section A2.2.6 proves it), so $a=4b+8$ and $3b=a-3$. Then $3b=4b+5$, so $b=-5$ and $a=-12$, and $ab=60$: choice (E).`
    },
    "p-ahsme94": {
      kind: "practice", slug: "1994-ahsme-3",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$x^x+x^x=2x^x$, so I is always equal. II is $x^{2x}=(x^x)^2$, which at $x=1$ is $1\ne2$. III is $(2x)^x=2^xx^x$, which equals $2x^x$ only when $2^x=2$, that is, $x=1$. IV at $x=1$ is $4\ne2$. Exactly one: choice (B).`
    },
    "p-hmmt19": {
      kind: "practice", slug: "2019-hmmt-february-algebra-and-number-theory-2",
      answer: "66",
      solution: String.raw`$N=2^4=16$. Then $N^N=16^{16}=2^{64}$ and $N^{N^N}=(2^4)^{2^{64}}=2^{4\cdot2^{64}}=2^{2^{66}}$. So $2^{2^x}=2^{2^{66}}$, and since equal powers of $2$ have equal exponents (twice), $x=66$.`
    },
    "p-amc05b": {
      kind: "practice", slug: "2005-amc-10b-17",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Substitute each equation into the next: $4^{ab}=(4^a)^b=5^b=6$, then $4^{abc}=6^c=7$, then $4^{abcd}=7^d=8$. So $2^{2abcd}=2^3$, and $abcd=\tfrac32$: choice (B).`
    },
    "p-lehigh99": {
      kind: "practice", slug: "1999-lehigh-math-contest-21",
      answer: "5",
      solution: String.raw`Use the three cases for a power equal to $1$. Base $1$: $x^2+2x-1=0$, two roots $-1\pm\sqrt2$. Exponent $0$: $x=1$ or $x=2$, where the base is $3$ and $8$, not $0$. Base $-1$: $x^2+2x+1=0$, so $x=-1$, with exponent $1+3+2=6$, which is even. The five numbers are distinct, so there are $5$ solutions.`
    },
    "c-expwhich": {
      kind: "checkpoint",
      q: String.raw`Which of these is an exponential function in the sense of the definition?`,
      choices: [String.raw`$y=x^2$`, String.raw`$y=(-3)^x$`, String.raw`$y=1^x$`, String.raw`$y=\left(\tfrac12\right)^x$`, String.raw`$y=x^x$`],
      answer: "D",
      solution: String.raw`The base must be a constant $b>0$ with $b\ne1$, and the exponent must be $x$. Only $\left(\tfrac12\right)^x$ qualifies: $x^2$ is a power function, $(-3)^x$ has a negative base, $1^x$ is constant, and $x^x$ has a variable base.`
    },
    "ex-half": {
      kind: "example",
      title: "How long until a tenth is left",
      problem: String.raw`The amount of a medicine in the blood halves every $6$ hours. After how many whole hours is less than one tenth of the initial amount left for the first time?`,
      solution: String.raw`After $t$ hours the fraction left is $\left(\tfrac12\right)^{t/6}$. It is less than $\tfrac1{10}$ exactly when $2^{t/6}>10$, and raising both sides to the sixth power (both are positive) turns this into a comparison of integers:
$$2^{t/6}>10\iff 2^t>10^6.$$
Since $2^{10}=1{,}024$, we have $2^{20}=1{,}048{,}576>10^6$ and $2^{19}=524{,}288<10^6$. The fraction decreases with $t$ ({{ref:fig:decay}}), so the first whole hour is $t=20$.

{{fig:decay}}

The time is a little less than $3\tfrac13$ half-lives, since $2^{10/3}$ is just over $10$. Chapter A2.3 gives the exact time, $6\log_2 10$ hours.`
    },
    "c-compound": {
      kind: "checkpoint",
      q: String.raw`One dollar earns $100\%$ interest a year, paid quarterly at $25\%$ each time. How many dollars are there after one year? Give an exact fraction.`,
      answer: "625/256",
      solution: String.raw`$\left(1+\tfrac14\right)^4=\left(\tfrac54\right)^4=\tfrac{625}{256}\approx2.4414$, the entry for $n=4$ in the table.`
    },
    "p-ahsme70": {
      kind: "practice", slug: "1970-ahsme-3",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2^p=x-1$, and $2^{-p}=\dfrac1{2^p}=\dfrac1{x-1}$. So $y=1+\dfrac1{x-1}=\dfrac x{x-1}$: choice (C).`
    },
    "p-cultures": {
      kind: "practice",
      answer: "16",
      problem: String.raw`The number of cells in culture $A$ doubles every $3$ hours, and the number in culture $B$ halves every $6$ hours. At the start $B$ has $64$ times as many cells as $A$. After how many hours does $A$ have $4$ times as many cells as $B$?`,
      solution: String.raw`Let $A$ start with $N$ cells. After $t$ hours $A$ has $N\cdot2^{t/3}$ cells and $B$ has $64N\cdot2^{-t/6}$. The condition is
$$2^{t/3}=4\cdot64\cdot2^{-t/6}=2^{8-t/6}.$$
So $\frac t3+\frac t6=8$, that is, $\frac t2=8$ and $t=16$.

As a check, the ratio of $A$ to $B$ is multiplied by $2^{1/3}\cdot2^{1/6}=\sqrt2$ every hour. It has to grow from $\frac1{64}$ to $4$, a factor of $2^8=\left(\sqrt2\right)^{16}$.`
    },
    "p-triple": {
      kind: "practice",
      answer: "3sqrt(3)",
      problem: String.raw`A population of bacteria triples every $4$ hours. By what factor does it grow in $6$ hours? Give an exact value.`,
      solution: String.raw`In $t$ hours it is multiplied by $3^{t/4}$. For $t=6$ the factor is $3^{3/2}=3\sqrt3\approx5.2$.`
    },
    "c-solve": {
      kind: "checkpoint",
      q: String.raw`Which is the solution set of $2^{x^2-3}<\tfrac14$?`,
      choices: [String.raw`$(-1,1)$`, String.raw`$(-\infty,-1)\cup(1,\infty)$`, String.raw`$(-\sqrt5,\sqrt5)$`, String.raw`the empty set`],
      answer: "A",
      solution: String.raw`$\tfrac14=2^{-2}$, and the base $2$ is greater than $1$, so the inequality is $x^2-3<-2$, that is, $x^2<1$: $-1<x<1$.`
    },
    "ex-umd11": {
      kind: "example", slug: "2011-umd-hsmc-part-i-20",
      title: "Two bases reduced to one",
      solution: String.raw`The terms are $3^{2x}$, $15^x=3^x5^x$ and $5^{2x}$: every term has total "degree" $2$ in $3^x$ and $5^x$. Since $15^{x-1}=\dfrac{15^x}{15}$, dividing the equation by $5^{2x}>0$ and writing $t=\left(\tfrac35\right)^x$ gives
$$\begin{gathered}t^2-\frac{34}{15}t+1=0,\quad\text{that is,}\\ 15t^2-34t+15=(5t-3)(3t-5)=0.\end{gathered}$$
Both roots $t=\tfrac35$ and $t=\tfrac53$ are positive, and each positive $t$ gives exactly one $x$ ({{ref:thm-exp}}): $x=1$ and $x=-1$. There are $2$ solutions: choice (C).

The same division works whenever the equation is a homogeneous polynomial in $a^x$ and $b^x$.`
    },
    "ex-hmmt05": {
      kind: "example", slug: "2005-hmmt-february-algebra-2",
      title: "Counting solutions without finding them",
      solution: String.raw`Dividing by $2005^x>0$ gives an equivalent equation
$$g(x)=\left(\tfrac{2003}{2005}\right)^x+\left(\tfrac{2004}{2005}\right)^x=1.$$
Both bases are between $0$ and $1$, so both terms are decreasing ({{ref:thm-exp}}), and so is their sum $g$. A decreasing function takes the value $1$ at most once.

It does take it. At $x=0$, $g(0)=2>1$. For a large $x$, use $\left(1+\tfrac1{2004}\right)^{2004}\ge1+2004\cdot\tfrac1{2004}=2$ (the first two terms of the binomial expansion), so $\left(\tfrac{2004}{2005}\right)^{2004}\le\tfrac12$. Then at $x=4008$ both terms are at most $\tfrac14$, and $g(4008)\le\tfrac12<1$. Since $g$ is continuous, it takes the value $1$ somewhere between $0$ and $4008$.

So there is exactly $1$ solution. Its value was never needed (it is about $965$).`
    },
    "ex-umd17": {
      kind: "example", slug: "2017-umd-hsmc-part-i-24",
      title: "Values that pair off",
      solution: String.raw`Pair $x$ with $1-x$. Since $4^{1-x}=\dfrac4{4^x}$,
$$\begin{gathered}f(1-x)=\frac{4/4^x}{4/4^x+2}=\frac4{4+2\cdot4^x}=\frac2{2+4^x},\\ \text{so}\quad f(x)+f(1-x)=\frac{4^x+2}{4^x+2}=1.\end{gathered}$$
The graph of $f$ is symmetric about the point $\left(\tfrac12,\tfrac12\right)$ ({{ref:fig:sym}}).

{{fig:sym}}

The thirteen arguments $\tfrac1{14},\dots,\tfrac{13}{14}$ form six pairs $\left(\tfrac k{14},\tfrac{14-k}{14}\right)$ with sum $1$ each, and the middle term $f\left(\tfrac12\right)=\tfrac2{2+2}=\tfrac12$. The sum is $6+\tfrac12=6.5$: choice (C).

The constant $2$ in $4^x+2$ is what makes the pairing work: it equals $\sqrt4$, the value of $4^x$ at $x=\tfrac12$.`
    },
    "p-param": {
      kind: "practice",
      answer: "B", prompt: "Enter the letter of your choice.",
      problem: String.raw`Let $a>0$ and $a\ne1$. For which $a$ does $a^{x^2+1}\ge a^{2x}$ hold for every real $x$?`,
      choices: [String.raw`$0<a<1$`, String.raw`$a>1$`, String.raw`every $a$`, String.raw`no $a$`],
      solution: String.raw`$x^2+1-2x=(x-1)^2\ge0$, so the exponent on the left is always at least the one on the right. For $a>1$ the larger exponent gives the larger power ({{ref:thm-exp}}), so the inequality holds for every $x$. For $0<a<1$ the order reverses, and at $x=0$ it fails: $a^1<a^0=1$. Choice (B).`
    },
    "p-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-20",
      answer: "128",
      solution: String.raw`Let $u=2^{2^x}>0$. Then $4^{2^x}=\left(2^{2^x}\right)^2=u^2$, so $u^2+u-56=(u+8)(u-7)=0$ and $u=7$. The quantity asked for is $2^{\left(2^{2^x}\right)}=2^u=2^7=128$.`
    },
    "p-ahsme72": {
      kind: "practice", slug: "1972-ahsme-6",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $t=3^x>0$: $t^2-10t+9=(t-1)(t-9)=0$, so $3^x=1$ or $3^x=9$, giving $x=0$ or $x=2$. Then $x^2+1$ is $1$ or $5$: choice (C).`
    },
    "p-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-algebra-1",
      hints: [String.raw`Of which single quantity are $8^x$, $4^x$ and $2^x$ all powers? What equation does it satisfy?`],
      answer: "5",
      solution: String.raw`With $t=2^x>0$ the equation is $t^3-19t^2=2(16-25t)$, as long as $16-25t\ne0$, that is,
$$t^3-19t^2+50t-32=0.$$
$t=1$ is a root, and $t^3-19t^2+50t-32=(t-1)(t^2-18t+32)=(t-1)(t-2)(t-16)$. All three roots are positive and none is $\tfrac{16}{25}$, so all three give solutions: $x=0,1,4$. Their sum is $5$.`
    },
    "r-umd13": {
      kind: "practice", slug: "2013-umd-hsmc-part-i-14",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Bound $10^{10^n}$ by powers of $2$: since $2^3<10<2^4$, we have $2^{3\cdot10^n}<10^{10^n}<2^{4\cdot10^n}$. If $2^{2^n}\le3\cdot10^n$, the inequality holds; if $2^{2^n}\ge4\cdot10^n$, it fails. For $n=1,2,3$, $2^{2^n}=4,16,256$ is at most $30,\ 300,\ 3{,}000$: it holds. For $n=4$, $2^{16}=65{,}536\ge40{,}000$, and from then on squaring keeps the left side ahead: if $2^{2^n}\ge4\cdot10^n$, then $2^{2^{n+1}}=\left(2^{2^n}\right)^2\ge16\cdot10^{2n}\ge4\cdot10^{n+1}$. So exactly $3$ values: choice (C).`
    },
    "r-amc18": {
      kind: "practice", slug: "2018-amc-10a-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write the fraction as $\dfrac{81\cdot3^{96}+16\cdot2^{96}}{3^{96}+2^{96}}=81-\dfrac{65\cdot2^{96}}{3^{96}+2^{96}}$. The subtracted term is positive, and it is less than $1$ because $65\cdot2^{96}<3^{96}$: indeed $\left(\tfrac32\right)^{96}>\left(\tfrac32\right)^{12}=\tfrac{531{,}441}{4{,}096}>129>65$. So the value lies strictly between $80$ and $81$, and its floor is $80$: choice (A).`
    },
    "r-amc20": {
      kind: "practice", slug: "2020-amc-12a-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $N>1$ the left side is $N^{\frac1a+\frac1{ab}+\frac1{abc}}$, and equal powers of $N>1$ have equal exponents, so $\dfrac1a+\dfrac1{ab}+\dfrac1{abc}=\dfrac{25}{36}$. Since $b,c\ge2$, the sum lies between $\tfrac1a$ and $\tfrac1a+\tfrac1{2a}+\tfrac1{4a}=\tfrac7{4a}$, with the first bound strict. So $\tfrac1a<\tfrac{25}{36}\le\tfrac7{4a}$, which gives $1.44<a\le2.52$: $a=2$. Then $\tfrac1b+\tfrac1{bc}=2\cdot\left(\tfrac{25}{36}-\tfrac12\right)=\tfrac7{18}$, and the same bounds give $\tfrac1b<\tfrac7{18}\le\tfrac3{2b}$, that is, $2.57<b\le3.86$: $b=3$. Finally $\tfrac1{3c}=\tfrac7{18}-\tfrac13=\tfrac1{18}$, so $c=6$. So $b=3$: choice (B).`
    },
    "r-hmmt18": {
      kind: "practice", slug: "2018-hmmt-february-algebra-and-number-theory-2",
      answer: "3^(1/6)",
      solution: String.raw`Cube both sides: $x^{6x^6}=27$, that is, $\left(x^6\right)^{x^6}=27$. With $u=x^6>0$ this is $u^u=27=3^3$, and $u=3$ is a solution. It is the only one: for $0<u\le1$, $u^u\le1$; and for $1\le u<v$, $u^u<v^u<v^v$ by {{ref:thm-power}}, so $u^u$ is increasing on $u\ge1$. Hence $x^6=3$ and $x=3^{1/6}$.`
    },
    "r-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\left(4-\sqrt{15}\right)\left(4+\sqrt{15}\right)=1$, so with $t=\left(\sqrt{4+\sqrt{15}}\right)^x>0$ the first term is $\dfrac1t$, and the equation is $t+\dfrac1t=8$, that is, $t^2-8t+1=0$, with the two positive roots $t=4\pm\sqrt{15}$. Each gives one $x$: $x=2$ and $x=-2$. Two solutions: choice (C).`
    },
    "r-ahsme72": {
      kind: "practice", slug: "1972-ahsme-5",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Compare by raising to common powers. $3^{1/3}>2^{1/2}$ (sixth powers $9>8$). $2^{1/2}=4^{1/4}>8^{1/8}$ (eighth powers $16>8$). $8^{1/8}>9^{1/9}$ (seventy-second powers $8^9=2^{27}>9^8=3^{16}$, since $2^{27}=134{,}217{,}728>43{,}046{,}721$). The greatest is $3^{1/3}$ and the next is $2^{1/2}$: choice (A).`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $a^ab^b>a^bb^a$ for all positive numbers $a\ne b$.`,
      solution: String.raw`Both sides are positive, so it suffices to show that their quotient exceeds $1$. By the exponent laws,
$$\frac{a^ab^b}{a^bb^a}=a^{a-b}\,b^{b-a}=\left(\frac ab\right)^{a-b}.$$
If $a>b$, the base $\tfrac ab$ exceeds $1$ and the exponent $a-b$ is positive, so the power exceeds $1$ ({{ref:thm-exp}}). If $a<b$, the base is between $0$ and $1$ and the exponent is negative, so again the power exceeds $\left(\tfrac ab\right)^0=1$. In both cases the quotient is greater than $1$.`
    },
    "r-hmmt12": {
      kind: "practice", slug: "2012-hmmt-november-theme-4",
      answer: "-2",
      solution: String.raw`Let $u=x^2+2x+3=(x+1)^2+2\ge2$. The equation is $u^{u^u}=2012$. For $u\ge1$ the function $u^{u^u}$ is increasing: if $1\le u<v$, then $u^u<v^v$ (as in {{ref:r-hmmt18}}), and so $u^{u^u}<v^{u^u}<v^{v^v}$ by {{ref:thm-power}}. At $u=2$ the value is $2^4=16<2012$, and at $u=3$ it is $3^{27}>2012$, so by continuity exactly one $u_0$ with $2<u_0<3$ works. Then $(x+1)^2=u_0-2>0$ has two solutions, symmetric about $-1$, and their sum is $-2$.`
    },
    "r-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-19",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Raise the first equation to the power $c$ and the third to the power $b$: $a^{bc}=343^c$ and $a^{bc}=7^b$. So $7^b=343^c=7^{3c}$, and $b=3c$. Then $b^b=b^{3c}=\left(b^c\right)^3=10^3=1000$: choice (A).`
    },
    "r-ahsme91": {
      kind: "practice", slug: "1991-ahsme-20",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $p=2^x-4$ and $q=4^x-2$, so the right side is $(p+q)^3$. Since $(p+q)^3-p^3-q^3=3pq(p+q)$, the equation says $pq(p+q)=0$. $p=0$ gives $2^x=4$, $x=2$; $q=0$ gives $4^x=2$, $x=\tfrac12$; $p+q=0$ gives $4^x+2^x-6=0$, that is, $(2^x+3)(2^x-2)=0$, and since $2^x>0$, $x=1$. The sum is $2+\tfrac12+1=\tfrac72$: choice (E).`
    },
    "r-ahsme68": {
      kind: "practice", slug: "1968-ahsme-29",
      hints: [String.raw`All three numbers are powers of the same base $x<1$. How do their exponents compare?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write all three as powers of $x$: $x=x^1$, $y=x^x$, $z=x^{x^x}$. Since $0<x<1$, the power $x^t$ is decreasing in $t$ ({{ref:thm-exp}}), so the order of the numbers is the reverse of the order of the exponents $1$, $x$ and $x^x$. Now $x<1$; and $x^x>x^1=x$ because $x<1$; and $x^x<x^0=1$. So the exponents satisfy $x<x^x<1$, and the numbers satisfy $x^1<x^{x^x}<x^x$, that is, $x<z<y$: choice (A).`
    },
    "r-ahsme85": {
      kind: "practice", slug: "1985-ahsme-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`For integers $x$ the exponent $x+2$ is an integer, so the three cases are complete. Base $1$: $x^2-x-2=0$, $x=2$ or $x=-1$. Exponent $0$: $x=-2$, where the base is $4+2-1=5\ne0$. Base $-1$: $x^2-x=0$, $x=0$ (exponent $2$, even, which counts) or $x=1$ (exponent $3$, odd, which does not). So $x\in\{-2,-1,0,2\}$: $4$ integers, choice (C).`
    },
    "r-aime10": {
      kind: "practice", slug: "2010-aime-i-3",
      hints: [String.raw`In $x^y=y^x$, what is the ratio of the exponent $y$ to the exponent $x$?`],
      answer: "529",
      solution: String.raw`$x^y=y^x$ needs $x,y>0$ for real powers of a variable base, so take $x$-th roots (the exponent laws with $\tfrac1x$): $x^{y/x}=y$, that is, $x^{3/4}=\tfrac34x$. Dividing by $x^{3/4}$ gives $x^{1/4}=\tfrac43$, so $x=\left(\tfrac43\right)^4=\tfrac{256}{81}$ and $y=\tfrac34x=\tfrac{64}{27}=\tfrac{192}{81}$. Then $x+y=\tfrac{448}{81}$, in lowest terms since $448=2^6\cdot7$, and $r+s=529$.`
    },
    "ch-smt20": {
      kind: "practice", slug: "2020-smt-discrete-5",
      hints: [String.raw`Which power of $2$ is $16^{16^{16^{16}}}$? How do towers of $2$ compare with it, level by level?`],
      answer: "7",
      solution: String.raw`Let $T_1=2$ and $T_{k+1}=2^{T_k}$, the tower of $k$ twos: $T_2=4$, $T_3=16$, $T_4=65{,}536$. The right side is $16^{16^{16^{16}}}=2^{4\cdot16^{16^{16}}}$, and $4\cdot16^{16^{16}}=2^{2+4\cdot16^{16}}$, and $2+4\cdot16^{16}=2+2^{66}$.

Comparing powers of $2$ by their exponents three times, $T_n\ge16^{16^{16^{16}}}$ means $T_{n-1}\ge2^{2+4\cdot16^{16}}$, which means $T_{n-2}\ge2+2^{66}$. Now $T_{n-2}$ is a power of $2$, and the powers of $2$ that are at least $2+2^{66}$ are those at least $2^{67}$; so the condition is $T_{n-3}\ge67$. The towers jump from $T_3=16$ to $T_4=65{,}536$, so $n-3\ge4$, and the smallest $n$ is $7$.`
    },
    "ch-amc14": {
      kind: "practice", slug: "2014-amc-10a-25",
      hints: [String.raw`How many powers of $2$ can lie between two consecutive powers of $5$?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $2^2<5<2^3$, each interval $5^n\le t<5^{n+1}$ contains either two or three consecutive powers of $2$ (one factor of $5$ is more than two doublings and less than three). The pairs $(m,n)$ in the problem are exactly the intervals that contain three powers of $2$, $2^m,2^{m+1},2^{m+2}$, all strictly inside and with $m\ge1$.

The $867$ intervals for $n=0,1,\dots,866$ cover $1\le t<5^{867}$, which contains the $2014$ powers $2^0,2^1,\dots,2^{2013}$. If $p$ intervals contain two and $q$ contain three, then $p+q=867$ and $2p+3q=2014$, so $q=280$. The interval for $n=0$ is one of them, with $1,2,4$, but it fails the conditions: $2^0=5^0$ is not strictly greater, and $m=0$ is not allowed. Every other interval has $5^n<2^m$ strictly, since a power of $5$ above $1$ is odd. So the count is $280-1=279$: choice (B).`
    },
    "ch-ahsme85": {
      kind: "practice", slug: "1985-ahsme-27",
      hints: [String.raw`Every $x_n$ is a power of $3$. What is its exponent?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $x_n=3^{e_n}$. Then $e_1=\tfrac13$, and the recursion gives $3^{e_n}=\left(3^{e_{n-1}}\right)^{3^{1/3}}=3^{e_{n-1}\cdot3^{1/3}}$, so $e_n=e_{n-1}\cdot3^{1/3}$. Hence $e_n=\tfrac13\cdot3^{(n-1)/3}=3^{(n-4)/3}$.

For $n=4$, $e_4=1$ and $x_4=3$, an integer. For $n=1,2,3$ the exponents satisfy $0<e_1<e_2<e_3<1$, so $1<x_1<x_2<x_3<3$ ({{ref:thm-exp}}), and the only integer in reach is $2$. Cubing decides it: $x_2^3=3^{3e_2}=3^{3^{1/3}}<3^{3/2}<8$, because $3^{1/3}<\tfrac32$ ($3<\tfrac{27}8$) and $3^{3/2}=\sqrt{27}<8$; and $x_3^3=3^{3^{2/3}}>3^2>8$, because $3^{2/3}>2$ ($9>8$). So $x_1<x_2<2<x_3$, none of them is an integer, and the smallest $n$ is $4$: choice (C).`
    },
    "ch-amc12": {
      kind: "practice", slug: "2012-amc-12a-24",
      hints: [String.raw`Where do the bases and the terms lie? For such a base $c$, how does $c^t$ depend on $t$, and how on $c$?`, String.raw`How do the odd-numbered terms move, how do the even-numbered terms move, and how do the two kinds compare?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $a_k=c_k^{a_{k-1}}$, where $c_k$ is the $k$-th base, and set $a_0=1$ so that $a_1=c_1^{a_0}$ too. The odd bases are $0.201<0.20101<0.2010101<\cdots$, increasing; the even bases are $0.2011>0.201011>0.20101011>\cdots$, decreasing; and every even base is greater than every odd base, since at the first place where their digits differ the even base has a $1$ and the odd base a $0$. All bases and all terms lie in $(0,1)$. We use two facts for $0<c<1$ and $t>0$: $c^t$ decreases as $t$ grows, and $c^t$ increases with $c$ ({{ref:thm-exp}}).

__Claim.__ For each odd $k\ge3$, $a_{k-2}<a_k<a_{k-1}$; for each even $k\ge2$, $a_{k-1}<a_k<a_{k-2}$. Prove it for $k=2,3,4,\dots$ in turn, each time using the claim for smaller $k$ (the case $k=2$ uses only $a_0=1$ and $a_1$).

For odd $k$: $c_{k-2}<c_k$ and $a_{k-3}>a_{k-1}$ (even terms decrease, or $a_0=1$), so $a_{k-2}=c_{k-2}^{a_{k-3}}<c_k^{a_{k-3}}<c_k^{a_{k-1}}=a_k$. Also $c_k<c_{k-1}$ and $a_{k-2}<a_{k-1}$, so $a_k=c_k^{a_{k-1}}<c_k^{a_{k-2}}<c_{k-1}^{a_{k-2}}=a_{k-1}$.

For even $k$: $c_k<c_{k-2}$ and $a_{k-1}>a_{k-3}$, so $a_k=c_k^{a_{k-1}}<c_k^{a_{k-3}}<c_{k-2}^{a_{k-3}}=a_{k-2}$ (for $k=2$, $a_2<1=a_0$ directly). Also $c_{k-1}<c_k$ and $a_{k-2}>a_{k-1}$, so $a_{k-1}=c_{k-1}^{a_{k-2}}<c_k^{a_{k-2}}<c_k^{a_{k-1}}=a_k$.

So $a_1<a_3<\cdots<a_{2011}<a_{2010}<\cdots<a_4<a_2$. In decreasing order, $b_i=a_{2i}$ for $1\le i\le1005$, and $b_i=a_{4023-2i}$ for $1006\le i\le2011$ ($b_{1006}=a_{2011}$, $b_{1007}=a_{2009}$, and so on). An even $k$ never equals $b_k=a_{2k}$; an index $k\ge1006$ has $a_k=b_k$ when $k=4023-2k$, that is, $k=1341$, which is odd as required. The sum is $1341$: choice (C).`
    },
    "ch-aime05": {
      kind: "practice", slug: "2005-aime-i-8",
      hints: [String.raw`Up to constant factors, the three powers of $2$ are powers of one quantity. Which one, and what does the equation say about it?`],
      answer: "113",
      solution: String.raw`Let $t=2^{111x}>0$. Then $2^{333x-2}=\tfrac{t^3}4$, $2^{111x+2}=4t$ and $2^{222x+1}=2t^2$, so the equation becomes
$$t^3-8t^2+16t-4=0.$$
Each real root $x$ gives a positive root $t=2^{111x}$, and different $x$ give different $t$ ({{ref:thm-exp}}), so the three roots $x_1,x_2,x_3$ give three different roots $t_1,t_2,t_3$ of this cubic. A cubic with leading coefficient $1$ and three distinct roots is $(t-t_1)(t-t_2)(t-t_3)$; comparing constant terms, $t_1t_2t_3=4$. Hence
$$2^{111(x_1+x_2+x_3)}=t_1t_2t_3=4=2^2,$$
so $x_1+x_2+x_3=\tfrac2{111}$, and $m+n=113$.`
    }
  },
  review: { title: "Review Problems", items: ["r-umd13", "r-amc18", "r-amc20", "r-hmmt18", "r-proof", "r-umd14", "r-ahsme72", "r-hmmt12", "r-umd23", "r-ahsme91", "r-ahsme68", "r-ahsme85", "r-aime10"] },
  challenge: { title: "Challenge Problems", items: ["ch-smt20", "ch-amc14", "ch-ahsme85", "ch-amc12", "ch-aime05"] },
  marks: { hard: ["ch-amc12"] }
};
