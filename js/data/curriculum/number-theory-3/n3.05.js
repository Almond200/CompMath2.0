// Number Theory III · curriculum/packets/N3.5.md and tools/curriculum/verify/n3_05.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.5"] = {
  title: "Quadratic Residues and Modular Solvability",
  opening: {
    body: String.raw`How many solutions can a quadratic congruence have? Modulo a prime, at most two: Number Theory II proved that a polynomial of degree $2$ has at most two roots modulo a prime (N2.6). Modulo a prime power the count can be larger, and the way it changes is worth predicting before it is computed.

Modulo $81$, the congruence $x^2\equiv28$ has exactly two solutions. Now move the right side toward $0$ through multiples of $3$: the right sides $9$, $27$ and $0$.

{{item:e-open}}

{{item:c-open}}

So the right side $28$ gives two solutions, $9$ gives six, $27$ gives none and $0$ gives nine. A right side prime to $p$ behaves as it does modulo $p$; a right side divisible by $p$ changes the count, and an odd power of $p$ in it destroys every solution. Section 3 counts the solutions in every case.

Two other questions run through the chapter. Which right sides have square roots at all, modulo a large prime, without a table of squares? Sections 1 and 4 answer it with the quadratic character and quadratic reciprocity. And how does a general quadratic $ax^2+bx+c$ reduce to a square, when $2a$ cannot be divided out? Section 2 answers that. Section 5 puts the tools together to prove that an equation has no solutions, or to find its least one.

### What you need

The chapter uses the squares modulo a prime and the root bound (N2.6), orders and Fermat's theorem (N2.2), primitive roots (N2.3), the Chinese remainder theorem (N2.1), and in Section 3 the lifting of Chapter N3.3.

- A polynomial of degree $2$ has at most two roots modulo a prime, and exactly $\frac{p-1}2$ of the nonzero residues modulo an odd prime $p$ are squares (N2.6).
- If $p\nmid a$, then $a^{p-1}\equiv1\pmod p$, and the order of $a$ divides $p-1$ (N2.2).
- Every prime has a primitive root $g$, and every unit modulo $p$ is a power of $g$ (N2.3.3).
- For coprime $m_1$ and $m_2$, the number of solutions of a polynomial congruence modulo $m_1m_2$ is the product of the numbers of solutions modulo $m_1$ and modulo $m_2$ (N2.1).`
  },
  sections: {
    "N3.5.1": {
      body: String.raw`### The quadratic character

Throughout this chapter $p$ is an odd prime and $h=\frac{p-1}2$. Number Theory II proved that exactly $h$ of the units modulo $p$ are squares, each with two square roots (N2.6.1), and Euler's criterion (N2.6.3): for $p\nmid a$, $a^h\equiv1$ if $a$ is a square and $a^h\equiv-1$ if not. Package the three possibilities in one number,
$$\left(\frac ap\right)=\begin{cases}0&\text{if }p\mid a,\\1&\text{if }a\text{ is a nonzero square},\\-1&\text{otherwise}.\end{cases}$$
This is the __Legendre symbol__, or __quadratic character__, of $a$ modulo $p$. A nonzero square is a __quadratic residue__, and a unit that is not a square is a __non-residue__.

:::theorem char | The quadratic character
Let $p$ be an odd prime and $h=\frac{p-1}2$.
1. $\left(\frac ap\right)\equiv a^h\pmod p$ for every integer $a$, and $\left(\frac{ab}p\right)=\left(\frac ap\right)\left(\frac bp\right)$.
2. The congruence $x^2\equiv a\pmod p$ has exactly $1+\left(\frac ap\right)$ solutions.
3. $\sum_{a=0}^{p-1}\left(\frac ap\right)=0$.
4. Modulo $p$, coefficient by coefficient, $X^h-1\equiv\prod_s(X-s)$, the product over the $h$ quadratic residues $s$.
:::

__Proof.__ 1. For $p\nmid a$ this is Euler's criterion, and for $p\mid a$ both sides are $0$. Then $(ab)^h=a^hb^h$, and two numbers from $\{0,1,-1\}$ that are congruent modulo $p\ge3$ are equal.

2. If $p\mid a$, only $x\equiv0$ works. Otherwise a residue has two roots and a non-residue none.

3. The sum has $h$ terms $1$, $h$ terms $-1$ and one term $0$.

4. Both sides are monic of degree $h$, and both vanish at the $h$ residues, by part 1. Their difference has degree less than $h$ and at least $h$ roots modulo $p$, so by Lagrange's theorem (N2.6.3) every coefficient of the difference is $\equiv0$. $\square$

Part 1 is a test that needs no table of squares: $a$ is a residue exactly when $a^h\equiv1$, and a power is computed by repeated squaring.

{{item:c-euler}}

Part 4 holds information about all the residues at once. Its constant term says that the product of the residues is $\equiv(-1)^{h+1}$, and its next coefficient says that their sum is $\equiv0$ once $h\ge2$.

{{item:c-prod}}

### Counting solutions with the character

Part 2 turns a count of solutions into a sum of characters: the number of $x$ with $x^2\equiv a$ is $1+\left(\frac ap\right)$. Counting the solutions of a two-variable equation becomes a matter of adding such terms.

:::theorem conic | Solutions of $ax^2+by^2\equiv c$
Let $p$ be an odd prime and $p\nmid ab$.
1. If $p\nmid c$, the congruence $ax^2+by^2\equiv c\pmod p$ has exactly $p-\left(\frac{-ab}p\right)$ solutions $(x,y)$. In particular $x^2-y^2\equiv c$ has $p-1$.
2. If $p\mid c$, it has $1+(p-1)\left(1+\left(\frac{-ab}p\right)\right)$ solutions.
3. If $p\nmid c$, then $\sum_{x=0}^{p-1}\left(\frac xp\right)\left(\frac{x+c}p\right)=-1$.
:::

__Proof.__ __The hyperbola.__ Since $2$ is a unit, $(x,y)\mapsto(u,v)=(x-y,x+y)$ is a bijection of pairs modulo $p$, and $x^2-y^2=uv$. For $p\nmid c$, $uv\equiv c$ has $p-1$ solutions: $u$ any unit and $v\equiv c/u$.

__Sort by the split.__ A solution of $ax^2+by^2\equiv c$ splits $c$ as $u+v$ with $u\equiv ax^2$ and $v\equiv by^2$. The number of $x$ with $ax^2\equiv u$ is $1+\left(\frac{u/a}p\right)=1+\left(\frac ap\right)\left(\frac up\right)$, since $\left(\frac{1/a}p\right)=\left(\frac ap\right)$ by part 1 of {{ref:char}}. So the number of solutions is
$$\begin{aligned}N&=\sum_u\Big(1+\left(\tfrac ap\right)\left(\tfrac up\right)\Big)\Big(1+\left(\tfrac bp\right)\left(\tfrac{c-u}p\right)\Big)\\&=p+\left(\tfrac{ab}p\right)J,\end{aligned}$$
where $J=\sum_u\left(\frac up\right)\left(\frac{c-u}p\right)$; the two single sums vanish by part 3 of {{ref:char}}. Now $J$ does not involve $a$ or $b$, and the hyperbola ($a=1$, $b=-1$) has $p-1=p+\left(\frac{-1}p\right)J$ solutions. So $J=-\left(\frac{-1}p\right)$ and $N=p-\left(\frac{-ab}p\right)$.

__Part 2.__ $(0,0)$ is a solution. In any other, $y\not\equiv0$ (if $y\equiv0$ then $ax^2\equiv0$ and $x\equiv0$), and the ratio $x/y$ satisfies $(x/y)^2\equiv-b/a$. That has $1+\left(\frac{-ab}p\right)$ solutions, since $-b/a=-ab/a^2$, and each ratio goes with $p-1$ values of $y$.

__Part 3.__ Put $x=-u$: the sum is $\sum_u\left(\frac{-u}p\right)\left(\frac{c-u}p\right)=\left(\frac{-1}p\right)J=-1$. $\square$

{{item:e-circle}}

{{item:c-conic}}

Part 3 says that the characters of $x$ and $x+c$ are almost uncorrelated: the products of the two signs add up to $-1$ whatever the shift. It counts the residues that are followed by residues.

{{item:e-consec}}

{{item:c-consec}}

The same counts evaluate a sum of powers along the squares, which Number Theory II could only compute term by term.

{{item:e-bmt24}}

### Practice

{{item:p-consec}}

{{item:p-sphere}}

{{item:p-cmimc21}}

{{item:p-pumac20}}`
    },
    "N3.5.2": {
      body: String.raw`### Completing the square without dividing by $2a$

Modulo an odd prime $p\nmid a$, the congruence $ax^2+bx+c\equiv0$ is solved by completing the square, because $2a$ has an inverse: $x\equiv(-b\pm r)/(2a)$, where $r^2\equiv b^2-4ac$. There are $1+\left(\frac{b^2-4ac}p\right)$ solutions. Number Theory II used this to find the values of $n^2+n$ modulo $103$ (N2.6): $x\equiv n^2+n$ exactly when $4x+1\equiv(2n+1)^2$.

Modulo $12$ with $a=3$, or modulo a power of $2$ with any $a$, there is no $1/(2a)$. Multiply by $4a$ instead, and move the factor $4a$ into the modulus.

:::theorem complete | Completing the square modulo $m$
Let $a\ne0$, $m\ge1$ and $D=b^2-4ac$. Then $m\mid ax^2+bx+c$ exactly when $y=2ax+b$ satisfies
$$y^2\equiv D\pmod{4|a|m}.$$
As $x$ runs over the residues modulo $m$, $y$ runs exactly once over the residues modulo $2|a|m$ that are $\equiv b\pmod{2|a|}$, and $y^2$ modulo $4|a|m$ depends only on $y$ modulo $2|a|m$. So the number of solutions modulo $m$ equals the number of $y$ modulo $2|a|m$ with $y\equiv b\pmod{2|a|}$ and $y^2\equiv D\pmod{4|a|m}$.
:::

__Proof.__ $4a\left(ax^2+bx+c\right)=(2ax+b)^2-D=y^2-D$. So $m\mid ax^2+bx+c$ exactly when $4|a|m\mid y^2-D$. Replacing $x$ by $x+m$ adds $2am$ to $y$, so $y$ modulo $2|a|m$ depends only on $x$ modulo $m$; it is $\equiv b\pmod{2|a|}$; and $2ax\equiv2ax'\pmod{2|a|m}$ exactly when $x\equiv x'\pmod m$, so different $x$ give different $y$. Every residue $y\equiv b\pmod{2|a|}$ arises, since there are $m$ of them modulo $2|a|m$. Finally $(y+2am)^2=y^2+4amy+4a^2m^2\equiv y^2\pmod{4|a|m}$. $\square$

Two things are new compared with the prime case. The modulus grows from $m$ to $4|a|m$, which brings in the powers of $2$ and the primes of $a$. And the __side condition__ $y\equiv b\pmod{2|a|}$ selects some of the square roots of $D$: a root in the wrong class comes from no $x$. When $2a$ is a unit modulo $m$ the side condition is automatic modulo $m$, and the theorem is the familiar formula.

The theorem also says that $y^2$ modulo $4|a|m$ depends only on $y$ modulo $2|a|m$. With $a=1$ and $m=5$ that is the fact that $n^2$ modulo $20$ depends only on $n$ modulo $10$.

{{item:e-ahsme94}}

When $2a$ is not a unit, a quadratic congruence need not have $0$ or $2$ solutions.

{{item:e-nine}}

{{item:c-twelve}}

Over a prime $p\nmid 2a$, the values of $ax^2+bx+c$ are the $c'$ with $\left(\frac{b^2-4a(c-c')}p\right)\ne-1$: exactly $\frac{p+1}2$ of the $p$ residues, since $b^2-4a(c-c')$ runs over all residues as $c'$ does.

{{item:c-tri}}

### Practice

{{item:p-72}}

{{item:p-own-tri}}

{{item:p-hmmt16}}`
    },
    "N3.5.3": {
      body: String.raw`### Roots modulo $p^k$ for odd $p$

Section N3.3.6 lifted a solution of $x^j\equiv c$ from $p^k$ to $p^{k+1}$ by expanding $(x+tp^k)^j$: when the slope $jx^{j-1}$ is a unit, the next digit $t$ is unique. For $j=2$ and odd $p$ the slope is $2x$, a unit exactly when $p\nmid x$. So a root of a unit $b$ has exactly one lift at each step, and $x^2\equiv b\pmod{p^k}$ has $1+\left(\frac bp\right)$ solutions for every $k$. (The fourth-power Challenge of N2.11 lifted a root digit by digit in the same way, with one choice at each step.) The interesting cases are the right sides divisible by $p$, where the slope vanishes.

:::theorem oddlift | Counting square roots modulo $p^k$
Let $p$ be an odd prime, $k\ge1$, and $b=p^vu$ with $p\nmid u$.
1. If $v\ge k$ (that is, $b\equiv0$), then $x^2\equiv b\pmod{p^k}$ has $p^{\lfloor k/2\rfloor}$ solutions: the multiples of $p^{\lceil k/2\rceil}$.
2. If $v<k$ and $v$ is odd, it has none.
3. If $v=2t<k$, it has $\left(1+\left(\frac up\right)\right)p^t$ solutions: $x=p^ty$, where $y^2\equiv u\pmod{p^{k-2t}}$.
:::

__Proof.__ 1. $p^k\mid x^2$ exactly when $2v_p(x)\ge k$, that is, $p^{\lceil k/2\rceil}\mid x$; there are $p^{k-\lceil k/2\rceil}=p^{\lfloor k/2\rfloor}$ such residues.

2 and 3. If $x^2\equiv b\pmod{p^k}$ and $v<k$, then $x^2$ and $b$ differ by a multiple of $p^k$, so $v_p\left(x^2\right)=v$. But $v_p\left(x^2\right)=2v_p(x)$ is even. So $v$ is even, $v=2t$, and $x=p^ty$ with $p\nmid y$. Dividing by $p^{2t}$, the congruence becomes $y^2\equiv u\pmod{p^{k-2t}}$. It has $1+\left(\frac up\right)$ solutions $y$ modulo $p^{k-2t}$. But $x$ modulo $p^k$ determines $y$ only modulo $p^{k-t}$, and each class of $y$ modulo $p^{k-2t}$ splits into $p^t$ classes modulo $p^{k-t}$, all of them solutions. So there are $\left(1+\left(\frac up\right)\right)p^t$ values of $x$. $\square$

The $p^t$ extra roots are not duplicates of each other: they are different residues modulo $p^k$, and all of them come from one root $y$ modulo $p^{k-2t}$. A digit that the lifting rule cannot fix, because the slope is divisible by $p$, is free.

{{item:e-729}}

{{item:c-36}}

{{item:c-lift}}

### Roots modulo $2^k$

At $p=2$ the slope $2x$ is never a unit, and the lifting rule (N3.3.6) decides nothing. Pair the lifts instead.

:::theorem twolift | Square roots of an odd number modulo $2^k$
Let $b$ be odd.
1. Modulo $2$ the congruence $x^2\equiv b$ has $1$ solution, and modulo $4$ it has $2$ solutions if $b\equiv1\pmod4$ and none otherwise.
2. For $k\ge3$ it has $4$ solutions modulo $2^k$ if $b\equiv1\pmod8$, namely $\pm x_0$ and $\pm x_0+2^{k-1}$ for any one solution $x_0$, and none otherwise.
3. If $x^2\equiv b\pmod{2^k}$ with $k\ge3$, then exactly one of $x$ and $x+2^{k-1}$ solves it modulo $2^{k+1}$.

For an even $b=2^vu$ the reduction of {{ref:oddlift}} applies unchanged: no roots if $v<k$ is odd, and $2^t$ roots $x=2^ty$ for each root $y$ of $y^2\equiv u\pmod{2^{k-2t}}$ if $v=2t<k$.
:::

__Proof.__ An odd square is $\equiv1\pmod8$ (N2.6.1), so the conditions are necessary, and part 1 is a check of $x=1,3$.

__Part 3.__ Since $x$ is odd and $2k-2\ge k+1$,
$$\begin{aligned}(x+2^{k-1})^2&=x^2+2^kx+2^{2k-2}\\&\equiv x^2+2^k\pmod{2^{k+1}}.\end{aligned}$$
Both squares are $\equiv b\pmod{2^k}$, and they differ by $2^k$ modulo $2^{k+1}$, so exactly one of them is $\equiv b\pmod{2^{k+1}}$.

__Part 2.__ Modulo $8$, all four odd residues square to $1$, so $b\equiv1\pmod8$ has the four roots. By part 3 and induction, every $b\equiv1\pmod8$ has a root modulo every $2^k$. If $x_0$ is one, then $y^2\equiv x_0^2\pmod{2^k}$ means $2^k\mid(y-x_0)(y+x_0)$. Both factors are even and their sum $2y$ is $\equiv2\pmod4$, so one factor is $\equiv2\pmod4$ and the other is divisible by $2^{k-1}$. That is $y\equiv\pm x_0\pmod{2^{k-1}}$: four residues modulo $2^k$. (For $b=1$ this is the count of square roots of $1$ in N2.6.2.) $\square$

{{item:c-32}}

Completing the square (Section 2) needs these counts whenever the modulus is even.

{{item:e-tri}}

{{item:e-smt24}}

### Practice

{{item:p-2pow}}

{{item:p-crt}}

{{item:p-pow2}}

{{item:p-tri}}

{{item:p-pumac22}}`
    },
    "N3.5.4": {
      body: String.raw`### Gauss's lemma

Euler's criterion decides whether $a$ is a residue by computing $a^h$. Gauss found a way to read the same sign off the multiples $a,2a,\dots,ha$ reduced modulo $p$. Reduce each to the __signed residue__ in $\left(-\frac p2,\frac p2\right)$, the one of least absolute value.

{{item:c-gauss}}

The number of negative signs is even, and $3$ is a residue modulo $13$, since $4^2=16\equiv3$. That is no accident.

:::theorem gauss | Gauss's lemma
Let $p$ be an odd prime, $h=\frac{p-1}2$ and $p\nmid a$. If $\mu$ of the signed residues of $a,2a,\dots,ha$ are negative, then $\left(\frac ap\right)=(-1)^\mu$.
:::

__Proof.__ The absolute values of the $h$ signed residues lie in $\{1,\dots,h\}$, and they are distinct: if $ra$ and $sa$ had signed residues of equal absolute value, then $ra\equiv\pm sa$, so $r\equiv\pm s$; but $1\le r,s\le h$ gives $0<r+s<p$ and $|r-s|<p$, so $r=s$. So the absolute values are $1,\dots,h$ in some order, and multiplying the $h$ congruences gives
$$a^h\cdot h!\equiv(-1)^\mu h!\pmod p.$$
Cancel $h!$, which is prime to $p$, and use part 1 of {{ref:char}}. $\square$

### The supplementary laws

:::theorem supp | The characters of $-1$ and $2$
For an odd prime $p$,
$$\left(\frac{-1}p\right)=(-1)^{\frac{p-1}2},\qquad\left(\frac2p\right)=(-1)^{\frac{p^2-1}8}.$$
So $-1$ is a residue exactly when $p\equiv1\pmod4$, and $2$ exactly when $p\equiv\pm1\pmod8$.
:::

__Proof.__ The first is Euler's criterion with $a=-1$. For the second, the multiples $2,4,\dots,2h$ are already between $0$ and $p$, and the signed residue of $2k$ is negative exactly when $2k>\frac p2$, that is, $k>\frac p4$. So $\mu=h-\lfloor p/4\rfloor$. For $p=8j+1,8j+3,8j+5,8j+7$ this is $2j$, $2j+1$, $2j+1$ and $2j+2$: even exactly when $p\equiv\pm1\pmod8$, and $(-1)^{(p^2-1)/8}$ has the same pattern. $\square$

### Quadratic reciprocity

For distinct odd primes $p$ and $q$, compare the two symbols $\left(\frac pq\right)$ and $\left(\frac qp\right)$ on small cases first.

{{item:c-flip}}

The three opposite pairs, $\{3,7\}$, $\{3,11\}$ and $\{7,11\}$, are exactly the pairs in which both primes are $\equiv3\pmod4$. The symbols are tied together in this way for all odd primes. The proof below counts lattice points, and it needs one step first: for odd $a$, the parity of Gauss's $\mu$ is the parity of a sum of floors.

:::theorem recip | Quadratic reciprocity | = quadratic reciprocity
1. If $p$ is an odd prime and $a$ is odd with $p\nmid a$, then $\left(\frac ap\right)=(-1)^{S}$, where $S=\sum_{k=1}^{h}\left\lfloor\frac{ka}p\right\rfloor$.
2. For distinct odd primes $p$ and $q$, $\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$: the two symbols are equal unless $p\equiv q\equiv3\pmod4$, when they are opposite.
:::

__Proof.__ 1. Write $ka=p\lfloor ka/p\rfloor+r_k$ with $0<r_k<p$, and let $L$ be the set of $k$ with $r_k>\frac p2$; it has $\mu$ elements, by the definition in {{ref:gauss}}. The numbers $r_k$ for $k\notin L$ and $p-r_k$ for $k\in L$ are $1,\dots,h$ in some order, as in the proof of {{ref:gauss}}. So
$$\sum_{k=1}^hr_k=\sum_{j=1}^hj-\mu p+2\sum_{k\in L}r_k.$$
Adding the equations $ka=p\lfloor ka/p\rfloor+r_k$ gives $a\sum k=pS+\sum r_k$. Modulo $2$, with $a$ and $p$ odd, this reads $\sum k\equiv S+\sum j-\mu$, so $\mu\equiv S\pmod2$, and {{ref:gauss}} finishes.

2. Count the lattice points $(x,y)$ with $1\le x\le\frac{p-1}2$ and $1\le y\le\frac{q-1}2$, a rectangle of $\frac{p-1}2\cdot\frac{q-1}2$ points. None lies on the diagonal $py=qx$, since that would need $p\mid x$. Below the diagonal, the column $x$ holds the points with $y<qx/p$: there are $\lfloor qx/p\rfloor$ of them, and all lie in the rectangle because $qx/p<\frac q2$. So the points below the diagonal number $\sum_x\lfloor qx/p\rfloor$, whose parity gives $\left(\frac qp\right)$ by part 1. In the same way the points above it number $\sum_y\lfloor py/q\rfloor$, whose parity gives $\left(\frac pq\right)$. The two counts add up to the whole rectangle, as {{ref:fig:recip}} shows for $p=5$ and $q=7$, so $\left(\frac qp\right)\left(\frac pq\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$. $\square$

{{fig:recip}}

With the three laws, a symbol is computed by factoring the top, flipping each odd prime factor by reciprocity, and reducing. No table of squares is needed.

{{item:e-103}}

Reciprocity also turns "for which primes $p$ is $a$ a residue" into a congruence condition on $p$. For example, $\left(\frac3p\right)=\left(\frac p3\right)$ if $p\equiv1\pmod4$ and $-\left(\frac p3\right)$ if $p\equiv3\pmod4$, and $\left(\frac p3\right)=1$ exactly when $p\equiv1\pmod3$. Combining, $3$ is a residue modulo a prime $p>3$ exactly when $p\equiv\pm1\pmod{12}$.

{{item:c-recip}}

{{item:e-pumac25}}

### Practice

{{item:p-seven}}

{{item:p-own-minussix}}

{{item:p-smt20}}`
    },
    "N3.5.5": {
      body: String.raw`### Three tools and when to use each

A question about the solutions of a quadratic congruence, or about the integers that a quadratic expression can equal, now has three tools.

1. __A large-prime test.__ Whether an odd prime $p$ (with $p\nmid a$ in the second case) can divide $x^2-d$, or $ax^2+bx+c$, depends only on the symbol $\left(\frac dp\right)$ or $\left(\frac{b^2-4ac}p\right)$, computed by reciprocity ({{ref:recip}}). This rules primes in or out without listing squares.
2. __A prime-power count.__ How many solutions there are modulo $p^k$ ({{ref:oddlift}}, {{ref:twolift}}), multiplied over the prime powers of the modulus by the Chinese remainder theorem.
3. __A direct search__ over an interval, once the first two tools have made the interval short or the classes few.

A complete answer usually needs all three kinds of evidence: an __obstruction__ that rules out a class of candidates; a __bound__ that confines what remains to a finite range; and a __witness__ that shows the answer is attained. The residue classes that survive the tests are not yet integers: matching them to actual representatives, the least positive one or one in a given range, is a separate step.

{{item:e-1625}}

{{item:c-650}}

For an odd prime $p$, the polynomial $m^2-m+11$ takes a value divisible by $p$ exactly when its discriminant $-43$ is $0$ or a residue modulo $p$; and its values are all odd, so $2$ never divides them. A small prime that fails this test can never divide it, which forces every factor to be large, and size does the rest.

{{item:e-aime16}}

### Practice

{{item:p-pumac17}}

{{item:p-euler41}}

{{item:p-lehigh08}}

{{item:p-pumac11}}`
    },
  },
  close: {
    body: String.raw`### What this chapter established

- The Legendre symbol $\left(\frac ap\right)\equiv a^{(p-1)/2}$ is multiplicative, $x^2\equiv a\pmod p$ has $1+\left(\frac ap\right)$ roots, and $X^{(p-1)/2}-1$ is the product of $X-s$ over the residues $s$ ({{ref:char}}).
- $ax^2+by^2\equiv c\pmod p$ has $p-\left(\frac{-ab}p\right)$ solutions when $p\nmid c$; the products $\left(\frac xp\right)\left(\frac{x+c}p\right)$ add up to $-1$ ({{ref:conic}}).
- $m\mid ax^2+bx+c$ exactly when $y=2ax+b$ has $y^2\equiv b^2-4ac\pmod{4|a|m}$, with the side condition $y\equiv b\pmod{2|a|}$ and $y$ read modulo $2|a|m$ ({{ref:complete}}).
- For odd $p$, $x^2\equiv p^{2t}u\pmod{p^k}$ has $\left(1+\left(\frac up\right)\right)p^t$ roots when $2t<k$, an odd power of $p$ leaves none, and $0$ has $p^{\lfloor k/2\rfloor}$ ({{ref:oddlift}}). An odd $b$ has four square roots modulo $2^k$, $k\ge3$, exactly when $b\equiv1\pmod8$ ({{ref:twolift}}).
- Gauss's lemma, the laws for $-1$ and $2$, and quadratic reciprocity compute any symbol without a table ({{ref:gauss}}, {{ref:supp}}, {{ref:recip}}).
- A proof that an equation has no solutions, or that a value is the least, combines an obstruction, a bound and a witness.

### Signals to look for

- "Is $a$ a square modulo $p$", or "for which primes": Euler's criterion for one prime, reciprocity for a family.
- A count of solutions $(x,y)$ of a quadratic equation modulo a prime: a sum of characters.
- A sum over $k$ of a function of $k^2$ modulo $p$: sort the $k$ by the value of $k^2$, or square the sum and count the solutions of $j^2+k^2\equiv t$.
- A quadratic congruence modulo a composite or with an even leading coefficient: multiply by $4a$ and enlarge the modulus.
- $x^2\equiv b$ modulo a prime power with $p\mid b$: split off the even power of $p$; each unit root carries $p^t$ free digits.
- "Least $m$ such that $m^2+m+c$ has many prime factors", or "show $n^2+1$ has no prime factor $\equiv3\pmod4$": the discriminant forbids the small primes.

### Where this goes next

Chapter N3.6 meets equations that no single modulus or factorization settles, some of them with infinitely many solutions, and needs integer bounds and descent to finish them. Chapter N3.7 counts the representations by $x^2-dy^2$ through units, where the residue tests of this chapter decide which norms can occur.

### Reference cards

- [[squares-mod-small]] Squares modulo small numbers.
- [[quadratic-reciprocity]] Legendre symbols and quadratic reciprocity.
- [[hensel-lifting]] Lifting roots from $p$ to $p^k$.
- [[completing-the-square]] Completing the square, modulo $n$ as over the integers.
- [[difference-of-squares]] The difference of two squares.
- [[eulers-criterion]] Deciding a quadratic residue by one power.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Six square roots of $9$ modulo $81$",
      answer: "6",
      problem: String.raw`How many residues $x$ modulo $81$ satisfy $x^2\equiv9\pmod{81}$? List them.`,
      solution: String.raw`__Divisibility.__ $3\mid x^2$, so $3\mid x$. Write $x=3u$: then $9u^2\equiv9\pmod{81}$, that is, $u^2\equiv1\pmod9$.

__Roots of $1$.__ $9\mid(u-1)(u+1)$, and the two factors differ by $2$, so $3$ divides at most one of them. So $9$ divides one of them: $u\equiv\pm1\pmod9$.

__Back to $x$.__ The residue of $x$ modulo $81$ fixes $u$ modulo $27$, not modulo $9$. Each of $u\equiv1$ and $u\equiv8\pmod9$ gives three residues modulo $27$: $u=1,10,19,8,17,26$. So $x=3,30,57,24,51,78$: $\boxed{6}$ solutions. The digit of $u$ that the congruence $u^2\equiv1\pmod9$ cannot see is free.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "9",
      q: String.raw`How many residues $x$ modulo $81$ satisfy $x^2\equiv0\pmod{81}$?`,
      solution: String.raw`$81\mid x^2$ exactly when $9\mid x$: $x=0,9,\dots,72$, so $\boxed{9}$ solutions.`
    },
    "c-euler": {
      kind: "checkpoint",
      answer: "30",
      q: String.raw`Compute $3^{15}$ modulo $31$, as a residue from $0$ to $30$. Is $3$ a quadratic residue modulo $31$?`,
      solution: String.raw`$3^5=243=7\cdot31+26\equiv-5$, so $3^{15}\equiv(-5)^3=-125\equiv-1$, the residue $\boxed{30}$. By part 1 of {{ref:char}}, $\left(\frac3{31}\right)=-1$: $3$ is a non-residue.`
    },
    "c-prod": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`Find the product of the quadratic residues modulo $13$, reduced modulo $13$.`,
      solution: String.raw`Here $h=6$. The constant term of $\prod_s(X-s)$ is $(-1)^6\prod s$, and that of $X^6-1$ is $-1$, so $\prod s\equiv-1$, the residue $\boxed{12}$. Directly: the residues are $1,4,9,3,12,10$, and $1\cdot4\cdot9\cdot3\cdot12\cdot10=12{,}960=996\cdot13+12$.`
    },
    "e-circle": {
      kind: "example",
      title: "The circle modulo $p$",
      problem: String.raw`How many pairs $(x,y)$ of residues modulo $7$ satisfy $x^2+y^2\equiv1$? How many modulo $13$?`,
      solution: String.raw`__The count.__ {{ref:conic}} with $a=b=c=1$ gives $p-\left(\frac{-1}p\right)$ points.

__Modulo $7$.__ The residues are $1,2,4$, so $-1\equiv6$ is a non-residue and there are $7+1=8$ points: $(0,\pm1)$, $(\pm1,0)$ and $(\pm2,\pm2)$, since $4+4=8\equiv1$.

__Modulo $13$.__ $5^2=25\equiv-1$, so there are $13-1=12$ points.

A circle modulo $p$ has $p-1$ or $p+1$ points, never $p$, and which one depends only on $p$ modulo $4$.`
    },
    "c-conic": {
      kind: "checkpoint",
      answer: "10",
      q: String.raw`How many pairs $(x,y)$ of residues modulo $11$ satisfy $2x^2+3y^2\equiv5\pmod{11}$?`,
      solution: String.raw`$11\nmid5$ and $-ab=-6\equiv5\equiv4^2$, so $\left(\frac{-6}{11}\right)=1$ and {{ref:conic}} gives $11-1=\boxed{10}$.`
    },
    "e-consec": {
      kind: "example",
      title: "Consecutive residues",
      answer: "5",
      problem: String.raw`For how many residues $x$ modulo $23$ are both $x$ and $x+1$ quadratic residues?`,
      solution: String.raw`__An indicator.__ Write $\chi(x)=\left(\frac xp\right)$. For $x\not\equiv0$, $\frac12(1+\chi(x))$ is $1$ for a residue and $0$ otherwise. So the count is
$$N=\frac14\sum_{x\ne0,-1}\big(1+\chi(x)\big)\big(1+\chi(x+1)\big).$$

__Expand.__ There are $p-2$ terms equal to $1$. Since $\sum_x\chi(x)=0$, the sum of $\chi(x)$ over $x\ne0,-1$ is $-\chi(-1)$, and the sum of $\chi(x+1)$ over the same $x$ is $-\chi(1)=-1$. The excluded $x$ contribute $0$ to $\sum\chi(x)\chi(x+1)$, which is $-1$ by part 3 of {{ref:conic}}. So
$$N=\frac{p-4-\chi(-1)}4.$$

__For $p=23$.__ $\chi(-1)\equiv(-1)^{11}=-1$, so $N=\frac{20}4=\boxed{5}$. Indeed the residues modulo $23$ are $1,2,3,4,6,8,9,12,13,16,18$, and the pairs are $(1,2),(2,3),(3,4),(8,9),(12,13)$.`
    },
    "c-consec": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`For how many residues $x$ modulo $29$ are both $x$ and $x+1$ quadratic residues?`,
      solution: String.raw`$29\equiv1\pmod4$, so $\left(\frac{-1}{29}\right)=(-1)^{14}=1$ and the formula of {{ref:e-consec}} gives $\frac{29-5}4=\boxed{6}$.`
    },
    "e-bmt24": {
      kind: "example",
      slug: "2024-bmt-discrete-math-9",
      answer: "81",
      solution: String.raw`__Reduce the exponents.__ $4^{41}=2^{82}\equiv1\pmod{83}$, and $41$ is prime with $4\not\equiv1$, so $4$ has order $41$. So $4^{k^2}$ depends only on $k^2$ modulo $41$. As $k$ runs over $1,\dots,82$, its residue modulo $41$ takes every value twice ($k$ and $k+41$), so, with $\omega=4$,
$$S=\sum_{k=1}^{82}\omega^{k^2}\equiv2G,\qquad G=\sum_{j=0}^{40}\omega^{j^2}\pmod{83}.$$

__Square the sum.__ $G^2=\sum_{j,k}\omega^{j^2+k^2}=\sum_tN(t)\,\omega^t$, where $N(t)$ counts the pairs $(j,k)$ modulo $41$ with $j^2+k^2\equiv t$. Since $41\equiv1\pmod4$, $\left(\frac{-1}{41}\right)=1$, and {{ref:conic}} gives $N(t)=40$ for $t\not\equiv0$ and $N(0)=1+40\cdot2=81$.

__Evaluate.__ $\sum_{t=0}^{40}\omega^t=\frac{\omega^{41}-1}{\omega-1}\equiv0$, since $\omega-1=3$ is a unit modulo $83$. So $\sum_{t\ne0}\omega^t\equiv-1$ and
$$G^2\equiv81+40\cdot(-1)=41.$$
Then $S^2\equiv4G^2=164\equiv\boxed{81}\pmod{83}$.`
    },
    "p-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-algebra-and-number-theory-division-2-5",
      answer: "326",
      solution: String.raw`__Collisions.__ Pigeons $i>j$ share a hole exactly when $n\mid i^2-j^2=(i-j)(i+j)$. Here $1\le j<i\le160$, so $i+j$ is at most $319$, and $i-j\ge1$ has the parity of $i+j$. Also $n\ge160$, since $160$ pigeons need $160$ holes.

__Every $n\le319$ fails.__ Take $i+j=n$ and $i-j=1$ or $2$, matching the parity of $n$: then $i=\frac{n+1}2$ or $\frac{n+2}2$ is at most $160$, and $j\ge1$.

__$320$ to $325$ fail.__ $21^2-11^2=320$, $55^2-52^2=321$, $30^2-16^2=644=2\cdot322$, $18^2-1^2=323$, $82^2-80^2=324$ and $19^2-6^2=325$.

__$326$ works.__ $326=2\cdot163$ with $163$ prime. If $326\mid(i-j)(i+j)$, then $163$ divides a factor; $0<i-j<163$ and $i+j\le319<326$, so $i+j=163$. Then $i-j$ is odd as well, and the product is odd, so not divisible by $2$. The answer is $\boxed{326}$.`
    },
    "p-consec": {
      kind: "practice",
      title: "Consecutive residues modulo $101$",
      answer: "24",
      problem: String.raw`For how many residues $x$ modulo $101$ are both $x$ and $x+1$ quadratic residues?`,
      solution: String.raw`$101\equiv1\pmod4$, so $\left(\frac{-1}{101}\right)=1$, and the count of {{ref:e-consec}} is $\frac{101-4-1}4=\boxed{24}$.`
    },
    "p-sphere": {
      kind: "practice",
      title: String.raw`The cone $x^2+y^2+z^2\equiv0$`,
      answer: "121",
      problem: String.raw`How many triples $(x,y,z)$ of residues modulo $11$ satisfy $x^2+y^2+z^2\equiv0\pmod{11}$?`,
      solution: String.raw`__Fix $z$.__ The pairs $(x,y)$ satisfy $x^2+y^2\equiv-z^2$. Here $\left(\frac{-1}{11}\right)=(-1)^5=-1$.

__$z\equiv0$.__ Part 2 of {{ref:conic}}: $1+10\cdot(1-1)=1$ pair.

__$z\not\equiv0$.__ Part 1: $11-(-1)=12$ pairs, for each of $10$ values of $z$.

The total is $1+120=\boxed{121}=11^2$.`
    },
    "p-pumac20": {
      kind: "practice",
      slug: "2020-pumac-division-a-number-theory-6",
      answer: "2352",
      hints: [String.raw`Is $2167$ prime? How is a count of pairs modulo $2167$ related to counts modulo its factors?`],
      solution: String.raw`__Split.__ $2167=11\cdot197$, and by the Chinese remainder theorem the pairs $(x,y)$ modulo $2167$ correspond to pairs of pairs modulo $11$ and modulo $197$. The range $0\le x,y\le2166$ is one full set of residues.

__Modulo $11$.__ $2021\equiv8$, so the congruence is $3x^2+5y^2\equiv-8\equiv3$. Here $-ab=-15\equiv7$, a non-residue (the residues are $1,3,4,5,9$), so there are $11+1=12$ pairs.

__Modulo $197$.__ $2021=10\cdot197+51$, so the right side is $-51\not\equiv0$, and $-ab=-81$. Since $197\equiv1\pmod4$, $\left(\frac{-81}{197}\right)=\left(\frac{-1}{197}\right)=1$, so there are $197-1=196$ pairs.

The number of solutions is $12\cdot196=\boxed{2352}$.`
    },
    "e-ahsme94": {
      kind: "example",
      slug: "1994-ahsme-15",
      answer: "B",
      solution: String.raw`__Reduce.__ The tens digit of $n^2$ is odd exactly when $n^2$ modulo $20$ lies between $10$ and $19$. And $n^2$ modulo $20$ depends only on $n$ modulo $10$, since $(n+10)^2=n^2+20n+100$.

__Table.__ For $n\equiv0,1,\dots,9\pmod{10}$, the squares modulo $20$ are $0,1,4,9,16,5,16,9,4,1$. Only $n\equiv4$ and $n\equiv6$ give a value from $10$ to $19$.

Two residues out of every ten: $20$ numbers in $1,\dots,100$. The answer is $\boxed{\textbf{(B)}}$.`
    },
    "e-nine": {
      kind: "example",
      title: "A quadratic with one root modulo $243$",
      answer: "167",
      problem: String.raw`How many residues $x$ modulo $243$ satisfy $3x^2+x+1\equiv0\pmod{243}$? Find them.`,
      solution: String.raw`__Complete the square.__ Here $a=3$ and $D=1-12=-11$. By {{ref:complete}}, $x$ is a solution exactly when $y=6x+1$ satisfies $y^2\equiv-11\pmod{2{,}916}$, where $2{,}916=4\cdot3\cdot243=4\cdot729$, with $y\equiv1\pmod6$ and $y$ read modulo $1{,}458=2\cdot729$.

__One root survives.__ Modulo $4$, $-11\equiv1$, so $y$ must be odd, which $y\equiv1\pmod6$ already says. Modulo $729=3^6$, $-11\equiv1\pmod3$ is a residue, so $y^2\equiv-11$ has exactly two roots $\pm r$, each lifting uniquely (N3.3.6). They are not congruent modulo $3$, so exactly one is $\equiv1\pmod3$. That leaves one residue $y$ modulo $1{,}458$, so exactly one solution $x$.

__Naive completion fails.__ The formula $x\equiv(-1\pm\sqrt{-11})/6$ has no meaning modulo $243$, since $6$ is not invertible there, and "two roots or none" is false.

__Find it.__ Write $f(x)=3x^2+x+1$. The count above works for every power of $3$, so there is exactly one root modulo $81$ too. Modulo $3$ the congruence reads $x+1\equiv0$, so $x\equiv2$; trying $x=2$ and $5$ gives $f(2)=15$ and $f(5)=81$, so the root modulo $81$ is $x\equiv5$. For $x=5+81u$,
$$\begin{aligned}f(5+81u)&=81+2{,}511u+3^9u^2\\&\equiv81(1+31u)\pmod{243},\end{aligned}$$
so $1+31u\equiv0\pmod3$ and $u\equiv2$. The solution is $x\equiv5+162=\boxed{167}$: $f(167)=83{,}835=243\cdot345$.`
    },
    "c-twelve": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`Use {{ref:complete}} to count the residues $x$ modulo $12$ with $3x^2+5x+2\equiv0\pmod{12}$.`,
      solution: String.raw`$y=6x+5$ must satisfy $y^2\equiv25-24=1\pmod{144}$, with $y\equiv5\pmod6$ and $y$ read modulo $72$. Now $y^2\equiv1\pmod{144}$ means $y\equiv\pm1\pmod9$ and $y\equiv\pm1\pmod8$ (N2.6.2). The side condition makes $y$ odd and $y\equiv2\pmod3$, so $y\equiv-1\pmod9$. With the two choices modulo $8$ that is $\boxed{2}$ residues modulo $72$: $y=17,71$, so $x=2,11$.`
    },
    "c-tri": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`How many of the residues $0,1,\dots,10$ modulo $11$ are triangular numbers $\frac{n(n+1)}2$ modulo $11$?`,
      solution: String.raw`$\frac{n(n+1)}2\equiv c$ exactly when $n^2+n-2c\equiv0$, that is, $(2n+1)^2\equiv8c+1$. As $c$ runs over the residues, so does $8c+1$, and $c$ is attained exactly when $8c+1$ is $0$ or a residue: $1+5=\boxed{6}$ values. They are $0,1,3,6,10,4$.`
    },
    "p-own-tri": {
      kind: "practice",
      title: "Triangular numbers modulo a power of two",
      proof: true,
      problem: String.raw`Modulo $11$ the triangular numbers miss five residues ({{ref:c-tri}}). Prove that modulo $2^k$ they miss none: the numbers $\frac{n(n+1)}2$ for $n=0,1,\dots,2^k-1$ leave all the $2^k$ different remainders.`,
      solution: String.raw`There are $2^k$ numbers and $2^k$ remainders, so it is enough that no two of the numbers leave the same remainder. Suppose that $0\le b<a\le2^k-1$ and
$$\frac{a(a+1)}2\equiv\frac{b(b+1)}2\pmod{2^k}.$$
Multiplying by $2$ and factoring, $2^{k+1}$ divides
$$a^2+a-b^2-b=(a-b)(a+b+1).$$
The two factors differ by $2b+1$, which is odd, so one of them is odd, and $2^{k+1}$ divides the other. But both are positive and less than $2^{k+1}$: $a-b<2^k$, and $a+b+1\le(2^k-1)+(2^k-2)+1<2^{k+1}$. This is a contradiction. $\square$

Modulo an odd number we could complete the square, and then half of the residues are missed. Here $2$ has no inverse, and the outcome is the opposite.`
    },
    "p-72": {
      kind: "practice",
      title: "Three roots modulo $72$",
      answer: "3",
      problem: String.raw`How many residues $x$ modulo $72$ satisfy $4x^2+x+4\equiv0\pmod{72}$?`,
      solution: String.raw`__Split.__ $72=8\cdot9$; count modulo each and multiply.

__Modulo $9$.__ $16$ is a unit modulo $9$, and $16\left(4x^2+x+4\right)=(8x+1)^2+63$. So the condition is $(8x+1)^2\equiv0\pmod9$, that is, $3\mid8x+1$, or $x\equiv1\pmod3$: $3$ residues modulo $9$. The discriminant $-63$ is divisible by $9$, so the root is double, and the free digit gives three solutions.

__Modulo $8$.__ By {{ref:complete}}, $y=8x+1$ must satisfy $y^2\equiv-63\equiv65\pmod{128}$, with $y\equiv1\pmod8$ and $y$ read modulo $64$. Since $33^2=1{,}089=8\cdot128+65$ and $33$ is a unit, the roots modulo $128$ are the $y=33z$ with $z^2\equiv1$, that is, $z\equiv\pm1$ or $\pm1+64$ (N2.6.2). Modulo $64$ they are $\pm33$. Only $33$ is $\equiv1\pmod8$: one solution, $x=4$.

That makes $1\cdot3=\boxed{3}$: $x\equiv4,28,52$.`
    },
    "p-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-geometry-7",
      answer: "1021",
      solution: String.raw`__The squares cancel.__ For $O=(x,y)$, $d(O,A)-d(O,B)$ is linear in $x$ and $y$, since $x^2$ and $y^2$ cancel: $d(O,A)\equiv d(O,B)$ exactly when
$$\begin{aligned}&2x(x_B-x_A)+2y(y_B-y_A)\\&\qquad\equiv\left(x_B^2+y_B^2\right)-\left(x_A^2+y_A^2\right)\pmod{2017}.\end{aligned}$$

__Solve.__ With $A=(5,5)$, $B=(2,6)$, $C=(7,11)$ the two conditions are $-6x+2y\equiv-10$ and $4x+12y\equiv120$, that is, $y\equiv3x-5$ and $x+3y\equiv30$. So $10x\equiv45$, $x\equiv\frac92$ and $y\equiv\frac{17}2$, residues modulo the prime $2017$.

__The common value.__
$$d(O,A)\equiv\left(\tfrac92-5\right)^2+\left(\tfrac{17}2-5\right)^2=\tfrac14+\tfrac{49}4=\tfrac{25}2.$$
Since $2\cdot1{,}009=2018\equiv1$, $\frac{25}2\equiv25\cdot1{,}009=25{,}225=12\cdot2017+1{,}021$. The answer is $\boxed{1{,}021}$.`
    },
    "e-729": {
      kind: "example",
      title: "Square roots of $81$, $27$ and $0$ modulo $729$",
      answer: "18",
      problem: String.raw`Predict, before listing anything, the number of solutions of $x^2\equiv81\pmod{729}$. Then change $81$ to $27$, and then to $0$.`,
      solution: String.raw`__$81=3^4$.__ Here $v=4=2t$ with $t=2<6$, and the unit part is $1$, a residue. By {{ref:oddlift}}, $x=9y$ with $y^2\equiv1\pmod{3^2}$: two roots $y\equiv\pm1\pmod9$. But $x$ modulo $729$ fixes $y$ modulo $81$, so each root carries $9$ free lifts: $2\cdot9=\boxed{18}$ solutions, the residues $x\equiv\pm9\pmod{81}$.

__Watch the modulus grow.__ Modulo $3^k$ for $k=1,2,3,4$, the right side $81$ is $\equiv0$, and the counts are $3^{\lfloor k/2\rfloor}=1,3,3,9$. At $k=5$ the unit part first matters: of the $27$ residues $x=9y$ modulo $243$, only those with $y\equiv\pm1\pmod3$ survive, $18$ of them. From then on the count stays $18$: each surviving branch has exactly one lift per step, and the $9$ free digits ride along.

__$27=3^3$.__ An odd power with $3<6$: $x^2$ would be divisible by $27$ but not by $81$, impossible. No solutions.

__$0$.__ $729\mid x^2$ exactly when $27\mid x$: $27$ solutions.`
    },
    "c-36": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`How many residues $x$ modulo $243$ satisfy $x^2\equiv36\pmod{243}$?`,
      solution: String.raw`$36=3^2\cdot4$, so $t=1$ and the unit part $4\equiv1\pmod3$ is a residue. {{ref:oddlift}} gives $(1+1)\cdot3=\boxed{6}$.`
    },
    "c-lift": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Let $p$ be an odd prime and $k\ge2$. Which statement is true?`,
      choices: [String.raw`$x^2\equiv b\pmod{p^k}$ has at most two solutions, as it does modulo $p$.`, String.raw`If $x^2\equiv b\pmod p$ has a solution, then so does $x^2\equiv b\pmod{p^k}$.`, String.raw`If $p\nmid b$ and $x^2\equiv b\pmod p$ has a solution, then $x^2\equiv b\pmod{p^k}$ has exactly two.`, String.raw`$x^2\equiv0\pmod{p^k}$ has only the solution $x\equiv0$.`],
      solution: String.raw`(C) is true: a root of a unit has the unit slope $2x$, so it lifts in exactly one way at each step. The tempting (B) assumes that every root modulo $p$ lifts, but the lifting rule needs that unit slope. For $b=p$ the root $x\equiv0$ modulo $p$ has slope $0$, and $x^2\equiv p\pmod{p^2}$ has no solution, by part 2 of {{ref:oddlift}}. (A) carries the bound for a prime modulus over to $p^k$: $x^2\equiv81\pmod{729}$ has $18$ solutions ({{ref:e-729}}). (D) forgets that $x^2$ can vanish when $x$ does not: there are $p^{\lfloor k/2\rfloor}$ solutions.`
    },
    "c-32": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`How many residues $x$ modulo $32$ satisfy $x^2\equiv4\pmod{32}$?`,
      solution: String.raw`$4=2^2\cdot1$: $x=2y$ with $y^2\equiv1\pmod8$, which has $4$ roots modulo $8$. But $x$ modulo $32$ fixes $y$ modulo $16$, so each root has $2$ lifts: $\boxed{8}$ solutions, $x\equiv\pm2,\pm6\pmod{16}$.`
    },
    "e-tri": {
      kind: "example",
      title: "Triangular numbers modulo $64$",
      problem: String.raw`Show that every residue modulo $64$ is a triangular number $T_n=\frac{n(n+1)}2$ modulo $64$, and that exactly two $n$ with $0\le n<128$ give each residue.`,
      solution: String.raw`__The period.__ $T_{n+128}-T_n=128n+64\cdot129$, so $T_n$ modulo $64$ depends only on $n$ modulo $128$.

