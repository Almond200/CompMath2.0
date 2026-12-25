// New curriculum, Algebra II, Chapter A2.8: Composite and Inverse Functions (algebra-2/A2.8).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.8.md (batch plan:
// curriculum/batches/B2-four-subjects.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_08.py; figures by figures/a2_08.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.8"] = {
  title: "Composite and Inverse Functions",
  opening: {
    body: String.raw`Most functions you have met are built from simpler ones: $\sqrt{x^2+1}$ squares, adds one, then takes a square root. This chapter studies the two ways functions combine with each other. __Composition__ applies one function after another. An __inverse__ undoes a function. Both questions look easy, and both hide the same two traps: the order of operations, and which inputs are allowed.

{{item:open-undo}}

Undoing worked there because each step could be undone, in reverse order. Not every rule can be undone: squaring sends $3$ and $-3$ to the same output, so from the output $9$ alone you cannot tell which input it came from. Sections A2.8.1 and A2.8.2 build and take apart composites; Sections A2.8.3 and A2.8.4 decide when a function can be reversed and what its reverse looks like.

### What you need

- Functions, domain and range, graphs (A1.6, A2.1.5–A2.1.6).
- Exponential and logarithmic functions (A2.2–A2.4), odd and even functions (A2.5).
- Completing the square (A1.5, A2.6).`
  },
  sections: {
    "A2.8.1": {
      body: String.raw`:::definition def-compose | Composite function | ; composite
The __composite__ of $f$ and $g$ is the function $g\circ f$ ("$g$ after $f$") given by
$$(g\circ f)(x)=g\bigl(f(x)\bigr).$$
Its domain is the set of $x$ in the domain of $f$ for which $f(x)$ is in the domain of $g$.
:::

The function written nearer to $x$ acts first. Think of two machines in a row: $x$ goes into $f$, and whatever comes out goes into $g$.

{{item:c-eval}}

{{item:ex-order}}

### Working backward from a composite

Often a problem gives a composite and asks for one of its pieces, as in "$f(3x-1)=x^2+x+1$; find $f(5)$." The useful move is to name the inner expression. If $u=3x-1$, then $x=\tfrac{u+1}3$, and the equation says $f(u)=\left(\tfrac{u+1}3\right)^2+\tfrac{u+1}3+1$ for every $u$. For a single value you need less: choose the $x$ that makes the inner expression equal the input you want.

{{item:ex-amc07}}

### Practice

{{item:p-ahsme93}}

{{item:p-amc09}}

{{item:p-hmmt12}}

{{item:p-amc00}}`
    },
    "A2.8.2": {
      body: String.raw`### Order and grouping

{{item:c-commute}}

Composition is not commutative: $f\circ g$ and $g\circ f$ are usually different functions. It is, however, associative.

:::theorem thm-assoc | Composition is associative | associativity of composition
For functions $f$, $g$, $h$, $(h\circ g)\circ f=h\circ(g\circ f)$.
:::

__Proof.__ Both sides send $x$ to $h\bigl(g(f(x))\bigr)$, and both are defined exactly when $x$ is in the domain of $f$, $f(x)$ in the domain of $g$, and $g(f(x))$ in the domain of $h$. $\square$

So we write $h\circ g\circ f$ without parentheses, and the $n$-fold composite $f\circ f\circ\dots\circ f$ as $f^{[n]}$ (some books write $f^n$, which is easily confused with a power).

### The domain of a composite

A composite inherits restrictions from both functions: $x$ must be allowed in the inner function, and the inner output must be allowed in the outer one. The second restriction is the one students forget, because it is not visible in a simplified formula.

{{item:ex-domain}}

{{item:c-domain}}

### Composites of one-to-one functions

A function is __one-to-one__ if different inputs give different outputs: $f(a)=f(b)$ only when $a=b$.

:::theorem thm-oneone | Composites keep one-to-one | one-to-one composite theorem
If $f$ and $g$ are one-to-one, so is $g\circ f$.
:::

__Proof.__ If $g(f(a))=g(f(b))$, then $f(a)=f(b)$ because $g$ is one-to-one, and then $a=b$ because $f$ is. $\square$

### Iteration

The domain of $f^{[n]}$ follows from the rule for composites, applied at every step: $f^{[n]}(x)$ is defined exactly when $x$, $f(x)$, $f^{[2]}(x)$, …, $f^{[n-1]}(x)$ all lie in the domain of $f$. Each new step can remove points, namely those whose next value would land outside the domain, so the domains of $f,f^{[2]},f^{[3]},\dots$ can only shrink.

A __fixed point__ of $f$ (Section A2.6.4) is a number $c$ with $f(c)=c$: every iterate leaves it in place. Composing a function with itself repeatedly can also cycle. When it does, a huge iterate reduces to a small one. A formula such as "$f^{[3]}(x)=x$" found by simplifying is then true only on the domain of $f^{[3]}$; before using it at a particular $x$, check that the values reached from $x$ never leave the domain.

{{item:ex-iterate}}

### Practice

{{item:p-bmt21}}

{{item:p-utah10}}

{{item:p-ahsme90}}

{{item:p-nested}}

{{item:p-pairs}}`
    },
    "A2.8.3": {
      body: String.raw`{{item:c-reverse}}

:::definition def-inverse | Inverse function | ; inverse
Let $f$ be one-to-one with domain $D$ and range $R$. The __inverse__ of $f$ is the function $f^{-1}$ with domain $R$ defined by
$$f^{-1}(y)=x\quad\text{exactly when}\quad f(x)=y.$$
Then $f^{-1}\bigl(f(x)\bigr)=x$ for every $x$ in $D$ and $f\bigl(f^{-1}(y)\bigr)=y$ for every $y$ in $R$.
:::

The definition makes sense only because $f$ is one-to-one: each $y$ in the range comes from exactly one $x$. That is also the whole condition. A function has an inverse exactly when it is one-to-one, and graphically, exactly when every horizontal line meets its graph at most once (the __horizontal line test__). Note that $f^{-1}(x)$ is not $\tfrac1{f(x)}$.

{{item:c-oneone}}

### Finding an inverse formula

To invert $y=f(x)$, solve for $x$ in terms of $y$; the result is $x=f^{-1}(y)$, and renaming the variable gives $f^{-1}(x)$. The domain of $f^{-1}$ is the range of $f$, which the algebra usually reveals as a value $y$ cannot take.

{{item:ex-utah15}}

### Restricting the domain

A function that fails the horizontal line test can be made one-to-one by keeping only part of its domain. The standard choice for a quadratic is one side of its vertex.

{{fig:branch}}

{{item:ex-branch}}

{{item:c-restrict}}

### Practice

{{item:p-columbus02}}

{{item:p-utah12}}

{{item:p-smt21}}

{{item:p-amc04}}

{{item:p-exp}}`
    },
    "A2.8.4": {
      body: String.raw`### The graph of an inverse

{{fig:reflection}}

:::theorem thm-reflect | The graph of an inverse | reflection property
The point $(a,b)$ is on the graph of $f$ exactly when $(b,a)$ is on the graph of $f^{-1}$. So the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y=x$, and the domain and range of $f$ are the range and domain of $f^{-1}$.
:::

__Proof.__ $(a,b)$ is on the graph of $f$ when $f(a)=b$, which by definition means $f^{-1}(b)=a$, that is, $(b,a)$ is on the graph of $f^{-1}$. Reflecting in $y=x$ swaps the coordinates of every point ({{ref:fig:reflection}}). $\square$

Three more properties follow from the definition.

- __Reversing a composite.__ $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$: to undo "first $f$, then $g$", undo $g$ first. (Check: $f^{-1}\bigl(g^{-1}(g(f(x)))\bigr)=f^{-1}(f(x))=x$.)
- __Monotonicity.__ If $f$ is increasing, so is $f^{-1}$; likewise for decreasing. (If $y_1<y_2$ but $f^{-1}(y_1)\ge f^{-1}(y_2)$, applying the increasing $f$ would give $y_1\ge y_2$.)
- __Symmetry.__ If $f$ is odd and one-to-one, $f^{-1}$ is odd: $f(-x)=-f(x)$ says $f^{-1}(-y)=-f^{-1}(y)$.

{{item:ex-pumac21}}

A function with $f\bigl(f(x)\bigr)=x$ for every $x$ in its domain is its own inverse, or __self-inverse__; its graph is symmetric about $y=x$. Which fractions have this property?

{{item:c-selfinv}}

:::theorem thm-selfinv | Self-inverse fractions | ; self-inverse fractional linear functions
Let $f(x)=\dfrac{ax+b}{cx+d}$ with $ad-bc\ne0$. Then $f\bigl(f(x)\bigr)=x$ for every $x$ in the domain of $f$ exactly when either
- $a+d=0$, or
- $b=c=0$ and $a=d$, in which case $f(x)=x$ is the identity.
:::

__Proof.__ __The composite.__ Substituting and multiplying top and bottom by $cx+d$,
$$f\bigl(f(x)\bigr)=\frac{(a^2+bc)x+b(a+d)}{c(a+d)x+(bc+d^2)}.$$

__When it equals $x$.__ Clearing the denominator, $f(f(x))=x$ becomes
$$c(a+d)x^2+(d^2-a^2)x-b(a+d)=0.$$
This must hold for infinitely many $x$, so all three coefficients vanish: $c(a+d)=0$, $(d-a)(d+a)=0$ and $b(a+d)=0$. If $a+d=0$, all three hold. If $a+d\ne0$, they force $c=0$, $b=0$ and $d=a$, and then $f(x)=\frac{ax}a=x$.

__The domain works out.__ When $c\ne0$ and $d=-a$, $f$ is undefined only at $x=\frac ac$, and $f$ never takes the value $\frac ac$ (solving $\frac{ax+b}{cx-a}=\frac ac$ gives $ac\,x+bc=ac\,x-a^2$, so $a^2+bc=0$, which contradicts $ad-bc=-(a^2+bc)\ne0$). So $f$ maps its domain into its domain, and $f(f(x))$ is defined wherever $f(x)$ is. When $c=0$, $d=-a$ gives $f(x)=-x-\frac ba$, a reflection, defined everywhere. $\square$

The condition $ad-bc\ne0$ excludes constant functions: if $ad=bc$, the fraction reduces to a constant (where it is defined), which is not one-to-one and has no inverse at all.

{{item:ex-ahsme80}}

### Values of an inverse without its formula

You rarely need the formula for $f^{-1}$. To find $f^{-1}(c)$, solve $f(x)=c$; if $f$ is increasing, there is at most one solution, and a good guess can be confirmed.

{{item:c-inverse-value}}

{{item:ex-columbus16}}

### Where a function meets its inverse

{{item:c-meet}}

:::theorem thm-meet | Increasing functions meet their inverses on the line y = x | intersection theorem
Let $f$ be increasing, and let $a$ be in the domains of both $f$ and $f^{-1}$. Then $f(a)=f^{-1}(a)$ exactly when $f(a)=a$.
:::

{{fig:meet}}

__Proof.__ If $f(a)=a$ then $f^{-1}(a)=a$ too. Conversely, let $f(a)=f^{-1}(a)=b$. Then $f(a)=b$, and $f^{-1}(a)=b$ means that $b$ is in the domain of $f$ and $f(b)=a$. If $a<b$, applying the increasing $f$ gives $f(a)<f(b)$, that is, $b<a$, which is impossible; $a>b$ fails in the same way. So $a=b$. $\square$

For decreasing functions the theorem fails ({{ref:fig:meet}}): the graphs can cross off the line.

{{item:ex-meet}}

### Practice

{{item:p-ahsme81}}

{{item:p-decreasing}}

{{item:p-smt20}}

{{item:p-smt22}}

{{item:p-smt13}}

{{item:p-pairing}}

{{item:pp-odd}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A composite $g\circ f$ applies $f$ first; its domain needs both $x$ in the domain of $f$ and $f(x)$ in the domain of $g$. Composition is associative but not commutative ({{ref:thm-assoc}}), and composites of one-to-one functions are one-to-one ({{ref:thm-oneone}}). A function has an inverse exactly when it is one-to-one; restricting the domain can make it so. The inverse's graph is the reflection in $y=x$ ({{ref:thm-reflect}}), $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$, and an increasing function meets its inverse only on $y=x$ ({{ref:thm-meet}}).

### Signals to look for

- A function given through an expression, $f(\text{something})=\dots$: name the inside, or choose $x$ to make the inside what you need.
- A large iterate $f^{[n]}$: compute a few and look for a cycle.
- An inverse value: solve $f(x)=c$ instead of finding $f^{-1}$.
- A rational function $\frac{ax+b}{cx+d}$ (with $ad-bc\ne0$) that is its own inverse: $d=-a$, unless it is the identity $x$.
- An increasing function and its inverse: their crossings are fixed points.

### Where this goes next

Chapter A2.9 turns the question around: given an equation that a function satisfies, such as $f(x)+2f(1-x)=x$, find the function. Repeated composition returns in Chapter A2.10 as recursive sequences, where $a_{n+1}=f(a_n)$.

### Reference cards

- [[inverse-function-properties]] When an inverse exists, and how its graph and values match the function's.
- [[functional-substitution]] Choosing inputs to recover a function from an equation it satisfies.
- [[cycle-hunting]] An iterate that cycles, which turns a huge iterate into a small one.`
  },
  items: {
    "open-undo": {
      kind: "checkpoint",
      q: String.raw`A machine doubles its input and then subtracts $5$. It outputs $13$. What was the input?`,
      answer: "9",
      solution: String.raw`Undo the steps in reverse order: add $5$ to get $18$, then halve to get $9$. (Check: $2\cdot9-5=13$.)`
    },
    "c-eval": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x+3$ and $g(x)=x^2$. Find $g\bigl(f(-1)\bigr)-f\bigl(g(-1)\bigr)$.`,
      answer: "0",
      solution: String.raw`$g(f(-1))=g(2)=4$ and $f(g(-1))=f(1)=4$. The difference is $0$, a coincidence at $x=-1$: in general $g(f(x))=x^2+6x+9$ and $f(g(x))=x^2+3$.`
    },
    "ex-order": {
      kind: "example",
      title: "Two orders, two functions",
      problem: String.raw`Let $f(x)=2x$ and $g(x)=x+3$. Find formulas for $g\circ f$ and $f\circ g$, and decide for which $x$ they agree.`,
      solution: String.raw`__In each order.__ $(g\circ f)(x)=g(2x)=2x+3$: double, then add $3$. $(f\circ g)(x)=f(x+3)=2x+6$: add $3$, then double, which doubles the $3$ as well.

__Comparison.__ $2x+3=2x+6$ never holds, so the two composites differ at every $x$; their graphs are parallel lines.

__Taking apart.__ The same idea read backward writes a complicated function as a composite: $h(x)=\sqrt{2x+3}$ is $s\circ g\circ f$ with $s(x)=\sqrt x$, a description that will matter for its domain and its inverse.`
    },
    "ex-amc07": {
      kind: "example", slug: "2007-amc-12b-9",
      title: "Choose the input that makes the inside right",
      solution: String.raw`__The inside.__ We want $f(5)$, so we need $3x-1=5$, that is, $x=2$.

__The value.__ Substituting $x=2$ in $f(3x-1)=x^2+x+1$ gives $f(5)=4+2+1=7$, choice (A).

__The whole function, if needed.__ With $u=3x-1$, $x=\tfrac{u+1}3$ and $f(u)=\tfrac{(u+1)^2}9+\tfrac{u+1}3+1$; at $u=5$ this is again $4+2+1$. Choosing the input is faster whenever only one value is asked for.`
    },
    "p-ahsme93": {
      kind: "practice", slug: "1993-ahsme-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Put $u=2x$: $f(u)=\dfrac2{2+u/2}=\dfrac4{4+u}$ for $u>0$. So $2f(x)=\dfrac8{4+x}$, choice (E).`
    },
    "p-amc09": {
      kind: "practice", slug: "2009-amc-12a-9",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$a+b+c=f(1)$, and $1=x+3$ when $x=-2$: $f(1)=3\cdot4+7(-2)+4=2$, choice (D).`
    },
    "p-ahsme74": {
      kind: "practice", slug: "1974-ahsme-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`We need $g(x)=\tfrac12$, that is, $x^2=\tfrac12$. Then $f\left(\tfrac12\right)=\dfrac{1-x^2}{x^2}=\dfrac{1/2}{1/2}=1$, choice (B). (Either root $x=\pm\tfrac1{\sqrt2}$ gives the same value, as it must if $f$ is a function.)`
    },
    "p-amc00": {
      kind: "practice", slug: "2000-amc-10-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $3z=\tfrac{9z}3$, $f(3z)=(9z)^2+9z+1$. Setting this equal to $7$: $81z^2+9z-6=0$, whose roots are real (discriminant $81+1{,}944>0$) and sum to $-\tfrac9{81}=-\tfrac19$, choice (B).`
    },
    "p-hmmt12": {
      kind: "practice", slug: "2012-hmmt-november-general-2",
      answer: "2", prompt: "Enter $P(2)$.",
      solution: String.raw`$Q(x)=2$ when $x^2+2x+1=0$, that is, $x=-1$. So $P(2)=P\bigl(Q(-1)\bigr)$, the right side at $x=-1$: $1-6+18-32+35-22+8=2$. No formula for $P$ is needed.`
    },
    "c-commute": {
      kind: "checkpoint",
      q: String.raw`Which pair of functions commutes, that is, has $f\circ g=g\circ f$?`,
      choices: [String.raw`$f(x)=x+1$, $g(x)=2x$`, String.raw`$f(x)=x^2$, $g(x)=x+1$`, String.raw`$f(x)=x^2$, $g(x)=x^3$`, String.raw`$f(x)=2x$, $g(x)=x-1$`],
      answer: "C",
      solution: String.raw`$(x^3)^2=x^6=(x^2)^3$. In the others the orders give $2x+1$ against $2x+2$, $(x+1)^2$ against $x^2+1$, and $2x-2$ against $2x-1$.`
    },
    "ex-domain": {
      kind: "example",
      title: "Restrictions from both functions",
      problem: String.raw`Let $f(x)=\sqrt{4-x}$ and $g(x)=\dfrac1{x-1}$. Find the domains of $f\circ g$ and $g\circ f$.`,
      solution: String.raw`__$f\circ g$.__ First $x$ must be in the domain of $g$: $x\ne1$. Then $g(x)$ must be in the domain of $f$: $\dfrac1{x-1}\le4$. For $x<1$ the left side is negative, so this holds. For $x>1$ it means $x-1\ge\tfrac14$. So the domain is $x<1$ or $x\ge\tfrac54$.

__$g\circ f$.__ First $x\le4$. Then $f(x)$ must be in the domain of $g$: $\sqrt{4-x}\ne1$, so $x\ne3$. The domain is $x\le4$, $x\ne3$.

__A warning.__ Here the formulas $\sqrt{\dfrac{4x-5}{x-1}}$ and $\dfrac1{\sqrt{4-x}-1}$ happen to be defined exactly on these domains. That is luck, not a method: simplifying can cancel a restriction, as in {{ref:r-domain}}, so the domain is always read from the two steps, not from the final formula.`
    },
    "c-domain": {
      kind: "checkpoint",
      q: String.raw`A function $f$ has domain $[0,2]$. What is the largest $x$ for which $f(3x-1)$ is defined?`,
      answer: "1",
      solution: String.raw`We need $0\le3x-1\le2$, that is, $\tfrac13\le x\le1$.`
    },
    "ex-iterate": {
      kind: "example",
      title: "An iterate that cycles",
      problem: String.raw`Let $f(x)=\dfrac1{1-x}$. Find $f^{[100]}(2)$, the result of applying $f$ to $2$ one hundred times.`,
      solution: String.raw`__The first few.__ $f(2)=-1$, $f(-1)=\tfrac12$, $f\left(\tfrac12\right)=2$. The values return to $2$ after three steps.

__Why it always cycles.__ $f$ is defined for $x\ne1$. Then $f(f(x))=\dfrac1{1-\frac1{1-x}}=\dfrac{1-x}{-x}=\dfrac{x-1}x$, which also needs $f(x)\ne1$, that is $x\ne0$; and $f\bigl(f(f(x))\bigr)=\dfrac1{1-\frac{x-1}x}=x$, which needs $\frac{x-1}x\ne1$, true for every $x$. So $f^{[3]}(x)=x$ for every $x$ except $0$ and $1$: $f^{[3]}$ is the identity on its domain, not on all real numbers ($0\mapsto1\mapsto$ undefined).

The values reached from $2$ are $2,-1,\tfrac12$, never $0$ or $1$, so the cycle applies at every step. $100=3\cdot33+1$, so $f^{[100]}(2)=f(2)=-1$.`
    },
    "p-utah10": {
      kind: "practice", slug: "2010-utah-state-math-contest-senior-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the {{ref:thm-oneone}}, $F\circ G$ is one-to-one: choice (d). The others can fail: with $F(x)=G(x)=x$, $F-G=0$; with $F(x)=x$, $G(x)=-x$, $F+G=0$ and $F\cdot G=-x^2$ is not one-to-one; with $F(x)=G(x)=x$ on the nonzero numbers, $F/G=1$.`
    },
    "p-bmt21": {
      kind: "practice", slug: "2021-bmt-algebra-2",
      answer: "20", prompt: "Enter the value.",
      solution: String.raw`With $f(x)=ax+b$ and $g(x)=cx+d$: $f(g(x))=acx+ad+b$ and $g(f(x))=acx+bc+d$. Their difference $ad+b-bc-d$ does not depend on $x$, so it is $20$ at $2022$ as at $2021$.`
    },
    "p-ahsme58": {
      kind: "practice", slug: "1958-ahsme-4",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The substitution computes $h(h(x))$ for $h(x)=\dfrac{x+1}{x-1}$: $\dfrac{\frac{x+1}{x-1}+1}{\frac{x+1}{x-1}-1}=\dfrac{2x}{2}=x$. So $h$ is its own inverse and the value at $x=\tfrac12$ is $\tfrac12$: none of the listed values, choice (E).`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(\sqrt2)=2a-\sqrt2$, and $f(2a-\sqrt2)=a(2a-\sqrt2)^2-\sqrt2=-\sqrt2$ gives $a(2a-\sqrt2)^2=0$. Since $a>0$, $a=\tfrac{\sqrt2}2$, choice (D).`
    },
    "p-nested": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\sqrt{x-2}$. Find the smallest number in the domain of $f\circ f\circ f$.`,
      answer: "38",
      solution: String.raw`$f$ needs $x\ge2$; $f\circ f$ also needs $f(x)\ge2$, that is, $x-2\ge4$, so $x\ge6$; $f\circ f\circ f$ also needs $f(f(x))\ge2$, that is, $\sqrt{x-2}-2\ge4$, so $x-2\ge36$ and $x\ge38$. At $x=38$: $f(38)=6$, $f(6)=2$, $f(2)=0$. Each new layer moves the boundary further out.`
    },
    "p-pairs": {
      kind: "practice",
      hints: [String.raw`If $f$ sends two inputs to the same value, can $g\circ f$ be one-to-one?`],
      problem: String.raw`How many ordered pairs $(f,g)$ of functions from $\{1,2,3,4\}$ to itself have $g\circ f$ one-to-one?`,
      answer: "576",
      solution: String.raw`__$f$ must be one-to-one.__ If $f(a)=f(b)$ with $a\ne b$, then $g(f(a))=g(f(b))$, so $g\circ f$ is not one-to-one.

__So $f$ is a permutation.__ A one-to-one function from a four-element set to itself takes four different values, so it reaches every element.

__Then $g$ must be one-to-one.__ Every element is some $f(a)$, so two elements with the same $g$-value would give two inputs of $g\circ f$ with the same output. Conversely, if both are one-to-one, so is $g\circ f$ ({{ref:thm-oneone}}).

__The count.__ $24\cdot24=576$ pairs. (On an infinite set the second step fails: $f(n)=2n$ on the positive integers is one-to-one but misses the odd numbers, and then $g$ need not be one-to-one.)`
    },
    "c-reverse": {
      kind: "checkpoint",
      q: String.raw`Which rule can be undone, that is, its output always determines its input?`,
      choices: [String.raw`$x\mapsto x^2$ on all real numbers`, String.raw`$x\mapsto x^3$ on all real numbers`, String.raw`$x\mapsto|x-1|$ on all real numbers`, String.raw`$x\mapsto\lfloor x\rfloor$ on all real numbers`],
      answer: "B",
      solution: String.raw`Cubing is undone by the cube root. Squaring sends $\pm3$ to $9$, $|x-1|$ sends $0$ and $2$ to $1$, and the floor sends every number in $[0,1)$ to $0$.`
    },
    "c-oneone": {
      kind: "checkpoint",
      q: String.raw`How many of these functions are one-to-one on their natural domains: $2^x$, $x^2-x$, $\dfrac{x+1}{x}$, $|x|+x$, $x^5+x$?`,
      answer: "3",
      solution: String.raw`$2^x$ and $x^5+x$ are increasing. $\tfrac{x+1}x=1+\tfrac1x$ is one-to-one, since $\tfrac1x$ is. $x^2-x$ takes the value $0$ at $0$ and $1$, and $|x|+x$ is $0$ for every $x\le0$. So three.`
    },
    "ex-utah15": {
      kind: "example", slug: "2015-utah-state-math-contest-senior-17",
      title: "Inverting a fraction",
      solution: String.raw`__Solve for $x$.__ From $y=\dfrac{2x-1}{x+3}$: $xy+3y=2x-1$, so $x(y-2)=-3y-1$ and $x=\dfrac{3y+1}{2-y}$.

__Rename.__ $f^{-1}(x)=\dfrac{3x+1}{2-x}$, choice (b).

__Domains.__ $f$ never takes the value $2$ (that would need $-1=6$), so $2$ is outside the range of $f$, which matches the excluded value $x=2$ for $f^{-1}$. In the other direction, $f^{-1}$ never takes the value $-3$, the number excluded from the domain of $f$. Check: $f^{-1}(f(0))=f^{-1}\left(-\tfrac13\right)=\dfrac{0}{7/3}=0$.`
    },
    "ex-branch": {
      kind: "example",
      title: "Half a parabola has an inverse",
      problem: String.raw`Let $f(x)=x^2-4x+1$ for $x\ge2$. Find $f^{-1}$ and its domain.`,
      solution: String.raw`__Why this domain.__ $f(x)=(x-2)^2-3$ has its vertex at $x=2$. On all real numbers it fails the horizontal line test (for example $f(1)=f(3)=-2$); on $x\ge2$ it is increasing, so it is one-to-one ({{ref:fig:branch}}).

__Solve.__ $y=(x-2)^2-3$ gives $(x-2)^2=y+3$, and since $x-2\ge0$ we take the nonnegative root: $x=2+\sqrt{y+3}$.

So $f^{-1}(x)=2+\sqrt{x+3}$, with domain $x\ge-3$, the range of $f$. Taking $x\le2$ instead would give $2-\sqrt{x+3}$: the sign of the root records which half was kept.`
    },
    "c-restrict": {
      kind: "checkpoint",
      q: String.raw`What is the smallest $a$ such that $x^2+6x$ is one-to-one on $[a,\infty)$?`,
      answer: "-3",
      solution: String.raw`$x^2+6x=(x+3)^2-9$ decreases up to $-3$ and increases after it. Any interval $[a,\infty)$ with $a<-3$ contains points on both sides of the vertex with equal values.`
    },
    "p-utah12": {
      kind: "practice", slug: "2012-utah-state-math-contest-junior-30",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`From $y=\dfrac x{x-1}$: $xy-y=x$, so $x=\dfrac y{y-1}$. The inverse is the same function, choice (c): $f$ is its own inverse.`
    },
    "p-amc04": {
      kind: "practice", slug: "2004-amc-12b-13",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The inverse of $ax+b$ is $\dfrac{x-b}a=\dfrac1ax-\dfrac ba$. Matching it with $bx+a$: $b=\tfrac1a$ and $a=-\tfrac ba=-\tfrac1{a^2}$, so $a^3=-1$, $a=-1$ and $b=-1$. Then $a+b=-2$, choice (A). (Check: $f(x)=-x-1$ is its own inverse.)`
    },
    "ex-pumac21": {
      kind: "example", slug: "2021-pumac-division-b-algebra-4",
      title: "Undoing twice",
      solution: String.raw`__What $f$ is.__ $f\circ g=g^{-1}$; composing with $g^{-1}$ on the right gives $f=g^{-1}\circ g^{-1}$. So $f(-289)=g^{-1}\bigl(g^{-1}(-289)\bigr)$, and we never need $f$ as a formula.

__Inverting $g$.__ $g(x)=x^3+9x^2+27x+81=(x+3)^3+54$, so $g^{-1}(y)=\sqrt[3]{y-54}-3$.

__The values.__ $g^{-1}(-289)=\sqrt[3]{-343}-3=-10$ and $g^{-1}(-10)=\sqrt[3]{-64}-3=-7$. So $|f(-289)|=7$.

__The idea.__ Solving $f\circ g=g^{-1}$ for $f$ is the same algebra as solving $ax=b$: compose both sides with an inverse, on the correct side, because composition does not commute.`
    },
    "p-smt20": {
      kind: "practice", slug: "2020-smt-algebra-2",
      answer: "202020", prompt: "Enter $a+b$.",
      solution: String.raw`The two equations are mirror images, because $x\mapsto2020^x$ and $x\mapsto\log_{2020}x$ are inverse functions. If $b$ satisfies $2020^b=202020-b$, put $a=2020^b$; then $\log_{2020}a=b=202020-a$, so this $a$ satisfies the first equation, and it is the only one, since $a+\log_{2020}a$ is increasing. Hence $a=2020^b$ and $a+b=2020^b+b=202020$.`
    },
    "p-smt22": {
      kind: "practice", slug: "2022-smt-algebra-2",
      hints: [String.raw`Is $t\mapsto\sqrt{2022+t}$ increasing? If $x$ were less than $\sqrt{2022+x}$, what would the right side of the equation be?`],
      answer: "(1+sqrt(8089))/2", prompt: "Enter the sum.",
      solution: String.raw`__An increasing function applied twice.__ Let $f(t)=\sqrt{2022+t}$, which is increasing. The equation is $x=f(f(x))$. If $f(x)>x$, then $f(f(x))>f(x)>x$; if $f(x)<x$, then $f(f(x))<x$. So $f(x)=x$ (the argument of the {{ref:thm-meet}}).

Then $x=\sqrt{2022+x}$ means $x\ge0$ and $x^2-x-2022=0$, so $x=\dfrac{1+\sqrt{8089}}2$, the only solution; the sum is this number.`
    },
    "p-smt13": {
      kind: "practice", slug: "2013-smt-algebra-7",
      answer: "546/5", prompt: "Enter $x$.",
      solution: String.raw`For a fixed $x$, let $h(t)=\sqrt[3]{20x+t}$, which is increasing in $t$. The equation says $h(h(13))=13$, and as in {{ref:p-smt22}} this forces $h(13)=13$: $20x+13=13^3=2{,}197$, so $x=\tfrac{546}5$. (No squaring was needed, so no extraneous root can appear: cube roots are defined for every real number.)`
    },
    "p-columbus02": {
      kind: "practice", slug: "2002-columbus-state-tournament-27",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The equation says $f$ undoes $u(x)=\dfrac{2x+1}{3x+2}$, so $f=u^{-1}$. From $y=\dfrac{2x+1}{3x+2}$: $3xy+2y=2x+1$, so $x=\dfrac{1-2y}{3y-2}=\dfrac{2y-1}{2-3y}$. Choice (b).`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-general-11", variable: "x",
      answer: "(3x+1)/(4x+1)", prompt: "Enter $f(x)$ as an expression in $x$.",
      solution: String.raw`Name the inside: $u=\dfrac1{x-3}$, so $x=3+\dfrac1u$. Then $f(u)=\dfrac{3+1/u}{4+1/u}=\dfrac{3u+1}{4u+1}$. (For $x>3$, $u$ runs over the positive numbers, which is where this formula is established.)`
    },
    "p-exp": {
      kind: "practice",
      problem: String.raw`Let $f(x)=2^{x-1}+3$. Find $f^{-1}(11)$, and the domain of $f^{-1}$ as an interval $(c,\infty)$: enter $f^{-1}(11)+c$.`,
      answer: "7",
      solution: String.raw`$2^{x-1}+3=11$ gives $2^{x-1}=8$, so $x=4$. In general $f^{-1}(x)=1+\log_2(x-3)$, whose domain $x>3$ is the range of $f$. The sum is $4+3=7$.`
    },
    "ex-ahsme80": {
      kind: "example", slug: "1980-ahsme-14",
      title: "When a fraction is its own inverse",
      solution: String.raw`__Compose.__ $f(f(x))=\dfrac{c\cdot\frac{cx}{2x+3}}{2\cdot\frac{cx}{2x+3}+3}=\dfrac{c^2x}{2cx+6x+9}$.

__Compare.__ This equals $x$ for all allowed $x$ exactly when $c^2x=2cx^2+6x^2+9x$, that is, $(2c+6)x^2+(9-c^2)x=0$ for all $x$. Both coefficients must vanish: $c=-3$, choice (A). ($c=3$ makes the second vanish but not the first.)

__The general rule.__ By {{ref:thm-selfinv}}, $\dfrac{ax+b}{cx+d}$ with $ad-bc\ne0$ is its own inverse exactly when $d=-a$, or when it is the identity. Here the coefficient of $x$ on top is $c$ and the constant below is $3$, so $d=-a$ gives $c=-3$ at once, and $f$ cannot be the identity because its denominator contains $x$. The graph of such a function is symmetric about $y=x$.`
    },
    "c-selfinv": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=\dfrac{3x+5}{x-3}$. Compute $f\bigl(f(2)\bigr)+f\bigl(f(0)\bigr)$.`,
      answer: "2",
      solution: String.raw`$f(2)=\tfrac{11}{-1}=-11$ and $f(-11)=\tfrac{-28}{-14}=2$; $f(0)=-\tfrac53$ and $f\left(-\tfrac53\right)=\tfrac{0}{-14/3}=0$. The sum is $2+0=2$. Both inputs came back: this $f$ undoes itself. Notice that the coefficient of $x$ on top, $3$, and the constant below, $-3$, are opposite.`
    },
    "c-meet": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=2x-3$. Find the $x$ with $f(x)=f^{-1}(x)$.`,
      answer: "3",
      solution: String.raw`$f^{-1}(x)=\tfrac{x+3}2$, and $2x-3=\tfrac{x+3}2$ gives $x=3$. Then $f(3)=3$: the two graphs cross at $(3,3)$, on the line $y=x$.`
    },
    "c-inverse-value": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x^3+2x+1$. Find $f^{-1}(4)$.`,
      answer: "1",
      solution: String.raw`Solve $x^3+2x+1=4$: $x=1$ works, and $f$ is increasing, so it is the only solution.`
    },
    "ex-columbus16": {
      kind: "example", slug: "2016-columbus-state-tournament-34",
      title: "An odd, increasing function in disguise",
      solution: String.raw`__The function.__ Let $h(t)=t^3+2016t$. The equations say $h(x-1)=-1$ and $h(y-1)=1$.

__Its properties.__ $h$ is increasing (a sum of increasing functions), so it is one-to-one; and $h$ is odd, so its inverse is odd.

Hence $x-1=h^{-1}(-1)=-h^{-1}(1)=-(y-1)$. So $x+y=2$, choice (B), without solving either cubic.`
    },
    "ex-meet": {
      kind: "example",
      title: "Solving f(x) = f⁻¹(x)",
      problem: String.raw`Let $f(x)=x^3+x-1$. Find every $x$ with $f(x)=f^{-1}(x)$.`,
      solution: String.raw`__The theorem applies.__ $f$ is increasing, so by the {{ref:thm-meet}} the solutions are the solutions of $f(x)=x$.

Here $x^3+x-1=x$ gives $x^3=1$, so $x=1$.

__Why this is a shortcut.__ The inverse of a cubic has no simple formula, and solving $f(x)=f^{-1}(x)$ directly would mean solving $f(f(x))=x$, an equation of degree $9$.`
    },
    "p-ahsme81": {
      kind: "practice", slug: "1981-ahsme-10",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Reflecting in $y=x$ swaps $x$ and $y$, so $K$ is $x=ay+b$, that is, $y=\tfrac1ax-\tfrac ba$, choice (E): the line $K$ is the graph of the inverse of $x\mapsto ax+b$.`
    },
    "p-columbus20": {
      kind: "practice", slug: "2020-columbus-state-tournament-24",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(f(x))=\dfrac{(a^2+bc)x+b(a+d)}{c(a+d)x+(bc+d^2)}$. For this to be $x$ we need $c(a+d)=0$ and $b(a+d)=0$, and since $bc\ne0$, $a+d=0$, choice (A). (Then the diagonal terms are both $a^2+bc$, and $f(f(x))=x$ indeed.)`
    },
    "p-decreasing": {
      kind: "practice",
      problem: String.raw`Let $f(x)=-x^3$. Find all $x$ with $f(x)=f^{-1}(x)$, and enter their sum of squares.`,
      answer: "2",
      solution: String.raw`$f^{-1}(x)=-\sqrt[3]x$. The equation $-x^3=-\sqrt[3]x$ gives $x^9=x$, so $x=0$ or $x^8=1$, that is, $x\in\{-1,0,1\}$, and all three satisfy it. The sum of squares is $2$. Only $x=0$ is a fixed point of $f$: the decreasing function meets its inverse at $(1,-1)$ and $(-1,1)$, off the line $y=x$, so the {{ref:thm-meet}} really needs "increasing".`
    },
    "p-pairing": {
      kind: "practice",
      hints: [String.raw`How are $f(x)$ and $f(1-x)$ related?`],
      problem: String.raw`Let $f(x)=\dfrac{9^x}{9^x+3}$. Compute $\displaystyle\sum_{k=1}^{99}f^{-1}\left(\frac k{100}\right)$.`,
      answer: "99/2",
      solution: String.raw`__A symmetry of $f$.__ $f(1-x)=\dfrac{9/9^x}{9/9^x+3}=\dfrac{3}{3+9^x}$, so $f(x)+f(1-x)=1$.

__The same symmetry for $f^{-1}$.__ $f$ is increasing with range $(0,1)$. If $f(a)=y$, then $f(1-a)=1-y$, so $f^{-1}(1-y)=1-f^{-1}(y)$.

__Pairing.__ The terms for $k$ and $100-k$ add to $1$, for $k=1,\dots,49$, and the middle term is $f^{-1}\left(\tfrac12\right)=\tfrac12$. The sum is $49+\tfrac12=\tfrac{99}2$.`
    },
    "pp-odd": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that if $f$ is odd and one-to-one, then $f^{-1}$ is odd. (A function is odd if its domain is symmetric about $0$ and $f(-x)=-f(x)$.)`,
      solution: String.raw`The domain of $f^{-1}$ is the range of $f$. If $y=f(x)$ is in the range, so is $-y=f(-x)$: the domain of $f^{-1}$ is symmetric. For such $y$, $f^{-1}(y)=x$, and $f(-x)=-y$ means $f^{-1}(-y)=-x=-f^{-1}(y)$.`
    },
    "r-ahsme83": {
      kind: "practice", slug: "1983-ahsme-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $u=x^2+1$: $x^4+5x^2+3=(u-1)^2+5(u-1)+3=u^2+3u-1$, so $f(u)=u^2+3u-1$. Then $f(x^2-1)=(x^2-1)^2+3(x^2-1)-1=x^4+x^2-3$, choice (B).`
    },
    "r-lehigh05": {
      kind: "practice", slug: "2005-lehigh-math-contest-20", variable: "x",
      answer: "27/(3+x)", prompt: "Enter $3f(x)$ as an expression in $x$.",
      solution: String.raw`With $u=3x$: $f(u)=\dfrac3{1+u/3}=\dfrac9{3+u}$. So $3f(x)=\dfrac{27}{3+x}$.`
    },
    "r-ahsme52": {
      kind: "practice", slug: "1952-ahsme-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(1)$ is undefined (division by $0$), so (C) is incorrect. The others hold: $f$ is its own inverse ((A) and (E)), $f(0)=-2$ and $f(-2)=0$.`
    },
    "r-iterate": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac{x+1}{1-x}$. Find $f^{[2026]}(2)$.`,
      answer: "-1/2",
      solution: String.raw`$f(2)=-3$, $f(-3)=-\tfrac12$, $f\left(-\tfrac12\right)=\tfrac13$, $f\left(\tfrac13\right)=2$: the values cycle with period $4$. (In general $f(f(x))=-\tfrac1x$ for $x\ne0,1$, so $f^{[4]}(x)=x$ for every $x$ other than $-1,0,1$, the points whose values reach $1$, where $f$ is undefined; the values from $2$ avoid them.) Since $2026=4\cdot506+2$, the answer is $f^{[2]}(2)=-\tfrac12$.`
    },
    "r-inv-comp": {
      kind: "practice",
      problem: String.raw`Let $f(x)=2x+1$ and $g(x)=x^3$. Find $(g\circ f)^{-1}(27)$.`,
      answer: "1",
      solution: String.raw`$(g\circ f)^{-1}=f^{-1}\circ g^{-1}$: $g^{-1}(27)=3$ and $f^{-1}(3)=1$. (Check: $g(f(1))=3^3=27$.)`
    },
    "r-log": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\log_3(x+2)-1$. Find $f^{-1}(1)$.`,
      answer: "7",
      solution: String.raw`Solve $\log_3(x+2)-1=1$: $x+2=9$, $x=7$.`
    },
    "r-domain": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac1{x-2}$. How many real numbers are excluded from the domain of $f\circ f$?`,
      answer: "2",
      solution: String.raw`$x$ must not be $2$, and $f(x)$ must not be $2$: $\tfrac1{x-2}=2$ at $x=\tfrac52$. So $2$ and $\tfrac52$ are excluded. The simplified formula $f(f(x))=\dfrac{x-2}{5-2x}$ shows only $\tfrac52$.`
    },
    "r-idempotent": {
      kind: "practice",
      hints: [String.raw`What must $f$ do to a number that is one of its own values?`],
      problem: String.raw`How many functions $f\colon\{1,2,3\}\to\{1,2,3\}$ satisfy $f\circ f=f$?`,
      answer: "10",
      solution: String.raw`$f(f(x))=f(x)$ says $f$ fixes every value it takes. So choose the range $S$, fix each element of $S$, and send each element outside $S$ anywhere in $S$. Ranges of size $1$, $2$, $3$ give $3\cdot1^2+3\cdot2^1+1=10$.`
    },
    "r-quad-inverse": {
      kind: "practice",
      problem: String.raw`Let $f(x)=x^2+2x-3$ for $x\le-1$. Find $f^{-1}(5)$.`,
      answer: "-4",
      solution: String.raw`$x^2+2x-3=5$ gives $(x+4)(x-2)=0$. On the branch $x\le-1$, the solution is $x=-4$. (Without the restriction, $2$ would also qualify, which is why the restriction is needed.)`
    },
    "r-oneone-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that if $f\circ f$ is one-to-one, then $f$ is one-to-one. Is the converse true?`,
      solution: String.raw`If $f(a)=f(b)$, then $f(f(a))=f(f(b))$, and since $f\circ f$ is one-to-one, $a=b$. The converse is true as well, by the {{ref:thm-oneone}} with $g=f$.`
    },
    "r-graph-sym": {
      kind: "practice",
      problem: String.raw`The graph of $y=\dfrac{2x+k}{x-2}$ is symmetric about the line $y=x$ for every $k$ but one. Find that exceptional $k$.`,
      answer: "-4",
      solution: String.raw`$\dfrac{ax+b}{cx+d}$ with $d=-a$ ($a=2$, $d=-2$) is its own inverse, so its graph is symmetric about $y=x$, provided $ad-bc=-4-k\ne0$ ({{ref:fig:r-graph-sym}}). For $k=-4$ the function is $\tfrac{2(x-2)}{x-2}=2$ (with $x\ne2$), a horizontal line, which is not symmetric about $y=x$.

{{fig:r-graph-sym}}`
    },
    "ch-hmmt14": {
      kind: "practice", slug: "2014-hmmt-february-algebra-4",
      hints: [String.raw`What are the two numbers $P(1)$ and $P(2)$ to the quadratic $P$?`],
      answer: "-3/2", prompt: "Enter $P(0)$.",
      solution: String.raw`__The roots.__ $P(P(1))=0$ says $P(1)$ is a root of $P$, and so is $P(2)$; they are different, so they are both roots: $P(1)+P(2)=-b$ and $P(1)P(2)=c$.

__Equations.__ $P(1)=1+b+c$ and $P(2)=4+2b+c$. The sum gives $5+3b+2c=-b$, so $c=-\tfrac{5+4b}2$. The product gives $(1+b+c)(4+2b+c)=c$; substituting $c$, $1+b+c=-\tfrac{3+2b}2$ and $4+2b+c=\tfrac32$, so $-\tfrac{3(3+2b)}4=-\tfrac{5+4b}2$, that is, $9+6b=10+8b$, $b=-\tfrac12$ and $c=-\tfrac32$.

__Check.__ $P(x)=x^2-\tfrac12x-\tfrac32$ has roots $\tfrac32$ and $-1$, and $P(1)=-1$, $P(2)=\tfrac32$: different, and both roots. So $P(0)=-\tfrac32$.`
    },
    "ch-amc10": {
      kind: "practice", slug: "2010-amc-12b-23",
      hints: [String.raw`About which line are the four zeros of $P\bigl(Q(x)\bigr)$ symmetric, and what does that say about $Q$?`, String.raw`At those four zeros, what values does $Q$ take, and how are they related to the roots of $P$?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The shapes.__ Write $P(x)=(x-h)^2+p$ and $Q(x)=(x-k)^2+q$, so $p$ and $q$ are the minimum values. $P(Q(x))=0$ means $Q(x)$ is a root of $P$. The four zeros of $P\circ Q$ are symmetric about $-19$, so $k=-19$, and $(x+19)^2$ takes the values $16$ and $4$ there: the roots of $P$ are $q+16$ and $q+4$. Likewise the zeros of $Q\circ P$ are symmetric about $-54$, so $h=-54$, and the roots of $Q$ are $p+25$ and $p+9$.

__Vieta.__ The roots of $P$ add to $2h=-108$: $2q+20=-108$, $q=-64$. The roots of $Q$ add to $2k=-38$: $2p+34=-38$, $p=-36$.

So $p+q=-100$, choice (A).`
    },
    "ch-aime97": {
      kind: "practice", slug: "1997-aime-12",
      hints: [String.raw`What does $f\bigl(f(x)\bigr)=x$ force about the coefficients?`, String.raw`Which number is missing from the domain of $f^{-1}$?`],
      answer: "58", prompt: "Enter the number.",
      solution: String.raw`__Self-inverse.__ $f(f(x))=x$ forces $d=-a$ by {{ref:thm-selfinv}}: $f$ is not the identity, since $b,c\ne0$. So $f(x)=\dfrac{ax+b}{cx-a}$.

__Fixed points.__ $f(x)=x$ means $cx^2-2ax-b=0$, whose roots are $19$ and $97$. So $\dfrac{2a}c=116$.

__The missing value.__ $f$ is one-to-one on its domain $x\ne\tfrac ac$, and $f$ is its own inverse, so the value $f$ does not take is the number excluded from the domain of $f^{-1}=f$: $\tfrac ac=58$. (Directly: $\dfrac{ax+b}{cx-a}=\dfrac ac$ would need $b=-\tfrac{a^2}c$, which makes $ad-bc=0$.)`
    },
    "ch-lehigh24": {
      kind: "practice", slug: "2024-lehigh-math-contest-26",
      hints: [String.raw`Since $g=f^{-1}$, what does $G\bigl(F(x)\bigr)=x$ say about $f(x)$ and $f(x+1)$?`],
      answer: "3+1/2^99", prompt: "Enter $f(100)$.",
      solution: String.raw`__The condition.__ $G(F(x))=g\bigl(2f(x+1)-3\bigr)=x$. Since $g=f^{-1}$, this says $2f(x+1)-3=f(x)$, that is, $f(x+1)=\dfrac{f(x)+3}2$.

__Iterate.__ $f(x+1)-3=\tfrac12\bigl(f(x)-3\bigr)$, so the distance from $3$ halves at each step: $f(n)-3=\dfrac{f(1)-3}{2^{n-1}}=\dfrac1{2^{n-1}}$.

So $f(100)=3+\dfrac1{2^{99}}$.`
    },
    "ch-pumac11": {
      kind: "practice", slug: "2011-pumac-division-a-algebra-5",
      hints: [String.raw`How many different functions can be built from $\frac1x$ and $1-x$?`],
      answer: "2", prompt: "Enter $N$.",
      solution: String.raw`__Only six functions.__ Composing $\tfrac1x$ and $1-x$ in every way gives just six functions: $x$, $\tfrac1x$, $1-x$, $\tfrac1{1-x}$, $\tfrac{x-1}x$, $\tfrac x{x-1}$. (Composing any of the six with $\tfrac1x$ or with $1-x$ gives one of the six again, as a short table confirms, so no new function ever appears.)

__Each returns to $x$ quickly.__ $\tfrac1x$, $1-x$ and $\tfrac x{x-1}$ are their own inverses, so $h^{(2)}$ is the identity for them on their domains. (Every number reached from $\pi$ is irrational, so none of these functions is ever applied at an excluded point $0$ or $1$.) For $\tfrac1{1-x}$ and $\tfrac{x-1}x$, $h^{(3)}$ is the identity ({{ref:ex-iterate}}). So for every $h$, $h^{(3)}(\pi)=\pi$ or $h^{(2)}(\pi)=\pi$ (or $h$ is the identity), and $N\le2$.

__Reaching 2.__ For $h(x)=\tfrac1{1-x}$: $h(\pi)=\pi$ would need $\pi^2-\pi+1=0$, which has no real roots, and $h^{(2)}(\pi)=\tfrac{\pi-1}\pi=\pi$ would need the same equation. So $\pi$, $h(\pi)$, $h^{(2)}(\pi)$ are distinct, and $N=2$.`
    },
    "ch-columbus19": {
      kind: "practice", slug: "2019-columbus-state-tournament-26",
      hints: [String.raw`What do the first few iterates $f^{[n]}(z)$ look like as fractions in $z$? Does one of them give back $z$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Iterate, using $\phi^2=\phi+1$.__ Each step replaces $z$ by $\tfrac1{\phi-z}$:
$$\begin{gathered}f^{[2]}(z)=\frac{\phi-z}{\phi^2-\phi z-1}=\frac{\phi-z}{\phi(1-z)},\\f^{[3]}(z)=\frac{\phi(1-z)}{\phi^2(1-z)-(\phi-z)}=\frac{\phi(1-z)}{1-\phi z},\end{gathered}$$
$$\begin{aligned}f^{[4]}(z)&=\frac{1-\phi z}{\phi(1-\phi z)-\phi(1-z)}\\&=\frac{1-\phi z}{\phi(1-\phi)z}=\phi-\frac1z,\end{aligned}$$
using $\phi(1-\phi)=\phi-\phi^2=-1$. Then $f^{[5]}(z)=\dfrac1{\phi-\left(\phi-\frac1z\right)}=z$: five steps return $z$ to itself, for every $z$ whose values never reach $\phi$, where $f$ is undefined. The excluded points are $\phi$ and the points that lead to it, $0\mapsto\tfrac1\phi\mapsto1\mapsto\phi$. The values from $2$ avoid them (none of the computed iterates at $2$ is $0$, $\tfrac1\phi$, $1$ or $\phi$).

Since $2019=5\cdot403+4$, $f^{[2019]}(2)=f^{[4]}(2)=\phi-\tfrac12=\dfrac{2\phi-1}2$, choice (C).`
    }
  },
  review: { title: "Review Problems", items: ["r-lehigh05", "p-ahsme74", "r-ahsme52", "r-log", "r-domain", "p-ahsme58", "r-inv-comp", "r-ahsme83", "r-quad-inverse", "p-columbus20", "r-iterate", "r-graph-sym", "r-idempotent", "r-oneone-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-lehigh24", "ch-pumac11", "ch-hmmt14", "ch-columbus19", "ch-amc10", "ch-aime97"] },
  marks: { hard: ["ch-aime97"] }
};
