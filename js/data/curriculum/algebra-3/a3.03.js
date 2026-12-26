// New curriculum, Algebra III, Chapter A3.3: Advanced Polynomial Structure and Root Problems
// (algebra-3/A3.3). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.3.md
// (batch plan: curriculum/batches/B2-four-subjects.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/a3_03.py (sympy, exact or high-precision); figures by figures/a3_03.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.3"] = {
  title: "Advanced Polynomial Structure and Root Problems",
  opening: { body: String.raw`The roots of $P(x)=x^3-x+1$ are $a,b,c$. What can you find out about them with one glance at the coefficients?

{{item:c-open}}

Now try to find
$$\frac1{a+1}+\frac1{b+1}+\frac1{c+1}.$$
A rational root would make the calculation easier, but neither $1$ nor $-1$ works. In fact that second failure is good news. What does $P(-1)$ tell us about the denominators?

There are two promising starts. One is to combine the fractions and look for symmetric expressions, as in Chapter A3.2. The other is to imagine a polynomial whose three roots are the three fractions. If you choose the second start, which coefficient would end the problem? Try carrying one route through before reading the comparison.

Throughout the chapter we shall have to decide what a polynomial records. A list of roots remembers repetitions. A list of distinct values forgets them. Even a complete list of values at a few inputs may leave some coefficients free. We shall use each of these distinctions to decide how much calculation a question needs.

The chapter starts from what Algebra II proved about polynomials: Vieta's formulas and power sums (A2.13.1), transformed roots (A2.13.2), interpolation (A2.13.3), division with remainder (A2.14.2) and complex roots (A2.20.1). Section A3.3.1 turns sums over roots into coefficients, and Section A3.3.2 detects repeated roots without derivatives. Sections A3.3.3 and A3.3.4 rebuild a polynomial from values and from remainders, and Section A3.3.5 solves identities between polynomials. Section A3.3.6 handles transformations that are not one-to-one, where a symmetric computation must be followed by a count of collisions. Section A3.3.7 (optional) locates real roots that cannot be found.

### What you need

- Vieta's formulas and Newton's identities (A2.13.1), and transformed roots (A2.13.2).
- A polynomial of degree at most $n$ is determined by its values at $n+1$ points (A2.13.3).
- Division with remainder (A2.14.2).
- The roots of a real polynomial that are not real come in conjugate pairs (A2.20.1).` },
  sections: {
    "A3.3.1": { body: String.raw`Two ideas turn questions about unknown roots into questions about known coefficients.

__Transform the roots.__ If a quantity is a sum or product over the roots of the same expression $g(r)$, find the polynomial whose roots are the numbers $g(r)$; the quantity is then a coefficient.

:::theorem thm-transform | Polynomials with transformed roots | ; root transformations
Let $P(x)=\prod_{i=1}^n(x-r_i)$. Then
- $P(x-h)$ has roots $r_i+h$;
- $x^nP(1/x)=\prod(1-r_ix)$ has roots $\frac1{r_i}$ for the nonzero $r_i$; its degree is $n$ minus the number of $r_i$ equal to $0$;
- $(-1)^nP(\sqrt x)P(-\sqrt x)$ is a polynomial in $x$ with roots $r_i^2$;
- more generally, for $h(y)=\frac{\alpha y+\beta}{\gamma y+\delta}$ with $\alpha\delta-\beta\gamma\ne0$, the polynomial $Q(y)=(\gamma y+\delta)^nP\bigl(h(y)\bigr)$ has as roots exactly the numbers $y$ with $h(y)=r_i$, one for each $r_i$ other than $\frac\alpha\gamma$, the one value $h$ never takes (when $\gamma\ne0$); its degree is $n$ minus the number of $r_i$ equal to $\frac\alpha\gamma$.
:::

Each part is a substitution: $y$ is a root of the new polynomial exactly when the corresponding $x$ is a root of $P$. For the squares, $P(\sqrt x)P(-\sqrt x)=\prod(\sqrt x-r_i)(-\sqrt x-r_i)=\prod(r_i^2-x)$, which is $(-1)^n\prod(x-r_i^2)$; it is a polynomial in $x$ because it is unchanged when $\sqrt x$ is replaced by $-\sqrt x$. For the general case, $Q(y)=\prod_i\bigl((\alpha-r_i\gamma)y+(\beta-r_i\delta)\bigr)$. A factor with $r_i\ne\frac\alpha\gamma$ is linear and vanishes exactly at the $y$ with $h(y)=r_i$. A factor with $r_i=\frac\alpha\gamma$ is the nonzero constant $\beta-r_i\delta$ (it is zero only if $\alpha\delta=\beta\gamma$), so it contributes no root and lowers the degree.

__Restrictions.__ The theorem says exactly which roots survive, and the practical check is the degree. Clearing denominators never __adds__ a root in these cases. At the pole $y=-\frac\delta\gamma$, every factor is $\beta-\frac{\alpha\delta}\gamma\ne0$, so $Q$ does not vanish there. But clearing denominators can __lose__ roots: an $r_i$ that $h$ cannot reach (for $y=\frac1x$, the root $r_i=0$) simply disappears. So if the new polynomial has degree less than $n$, some $r_i$ was excluded, and a sum over "all the $g(r_i)$" is not defined for it. Other substitutions behave differently. Squaring to remove a radical, as in Section A3.3.6, __can__ add roots: the new equation also holds where the radical takes its other sign. Then the extra roots must be identified and set aside.

{{item:ex-hmmt09}}

### Reciprocals of distances to the roots

Sums such as $\sum\frac1{r-r_i}$ are frequent enough to deserve a shortcut. Write $P(r+t)$ as a polynomial in $t$. Its lowest coefficients already contain the answer.

:::theorem thm-recip | Reciprocal sums over the roots | ; sum of reciprocals of $r-r_i$
Let $P$ have degree $n\ge2$ and roots $r_1,\dots,r_n$, let $r$ be none of them, and write $P(r+t)=c_0+c_1t+c_2t^2+\cdots$. Then
$$\begin{aligned}\sum_{i=1}^n\frac1{r-r_i}&=\frac{c_1}{c_0},\\\sum_{i=1}^n\frac1{(r-r_i)^2}&=\left(\frac{c_1}{c_0}\right)^2-\frac{2c_2}{c_0}.\end{aligned}$$
:::

__Proof.__ If $a$ is the leading coefficient of $P$, then $P(r+t)=a\prod_i\bigl(t+(r-r_i)\bigr)$. So $c_0$ is $a$ times the product of all the numbers $d_i=r-r_i$, $c_1$ is $a$ times the sum of the products that leave out one of them, and $c_2$ is $a$ times the sum of those that leave out two. Dividing by $c_0$ gives
$$\frac{c_1}{c_0}=\sum_i\frac1{d_i}\quad\text{and}\quad\frac{c_2}{c_0}=\sum_{i<j}\frac1{d_id_j}.$$
The sum of the squares of the $\frac1{d_i}$ is the square of their sum minus twice the sum of their products in pairs. $\square$

Watch the sign: the denominators are $r-r_i$, not $r_i-r$. In {{ref:ex-hmmt09}}, $r=-1$ and $P(-1+t)=1+2t-3t^2+t^3$, so $\sum\frac1{-1-r_i}=2$, and the requested sum is $-2$, as before. (Students who know derivatives will recognize $\frac{c_1}{c_0}=\frac{P'(r)}{P(r)}$; nothing here needs it.)

{{item:ex-recip}}

### Power sums

__Power sums obey a recurrence.__ Section A2.13.1 proved Newton's identities; here they are again in the coefficient form this chapter uses, with a short proof. Each root satisfies the polynomial equation, so its powers satisfy a linear recurrence; adding over the roots gives one for the power sums $p_k=\sum r_i^k$.

:::theorem thm-newton | Newton's identities | power-sum recurrence
Let $P(x)=x^n+c_1x^{n-1}+\dots+c_n$ have roots $r_1,\dots,r_n$, and let $p_k=r_1^k+\dots+r_n^k$ (so $p_0=n$). Then for $k\ge n$,
$$p_k+c_1p_{k-1}+c_2p_{k-2}+\dots+c_np_{k-n}=0,$$
and for $1\le k\le n$, $\;p_k+c_1p_{k-1}+\dots+c_{k-1}p_1+kc_k=0$.
:::

__The case $k\ge n$.__ Multiply $P(r_i)=0$ by $r_i^{k-n}$ and add over $i$.

__Every $k\ge1$, by matching terms.__ By Vieta, $c_j=(-1)^je_j$, where $e_j$ is the sum of all products of $j$ different roots ($e_0=1$, and $e_j=0$ for $j>n$). So both statements say
$$\sum_{j=0}^{m}(-1)^je_jp_{k-j}=0,$$
where $m=\min(k,n)$, and the term $j=k$ (if $k\le n$) is $(-1)^kke_k$.
Write a product $e_jp_{k-j}$ as a sum of terms, one for each set $S$ of $j$ indices and each index $i$: the term is $r_i^{\,k-j}\prod_{s\in S}r_s$. Split the terms into two kinds.
- $A_j$: the sum of the terms with $i\notin S$.
- $B_j$: the sum of the terms with $i\in S$.

A term of kind $B_j$, with $i\in S$, equals $r_i^{\,k-(j-1)}\prod_{s\in S\setminus\{i\}}r_s$, which is a term of kind $A_{j-1}$, and removing or adding $i$ matches the two kinds one to one. So $B_j=A_{j-1}$, and $e_jp_{k-j}=A_j+A_{j-1}$ for $1\le j<k$, while $p_k=A_0$.
- If $k>n$, the same holds up to $j=n$, and $A_n=0$ (no index lies outside a set of all $n$).
- If $k\le n$, the last term is special. $e_kp_0=ne_k$ counts each product of $k$ roots $n$ times, but only the $k$ choices with $i\in S$ are terms of kind $B_k=A_{k-1}$. That is why the identity has $ke_k$, which equals $A_{k-1}$, and not $ne_k$.

In both cases the alternating sum telescopes: $\sum_j(-1)^j(A_j+A_{j-1})$ leaves only the last $A$, and that one cancels, either because $A_n=0$ or against the final term $(-1)^kke_k=(-1)^kA_{k-1}$. So the sum is $0$. For a cubic: $p_1=-c_1$, $p_2=c_1^2-2c_2$, $p_3=-c_1p_2-c_2p_1-3c_3$. The usual slip is to use the $k\ge n$ form below its range: for $k<n$ the last term is $kc_k$, not $c_kp_0=nc_k$. For a cubic the two agree at $k=3$, which hides the difference; for a quartic, $p_3=-c_1p_2-c_2p_1-3c_3$, not $-4c_3$.

{{item:ex-aime96}}

Which power sum first needs the constant coefficient? For $k<n$ it never appears. At $k=n$ the multiplier of $c_n$ is $p_0=n$. At $k=n+1$ that multiplier is $p_1$, which can even vanish. For $x^3-1$, for instance, $p_3=3$ but $p_4=p_1=0$.

__What did the transformation lose?__ The degree test in {{ref:thm-transform}} and the power sums answer different questions. A missing input can lower the degree. Two inputs producing the same output still contribute twice to a power sum. Try separating the two effects here.

{{item:lost}}

### When structure is not enough

Vieta's formulas give the __symmetric__ functions of the roots: those unchanged by every permutation of them. Before using them, check that the requested quantity is one.

{{item:c-contrast}}

### Practice

{{item:p-amc21}}

{{item:p-smt11}}

{{item:p-amc19}}

{{item:p-amc24}}

{{item:p-omega}}

{{item:p-hmmt03}}

{{item:p-smt18}}` },
    "A3.3.2": { body: String.raw`A root $r$ of $P$ has __multiplicity__ $m$ if $(x-r)^m$ divides $P$ but $(x-r)^{m+1}$ does not. Repeated roots are where the number of distinct roots changes as a parameter moves, and the parity of the multiplicity decides what the graph does at a real root.

:::theorem thm-parity | Crossing and touching | ; odd and even multiplicity
Let $r$ be a real root of multiplicity $m$ of a polynomial $P$ with real coefficients. If $m$ is odd, $P$ changes sign at $r$: the graph crosses the axis. If $m$ is even, $P$ has the same sign on both sides of $r$, close to $r$: the graph touches the axis without crossing.
:::

Write $P(x)=(x-r)^mS(x)$ with $S(r)\ne0$. A polynomial is continuous, so $S$ keeps the sign of $S(r)$ on some interval around $r$. On that interval the sign of $P$ is the sign of $S(r)$ times the sign of $(x-r)^m$. That factor changes sign at $r$ when $m$ is odd and is positive on both sides when $m$ is even.

So "repeated root" and "touching" are not the same. A double root touches ({{ref:fig:touch}}). A triple root, such as $0$ for $x^3$, crosses, flattening as it goes through. A simple root always crosses.

{{fig:touch}}

:::theorem thm-double | Detecting a repeated root | ; double root by comparing coefficients
$r$ is a root of multiplicity at least $2$ of $P$ exactly when $P(x)=(x-r)^2S(x)$ for a polynomial $S$. Equivalently, writing $P(x)=(x-r)Q(x)$, both $P(r)=0$ and $Q(r)=0$.
:::

The equivalence is the factor theorem applied twice. In practice the cleanest route is to write $P=(x-r)^2S$ with unknown $r$ and unknown coefficients of $S$, and compare coefficients. (Students who know derivatives may use $P(r)=P'(r)=0$, which says the same thing, since $P'(r)=Q(r)$; nothing here needs it.)

{{item:ex-cmimc20}}

{{item:c-mult}}

### Maxima of polynomials

If a nonconstant polynomial reaches its largest value $M$ at an interior point $x=a$, then $P(x)-M\le0$ near $a$ with equality at $a$, so $a$ is a root of $P-M$ of even multiplicity.

At an endpoint the conclusion can fail. On $[0,1]$, $P(x)=x^2$ has maximum $1$, yet $P(x)-1=(x-1)(x+1)$ has a simple root there. The sign on the excluded side is irrelevant.

{{item:ex-smt12}}

__When equality has two explanations.__ On $0\le x\le2$ the polynomial $x(x-1)^2$ has minimum zero. At $1$ the excess over the minimum has a double root. At $0$ it has a simple root. Dividing by $x$ is safe for deciding the sign in the interior and would erase one equality case in a solution of the original problem.

{{item:contact}}

### Practice

{{item:p-ahsme80}}

{{item:p-own-k}}

{{item:p-pumac21}}` },
    "A3.3.3": { body: String.raw`A polynomial of degree at most $n$ is pinned down by its values at $n+1$ points. Two consequences carry most problems: an unknown polynomial can be rebuilt from values, and the difference of two candidates is a polynomial with many known roots.

:::theorem thm-interp | Lagrange interpolation | = Lagrange interpolation
Given distinct $x_0,\dots,x_n$ and any $y_0,\dots,y_n$, there is exactly one polynomial $P$ of degree at most $n$ with $P(x_i)=y_i$ for every $i$, namely
$$P(x)=\sum_{i=0}^ny_i\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}.$$
:::

Each product is $1$ at $x_i$ and $0$ at the other nodes, so the sum takes the right values. If $P$ and $\tilde P$ both work, $P-\tilde P$ has degree at most $n$ and $n+1$ roots, so it is the zero polynomial.

In contests the formula is rarely evaluated. The useful move is the second half of the proof, already met in Section A2.13.3: __build a polynomial that vanishes at the nodes__. If $P(m)=y_m$ for many $m$ and the $y_m$ follow a pattern $g(m)$, look at $Q(x)=P(x)-g(x)$ or a variant that is a polynomial, write $Q$ as a constant times $\prod(x-m)$, and find the constant from one more fact.

An extra value tests the data. A quadratic taking $1,2,5$ at $0,1,2$ must equal $x^2+1$. A report of $11$ at $3$ contradicts the degree bound. Adding a cubic term could fit the report but would change the question.

{{item:ex-duke10}}

### Finite differences

For equally spaced arguments, take differences: $\Delta f(x)=f(x+1)-f(x)$, and $\Delta^{j+1}f=\Delta(\Delta^jf)$.

:::theorem thm-diff | Differences of a polynomial | ; finite differences
Let $f$ be a polynomial of degree $d\ge1$ with leading coefficient $a$, and use step $1$. Then $\Delta f$ is a polynomial of degree $d-1$ with leading coefficient $da$. So $\Delta^df$ is the constant $d!\,a\ne0$, and every higher difference is $0$. Conversely, if a sequence $u_1,u_2,\dots$ has $\Delta^{d+1}u_n=0$ for all $n$, then
$$u_n=\sum_{j=0}^d\binom{n-1}j\Delta^ju_1,$$
a polynomial in $n$ of degree at most $d$, of degree exactly $d$ when the constant $\Delta^du$ is not $0$.
:::

__The hypotheses matter.__ The statement is about a polynomial evaluated at points spaced $1$ apart; the identities hold for every real $x$. With step $h$, $f(x+h)-f(x)$ has leading coefficient $dah$, and the $d$-th differences are $d!\,ah^d$. With unequal spacing the differences of a polynomial need not be constant at any step. A constant polynomial ($d=0$) has $\Delta f=0$, not a polynomial "of degree $-1$". The converse needs differences that vanish at __every__ $n$, not only at the computed ones: finitely many values are matched by many sequences.

__Why it holds.__ $\Delta x^d=(x+1)^d-x^d=dx^{d-1}+\dots$ by the binomial theorem, and lower-degree terms of $f$ contribute only lower degrees; repeat $d$ times. For the converse, argue by induction on $n$, for all sequences at once. The case $n=1$ is clear. If the formula holds at $n$ for $u$ and for $\Delta u$ (which satisfies $\Delta^d(\Delta u)=0$), then
$$\begin{aligned}u_{n+1}&=u_n+\Delta u_n\\&=\sum_j\binom{n-1}j\Delta^ju_1+\sum_j\binom{n-1}j\Delta^{j+1}u_1\\&=\sum_j\left[\binom{n-1}j+\binom{n-1}{j-1}\right]\Delta^ju_1\\&=\sum_j\binom nj\Delta^ju_1\end{aligned}$$
by Pascal's rule. Each $\binom{n-1}j$ is a polynomial in $n$ of degree $j$.

{{item:c-diff}}

{{item:ex-aime89}}

__A spare measurement.__ Three values determine a polynomial of degree at most two. A fourth value has a different job. One can interpolate the first three, then substitute the fourth input. At equally spaced points there is a faster test. The second differences must agree, and this is sufficient because the quadratic through the first three predicts the unique next entry with that property.

{{item:spare}}

### Practice

{{item:p-amc14}}

{{item:p-bmt18}}

{{item:p-lehigh08}}` },
    "A3.3.4": { body: String.raw`Polynomials can be reduced modulo a polynomial just as integers are reduced modulo an integer: $A\equiv B\pmod D$ means $D$ divides $A-B$. Every $A$ is congruent to exactly one remainder of degree less than $\deg D$.

:::theorem thm-rem | Remainders from roots | the remainder theorem
Let $D$ have degree $k\ge1$ and $k$ __distinct__ roots $d_1,\dots,d_k$, complex roots included; that is, $D$ has no repeated root. Then the remainder of $A$ on division by $D$ is the unique polynomial $R$ of degree less than $k$ with $R(d_i)=A(d_i)$ for every $i$. In particular $D$ divides $A$ exactly when $A(d_i)=0$ for every $i$.
:::

$A=DQ+R$ with $\deg R<k$ gives $A(d_i)=R(d_i)$, and {{ref:thm-interp}} says only one polynomial of degree less than $k$ takes $k$ given values at $k$ distinct points. If every $A(d_i)=0$, that polynomial is $0$, so $D\mid A$.

__When the conditions fail.__ The count of distinct roots must equal the degree of $D$, and the roots must be all of $D$'s roots, complex ones included.
- If $D$ has a repeated root, it has fewer than $k$ distinct roots, and the values there do not determine a remainder of degree less than $k$. For example, $(x-1)^2$ does not divide $x^2-1$, although both vanish at $1$. A repeated factor needs the repeated-root test of {{ref:thm-double}} or the expansion used in {{ref:r-rem2}}.
- If only the real roots are used, information is lost when $D$ has nonreal roots. The divisor $x^2+x+1$ has no real roots at all.

Two ways to compute remainders follow:

- __Evaluate at the roots__ of the divisor, even complex ones. For $x^2+x+1$ the roots are the primitive cube roots of unity $\omega$, with $\omega^3=1$.
- __Reduce powers directly__ using the divisor as a rule: modulo $x^2+x+1$, $x^3\equiv1$; modulo $x^2-x-1$, $x^2\equiv x+1$.

{{item:ex-amc21b}}

{{item:c-rem}}

### The Chinese remainder theorem for polynomials

Remainders modulo two coprime polynomials determine the remainder modulo their product, exactly as for integers (N2.1), and the solution is built the same way: by substitution.

Why does substitution always succeed? Suppose we want remainders $A,B$ modulo $F,G$. Divide successively as for integers. Each remainder is a polynomial combination of $F,G$ by subtraction, and degrees decrease until the last nonzero remainder divides both by back substitution. For coprime factors this is a nonzero constant. Divide through to get $UF+VG=1$.

Now $AVG+BUF$ has the desired remainders. Reduce modulo $FG$ to lower the degree. Any difference $H$ between two solutions is divisible by both factors. In $H=HUF+HVG$ each term is then divisible by $FG$, proving uniqueness below its degree.

{{item:ex-amc22}}

__When two conditions belong at one point.__ A value at $2$ gives the constant term in powers of $x-2$. The remainder on division by $(x-2)^2$ gives one more coefficient. Evaluating twice at $2$ would simply repeat the first condition.

{{item:repeat}}

Subtract two proposed answers in the last example. The difference must have a double zero at $2$ and a zero at $-1$. Counting multiplicities already exceeds the degree allowed. This is the uniqueness part of the polynomial Chinese remainder theorem in a form we can see without constructing the inverse factors.

### Practice

{{item:p-smt20}}

{{item:p-pumac08}}

{{item:p-amc22a}}

{{item:p-amc17}}` },
    "A3.3.5": { body: String.raw`An identity between polynomials, true for all $x$, can be used in three ways: plug in well-chosen values, compare degrees and leading coefficients, or compare all coefficients. Behind all three is one fact.

:::theorem thm-zero | Polynomials with too many roots | the identity principle
A polynomial of degree at most $n$ with more than $n$ roots is the zero polynomial. Hence two polynomials that agree at infinitely many points (or at more points than their degrees) are identical, coefficient by coefficient.
:::

A nonzero polynomial of degree $d$ factors as $(x-r_1)\cdots(x-r_k)S(x)$ with $k\le d$ roots split off, so it has at most $d$ roots.

The usual order of attack on an identity such as $P(P(x))=\dots$:

1. __Degrees.__ Compare the degrees of both sides to find $\deg P$.
2. __Leading coefficients.__ Compare them to find the leading coefficient.
3. __Values or coefficients.__ Plug in roots of factors, or compare the remaining coefficients.
4. __Check.__ Every candidate must be substituted back; the steps above are necessary conditions only.

{{item:ex-cmimc17}}

{{item:c-zero}}

### The freedom in a shift

For $P(x+1)-P(x)=2x+1$, the degree drop in Section A3.3.3 forces a quadratic. Subtract $x^2$ and the difference becomes zero. The residual polynomial is constant, since a positive degree would give a nonzero difference. Thus every $x^2+C$ works. For arbitrary real functions we can add any function of period one, such as $\cos(2\pi x)$. Conversely subtracting $x^2$ forces exactly that periodicity.

{{item:period}}

A useful way to see the freedom is to choose one value on each progression $t+\mathbb Z$ for $0\le t<1$. The shift equation then determines the values both forwards and backwards. A polynomial ties all these choices together. An arbitrary function can make them separately.

### Practice

{{item:p-ahsme87}}

{{item:p-amc23}}

{{item:p-hmmt23}}` },
    "A3.3.6": { body: String.raw`This section collects the transformations that are not shifts or reciprocals: polynomials whose roots are radicals, polynomials equal to their own reversal, and transformations such as $r\mapsto\pm\sqrt r$ that are not one-to-one.

### Minimal polynomials of radicals

To find a polynomial with rational (or integer) coefficients having $\alpha=\sqrt a+\sqrt b$ as a root, square to remove one radical at a time: $\alpha^2=a+b+2\sqrt{ab}$, so $(\alpha^2-a-b)^2=4ab$. The same computation, run backward, expresses $\sqrt a$ as a polynomial in $\alpha$.

Squaring produces __a__ polynomial with root $\alpha$. It is the polynomial of least degree only if no polynomial of smaller degree with rational coefficients has $\alpha$ as a root. That has to be shown, and squaring can add roots (here the other sign choices $\pm\sqrt a\pm\sqrt b$). The tool is the following fact.

:::lemma lem-indep | Square roots of two primes | ; independence of 1, √p, √q, √(pq)
Let $p$ and $q$ be different primes. If $u+v\sqrt p+w\sqrt q+t\sqrt{pq}=0$ with $u,v,w,t$ rational, then $u=v=w=t=0$.
:::

__First, $\sqrt q$ is not of the form $c+e\sqrt p$ with $c,e$ rational.__ Squaring $\sqrt q=c+e\sqrt p$ gives $q=c^2+pe^2+2ce\sqrt p$. Since $\sqrt p$ is irrational, $ce=0$. Then either $q=c^2$ or $q=pe^2$, and neither is possible: $q$ is not a rational square, and neither is $pq=(pe)^2$.

__Now the lemma.__ Rewrite the relation as $u+v\sqrt p=-\sqrt q\,(w+t\sqrt p)$. If $w+t\sqrt p\ne0$, dividing would write $\sqrt q$ in the form $c+e\sqrt p$ (rationalize the denominator), which was just ruled out. So $w+t\sqrt p=0$, which gives $w=t=0$ because $\sqrt p$ is irrational. Then $u+v\sqrt p=0$ gives $u=v=0$.

__How it is used.__ Write the powers $1,\alpha,\alpha^2,\alpha^3$ in terms of $1,\sqrt p,\sqrt q,\sqrt{pq}$. A rational polynomial of degree at most $3$ that vanishes at $\alpha$ then gives a relation, and the lemma forces all its coefficients to be $0$. So $\alpha$ is a root of no nonzero rational polynomial of degree below $4$. Two consequences follow:
- the quartic found by squaring is the monic polynomial of least degree with root $\alpha$, and it is the only one, since two of them would differ by a polynomial of degree at most $3$ vanishing at $\alpha$;
- two polynomials of degree at most $3$ that agree at $\alpha$ are equal.

{{item:ex-pumac09}}

### Palindromic polynomials

If the coefficients read the same forward and backward, $x^nP(1/x)=P(x)$, and the roots come in pairs $r,\frac1r$. For even degree $2m$, dividing by $x^m$ and setting $y=x+\frac1x$ halves the degree, since $x^2+\frac1{x^2}=y^2-2$, $x^3+\frac1{x^3}=y^3-3y$, and so on.

{{item:c-pal}}

### Transformations that are not one-to-one

If $\alpha^2,\beta^2,\gamma^2$ are given, each of $\alpha,\beta,\gamma$ is determined only up to sign, and a quantity like $\alpha+\beta+\gamma$ takes several values. Counting how many requires the symmetric functions of the square roots, and then an argument about when two of the values coincide: a symmetric computation tells you what is forced, and a separate check shows that the forced case really happens.

For example, squaring the roots of $(x-1)(x+1)(x-2)$ produces $(y-1)^2(y-4)$ if each input contributes once. Recording distinct images gives $(y-1)(y-4)$. On positive inputs only, the distinct images stay the same, but $1$ loses a preimage.

__Predict a collision.__ Suppose $\alpha,\beta,\gamma$ are positive and distinct. Two different sign choices give the same sum only if, after subtracting and dividing by two, a nonempty signed subsum vanishes. A one-term cancellation would require a zero. A two-term cancellation would require equal entries. Thus one entry must be the sum of the other two. Conversely this condition gives two representations of zero. This argument also explains why removing a positivity or distinctness hypothesis requires another look.

{{item:collide}}

The contest question below permits complex square roots. The argument using an ordering of positive entries no longer applies. One symmetry does survive. Negating every sign pairs each nonzero output with its negative.

{{item:ex-aime26}}

### Practice

{{item:p-umd97}}

{{item:p-duke17}}

{{item:p-hmmt08}}

{{item:p-aime05}}` },
    "A3.3.7": { body: String.raw`A polynomial is continuous because sums and products preserve continuity. We use the intermediate value property here. On a closed interval a continuous real function takes every value between its endpoint values. Locating real roots without finding them uses three facts about polynomials with real coefficients.

- __Sign changes.__ If $P(a)$ and $P(b)$ have opposite signs, $P$ has a root between $a$ and $b$ (a polynomial's graph is unbroken). It may have three, or five.
- __Degree.__ A polynomial of degree $n$ has at most $n$ real roots, and odd degree forces at least one.
- __Multiplicity.__ A root of even multiplicity produces no sign change ({{ref:thm-parity}}), so the sign test can miss it.

Combining the first two often gives an exact count: if a cubic changes sign three times, it has exactly three real roots.

{{fig:cubic-lines}}

{{item:c-lines}}

__Spend the degree carefully.__ Suppose a monic quintic changes sign across each of three disjoint intervals and has a known double root outside them. Each sign change uses at least one root of odd multiplicity. Even the smallest possible total multiplicity is now five. We can conclude that the double root is exactly double, each interval contains one simple root, and no nonreal pair is left. Without the double root, two units of degree would remain unaccounted for.

{{item:budget}}

### Comparing roots of two polynomials

First isolate a single root of $g$ in an interval with opposite endpoint signs. For a root $r$ of $f$ inside that interval, evaluate $g(r)$. Unless it vanishes, the endpoint with the opposite sign and $r$ now bracket the root of $g$.

{{item:ex-amc18}}

### Practice

{{item:p-amc21f}}

{{item:p-own-roots}}

{{item:p-bmt14}}` },
  },
  close: { body: String.raw`### What this chapter established

A symmetric quantity of the roots is a function of the coefficients: transform the roots ({{ref:thm-transform}}), expand around a point for sums of reciprocals ({{ref:thm-recip}}), or use the power-sum recurrence ({{ref:thm-newton}}). A repeated root shows up when the polynomial is written as $(x-r)^2S$ ({{ref:thm-double}}). Values at $n+1$ points determine a polynomial of degree $n$, and a polynomial vanishing at the nodes is a multiple of $\prod(x-x_i)$ ({{ref:thm-interp}}); differences of degree $d$ are constant at the $d$-th step ({{ref:thm-diff}}). Remainders are read off from the divisor's roots ({{ref:thm-rem}}), and too many roots force the zero polynomial ({{ref:thm-zero}}). Real roots are located by sign changes, degree and multiplicity.

### Signals to look for

- A sum or product over roots of one expression: transform the roots.
- A sum of $\frac1{r-r_i}$: the two lowest coefficients of $P(r+t)$.
- Powers of the roots: Newton; check whether the quantity is symmetric first.
- A polynomial known at many points: subtract the pattern and factor out the nodes.
- High powers, or "divisible by": remainders, using the divisor's roots.
- An identity in $x$: degrees, then leading coefficients, then values; check every candidate.
- Roots known only up to sign or another many-to-one map: the symmetric part, then a collision or existence argument.
- How many real roots: sign changes plus degree; beware even multiplicities.

### Where this goes next

Chapter A3.4 bounds polynomial values by inequalities. Chapter A3.9 develops roots of unity as filters, and Chapter A3.10 asks which measurements determine a polynomial statistic.

### Reference cards

- [[newtons-sums]] Power sums of the roots from the coefficients.
- [[root-transformations]] The polynomial whose roots are a function of the old roots.
- [[lagrange-interpolation]] Rebuilding a polynomial from its values.
- [[finite-differences]] Differences of polynomial values, constant at the last step.
- [[factor-remainder-theorem]] Remainders read off from the divisor's roots.
- [[palindromic-polynomials]] Polynomials equal to their reversal, through $y=x+\frac1x$.` },
  items: {
    "ex-recip": {
      kind: "example", 
      title: "Two sums from one expansion",
      problem: String.raw`Let $a,b,c$ be the roots of $P(x)=x^3-4x+1$. Find $\dfrac1{2-a}+\dfrac1{2-b}+\dfrac1{2-c}$ and $\dfrac1{(2-a)^2}+\dfrac1{(2-b)^2}+\dfrac1{(2-c)^2}$.`,
      solution: String.raw`Expand around $2$:
$$\begin{aligned}P(2+t)&=(2+t)^3-4(2+t)+1\\&=1+8t+6t^2+t^3.\end{aligned}$$
By {{ref:thm-recip}} the first sum is $\frac81=8$, and the second is $8^2-\frac{2\cdot6}1=52$.

The numbers are plausible. $P(2)=1$ is small because a root, about $1.86$, lies close to $2$. Its reciprocal distance is about $7.2$ and contributes most of each sum.`
    },
    "p-omega": {
      kind: "practice", answer: "\\frac{80}{31}", prompt: "Enter an exact value.",
      title: "Around the unit circle",
      problem: String.raw`Let $z_1,z_2,z_3,z_4,z_5$ be the five complex solutions of $z^5=1$. Find $\dfrac1{2-z_1}+\dfrac1{2-z_2}+\dots+\dfrac1{2-z_5}$.`,
      solution: String.raw`With $P(z)=z^5-1$ we get $P(2+t)=31+80t+\cdots$, since $2^5-1=31$ and the coefficient of $t$ in $(2+t)^5$ is $5\cdot2^4=80$. By {{ref:thm-recip}} the sum is $\frac{80}{31}$.`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-algebra-10", answer: "3027", prompt: "Enter a number.",
      solution: String.raw`Here $r=1$. By the binomial theorem $(1+t)^k=1+kt+\cdots$, so
$$\begin{aligned}P(1+t)&=(2018-1345)\\&\quad+(1+2+\dots+2018)\,t+\cdots.\end{aligned}$$
So $c_0=673$ and $c_1=\frac{2018\cdot2019}2=1009\cdot2019$. By {{ref:thm-recip}} the sum is $\frac{c_1}{c_0}$, and since $2019=3\cdot673$ it equals $3\cdot1009=3027$.`
    },
    "m-repeat": {
      kind: "practice",
      title: "A remainder at a repeated node",
      problem: String.raw`A polynomial $P$ of degree at most two vanishes at $-1$ and leaves remainder $1+2(x-1)$ modulo $(x-1)^2$. Find $P(0)$.`,
      answer: "-1/4",
      solution: String.raw`Write $P=1+2(x-1)+c(x-1)^2$. At $-1$ this gives $-3+4c=0$, so $c=\frac34$ and $P(0)=1-2+\frac34=\boxed{-\frac14}$. This $P$ has degree two, vanishes at $-1$, and its remainder modulo $(x-1)^2$ is $1+2(x-1)$ by construction, so it meets both conditions.`,
    },
    "m-freedom": {
      kind: "practice",
      title: "A value is not a remainder",
      proof: true,
      problem: String.raw`In the last problem, replace the remainder modulo $(x-1)^2$ by the single value $P(1)=1$. If we know only $P(1)=1$, $P(-1)=0$ and $\deg P\le2$, can we still recover $P(0)$? Justify your answer.`,
      solution: String.raw`No. Both $\frac{x+1}2$ and $\frac{x+1}2+x^2-1$ have degree at most two and take the values $1$ at $1$ and $0$ at $-1$, but their values at $0$ are $\frac12$ and $-\frac12$. In general any two solutions differ by a polynomial of degree at most two vanishing at $1$ and $-1$, that is, by a multiple of $x^2-1$, and every such multiple can be added. The remainder modulo $(x-1)^2$ fixed two coefficients in powers of $x-1$; the value $P(1)$ fixes only the first, so one coefficient is left free.`,
    },
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Let $a,b,c$ be the roots of $x^3-x+1$. Find $ab+bc+ca$.`,
      answer: "-1",
      solution: String.raw`By Vieta's formulas for $x^3+0x^2-x+1$: $a+b+c=0$, $ab+bc+ca=-1$, $abc=-1$.`,
    },
    "ex-hmmt09": {
      kind: "example",
      slug: "2009-hmmt-february-algebra-5",
      title: "The opening question",
      solution: String.raw`__The quantity is a sum over roots of $\tfrac1{r+1}$.__ So find the polynomial whose roots are $y=\tfrac1{r+1}$, that is, $r=\tfrac1y-1$.

__Substitute.__ $\left(\tfrac1y-1\right)^3-\left(\tfrac1y-1\right)+1=0$. Multiply by $y^3$:
$$\begin{gathered}(1-y)^3-y^2(1-y)+y^3=0,\\\text{that is}\quad y^3+2y^2-3y+1=0.\end{gathered}$$

__Read off the sum.__ The three values $\tfrac1{a+1},\tfrac1{b+1},\tfrac1{c+1}$ are the roots, and their sum is $-2$.

__Another route.__ The sum is $\dfrac{\sum(b+1)(c+1)}{\prod(a+1)}$, and both numerator and denominator are symmetric: $\prod(a+1)=-P(-1)=-1$ and $\sum(b+1)(c+1)=(ab+bc+ca)+2(a+b+c)+3=2$, giving $-2$ again. The transformation is quicker when the expression is complicated; the fraction is quicker when it is short.`,
    },
    "ex-aime96": {
      kind: "example",
      slug: "1996-aime-5",
      title: "Pairwise sums are a shift in disguise",
      solution: String.raw`__See the transformation.__ $a+b+c=-3$, so $a+b=-3-c$, $b+c=-3-a$, $c+a=-3-b$. The new roots are $-3-r$ for the old roots $r$.

__The constant term.__ For a monic cubic, $t=-(\text{product of the roots})$, so
$$t=-\prod(-3-r)=-P(-3),$$
where $P(x)=x^3+3x^2+4x-11=\prod(x-r)$. Since $P(-3)=-27+27-12-11=-23$, we get $t=23$.

The step that makes this short is recognizing that the three expressions are one expression, $-3-r$, applied to each root.`,
    },
    "c-contrast": {
      kind: "checkpoint",
      q: String.raw`Let $a,b,c$ be the roots of a given cubic. Is $a^2b+b^2c+c^2a$ determined by the coefficients?`,
      choices: ["Not in general: a swap of two roots changes it, so it is not symmetric", "Yes, by Vieta's formulas", "Yes, by Newton's identities", "Only when the roots are real"],
      answer: "A",
      solution: String.raw`The expression is cyclic but not symmetric: exchanging $a$ and $b$ turns it into $b^2a+a^2c+c^2b$, a different value in general. The coefficients cannot tell which root is called $a$, so they cannot determine it. (They do determine the sum and the product of the two cyclic versions.)`,
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-spring-amc-12b-16",
      answer: "A",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The reversed polynomial $x^3f(1/x)=cx^3+bx^2+ax+1$ has the reciprocal roots ({{ref:thm-transform}}); dividing by $c$ makes it monic. So $g(x)=\dfrac{cx^3+bx^2+ax+1}c$ and $g(1)=\dfrac{1+a+b+c}c$, choice (A).`,
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-algebra-3",
      answer: "9/4",
      prompt: "Enter the value.",
      solution: String.raw`The reciprocals $\tfrac1r$ are the roots of $x^4f(1/x)=2x^4+3x^3+3x+1$, that is of $x^4+\tfrac32x^3+0x^2+\tfrac32x+\tfrac12$. For these, $e_1=-\tfrac32$ and $e_2=0$, so $\sum\tfrac1{r^2}=e_1^2-2e_2=\tfrac94$.`,
    },
    "p-hmmt03": {
      kind: "practice",
      slug: "2003-hmmt-february-algebra-7",
      answer: "2003",
      prompt: "Enter the value.",
      solution: String.raw`Each root satisfies $r^3=-r^2+333r+1001$. Adding, $\sum r^3=-p_2+333p_1+3003$. With $p_1=-1$ and $p_2=p_1^2-2(-333)=667$: $-667-333+3003=2003$.`,
    },
    "p-amc19": {
      kind: "practice",
      slug: "2019-amc-12a-17",
      answer: "D",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Each root satisfies $r^3=5r^2-8r+13$; multiply by $r^{k-2}$ and add: $s_{k+1}=5s_k-8s_{k-1}+13s_{k-2}$ ({{ref:thm-newton}}). So $a+b+c=5-8+13=10$, choice (D).`,
    },
    "p-amc24": {
      kind: "practice",
      slug: "2024-amc-12a-15",
      answer: "D",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Factor each term over the complex numbers: $p^2+4=(p-2i)(p+2i)$. With $f(x)=\prod(x-p)$, $\prod(p-2i)=-f(2i)$ and $\prod(p+2i)=-f(-2i)$, so the product is $f(2i)f(-2i)=\lvert f(2i)\rvert^2$. Since $f(2i)=-8i-8-2i+3=-5-10i$, the answer is $25+100=125$, choice (D).`,
    },
    "ex-cmimc20": {
      kind: "example",
      slug: "2020-cmimc-algebra-and-number-theory-2",
      title: "Exactly two real roots means a double root",
      solution: String.raw`__Why a double root.__ A real cubic has one or three real roots counted with multiplicity. Exactly two distinct real roots therefore means three real roots with one repeated: $x^3+cx+c=(x-r)^2(x-s)$ with $r\ne s$.

__Compare coefficients.__ Expanding, $(x-r)^2(x-s)=x^3-(2r+s)x^2+(r^2+2rs)x-r^2s$. So $2r+s=0$, $r^2+2rs=c$ and $-r^2s=c$. With $s=-2r$: $c=-3r^2$ and $c=2r^3$.

__Solve.__ $2r^3=-3r^2$ with $r\ne0$ (if $r=0$ then $s=0=r$, a triple root) gives $r=-\tfrac32$, so $c=-\tfrac{27}4$, with roots $-\tfrac32,-\tfrac32,3$.`,
    },
    "c-mult": {
      kind: "checkpoint",
      q: String.raw`Checking the signs of $P(x)=(x-1)^2(x+2)$ at many points, which root could be missed?`,
      choices: [String.raw`$1$`, String.raw`$-2$`, "Neither", "Both"],
      answer: "A",
      solution: String.raw`$P$ does not change sign at $x=1$: $(x-1)^2\ge0$ on both sides. At $x=-2$ the factor $x+2$ changes sign, so a sign test finds it ({{ref:fig:touch}}).`,
    },
    "ex-smt12": {
      kind: "example",
      slug: "2012-smt-algebra-5",
      title: "A maximum is a double root",
      solution: String.raw`__Set up.__ $P(x)-3\le0$ with equality at $x=2$ and $x=3$, so each is a root of even multiplicity of the quartic $P-3$. A quartic has room for exactly two double roots: $P(x)-3=-a(x-2)^2(x-3)^2$ with $a>0$ (negative leading coefficient, since $P$ has a maximum).

__Use the remaining fact.__ $P(1)=0$ gives $-3=-a\cdot1\cdot4$, so $a=\tfrac34$.

__Evaluate.__ $P(5)=3-\tfrac34\cdot9\cdot4=-24$. {{ref:fig:smt12}} shows $P$ and the line $y=3$.

{{fig:smt12}}`,
    },
    "p-ahsme80": {
      kind: "practice",
      slug: "1980-ahsme-24",
      answer: "D",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $8x^3-4x^2-42x+45=(x-r)^2(8x-s)$. Comparing coefficients: $-(16r+s)=-4$, $8r^2+2rs=-42$, $-r^2s=45$. From the first, $s=4-16r$; then $8r^2+8r-32r^2=-42$, so $24r^2-8r-42=0$, $12r^2-4r-21=0$, $r=\tfrac32$ or $-\tfrac76$. Only $r=\tfrac32$ satisfies the last equation ($s=-20$, $-\tfrac94\cdot(-20)=45$). So $r=1.5$, closest to $1.52$, choice (D). Indeed $8x^3-4x^2-42x+45=(2x-3)^2(2x+5)$.`,
    },
    "p-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-algebra-6",
      answer: "49",
      solution: String.raw`The condition says that $f(x)-f(p)$ has $p$ as a root of multiplicity at least $2$. By {{ref:thm-double}}, write $f(x)-f(p)=(x-p)Q(x)$; the condition is $Q(p)=0$.

__Computing $Q(p)$.__ For each power, $x^n-p^n=(x-p)\left(x^{n-1}+x^{n-2}p+\cdots+p^{n-1}\right)$, and the last factor equals $np^{n-1}$ at $x=p$. So
$$\begin{aligned}Q(p)&=60p^4-60p^3-120p^2\\&\quad+1{,}080p-2{,}160\\&=60\left(p^4-p^3-2p^2+18p-36\right).\end{aligned}$$

__Its roots.__ At $p=2$ the quartic is $16-8-8+36-36=0$, and at $p=-3$ it is $81+27-18-54-36=0$. Dividing by $(p-2)(p+3)=p^2+p-6$ gives
$$\begin{aligned}&p^4-p^3-2p^2+18p-36\\&\quad=(p-2)(p+3)\left(p^2-2p+6\right).\end{aligned}$$
The last factor has the roots $1\pm i\sqrt5$, each of absolute value $\sqrt6$.

The four numbers are distinct, and the sum of their absolute values is $2+3+2\sqrt6=\sqrt{25}+\sqrt{24}$. So $a+b=49$.`
    },
    "p-own-k": {
      kind: "practice",
      problem: String.raw`Find the positive number $k$ for which $x^3-3x+k$ has a repeated root.`,
      answer: "2",
      solution: String.raw`Write $x^3-3x+k=(x-r)^2(x-s)$: then $2r+s=0$, $r^2+2rs=-3$, $-r^2s=k$. So $s=-2r$, $-3r^2=-3$, $r=\pm1$, and $k=2r^3=\pm2$. The positive value is $k=2$: $x^3-3x+2=(x-1)^2(x+2)$, the polynomial of {{ref:fig:touch}}.`,
    },
    "ex-duke10": {
      kind: "example",
      slug: "2010-duke-math-meet-individual-8",
      title: "Make the pattern a root",
      solution: String.raw`__Clear the fraction.__ $f(m)=\tfrac1m$ means $mf(m)-1=0$. So $g(x)=xf(x)-1$, a polynomial of degree $2009$, has the $2009$ roots $1,2,\dots,2009$:
$$g(x)=k(x-1)(x-2)\cdots(x-2009).$$

__Find the constant.__ At $x=0$: $g(0)=-1$, and the right side is $k(-1)^{2009}2009!$. So $k=\dfrac1{2009!}$.

__Evaluate.__ $g(2010)=\dfrac{2009!}{2009!}=1$, so $2010f(2010)-1=1$ and $f(2010)=\dfrac2{2010}=\dfrac1{1005}$.

Evaluating the interpolation formula with $2009$ terms would be hopeless; the polynomial with known roots does it in three lines.`,
    },
    "c-diff": {
      kind: "checkpoint",
      q: String.raw`What is the constant third difference of $f(n)=2n^3-n^2+7$?`,
      answer: "12",
      solution: String.raw`By {{ref:thm-diff}}, $3!\cdot2=12$. (The values $7,8,19,52,119$ have differences $1,11,33,67$, then $10,22,34$, then $12,12$.)`,
    },
    "ex-aime89": {
      kind: "example",
      slug: "1989-aime-8",
      title: "A hidden quadratic",
      solution: String.raw`__Name the pattern.__ Let $f(k)=\sum_{i=1}^7(k+i-1)^2x_i$. The three given sums are $f(1),f(2),f(3)$, and the requested one is $f(4)$.

__See the degree.__ As a function of $k$, each $(k+i-1)^2$ is quadratic, so $f$ is a quadratic polynomial in $k$, whatever the $x_i$ are. Its second differences are constant ({{ref:thm-diff}}).

__Extend the table.__ $f(1),f(2),f(3)=1,12,123$; first differences $11,111$; second difference $100$. So the next first difference is $211$ and $f(4)=123+211=334$.

Seven unknowns and three equations look underdetermined; the polynomial structure shows that the answer does not depend on the unknowns individually.`,
    },
    "p-amc14": {
      kind: "practice",
      slug: "2014-amc-12b-16",
      answer: "E",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Only the even part matters: with $P(x)=ax^3+bx^2+cx+k$, $P(x)+P(-x)=2bx^2+2k$. From $P(1)+P(-1)=5k$: $2b+2k=5k$, $b=\tfrac32k$. Then $P(2)+P(-2)=8b+2k=14k$, choice (E).`,
    },
    "p-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-31",
      answer: "5/2",
      prompt: String.raw`Enter $p(0)$.`,
      solution: String.raw`$p(x)-1$ vanishes at $2,-2,-3$, so $p(x)-1=(x^2-4)(x+3)(ax+b)$. From $p(1)=2$: $-12(a+b)=1$. From $p(-1)=2$: $-6(b-a)=1$. So $a+b=-\tfrac1{12}$, $b-a=-\tfrac16$, $b=-\tfrac18$, $a=\tfrac1{24}$. Then $p(0)=1+(-4)(3)\left(-\tfrac18\right)=\tfrac52$.`,
    },
    "p-bmt18": {
      kind: "practice",
      slug: "2018-bmt-algebra-3",
      answer: "4",
      prompt: "Enter the degree.",
      solution: String.raw`Five values determine a unique polynomial of degree at most $4$ ({{ref:thm-interp}}), so the question is whether that polynomial has degree less than $4$. The $x^4$ coefficient of the interpolating polynomial is $\sum_iy_i/\prod_{j\ne i}(x_i-x_j)$: with nodes $-2,-1,1,2,3$ and values $3,-3,-3,6,5$ this is $\tfrac3{60}+\tfrac{-3}{-24}+\tfrac{-3}{12}+\tfrac6{-12}+\tfrac5{40}=\tfrac1{20}+\tfrac18-\tfrac14-\tfrac12+\tfrac18=-\tfrac9{20}\ne0$. So the least degree is $4$.`,
    },
    "ex-amc21b": {
      kind: "example",
      slug: "2021-spring-amc-12b-20",
      title: "Reducing a high power",
      solution: String.raw`__The rule.__ $z^3-1=(z-1)(z^2+z+1)$, so $z^3\equiv1\pmod{z^2+z+1}$: exponents can be reduced modulo $3$.

__Reduce.__ $2021=3\cdot673+2$, so $z^{2021}\equiv z^2\equiv-z-1$, using $z^2+z+1\equiv0$. Then $z^{2021}+1\equiv-z$.

So $R(z)=-z$, choice (A). The same computation at a root $\omega$ of $z^2+z+1$ reads $\omega^{2021}+1=\omega^2+1=-\omega$.`,
    },
    "c-rem": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $x^{10}$ is divided by $x^2-x-1$. Enter it as an expression in $x$.`,
      answer: "55x+34",
      variable: "x",
      solution: String.raw`Using $x^2\equiv x+1$ repeatedly, $x^n\equiv F_nx+F_{n-1}$ with Fibonacci numbers: $x^3\equiv2x+1$, $x^4\equiv3x+2$, …, $x^{10}\equiv55x+34$.`,
    },
    "ex-amc22": {
      kind: "example",
      slug: "2022-amc-10b-21",
      title: "Two remainders, one polynomial",
      solution: String.raw`__The least degree.__ The two divisors are coprime (no common complex root), so the conditions determine $P$ modulo their product, of degree $4$: the least-degree $P$ has degree at most $3$.

__Substitute.__ From the first condition, $P=x+2+(x^2+x+1)(ux+v)$. Reduce modulo $x^2+1$, where $x^2\equiv-1$ and so $x^2+x+1\equiv x$:
$$\begin{aligned}P&\equiv x+2+x(ux+v)\\&=x+2-u+vx=(1+v)x+(2-u).\end{aligned}$$
This must be $2x+1$: $v=1$, $u=1$.

__The polynomial.__ $P=x+2+(x^2+x+1)(x+1)=x^3+2x^2+3x+3$, and $1+4+9+9=23$, choice (E). This is successive substitution from the Chinese remainder theorem, with polynomials in place of integers.`,
    },
    "p-smt20": {
      kind: "practice",
      slug: "2020-smt-algebra-4",
      answer: "-480",
      prompt: "Enter bc.",
      solution: String.raw`The roots of $x^2-x+1$ are $\omega$ with $\omega^2=\omega-1$ and $\omega^3=-1$. Then $\omega^{11}=\omega^9\omega^2=-\omega^2=1-\omega$, $\omega^{10}=\omega^9\omega=-\omega$, $\omega^9=-1$. The condition is $20(1-\omega)-b\omega-c+4=0$, that is $(24-c)-(20+b)\omega=0$. Since $\omega$ is not real, both parts vanish: $b=-20$, $c=24$, $bc=-480$.`,
    },
    "p-amc22a": {
      kind: "practice",
      slug: "2022-amc-12a-21",
      answer: "E",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The roots of $x^6+x^3+1$ satisfy $x^3=\omega$, a primitive cube root of unity, so $x^9=1$. Then $x^{2022}=x^{6}$ and $x^{1011}=x^3$ (since $2022\equiv6$ and $1011\equiv3\pmod9$), and $P(x)=x^6+x^3+1=0$ at each of them. The six roots are distinct, so $x^6+x^3+1$ divides $P$ ({{ref:thm-rem}}), choice (E).`,
    },
    "p-amc17": {
      kind: "practice",
      slug: "2017-amc-10a-24",
      answer: "C",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`$g$ has three distinct roots, all roots of $f$, so $g\mid f$: $f(x)=g(x)(x+r)$. Comparing coefficients: $x^3$: $a+r=1$; $x$: $10+r=100$, so $r=90$ and $a=-89$. Then $f(1)=g(1)(1+r)=(1-89+1+10)\cdot91=-7007$, choice (C).`,
    },
    "p-pumac08": {
      kind: "practice",
      slug: "2008-pumac-division-b-algebra-5",
      answer: "3",
      prompt: "Enter the number of shared real roots.",
      solution: String.raw`A common root is a root of the sum and of the difference. The sum is $2x^5-6x^3+2x^2=2x^2(x^3-3x+1)$; $x=0$ is not a common root (the constant terms are $\mp1$). Divide the first polynomial by $x^3-3x+1$: $x^5+3x^4-4x^3-8x^2+6x-1=(x^3-3x+1)(x^2+3x-1)$, and similarly the second is $(x^3-3x+1)(x^2-3x+1)$. The quadratics share no root, so the common roots are those of $x^3-3x+1$, which changes sign on $[-2,-1]$, $[0,1]$ and $[1,2]$: three real roots.`,
    },
    "ex-cmimc17": {
      kind: "example",
      slug: "2017-cmimc-algebra-3",
      title: "Degrees first",
      solution: String.raw`__Degrees.__ Let $P(x)=ax^2+bx+c$. Then $P(P(x))-P(x)^2=(a-1)P(x)^2+bP(x)+c$. If $a\ne1$ this has degree $4$, but the right side has degree $2$. So $a=1$.

__Compare coefficients.__ Now $bP(x)+c=bx^2+b^2x+bc+c$ must equal $x^2+x+2016$: $b=1$, $b^2=1$, $bc+c=2016$. So $c=1008$.

__Check and evaluate.__ $P(x)=x^2+x+1008$ satisfies the identity, and $P(1)=1010$.`,
    },
    "c-zero": {
      kind: "checkpoint",
      q: String.raw`A polynomial $P$ satisfies $P(x+1)=P(x)$ for every real $x$. What can $P$ be?`,
      choices: ["Only a constant", "Any polynomial of even degree", String.raw`Any polynomial with $P(0)=P(1)$`, "No polynomial at all"],
      answer: "A",
      solution: String.raw`$P(x)-P(0)$ vanishes at $0,1,2,3,\dots$: infinitely many roots, so it is the zero polynomial ({{ref:thm-zero}}). Constants do satisfy the identity.`,
    },
    "p-ahsme87": {
      kind: "practice",
      slug: "1987-ahsme-24",
      answer: "B",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`__Degree.__ If $\deg f=d$, then $f(f(x))$ has degree $d^2$ and $f(x)^2$ degree $2d$: $d=2$. __Leading coefficient.__ $f(x^2)=f(x)^2$ gives $a=a^2$, $a=1$. __Coefficients.__ $(x^2+bx+c)^2=x^4+bx^2+c$ forces $2b=0$, then $2c=0$: $f(x)=x^2$. __Check.__ $f(f(x))=x^4$ as well. Exactly one function, choice (B).`,
    },
    "p-hmmt23": {
      kind: "practice", slug: "2023-hmmt-february-algebra-and-number-theory-4",
      answer: "1/9",
      solution: String.raw`Let $a=P(1)$, $b=P(a)$ and $c=P(b)$. The identity says $P(t)=at^2+bt+c$, and each of the three names is a value of $P$, so substitute each one.
- $t=1$: $a=a+b+c$, so $c=-b$.
- $t=a$: $b=a^3+ab+c=a^3+ab-b$, so $a^3=b(2-a)$.
- $t=b$: $c=ab^2+b^2+c$, so $b^2(a+1)=0$.

If $b=0$, then $a^3=0$ and $c=0$, so $P$ is the zero polynomial and the requested value is $0$. If $a=-1$, then $-1=3b$, so $b=-\frac13$ and $c=\frac13$:
$$P(t)=-t^2-\tfrac13t+\tfrac13.$$

__Check.__ Here $P(1)=-1$, $P(-1)=-1+\frac13+\frac13=-\frac13$ and $P\left(-\frac13\right)=-\frac19+\frac19+\frac13=\frac13$, which are the three coefficients. So this polynomial is a solution.

The requested value is $P(c)=P\left(\frac13\right)=-\frac19-\frac19+\frac13=\frac19$. It is larger than $0$, so the answer is $\frac19$.`
    },
    "p-amc23": {
      kind: "practice",
      slug: "2023-amc-10a-21",
      answer: "D",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Translate: $P(1)=1$, $P(0)=0$, $P(9)=0$, $P(4)=0$. With three roots and one more value, the least degree with leading coefficient $1$ is $4$: $P(x)=x(x-4)(x-9)(x-r)$. Then $P(1)=1\cdot(-3)(-8)(1-r)=1$ gives $r=\tfrac{23}{24}$, and $m+n=47$, choice (D). (Degree $3$ would force $P=x(x-4)(x-9)$, with $P(1)=24\ne1$.)`,
    },
    "ex-pumac09": {
      kind: "example",
      slug: "2009-pumac-division-b-algebra-4",
      title: "Writing a radical as a polynomial in another",
      solution: String.raw`__Powers of $\alpha=\sqrt2+\sqrt3$.__ $\alpha^2=5+2\sqrt6$ and $\alpha^3=(\sqrt2+\sqrt3)(5+2\sqrt6)=11\sqrt2+9\sqrt3$.

__Eliminate $\sqrt3$.__ $\alpha^3-9\alpha=2\sqrt2$, so $P(x)=\dfrac{x^3-9x}2$ satisfies $P(\alpha)=\sqrt2$.

__Least degree, and only one.__ Suppose a rational polynomial $p+q\alpha+r\alpha^2$ of degree at most $2$ worked. It equals $(p+5r)+q\sqrt2+q\sqrt3+2r\sqrt6$, so it equals $\sqrt2$ only if $(p+5r)+(q-1)\sqrt2+q\sqrt3+2r\sqrt6=0$. By {{ref:lem-indep}} this needs $q=1$ and $q=0$ at once, so no such polynomial exists. A second polynomial of degree at most $3$ with value $\sqrt2$ at $\alpha$ would agree with $P$ at $\alpha$, and so would equal $P$, by the lemma's second consequence.

So $P$ is the least-degree polynomial, and $P(10)=\dfrac{1{,}000-90}2=455$.`,
    },
    "c-pal": {
      kind: "checkpoint",
      q: String.raw`If $y=x+\frac1x$, express $x^2+\frac1{x^2}$ in terms of $y$.`,
      answer: "y^2-2",
      variable: "y",
      solution: String.raw`$y^2=x^2+2+\frac1{x^2}$, so $x^2+\frac1{x^2}=y^2-2$.`,
    },
    "ex-aime26": {
      kind: "example",
      slug: "2026-aime-ii-11",
      title: "Seven values: a forced zero, then existence",
      solution: String.raw`__Name the square roots.__ Fix square roots $a,b,c$ of the three roots of the cubic. The possible values of $\alpha+\beta+\gamma$ are the eight numbers $\pm a\pm b\pm c$, which come in pairs $s,-s$.

__When are there exactly seven?__ Eight values, exactly one coincidence. A coincidence $s=-s$ means some signed sum is $0$; this one alone makes $s=-s$ a single value, leaving seven. Any other coincidence, such as $a+b-c=a-b+c$, means $b=c$ (or similar) and produces two coincidences at once ($a+b-c=a-b+c$ and $-a+b-c=-a-b+c$), leaving at most six. (Zero square roots are impossible, since the product of the roots is $400$.) So, after choosing the signs, $a+b+c=0$.

__The forced condition.__ With $a+b+c=0$, let $p=ab+bc+ca$ and $q=abc$. Then
$$\begin{gathered}a^2+b^2+c^2=-2p,\qquad a^2b^2c^2=q^2,\\a^2b^2+b^2c^2+c^2a^2=p^2-2q(a+b+c)=p^2.\end{gathered}$$
By Vieta for the given cubic: $-2p=\tfrac n6$, $p^2=n-11$, $q^2=400$. Eliminating $p$: $\tfrac{n^2}{144}=n-11$, so $n^2-144n+1{,}584=0$ and $n=132$ or $n=12$.

__Existence.__ For $n=132$: $p=-11$, $q=\pm20$, so $a,b,c$ are the roots of $t^3-11t-20=(t-4)(t^2+4t+5)$: $4$ and $-2\pm i$. Their squares $16$ and $3\mp4i$ are the roots of the given cubic, and the eight signed sums take exactly seven values (only $\pm(a+b+c)$ coincide). So the greatest $n$ is $132$.

This is a common shape for such arguments: the symmetric computation shows what is forced, and a separate check shows that the forced case occurs and has no further coincidences.`,
    },
    "p-hmmt08": {
      kind: "practice",
      slug: "2008-hmmt-february-algebra-5",
      answer: "899",
      prompt: String.raw`Enter $g(9)$.`,
      solution: String.raw`By {{ref:thm-transform}}, $-f(\sqrt x)f(-\sqrt x)$ is a monic cubic with roots $r^2$; its value at $0$ is $-f(0)^2=-1$, matching $g(0)$, so it is $g$. Then $g(9)=-f(3)f(-3)=-(31)(-29)=899$.`,
    },
    "p-duke17": {
      kind: "practice",
      slug: "2017-duke-math-meet-individual-9",
      answer: "6036",
      prompt: String.raw`Enter $f(10)$.`,
      solution: String.raw`__A quartic.__ $\alpha=\sqrt7+\sqrt{13}$ gives $\alpha^2=20+2\sqrt{91}$, so $(\alpha^2-20)^2=364$ and $\alpha^4-40\alpha^2+36=0$.

__Nothing of lower degree.__ $\alpha^3=\alpha\cdot\alpha^2=46\sqrt7+34\sqrt{13}$. A rational relation $d_0+d_1\alpha+d_2\alpha^2+d_3\alpha^3=0$ reads
$$\begin{aligned}&(d_0+20d_2)+(d_1+46d_3)\sqrt7\\&\quad+(d_1+34d_3)\sqrt{13}+2d_2\sqrt{91}=0.\end{aligned}$$
By {{ref:lem-indep}} (with the primes $7$ and $13$), $d_2=0$, then $d_0=0$, and $d_1+46d_3=d_1+34d_3=0$ gives $d_1=d_3=0$. So no polynomial of degree below $4$ with rational, let alone integer, coefficients has root $\alpha$.

A monic integer quartic $f$ with $f(\alpha)=0$ differs from $x^4-40x^2+36$ by a polynomial of degree at most $3$ vanishing at $\alpha$, which must be $0$. So $f=x^4-40x^2+36$ and $f(10)=6{,}036$.`,
    },
    "p-umd97": {
      kind: "practice",
      slug: "1997-umd-hsmc-part-i-24",
      answer: "E",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The coefficients $1,-4,5,-4,1$ are palindromic. Divide by $x^2$ and set $y=x+\tfrac1x$: $y^2-2-4y+5=0$, so $y=1$ or $y=3$. $x+\tfrac1x=1$ has no real solution; $x+\tfrac1x=3$ gives $x=\tfrac{3\pm\sqrt5}2$. The largest real root is $\tfrac{3+\sqrt5}2$, choice (E).`,
    },
    "p-aime05": {
      kind: "practice",
      slug: "2005-aime-i-6",
      answer: "45",
      prompt: String.raw`Enter the floor of $P$.`,
      solution: String.raw`Add $1$: $(x-1)^4=2006$. So $x-1=\pm\sqrt[4]{2006}$ or $\pm i\sqrt[4]{2006}$. The nonreal roots are $1\pm i\sqrt[4]{2006}$, with product $1+\sqrt{2006}$. Since $44^2=1936<2006<2025=45^2$, $\lfloor P\rfloor=45$.`,
    },
    "c-lines": {
      kind: "checkpoint",
      q: String.raw`For how many real values $k$ does $x^3-3x=k$ have exactly two distinct real solutions?`,
      answer: "2",
      solution: String.raw`The line $y=k$ meets the graph of $y=x^3-3x$ in exactly two points when it touches a turning point: $k=2$ (at $x=-1$) and $k=-2$ (at $x=1$). Then $x^3-3x\mp2$ has a double root ({{ref:fig:cubic-lines}}).`,
    },
    "ex-amc18": {
      kind: "example",
      slug: "2018-amc-12a-21",
      title: "Comparing roots by evaluating",
      solution: String.raw`__Where the roots are.__ Each of (A)–(D) has odd degree and is positive at $0$, so it has a negative root; for $x\le-1$ the polynomials are negative, so the root lies in $(-1,0)$, where the $2018x^b$ term dominates. (E) has root $-\tfrac{2018}{2019}$, almost $-1$.

__The middle exponent.__ For $x$ in $(-1,0)$, $\lvert x\rvert^{13}<\lvert x\rvert^{11}$, so $2018x^{11}$ is the more negative term; the polynomials with $x^{11}$ reach $0$ closer to $0$. Compare (A) with (B) by evaluating (B) at the root $r$ of (A):
$$r^{17}+2018r^{11}+1=r^{17}-r^{19}=r^{17}(1-r^2)<0.$$
(B) is negative at $r$ and positive at $0$, so its root lies in $(r,0)$: it is greater. Evaluating (B) at the root $s$ of (D) gives $2018(s^{11}-s^{13})<0$ in the same way, so (B) beats (D), and (A) beats (C) likewise.

__The linear choice.__ At $x=-0.9$, (B) is already negative: $2018\cdot0.9^{11}>600$. So its root is greater than $-0.9$, and it beats (E).

So the answer is (B).`,
    },
    "p-amc21f": {
      kind: "practice",
      slug: "2021-fall-amc-12b-14",
      answer: "B",
      prompt: "Enter the letter of your choice.",
      hints: [String.raw`Can all the solutions of $P(z)Q(z)=R(z)$ be the same number?`],
      solution: String.raw`The equation is $R-PQ=0$, a polynomial of degree $6$ (since $PQ$ has degree $5$) with constant term $3-2=1$. It has at least one complex root, so $N\ge1$. All six roots can coincide: choose $R=PQ+(z-1)^6$, which has degree $6$, real coefficients and constant term $2+1=3$. Then the only solution is $z=1$, so $N=1$, choice (B).`,
    },
    "p-bmt14": {
      kind: "practice", slug: "2014-bmt-analysis-10",
      answer: "(-10^8-50,100,10^8-50)", prompt: String.raw`Enter the triple in the form $(a,b,c)$.`,
      hints: [String.raw`For small $h$, how does $f(1-h)$ compare with $10^{-6}-2h$?`],
      solution: String.raw`Let $f(x)=x^3-x+10^{-6}$. The three roots of $x^3-x=x(x-1)(x+1)$ move only slightly, so look near $-1$, $0$ and $1$. To name the nearest integer to $10^8x$, trap the root between two half-integers divided by $10^8$.

__Near $0$.__ At $x=99.5\cdot10^{-8}$, $f(x)=x^3+0.5\cdot10^{-8}>0$. At $x=100.5\cdot10^{-8}$, $f(x)=x^3-0.5\cdot10^{-8}$, and $x^3<2\cdot10^{-18}$, so $f(x)<0$.

__Near $1$.__ Expanding, $f(1-h)=10^{-6}-2h+3h^2-h^3$. For $h=49.5\cdot10^{-8}$ the first two terms give $10^{-8}$, and $3h^2-h^3>0$, so $f>0$. For $h=50.5\cdot10^{-8}$ they give $-10^{-8}$, and $3h^2<10^{-12}$, so $f<0$.

__Near $-1$.__ Likewise $f(-1-h)=10^{-6}-2h-3h^2-h^3$. For $h=49.5\cdot10^{-8}$ this is more than $10^{-8}-2\cdot10^{-12}>0$, and for $h=50.5\cdot10^{-8}$ it is less than $-10^{-8}<0$.

These are three sign changes on separate intervals, and a cubic has at most three roots, so each interval holds exactly one. Therefore
- $10^8x_1$ lies between $-10^8-50.5$ and $-10^8-49.5$;
- $10^8x_2$ lies between $99.5$ and $100.5$;
- $10^8x_3$ lies between $10^8-50.5$ and $10^8-49.5$.

The nearest integers are $\left(-10^8-50,\ 100,\ 10^8-50\right)$.`
    },
    "p-own-roots": {
      kind: "practice",
      problem: String.raw`How many real solutions does $x^3-3x=1$ have?`,
      answer: "3",
      solution: String.raw`$f(x)=x^3-3x-1$ has $f(-2)=-3$, $f(-1)=1$, $f(0)=-1$, $f(2)=1$: three sign changes, so at least three real roots, and a cubic has at most three. (Equivalently, the line $y=1$ lies between $-2$ and $2$ in {{ref:fig:cubic-lines}}.)`,
    },
    "r-ahsme69": {
      kind: "practice",
      slug: "1969-ahsme-34",
      answer: "B",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`The remainder $R$ is linear with $R(1)=1^{100}=1$ and $R(2)=2^{100}$ ({{ref:thm-rem}}). The line through these points is $R(x)=2^{100}(x-1)-(x-2)$, choice (B).`,
    },
    "r-ahsme88": {
      kind: "practice",
      slug: "1988-ahsme-15",
      answer: "A",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`Reduce modulo $x^2-x-1$: $x^2\equiv x+1$ and $x^3\equiv2x+1$. Then $ax^3+bx^2+1\equiv(2a+b)x+(a+b+1)$, which must be $0$: $b=-2a$ and $a-2a+1=0$. So $a=1$, $b=-2$, choice (A).`,
    },
    "r-aime92": {
      kind: "practice",
      slug: "1992-aime-8",
      answer: "819",
      prompt: String.raw`Enter $a_1$.`,
      solution: String.raw`Constant second differences $1$ make $a_n$ a quadratic in $n$ with leading coefficient $\tfrac12$ ({{ref:thm-diff}}). It vanishes at $19$ and $92$, so $a_n=\tfrac12(n-19)(n-92)$ and $a_1=\tfrac12\cdot18\cdot91=819$.`,
    },
    "r-ahsme75": {
      kind: "practice",
      slug: "1975-ahsme-27",
      answer: "E",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`$p_1=1$, $p_2=1-2\cdot1=-1$, and each root satisfies $r^3=r^2-r+2$, so $p_3=p_2-p_1+6=4$. None of the listed values, choice (E).`,
    },
    "r-pumac10": {
      kind: "practice",
      slug: "2010-pumac-division-a-algebra-5",
      answer: "68",
      prompt: "Enter the value.",
      solution: String.raw`The numbers $r-2$ are the roots of $f(x+2)=3x^3+13x^2+18x+2$ ({{ref:thm-transform}}), so their reciprocals $y=\tfrac1{r-2}$ are the roots of the reversed polynomial $2y^3+18y^2+13y+3$. For these, $e_1=-9$ and $e_2=\tfrac{13}2$, so $\sum y^2=e_1^2-2e_2=81-13=68$.`,
    },
    "r-duke21": {
      kind: "practice",
      slug: "2021-duke-math-meet-individual-8",
      answer: "16",
      prompt: "Enter the minimum.",
      hints: [String.raw`Which part of $P$ do the sums $P(5)+P(-5)$ and $P(2)+P(-2)$ see?`],
      solution: String.raw`Split $P(x)=E(x^2)+xO(x^2)$ with integer polynomials $E,O$. Then $P(5)+P(-5)=2E(25)=26$, so $E(25)=13$, and $P(2)+P(-2)=2E(4)$. Since $25-4=21$ divides $E(25)-E(4)$, $E(4)\equiv13\pmod{21}$; the value of least absolute size is $-8$, giving $\lvert P(2)+P(-2)\rvert=16$. It is attained: $E(y)=y-12$, $O(y)=2$, that is $P(x)=x^2+2x-12$, with $P(-5)=3$, $P(5)=23$, $P(2)+P(-2)=-16$.`,
    },
    "r-rem2": {
      kind: "practice",
      problem: String.raw`Find the remainder when $x^{100}$ is divided by $(x-1)^2$. Enter it as an expression in $x$.`,
      answer: "100x-99",
      variable: "x",
      solution: String.raw`Write $x^{100}=((x-1)+1)^{100}$ and expand: every term from $(x-1)^2$ on is divisible by $(x-1)^2$, leaving $1+100(x-1)=100x-99$. Evaluating at the single root $1$ would give only one condition; the repeated root needs the second term of the expansion (compare {{ref:thm-rem}}).`,
    },
    "r-bmt22": {
      kind: "practice",
      slug: "2022-bmt-algebra-7",
      answer: "2025/2023",
      prompt: "Enter the value.",
      hints: [String.raw`How does $\frac1{1-r^2}$ split into two simpler fractions?`],
      solution: String.raw`Split $\frac1{1-r^2}=\frac12\left(\frac1{1-r}+\frac1{1+r}\right)$. With $e_1=2022$, $e_2=2022$: $\sum\frac1{1-r}=\frac{\sum(1-s)(1-t)}{\prod(1-r)}=\frac{3-2e_1+e_2}{f(1)}=\frac{-2019}{2023}$, and $\sum\frac1{1+r}=\frac{3+2e_1+e_2}{-f(-1)}=\frac{6069}{2023}$. Half the sum is $\frac{4050}{2\cdot2023}=\frac{2025}{2023}$.`,
    },
    "r-lehigh01": {
      kind: "practice",
      slug: "2001-lehigh-math-contest-9",
      answer: "5",
      prompt: String.raw`Enter $h(1)$.`,
      solution: String.raw`Factor before dividing: $x^5-1=(x-1)(x^4+x^3+x^2+x+1)$ and $x^3+1=(x+1)(x^2-x+1)$, while $g=(x-1)(x+1)(x^2-x+1)$. So $h(x)=x^4+x^3+x^2+x+1$ and $h(1)=5$. Evaluating $f(1)/g(1)$ directly gives $0/0$, which is why the factors must cancel first.`,
    },
    "r-ahsme76": {
      kind: "practice",
      slug: "1976-ahsme-25",
      answer: "D",
      prompt: "Enter the letter of your choice.",
      solution: String.raw`$u_n$ is a cubic in $n$, so its third differences are the constant $3!\cdot1=6\ne0$ and its fourth differences are $0$ ({{ref:thm-diff}}): choice (D).`,
    },
    "r-smt19": {
      kind: "practice",
      slug: "2019-smt-algebra-5",
      answer: "1/6",
      prompt: "Enter the value.",
      solution: String.raw`The sum of the roots is $1$, so $r_1+r_2+r_3=1-r_4$ and the product is $\prod(1-r_i)$. With $f(x)=36\prod(x-r_i)$, this is $\frac{f(1)}{36}=\frac{36-36-1+9-2}{36}=\frac16$.`,
    },
    "r-repeat": {
      kind: "practice",
      problem: String.raw`For which real $c$ does $x^4-4x+c$ have a repeated real root?`,
      answer: "3",
      solution: String.raw`Write $x^4-4x+c=(x-r)^2(x^2+px+q)$. Comparing coefficients: $x^3$: $p=2r$; $x^2$: $q-2rp+r^2=0$, so $q=3r^2$; $x$: $r^2p-2rq=-4r^3=-4$, so $r=1$; constant: $c=r^2q=3$. Check: $x^4-4x+3=(x-1)^2(x^2+2x+3)$.`,
    },
    "r-proof": {
      kind: "practice",
      proof: true,
      problem: String.raw`Let $P$ have integer coefficients. Prove that if $P(0)$ and $P(1)$ are both odd, then $P$ has no integer root.`,
      solution: String.raw`For integers $a,b$, $a-b$ divides $P(a)-P(b)$, because $a-b$ divides each $a^k-b^k$. An integer $m$ is congruent to $0$ or $1$ modulo $2$, so $P(m)\equiv P(0)$ or $P(1)\pmod2$; either way $P(m)$ is odd, hence not $0$.`,
    },
    "ch-smt25": {
      kind: "practice",
      slug: "2025-smt-algebra-5",
      answer: "-14",
      prompt: "Enter the value.",
      hints: [String.raw`Which products of two of the four factors are differences of two squares?`],
      solution: String.raw`__See what is symmetric in the squares.__ Pair the factors: $(s+m+t)(s-m-t)=s^2-(m+t)^2$ and $(s+m-t)(s-m+t)=s^2-(m-t)^2$. Their product is $s^4-2s^2(m^2+t^2)+(m^2-t^2)^2$, which equals $A^2+B^2+C^2-2(AB+BC+CA)$ with $A=s^2$, $B=m^2$, $C=t^2$.

__Use only what is needed.__ $A+B+C=8$ and $A^2+B^2+C^2=25$, so $AB+BC+CA=\tfrac{64-25}2=\tfrac{39}2$, and the product is $25-39=-14$. The sum of cubes is not needed: deciding which data matter is the problem.`,
    },
    "ch-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-february-algebra-and-number-theory-4",
      answer: "24/17",
      prompt: String.raw`Enter $f(0)$.`,
      hints: [String.raw`If $f=\frac pq$, which polynomial built from $p$ and $q$ vanishes at $1$, $2$, $3$, $4$ and $5$, and what is its degree?`],
      solution: String.raw`__Clear the denominator.__ Write $f=\tfrac pq$ with $p,q$ of degree at most $2$. Then $x^3q(x)-p(x)$ has degree at most $5$ and vanishes at $1,\dots,5$: $x^3q(x)-p(x)=c(x-1)(x-2)\cdots(x-5)$ with $c\ne0$.

__Read off $q$.__ The terms $x^5,x^4,x^3$ come only from $x^3q$. Matching them, $q(x)=c\,(x^2-15x+85)$, since $\prod(x-k)=x^5-15x^4+85x^3-\dots$.

__Evaluate at $0$.__ $-p(0)=c\cdot(-120)$, so $p(0)=120c$, and $q(0)=85c$. Hence $f(0)=\tfrac{120}{85}=\tfrac{24}{17}$.`,
    },
    "ch-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-algebra-3",
      answer: "5100",
      prompt: "Enter the sum.",
      hints: [String.raw`The quadratic $x^2-10x+26$ has nonreal roots. Which factor on the left side must vanish there?`],
      solution: String.raw`__Guess the shape.__ Write $q_k(x)=(x-k)^2+1$, so $x^2+1=q_0$ and $x^2-10x+26=q_5$. The identity reads $q_0(x)P(x-1)=q_5(x)P(x)$, and $q_{k}(x)=q_{k-1}(x-1)$. Then $P_0=q_0q_1q_2q_3q_4$ works: $P_0(x-1)=q_1q_2q_3q_4q_5$, and both sides equal $q_0q_1\cdots q_5$.

__Every solution is a multiple.__ $q_5$ has the nonreal roots $5\pm i$, which are not roots of $q_0$, so they are roots of $P(x-1)$: $4\pm i$ are roots of $P$. Repeating with the identity at those points, $3\pm i,\dots,0\pm i$ are roots of $P$ too, so $P_0$ divides $P$. Writing $P=P_0R$, the identity becomes $R(x-1)=R(x)$, so $R$ is a constant $c$ ({{ref:thm-zero}}), an integer since $P_0$ is monic.

__The values.__ $P(0)=c\cdot1\cdot2\cdot5\cdot10\cdot17=1700c$. Between $1$ and $5000$: $1700$ and $3400$, sum $5100$.`,
    },
    "ch-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-november-general-10",
      answer: "117649",
      prompt: String.raw`Enter $K^2$.`,
      hints: [String.raw`Every factor of $K$ appears twice in $K^2$. For a fixed $i$, the numbers $r_i+r_j$ are $r_i$ minus the roots of which polynomial?`],
      solution: String.raw`__Square the product over pairs.__ $K^2=\prod_{i\ne j}(r_i+r_j)$, the product over ordered pairs. For fixed $i$, $\prod_{j}(r_i+r_j)=-P(-r_i)=-(-r_i^7-7)=14$, including the term $j=i$, which is $2r_i$. So $\prod_{j\ne i}(r_i+r_j)=\tfrac{14}{2r_i}=\tfrac7{r_i}$.

__Multiply over $i$.__ $K^2=\prod_i\tfrac7{r_i}=\tfrac{7^7}{r_1\cdots r_7}=\tfrac{7^7}7=7^6=117{,}649$.`,
    },
    "ch-hmmt10": {
      kind: "practice",
      slug: "2010-hmmt-february-algebra-6",
      answer: "1005",
      prompt: "Enter the maximum.",
      hints: [String.raw`What sign does a polynomial with no real roots and positive leading coefficient have at $x=1$?`, String.raw`Which polynomial with alternating signs has a short closed form?`],
      solution: String.raw`__A bound.__ $p$ has positive leading coefficient and no real roots, so $p(x)>0$ for every $x$. In particular $p(1)>0$. If $k$ coefficients are $-1$, then $p(1)=2011-2k>0$, so $k\le1{,}005$.

__A construction.__ The alternating polynomial $x^{2010}-x^{2009}+\dots-x+1=\dfrac{x^{2011}+1}{x+1}$ has $1{,}005$ minus signs. Its only possible real root would be a real root of $x^{2011}=-1$, namely $x=-1$, but there the polynomial equals $2011$. So $1{,}005$ is attained.`,
    },
    "ch-pumac16": {
      kind: "practice",
      slug: "2016-pumac-division-a-algebra-4",
      answer: "2013",
      prompt: "Enter the remainder.",
      hints: [String.raw`Which polynomial with integer coefficients vanishes at $1$, $2$ and $3$, and what does adding it to $P$ change?`],
      solution: String.raw`__Newton form.__ An integer polynomial can be written $P(x)=2+(x-1)+a(x-1)(x-2)+(x-1)(x-2)(x-3)Q(x)$, and $a$ and $Q$ must be integral (the divided differences of an integer polynomial at integers are integers). $P(3)=4+2a=2016$ gives $a=1006$.

__The value at $2016$.__ $P(2016)=2017+1006\cdot2015\cdot2014+2015\cdot2014\cdot2013\,Q(2016)$, and $Q(2016)$ can be any integer. So $N$ is $2017+1006\cdot2015\cdot2014$ reduced modulo $M=2015\cdot2014\cdot2013$ to the least positive value.

__Modulo $2016$.__ $2015\equiv-1$, $2014\equiv-2$, $2013\equiv-3$, so $M\equiv-6$, and the base is $\equiv1+1006\cdot2=2013$. The reduction subtracts a multiple of $M$: the base is $1006\cdot2015\cdot2014+2017$, and $1006<2013$, so the base is already less than $M$ and $N$ is the base itself. Hence $N\equiv2013\pmod{2016}$.`,
    },
    lost: {
      kind: "checkpoint",
      q: String.raw`Apply $r\mapsto r+1/r$ to the nonzero roots of $x(x-2)(2x-1)(x+1)$. How many distinct finite values result?`,
      answer: "2",
      solution: String.raw`Zero must be excluded. The pair $2,1/2$ gives $5/2$ twice, while $-1$ gives $-2$. The full list has length three but its distinct values number two.`,
    },
    contact: {
      kind: "checkpoint",
      q: String.raw`For $0\le x\le3$ let $P(x)=x(x-1)^2(x-3)$. At how many distinct inputs is the maximum attained?`,
      answer: "3",
      solution: String.raw`The product is nonpositive on the interval, and its three zeros $0,1,3$ all give the maximum. Only the interior zero is repeated, which is why only there does the graph touch the axis without crossing ({{ref:fig:contact}}).

{{fig:contact}}`,
    },
    spare: {
      kind: "checkpoint",
      q: String.raw`A polynomial of degree at most two takes the values $2,1,3,8$ at $0,1,2,3$. What value at $4$ is compatible with the record?`,
      answer: "16",
      solution: String.raw`The first differences are $-1,2,5$. Both second differences are $3$, so the next first difference must be $8$. The required value is $8+8=16$. The polynomial $2-x+3x(x-1)/2$ checks all five entries.`,
    },
    repeat: {
      kind: "example",
      problem: String.raw`Find $P$ of degree at most two with $P(-1)=4$ and remainder $3-2(x-2)$ modulo $(x-2)^2$. What if we know only $P(2)=3$ and $P(-1)=4$?`,
      title: "Three conditions at two nodes",
      solution: String.raw`The remainder fixes the first two terms of $P=3-2(x-2)+c(x-2)^2$. At $-1$ this gives $4=9+9c$, so $c=-5/9$. No other coefficient is free.

With just the two values, one solution is $3-(x-2)/3$. Adding any multiple $k(x-2)(x+1)$ preserves both values. These are all the choices, since the difference vanishes at both points and has degree at most two. The missing datum was the linear coefficient in powers of $x-2$.`,
    },
    period: {
      kind: "checkpoint",
      q: String.raw`How many of $f(1), f(1/2), f(-2)$ are forced by $f(0)=0$ and $f(x+1)-f(x)=2x+1$ for all real $x$?`,
      answer: "2",
      solution: String.raw`The difference $f(x)-x^2$ has period one and vanishes at zero, hence at every integer. Both integer values are fixed. Adding $1-\cos(2\pi x)$ to $x^2$ preserves the data and changes its value at $1/2$.`,
    },
    collide: {
      kind: "checkpoint",
      q: String.raw`How many distinct numbers have the form $\pm1\pm1\pm2$ with independent signs?`,
      answer: "5",
      solution: String.raw`The first two terms give $-2,0,2$, with zero obtained twice. Adding $2$ yields $0,2,4$ and subtracting it yields $-4,-2,0$. The lists overlap at zero, giving five values.`,
    },
    budget: {
      kind: "checkpoint",
      q: "A real polynomial of degree seven has four distinct simple real roots and a double real root. How many more distinct real roots must it have?",
      answer: "1",
      solution: "After all six known factors are removed the quotient is linear with real coefficients. Its root is real and cannot coincide with one already listed because their multiplicities were specified exactly. There is one more distinct real root.",
    },
  },
  review: {
    title: "Review Problems",
    items: ["r-ahsme75", "r-smt19", "r-pumac10", "r-bmt22", "r-ahsme69", "r-ahsme88", "r-lehigh01", "r-rem2", "r-repeat", "r-ahsme76", "r-aime92", "r-duke21", "r-proof", "m-repeat", "m-freedom"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["ch-pumac16", "ch-smt25", "ch-pumac23", "ch-hmmt24", "ch-hmmt10", "ch-hmmt11"],
  },
};