__Complete the square.__ $T_n\equiv c\pmod{64}$ exactly when $128\mid n^2+n-2c$. By {{ref:complete}} with $a=1$ and $m=128$, that is $y^2\equiv1+8c\pmod{512}$ for $y=2n+1$, an odd number read modulo $256$.

__Two roots for every $c$.__ $1+8c\equiv1\pmod8$, so by {{ref:twolift}} it has four square roots modulo $512$, namely $\pm y_0$ and $\pm y_0+256$. Modulo $256$ they are the two residues $\pm y_0$. So exactly two $n$ modulo $128$ give $T_n\equiv c$, for every $c$.

Modulo an odd prime $p$, by contrast, only $\frac{p+1}2$ residues are triangular ({{ref:c-tri}}).`
    },
    "e-smt24": {
      kind: "example",
      slug: "2024-smt-general-12",
      answer: "968",
      solution: String.raw`__Split.__ $1000=8\cdot125$.

__Modulo $8$.__ $24\equiv0$, and $8\mid x^2$ exactly when $4\mid x$: $x\equiv0,4\pmod8$.

__Modulo $125$.__ $24$ is a unit and $24\equiv4=2^2\pmod5$, so there are two roots, $\pm$ the lift of $2$. Lift: $x=2+5t$ gives $4+20t\equiv24\pmod{25}$, so $t=1$ and $x\equiv7$. Then $x=7+25s$ gives $49+350s\equiv24\pmod{125}$, that is, $100s\equiv100$, so $s\equiv1\pmod5$ and $x\equiv32$. Indeed $32^2=1024$. The roots are $\pm32\pmod{125}$.

