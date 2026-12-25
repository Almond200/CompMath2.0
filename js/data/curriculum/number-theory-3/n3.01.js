// Number Theory III · curriculum/packets/N3.1.md and tools/curriculum/verify/n3_01.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.1"] = {
  title: "Strategic Modular Arithmetic and Simultaneous Constraints",
  opening: {
    body: String.raw`A long computation produced a fraction, but only a damaged record of it survives. The record says that the fraction is $a/b$ in lowest terms with $|a|\le3$ and $1\le b\le5$, and that its residue modulo $37$ is $15$: that is, $a\equiv15b\pmod{37}$.

{{item:c-open}}

Five denominators are possible, so trying each one finds the fraction. The harder question is whether a second fraction could also fit, and how large the box of fractions may be before two of them share a residue. A guess is easy to make. The size condition that rules out a second fraction is proved in Section 5, together with an example where the condition fails and two fractions really do collide.

The record is one of many problems in this chapter where an integer, or a fraction, is pinned down by several pieces of information modulo different numbers. Number Theory II merged single residue classes with the Chinese remainder theorem, including moduli that share a factor (N2.1.3–4). Here a condition usually allows several classes at once: a polynomial congruence has a set of roots, and a remainder condition can allow a whole list. Section 1 merges two such sets and decides which modulus to look at first. Section 2 counts the merged classes and orders a merge of three or more conditions. Section 3 handles a modulus that is itself unknown, as in "for which $d$ can $d$ divide both $n^2+1$ and $(n+1)^2+1$?" Section 4 studies factors that cannot be canceled. Section 5 recovers a fraction from a single residue.

### What you need

The chapter uses the whole of Chapter N2.1: inverses and the test for a unit (N2.1.1), the general linear congruence (N2.1.2), the Chinese remainder theorem and its construction (N2.1.3, N2.1.5), the compatibility condition for moduli that share a factor (N2.1.4), and the count of polynomial roots factor by factor (N2.1.6). Section 3 traps an unknown divisor among the divisors of a fixed number, as the reciprocal equations of Section N2.8.1 did, and Section 5 uses the cross-multiplication of Section N2.9.1.

- A residue $k$ has an inverse modulo $m$ exactly when $\gcd(k,m)=1$ (N2.1.1).
- $kx\equiv c\pmod m$ is solvable exactly when $\gcd(k,m)\mid c$ (N2.1.2).
- Two single conditions $x\equiv r_1\pmod{m_1}$ and $x\equiv r_2\pmod{m_2}$ have a common solution exactly when $r_1\equiv r_2\pmod{\gcd(m_1,m_2)}$, and then the solution is one class modulo $\operatorname{lcm}(m_1,m_2)$ (N2.1.4).
- For coprime moduli the number of roots of a polynomial congruence modulo $m_1m_2$ is the product of the numbers modulo $m_1$ and $m_2$ (N2.1.6).
- If $|N|<m$ and $m\mid N$, then $N=0$.`
  },
  sections: {
    "N3.1.1": {
      body: String.raw`A condition on an integer $x$ often depends only on the remainder of $x$ modulo some number $m$. Then the condition is a __set of residues__ $R$ modulo $m$, and $x$ satisfies it exactly when $x\bmod m\in R$. For a polynomial congruence $f(x)\equiv0\pmod m$ the set is the __root set__ of $f$ modulo $m$. A problem with two conditions gives two sets with two moduli, and the first task is to describe the integers that satisfy both.

### Merging two sets

When the moduli are coprime, every pair of residues, one from each set, gives exactly one class modulo the product. When the moduli share a factor, some pairs are impossible: a class modulo $m_1$ and a class modulo $m_2$ must agree modulo the common factor.

:::theorem merge | Merging two sets of classes
Let $R_1$ be a set of residues modulo $m_1$ and $R_2$ a set of residues modulo $m_2$, and let $g=\gcd(m_1,m_2)$ and $L=\operatorname{lcm}(m_1,m_2)$. The residues $x$ modulo $L$ with $x\bmod m_1\in R_1$ and $x\bmod m_2\in R_2$ correspond one to one with the pairs $(r_1,r_2)\in R_1\times R_2$ with $r_1\equiv r_2\pmod g$. The pair belonging to $x$ is $(x\bmod m_1,\ x\bmod m_2)$.
:::

Both $m_1$ and $m_2$ divide $L$, so a residue $x$ modulo $L$ has well-defined residues modulo $m_1$ and $m_2$, and these agree modulo $g$ because $g$ divides both moduli. So every solution gives a compatible pair from $R_1\times R_2$. Conversely, for a compatible pair the two single congruences $x\equiv r_1\pmod{m_1}$ and $x\equiv r_2\pmod{m_2}$ have exactly one common solution modulo $L$ (N2.1.4). Two different pairs cannot come from the same residue modulo $L$, since that residue determines its pair, and one pair cannot come from two residues, by the uniqueness in Section N2.1.4. So the correspondence is one to one in both directions.

In practice: reduce every element of both sets modulo $g$, sort each set into groups by that residue, and pair only inside groups with the same residue. Each pair is one class.

{{item:e-merge}}

{{fig:pairs}}

{{item:c-pair}}

### Finding the root sets

A root set modulo a prime $p$ comes from testing the $p$ residues, or faster from factoring $f$ over the integers modulo $p$. A quadratic $x^2-sx+t$ whose roots modulo $p$ are $u$ and $v$ satisfies $u+v\equiv s$ and $uv\equiv t$, so a guess is checked in one line.

For a prime power the units and the nonunits behave differently. If $p$ is an odd prime, the congruence $x^2\equiv1\pmod{p^e}$ has only the two roots $\pm1$, because $p^e\mid(x-1)(x+1)$ and $p$ cannot divide both factors, whose difference is $2$. But $x^2\equiv0\pmod{p^e}$ holds exactly when $p^{\lceil e/2\rceil}\mid x$, which is $p^{\lfloor e/2\rfloor}$ residues. A target divisible by $p$ gives roots that share a factor with the modulus, and their number grows with $e$.

{{item:c-nonunit}}

### Choosing the modulus to look at first

When a condition modulo $m$ splits by the Chinese remainder theorem into conditions modulo prime powers, some factors usually allow far fewer residues than others. Look at the factor that leaves the smallest fraction of residues first. It cuts the search the most, and it often decides the shape of the answer. The other factors are then checked only on the survivors.

{{item:e-aime02}}

{{item:e-cmimc16}}

### Practice

{{item:p-mix}}

{{item:p-smt22}}

{{item:p-root91}}

{{item:p-lehigh14}}

{{item:p-amc26}}

{{item:p-aime17}}`
    },
    "N3.1.2": {
      body: String.raw`The merge theorem lists the solutions. Often only their number is needed, or the conditions are three or more and the order of merging matters.

### Counting the merged classes

:::theorem count | Counting merged classes
With the notation of {{ref:merge}}, for each residue $c$ modulo $g$ let $n_1(c)$ be the number of elements of $R_1$ congruent to $c$ modulo $g$, and $n_2(c)$ the number of elements of $R_2$ congruent to $c$ modulo $g$. Then the number of residues modulo $L$ satisfying both conditions is
$$\sum_{c\bmod g}n_1(c)\,n_2(c).$$
When $g=1$ the sum has one term, and the count is $|R_1|\,|R_2|$.
:::

By {{ref:merge}} the solutions correspond to compatible pairs. A compatible pair has a common residue $c$ modulo $g$, and for that $c$ there are $n_1(c)$ choices of $r_1$ and $n_2(c)$ choices of $r_2$. Summing over $c$ counts every compatible pair once.

The count is a quick check on a merge done by hand: the list of classes must have exactly this many entries.

{{item:e-units}}

{{item:c-count}}

### Building the classes

To write down the class of a compatible pair, solve $x=r_1+m_1t$ with $m_1t\equiv r_2-r_1\pmod{m_2}$. Since $g$ divides $r_2-r_1$, divide through by $g$:
$$\frac{m_1}g\,t\equiv\frac{r_2-r_1}g\pmod{\frac{m_2}g},$$
and $m_1/g$ is a unit modulo $m_2/g$. So $t$ is one class modulo $m_2/g$, and $x$ is one class modulo $m_1m_2/g=L$. This is the construction of Section N2.1.5, done once per pair.

{{item:e-aime23}}

### Three or more conditions

With three conditions, merge two of them and then merge the result with the third. Each step is an instance of {{ref:merge}}, with the merged modulus in place of $m_1$. The final set does not depend on the order, since it is the set of residues satisfying all the conditions. The work does depend on the order. Two rules help:

- __Smallest sets first.__ A merge tests $|R_1|\,|R_2|$ pairs, and its result can be as large as that product. Merging the two smallest sets first keeps the lists short.
- __Strongest obstruction first.__ When the moduli of two conditions share a factor, compare the conditions modulo that common factor before anything else. A single test modulo $g$ can remove most of a set at once.

{{item:e-three}}

{{item:e-aime13}}

### Practice

{{item:p-pair}}

{{item:p-chmmc19}}

{{item:p-hmmt99}}

{{item:p-aime12}}

{{item:p-aime01}}

{{item:p-arml10}}`
    },
    "N3.1.3": {
      body: String.raw`In the problems so far the modulus was given. Often it is the unknown: find every $d$ that can divide two expressions at once, or every $n$ for which $n+2$ divides $(n+15)^2$. The common tool is elimination. Any integer combination of the two expressions is also divisible by $d$, and a combination with the variable removed is a fixed number, the __eliminant__, so $d$ must be one of its divisors.

:::theorem elim | Eliminating the variable
Let $f$ and $g$ be polynomials with integer coefficients. If $d$ divides $f(n)$ and $g(n)$, then $d$ divides $u(n)f(n)+v(n)g(n)$ for all polynomials $u$, $v$ with integer coefficients. In particular, if some such combination is a nonzero constant $R$, then $d\mid R$.

Conversely, a divisor $d$ of $R$ divides $f(n)$ and $g(n)$ for some integer $n$ exactly when $f$ and $g$ have a common root modulo $d$.
:::

The first part holds because $d$ divides each term. The converse is a restatement: $d\mid f(n)$ and $d\mid g(n)$ mean exactly that $n$ is a common root modulo $d$. The point of stating it is that it must be checked. Elimination only gives a list of candidates, and a candidate $d$ is attained only if the two root sets modulo $d$ meet. When one of the polynomials is linear, say $g(n)=n+c$, this is one test: put $n\equiv-c$ into $f$.

{{item:e-aime85}}

{{item:c-elim}}

### A candidate that fails

A divisor of the eliminant need not occur. The test is the converse in {{ref:elim}}, and it can fail when neither polynomial is linear.

{{item:e-four}}

### When the eliminant is zero

If $f$ and $g$ have a common polynomial factor $h$, then every combination that removes $n$ is the zero polynomial, and elimination gives no bound at all. Factor first: if $f=hf_1$ and $g=hg_1$, then
$$\gcd\bigl(f(n),g(n)\bigr)=|h(n)|\cdot\gcd\bigl(f_1(n),g_1(n)\bigr),$$
because the gcd of $ha$ and $hb$ is $|h|\gcd(a,b)$. The common factor contributes a value that grows with $n$, and elimination applies to $f_1$ and $g_1$.

{{item:e-zero}}

### Practice

{{item:p-umd21}}

{{item:p-ahsme90}}

{{item:p-hmmt02}}

{{item:p-lehigh34}}

{{item:p-pumac08}}

{{item:p-ahsme85}}

{{item:p-ahsme56}}`
    },
    "N3.1.4": {
      body: String.raw`A congruence can be multiplied by anything, but it can be divided, with the modulus kept, only by a unit. Dividing by a factor that shares a prime with the modulus is allowed only if the modulus is divided too, and forgetting this loses solutions or invents them.

:::theorem cancel | Canceling a factor
Let $d=\gcd(k,m)$. Then
$$ka\equiv kb\pmod m\iff a\equiv b\pmod{m/d}.$$
Consequently $kx\equiv c\pmod m$ is solvable exactly when $d\mid c$, and then its solutions are one class modulo $m/d$, which is $d$ classes modulo $m$.
:::

Write $k=dk'$ and $m=dm'$ with $\gcd(k',m')=1$. Then $m\mid k(a-b)$ exactly when $m'\mid k'(a-b)$, and since $k'$ is a unit modulo $m'$ this happens exactly when $m'\mid a-b$. For the second statement, $d$ divides $kx$ and $m$, so a solution forces $d\mid c$. If $d\mid c$, dividing by $d$ gives $k'x\equiv c/d\pmod{m'}$, which has the single solution $x_0\equiv(c/d)(k')^{-1}$ modulo $m'$. Above it lie the $d$ residues $x_0,\ x_0+m',\ \dots,\ x_0+(d-1)m'$ modulo $m$. The second statement is the linear-congruence theorem (N2.1.2); the first says that the same division works on both sides of any congruence, not only a linear one.

{{item:c-cancel}}

### A fraction is a residue only when its denominator is a unit

The notation $c/k\pmod m$ names the unique solution of $kx\equiv c$, and it makes sense only when $k$ is a unit. When $d=\gcd(k,m)>1$, the cross-product congruence $kx\equiv c$ has either no solution or $d$ of them, so "$c/k$" is not one residue, even when $c$ is divisible by $k$ as an integer: modulo $10$, the congruence $2x\equiv4$ has the two solutions $2$ and $7$, so "$4/2$" is not one residue.

{{item:c-undef}}

The same issue appears when an expression is defined by an exact division. If $kT=N$ for integers $T$ and $N$, then $T\bmod m$ is not determined by $N\bmod m$ when $\gcd(k,m)>1$, but it is determined by $N\bmod km$: two values of $N$ that agree modulo $km$ give values of $T$ that agree modulo $m$. So, to reduce $T=N/k$ modulo $m$, reduce $N$ modulo $km$ and then divide by $k$.

{{item:e-aime20}}

### Counting with nonunits

In a count of solutions modulo a prime power, the units and the nonunits are counted separately. For the units, an equation can be divided freely. For the nonunits, write $x=p^jx'$ and see which powers of $p$ the congruence forces, and how many residues lie above each reduced solution.

{{item:e-pumac22}}

### Practice

{{item:p-lin72}}

{{item:p-amc05a}}

{{item:p-sq32}}

{{item:p-amc05b}}

{{item:p-amc24}}`
    },
    "N3.1.5": {
      body: String.raw`The damaged record of the opening gives a residue $r$ modulo $m$ and a box for the fraction: $|a|\le A$ and $1\le b\le B$, with $b$ a unit modulo $m$. The fraction satisfies $a\equiv rb\pmod m$. Can two different fractions in the box have the same residue?

Suppose $a/b$ and $a'/b'$ both do. Then $a\equiv rb$ and $a'\equiv rb'$, so
$$ab'-a'b\equiv rbb'-rb'b=0\pmod m.$$
This is the cross product (N2.9.1), and here it is divisible by $m$. It is also small: $|ab'-a'b|\le|a|b'+|a'|b\le2AB$. If $2AB<m$, a multiple of $m$ that small must be $0$.

:::theorem recon | One residue determines a small fraction
Let $m\ge2$, let $r$ be a residue modulo $m$, and let $A\ge0$ and $B\ge1$ be integers with $2AB<m$. There is at most one fraction $a/b$ in lowest terms with $|a|\le A$, $1\le b\le B$, $\gcd(b,m)=1$ and $a\equiv rb\pmod m$. The inequality cannot be weakened to $2AB\le m$.
:::

The computation above shows $ab'=a'b$, so $a/b=a'/b'$, and two fractions in lowest terms with positive denominators that are equal have the same numerator and denominator. For the last statement take $m=6$, $A=3$, $B=1$: then $2AB=m$, and $3\equiv-3\pmod6$ gives two different fractions $3/1$ and $-3/1$ in the box with the same residue.

### Recovering the fraction

Uniqueness says there is at most one fraction. To find it, bound the multiple of $m$ that is subtracted. Take $0\le r<m$ and write
$$a=rb-km.$$
If $r=0$, then $m\mid a$ and $|a|\le A<m$, so $a=0$ and the fraction is $0$. Otherwise $r\ge1$, and from $|a|\le A$ and $1\le b\le B$,
$$0\le k\le\frac{rB+A}m,$$
where $k\ge0$ because $km=rb-a\ge1-A>-m$.
For each such $k$ the condition $|rb-km|\le A$ says
$$\frac{km-A}r\le b\le\frac{km+A}r,$$
an interval of length $2A/r$. Intersect it with $[1,B]$, test the integers in it, and reduce. Each $k$ gives at most a few denominators, and the uniqueness theorem says that at most one of them survives, after reduction.

{{item:e-recon}}

{{fig:box}}

{{item:c-recon}}

### A residue with no fraction, and a box that is too large

Most residues have no fraction in a small box. In the box $|a|\le3$, $1\le b\le5$ there are only $25$ reduced fractions, so at most $25$ of the $37$ residues modulo $37$ are hit, and by {{ref:recon}} exactly $25$ are. The residue $4$ is one that is missed: with $a=4b-37k$, the bound gives $0\le k\le\frac{4\cdot5+3}{37}<1$, so $k=0$ and $a=4b\ge4>3$. A recovery that finds nothing is a correct answer: the record was not a fraction of that size.

The theorem gives a sufficient condition. The bound $2AB$ is reached only by special pairs of fractions, so for a particular box a slightly smaller modulus may still be safe. The way to decide is to ask which nonzero values of $ab'-a'b$ can occur, as in {{ref:e-sharp}}.

{{item:e-sharp}}

### Practice

{{item:p-recon77}}

{{item:p-prob}}

{{item:p-hit}}

{{item:p-collide}}

{{item:p-amc22}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- Two sets of residues merge into one class modulo the lcm for each pair that agrees modulo the gcd ({{ref:merge}}), and the number of classes is $\sum_c n_1(c)n_2(c)$ ({{ref:count}}).
- Root sets come from testing residues or factoring modulo a prime. For prime powers, the units and the nonunits must be treated separately.
- The modulus that leaves the fewest residues should be examined first. With three or more conditions, merge the smallest sets first and apply gcd obstructions before anything else.
- An unknown divisor of two expressions divides every combination of them, so it divides the eliminant; each candidate must then be tested for a common root ({{ref:elim}}). A common polynomial factor makes the eliminant zero, and it must be factored out first.
- A factor can be canceled from a congruence only if the modulus is divided by its gcd with the factor ({{ref:cancel}}). A fraction is a residue only when its denominator is a unit, and a quotient $N/k$ is reduced modulo $m$ by reducing $N$ modulo $km$.
- One residue modulo $m$ determines a fraction with $|a|\le A$ and $1\le b\le B$, $b$ prime to $m$, when $2AB<m$, and the fraction is recovered by bounding the subtracted multiple of $m$ ({{ref:recon}}).

### Signals to look for

- Two conditions with moduli that share a factor: compare them modulo the gcd before listing anything.
- A count of solutions modulo a composite number: split into prime powers, count, and use {{ref:count}} where the factors overlap.
- "For which $d$", "the largest gcd", "the fraction is reducible": eliminate the variable, then test each divisor of the eliminant.
- A quotient such as $n(n+1)/2$ reduced modulo a number that may be even: reduce the numerator modulo twice the modulus.
- A congruence with a coefficient that shares a factor with the modulus: count the classes above each reduced solution.
- An answer known to be a small fraction but computed modulo a large number: recover it, and check that the box is small enough.

### Where this goes next

Chapter N3.2 merges conditions on exponents, where the residue of $a^n$ depends on $n$ through a period and an onset. The merging and branching of this chapter return there, with the moduli now orders. The cross-product bound behind the recovery returns in Chapter N3.9, where a determinant bounds the denominators of the fractions in a window.

### Reference cards

- [[crt]] Combining congruences into one.
- [[crt-solution-counting]] Counting solutions modulo a composite number.
- [[modular-inverse]] Inverses modulo $m$ and when they exist.
- [[euclidean-algorithm]] The gcd of two expressions by elimination.
- [[reduce-divisibility-constant]] Reducing a divisibility to a constant.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "1/5",
      q: String.raw`Find the fraction $a/b$ in lowest terms with $|a|\le3$, $1\le b\le5$ and $a\equiv15b\pmod{37}$.`,
      solution: String.raw`Reduce $15b$ modulo $37$ for $b=1,\dots,5$: $15$, $30$, $45\equiv8$, $60\equiv23$, $75\equiv1$. The numerator $a$ must be one of these residues shifted by a multiple of $37$ into $[-3,3]$. Only $b=5$ works, with $75=2\cdot37+1$, so $a=1$ and the fraction is $\tfrac15$. Check: $5\cdot15=75\equiv1\pmod{37}$, so $15$ is the inverse of $5$.`
    },
    "e-merge": {
      kind: "example",
      title: String.raw`Merging two root sets`,
      problem: String.raw`Find every residue $x$ modulo $24$ with $x^2\equiv1\pmod8$ and $x^2\equiv x\pmod6$.`,
      solution: String.raw`__The two root sets.__ Every odd square is $1$ modulo $8$ and every even square is $0$ or $4$, so the first set is $R_1=\{1,3,5,7\}$ modulo $8$. For the second, $x^2-x=x(x-1)$ must be divisible by $6$. Testing the six residues gives $R_2=\{0,1,3,4\}$ modulo $6$.

__Pair modulo the gcd.__ Here $g=\gcd(8,6)=2$ and $L=24$. All four elements of $R_1$ are odd. In $R_2$ the odd elements are $1$ and $3$, and the even ones $0$ and $4$ have no partner. So the compatible pairs are the $4\cdot2=8$ pairs of an odd element of $R_1$ with $1$ or $3$ ({{ref:fig:pairs}}), and by {{ref:merge}} there are exactly $8$ classes modulo $24$.

__The classes.__ An odd $x$ with $x\equiv1$ or $3\pmod6$ is any $x\equiv1$ or $3\pmod 6$, since those classes are already odd:
$$x\equiv1,\ 3,\ 7,\ 9,\ 13,\ 15,\ 19,\ 21\pmod{24}.$$

__Check.__ $x=9$: $81=10\cdot8+1$ and $81-9=72=12\cdot6$.`
    },
    "c-pair": {
      kind: "checkpoint",
      answer: "4",
      q: String.raw`How many residues $x$ modulo $20$ satisfy both $x^2\equiv x\pmod{10}$ and $x^2\equiv1\pmod4$?`,
      solution: String.raw`The roots of $x(x-1)\equiv0\pmod{10}$ are $R_1=\{0,1,5,6\}$, and the roots of $x^2\equiv1\pmod4$ are $R_2=\{1,3\}$. With $g=2$, the odd elements $1,5$ of $R_1$ pair with both elements of $R_2$, and the even ones pair with nothing: $2\cdot2=4$ classes, namely $1,5,11,15$ modulo $20$.`
    },
    "c-nonunit": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`How many residues $x$ modulo $27$ satisfy $x^2\equiv0\pmod{27}$? (The congruence $x^2\equiv1\pmod{27}$ has two.)`,
      solution: String.raw`$27=3^3$ divides $x^2$ exactly when $3^2\mid x$, since $v_3(x^2)=2v_3(x)$ must be at least $3$. So $x\equiv0,9,18\pmod{27}$: three roots, all nonunits, against the two roots $\pm1$ of $x^2\equiv1$.`
    },
    "e-aime02": {
      kind: "example",
      slug: "2002-aime-ii-7",
      answer: "112",
      title: String.raw`Look at the most restrictive prime power first`,
      solution: String.raw`__Translate.__ The sum is $S=k(k+1)(2k+1)/6$, an integer, so $200\mid S$ exactly when $1{,}200=2^4\cdot3\cdot5^2$ divides $k(k+1)(2k+1)$. The three factors are pairwise coprime: consecutive integers are coprime, $\gcd(k,2k+1)=\gcd(k,1)=1$, and $\gcd(k+1,2k+1)=\gcd(k+1,-1)=1$. So each prime power must divide a single factor.

__The factor $3$.__ One of $k$, $k+1$, $2k+1$ is always divisible by $3$ (for $k\equiv0,2,1$ respectively), so $3$ gives no condition.

__The informative factors.__ $2k+1$ is odd, so $16$ divides $k$ or $k+1$: $k\equiv0$ or $15\pmod{16}$, two classes out of sixteen. And $25$ divides exactly one of the three factors: $k\equiv0$, $24$ or $12\pmod{25}$, three classes out of twenty-five. These two lists are the whole condition.

__Merge.__ The moduli are coprime, so there are $2\cdot3=6$ classes modulo $400$. The least positive member of each:
$$\begin{array}{c|ccc}&k\equiv0&k\equiv24&k\equiv12\ (25)\\\hline k\equiv0\ (16)&400&224&112\\k\equiv15\ (16)&175&399&287\end{array}$$
For instance $112=7\cdot16$ and $112=4\cdot25+12$. The least is $\boxed{112}$.

__Check.__ $112\cdot113\cdot225/6=474{,}600=200\cdot2{,}373$.`
    },
    "e-cmimc16": {
      kind: "example",
      slug: "2016-cmimc-number-theory-7",
      answer: "269",
      title: String.raw`Root lists from factoring modulo a prime`,
      solution: String.raw`__A polynomial condition.__ $p^{-1}$ exists, so $p$ is prime to $143=11\cdot13$. Multiplying by the unit $p$ turns the condition into
$$p^2-25p+1\equiv0\pmod{143}.$$

__Modulo $11$.__ The quadratic is $p^2-3p+1$. Two roots must have sum $3$ and product $1$; trying small products, $5\cdot9=45\equiv1$ and $5+9=14\equiv3$. So the roots are $5$ and $9$.

__Modulo $13$.__ The quadratic is $p^2+p+1$, with roots of sum $-1\equiv12$ and product $1$: $3+9=12$ and $3\cdot9=27\equiv1$. The roots are $3$ and $9$.

__Merge.__ By the Chinese remainder theorem the $2\cdot2$ pairs give four classes modulo $143$:
$$\begin{gathered}(5,3)\to16,\quad(5,9)\to126,\\(9,3)\to42,\quad(9,9)\to9.\end{gathered}$$
None of $9,16,42,126$ is prime. Adding $143$ gives $152$ (even), $159=3\cdot53$, $185=5\cdot37$ and $269$, which is prime. These are all the members of the four classes below $270$, so no smaller prime works. The answer is $\boxed{269}$.

__Check.__ $269\equiv126\pmod{143}$, $269\equiv5\pmod{11}$ and $269\equiv9\pmod{13}$, both roots.`
    },
    "p-mix": {
      kind: "practice",
      answer: "2",
      problem: String.raw`How many residues $x$ modulo $36$ satisfy both $x^2\equiv1\pmod{12}$ and $x^2\equiv x\pmod{18}$?`,
      solution: String.raw`$x^2\equiv1\pmod{12}$ holds exactly for the units: $R_1=\{1,5,7,11\}$. For the second, $x(x-1)$ is always even, and $9\mid x(x-1)$ forces $9\mid x$ or $9\mid x-1$ since the two factors are coprime: $R_2=\{0,1,9,10\}$ modulo $18$.

With $g=6$: $R_1$ reduces to $1,5,1,5$ and $R_2$ to $0,1,3,4$. The only common residue is $1$. Two elements of $R_1$ ($1$ and $7$) and one of $R_2$ ($1$) reduce to it, so there are $2\cdot1=2$ compatible pairs and $2$ classes. They are $x\equiv1$ and $x\equiv19\pmod{36}$. Check $19$: $361=30\cdot12+1$, and $19\equiv1\pmod{18}$.`
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-general-12",
      answer: "24",
      solution: String.raw`$S_n=T^2$ with $T=n(n+1)/2$. Then $1000=2^3\cdot5^3\mid T^2$ exactly when $2^2\cdot5^2\mid T$, that is, $200\mid n(n+1)$. Only one of $n$, $n+1$ is even, so $8\mid n$ or $8\mid n+1$: $n\equiv0,7\pmod8$. And $25$ divides one of them: $n\equiv0,24\pmod{25}$.

The four classes modulo $200$, for $(n\bmod8,\ n\bmod25)=(0,0),(0,24),(7,0),(7,24)$, have least positive members $200$, $24$, $175$ and $199$. The least is $\boxed{24}$: $S_{24}=300^2=90000$.`
    },
    "p-root91": {
      kind: "practice",
      answer: "44",
      problem: String.raw`For how many integers $n$ with $1\le n\le1{,}000$ is $n^2+n+1$ divisible by $91$?`,
      solution: String.raw`$91=7\cdot13$. Modulo $7$ the roots of $n^2+n+1$ are $2$ and $4$ ($7$ and $21$). Modulo $13$ they are $3$ and $9$ ($13$ and $91$). The four pairs give four classes modulo $91$:
$$\begin{gathered}(2,3)\to16,\quad(2,9)\to9,\\(4,3)\to81,\quad(4,9)\to74.\end{gathered}$$
Since $1{,}000=10\cdot91+90$, the ten full blocks contain $40$ solutions, and the last block $911,\dots,1{,}000$ covers the residues $1$ to $90$, which include all four classes. Total $\boxed{44}$.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-i-9",
      answer: "45",
      solution: String.raw`Modulo $99$, $100\equiv1$, so $a_n\equiv a_{n-1}+n$ and
$$a_n\equiv10+11+\dots+n=\frac{n(n+1)}2-45.$$
$2$ is a unit modulo $99$, so $99\mid a_n$ exactly when $n(n+1)\equiv90\pmod{99}$.

Modulo $9$: $n(n+1)\equiv0$, and the factors are coprime, so $n\equiv0$ or $8$. Modulo $11$: $n^2+n-90\equiv n^2+n-2=(n+2)(n-1)$, so $n\equiv1$ or $9$. The four classes modulo $99$ are $45$, $9$, $89$ and $53$. The condition is $n>10$, which removes $9$, and the least of the rest is $\boxed{45}$.`
    },
    "p-lehigh14": {
      kind: "practice",
      slug: "2014-lehigh-math-contest-38",
      answer: "1002",
      solution: String.raw`The condition is $n^2\equiv n\pmod{1000}$ with $1\le n\le999$. Modulo $8$, $n(n-1)\equiv0$ with coprime factors forces $n\equiv0$ or $1$; modulo $125$ likewise $n\equiv0$ or $1$. The four classes modulo $1000$ are $0$, $1$, $376$ ($\equiv0\bmod8$, $\equiv1\bmod{125}$) and $625$ ($\equiv1\bmod8$, $\equiv0\bmod{125}$). The positive ones sum to $1+376+625=\boxed{1002}$. Check: $376^2=141376$ and $625^2=390625$.`
    },
    "p-amc26": {
      kind: "practice",
      slug: "2026-amc-12a-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`For $m>1$ the number of $x$ with $1\le x<m$ and $m\mid x^2-1$ is the number of roots of $x^2\equiv1$ modulo $m$, since $x=0$ is not a root. It is the product of the counts for the prime powers in $m$ (N2.1.6): $2$ for an odd prime power, and $1$, $2$, $4$ for $2$, $4$ and $2^e$ with $e\ge3$. The count is a power of $2$, so at least $50$ means at least $64=2^6$.

Odd prime powers cost the same number of roots whatever the exponent, so use distinct small primes to the first power. The cheapest ways to reach $2^6$:
$$\begin{aligned}&8\cdot3\cdot5\cdot7\cdot11=9240,\\&4\cdot3\cdot5\cdot7\cdot11\cdot13=60060,\\&3\cdot5\cdot7\cdot11\cdot13\cdot17.\end{aligned}$$
In the first, $8$ supplies $4$ roots and each of the four odd primes $2$. The least is $9240$, with digit sum $15$: $\boxed{\textbf{(B)}}$.`
    },
    "e-units": {
      kind: "example",
      title: String.raw`A count against a known answer`,
      problem: String.raw`Count the residues $x$ modulo $36$ that are units modulo $12$ and units modulo $18$, using {{ref:count}}, and compare with the number of units modulo $36$.`,
      solution: String.raw`__The sets.__ $R_1=\{1,5,7,11\}$ modulo $12$ and $R_2=\{1,5,7,11,13,17\}$ modulo $18$. Here $g=6$ and $L=36$.

__Group by residue modulo $6$.__ Every unit modulo $12$ or $18$ is prime to $6$, so it is $1$ or $5$ modulo $6$. In $R_1$: $1,7$ are $1$, and $5,11$ are $5$, so $n_1(1)=n_1(5)=2$. In $R_2$: $1,7,13$ are $1$, and $5,11,17$ are $5$, so $n_2(1)=n_2(5)=3$. Every other residue has $n_1=n_2=0$.

__Count.__
$$n_1(1)n_2(1)+n_1(5)n_2(5)=2\cdot3+2\cdot3=12.$$

__Compare.__ An integer is a unit modulo $36$ exactly when it is prime to $2$ and $3$, which is the same as being a unit modulo $12$ and modulo $18$. So the count must be $\varphi(36)=12$, and it is. Multiplying $|R_1|\,|R_2|=24$ would have counted the incompatible pairs too.`
    },
    "c-count": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`How many residues $x$ modulo $30$ satisfy $x\bmod6\in\{0,1,2\}$ and $x\bmod10\in\{0,5\}$?`,
      solution: String.raw`$g=2$. In $\{0,1,2\}$ the even residues are $0,2$ and the odd one is $1$; in $\{0,5\}$ there is one of each. The count is $2\cdot1+1\cdot1=3$: the classes $0$, $20$ and $25$ modulo $30$.`
    },
    "e-aime23": {
      kind: "example",
      slug: "2023-aime-i-7",
      answer: "49",
      title: String.raw`Overlapping moduli decide the remainders`,
      solution: String.raw`__The overlaps.__ Write $r_k=n\bmod k$. The moduli $2,3,4,5,6$ share factors, and compatibility (N2.1.4) gives three conditions before any search:
$$\begin{gathered}r_4\equiv r_2\pmod2,\qquad r_6\equiv r_2\pmod2,\\r_6\equiv r_3\pmod3.\end{gathered}$$
In particular $r_6$ is determined by $r_2$ and $r_3$, and $r_4\in\{r_2,r_2+2\}$. Distinctness forces $r_4=r_2+2$.

__Case $r_2=0$.__ Then $r_4=2$, and $r_3\notin\{0,2\}$, so $r_3=1$ and $r_6=4$. The remainders so far are $0,2,1,4$, so $r_5=3$.

__Case $r_2=1$.__ Then $r_4=3$. If $r_3=0$, then $r_6=3=r_4$, which is excluded. So $r_3=2$ and $r_6=5$. The remainders so far are $1,3,2,5$, so $r_5\in\{0,4\}$.

__Merge.__ Each case is one choice of $(r_3,r_4,r_5)$, and $3$, $4$, $5$ are coprime, so it is one class modulo $60$: $(1,2,3)\to58$, $(2,3,0)\to35$ and $(2,3,4)\to59$. Below $1000=16\cdot60+40$ there are $17$ numbers $\equiv35$ and $16$ each $\equiv58$ and $\equiv59$. The answer is $17+16+16=\boxed{49}$.`
    },
    "e-three": {
      kind: "example",
      title: String.raw`Three conditions in two orders`,
      problem: String.raw`Find every residue $x$ modulo $60$ with $x\bmod4\in\{1,2\}$, $x\bmod6\in\{1,2,5\}$ and $x\bmod10\in\{1,2,7\}$. Merge the conditions in two different orders and compare the work.`,
      solution: String.raw`All three pairwise gcds are $2$, so only parity matters for compatibility. In each set record how many elements are odd and how many even: $\{1,2\}$ has $1$ odd and $1$ even, $\{1,2,5\}$ has $2$ odd and $1$ even, and $\{1,2,7\}$ has $2$ odd and $1$ even.

__First order: $4$ and $6$, then $10$.__ The first merge tests $2\cdot3=6$ pairs and keeps $1\cdot2+1\cdot1=3$ classes modulo $12$, namely $1$, $5$ (odd) and $2$ (even). The second merge tests $3\cdot3=9$ pairs and keeps $2\cdot2+1\cdot1=5$ classes modulo $60$. That is $15$ pair tests.

__Second order: $6$ and $10$, then $4$.__ The first merge tests $9$ pairs and keeps $2\cdot2+1\cdot1=5$ classes modulo $30$ ($4$ odd, $1$ even). The second tests $5\cdot2=10$ pairs and keeps $4\cdot1+1\cdot1=5$. That is $19$ pair tests.

__The classes.__ Both orders end with the same five classes,
$$x\equiv1,\ 2,\ 17,\ 37,\ 41\pmod{60}.$$
For example $17\equiv1\pmod4$, $17\equiv5\pmod6$ and $17\equiv7\pmod{10}$. The first order is cheaper because it starts with the smallest set. In a merge by hand each pair test is a small CRT computation, so the saving is real.`
    },
    "e-aime13": {
      kind: "example",
      slug: "2013-aime-i-11",
      answer: "148",
      title: String.raw`Apply the gcd obstruction first`,
      solution: String.raw`__The fixed part.__ $14$, $15$ and $16$ all divide $N$, so $N\equiv0\pmod{1{,}680}$, where $1{,}680=\operatorname{lcm}(14,15,16)=2^4\cdot3\cdot5\cdot7$.

__The obstruction.__ A remainder of $3$ needs $x\ge4$. For $N\equiv3\pmod x$ to be compatible with $N\equiv0\pmod{1{,}680}$, the gcd $\gcd(x,1{,}680)$ must divide $3$. Among $4,\dots,13$, this leaves only $x$ that are odd and prime to $5$ and $7$: that is $9$, $11$ and $13$, whose gcds with $1{,}680$ are $3$, $1$ and $1$. Exactly three values are needed, so $\{x,y,z\}=\{9,11,13\}$. Testing this first removes every other choice of three numbers at once.

__Merge.__ $N\equiv3\pmod{1{,}287}$ with $1{,}287=9\cdot11\cdot13$, and $N=1{,}680t$. The moduli share the factor $3$, and $3\equiv0\pmod3$ is compatible. Dividing $1{,}680t\equiv3\pmod{1{,}287}$ by $3$, and the modulus too (N2.1.2), gives
$$560t\equiv1\pmod{429},\qquad 131t\equiv1\pmod{429}.$$
Since $131^2=17{,}161=40\cdot429+1$, the least $t$ is $131$, so $N=1{,}680\cdot131=220{,}080$.

__Answer.__ $N=2^4\cdot3\cdot5\cdot7\cdot131$, and the sum of its distinct prime divisors is $2+3+5+7+131=\boxed{148}$.`
    },
    "p-pair": {
      kind: "practice",
      answer: "4",
      problem: String.raw`How many residues $x$ modulo $24$ satisfy $x\bmod8\in\{1,2,3\}$ and $x\bmod12\in\{2,3,5,10\}$? Find the count with {{ref:count}} before listing them.`,
      solution: String.raw`$g=4$. Modulo $4$, the first set gives $1,2,3$, one each. The second gives $2,3,1,2$: $n_2(1)=1$, $n_2(2)=2$, $n_2(3)=1$. The count is $1\cdot1+1\cdot2+1\cdot1=4$. The classes are $2$, $3$, $10$ and $17$ modulo $24$; for instance $17\equiv1\pmod8$ and $17\equiv5\pmod{12}$.`
    },
    "p-hmmt99": {
      kind: "practice",
      slug: "1999-hmmt-february-algebra-7",
      answer: "41",
      solution: String.raw`The conditions $N\equiv1\pmod k$ for $k=2,\dots,8$ merge into $N\equiv1\pmod{840}$, since $840=\operatorname{lcm}(2,\dots,8)$ and all the target residues agree. Between $1000$ and $2000$ the only such $N$ is $1681=41^2$. A number of piles that is neither $1$ nor $N$ must be a divisor strictly between, and $1681$ has only the divisor $\boxed{41}$ there.`
    },
    "p-aime12": {
      kind: "practice",
      slug: "2012-aime-ii-12",
      answer: "958",
      hints: [String.raw`Which residues modulo $p$ make $n$ $p$-safe, and how many are there for each of the three primes?`],
      solution: String.raw`$n$ is $p$-safe exactly when $n\bmod p\in\{3,4,\dots,p-3\}$, a set of $p-5$ residues. So the three conditions are sets of $2$, $6$ and $8$ residues modulo the coprime numbers $7$, $11$, $13$, and they merge into $2\cdot6\cdot8=96$ classes modulo $1{,}001$.

$10{,}000=9\cdot1{,}001+991$. The nine full blocks contain $864$ safe numbers. The last block $9{,}010,\ \dots,\ 10{,}000$ covers the residues $1$ to $991$, so it misses the residues $992,\dots,1{,}000$ and $0$, which are $-9,\dots,0$. Of these, $-4$ and $-3$ are safe for all three primes ($-4\equiv3,7,9$ and $-3\equiv4,8,10$ modulo $7,11,13$), and the others fail modulo $7$. So the last block has $96-2=94$, and the total is $864+94=\boxed{958}$.`
    },
    "p-aime01": {
      kind: "practice",
      slug: "2001-aime-i-11",
      answer: "149",
      hints: [String.raw`If $P_i$ is in column $c_i$, what are $x_i$ and $y_i$ in terms of $N$ and $c_i$?`],
      solution: String.raw`Let $P_i$ be in column $c_i$, with $1\le c_i\le N$. Then $x_i=(i-1)N+c_i$ and $y_i=5(c_i-1)+i$ ({{ref:fig:grid}}). The five conditions are
$$\begin{aligned}c_1&=5c_2-3,& N+c_2&=5c_1-4,\\2N+c_3&=5c_4-1,& 3N+c_4&=5c_5,\\4N+c_5&=5c_3-2.\end{aligned}$$
The first two give $N=24c_2-19$, so $N\equiv5\pmod{24}$. The last three give $125c_3=117N+51+c_3$, so $124c_3=117N+51$ and
$$117N+51\equiv0\pmod{124}.$$
Modulo $4$ this is $N\equiv1$. Modulo $31$ it is $24N\equiv11$, and $24^{-1}\equiv22$ (since $24\cdot22=528=17\cdot31+1$), so $N\equiv242\equiv25$. Together, $N\equiv25\pmod{124}$.

Now merge $N\equiv5\pmod{24}$ with $N\equiv25\pmod{124}$. The gcd is $4$, and $5\equiv25\equiv1\pmod4$, so there is one class modulo $744$. Writing $N=25+124s$, the condition $4s\equiv-20\pmod{24}$ gives $s\equiv1\pmod6$, so $N\equiv149\pmod{744}$.

For $N=149$: $c_2=7$, $c_1=32$, $c_3=141$, $c_5=107$, $c_4=88$, all between $1$ and $149$. The answer is $\boxed{149}$.

{{fig:grid}}`
    },
    "p-arml10": {
      kind: "practice",
      slug: "2010-arml-individual-10",
      answer: "6248",
      hints: [String.raw`Which digits can the common string contain? What does one such string say about $n$ modulo $16$ and modulo $625$?`],
      solution: String.raw`Call the common last four digits $d_3d_2d_1d_0$. They are base-$2$ digits, so each is $0$ or $1$. The conditions say $n\equiv\beta=\sum d_i2^i\pmod{16}$ and $n\equiv\varphi=\sum d_i5^i\pmod{625}$. Each of the $16$ strings gives one class modulo $10000$, and each element of $\mathcal S$ comes from exactly one string.

Write the class with the two idempotents $e_1=625$ ($\equiv1\bmod16$, $\equiv0\bmod625$) and $e_2=9376$ ($\equiv0\bmod16$, $\equiv1\bmod625$, since $9376=16\cdot586$ and $9376-1=15\cdot625$):
$$n\equiv625\beta+9376\varphi\pmod{10000}.$$
Over the $16$ strings each digit is $1$ eight times, so $\sum\beta=8\cdot15=120$ and $\sum\varphi=8\cdot156=1248$. Then
$$\begin{aligned}\sum n&\equiv625\cdot120+9376\cdot1248\\&\equiv5000+1248=\boxed{6248}\pmod{10000},\end{aligned}$$
since $625\cdot120=75000$, and $9376\cdot1248-1248=(15\cdot625)(16\cdot78)$ is a multiple of $10000$.`
    },
    "p-chmmc19": {
      kind: "practice",
      slug: "2019-chmmc-individual-6",
      answer: "945516",
      solution: String.raw`The modulus is $M=3\cdot11\cdot13\cdot19=8{,}151$, and $f(a,b,c,d)$ is the residue in $[0,\ 8{,}150]$ given by the Chinese remainder theorem. Pair each quadruple with
$$(a',b',c',d')=(3-a,\ 11-b,\ 13-c,\ 19-d).$$
The ranges are preserved, and $a'+b'+c'+d'=46-23=23$, so this is a pairing of the quadruples in the sum (no quadruple is its own partner, since $3-a=a$ is impossible). Since $f'\equiv-f$ modulo each prime, $f+f'\equiv0\pmod M$. Neither is $0$, because $a\not\equiv0\pmod3$, so $f+f'=M$, and the sum is $M/2$ times the number of quadruples.

Count them by $a$. For $a=1$, $b+c+d=22$ with $d\in[1,18]$ means $c\in[4-b,21-b]\cap[1,12]$, giving $10,11,12,12,12,12,12,12,12,11$ for $b=1,\dots,10$: $116$ in all. For $a=2$, $c\in[3-b,20-b]\cap[1,12]$ gives $11,12,12,12,12,12,12,12,11,10$: also $116$. So there are $232$ quadruples, and the sum is $116\cdot8{,}151=\boxed{945{,}516}$.`
    },
    "e-aime85": {
      kind: "example",
      slug: "1985-aime-13",
      answer: "401",
      title: String.raw`Eliminate, then test the candidate`,
      solution: String.raw`__Eliminate.__ Let $d$ divide $a_n=100+n^2$ and $a_{n+1}=100+(n+1)^2$. Then $d$ divides the difference $2n+1$; conversely, a common divisor of $a_n$ and $2n+1$ divides $a_{n+1}=a_n+(2n+1)$. So $d_n=\gcd(100+n^2,\ 2n+1)$, and $d$ divides
$$4(100+n^2)-(2n+1)(2n-1)=400+1=401.$$
So $d_n$ divides $401$, which is prime.

__Test the candidate.__ By the converse in {{ref:elim}}, $d=401$ occurs exactly when $100+n^2$ and $2n+1$ have a common root modulo $401$. The linear condition gives $n\equiv200\pmod{401}$, and then $100+200^2=40{,}100=100\cdot401$. So $d_{200}=401$, and the maximum is $\boxed{401}$.`
    },
    "c-elim": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`As $n$ runs over the positive integers, what is the largest value of $\gcd(2n+1,\ n^2+n+1)$?`,
      solution: String.raw`A common divisor divides $4(n^2+n+1)-(2n+1)^2=3$. At $n=1$ both numbers are $3$, so the largest value is $3$.`
    },
    "e-four": {
      kind: "example",
      title: String.raw`A divisor of the eliminant that never occurs`,
      problem: String.raw`Which values can $\gcd(n^2+1,\ n^2+5)$ take as $n$ runs over the integers?`,
      solution: String.raw`__Eliminate.__ A common divisor divides the difference $4$, so the gcd is $1$, $2$ or $4$.

__Test each candidate.__ For $d=4$ the two polynomials would need a common root modulo $4$, and already $n^2+1\equiv0\pmod4$ has none, since squares are $0$ or $1$ modulo $4$. So $4$ never occurs. For $d=2$, any odd $n$ makes both numbers even. For $d=1$, any even $n$ makes $n^2+1$ odd.

The gcd is $2$ when $n$ is odd and $1$ when $n$ is even. The eliminant $4$ is a bound, and it is not attained.`
    },
    "e-zero": {
      kind: "example",
      title: String.raw`A common factor makes the eliminant zero`,
      problem: String.raw`For $n\ge2$, find $\gcd(n^2-1,\ n^2+n)$, and determine which positive integers occur as its value.`,
      solution: String.raw`__The elimination stalls.__ The difference is $(n^2+n)-(n^2-1)=n+1$, which still contains $n$, and $n+1$ divides both numbers: any further combination that removes $n$ is the zero polynomial. The reason is the common factor $h(n)=n+1$.

__Factor first.__ $n^2-1=(n+1)(n-1)$ and $n^2+n=(n+1)n$, so
$$\begin{aligned}\gcd(n^2-1,\,n^2+n)&=(n+1)\gcd(n-1,\,n)\\&=n+1,\end{aligned}$$
since consecutive integers are coprime.

__The values.__ For $n\ge2$ the gcd is $n+1$, which takes every integer value from $3$ up. No finite list bounds it, which is what a zero eliminant signals.`
    },
    "p-umd21": {
      kind: "practice",
      slug: "2021-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Modulo $n+2$, $n+15\equiv13$, so $n+2\mid(n+15)^2$ exactly when $n+2\mid169$. With $n\ge1$, $n+2\in\{13,169\}$, so $n=11$ or $167$, and the sum is $178$: $\boxed{\textbf{(C)}}$.`
    },
    "p-ahsme56": {
      kind: "practice",
      slug: "1956-ahsme-48",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Let $d=2p-5$. Then $d$ divides $2(3p+25)-3(2p-5)=65$. Multiplying $3p+25$ by $2$ adds no new divisors here, because $d$ is odd. The quotient is positive only if $d>0$, so $d\in\{1,5,13,65\}$ and $p\in\{3,5,9,35\}$. Each works: the quotients are $34$, $8$, $4$ and $2$. $\boxed{\textbf{(B)}}$.`
    },
    "p-ahsme90": {
      kind: "practice",
      slug: "1990-ahsme-19",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`A common divisor of $N^2+7$ and $N+4$ divides $N^2+7-(N+4)(N-4)=23$. So the fraction fails to be in lowest terms exactly when $23\mid N+4$, and then $N^2+7\equiv16+7\equiv0\pmod{23}$ as well. The values $N\equiv19\pmod{23}$ in $[1,1990]$ are $19,42,\dots,19+23\cdot85=1974$, which is $86$ values: $\boxed{\textbf{(B)}}$.`
    },
    "p-ahsme85": {
      kind: "practice",
      slug: "1985-ahsme-26",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`$\gcd(n-13,\,5n+6)=\gcd(n-13,\,5\cdot13+6)=\gcd(n-13,\,71)$, so the fraction is reducible exactly when $71\mid n-13$. It must also be nonzero, so $n\ne13$, and the least positive $n$ is $13+71=84$. That is not among the listed values: $\boxed{\textbf{(E)}}$.`
    },
    "p-hmmt02": {
      kind: "practice",
      slug: "2002-hmmt-february-algebra-5",
      answer: "6",
      solution: String.raw`Let $g$ be the gcd. It divides $2002+2=2004$ and
$$2002^2+2-2002(2002+2)=-4002,$$
so it divides $\gcd(2004,4002)=\gcd(2004,6)=6$. Conversely $6$ divides every term: $2002^k+2$ is even, and $2002\equiv1\pmod3$ gives $2002^k+2\equiv0\pmod3$. So $g=\boxed6$.`
    },
    "p-lehigh34": {
      kind: "practice",
      slug: "2014-lehigh-math-contest-34",
      answer: "40400",
      solution: String.raw`A common divisor $d$ of $a+201b$ and $201a+b$ divides
$$\begin{aligned}201(a+201b)-(201a+b)&=(201^2-1)b,\\201(201a+b)-(a+201b)&=(201^2-1)a,\end{aligned}$$
so it divides $(201^2-1)\gcd(a,b)=40{,}400$. The bound is attained: with $b=1$ and $a=40{,}400-201=40{,}199$, we get $a+201b=40{,}400$ and $201a+b=8{,}080{,}000=200\cdot40{,}400$. The answer is $\boxed{40{,}400}$.`
    },
    "p-pumac08": {
      kind: "practice",
      slug: "2008-pumac-division-a-algebra-3",
      answer: "120",
      solution: String.raw`Factor: $f(n)=n(9n^4-5n^2-4)=n(n^2-1)(9n^2+4)$.

__$120$ divides every value.__ $3$ divides $n(n-1)(n+1)$. If $n$ is odd, $8\mid n^2-1$. If $n=2k$, then $f(n)=8k(4k^2-1)(9k^2+1)$. If $5\nmid n(n^2-1)$, then $n^2\equiv4\pmod5$ and $9n^2+4\equiv40\equiv0$.

__Nothing larger.__ The gcd divides the gcd of any three values:
$$\begin{aligned}f(17)&=2^5\cdot3^2\cdot5\cdot17\cdot521,\\f(19)&=2^3\cdot3^2\cdot5\cdot19\cdot3253,\\f(20)&=2^4\cdot3\cdot5\cdot7\cdot17\cdot19\cdot53,\end{aligned}$$
and the gcd of these three is $2^3\cdot3\cdot5$. So the answer is $\boxed{120}$.`
    },
    "c-cancel": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`How many residues $x$ modulo $21$ satisfy $6x\equiv15\pmod{21}$?`,
      solution: String.raw`$\gcd(6,21)=3$ divides $15$, so by {{ref:cancel}} the congruence becomes $2x\equiv5\pmod7$, that is $x\equiv6\pmod7$. Above it lie $3$ residues modulo $21$: $6$, $13$ and $20$.`
    },
    "c-undef": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which statement about congruences modulo $8$ is true?`,
      choices: [String.raw`$6/2\equiv3$, so $x\equiv3$ is the only solution of $2x\equiv6$.`, String.raw`$2x\equiv6$ has exactly two solutions, $3$ and $7$.`, String.raw`$2x\equiv3$ has exactly one solution.`, String.raw`$3x\equiv6$ has exactly two solutions, $2$ and $6$.`],
      solution: String.raw`$\gcd(2,8)=2$ divides $6$, so $2x\equiv6$ has two solutions, $x\equiv3\pmod4$: that is $3$ and $7$, and (B) is true. (A) treats $2$ as a unit. In (C), $2\nmid3$, so there is no solution. In (D), $3$ is a unit, so the only solution is $x\equiv2$, and $3\cdot6=18\equiv2$, not $6$.`
    },
    "e-aime20": {
      kind: "example",
      slug: "2020-aime-ii-10",
      answer: "239",
      title: String.raw`A quotient reduced modulo a number that may be even`,
      solution: String.raw`__Set up.__ The sum of the first $n$ cubes is $T^2$ with $T=n(n+1)/2$. Let $m=n+5$. A remainder of $17$ needs $m>17$, and the condition is $T^2\equiv17\pmod m$.

__The trap.__ Modulo $m$, $n\equiv-5$, and it is tempting to write $T\equiv(-5)(-4)/2=10$. That uses $2$ as a unit, which is correct only for odd $m$. For even $m$ the value of $T\bmod m$ needs $n(n+1)\bmod 2m$.

__Reduce the numerator modulo $2m$.__ Exactly, $n(n+1)=(m-5)(m-4)=m^2-9m+20$. Modulo $2m$, $-9m\equiv m$, and $m^2\equiv0$ if $m$ is even while $m^2\equiv m$ if $m$ is odd (since $m(m-1)$ is then a multiple of $2m$). So
$$n(n+1)\equiv\begin{cases}20&m\text{ odd},\\m+20&m\text{ even}\end{cases}\pmod{2m},$$
so
$$T\equiv\begin{cases}10&m\text{ odd},\\ \tfrac m2+10&m\text{ even}\end{cases}\pmod m.$$

__$m$ odd.__ $100\equiv17$, so $m\mid83$, and $m>17$ gives $m=83$, $n=78$.

__$m$ even.__ Write $m=2k$, so $T\equiv k+10\pmod{2k}$ and $T^2\equiv k^2+20k+100\equiv k^2+100$. Modulo $2k$, $k^2\equiv0$ if $k$ is even and $k^2\equiv k$ if $k$ is odd. For even $k$ we would need $2k\mid83$, impossible. For odd $k$ we need $2k\mid k+83$, so $k\mid83$. Since $m>17$ rules out $k=1$, only $k=83$ remains, and it works: $2\cdot83\mid166$. So $m=166$ and $n=161$.

__Answer.__ $78+161=\boxed{239}$. The shortcut $T\equiv10$ finds only $n=78$. Check $n=161$: $T=13{,}041\equiv93\pmod{166}$ and $93^2=8{,}649=52\cdot166+17$.`
    },
    "e-pumac22": {
      kind: "example",
      slug: "2022-pumac-division-a-number-theory-4",
      answer: "3927",
      title: String.raw`Counting units and nonunits separately`,
      solution: String.raw`__Split.__ $2023=7\cdot17^2$, and by the Chinese remainder theorem the number of pairs is $N(7)\cdot N(289)$, where $N(q)$ counts pairs modulo $q$ with $y^3\equiv x^2$.

__Modulo $7$.__ The cubes modulo $7$ are $0$ for $y=0$, $1$ for $y=1,2,4$, and $6$ for $y=3,5,6$. Now $x^2\equiv0$ has one root, $x^2\equiv1$ has two, and $x^2\equiv6$ has none, since the squares are $0,1,2,4$. So $N(7)=1+3\cdot2=7$.

__Modulo $289$, units.__ If $17\nmid y$, then $y^3$ is a unit, and so is any root $x$. If $x_0$ is one root, every root $x$ has $(x/x_0)^2\equiv1$, and the only square roots of $1$ modulo $17^2$ are $\pm1$ (N2.6.2). So a unit square has exactly two square roots, squaring is two-to-one on the $\varphi(289)=272$ units, and exactly $136$ of them are squares. Since $y^3=y\cdot y^2$, it is a square exactly when $y$ is. So $136$ values of $y$ give two roots each, and the units contribute $136\cdot2=272$ pairs.

__Modulo $289$, nonunits.__ If $17\mid y$, then $17^3\mid y^3$, so $y^3\equiv0$ and the condition is $289\mid x^2$, that is $17\mid x$. There are $17$ choices of $y$ and $17$ of $x$, and all $289$ pairs work: here nothing can be canceled, and a whole block of residues lies above the reduced solution $x\equiv y\equiv0\pmod{17}$.

__Total.__ $N(289)=272+289=561$, and the answer is $7\cdot561=\boxed{3927}$.`
    },
    "p-amc05a": {
      kind: "practice",
      slug: "2005-amc-10a-21",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$1+\dots+n=n(n+1)/2$, and
$$\frac{6n}{n(n+1)/2}=\frac{12}{n+1}.$$
This is an integer exactly when $n+1\mid12$, so $n+1\in\{2,3,4,6,12\}$: five values, $\boxed{\textbf{(B)}}$.`
    },
    "p-lin72": {
      kind: "practice",
      answer: "12",
      problem: String.raw`How many residues $x$ modulo $72$ satisfy $12x\equiv36\pmod{72}$?`,
      solution: String.raw`$\gcd(12,72)=12$ divides $36$, so by {{ref:cancel}} the congruence is $x\equiv3\pmod6$, one class modulo $6$, which is $12$ classes modulo $72$.`
    },
    "p-amc05b": {
      kind: "practice",
      slug: "2005-amc-10b-22",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`$\dfrac{n!}{n(n+1)/2}=\dfrac{2\,(n-1)!}{n+1}$. If $n+1$ is an odd prime $p$, then $p\nmid2\,(p-2)!$, so the quotient is not an integer. Otherwise it is: $n+1=2$ gives $1$. If $n+1=ab$ with $1<a<b$, then $a$ and $b$ are different factors of $(n-1)!$. If $n+1=q^2$ with $q$ an odd prime, then $q$ and $2q$ are factors of $(n-1)!$, as in $\frac{2\cdot7!}9=1{,}120$, and $n+1=4$ gives $\frac{2\cdot2!}4=1$. For $n\le24$ the bad values are $n+1\in\{3,5,7,11,13,17,19,23\}$, so $24-8=16$ values work: $\boxed{\textbf{(C)}}$.`
    },
    "p-sq32": {
      kind: "practice",
      answer: "8",
      problem: String.raw`How many residues $x$ modulo $32$ satisfy $x^2\equiv4\pmod{32}$?`,
      solution: String.raw`$x$ must be even. Write $x=2y$; then $4y^2\equiv4\pmod{32}$ is $y^2\equiv1\pmod8$ by {{ref:cancel}}, which holds for every odd $y$. Since $x=2y$ modulo $32$ corresponds to $y$ modulo $16$, there are $8$ odd values of $y$, and $8$ solutions: $x\equiv2\pmod4$.`
    },
    "p-amc24": {
      kind: "practice",
      slug: "2024-amc-10b-24",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`$P(m)=\dfrac{4m+2m^2+m^4+m^8}8$, so reduce the numerator modulo $8$. For even $m=2k$ it is $8k+8k^2+16k^4+256k^8\equiv0$. For odd $m$, $m^2\equiv m^4\equiv m^8\equiv1\pmod8$, and the numerator is $4m+4=4(m+1)\equiv0$ since $m+1$ is even. So $P(m)$ is an integer for every integer $m$, and all four values are integers: $\boxed{\textbf{(E)}}$.`
    },
    "e-recon": {
      kind: "example",
      title: String.raw`Recovering the damaged fraction`,
      problem: String.raw`Recover the fraction of the opening: $a/b$ in lowest terms with $|a|\le3$, $1\le b\le5$ and $a\equiv15b\pmod{37}$. Show that it is unique.`,
      solution: String.raw`__Uniqueness.__ $2AB=30<37$, so by {{ref:recon}} there is at most one such fraction.

__Bound the multiple.__ Write $a=15b-37k$. Then $0\le k\le(15\cdot5+3)/37=78/37$, so $k\in\{0,1,2\}$, and for each $k$
$$\frac{37k-3}{15}\le b\le\frac{37k+3}{15}.$$

__Test.__ $k=0$: $b\le\tfrac15$, no denominator. $k=1$: $2.27\le b\le2.67$, no integer. $k=2$: $4.73\le b\le5.13$, so $b=5$ and $a=75-74=1$ ({{ref:fig:box}}).

The fraction is $\tfrac15$. The three values of $k$ are three steep lines $a=15b-37k$, and only one of them passes through a lattice point of the box.`
    },
    "c-recon": {
      kind: "checkpoint",
      answer: "-3/7",
      q: String.raw`A fraction $a/b$ in lowest terms has $|a|\le5$, $1\le b\le9$ and residue $14$ modulo $101$. Find it.`,
      solution: String.raw`$2\cdot5\cdot9=90<101$, so it is unique. With $a=14b-101k$, $0\le k\le(126+5)/101$, so $k\le1$. For $k=0$, $b\le\tfrac5{14}$. For $k=1$, $\tfrac{96}{14}\le b\le\tfrac{106}{14}$, so $b=7$ and $a=98-101=-3$. The fraction is $-\tfrac37$. Check: $7\cdot14=98\equiv-3\pmod{101}$.`
    },
    "e-sharp": {
      kind: "example",
      title: String.raw`Below the theorem's bound`,
      problem: String.raw`For the box $|a|\le3$, $1\le b\le5$, {{ref:recon}} needs $m>30$. Show that every residue modulo $29$ still determines at most one fraction in the box, and find two different fractions in the box with the same residue modulo $27$.`,
      solution: String.raw`__What a collision needs.__ Two different fractions $a/b$ and $a'/b'$ in the box with the same residue modulo $m$ have $m\mid ab'-a'b\ne0$, with $b,b'$ units modulo $m$. Each product $|a|b'$ and $|a'|b$ is one of the numbers $|a|\cdot b$ with $|a|\le3$, $b\le5$, so it is at most $15$, and the products that are at least $13$ are only $15=3\cdot5$.

__Modulo $29$.__ The cross product has size at most $30$, so it would have to be $\pm29$. That needs $|a|b'+|a'|b\ge29$, so both products are at least $14$, and both are $15$. Then $b=b'=5$ and $|a|=|a'|=3$, and the cross product is $0$ or $\pm30$, never $\pm29$. So $29$ is safe, although $2AB=30>29$.

__Modulo $27$.__ Now $27=15+12$ is available: $a=3$, $b'=5$ and $a'=-3$, $b=4$. The fractions $\tfrac34$ and $-\tfrac35$ have cross product $3\cdot5-(-3)\cdot4=27$, and $4$, $5$ are units modulo $27$. Indeed both are $21$: $4\cdot21=84\equiv3$ and $5\cdot21=105\equiv-3\pmod{27}$.

The theorem's condition is sufficient. For a particular box the exact threshold comes from listing the cross products that can occur.`
    },
    "p-recon77": {
      kind: "practice",
      answer: "5/4",
      problem: String.raw`A fraction $a/b$ in lowest terms with $|a|\le5$ and $1\le b\le9$ has residue $77$ modulo $101$. Find it.`,
      solution: String.raw`$2\cdot5\cdot9=90<101$, so the fraction is unique. With $a=77b-101k$, $k\le(693+5)/101<7$, and $k=0$ would need $b\le\tfrac5{77}$. The intervals $\frac{101k-5}{77}\le b\le\frac{101k+5}{77}$ are: $k=1$: $[1.25,1.38]$; $k=2$: $[2.56,2.69]$; $k=3$: $[3.87,4.00]$. So $k=3$, $b=4$, $a=308-303=5$, and the fraction is $\tfrac54$. By uniqueness the remaining $k$ need not be tested.`
    },
    "p-hit": {
      kind: "practice",
      answer: "67",
      problem: String.raw`How many residues modulo $101$ are the residue of some fraction $a/b$ with $|a|\le5$ and $1\le b\le9$?`,
      solution: String.raw`$2\cdot5\cdot9<101$, so different reduced fractions in the box have different residues, and the answer is the number of reduced fractions. Besides $0$, for $|a|=1,2,3,4,5$ the denominators prime to $|a|$ number $9$, $5$, $6$, $5$ and $8$, which is $33$. With both signs that is $66$, and with $0$ it is $67$.`
    },
    "p-collide": {
      kind: "practice",
      answer: "85",
      problem: String.raw`For the box $|a|\le5$, $1\le b\le9$, what is the largest modulus $m$ for which two different fractions in the box, with denominators prime to $m$, have the same residue?`,
      solution: String.raw`A collision modulo $m$ needs $m\mid ab'-a'b\ne0$, and $|ab'-a'b|\le|a|b'+|a'|b\le90$. The products $|a|b$ that are at least $41$ are only $45=5\cdot9$.

For $86\le m\le90$ the cross product would be $\pm m$, so both products are at least $m-45\ge41$, hence both are $45$: then $b=b'=9$, the cross product is $0$ or $\pm90$, and $9$ is not a unit modulo $90$. So no collision.

For $m=85=45+40$: $\tfrac59$ and $-\tfrac58$ have cross product $5\cdot8+5\cdot9=85$, and $8$, $9$ are units modulo $85$. So the largest modulus is $85$, five less than the theorem's bound.`
    },
    "p-prob": {
      kind: "practice",
      answer: "7/9",
      problem: String.raw`A probability $p=a/b$ in lowest terms with $0\le a\le b\le10$ is computed modulo the prime $211$, and the result is $118$. Find $p$.`,
      solution: String.raw`The box $|a|\le10$, $1\le b\le10$ has $2AB=200<211$, so $p$ is determined. With $a=118b-211k$, $k\le(1{,}180+10)/211<6$, and $k=0$ would need $b\le\tfrac{10}{118}$. The intervals $\frac{211k-10}{118}\le b\le\frac{211k+10}{118}$ are $[1.70,1.87]$, $[3.49,3.66]$, $[5.28,5.45]$, $[7.07,7.24]$ for $k=1,2,3,4$, with no integer, and $[8.86,9.03]$ for $k=5$, giving $b=9$ and $a=1{,}062-1{,}055=7$. So $p=\tfrac79$.`
    },
    "p-amc22": {
      kind: "practice",
      slug: "2022-amc-10b-25",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`$S_n$ is the residue of the fraction $\tfrac17$ modulo $2^n$, and its binary digits are $x_0,\dots,x_{n-1}$. Since $7=8-1$, modulo $8^{N+1}$
$$-\frac17=\frac1{1-8}\equiv1+8+8^2+\dots+8^{N},$$
whose binary digits are $1$ exactly at the multiples of $3$. Negating (complement every digit and add $1$) gives the digits of $\tfrac17$: $x_0=x_1=x_2=1$, and for $k\ge3$, $x_k=0$ when $3\mid k$ and $x_k=1$ otherwise. Check: $7\cdot439=3073\equiv1\pmod{512}$, with $439=110110111_2$.

Since $3\mid2019$ and $3\mid2022$, the sum is $0+2\cdot1+4\cdot1+8\cdot0=6$: $\boxed{\textbf{(A)}}$.`
    },
    "r-aime14": {
      kind: "practice",
      slug: "2014-aime-i-8",
      answer: "937",
      solution: String.raw`$N^2\equiv N\pmod{10000}$ means $N(N-1)\equiv0$ modulo $16$ and modulo $625$. Since $N$ and $N-1$ are coprime, each prime power divides one of them, so the root set of $x^2-x$ is $\{0,1\}$ modulo $16$ and $\{0,1\}$ modulo $625$, and there are four classes modulo $10000$: $0$, $1$, and the two mixed ones. The class with $N\equiv0\pmod{16}$ and $N\equiv1\pmod{625}$ is $N=625t+1$ with $625t+1\equiv t+1\equiv0\pmod{16}$, so $t=15$ and $N\equiv9376$. The other mixed class is $10001-9376=625$. As four-digit endings, $0000$, $0001$ and $0625$ begin with the digit $0$, which is not allowed. So $abcd=9376$ and $abc=\boxed{937}$.`
    },
    "r-aime12": {
      kind: "practice",
      slug: "2012-aime-i-10",
      answer: "170",
      solution: String.raw`__The root set.__ $x^2\equiv256\pmod{1000}$ splits into $x^2\equiv0\pmod8$ and $x^2\equiv256\equiv6\pmod{125}$. Modulo $8$ the roots are $x\equiv0,4$, that is $x\equiv0\pmod4$: here $x^2\equiv0$ has a nonunit root set and $2$ cannot be canceled. Modulo $125$, $6$ is a unit and $16^2=256$, so a root $x$ has $(x/16)^2\equiv1$, and the only square roots of $1$ modulo $5^3$ are $\pm1$ (N2.6.2): the roots are $\pm16$.

__Merge.__ $x\equiv0\pmod4$ with $x\equiv\pm16\pmod{125}$ gives $x\equiv16$ or $484\pmod{500}$, that is $x\equiv16,484,516,984\pmod{1000}$.

__The tenth element.__ In increasing order the nonnegative roots are $16,484,516,984,1016,1484,1516,1984,2016,2484,\dots$, and $T=(x^2-256)/1000$ increases with $x$. The tenth is $x=2484$: $2484^2=6170256$, so $T=6170$ and the remainder is $\boxed{170}$.`
    },
    "r-pumac10": {
      kind: "practice",
      slug: "2010-pumac-division-a-number-theory-7",
      answer: "4527",
      solution: String.raw`$2010=2\cdot3\cdot5\cdot67$. By the Chinese remainder theorem a function modulo $2010$ is the same as four functions modulo $2$, $3$, $5$, $67$, and it is a polynomial function exactly when each of the four is: given polynomials $P_p$ for each prime, choose each coefficient by the CRT to match all four. Modulo a prime $p$ every function $f$ is a polynomial: by Fermat's little theorem $1-(x-a)^{p-1}$ is $1$ at $x=a$ and $0$ at every other residue, so $\sum_a f(a)\bigl(1-(x-a)^{p-1}\bigr)$ agrees with $f$. So there are $p^p$ of them. Hence $n=2^2\cdot3^3\cdot5^5\cdot67^{67}$, and the sum of the primes is
$$\begin{aligned}&2\cdot2+3\cdot3+5\cdot5+67\cdot67\\&\quad=4+9+25+4489=\boxed{4527}.\end{aligned}$$`
    },
    "r-aime21": {
      kind: "practice",
      slug: "2021-aime-i-10",
      answer: "59",
      hints: [String.raw`If $a_j=\frac m{m+1}$, what is the gcd of the numerator and the denominator $s$ steps later, before any reduction?`],
      solution: String.raw`__One run.__ Suppose $a_j=\frac m{m+1}$. While no reduction happens, the term $s$ steps later is $\dfrac{m+18s}{m+1+19s}$, whose gap between denominator and numerator is $s+1$. By elimination,
$$\gcd(m+18s,\ s+1)=\gcd\bigl(m-18,\ s+1\bigr),$$
since $m+18s=(m-18)+18(s+1)$. So the first reduction comes at the least $s$ for which $s+1$ shares a factor with $m-18$: that is $s+1=q$, the least prime factor of $m-18$. Then the gcd is $q$, the whole gap, and the reduced term has the form $\frac t{t+1}$ again, with
$$t=\frac{m+18(q-1)}q=\frac{m-18}q+18.$$
If $m-18=1$, no reduction ever happens and the run never ends.

__The runs.__ So $m-18$ is divided by its least prime factor $q$ at each run, and the index advances by $q-1$. Starting from $a_1=\frac{2020}{2021}$, $m-18=2002=2\cdot7\cdot11\cdot13$:
$$2002\xrightarrow{q=2}1001\xrightarrow{q=7}143\xrightarrow{q=11}13\xrightarrow{q=13}1,$$
so the qualifying indices are $j=1,\ 2,\ 8,\ 18,\ 30$ (the terms $\frac{1019}{1020},\frac{161}{162},\frac{31}{32},\frac{19}{20}$ after the first), and no later one. The sum is $1+2+8+18+30=\boxed{59}$.`
    },
    "r-amc07": {
      kind: "practice",
      slug: "2007-amc-10b-25",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The sum is $\dfrac{9a^2+14b^2}{9ab}$. If it is an integer, then $a\mid14b^2$, so $a\mid14$ since $\gcd(a,b)=1$; $b\mid9a^2$, so $b\mid9$; and $9\mid14b^2$, so $3\mid b$. Thus $a\in\{1,2,7,14\}$ and $b\in\{3,9\}$.

If $b=9$, the expression is $\dfrac{a^2+126}{9a}$, which needs $9\mid a^2$, so $3\mid a$: impossible. If $b=3$, it is $\dfrac{a^2+14}{3a}$, and $a=1,2,7,14$ give $5,3,3,5$. So there are $4$ pairs: $\boxed{\textbf{(A)}}$.`
    },
    "r-aime08": {
      kind: "practice",
      slug: "2008-aime-i-6",
      answer: "17",
      solution: String.raw`__The entries.__ By induction, the entry in row $k$ (counting the top row as row $0$) and position $j$ (from $0$) is $2^k(2j+k+1)$, for $0\le j\le49-k$: the two entries above it are $2^{k-1}(2j+k)$ and $2^{k-1}(2j+k+2)$.

__Cancel the unit.__ $2^k$ is a unit modulo $67$, so $67$ divides the entry exactly when $67\mid2j+k+1$. Since $1\le2j+k+1\le99-k<134$, this means $2j+k+1=67$, so $k=66-2j$ is even, and the entry exists when $j\le49-k$, that is $k\le32$. The even rows $k=0,2,\dots,32$ each contain exactly one such entry: $\boxed{17}$.`
    },
    "r-gcd": {
      kind: "practice",
      answer: "373",
      problem: String.raw`For how many integers $1\le n\le1{,}000$ is the fraction $\dfrac{n^2+2}{n+7}$ not in lowest terms?`,
      solution: String.raw`A common divisor divides $n^2+2-(n+7)(n-7)=51=3\cdot17$. By {{ref:elim}} each prime factor occurs exactly when $n\equiv-7$ modulo it, since then $n^2+2\equiv51\equiv0$. So the fraction is not reduced when $n\equiv2\pmod3$ ($333$ values) or $n\equiv10\pmod{17}$ ($59$ values); both hold when $n\equiv44\pmod{51}$ ($19$ values). The count is $333+59-19=373$.`
    },
    "r-sq144": {
      kind: "practice",
      answer: "12",
      problem: String.raw`How many residues $x$ modulo $144$ satisfy $x^2\equiv36\pmod{144}$?`,
      solution: String.raw`Modulo $16$: $x^2\equiv4$ forces $x=2y$ with $y^2\equiv1\pmod4$, so $y$ is odd. Since $x$ modulo $16$ corresponds to $y$ modulo $8$, there are $4$ roots: $x\equiv2,6,10,14$. Modulo $9$: $x^2\equiv0$ means $3\mid x$, so $x\equiv0,3,6$: $3$ roots. By the CRT there are $4\cdot3=12$ roots modulo $144$. The unit-root count $2\cdot2=4$ is wrong here because $36$ is not a unit.`
    },
    "r-recon2": {
      kind: "practice",
      answer: "-5/8",
      problem: String.raw`A fraction $q=a/b$ in lowest terms with $|a|\le10$ and $1\le b\le10$ satisfies $q\equiv1\pmod{13}$ and $q\equiv10\pmod{17}$. Find $q$.`,
      solution: String.raw`Merge first: the residue $r$ modulo $221$ has $r\equiv1\pmod{13}$ and $r\equiv10\pmod{17}$, so $r=27$. Then $2\cdot10\cdot10=200<221$, so the fraction is unique by {{ref:recon}}. With $a=27b-221k$, $0\le k\le(270+10)/221$, so $k\le1$. For $k=0$, $b\le\tfrac{10}{27}$. For $k=1$, $\tfrac{211}{27}\le b\le\tfrac{231}{27}$, so $b=8$ and $a=216-221=-5$. So $q=-\tfrac58$. Neither modulus alone would do: $2AB=200$ exceeds $13$ and $17$.`
    },
    "h-aime23": {
      kind: "practice",
      slug: "2023-aime-ii-15",
      answer: "363",
      hints: [String.raw`What is $a_n/23$ modulo $2^n$? How does that number change when $n$ grows by $1$?`],
      solution: String.raw`__Translate.__ $a_n=23t_n$, where $t_n\in[1,2^n)$ is the residue of $\tfrac1{23}$ modulo $2^n$. As in {{ref:p-amc22}}, these residues are the truncations of one infinite binary expansion: $t_{n+1}=t_n+x_n2^n$, where $x_n$ is the $n$th binary digit. So $a_n=a_{n+1}$ exactly when $x_n=0$.

__The digits.__ The order of $2$ modulo $23$ is $11$, and $2^{11}-1=2047=23\cdot89$. So
$$-\frac1{23}=\frac{89}{1-2^{11}}\equiv89\,(1+2^{11}+2^{22}+\cdots),$$
whose digits repeat the $11$-digit block of $89=00001011001_2$. Negating complements every digit and adds $1$; since $89$ is odd, the $1$ only restores the lowest digit. Hence $t_{11}=11110100111_2=1959$ (check: $23\cdot1959=45057=22\cdot2048+1$), and for $n\ge1$, $x_n=0$ exactly when $n\equiv0,3,4,6\pmod{11}$.

__Count.__ For $1\le n\le1000=11\cdot90+10$: $90$ values with $n\equiv0$ and $91$ each with $n\equiv3,4,6$, for $90+3\cdot91=\boxed{363}$.`
    },
    "h-hmmt26": {
      kind: "practice",
      slug: "2026-hmmt-february-algebra-and-number-theory-8",
      answer: "279",
      hints: [String.raw`Can a term be $0$ or $-1$ modulo $397$? If not, what may you divide the recurrence by?`],
      solution: String.raw`__The terms are units.__ If some $a_n\equiv0$, then $a_{n+1}\equiv0$, and every later term is $0$, contradicting $a_{2026}=9$. If $a_n\equiv-1$, the recurrence says $0\equiv-1$. So every $a_n$ and every $a_n+1$ is a unit, and the recurrence can be divided:
$$\frac1{a_{n+1}}=\frac{(a_n+1)^2}{a_n}=a_n+2+\frac1{a_n}.$$

__Telescope.__ Summing $\frac1{a_{n+1}}-\frac1{a_n}=a_n+2$ for $n=0,\dots,2025$:
$$a_0+\dots+a_{2025}+2\cdot2026\equiv\frac19-1\pmod{397}.$$
Since $397=9\cdot44+1$, $\frac19\equiv-44\equiv353$. So
$$\begin{aligned}a_0+\dots+a_{2026}&\equiv352-4{,}052+9\\&\equiv352-82+9=279,\end{aligned}$$
using $4{,}052=10\cdot397+82$. The answer is $\boxed{279}$.`
    },
    "h-pumac16": {
      kind: "practice",
      slug: "2016-pumac-division-a-number-theory-8",
      answer: "1410",
      hints: [String.raw`Does $f(k)$ split over the four prime powers of $n$? For one prime power $p^e$, how does the number of roots of $x^2\equiv k^2$ depend on $v_p(k)$?`],
      solution: String.raw`__One prime power.__ Let $v=v_p(k)$. If $2v\ge e$, then $x^2\equiv k^2\equiv0\pmod{p^e}$, and the roots are the multiples of $p^{\lceil e/2\rceil}$: there are $p^{\lfloor e/2\rfloor}$. If $2v<e$, a root has $v_p(x)=v$; write $x=p^vy$, $k=p^vk'$. Then $y^2\equiv k'^2\pmod{p^{e-2v}}$ with $y$ a unit, and $x$ modulo $p^e$ corresponds to $y$ modulo $p^{e-v}$, so the count is $c\cdot p^v$, where $c$ is the number of square roots of a unit square modulo $p^{e-2v}$: $c=2$ for odd $p$, and for $p=2$, $c=1,2,4$ when $e-2v=1,2,\ge3$.

__Which $k$.__ $f(k)$ has only the prime factors $2,3,5,7$, so $k=2^a3^b5^c7^d$, and $k\mid f(k)$ is a condition on each prime.

- $3^9$: for $b\le4$ the count is $2\cdot3^b$, which is enough; for $b\ge5$ it is $3^4$, too few. So $b\in\{0,\dots,4\}$, and the factor $3$ contributes a $2$.
- $5^{10}$: for $c\le4$ the count is $2\cdot5^c$; for $c\ge5$ it is $5^5$, enough only for $c=5$. So $c\in\{0,\dots,5\}$, contributing a $2$ only when $c\le4$.
- $7^{11}$: for $d\le5$ the count is $2\cdot7^d$; for $d\ge6$ it is $7^5$, too few. So $d\in\{0,\dots,5\}$, contributing a $2$.
- $2^8$: the count is $2^2,2^3,2^4,2^4$ for $a=0,1,2,3$ and $2^4$ for $a\ge4$.

__The factor $2$.__ $v_2(f(k))$ is the exponent from $2^8$ plus the number of odd primes contributing a $2$, which is $3$ when $c\le4$ and $2$ when $c=5$. For $a\le3$ there is room to spare. For $a\ge4$ the condition is $a\le4+3=7$ when $c\le4$ and $a\le6$ when $c=5$. So $a$ has $8$ choices when $c\le4$ and $7$ when $c=5$.

__Count.__ $(5\cdot8+1\cdot7)\cdot5\cdot6=47\cdot30=\boxed{1{,}410}$.`
    },
    "h-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-number-theory-6",
      answer: "1025",
      hints: [String.raw`Let $r_k$ be the remainder modulo $k$. If $r_2=0$, what are the possible values of $r_3$, then $r_4$, and so on?`, String.raw`If $r_2=1$ and $r_k=k-1$ for every $k<p$, which values are left for $r_p$? When can $r_p=0$ survive, given that $r_{p+1}$ and $r_{2p}$ must also be distinct?`],
      solution: String.raw`Let $r_k$ be the remainder of $n$ modulo $k$, so $r_k\le k-1$, and if $d\mid k$ then $r_k\equiv r_d\pmod d$. Let $P$ be the set of the ten primes in $(50,100]$: $53,59,61,67,71,73,79,83,89,97$. The positive integers $n\le L=\operatorname{lcm}(1,\dots,100)$ are one of each residue class modulo $L$, so we count classes.

__Case $r_2=0$.__ We show $r_k=k-2$ for all $k$. Suppose $r_j=j-2$ for $2\le j<k$; the values $0,\dots,k-3$ are used, so $r_k\in\{k-2,k-1\}$. If $r_k=k-1$, then $n$ is even and $n\equiv-1\pmod k$, so $k$ is odd and $k\le99$. The values left for $r_{k+1}$ are $k-2$ and $k$, both odd, but $k+1$ is even, so $r_{k+1}\equiv r_2=0\pmod 2$: a contradiction. So $r_k=k-2$, and $n\equiv-2\pmod L$: one class.

__Case $r_2=1$: small primes.__ We show $r_k=k-1$ for every $k\notin P$, by induction on $k$. Suppose it holds below $k$, and $k\notin P$.

- If $k$ is a prime $p\le50$: the values $1,\dots,p-2$ are used, and the values $q-1$ for $q\in P$ exceed $p$, so $r_p\in\{0,p-1\}$. If $r_p=0$, then $n$ is odd and divisible by $p$, so $r_{2p}=p$. But $r_{p+1}$ is odd (as $p+1$ is even and $r_2=1$), and the values left for it are $p-1$ (even) and $p$, so $r_{p+1}=p=r_{2p}$: a contradiction. So $r_p=p-1$.
- If $k$ is composite, every proper divisor $d$ is at most $50$, so $d\notin P$ and $r_d=d-1$. Hence $r_k\equiv-1$ modulo every proper divisor. If $k$ is not a prime power, the proper divisors have least common multiple $k$, so $r_k=k-1$. If $k=p^e$ with $e\ge2$, then $r_k\equiv-1\pmod{p^{e-1}}$. Besides $k-1$, the only values $r_k$ could take are $0$ and the $q-1$ with $q\in P$; $0\not\equiv-1$, and $q-1\equiv-1\pmod{p^{e-1}}$ would make $p\mid q$. So $r_k=k-1$.

__Case $r_2=1$: the primes of $P$.__ The values $k-1$ for $k\notin P$ are taken, so each $p\in P$ takes a value from $\{0\}\cup\{q-1:q\in P,\ q\le p\}$, and different primes take different values. List $P$ as $p_1<\dots<p_{10}$. Then $p_i$ has the $i+1$ values $0,p_1-1,\dots,p_i-1$ to choose from, of which $p_1,\dots,p_{i-1}$ have used $i-1$: exactly $2$ choices, whatever the earlier choices were. That is $2^{10}$ assignments.

__Each assignment is one class.__ Set $n\equiv-1$ modulo the largest power of each prime up to $50$, and $n\equiv r_p\pmod p$ for $p\in P$; each $p\in P$ has no other multiple up to $100$, so these moduli are coprime and the CRT gives one class modulo $L$. For $k\notin P$, $k$ divides the product of the first kind, so $r_k=k-1$, and the remainders are distinct by construction.

__Total.__ $2^{10}+1=\boxed{1{,}025}$.`
    },
    "h-aime12": {
      kind: "practice",
      slug: "2012-aime-i-15",
      answer: "332",
      hints: [String.raw`If two mathematicians sit $d$ seats apart before the break, how far apart are they after it? What must then be true of $a$ for condition (2)?`],
      solution: String.raw`__Condition (1).__ The map $k\mapsto ka$ must be a permutation of the seats modulo $n$, so $a$ is a unit.

__Condition (2).__ Two mathematicians $d$ seats apart clockwise ($d\not\equiv0$) have $d-1$ and $n-d-1$ people between them; afterwards they are $ad$ apart ({{ref:fig:seats}}). The condition says $ad\not\equiv d$ and $ad\not\equiv-d$, that is $(a-1)d\not\equiv0$ and $(a+1)d\not\equiv0$ for every $d\not\equiv0\pmod n$. By {{ref:cancel}}, $(a-1)d\equiv0$ has a solution $d\not\equiv0$ exactly when $\gcd(a-1,n)>1$. So (2) says $a-1$ and $a+1$ are units.

{{fig:seats}}

__Which $n$.__ The three consecutive integers $a-1,a,a+1$ must all be units. One of them is a multiple of $3$, and $a-1$, $a+1$ have the same parity while $a$ has the other, so one of them is even. Hence $\gcd(n,6)=1$. Conversely, if $\gcd(n,6)=1$, then $a=2$ works, since $1,2,3$ are units.

__Count.__ Each block of six consecutive integers has two that are prime to $6$, so $1,\dots,996$ contain $166\cdot2=332$, and $997,998,999$ add $997$: $333$ in all. Removing $n=1$ leaves $\boxed{332}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-gcd", "r-sq144", "r-recon2", "r-amc07", "r-pumac10", "r-aime08", "r-aime14", "r-aime12", "r-aime21"] },
  challenge: { title: "Challenge Problems", items: ["h-pumac16", "h-pumac23", "h-hmmt26", "h-aime23", "h-aime12"] },
  marks: { hard: ["r-aime21", "h-pumac23"], veryHard: ["h-aime23", "h-aime12"] }
};