__Combine.__ The four solutions modulo $1000$ are $32$ and $-32\equiv968$ (both $\equiv0\pmod8$) and $532$ and $468$ (both $\equiv4\pmod8$). The largest below $1000$ is $\boxed{968}$.`
    },
    "p-2pow": {
      kind: "practice",
      title: "A valuation of $6$ modulo $2^{10}$",
      answer: "32",
      problem: String.raw`How many residues $x$ modulo $2^{10}$ satisfy $x^2\equiv2^6\cdot17\pmod{2^{10}}$?`,
      solution: String.raw`$v=6=2t$ with $t=3<10$, so $x=8y$ with $y$ odd and $y^2\equiv17\pmod{2^4}$. Since $17\equiv1\pmod8$, that has $4$ roots modulo $16$ ({{ref:twolift}}). But $x$ modulo $2^{10}$ fixes $y$ modulo $2^7$, so each root has $2^3$ lifts: $4\cdot8=\boxed{32}$.`
    },
    "p-crt": {
      kind: "practice",
      title: "Square roots of $144$",
      answer: "96",
      problem: String.raw`How many residues $x$ modulo $2^7\cdot3^5$ satisfy $x^2\equiv144$?`,
      solution: String.raw`__Modulo $2^7$.__ $144=2^4\cdot9$, so $x=4y$ with $y^2\equiv9\pmod{2^3}$: $4$ roots modulo $8$, each with $2^2$ lifts modulo $2^5$. That is $16$.

__Modulo $3^5$.__ $144=3^2\cdot16$ and $16\equiv1\pmod3$, so {{ref:oddlift}} gives $2\cdot3=6$.

That makes $16\cdot6=\boxed{96}$.`
    },
    "p-pow2": {
      kind: "practice",
      title: "The least root of $x^2+x+2$ modulo $128$",
      answer: "37",
      problem: String.raw`Find the least positive integer $x$ such that $x^2+x+2$ is divisible by $128$.`,
      solution: String.raw`__Complete the square.__ $y=2x+1$ must satisfy $y^2\equiv1-8=-7\pmod{512}$, with $y$ odd and read modulo $256$.

__Find a root.__ $-7\equiv1\pmod8$, so start at $y=1$ and use part 3 of {{ref:twolift}}, adding $2^{k-1}$ when the square misses modulo $2^{k+1}$:
- modulo $16$: $1^2\not\equiv9$, so $y=5$, and $25\equiv9$;
- modulo $32$: $25\equiv-7$, keep $5$;
- modulo $64$: $25\not\equiv57$, so $y=21$, and $441=6\cdot64+57$;
- modulo $128$: $441\not\equiv121$, so $y=53$, and $2{,}809=21\cdot128+121$;
- modulo $256$: $2{,}809=10\cdot256+249\equiv-7$, keep $53$;
- modulo $512$: $2{,}809\not\equiv505$, so $y=181$, and $181^2=32{,}761=63\cdot512+505$.

__Back to $x$.__ The roots modulo $512$ are $\pm181$ and $\pm181+256$, that is, $y\equiv181$ or $75\pmod{256}$. Then $x=\frac{y-1}2\equiv90$ or $37\pmod{128}$. The least is $\boxed{37}$: $37^2+37+2=1{,}408=11\cdot128$.`
    },
    "p-tri": {
      kind: "practice",
      title: "Triangular residues modulo $1000$",
      answer: "424",
      problem: String.raw`How many of the residues $0,1,\dots,999$ are triangular numbers $\frac{n(n+1)}2$ modulo $1{,}000$?`,
      solution: String.raw`__Independence.__ $T_n$ modulo $8$ depends on $n$ modulo $16$, and $T_n$ modulo $125$ on $n$ modulo $125$, since $T_{n+125}-T_n=125(n+63)$. By the Chinese remainder theorem the two residues can be chosen independently, so the answer is a product.

__Modulo $8$.__ Every residue is triangular, by the argument of {{ref:e-tri}}.

__Modulo $125$.__ Multiplying by the unit $8$, $T_n\equiv c$ exactly when $(2n+1)^2\equiv8c+1$. As $n$ and $c$ run over the residues, so do $2n+1$ and $8c+1$; so the count is the number of squares modulo $125$. By {{ref:oddlift}}: $50$ unit squares (half of $\varphi(125)=100$), the residues $25u$ with $u\equiv1,4\pmod5$, two of them, and $0$. That is $53$.

That makes $8\cdot53=\boxed{424}$.`
    },
    "p-pumac22": {
      kind: "practice",
      slug: "2022-pumac-division-a-number-theory-7",
      answer: "37",
      hints: [String.raw`When is a residue modulo $p^n$ a square? What does the power of $p$ that divides it have to do with it?`],
      solution: String.raw`__Split.__ A residue modulo $225^k$ is a square exactly when it is a square modulo $3^{2k}$ and modulo $5^{2k}$, so $f\left(225^k\right)=f\left(3^{2k}\right)f\left(5^{2k}\right)$.

__Squares modulo $p^n$, $p$ odd.__ By {{ref:oddlift}}, $m\not\equiv0$ is a square exactly when $v_p(m)=2t$ is even and the unit part is a residue modulo $p$. There are $(p-1)p^{n-2t-1}$ residues with $v_p(m)=2t<n$, and half of them have a residue as unit part. So
$$\frac{f(p^n)}{p^n}=\frac1{p^n}+\sum_{2t<n}\frac{p-1}{2p}\cdot\frac1{p^{2t}}.$$
As $n\to\infty$ this tends to $\frac{p-1}{2p}\cdot\frac{1}{1-p^{-2}}=\frac p{2(p+1)}$.

__The limit.__ For $p=3$ and $p=5$ the limits are $\frac38$ and $\frac5{12}$, and their product is $\frac{15}{96}=\frac5{32}$, in lowest terms. The answer is $5+32=\boxed{37}$.`
    },
    "c-gauss": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`Reduce $3,6,9,12,15,18$ modulo $13$ to signed residues between $-6$ and $6$. How many are negative?`,
      solution: String.raw`$9\equiv-4$, $12\equiv-1$, $15\equiv2$ and $18\equiv5$, so the signed residues are $3,6,-4,-1,2,5$: $\boxed{2}$ negative. Their absolute values $3,6,4,1,2,5$ are $1,\dots,6$ in some order.`
    },
    "c-flip": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`The nonzero squares are $1$ modulo $3$; $1,4$ modulo $5$; $1,2,4$ modulo $7$; and $1,3,4,5,9$ modulo $11$. For each of the six pairs $\{p,q\}$ of distinct primes from $3,5,7,11$, find $\left(\frac pq\right)$ and $\left(\frac qp\right)$. For how many pairs are the two symbols opposite?`,
      solution: String.raw`$\left(\frac35\right)=\left(\frac53\right)=-1$, $\left(\frac57\right)=\left(\frac75\right)=-1$ and $\left(\frac5{11}\right)=\left(\frac{11}5\right)=1$ are equal pairs. The opposite ones are $\left(\frac37\right)=-1$ with $\left(\frac73\right)=1$, $\left(\frac3{11}\right)=1$ with $\left(\frac{11}3\right)=-1$, and $\left(\frac7{11}\right)=-1$ with $\left(\frac{11}7\right)=1$: $\boxed{3}$ pairs.`
    },
    "e-103": {
      kind: "example",
      title: "Three symbols modulo $103$",
      problem: String.raw`Decide whether $3$, $5$ and $15$ are quadratic residues modulo the prime $103$, and find a square root of each one that is.`,
      solution: String.raw`__$3$.__ $103\equiv3\pmod4$ and $3\equiv3\pmod4$, so by {{ref:recip}} the symbols are opposite: $\left(\frac3{103}\right)=-\left(\frac{103}3\right)=-\left(\frac13\right)=-1$.

__$5$.__ $5\equiv1\pmod4$, so $\left(\frac5{103}\right)=\left(\frac{103}5\right)=\left(\frac35\right)=-1$, since the residues modulo $5$ are $1,4$.

__$15$.__ $\left(\frac{15}{103}\right)=\left(\frac3{103}\right)\left(\frac5{103}\right)=1$. To find a root, look for a square among $15+103j$: $15+3\cdot103=324=18^2$. So $x\equiv\pm18$.

Two non-residues multiply to a residue: the sign is a character, not a property of the factors one at a time.`
    },
    "c-recip": {
      kind: "checkpoint",
      answer: "11",
      q: String.raw`How many primes $p$ with $3<p<100$ have $3$ as a quadratic residue modulo $p$?`,
      solution: String.raw`Exactly the $p\equiv\pm1\pmod{12}$: $11,13,23,37,47,59,61,71,73,83,97$, so $\boxed{11}$ primes.`
    },
    "e-pumac25": {
      kind: "example",
      slug: "2025-pumac-division-a-number-theory-3",
      answer: "168",
      solution: String.raw`__Complete the square.__ $x^2-2xy-y^2=(x-y)^2-2y^2$. If $2\equiv r^2\pmod p$, this is $(x-y-ry)(x-y+ry)$, a product of two linear expressions.

__Conversely__, let $p$ be odd and $x^2-2xy-y^2\equiv P\cdot Q$. The terms of degree $2$ in $P\cdot Q$ come from the degree-$1$ parts of $P$ and $Q$, so those parts multiply to $x^2-2xy-y^2$. Both contain $x$, since the coefficient of $x^2$ is $1$; scaling, they are $x+\alpha y$ and $x+\beta y$ with $\alpha+\beta\equiv-2$ and $\alpha\beta\equiv-1$. So $\alpha$ is a root of $t^2+2t-1$, whose discriminant is $8$: then $8=2\cdot2^2$ is a square, and so is $2$.

__$p=2$.__ $x^2-2xy-y^2\equiv x^2+y^2\equiv(x+y)^2\pmod2$, so $2$ qualifies.

__Odd $p$.__ By {{ref:supp}}, $2$ is a residue exactly when $p\equiv\pm1\pmod8$. Below $50$ these are $7,17,23,31,41,47$. The sum, with $2$, is $\boxed{168}$.`
    },
    "p-own-minussix": {
      kind: "practice",
      title: "Prime divisors of $n^2+6$",
      answer: "13",
      problem: String.raw`How many primes less than $100$ divide at least one number of the form $n^2+6$ with an integer $n$?`,
      solution: String.raw`The primes $2$ and $3$ divide $0^2+6$. For $p>3$ the question is whether $-6$ is a quadratic residue modulo $p$. Write $-6=2\cdot(-3)$.

By {{ref:recip}} and {{ref:supp}}, $\left(\frac{-3}p\right)=\left(\frac p3\right)$: the signs from $\left(\frac{-1}p\right)$ and from the reciprocity law for $3$ and $p$ are the same, $(-1)^{(p-1)/2}$, and cancel. So $\left(\frac{-3}p\right)=1$ exactly when $p\equiv1\pmod3$, and $\left(\frac2p\right)=1$ exactly when $p\equiv\pm1\pmod8$. The product is $1$ in two cases:
- both are $1$: $p\equiv1$ or $7\pmod{24}$;
- both are $-1$: $p\equiv\pm3\pmod8$ and $p\equiv2\pmod3$, which is $p\equiv5$ or $11\pmod{24}$.

Below $100$ these are $73,97$; $7,31,79$; $5,29,53$; and $11,59,83$. That makes $11$ primes, and with $2$ and $3$ there are $\boxed{13}$.`
    },
    "p-seven": {
      kind: "practice",
      title: "When is $7$ a residue?",
      answer: "361",
      problem: String.raw`Find the sum of the odd primes $p<100$, $p\ne7$, for which $7$ is a quadratic residue modulo $p$.`,
      solution: String.raw`__Reciprocity.__ $7\equiv3\pmod4$, so by {{ref:recip}}, $\left(\frac7p\right)=\left(\frac p7\right)(-1)^{\frac{p-1}2}$. The residues modulo $7$ are $1,2,4$.

__The classes.__ $7$ is a residue when $p\equiv1\pmod4$ and $p\equiv1,2,4\pmod7$, or $p\equiv3\pmod4$ and $p\equiv3,5,6\pmod7$. Modulo $28$ that is $p\equiv1,9,25$ or $p\equiv3,19,27$, that is, $p\equiv\pm1,\pm3,\pm9\pmod{28}$.

__The primes.__ $3,19,29,31,37,47,53,59,83$, with sum $\boxed{361}$.`
    },
    "p-smt20": {
      kind: "practice",
      slug: "2020-smt-discrete-10",
      answer: "30277",
      hints: [String.raw`Which primes can divide a number of the form $m^2+1$? Once one value of $n$ is found, how large can the least of the three primes be in a smaller $n$?`],
      solution: String.raw`__Parity.__ If $m$ is odd, $n=m^2+1$ is even, but its least prime factor has two digits. So $m$ is even.

__Which primes.__ A prime $p\mid m^2+1$ has $m^2\equiv-1$, so $p\equiv1\pmod4$ by {{ref:supp}}. So $p_1,p_2,p_3$ come from $13,17,29,37,41,\dots$ and $n\ge13\cdot17\cdot29=6409$, which gives $m\ge81$, so $m\ge82$ as $m$ is even.

__A witness and a bound.__ $m=174$ works: $174^2+1=30277=13\cdot17\cdot137$. For $m\le174$, $p_1^3<n\le30277$ forces $p_1<32$, so $p_1\in\{13,17,29\}$. Also $5\nmid n$, so $m\not\equiv\pm2\pmod5$.

__The search.__ $13\mid m^2+1$ exactly when $m\equiv\pm5\pmod{13}$; $17\mid m^2+1$ when $m\equiv\pm4\pmod{17}$; $29\mid m^2+1$ when $m\equiv\pm12\pmod{29}$. The even $m$ from $82$ to $172$ in one of these classes and with $m\not\equiv\pm2\pmod5$ are $86,96,104,106,140,164,166$, and
$$\begin{gathered}86^2+1=13\cdot569,\quad96^2+1=13\cdot709,\\104^2+1=29\cdot373,\quad106^2+1=17\cdot661,\\140^2+1=17\cdot1153,\quad164^2+1=13\cdot2069,\\166^2+1=17\cdot1621,\end{gathered}$$
each a product of two primes. So the least $n$ is $\boxed{30277}$.`
    },
    "e-1625": {
      kind: "example",
      title: String.raw`The least $n$ with $1625\mid n^2+1$`,
      answer: "57",
      problem: String.raw`Find the least positive integer $n$ such that $1{,}625$ divides $n^2+1$.`,
      solution: String.raw`__No obstruction.__ $1{,}625=5^3\cdot13$, and $5\equiv13\equiv1\pmod4$, so $-1$ is a residue modulo both primes. Each prime power contributes two roots, and there are $2\cdot2=4$ residues modulo $1{,}625$.

__Modulo $125$.__ $2^2\equiv-1\pmod5$. Lift: $7^2=49\equiv-1\pmod{25}$; then $x=7+25s$ needs $49+350s\equiv-1\pmod{125}$, that is, $100s\equiv75$, $4s\equiv3\pmod5$, $s=2$: $x\equiv57$, and $57^2=3{,}249=26\cdot125-1$. The roots are $\pm57\pmod{125}$.

__Modulo $13$.__ $5^2=25\equiv-1$: the roots are $\pm5$.

__Match the classes to integers.__ The least positive integers in the classes $\pm57\pmod{125}$ are $57$ and $68$. Now $57=4\cdot13+5\equiv5\pmod{13}$, a root, while $68\equiv3$ is not. So $\boxed{57}$ is the least: $57^2+1=3{,}250=2\cdot1{,}625$. (The four residues modulo $1{,}625$ are $57,\ 307,\ 1{,}318,\ 1{,}568$.)`
    },
    "c-650": {
      kind: "checkpoint",
      answer: "4",
      q: String.raw`How many residues $n$ modulo $650$ satisfy $n^2\equiv-1\pmod{650}$?`,
      solution: String.raw`$650=2\cdot5^2\cdot13$. Modulo $2$: $n$ odd, one residue. Modulo $25$ and modulo $13$: $-1$ is a residue ($p\equiv1\pmod4$), two roots each. Total $1\cdot2\cdot2=\boxed{4}$.`
    },
    "e-aime16": {
      kind: "example",
      slug: "2016-aime-i-12",
      answer: "132",
      solution: String.raw`__The discriminant.__ $4\left(m^2-m+11\right)=(2m-1)^2+43$. So a prime $p$ dividing $m^2-m+11$ has $(2m-1)^2\equiv-43\pmod p$. The value is odd ($m^2-m$ is even), so $p$ is odd, and $-43$ must be $0$ or a residue modulo $p$.

__The obstruction.__ $-43\equiv2\pmod3$, $\equiv2\pmod5$ and $\equiv-1\pmod7$, all non-residues: $\left(\frac23\right)=\left(\frac25\right)=-1$ and $\left(\frac{-1}7\right)=-1$ by {{ref:supp}}. So every prime factor is at least $11$.

__The bound.__ Four prime factors of at least $11$ make the value at least $11^4=14{,}641$, so $m(m-1)\ge14{,}630$ and $m\ge122$, since $121\cdot120=14{,}520$.

__The gap.__ The products of four or more primes, each at least $11$, are $11^4=14{,}641$, then $11^3\cdot13=17{,}303$, then larger ones. The value $14{,}641$ would need $m(m-1)=14{,}630$, which lies strictly between $121\cdot120$ and $122\cdot121=14{,}762$. For $122\le m\le131$ the value runs from $14{,}773$ to $17{,}041$, strictly between $14{,}641$ and $17{,}303$.

__The witness.__ $m=132$: $132\cdot131+11=17{,}303=11^3\cdot13$. The answer is $\boxed{132}$.`
    },
    "p-euler41": {
      kind: "practice",
      title: "Euler's prime-producing polynomial",
      answer: "40",
      problem: String.raw`Find the least positive integer $m$ for which $m^2+m+41$ is not prime.`,
      solution: String.raw`__The discriminant.__ $4\left(m^2+m+41\right)=(2m+1)^2+163$, and the value is odd. So a prime factor $p$ is odd and $-163$ is $0$ or a residue modulo $p$.

__The obstruction.__ For the odd primes below $41$, $-163$ reduces to $2,2,5,2,6,7,8,21,11,23,22$ modulo $3,5,7,11,13,17,19,23,29,31,37$, and each is a non-residue:
$$\begin{gathered}\left(\tfrac23\right)=\left(\tfrac25\right)=\left(\tfrac2{11}\right)=-1,\\\left(\tfrac8{19}\right)=\left(\tfrac2{19}\right)^3=-1,\\\left(\tfrac57\right)=\left(\tfrac75\right)=\left(\tfrac25\right)=-1,\\\left(\tfrac6{13}\right)=\left(\tfrac2{13}\right)\left(\tfrac3{13}\right)=(-1)(1)=-1,\\\left(\tfrac7{17}\right)=\left(\tfrac{17}7\right)=\left(\tfrac37\right)=-1,\\\left(\tfrac{21}{23}\right)=\left(\tfrac{-1}{23}\right)\left(\tfrac2{23}\right)=(-1)(1)=-1,\\\left(\tfrac{11}{29}\right)=\left(\tfrac7{11}\right)=-\left(\tfrac4{7}\right)=-1,\\\left(\tfrac{23}{31}\right)=\left(\tfrac{-1}{31}\right)\left(\tfrac2{31}\right)^3=-1,\\\left(\tfrac{22}{37}\right)=\left(\tfrac2{37}\right)\left(\tfrac{11}{37}\right)=(-1)\left(\tfrac4{11}\right)=-1.\end{gathered}$$
So every prime factor is at least $41$.

__The bound.__ A composite value has at least two such factors, so it is at least $41^2=1{,}681$. For $m\le39$ the value is at most $39\cdot40+41=1{,}601$, so it is prime.

__The witness.__ $40^2+40+41=1{,}681=41^2$. The answer is $\boxed{40}$.`
    },
    "p-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-29",
      answer: "250",
      solution: String.raw`__The obstruction.__ $x^2-y^2=(x-y)(x+y)$, and the two factors have the same parity. So the difference is odd or a multiple of $4$; a number $\equiv2\pmod4$ is never a difference of squares. (Equivalently, squares are $0,1$ modulo $4$.)

__The witnesses.__ An odd $n$ is $\left(\frac{n+1}2\right)^2-\left(\frac{n-1}2\right)^2$, and $n=4k$ is $(k+1)^2-(k-1)^2$.

The numbers $\equiv2\pmod4$ from $1$ to $1000$ are $2,6,\dots,998$: $\boxed{250}$ of them.`
    },
    "p-pumac11": {
      kind: "practice",
      slug: "2011-pumac-division-a-number-theory-6",
      answer: "91",
      solution: String.raw`__What is asked.__ $a+bz=x^3+y^4$ has no solution exactly when $a$ is not a value of $x^3+y^4$ modulo $b$. So $b$ is the least modulus on which $x^3+y^4$ misses a residue, and $a$ the least residue it misses.

__Prime powers.__ If $x^3+y^4$ takes every value modulo each prime power of $b$, then by the Chinese remainder theorem it takes every value modulo $b$. Modulo a prime $p\not\equiv1\pmod3$ (so $p=2,3,5,11$), cubing is a bijection, and $x^3$ alone takes every value. Modulo $4$, $8$ and $9$ the cubes are $\{0,1,3\}$, $\{0,1,3,5,7\}$ and $\{0,1,8\}$, the fourth powers include $0$ and $1$ (modulo $9$ also $4$ and $7$), and the sums cover everything. Modulo $7$ the cubes are $\{0,1,6\}$ and the fourth powers $\{0,1,2,4\}$, and again the sums cover everything. So every $b\le12$ fails.

__Modulo $13$.__ The cubes are $\{0,1,5,8,12\}$ and the fourth powers $\{0,1,3,9\}$. Their sums are all residues except $7$.

So $b=13$, $a=7$ and $ab=\boxed{91}$.`
    },
    "p-pumac17": {
      kind: "practice",
      slug: "2017-pumac-division-a-number-theory-5",
      answer: "7933",
      solution: String.raw`__Factor.__ $p(m)=\left(m^2-16\right)\left(m^2+10\right)$. A prime $\ell$ divides $p(m)$ exactly when $m\equiv\pm4\pmod\ell$ or $m^2\equiv-10\pmod\ell$. The zero cases $q(n)=0$ are $n=26,34$, where $3$ is the value given anyway (below).

__The prime $3$.__ $n\pm30\equiv n\pmod3$. Modulo $3$, $m\equiv\pm4$ means $3\nmid m$, while $-10\equiv2$ is a non-residue. So $a_n=3$ exactly when $3\nmid n$.

__The prime $5$.__ $n\pm30\equiv n\pmod5$; $m\equiv\pm4\equiv\pm1$, or $m^2\equiv-10\equiv0$. So for $3\mid n$, $a_n=5$ exactly when $n\equiv0,\pm1\pmod5$.

__The prime $7$.__ $n\pm30\equiv n\pm2\pmod7$, and $7$ divides $p(m)$ when $m\equiv\pm4$ or $m^2\equiv-10\equiv4$, that is, $m\equiv\pm2$ or $\pm3$ (as $\pm4\equiv\mp3$). So $m\equiv2,3,4,5$. Then $n+2\in\{2,3,4,5\}$ or $n-2\in\{2,3,4,5\}$ covers $n\equiv0,1,2,3$ and $n\equiv4,5,6,0$: every $n$. So $a_n\le7$ always.

There are $672$ multiples of $3$ up to $2017$. Writing $n=3j$ with $1\le j\le672$, $n\equiv0,\pm1\pmod5$ exactly when $j\equiv0,2,3\pmod5$: $134+135+134=403$ values. So the sum is
$$3\cdot1{,}345+5\cdot403+7\cdot269=\boxed{7{,}933}.$$`
    },
    "r-aime94": {
      kind: "practice",
      slug: "1994-aime-1",
      answer: "63",
      solution: String.raw`__Which squares.__ $3\mid n^2-1$ exactly when $3\nmid n$, since squares are $0,1$ modulo $3$. So the terms are $n^2-1$ for $n=2,4,5,7,8,\dots$, the integers $n\ge2$ not divisible by $3$.

__The $1994$th.__ The $k$th such $n$ for even $k$ is $\frac{3k}2+1$, so the $1994$th is $n=2992\equiv-8\pmod{1000}$.

__Remainder.__ $n^2-1\equiv64-1=\boxed{63}\pmod{1000}$.`
    },
    "r-zero": {
      kind: "practice",
      title: "Square roots of $0$",
      answer: "72",
      problem: String.raw`How many residues $x$ modulo $2^7\cdot3^4$ satisfy $x^2\equiv0$?`,
      solution: String.raw`$2^7\mid x^2$ exactly when $2^4\mid x$: $2^3=8$ residues modulo $2^7$. $3^4\mid x^2$ exactly when $3^2\mid x$: $3^2=9$ residues modulo $3^4$. Total $\boxed{72}$.`
    },
    "r-minus2": {
      kind: "practice",
      title: "When is $-2$ a residue?",
      answer: "193",
      problem: String.raw`Find the sum of the odd primes $p<60$ for which $-2$ is a quadratic residue modulo $p$.`,
      solution: String.raw`$\left(\frac{-2}p\right)=\left(\frac{-1}p\right)\left(\frac2p\right)$. By {{ref:supp}} the two factors are both $1$ for $p\equiv1\pmod8$ and both $-1$ for $p\equiv3\pmod8$, and they differ for $p\equiv5,7\pmod8$. So $-2$ is a residue exactly when $p\equiv1,3\pmod8$: the primes $3,11,17,19,41,43,59$, with sum $\boxed{193}$.`
    },
    "r-quad": {
      kind: "practice",
      title: "A quadratic modulo $6125$",
      answer: "4",
      problem: String.raw`How many residues $x$ modulo $6{,}125=5^3\cdot7^2$ satisfy $x^2+x+5\equiv0$?`,
      solution: String.raw`$2$ is a unit, so the condition is $(2x+1)^2\equiv-19$. Modulo $5$, $-19\equiv1$, a nonzero residue; modulo $7$, $-19\equiv2\equiv3^2$, also a nonzero residue. Each has two roots that lift uniquely to $5^3$ and $7^2$. Total $2\cdot2=\boxed{4}$.`
    },
    "r-sumsq": {
      kind: "practice",
      title: String.raw`Pairs with $x^2\equiv3y^2$`,
      answer: "25",
      problem: String.raw`How many pairs $(x,y)$ of residues modulo $13$ satisfy $x^2\equiv3y^2\pmod{13}$?`,
      solution: String.raw`This is $x^2-3y^2\equiv0$, part 2 of {{ref:conic}} with $-ab=3$. Since $4^2=16\equiv3$, $\left(\frac3{13}\right)=1$, and the count is $1+12\cdot2=\boxed{25}$: $(0,0)$ and $x\equiv\pm4y$ for each $y\ne0$.`
    },
    "h-circle": {
      kind: "practice",
      title: "The circle modulo $2023$",
      answer: "2176",
      problem: String.raw`How many pairs $(x,y)$ of residues modulo $2023=7\cdot17^2$ satisfy $x^2+y^2\equiv1\pmod{2023}$?`,
      hints: [String.raw`How many solutions are there modulo $7$, and modulo $17$? Then: how many solutions modulo $17^2$ lie above one solution modulo $17$?`],
      solution: String.raw`__Modulo $7$ and $17$.__ By {{ref:conic}}, there are $7-\left(\frac{-1}7\right)=8$ solutions modulo $7$ and $17-\left(\frac{-1}{17}\right)=16$ modulo $17$.

__Lifting a point.__ Let $(x,y)$ solve the congruence modulo $17$; then $x$ and $y$ are not both $\equiv0$. The lifts modulo $289$ are $(x+17s,y+17t)$ with $0\le s,t<17$, and
$$\begin{aligned}&(x+17s)^2+(y+17t)^2\\&\qquad\equiv x^2+y^2+34(xs+yt)\pmod{289}.\end{aligned}$$
So the lift is a solution exactly when $2(xs+yt)\equiv-\frac{x^2+y^2-1}{17}\pmod{17}$: one linear congruence in $(s,t)$ whose coefficients $2x,2y$ are not both $0$. It has exactly $17$ solutions. Different points modulo $17$ have different lifts, so there are $16\cdot17=272$ solutions modulo $289$.

That makes $8\cdot272=\boxed{2{,}176}$.

The lifting is the two-variable form of the rule of Section N3.3.6: a point where the coefficients $2x,2y$ of the linear congruence are not both $0$ modulo $p$ lifts to exactly $p$ points at each step.`
    },
    "h-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-number-theory-6",
      answer: "70",
      hints: [String.raw`One of the two factors is a perfect square. Is the other one a difference of two squares modulo $101$?`],
      solution: String.raw`__The square factor.__ $\prod_{n=2}^{99}\left(n^2-1\right)=\prod(n-1)\cdot\prod(n+1)=98!\cdot\frac{100!}2$. By Wilson, $100!\equiv-1$ and $98!\equiv\frac{-1}{99\cdot100}=\frac{-1}{(-2)(-1)}=-\frac12$. So the product is $\frac14$, and its square is $\frac1{16}$.

__The other factor.__ Since $10^2\equiv-1\pmod{101}$,
$$\begin{aligned}n^4-n^2+1&=\left(n^2-1\right)^2+n^2\\&\equiv\left(n^2-10n-1\right)\left(n^2+10n-1\right).\end{aligned}$$
At $n=0,\pm1$ the left side is $1$, so the product over $2\le n\le99$ equals the product over all residues. And $n^2\pm10n-1=(n\pm5)^2-26$, so each factor contributes $P=\prod_u\left(u^2-26\right)$ over all residues $u$.

__$26$ is a non-residue.__ $\left(\frac{26}{101}\right)=\left(\frac2{101}\right)\left(\frac{13}{101}\right)$. Here $101\equiv5\pmod8$, so the first factor is $-1$, and $\left(\frac{13}{101}\right)=\left(\frac{101}{13}\right)=\left(\frac{10}{13}\right)=\left(\frac2{13}\right)\left(\frac5{13}\right)=(-1)\left(\frac{13}5\right)=(-1)\left(\frac35\right)=1$.

__The product over $u$.__ For a non-residue $d$, the term $u=0$ is $-d$, and the nonzero $u$ give each residue $s$ twice as $u^2$. By part 4 of {{ref:char}}, $\prod_s(X-s)=X^{50}-1$, so $\prod_s(d-s)=d^{50}-1=-2$ by Euler's criterion, and $\prod_s(s-d)=-2$ as well. So
$$\begin{aligned}P&=-d\cdot(-2)^2=-4d\\&=-104\equiv-3\pmod{101}.\end{aligned}$$

So the product is $\frac1{16}\cdot P^2=\frac9{16}$. Since $16\cdot19=304\equiv1$, this is $9\cdot19=171\equiv\boxed{70}\pmod{101}$.`
    },
    "h-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-algebra-and-number-theory-10",
      answer: "12066",
      hints: [String.raw`What does repeated squaring do to the residues modulo $17$? Which residues are fixed, and where do the others end up?`],
      solution: String.raw`__The condition.__ Let $g(y)=y^2+15\equiv y^2-2\pmod{17}$. Since $f$ has period $17$, it is a function on residues, and the condition is $f\left(x^2\right)=g(f(x))$ for every residue $x$.

__The squaring map.__ Modulo $17$, $0$ and $1$ are fixed, $-1\mapsto1$, $\pm4\mapsto-1$, $\pm2\mapsto4$, $\pm8\mapsto-4$, and the eight non-residues $\pm3,\pm5,\pm6,\pm7$ map to $\pm8,\pm2$ ($3^2\equiv-8$, $5^2\equiv8$, $6^2\equiv2$, $7^2\equiv-2$). So the units form a tree ({{ref:fig:squaring}}): $1$, then $-1$, then $\pm4$, then $\pm2,\pm8$, then the non-residues. Each node at levels $1,2,3$ has two children, its square roots, and the non-residues at level $4$ have none.

{{fig:squaring}}

__Fixed points.__ $f(0)=g(f(0))$ means $c=c^2-2$, so $f(0)\in\{2,-1\}$: $2$ choices. The same holds for $f(1)$.

__Counting outward.__ If $f(v)=c$, each child $w$ of $v$ needs $f(w)^2\equiv c+2$. Let $W_j(c)$ count the ways to fill the subtree of a node at level $j$ with $f$-value $c$. Then $W_4(c)=1$, and for $j=3,2,1$,
$$W_j(c)=\Big(\sum_{y^2\equiv c+2}W_{j+1}(y)\Big)^2.$$
The squares modulo $17$ are $0,1,2,4,8,9,13,15,16$, and the nonzero values are:
- $W_3=4$ when $c+2$ is a nonzero residue, $c\in\{0,2,6,7,11,13,14,16\}$, and $W_3(15)=1$;
- $W_2(0)=64$, $W_2(2)=25$, and $W_2=16$ at $c=7,13,14,15,16$;
- $W_1(2)=41^2=1{,}681$, $W_1(15)=64^2=4{,}096$, and $W_1=256$ at $c=7,13,14,16$.

__The root.__ The node $1$ has the single child $-1$. If $f(1)=2$, then $f(-1)=\pm2$: $W_1(2)+W_1(15)=5{,}777$ ways. If $f(1)=-1$, then $f(-1)=\pm1$: $W_1(1)+W_1(16)=0+256$. So the units give $6{,}033$ ways, and with the $2$ choices of $f(0)$ the answer is $\boxed{12{,}066}$.`
    },
    "h-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-algebra-8",
      answer: "225",
      hints: [String.raw`What is the remainder of $f(x)^2$ on division by $x^2+1$, in terms of the remainder of $f(x)$? And $35$ is not prime.`, String.raw`Is $-1$ a square modulo $7$? Modulo $5$? What does the answer say about numbers $c+di$ with $i^2=-1$?`],
      solution: String.raw`__Reduce.__ Every $f$ is $\equiv c+dx$ modulo $x^2+1$, and $(c+dx)^2\equiv\left(c^2-d^2\right)+2cd\,x$. So $(a,b)$ qualifies exactly when $b\equiv c^2-d^2$ and $a\equiv2cd\pmod{35}$ for some $c,d$. The pairs $(a,b)$ run over all residues modulo $35$, so by the Chinese remainder theorem the count is the product of the counts modulo $5$ and modulo $7$.

__Modulo $7$.__ Multiply pairs as $c+di$ with $i^2=-1$: $(c+di)(c'+d'i)=(cc'-dd')+(cd'+c'd)i$. Since $(c+di)(c-di)=c^2+d^2$ and $-1$ is a non-residue modulo $7$ ({{ref:supp}}), $c^2+d^2\not\equiv0$ unless $c\equiv d\equiv0$; so every nonzero element has an inverse, $(c-di)/(c^2+d^2)$, and a product of nonzero elements is nonzero. (A number system with this property, like the residues modulo a prime, is called a __field__.) The qualifying pairs are the squares $b+ai$ of these $49$ elements. If $z^2=w^2$, then $(z-w)(z+w)=0$, so $z=\pm w$; and $z\ne-z$ for $z\ne0$, since $2$ is a unit. So squaring is two-to-one on the $48$ nonzero elements. That gives $24$ nonzero squares and $0$: $25$ pairs.

__Modulo $5$.__ Put $u=c+2d$ and $v=c-2d$; since $2^2\equiv-1$, $u^2=c^2-d^2+4cd$ and $v^2=c^2-d^2-4cd$. So $b+2a\equiv u^2$ and $b-2a\equiv v^2$. The maps $(c,d)\mapsto(u,v)$ and $(a,b)\mapsto(b+2a,b-2a)$ are invertible modulo $5$, so the qualifying pairs correspond to pairs of squares $(u^2,v^2)$: $3\cdot3=9$.

That makes $25\cdot9=\boxed{225}$.`
    },
    "h-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-february-algebra-and-number-theory-10",
      answer: "693",
      hints: [String.raw`In how many ways can $x^4+16x^2+n$ be written as a difference of two squares of polynomials? Some of the ways need $n$ to be a perfect square.`, String.raw`For an $n$ that is not splitty, some prime $p$ must show it. What would $n$ and $64-n$ have to be modulo that prime?`],
      solution: String.raw`Write $F(x)=x^4+16x^2+n$. A difference of two squares factors, and $F$ is one in three ways:
$$\begin{aligned}F&=\left(x^2+8\right)^2-(64-n)\\&=\left(x^2+s\right)^2-(2s-16)x^2\\&=\left(x^2-s\right)^2-(-2s-16)x^2,\end{aligned}$$
the last two when $n\equiv s^2$.

__Perfect squares $n=s^2$ are splitty.__ Modulo an odd prime $p$, if $2s-16$ and $-2s-16$ are both non-residues, their product $4\left(64-s^2\right)$ is a residue; if one of them is $\equiv0$, it is a square too. In every case one of the three forms is a difference of two squares modulo $p$, and $F$ factors into two quadratics. Modulo $2$, $F\equiv x^4+n\equiv(x+n)^4$.

__$64-n$ a perfect square makes $F$ factor over the integers__: $F=\left(x^2+8-r\right)\left(x^2+8+r\right)$ for $n=64-r^2$, $0\le r\le7$.

__Every other $n$ fails.__ Let $p$ be an odd prime with $p\nmid n(64-n)$ and both $n$ and $64-n$ non-residues. A root $x_0$ would give $\left(x_0^2+8\right)^2\equiv64-n$, a residue. A factorization $\left(x^2+\alpha x+\beta\right)\left(x^2+\gamma x+\delta\right)$ needs $\gamma=-\alpha$ (the $x^3$ term) and $\alpha(\delta-\beta)=0$ (the $x$ term). If $\alpha=0$, then $\beta+\delta=16$ and $\beta\delta=n$, so $\beta$ is a root of $t^2-16t+n$, whose discriminant $4(64-n)$ is a non-residue. If $\alpha\ne0$, then $\delta=\beta$ and $\beta^2=n$, a residue. Both are impossible, so $F$ is irreducible modulo $p$ and $n$ is not splitty. For each of the $83$ values of $n\le100$ that are neither squares nor $64-r^2$, a search finds such a prime $p\le37$; for example $n=2$ and $p=3$, where $\left(\frac23\right)=\left(\frac{62}3\right)=-1$.

__Sum.__ The squares $1,4,\dots,100$ add up to $385$, and $63+60+55+48+39+28+15=308$ ($n=64$ is already counted). The answer is $385+308=\boxed{693}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-aime94", "r-zero", "r-minus2", "r-quad", "r-sumsq"] },
  challenge: { title: "Challenge Problems", items: ["h-circle", "h-pumac18", "h-hmmt17", "h-hmmt15", "h-hmmt24"] },
  marks: { hard: ["p-smt20", "p-pumac22"], veryHard: ["h-hmmt17", "h-hmmt15", "h-hmmt24"] }
};
