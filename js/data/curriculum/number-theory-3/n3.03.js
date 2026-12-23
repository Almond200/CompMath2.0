// Number Theory III · curriculum/packets/N3.3.md and tools/curriculum/verify/n3_03.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.3"] = {
  title: "Prime Valuations, Factorials and Exponent Lifting",
  opening: {
    body: String.raw`The numbers $1500$ and $2500$ each end in exactly two zeros. Their sum $4000$ ends in three, and so does their difference $1000$. The pair $2500$ and $7500$ does better: the sum is $10000$, with four zeros. Adding or subtracting two numbers that end in the same number of zeros never loses zeros, but it can gain any number of them, and when the two numbers are equal the difference has no last nonzero digit at all.

What decides the gain is not the zeros but the digits in front of them. Write $x=a\cdot10^4$ and $y=b\cdot10^4$. Then $x+y$ ends in at least six zeros exactly when $a+b$ is a multiple of $100$. So to settle a question about six zeros, it is enough to know $x$ and $y$ modulo $10^6$: the four zeros and the two digits in front of them.

{{item:c-open}}

This chapter is about the exact power of a prime that divides a number: its __valuation__. Number Theory II proved the rules for $v_p$ of a product and of a sum with distinct valuations, Legendre's formula for $v_p(n!)$, Kummer's theorem on carries, Lucas's theorem and the lifting lemma for $v_p\left(a^n-b^n\right)$ (N2.5). Here we go one step further each time. Section 1 handles sums whose smallest valuations tie, including fractions such as $1+\frac12+\dots+\frac1n$. Section 2 finds the unit left in $n!$ after the primes $p$ are removed, which gives the last nonzero digit, and counts the entries of a row of Pascal's triangle by their valuation. Section 3 turns the lifting lemma into the exact order of a unit modulo $p^k$. Section 4 finds the common factors of $a^m+1$ and $a^n+1$. Section 5 optimizes over factorials and binomial coefficients, and Section 6, an extension, lifts solutions of $x^j\equiv c$ from $p^k$ to $p^{k+1}$ and counts them. Nothing else in this chapter before the Challenge Problems depends on Section 6, and of those only {{ref:h-aime25}} uses it; N3.5.3 builds on its lifting rule.

### What you need

The chapter leans on N2.5 throughout, on the order of a unit (N2.2.3) and on N3.2's results on $a^n\equiv-1$ and on the product of the units.

- $v_p(ab)=v_p(a)+v_p(b)$, and $v_p(a+b)=\min\big(v_p(a),v_p(b)\big)$ when the two valuations differ (N2.5.1).
- Legendre's formula: $v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor=\dfrac{n-s_p(n)}{p-1}$, where $s_p(n)$ is the sum of the base-$p$ digits of $n$ (N2.5.2).
- Kummer's theorem: $v_p\binom nk$ is the number of carries when $k$ and $n-k$ are added in base $p$ (N2.5.3).
- Lifting the exponent: for an odd prime $p$ with $p\mid a-b$ and $p\nmid ab$, $v_p\left(a^n-b^n\right)=v_p(a-b)+v_p(n)$. For odd $a,b$ and even $n$, $v_2\left(a^n-b^n\right)=v_2(a-b)+v_2(a+b)+v_2(n)-1$, and for odd $n$, $v_2\left(a^n-b^n\right)=v_2(a-b)$ (N2.5.4).
- If $a^n\equiv1\pmod m$, the order of $a$ divides $n$ (N2.2.3). Wilson's theorem: $(p-1)!\equiv-1\pmod p$ (N2.3.1).`
  },
  sections: {
    "N3.3.1": {
      body: String.raw`### Ties at the minimum

Valuations extend to fractions. For a nonzero rational number $r=a/b$, put $v_p(r)=v_p(a)-v_p(b)$. This does not depend on how $r$ is written, and the product rule still holds. In lowest terms, $p$ divides the denominator of $r$ exactly when $v_p(r)<0$, and then $p^{-v_p(r)}$ is the exact power of $p$ in the denominator. We also put $v_p(0)=\infty$: zero is divisible by every power of $p$.

The rule for sums says that when one term has a strictly smaller valuation than all the others, the sum has that valuation. When the smallest valuation is shared, divide it out and look at what is left.

{{item:c-share}}

:::theorem tie | Terms tied at the minimum | divide out, test the unit sum
Let $x_1,\dots,x_r$ be nonzero rational numbers, let $m=\min_iv_p(x_i)$, and let $T$ be the set of indices with $v_p(x_i)=m$. Write $u_i=x_i/p^m$ for $i\in T$, so that $v_p(u_i)=0$. Then
$$v_p\Big(\sum_ix_i\Big)\ge m,$$
with equality exactly when $\sum_{i\in T}u_i$ is not divisible by $p$. In particular, equality holds when $T$ has one element. More generally, for every $j\ge1$, $v_p\left(\sum_ix_i\right)\ge m+j$ if and only if
$$\sum_{i\in T}u_i+\sum_{i\notin T}\frac{x_i}{p^m}\equiv0\pmod{p^j}.$$
:::

The congruences are between rationals whose denominators are prime to $p$: $\frac ab\equiv\frac cd\pmod{p^j}$ means $p^j$ divides the numerator of $\frac ab-\frac cd$. Such a fraction can be reduced to an integer, since $b$ has an inverse modulo $p^j$.

__Proof.__ Divide the sum by $p^m$: $\sum_ix_i=p^m\left(\sum_{i\in T}u_i+\sum_{i\notin T}x_i/p^m\right)$. The terms outside $T$ have valuation at least $1$, so the bracket has valuation at least $0$, and it is divisible by $p$ exactly when $\sum_{i\in T}u_i$ is. The general statement is the same computation with $p^j$ in place of $p$. $\square$

Two habits follow. First, an equation $\sum x_i=0$ makes every valuation true at once, so exact cancellation must be split off before a finite valuation is claimed. Second, deciding whether $p^{m+j}$ divides the sum needs each tied unit only modulo $p^j$, and each other term only modulo $p^{m+j}$: that is how many digits suffice.

{{item:e-tie}}

{{item:c-tie}}

### Harmonic sums

Write $H_n=1+\frac12+\dots+\frac1n$. Its terms have valuations $-v_p(k)$, and the smallest is $-e$ where $p^e\le n<p^{e+1}$. The tied terms are $\frac1{p^ej}$ for $1\le j\le\lfloor n/p^e\rfloor$, which is less than $p$.

:::theorem harm | The top power of $p$ in a harmonic sum | tied terms $1/(p^ej)$
Let $p^e\le n<p^{e+1}$ and $t=\lfloor n/p^e\rfloor$, so $1\le t\le p-1$. Then $v_p(H_n)\ge-e$, with equality exactly when $p$ does not divide the numerator of $H_t$. For $p=2$, $t=1$, so $v_2(H_n)=-\lfloor\log_2n\rfloor$, and $H_n$ is not an integer for $n\ge2$.
:::

__Proof.__ Apply {{ref:tie}} with $m=-e$. The tied units are $u_j=1/j$ for $j\le t$, and their sum is $H_t$. Since $t<p$, the denominator of $H_t$ is prime to $p$. $\square$

The same idea answers questions about $L_nH_n$, where $L_n=\operatorname{lcm}(1,\dots,n)$: the reduced denominator of $H_n$ is $L_n/\gcd(L_n,L_nH_n)$, and $v_p(L_n)=e$.

{{item:e-harm}}

{{item:e-amc22}}

### Exact cancellation

{{item:e-cancel}}

### Practice

{{item:p-umd21}}

{{item:p-lehigh02}}

{{item:p-hmmt22}}

{{item:p-aime09}}`
    },
    "N3.3.2": {
      body: String.raw`### The unit left in $n!$

Legendre's formula counts the factors $p$ in $n!$. What is left after they are removed is a unit modulo $p$, and its residue is what a question about the last nonzero digit needs. For a prime $p$ write
$$n!=p^{v_p(n!)}\,\mathrm{u}_p(n),\qquad p\nmid\mathrm{u}_p(n).$$

:::theorem strip | The stripped unit of $n!$ | blocks of $p-1$ units, then recurse
For a prime $p$ and $n\ge0$, with $n=pq+r$ and $0\le r<p$,
$$\mathrm{u}_p(n)\equiv(-1)^q\,r!\,\mathrm{u}_p(q)\pmod p.$$
:::

__Proof.__ Split the factors $1,2,\dots,n$ into those prime to $p$ and the multiples of $p$. The multiples are $p\cdot1,p\cdot2,\dots,p\cdot q$, with product $p^q\,q!=p^q\,p^{v_p(q!)}\mathrm{u}_p(q)$. The others fall into $q$ complete blocks $\{ip+1,\dots,ip+p-1\}$, each congruent to $1,2,\dots,p-1$ and so with product $\equiv(p-1)!\equiv-1$ by Wilson's theorem, and one partial block $pq+1,\dots,pq+r$ with product $\equiv r!$. Collect the powers of $p$: they are exactly $p^{v_p(n!)}$, and the rest is $(-1)^q\,r!\,\mathrm{u}_p(q)$ modulo $p$. $\square$

The recursion runs down the base-$p$ digits of $n$: if $n$ has digits $n_k\dots n_1n_0$ in base $p$, then $\mathrm{u}_p(n)\equiv(-1)^{v_p(n!)}\prod_jn_j!$, since the quotients $q$ met along the way add up to $v_p(n!)$. Modulo $p^2$ or a higher power the same split works, with the product of the units in a complete block of $p^e$ numbers in place of Wilson's theorem (N3.2.5).

__The last nonzero digit.__ The number $n!/10^z$ with $z=v_5(n!)$ is an integer, and for $n\ge2$ it is even, since $v_2(n!)>v_5(n!)$. Modulo $5$ it is $\mathrm{u}_5(n)\cdot2^{-z}$, where $2^{-1}\equiv3$. An even digit is determined by its residue modulo $5$.

{{item:e-strip}}

{{item:c-strip}}

### Counting a row by valuation

Lucas's theorem counts the entries of row $n$ of Pascal's triangle that $p$ does not divide: $\prod_j(n_j+1)$ over the base-$p$ digits $n_j$ of $n$. The entries with a given valuation can be counted in the same way, digit by digit. Kummer's theorem counts carries when $k$ and $n-k$ are added. Equivalently, it counts __borrows__ when $k$ is subtracted from $n$: column $j$ borrows when $k_j$ plus the borrow coming in exceeds $n_j$ ({{ref:fig:borrow}}). The subtraction has no borrow left over at the top exactly when $k\le n$: a final borrow of zero is the condition $0\le k\le n$.

:::theorem borrow | Counting a row by borrows | one borrow, adjacent columns
Let $n$ have base-$p$ digits $n_0,n_1,\dots,n_L$ (from the right). The number of $k$ with $0\le k\le n$ and $v_p\binom nk=1$ is
$$\sum_{j=0}^{L-1}(p-1-n_j)\,n_{j+1}\prod_{i\ne j,\,j+1}(n_i+1).$$
:::

__Proof.__ A value $k$ has exactly one borrow, say in column $j$, when column $j$ borrows and no other column does. Column $j$ receives no borrow, so it borrows exactly when $k_j>n_j$: there are $p-1-n_j$ choices. Column $j+1$ receives a borrow and must not borrow again, so $k_{j+1}+1\le n_{j+1}$: there are $n_{j+1}$ choices. Every other column receives no borrow and makes none: $k_i\le n_i$, with $n_i+1$ choices. No borrow leaves the top column, so each such $k$ lies in $[0,n]$. The cases $j=L$ give nothing, since the borrow would leave the number. $\square$

For two or more borrows the same column-by-column count works, carrying the borrow from column to column as a state. That is a small dynamic program, and the final state must be "no borrow".

{{item:e-row16}}

{{fig:borrow}}

{{item:c-borrow}}

### Practice

{{item:p-amc13}}

{{item:p-ahsme77}}

{{item:p-smt23}}

{{item:p-amc8}}

{{item:p-ahsme65}}

{{item:p-umd18}}

{{item:p-lehigh17}}`
    },
    "N3.3.3": {
      body: String.raw`### How an order grows

If $a$ is a unit modulo $p$, its order modulo $p^k$ is a multiple of its order $d$ modulo $p$: from $a^e\equiv1\pmod{p^k}$ follows $a^e\equiv1\pmod p$. The lifting lemma says by how much it grows.

:::theorem olift | Orders modulo powers of an odd prime | the order gains a factor $p$ per level
Let $p$ be an odd prime, $a$ a unit modulo $p$ with order $d$ modulo $p$, and $s=v_p\left(a^d-1\right)\ge1$. Then
$$\operatorname{ord}_{p^k}(a)=\begin{cases}d,&1\le k\le s,\\dp^{\,k-s},&k\ge s.\end{cases}$$
:::

__Proof.__ The order $e$ modulo $p^k$ is a multiple of $d$, say $e=dt$. By the lifting lemma applied to $\left(a^d\right)^t-1^t$, which is allowed since $p\mid a^d-1$ and $p\nmid a$,
$$v_p\left(a^{dt}-1\right)=s+v_p(t).$$
So $a^{dt}\equiv1\pmod{p^k}$ exactly when $v_p(t)\ge k-s$, and the least such $t$ is $1$ if $k\le s$ and $p^{k-s}$ if $k\ge s$. $\square$

Usually $s=1$, and the order is $dp^{k-1}$ for every $k$. When $s\ge2$ the order stays at $d$ for a while; this happens, for instance, for $10$ modulo $3$ and for $3$ modulo $11$ ({{ref:e-wief}}). If $g$ is a primitive root modulo $p$ with $s=1$, then $g$ has order $(p-1)p^{k-1}=\varphi\left(p^k\right)$, so it is a primitive root modulo every power of $p$.

{{item:e-ten}}

{{item:e-wief}}

{{item:c-four}}

### The rule at two

For $p=2$ the lifting lemma has its separate form, and the order of an odd number modulo $2^k$ depends on its residue modulo $4$.

:::theorem olift2 | Orders modulo powers of two | split by the residue modulo 4
Let $a$ be odd, $a\ne\pm1$.
1. If $a\equiv1\pmod4$, let $s=v_2(a-1)\ge2$. Then $\operatorname{ord}_{2^k}(a)=1$ for $k\le s$ and $2^{k-s}$ for $k\ge s$.
2. If $a\equiv3\pmod4$, let $s=v_2\left(a^2-1\right)\ge3$. Then $\operatorname{ord}_{2^k}(a)=2$ for $2\le k\le s$ and $2^{k-s+1}$ for $k\ge s$.
:::

__Proof.__ The order divides $\varphi\left(2^k\right)=2^{k-1}$, so it is a power of $2$. For $a\equiv1\pmod4$, $v_2(a+1)=1$, and the lifting lemma gives $v_2\left(a^t-1\right)=v_2(a-1)+v_2(t)=s+v_2(t)$ for every $t$, odd or even. For $a\equiv3\pmod4$ and $k\ge2$, an odd exponent gives $v_2\left(a^t-1\right)=v_2(a-1)=1<k$, so $t$ is even, and then $v_2\left(a^t-1\right)=v_2(a-1)+v_2(a+1)+v_2(t)-1=s+v_2(t)-1$. In both cases solve for the least power of $2$. $\square$

For example $s=3$ for $a=3$ (as $3^2-1=8$) and $s=2$ for $a=5$, so both have order $2^{k-2}$ modulo $2^k$ for $k\ge3$. That is the largest possible: every odd square is $1$ modulo $8$, so part 1 applied to $a^2$ gives $a^{2^{k-2}}\equiv1\pmod{2^k}$, and no odd number has order $2^{k-1}$ when $k\ge3$.

{{item:e-two}}

{{item:c-seven}}

### Practice

{{item:p-least}}

{{item:p-period}}

{{item:p-minus}}

{{item:p-gimy}}`
    },
    "N3.3.4": {
      body: String.raw`### Sums of powers

Number Theory II proved $\gcd\left(a^m-1,a^n-1\right)=a^{\gcd(m,n)}-1$ by comparing orders (N2.4.3). Sums of powers behave differently, because $a^m\equiv-1$ pins down the power of $2$ in $m$ (N3.2.1): if $a$ has order $d$ modulo $q$ and $a^m\equiv-1\pmod q$, then $d$ is even and $m\equiv d/2\pmod d$, so $v_2(m)=v_2(d)-1$.

:::theorem gcdsum | Common factors of $a^m\pm1$ and $a^n+1$ | compare $v_2(m)$ and $v_2(n)$
Let $a\ge2$, $m,n\ge1$ and $g=\gcd(m,n)$.
1. If $v_2(m)=v_2(n)$, then $\gcd\left(a^m+1,a^n+1\right)=a^g+1$.
2. If $v_2(m)\ne v_2(n)$, then $\gcd\left(a^m+1,a^n+1\right)$ is $1$ for even $a$ and $2$ for odd $a$.
3. $\gcd\left(a^m-1,a^n+1\right)=a^g+1$ if $v_2(m)>v_2(n)$. Otherwise it is $1$ for even $a$ and $2$ for odd $a$.
:::

__Proof.__ __Odd prime powers.__ Let $q^k$ be a power of an odd prime dividing $a^n+1$, and let $d$ be the order of $a$ modulo $q^k$. Then $v_2(n)=v_2(d)-1$ and $n$ is an odd multiple of $d/2$.

If $q^k$ also divides $a^m+1$, the same holds for $m$, so $v_2(m)=v_2(n)$, which proves that no odd prime divides the gcd in part 2. In part 1, $d/2$ divides $g$ and $v_2(g)=v_2(n)=v_2(d/2)$, so $g$ is an odd multiple of $d/2$. Then $a^g=\left(a^{d/2}\right)^{g/(d/2)}\equiv-1\pmod{q^k}$, because $a^{d/2}\equiv-1$: its square is $1$, it is not $1$, and modulo an odd prime power the only square roots of $1$ are $\pm1$ (if $q^k\mid(x-1)(x+1)$, the odd prime $q$ cannot divide both factors, whose difference is $2$).

If instead $q^k$ divides $a^m-1$, then $d\mid m$, so $v_2(m)\ge v_2(d)>v_2(n)$, and again $g$ is an odd multiple of $d/2$.

Conversely, when $m/g$ and $n/g$ are odd, $a^g+1$ divides $a^m+1$ and $a^n+1$, since $x+1$ divides $x^u+1$ for odd $u$. When $m/g$ is even and $n/g$ is odd, $a^g+1$ divides $a^{2g}-1$, which divides $a^m-1$.

__The power of $2$.__ For even $a$ every number here is odd. For odd $a$, the lifting lemma with $b=-1$ gives $v_2\left(a^u+1\right)=v_2(a+1)$ for odd $u$, while $a^u+1\equiv2\pmod4$ for even $u$, since then $a^u\equiv1\pmod8$. Compare these with $v_2\left(a^g+1\right)$ in each case; when $v_2(m)\ne v_2(n)$ in part 2, one exponent is even and contributes exactly one factor $2$. $\square$

So the odd part of the gcd is $a^g+1$ or $1$, and the power of $2$ is always $2^{v_2(a^g+1)}$ or $2$: the factor $2$ is the one thing to track separately.

{{item:e-gcdsum}}

{{item:c-two}}

{{item:c-mixed}}

### Prime divisors of $a^n\pm1$

A prime $q\nmid a$ divides $a^n-1$ exactly when its order divides $n$, and $a^n+1$ exactly when its order is even and $n$ is an odd multiple of half the order. Since the order divides $q-1$, this restricts $q$.

{{item:e-fermat}}

{{item:e-smt25}}

### Practice

{{item:p-lehigh08}}

{{item:p-umd04}}

{{item:p-lehigh02b}}

{{item:p-pumac10}}

{{item:p-mmaths23}}`
    },
    "N3.3.5": {
      body: String.raw`### The least factorial

A condition such as "$p^e$ divides $n!$" holds for every $n$ beyond some point: $v_p(n!)$ never decreases as $n$ grows. So the least $n$ is a threshold, and several such conditions hold together from the largest of their thresholds on.

:::theorem leastfact | The least factorial divisible by $p^e$ | a multiple of $p$; the largest threshold
Let $p$ be prime and $e\ge1$. The least $n$ with $v_p(n!)\ge e$ is $n=pm$, where $m$ is the least integer with $m+v_p(m!)\ge e$. The least $n$ with $N\mid n!$ is the largest of the least values for the prime powers $p^e\parallel N$.
:::

__Proof.__ $v_p(n!)$ is nondecreasing and increases only when $n$ passes a multiple of $p$, so the least $n$ is a multiple of $p$. By Legendre's formula $\lfloor pm/p^i\rfloor=\lfloor m/p^{i-1}\rfloor$, so $v_p\left((pm)!\right)=m+v_p(m!)$. For a composite $N$, $N\mid n!$ exactly when every $p^e\parallel N$ divides $n!$, and each of these holds from its own threshold on. $\square$

The prime that sets the answer is the one whose supply grows slowest compared with its demand. It need not be the prime with the largest exponent in $N$ ({{ref:e-12}}). Near the threshold the digit form $v_p(n!)=\frac{n-s_p(n)}{p-1}$ is the quickest test.

{{item:e-12}}

{{item:c-least}}

{{item:p-umd01}}

{{item:p-hmmt04}}

{{item:p-amc13b}}

{{item:p-aime90}}

{{item:p-arml19}}

### A row is not monotone

Along a row of Pascal's triangle the valuation jumps up and down. Row $8$ for $p=2$ reads $0,3,2,3,1,3,2,3,0$: the least $k$ with $4\mid\binom8k$ is $k=1$, but $\binom84=70$ is not divisible by $4$. So "least $k$" questions about a row are not threshold questions; they are answered by the digits. The largest valuation in a row has a clean answer.

:::theorem maxcarry | The most carries in a row | trailing digits $p-1$ block carries
For a prime $p$ and $n\ge1$,
$$\max_{0\le k\le n}v_p\binom nk=\left\lfloor\log_p(n+1)\right\rfloor-v_p(n+1).$$
:::

__Proof.__ Let $n$ have digits $n_0,\dots,n_L$ with $n_L\ge1$, and add $k$ and $l=n-k$ column by column, with $c_j\in\{0,1\}$ the carry out of column $j$, $c_{-1}=0$ and $c_L=0$. Column $j$ reads $k_j+l_j+c_{j-1}=n_j+pc_j$, and digits $k_j,l_j\in[0,p-1]$ exist exactly when $0\le n_j+pc_j-c_{j-1}\le2p-2$. This fails only in two cases: $c_j=1$, $c_{j-1}=0$ needs $n_j\le p-2$, and $c_j=0$, $c_{j-1}=1$ needs $n_j\ge1$.

So a run of carries can start only at a column whose digit is at most $p-2$. Let $j_0$ be the first such column: the digits below it are all $p-1$, so $j_0=v_p(n+1)$. No carry is possible below $j_0$, and carries in every column from $j_0$ to $L-1$ are possible, since the run ends at column $L$ with $n_L\ge1$. The maximum is $L-j_0$ when $j_0\le L$, and $0$ when every digit is $p-1$. In both cases this is $\lfloor\log_p(n+1)\rfloor-v_p(n+1)$. $\square$

The values of $k$ that reach the maximum are counted column by column, as in {{ref:borrow}}.

{{item:e-maxcarry}}

### Practice

{{item:p-lehigh01}}

{{item:p-row2026}}`
    },
    "N3.3.6": {
      body: String.raw`### One more digit

__Extension.__ The rest of this chapter does not use this section, apart from {{ref:h-aime25}}. N3.5.3 builds on its lifting rule to count square roots modulo $p^k$.

Suppose $x$ solves $x^j\equiv c\pmod{p^k}$. Which of the $p$ numbers $x+tp^k$, $0\le t<p$, solve it modulo $p^{k+1}$?

:::theorem lift | Lifting a solution of $x^j\equiv c$ | unit slope: one lift; zero slope: all or none
Let $p$ be prime, $k\ge1$, $j\ge2$. For all integers $x$ and $t$,
$$(x+tp^k)^j\equiv x^j+jx^{j-1}tp^k\pmod{p^{k+1}}.$$
1. If $p\nmid jx^{j-1}$, every solution of $x^j\equiv c\pmod{p^k}$ has exactly one lift $x+tp^k$, $0\le t<p$, that solves it modulo $p^{k+1}$.
2. If $p\mid jx^{j-1}$, then $(x+tp^k)^j\equiv x^j\pmod{p^{k+1}}$ for every $t$: either all $p$ lifts are solutions or none is.
:::

__Proof.__ In the binomial expansion, the term with $t^i$ for $i\ge2$ has the factor $p^{ki}$, and $ki\ge2k\ge k+1$. In case 1, the condition is $x^j-c+jx^{j-1}tp^k\equiv0\pmod{p^{k+1}}$. Since $p^k\mid x^j-c$, this is $jx^{j-1}t\equiv-\frac{x^j-c}{p^k}\pmod p$, a linear congruence with a unit coefficient: one $t$. In case 2 the correction term vanishes. $\square$

Case 1 is the usual situation for a unit $x$ and $p\nmid j$, and then the number of solutions modulo $p^k$ is the same for every $k$. Case 2 happens for $p\mid j$, and there the count changes with $k$: solutions die out, or multiply by $p$.

### Images and fibres

The other way to count is through a generator. Modulo an odd prime power the units are cyclic: take a primitive root $g$ modulo $p$ with $g^{p-1}\not\equiv1\pmod{p^2}$ (if $g$ fails, $g+p$ works, since $(g+p)^{p-1}\equiv g^{p-1}-pg^{p-2}\pmod{p^2}$), and {{ref:olift}} gives it order $\varphi\left(p^k\right)$. Then N3.2.4 says that on the units $x\mapsto x^j$ takes $\varphi\left(p^k\right)/e$ values, each exactly $e$ times, where $e=\gcd\left(j,\varphi\left(p^k\right)\right)$. Lifting tells which residues are values, and the generator tells how many preimages each has: the size of its __fibre__, the set of $x$ that map to it. These are different questions: the image can be small while each fibre is large.

{{item:e-cube}}

{{fig:tree}}

{{item:c-cube}}

{{item:e-fifth}}

### Practice

{{item:p-lift}}

{{item:p-image}}

{{item:p-cubes}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- When the smallest valuation in a sum is shared, divide it out and test the sum of the tied units modulo $p$, or modulo $p^j$ for a higher power ({{ref:tie}}). Exact cancellation comes first. In $H_n$ the tied terms are $\frac1{p^ej}$ with $j\le\lfloor n/p^e\rfloor$ ({{ref:harm}}).
- The unit left in $n!$ after removing $p$ satisfies $\mathrm{u}_p(pq+r)\equiv(-1)^qr!\,\mathrm{u}_p(q)\pmod p$ ({{ref:strip}}), which gives the last nonzero digit.
- Valuations along a row of Pascal's triangle are counted by borrows, digit by digit; the final borrow is zero exactly for $0\le k\le n$ ({{ref:borrow}}). The largest valuation in row $n$ is $\lfloor\log_p(n+1)\rfloor-v_p(n+1)$ ({{ref:maxcarry}}).
- The order of $a$ modulo $p^k$ is $d$ up to $k=s$ and $dp^{k-s}$ after, where $s=v_p\left(a^d-1\right)$ ({{ref:olift}}); at $2$ the rule depends on $a\bmod4$ ({{ref:olift2}}).
- $\gcd\left(a^m+1,a^n+1\right)=a^{\gcd(m,n)}+1$ when $v_2(m)=v_2(n)$, and $1$ or $2$ otherwise ({{ref:gcdsum}}).
- The least $n$ with $p^e\mid n!$ is $pm$ with $m+v_p(m!)\ge e$, and composite demands take the largest threshold ({{ref:leastfact}}).
- A solution of $x^j\equiv c$ lifts uniquely when $p\nmid jx^{j-1}$, and all or none of its lifts work when $p\mid jx^{j-1}$ ({{ref:lift}}).

### Signals to look for

- Two terms that end in the same number of zeros, or a fraction whose denominator may cancel: find the tied terms and their unit sum.
- $\frac1a+\frac1b+\dots$ over a range: the terms with the highest power of $p$ in the denominator decide.
- "Last nonzero digit": the stripped unit modulo $5$ and the excess of $2$s.
- Entries of a row of Pascal's triangle divisible by $p^2$ but not $p^3$: borrows, counted column by column.
- A congruence $a^n\equiv1\pmod{p^k}$ for large $k$: the order modulo $p$, then $s=v_p\left(a^d-1\right)$.
- $\gcd$ of two numbers of the form $a^m\pm1$: compare the powers of $2$ in the exponents.
- "Least $n$ such that $n!$ is divisible by": a threshold for each prime, then the largest.
- A congruence $x^j\equiv c$ or a sum of $j$th powers modulo $p^k$ with $p\mid j$: lifts come all at once or not at all.

### Where this goes next

Chapter N3.4 works prime by prime with divisor sums and multiplicative functions. Chapter N3.5 lifts square roots to prime powers, including the singular inputs that Section N3.3.6 sets aside, and splits a square by its valuation. Chapter N3.6 uses orders modulo prime powers in exponential equations, and Chapter N3.8 counts digits by carries and borrows. Reading a number one digit at a time, with the carry as the state, returns in Chapter C3.5.

### Reference cards

- [[p-adic-valuation]] Valuations and the rules for products and sums.
- [[legendres-formula]] $v_p(n!)$ and its digit form.
- [[trailing-zeros]] Trailing zeros of factorials and products.
- [[kummers-theorem]] Carries and the valuation of a binomial coefficient.
- [[lte]] The exact power of $p$ in $a^n-b^n$.
- [[gcd-power-minus-one]] The gcd of $a^m-1$ and $a^n-1$.
- [[hensel-lifting]] Lifting solutions to higher prime powers.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "90",
      q: String.raw`Let $x=a\cdot10^4$ and $y=b\cdot10^4$, where $1\le a,b\le99$ and neither $a$ nor $b$ is a multiple of $10$, so each of $x$ and $y$ ends in exactly four zeros. For how many ordered pairs $(a,b)$ does $x+y$ end in at least six zeros?`,
      solution: String.raw`$x+y=(a+b)\cdot10^4$, so we need $100\mid a+b$. Since $2\le a+b\le198$, this means $a+b=100$. Any $a$ from $1$ to $99$ that is not a multiple of $10$ works, and then $b=100-a$ is not a multiple of $10$ either. That leaves $99-9=\boxed{90}$ pairs.`
    },
    "c-share": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Let $x$ and $y$ be integers with $v_3(x)=v_3(y)=2$. Which statement is true?`,
      choices: [String.raw`$v_3(x+y)=2$.`, String.raw`$v_3(x+y)\ge3$.`, String.raw`$v_3(x+y)=4$.`, String.raw`$v_3(x+y)\ge2$, with equality exactly when $\frac x9+\frac y9$ is not divisible by $3$.`],
      solution: String.raw`Write $x=9a$ and $y=9b$ with $3\nmid a$ and $3\nmid b$. Then $x+y=9(a+b)$, so $v_3(x+y)\ge2$, with equality exactly when $3\nmid a+b$: (D) is true. (A) uses the rule for a sum with distinct valuations on two equal ones, but $9+18=27$ has valuation $3$. (B) holds at the prime $2$, where two odd numbers always add up to an even one, but here $9+9=18$ has valuation $2$. (C) adds the valuations, which is the rule for a product.`
    },
    "e-tie": {
      kind: "example",
      title: String.raw`A tie that cancels more than once`,
      answer: "1",
      problem: String.raw`Find $v_5\left(1+\frac12+\frac13+\dots+\frac1{24}\right)$.`,
      solution: String.raw`__The tied terms.__ Below $25$, the multiples of $5$ are $5,10,15,20$, so the smallest valuation is $-1$ and it is shared by four terms. Their sum is
$$\frac15\left(1+\frac12+\frac13+\frac14\right)=\frac15\cdot\frac{25}{12}=\frac5{12},$$
with valuation $+1$. The unit sum $1+\frac12+\frac13+\frac14=\frac{25}{12}$ is divisible by $5$, and even by $25$, so {{ref:tie}} says only that the total has valuation at least $0$. To go further we need the other twenty terms modulo $25$.

__The other terms.__ Pair $\frac1k$ with $\frac1{25-k}$ for $5\nmid k$:
$$\frac1k+\frac1{25-k}=\frac{25}{k(25-k)},$$
which has valuation $2$. So the twenty terms with $5\nmid k$ add up to a number of valuation at least $2$.

__Conclude.__ The sum is $\frac5{12}$ plus a number of valuation at least $2$. The valuations differ, so the total has valuation $\boxed{1}$. In lowest terms, the numerator of $H_{24}$ is divisible by $5$ exactly once and the denominator not at all.`
    },
    "c-tie": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`Find $v_7\left(1+\frac12+\dots+\frac1{48}\right)$.`,
      solution: String.raw`The multiples of $7$ give $\frac17\left(1+\frac12+\dots+\frac16\right)=\frac17\cdot\frac{49}{20}=\frac7{20}$, with valuation $1$. The other terms pair up as $\frac1k+\frac1{49-k}=\frac{49}{k(49-k)}$, each of valuation $2$. The total has valuation $\boxed{1}$.`
    },
    "e-harm": {
      kind: "example",
      title: String.raw`The power of $2$ in the denominator of $H_{100}$`,
      answer: "6",
      problem: String.raw`Write $1+\frac12+\dots+\frac1{100}$ in lowest terms. What power of $2$ divides the denominator exactly? What can be said about the powers of $3$ and $5$?`,
      solution: String.raw`__The prime $2$.__ $64\le100<128$, so $e=6$ and $t=\lfloor100/64\rfloor=1$. Only one term, $\frac1{64}$, has valuation $-6$; every other term has valuation at least $-5$. By {{ref:harm}}, $v_2(H_{100})=-6$: the denominator is divisible by exactly $2^{\boxed{6}}$. In particular $H_n$ is never an integer for $n\ge2$, since $v_2(H_n)=-\lfloor\log_2n\rfloor<0$.

__The prime $3$.__ $81\le100<243$ and $t=1$, so again one term wins: $v_3(H_{100})=-4$.

__The prime $5$.__ $25\le100<125$ and $t=4$. The tied terms are $\frac1{25},\frac1{50},\frac1{75},\frac1{100}$, with unit sum $H_4=\frac{25}{12}$, which is divisible by $5$. So $v_5(H_{100})>-2$: the denominator has at most one factor $5$. Settling it exactly needs the terms with valuation $-1$ as well, as in {{ref:e-tie}}; it turns out that $v_5(H_{100})=0$.`
    },
    "e-amc22": {
      kind: "example",
      slug: "2022-amc-12a-23",
      answer: "D",
      title: String.raw`When the denominator of $H_n$ falls short of $L_n$`,
      solution: String.raw`__Reformulate.__ $H_n=\frac{L_nH_n}{L_n}$, and $L_nH_n=\sum_{k\le n}L_n/k$ is an integer. So $k_n<L_n$ exactly when some prime $p\le n$ divides $L_nH_n$.

__One prime at a time.__ Let $p^e\le n<p^{e+1}$ with $e\ge1$, and $t=\lfloor n/p^e\rfloor$. The terms $L_n/k$ with $v_p(k)<e$ are divisible by $p$. The others, $k=p^ej$ with $j\le t$, give
$$L_nH_n\equiv\frac{L_n}{p^e}\,H_t\pmod p,$$
and $L_n/p^e$ is prime to $p$. So $p\mid L_nH_n$ exactly when $p$ divides the numerator of $H_t$ (this is {{ref:harm}} again).

__The numerators.__ $H_1,\dots,H_6$ have numerators $1,3,11,25,137,49$. For $p=2$, $t=1$: never. For $p=3$, the numerator $3$ of $H_2$ works, so $t=2$: $n\in[6,8]$ or $[18,26]$. For $p=5$, only $t=4$ works: $n\in[20,24]$. For $p=7$, only $t=6$: $n\ge42$. For $p\ge11$ and $n\le22$, $t\le2$, and neither $1$ nor $3$ is divisible by $p$.

__Count.__ For $n\le22$ the values are $6,7,8,18,19,20,21,22$, which is $8$ values, answer $\boxed{\textbf{(D)}}$.`
    },
    "e-cancel": {
      kind: "example",
      title: String.raw`Split off exact cancellation first`,
      problem: String.raw`For which positive integers $n$ is $\left(\frac32\right)^n+\left(\frac52\right)^n$ an integer? For which is $\left(\frac32\right)^n+\left(-\frac32\right)^n$ an integer?`,
      solution: String.raw`__The first sum.__ We need $v_2\left(3^n+5^n\right)\ge n$. For odd $n$, the lifting lemma with $b=-5$ gives
$$v_2\left(3^n-(-5)^n\right)=v_2\big(3-(-5)\big)=v_2(8)=3,$$
so $n\le3$: $n=1$ and $n=3$ work. For even $n$ both powers are odd squares, so $3^n+5^n\equiv1+1=2\pmod8$ and $v_2=1<n$. The answer is $n\in\{1,3\}$; indeed $\frac{3+5}2=4$ and $\frac{27+125}8=19$.

__The second sum.__ Write it as $3^n-b^n$ with $b=3$ for odd $n$. The same formula now reads $v_2\left(3^n-3^n\right)=v_2(3-3)=v_2(0)=\infty$: the sum is $0$, an integer, for every odd $n$. Had we assumed that the sum is nonzero and looked for a finite valuation, we would have missed all of these. For even $n\ge2$ the sum is $2\cdot3^n/2^n$, which is not an integer. So the answer is: every odd $n$.

__The lesson.__ Before assigning a finite valuation to $x^n+y^n$, check whether $x+y=0$. Of the Challenge problems, {{ref:h-smt23}} turns on exactly this.`
    },
    "p-umd21": {
      kind: "practice",
      slug: "2021-umd-hsmc-part-i-11",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Factor out $n!$:
$$n!\left(1+(n+1)+(n+1)(n+2)\right)=n!\,(n+2)^2.$$
For $n\ge10$, $n!$ is divisible by $4$ and by $25$. For $n\le4$, $n!$ has no factor $5$, so we would need $25\mid(n+2)^2$, which happens only at $n=3$, and $3!\cdot25=150$ is not a multiple of $100$. For $5\le n\le9$, $n!$ has one factor $5$ and at least three factors $2$, so we need $5\mid n+2$: only $n=8$, where $8!\cdot100$ works. So $n=1,2,3,4,5,6,7,9$ fail: $8$ values, $\boxed{\textbf{(D)}}$.`
    },
    "p-lehigh02": {
      kind: "practice",
      slug: "2002-lehigh-math-contest-15",
      answer: "1458",
      solution: String.raw`The list ends with the numbers of the largest valuation $v_3$, in increasing order. Since $3^7=2187>2002$, the largest valuation is $6$, attained by $729$ and $1458$ ($3\cdot729>2002$). The last number is $\boxed{1458}$.`
    },
    "p-hmmt22": {
      kind: "practice",
      slug: "2022-hmmt-november-general-9",
      answer: "573",
      solution: String.raw`Write $A_n=L_nH_n=\sum_{k\le n}L_n/k$, an integer. We need $5\mid A_n$ and $9\mid A_n$.

__The factor $5$.__ With $5^e\le n<5^{e+1}$ and $t=\lfloor n/5^e\rfloor$, $A_n\equiv\frac{L_n}{5^e}H_t\pmod5$ as in {{ref:e-amc22}}. Of $H_1,\dots,H_4$ only $H_4=\frac{25}{12}$ has numerator divisible by $5$, so $t=4$: $n\in\{4\}\cup[20,24]\cup[100,124]\cup[500,624]\cup\cdots$.

__The factor $9$.__ Let $3^f\le n<3^{f+1}$ and $B=L_n/3^f$, prime to $3$. Terms with $v_3(k)\le f-2$ are divisible by $9$, so modulo $9$ only $v_3(k)=f$ and $f-1$ matter:
$$A_n\equiv B\left(\sum_{j\le n/3^f}\frac1j+3\sum_{\substack{j\le n/3^{f-1}\\3\nmid j}}\frac1j\right)\pmod9.$$
If $\lfloor n/3^f\rfloor=1$ the first sum is $1$ and $3\nmid A_n$. So $\lfloor n/3^f\rfloor=2$, and the first sum is $1+\frac12\equiv1+5=6\pmod9$. We need the second sum $S$ to satisfy $6+3S\equiv0\pmod9$, that is $S\equiv1\pmod3$. Modulo $3$, $\frac1j\equiv j$, so $S\equiv\sum j$ over $j\le r=\lfloor n/3^{f-1}\rfloor$ with $3\nmid j$, where $r\in\{6,7,8\}$. The values $1,2,4,5$ give $0$, adding $7$ gives $1$, adding $8$ gives $0$. So $r=7$: $n\in[7\cdot3^{f-1},8\cdot3^{f-1}-1]$, which is $\{7\}$, $[21,23]$, $[63,71]$, $[189,215]$, $[567,647]$, and so on.

__Combine.__ The two lists share $21,22,23$ and then $567,568,\dots,624$. The tenth quixotic number is $567+6=\boxed{573}$.`
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-ii-7",
      answer: "401",
      hints: [String.raw`What is the exact power of $2$ in each term? Which term has the smallest valuation $v_2$, and is it the only one?`],
      solution: String.raw`__The terms.__ $(2i)!!=2^ii!$ and $(2i-1)!!=\frac{(2i)!}{2^ii!}$, so the $i$th term is $\binom{2i}i/4^i$. Adding $i$ to itself in base $2$ carries once for every digit $1$ of $i$, so by Kummer's theorem $v_2\binom{2i}i=s_2(i)$, the number of ones in $i$. The term has valuation $s_2(i)-2i$, and every denominator is a power of $2$, so $b=1$.

__The smallest valuation.__ Multiply the whole sum by $4^{2009}$. The $i$th term becomes an integer of valuation $s_2(i)+2(2009-i)$. For $i=2009=11111011001_2$ this is $8$. For $i\le2005$ it is at least $1+8=9$, and for $i=2006,2007,2008$ it is $8+6$, $9+4$ and $7+2$. So the minimum $8$ is attained once, and by {{ref:tie}} the numerator has valuation exactly $8$.

__Answer.__ The denominator is $2^{4018-8}=2^{4010}$, so $a=4010$, $b=1$, and $\frac{ab}{10}=\boxed{401}$.`
    },
    "e-strip": {
      kind: "example",
      title: String.raw`The last nonzero digit of $100!$`,
      answer: "4",
      problem: String.raw`Find the last nonzero digit of $100!$.`,
      solution: String.raw`__Remove the fives.__ In base $5$, $100=400_5$, and $z=v_5(100!)=20+4=24$. By {{ref:strip}}, in its digit form,
$$\mathrm{u}_5(100)\equiv(-1)^{24}\cdot4!\cdot0!\cdot0!=24\equiv4\pmod5.$$
The recursion gives the same: $\mathrm{u}_5(100)\equiv(-1)^{20}\,0!\,\mathrm{u}_5(20)$ and $\mathrm{u}_5(20)\equiv(-1)^4\,0!\,\mathrm{u}_5(4)=24$.

__Divide by $2^{24}$.__ The number $100!/10^{24}=\mathrm{u}_5(100)/2^{24}$. Modulo $5$, $2^{-1}\equiv3$ and $3^4\equiv1$, so $2^{-24}\equiv3^{24}\equiv1$. The digit is $\equiv4\pmod5$.

__Parity.__ $v_2(100!)=97>24$, so the number is even. The even digit that is $4$ modulo $5$ is $\boxed{4}$.`
    },
    "c-strip": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`Find the last nonzero digit of $30!$.`,
      solution: String.raw`$30=110_5$ and $z=6+1=7$, so $\mathrm{u}_5(30)\equiv(-1)^7\cdot0!\cdot1!\cdot1!=-1\equiv4$. Then $2^{-7}\equiv3^7=2187\equiv2$, and $4\cdot2=8\equiv3\pmod5$. The digit is even and $3$ modulo $5$: $\boxed{8}$.`
    },
    "e-row16": {
      kind: "example",
      title: String.raw`Row $16$ of Pascal's triangle and the prime $3$`,
      answer: "1",
      problem: String.raw`How many entries of row $16$ of Pascal's triangle are not divisible by $3$, how many are divisible by $3$ exactly once, and how many are divisible by $9$?`,
      solution: String.raw`__Digits.__ $16=121_3$, so $n_0=1$, $n_1=2$, $n_2=1$.

__No borrow.__ By Lucas's theorem, $(1+1)(2+1)(1+1)=12$ entries are not divisible by $3$.

__One borrow.__ By {{ref:borrow}}:
$$\begin{aligned}j=0&:\ (2-n_0)\,n_1\,(n_2+1)=1\cdot2\cdot2=4,\\j=1&:\ (2-n_1)\,n_2\,(n_0+1)=0.\end{aligned}$$
With no borrow coming in, column $1$ cannot borrow, because it holds the largest digit $2$. So $4$ entries are divisible by $3$ exactly once: $k=2+3k_1+9k_2$ with $k_1,k_2\in\{0,1\}$, that is $k=2,5,11,14$.

__The rest.__ $17-12-4=\boxed{1}$ entry is divisible by $9$. It is $k=8=022_3$: subtracting $022$ from $121$ borrows in column $0$ and again in column $1$ ({{ref:fig:borrow}}), so $v_3\binom{16}8=2$. Indeed $\binom{16}8=12870=2\cdot3^2\cdot5\cdot11\cdot13$.`
    },
    "c-borrow": {
      kind: "checkpoint",
      answer: "28",
      q: String.raw`How many entries of row $100$ of Pascal's triangle are divisible by $3$ but not by $9$?`,
      solution: String.raw`$100=10201_3$, so $(n_0,\dots,n_4)=(1,0,2,0,1)$. In {{ref:borrow}} the term for $j$ needs $n_j<2$ and $n_{j+1}\ge1$. For $j=1$: $(2-0)\cdot2\cdot(2\cdot1\cdot2)=16$. For $j=3$: $(2-0)\cdot1\cdot(2\cdot1\cdot3)=12$. For $j=0,2$ the factor $n_{j+1}$ or $2-n_j$ is $0$. The total is $\boxed{28}$.`
    },
    "p-amc13": {
      kind: "practice",
      slug: "2013-amc-12b-9",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`By Legendre's formula, $12!=2^{10}3^55^27\cdot11$. The largest square divisor is $2^{10}3^45^2$, with square root $2^53^25$. The exponents add up to $5+2+1=8$, $\boxed{\textbf{(C)}}$.`
    },
    "p-ahsme77": {
      kind: "practice",
      slug: "1977-ahsme-25",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`The fives are scarcer than the twos, so $n=v_5(1005!)=201+40+8+1=250$. This is not among (A) to (D), so the answer is $\boxed{\textbf{(E)}}$.`
    },
    "p-smt23": {
      kind: "practice",
      slug: "2023-smt-discrete-3",
      answer: "161",
      solution: String.raw`The product is $\prod_{j=60}^{220}5j=5^{161}\cdot\frac{220!}{59!}$. By Legendre's formula,
$$\begin{aligned}v_5&=161+(44+8+1)-(11+2)=201,\\v_2&=(110+55+27+13+6+3+1)\\&\quad-(29+14+7+3+1)=161.\end{aligned}$$
Here the twos are scarcer: the product ends in $\boxed{161}$ zeros.`
    },
    "p-amc8": {
      kind: "practice",
      slug: "2026-amc-8-24",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`We need $\sum_{k=1}^{51}v_7(k!)=\sum_{k=1}^{51}\left(\lfloor k/7\rfloor+\lfloor k/49\rfloor\right)$. The value $\lfloor k/7\rfloor=q$ occurs for seven values of $k$ when $1\le q\le6$, and for $k=49,50,51$ when $q=7$: $7\cdot21+3\cdot7=168$. The term $\lfloor k/49\rfloor$ adds $3$. The total is $171$, $\boxed{\textbf{(E)}}$.`
    },
    "p-ahsme65": {
      kind: "practice",
      slug: "1965-ahsme-33",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`$v_2(15!)=7+3+1=11$, $v_3(15!)=5+1=6$ and $v_5(15!)=3$. In base $12=2^2\cdot3$ the number of zeros is $\min\left(\lfloor11/2\rfloor,6\right)=5$, and in base $10$ it is $\min(11,3)=3$. So $k+h=8$, $\boxed{\textbf{(D)}}$.`
    },
    "p-umd18": {
      kind: "practice",
      slug: "2018-umd-hsmc-part-i-23",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$f(n)=v_5(n!)$ is nondecreasing, starts at $f(1)=0$ and ends at $f(2018)=403+80+16+3=502$. It changes only at multiples of $5$, by $v_5(n)$, so at $n$ it skips $v_5(n)-1$ values. The skipped values number
$$\sum_{5\mid n\le2018}\left(v_5(n)-1\right)=80+16+3=99,$$
one for each multiple of $25$, $125$ and $625$. Of the $503$ values $0,\dots,502$, $503-99=404$ occur, $\boxed{\textbf{(B)}}$.`
    },
    "p-lehigh17": {
      kind: "practice",
      slug: "2017-lehigh-math-contest-32",
      answer: "30",
      solution: String.raw`Group the factorials in pairs: $(2i-1)!\,(2i)!=\left((2i-1)!\right)^2\cdot2i$. Then
$$N=\prod_{i=1}^{30}\left((2i-1)!\right)^2\cdot2^{30}\cdot30!,$$
and $N/30!$ is a square times $2^{30}$, a square. So $k=\boxed{30}$.`
    },
    "e-ten": {
      kind: "example",
      title: String.raw`The order of $10$ modulo powers of $3$`,
      answer: "81",
      problem: String.raw`Find the order of $10$ modulo $3^6=729$, and the least $n$ for which the repunit $R_n=11\ldots1$ ($n$ ones) is divisible by $729$.`,
      solution: String.raw`__Apply {{ref:olift}}.__ Modulo $3$, $10\equiv1$, so $d=1$ and $s=v_3(10-1)=2$. The order is $1$ modulo $3$ and $9$, and $3^{k-2}$ modulo $3^k$ for $k\ge2$. Modulo $3^6$ it is $3^4=\boxed{81}$. The order grows only from the third power on, because $10-1$ is already divisible by $9$.

__The repunit.__ $R_n=\frac{10^n-1}9$, and by the lifting lemma $v_3\left(10^n-1\right)=2+v_3(n)$, so $v_3(R_n)=v_3(n)$. Thus $729\mid R_n$ exactly when $729\mid n$, and the least $n$ is $729$, not $81$: dividing by $9$ costs the two levels where the order did not grow.`
    },
    "e-wief": {
      kind: "example",
      title: String.raw`An order that does not grow at once`,
      answer: "55",
      problem: String.raw`Find the order of $3$ modulo $11$, $121$ and $1331$.`,
      solution: String.raw`Modulo $11$: $3^5=243=22\cdot11+1$, and $3\not\equiv1$, so $d=5$.

Modulo $121$: $243-1=242=2\cdot11^2$, so $s=v_{11}\left(3^5-1\right)=2$. By {{ref:olift}} the order is $5$ modulo $11$ and $121$, and $5\cdot11^{k-2}$ modulo $11^k$ for $k\ge2$.

Modulo $1331$ the order is $5\cdot11=\boxed{55}$.

Most primes have $s=1$; a prime with $a^{p-1}\equiv1\pmod{p^2}$ is rare, but the theorem does not assume it away. Always compute $s$.`
    },
    "c-four": {
      kind: "checkpoint",
      answer: "81",
      q: String.raw`Find the order of $4$ modulo $243$.`,
      solution: String.raw`$4\equiv1\pmod3$, so $d=1$, and $s=v_3(4-1)=1$. The order modulo $3^5$ is $3^{5-1}=\boxed{81}$.`
    },
    "e-two": {
      kind: "example",
      title: String.raw`Orders modulo $1024$`,
      answer: "256",
      problem: String.raw`Find the orders of $3$ and $5$ modulo $2^{10}$, and show that no odd number has order $2^9$ modulo $2^{10}$.`,
      solution: String.raw`__The base $5$.__ $5\equiv1\pmod4$ and $s=v_2(5-1)=2$, so by {{ref:olift2}} the order is $2^{10-2}=256$.

__The base $3$.__ $3\equiv3\pmod4$ and $s=v_2\left(3^2-1\right)=3$, so the order is $2^{10-3+1}=\boxed{256}$.

__No order $512$.__ For odd $a$, $a^2\equiv1\pmod8$, so $v_2\left(a^2-1\right)\ge3$ and, by the lifting lemma, $v_2\left(a^{2^8}-1\right)=v_2\left(\left(a^2\right)^{2^7}-1\right)\ge3+7=10$. So $a^{256}\equiv1\pmod{1024}$ for every odd $a$, and no order exceeds $256$. There is no primitive root modulo $2^{10}$: half of $\varphi\left(2^{10}\right)$ is the most an order can be.`
    },
    "c-seven": {
      kind: "checkpoint",
      answer: "128",
      q: String.raw`Find the order of $7$ modulo $2^{10}$.`,
      solution: String.raw`$7\equiv3\pmod4$ and $s=v_2(49-1)=v_2(48)=4$. By {{ref:olift2}}, the order is $2^{10-4+1}=\boxed{128}$.`
    },
    "p-least": {
      kind: "practice",
      answer: "12500",
      problem: String.raw`Find the least positive $n$ with $2^n\equiv1\pmod{5^6}$.`,
      solution: String.raw`The order of $2$ modulo $5$ is $4$, and $s=v_5\left(2^4-1\right)=v_5(15)=1$. By {{ref:olift}}, the order modulo $5^6$ is $4\cdot5^5=\boxed{12500}$. This is $\varphi\left(5^6\right)$, so $2$ is a primitive root modulo every power of $5$.`
    },
    "p-period": {
      kind: "practice",
      answer: "2058",
      problem: String.raw`How long is the repeating block of the decimal expansion of $\frac1{2401}$?`,
      solution: String.raw`$2401=7^4$, and the period of $\frac1m$ for $\gcd(m,10)=1$ is the order of $10$ modulo $m$ (N2.10.1). Modulo $7$, $10\equiv3$, which has order $6$. Then $10^6-1=999999=3^3\cdot7\cdot11\cdot13\cdot37$, so $s=1$, and the order modulo $7^4$ is $6\cdot7^3=\boxed{2058}$.`
    },
    "p-minus": {
      kind: "practice",
      answer: "6",
      problem: String.raw`For how many positive integers $n\le1000$ is $2^n+1$ divisible by $3^5$?`,
      solution: String.raw`For even $n$, $2^n+1\equiv2\pmod3$. For odd $n$, the lifting lemma with $b=-1$ gives $v_3\left(2^n+1\right)=v_3(2+1)+v_3(n)=1+v_3(n)$. So we need $n$ odd and $81\mid n$: $n=81\cdot1,81\cdot3,\dots,81\cdot11$, which is $\boxed{6}$ values. (Equivalently, $2$ has order $2\cdot3^4=162$ modulo $3^5$, and $2^n\equiv-1$ exactly when $n\equiv81\pmod{162}$.)`
    },
    "p-gimy": {
      kind: "practice",
      slug: "2024-girls-in-math-at-yale-individual-10",
      answer: "99",
      solution: String.raw`Let $a=13231=101\cdot131$ and $P_n=\prod_{k=1}^n\left(a^k-1\right)$.

__An upper bound.__ Every $a^k-1\equiv-1\pmod{101}$, so $101\nmid P_n$. If $n\ge100$, then $101\mid(n+1)!$. So $n\le99$.

__$n=99$ works.__ For an odd prime $q\le100$, let $d$ be the order of $a$ modulo $q$ and $s=v_q\left(a^d-1\right)$. Only the factors with $d\mid k$ are divisible by $q$, and by the lifting lemma $v_q\left(a^{dj}-1\right)=s+v_q(j)$. With $m=\lfloor99/d\rfloor$,
$$v_q(P_{99})=ms+v_q(m!)\ge m+v_q(m!).$$
Since $d\le q-1$, $m\ge\lfloor99/(q-1)\rfloor\ge\lfloor100/q\rfloor$ for $q\le100$, and $v_q(m!)$ grows with $m$. By Legendre's formula $v_q(100!)=\lfloor100/q\rfloor+v_q\left(\lfloor100/q\rfloor!\right)$, so $v_q(P_{99})\ge v_q(100!)$. For $q=2$, every factor $a^k-1$ is even, so $v_2(P_{99})\ge99>97=v_2(100!)$.

So $100!\mid P_{99}$, and the answer is $\boxed{99}$.`
    },
    "e-gcdsum": {
      kind: "example",
      title: String.raw`Two sums of powers of $2$`,
      answer: "4097",
      problem: String.raw`Find $\gcd\left(2^{60}+1,2^{84}+1\right)$ and $\gcd\left(2^{60}+1,2^{90}+1\right)$.`,
      solution: String.raw`__First pair.__ $v_2(60)=v_2(84)=2$ and $\gcd(60,84)=12$, so by {{ref:gcdsum}} the gcd is $2^{12}+1=\boxed{4097}$. Directly: $60/12=5$ and $84/12=7$ are odd, so $2^{12}+1$ divides both, and nothing larger does.

__Second pair.__ $v_2(90)=1\ne2$, so the gcd is $1$. Note that $\gcd(60,90)=30$, and $2^{30}+1$ divides $2^{90}+1$ but not $2^{60}+1$: $2^{60}\equiv(-1)^2=1\pmod{2^{30}+1}$.`
    },
    "c-two": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`Find $\gcd\left(5^{12}+1,5^{18}+1\right)$.`,
      solution: String.raw`$v_2(12)=2$ and $v_2(18)=1$ differ, and $5$ is odd, so the gcd is $\boxed{2}$ by {{ref:gcdsum}}.`
    },
    "c-mixed": {
      kind: "checkpoint",
      answer: "17",
      q: String.raw`Find $\gcd\left(2^{24}-1,2^{20}+1\right)$.`,
      solution: String.raw`$v_2(24)=3>v_2(20)=2$ and $\gcd(24,20)=4$, so by part 3 of {{ref:gcdsum}} the gcd is $2^4+1=\boxed{17}$.`
    },
    "e-fermat": {
      kind: "example",
      title: String.raw`Prime factors of $2^{2^k}+1$`,
      answer: "641",
      problem: String.raw`Show that every prime factor $q$ of $F_k=2^{2^k}+1$ satisfies $q\equiv1\pmod{2^{k+1}}$. Use this to find a prime factor of $F_5=2^{32}+1$.`,
      solution: String.raw`__The order.__ $2^{2^k}\equiv-1\pmod q$, so $2^{2^{k+1}}\equiv1$. The order of $2$ divides $2^{k+1}$ but not $2^k$, so it is exactly $2^{k+1}$. The order divides $q-1$, so $q\equiv1\pmod{2^{k+1}}$.

__$F_5$.__ A prime factor is $1$ modulo $64$: the candidates are $193,257,449,577,641,\dots$. Try $641=5\cdot2^7+1=5^4+2^4$. Modulo $641$, $5\cdot2^7\equiv-1$, so $5^4\cdot2^{28}\equiv1$. Also $5^4\equiv-2^4$. Hence $-2^{32}\equiv1$, that is $641\mid2^{32}+1$. So $\boxed{641}$ is a prime factor, and $F_5$ is not prime.`
    },
    "e-smt25": {
      kind: "example",
      slug: "2025-smt-general-19",
      answer: "11",
      title: String.raw`Pairwise coprime numbers $10^k+1$`,
      solution: String.raw`__The numbers.__ An elementary integer is $10^k+1$ with $k\ge1$, so $S=\left\{10^k+1:1\le k\le2025\right\}$.

__When two are coprime.__ By {{ref:gcdsum}} with $a=10$, $\gcd\left(10^j+1,10^k+1\right)$ is $10^{\gcd(j,k)}+1>1$ when $v_2(j)=v_2(k)$, and $1$ otherwise. So a subset is pairwise coprime exactly when its exponents have distinct values of $v_2$.

__Count.__ For $k\le2025$, $v_2(k)$ takes the values $0,1,\dots,10$, since $2^{10}=1024\le2025<2048$. One exponent for each value, such as $1,2,4,\dots,1024$, gives the largest set: $\boxed{11}$ elements.`
    },
    "p-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-35",
      answer: "11111",
      solution: String.raw`$9a_n=10^n-1$, so $9\gcd(a_{45},a_{140})=\gcd\left(10^{45}-1,10^{140}-1\right)=10^{\gcd(45,140)}-1=10^5-1$ (N2.4.3). The gcd is $a_5=\boxed{11111}$.`
    },
    "p-umd04": {
      kind: "practice",
      slug: "2004-umd-hsmc-part-i-25",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`As for repunits in general, $\gcd(R_m,R_n)=R_{\gcd(m,n)}$, because $9R_m=10^m-1$. Here $\gcd(2004,666)=6$, so the gcd is $111111$, $\boxed{\textbf{(C)}}$.`
    },
    "p-lehigh02b": {
      kind: "practice",
      slug: "2002-lehigh-math-contest-24",
      answer: "11",
      solution: String.raw`$n=2R_{2002}$ and $1111=R_4$ is odd, so $\gcd(n,1111)=\gcd(R_{2002},R_4)=R_{\gcd(2002,4)}=R_2=\boxed{11}$.`
    },
    "p-pumac10": {
      kind: "practice",
      slug: "2010-pumac-division-a-number-theory-6",
      answer: "9091",
      solution: String.raw`__Write the numbers as sums.__ With $R=R_{2011}$ and $9R=10^{2011}-1$, the numerator is $N=1010\cdot10^{2015}+R\cdot10^4+101$ and the denominator is $D=1100\cdot10^{2015}+R\cdot10^4+11$. Multiply by $9$:
$$\begin{aligned}9N&=9091\cdot10^{2015}-9091,\\9D&=9901\cdot10^{2015}-9901.\end{aligned}$$
For example $9\cdot1010+1=9091$ and $-10^4+909=-9091$.

__Reduce.__ So $\frac ND=\frac{9091}{9901}$. These are distinct primes, the large factors of $10^5+1=11\cdot9091$ and $10^6+1=101\cdot9901$, so the fraction is in lowest terms. The numerator is $\boxed{9091}$.`
    },
    "p-mmaths23": {
      kind: "practice",
      slug: "2023-mmaths-individual-10",
      answer: "169",
      solution: String.raw`__An addition formula.__ By induction on $m$, $x_{m+n}=x_{m+1}x_n+x_mx_{n-1}$ for $n\ge1$. Also $\gcd(x_n,x_{n+1})=\gcd(x_n,x_{n-1})=\dots=\gcd(x_0,x_1)=1$.

__Euclid's algorithm.__ From the formula, $\gcd(x_{m+n},x_n)=\gcd(x_mx_{n-1},x_n)=\gcd(x_m,x_n)$, since $x_{n-1}$ is prime to $x_n$. So the indices can be reduced as in the Euclidean algorithm, and $\gcd(x_a,x_b)=x_{\gcd(a,b)}$, exactly like $\gcd\left(a^m-1,a^n-1\right)$.

__Answer.__ $\gcd(2023,721)=\gcd(7\cdot17^2,7\cdot103)=7$. The terms run $0,1,2,5,12,29,70,169$, so the gcd is $x_7=\boxed{169}$.`
    },
    "e-12": {
      kind: "example",
      title: String.raw`The larger exponent need not bind`,
      answer: "105",
      problem: String.raw`Find the least $n$ such that $12^{50}$ divides $n!$.`,
      solution: String.raw`$12^{50}=2^{100}3^{50}$. Use {{ref:leastfact}} for each prime.

__The prime $2$.__ We need $m+v_2(m!)\ge100$, that is $2m-s_2(m)\ge100$. For $m=51=110011_2$ this is $102-4=98$; for $m=52=110100_2$ it is $104-3=101$. So $n_2=104$.

__The prime $3$.__ We need $m+v_3(m!)\ge50$. For $m=34$ this is $34+(11+3+1)=49$, and for $m=35$ it is $35+15=50$. So $n_3=105$.

__The answer.__ The least $n$ is $\max(104,105)=\boxed{105}$. Both primes need $n$ near $100$, since $v_2(n!)\approx n$ and $v_3(n!)\approx n/2$; the digit sums decide, and here the prime $3$ binds.`
    },
    "c-least": {
      kind: "checkpoint",
      answer: "405",
      q: String.raw`Find the least $n$ such that $10^{100}$ divides $n!$.`,
      solution: String.raw`For $5$: $m+v_5(m!)\ge100$. At $m=80$ this is $80+16+3=99$, at $m=81$ it is $81+16+3=100$, so $n_5=405$. For $2$, $n_2=104$ as in {{ref:e-12}}. The answer is $\boxed{405}$.`
    },
    "p-umd01": {
      kind: "practice",
      slug: "2001-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`By {{ref:leastfact}}, $n=2m$ with $m$ least such that $m+v_2(m!)=2m-s_2(m)\ge2001$. At $m=1003=1111101011_2$ this is $2006-8=1998$, and at $m=1004=1111101100_2$ it is $2008-7=2001$. So $n=2008$, $\boxed{\textbf{(D)}}$.`
    },
    "p-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-algebra-2",
      answer: "6",
      solution: String.raw`For positive integers, $a!\mid b!$ exactly when $a\le b$. Applying this twice, $((n!)!)!\mid(2004!)!$ exactly when $(n!)!\le2004!$, that is when $n!\le2004$. Since $6!=720$ and $7!=5040$, the answer is $\boxed{6}$.`
    },
    "p-amc13b": {
      kind: "practice",
      slug: "2013-amc-10b-20",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$2013=3\cdot11\cdot61$. The prime $61$ must appear in some $a_i!$, so $a_1\ge61$. If $a_1\ge61$, the prime $59$ divides $a_1!$ but not $2013$, so it must be canceled: $b_1\ge59$. So $a_1+b_1\ge120$, and both bounds are reached:
$$2013=\frac{61!\cdot11!\cdot3!}{59!\cdot10!\cdot5!},$$
since $61\cdot60\cdot11/20=2013$. So $a_1=61$, $b_1=59$ and $|a_1-b_1|=2$, $\boxed{\textbf{(B)}}$.`
    },
    "p-aime90": {
      kind: "practice",
      slug: "1990-aime-11",
      answer: "23",
      solution: String.raw`Write the product as $(a+1)(a+2)\cdots(a+n-3)=\frac{(a+n-3)!}{a!}$, so $n!\,a!=(a+n-3)!$. Since the left side is at least $n!$, $a\ge3$, and $a=3$ gives $6\,n!=n!$. For $a=4$: $(n+1)!=24\,n!$, so $n=23$, and indeed $23!=5\cdot6\cdots24$. For $a\ge5$, $(n+1)(n+2)\cdots(n+a-3)=a!=24\cdot5\cdot6\cdots a$. If $n\ge23$, the left factors $n+1\ge24$ and $n+1+j>4+j$ beat the right factors one by one, so $n\le22$. The largest $n$ is $\boxed{23}$.`
    },
    "p-arml19": {
      kind: "practice",
      slug: "2019-arml-individual-9",
      answer: "2240",
      solution: String.raw`__Set up.__ Order $a\le b\le c$. Then $c<d$ (if $c=d$, then $a=b=1$ and $2+2d=37$). Put $k=d-c$, so
$$\begin{gathered}(c+1)(c+2)\cdots(c+k)=a!\,b!,\\a+b=37-2c-k.\end{gathered}$$
A prime in $(c,d]$ would divide $d!$ but not $a!b!c!$, so $c+1,\dots,d$ are all composite. Also $a+b\ge2$, so $2c+k\le35$.

__$k=1$.__ $d=a!b!$ and $a+b=38-2d\ge2$, so $d\le18$, and $a!b!\in\{1,2,4,6,12\}$. Then $a+b=38-2d\ge14$ is far too large for such small factorials.

__$k=2$.__ $d(d-1)=a!b!$ with $a+b=39-2d$. Among $d(d-1)$ for $d\le18$, the products of two factorials are $2,6,12$ and $240=2!\cdot5!$. Only $d=16$ fits $a+b=39-32=7$: $(a,b,c,d)=(2,5,14,16)$, and $2!\,5!\,14!=240\cdot14!=16!$.

__$k\ge3$.__ Now $2c\le32$, so $c\le16$. Three consecutive composites with $c\le16$ start at $c=7$ ($8,9,10$) or $c=13$ ($14,15,16$), and four do not occur. The products $720$ and $3360$ would need $a+b=20$ and $8$; with $a+b=20$ the product $a!b!$ is far larger than $720$, and with $a+b=8$ the products are $5040,1440,720,576$, none $3360$.

So $abcd=2\cdot5\cdot14\cdot16=\boxed{2240}$.`
    },
    "e-maxcarry": {
      kind: "example",
      title: String.raw`The highest power of $2$ in row $2026$`,
      answer: "10",
      problem: String.raw`What is the largest power of $2$ dividing an entry of row $2026$ of Pascal's triangle, and how many entries reach it?`,
      solution: String.raw`__The maximum.__ $2027$ is odd and $2^{10}\le2027<2^{11}$, so by {{ref:maxcarry}} the largest valuation is $10-0=\boxed{10}$.

__Who reaches it.__ $2026=11111101010_2$, so from the right $n_0,\dots,n_{10}$ are $0,1,0,1,0,1,1,1,1,1,1$. Ten carries means a carry out of every column $0,\dots,9$ and none out of column $10$. Column by column, with $k_j+l_j=n_j+2c_j-c_{j-1}$:
- column $0$: $k_0+l_0=0+2=2$, so $k_0=l_0=1$: one way;
- columns $1$ to $9$: $k_j+l_j=n_j+1$, which is $1$ (two ways) when $n_j=0$ and $2$ (one way) when $n_j=1$;
- column $10$: $k_{10}+l_{10}=1-1=0$: one way.

Columns $2$ and $4$ hold the zeros among $1,\dots,9$, so $2\cdot2=4$ entries reach the maximum: $k=1003,1007,1019,1023$. Even the middle entry falls short, with $v_2\binom{2026}{1013}=8$.`
    },
    "p-lehigh01": {
      kind: "practice",
      slug: "2001-lehigh-math-contest-29",
      answer: "452",
      solution: String.raw`$\binom n{151}\big/\binom n{150}=\frac{n-150}{151}$. This is an integer other than $1$ exactly when $n-150=151j$ with $j\ge2$. The least such $n$ is $150+302=\boxed{452}$.`
    },
    "p-row2026": {
      kind: "practice",
      answer: "108",
      problem: String.raw`Let $M$ be the largest power of $3$ dividing an entry of row $2026$ of Pascal's triangle. How many entries of the row are divisible by $M$?`,
      solution: String.raw`$2026=2210001_3$, so from the right the digits are $1,0,0,0,1,2,2$, and $3\nmid2027$. By {{ref:maxcarry}}, $M=3^6$: carries out of columns $0$ to $5$ and none out of column $6$.
- Column $0$: $k_0+l_0=1+3=4$, only $2+2$: one way.
- Columns $1$ to $5$: $k_j+l_j=n_j+2$, which is $2$ (three ways), $2$, $2$, $3$ (two ways) and $4$ (one way) for the digits $0,0,0,1,2$.
- Column $6$: $k_6+l_6=2-1=1$: two ways.

The count is $1\cdot3\cdot3\cdot3\cdot2\cdot1\cdot2=\boxed{108}$.`
    },
    "e-cube": {
      kind: "example",
      title: String.raw`Cubes modulo $81$`,
      answer: "18",
      problem: String.raw`How many units modulo $81$ are cubes, and how many cube roots does each have? Find all solutions of $x^3\equiv1\pmod{81}$.`,
      solution: String.raw`__Modulo $9$.__ The units are $\pm1,\pm2,\pm4$, with cubes $\pm1$, $\pm8\equiv\mp1$ and $\pm64\equiv\pm1$. Every unit cube is $\pm1$ modulo $9$.

__One digit does not matter.__ Here $j=p=3$, so we are in case 2 of {{ref:lift}}: $(x+3^kt)^3\equiv x^3\pmod{3^{k+1}}$. The cube of $x$ modulo $81$ depends only on $x$ modulo $27$, so there are at most $18$ unit cubes modulo $81$.

__Exactly how many.__ The units modulo $81$ have a generator and $\varphi(81)=54$, so cubing takes $54/\gcd(3,54)=18$ values, each $3$ times (N3.2.4). There are exactly $18$ units modulo $81$ that are $\pm1$ modulo $9$, and every cube is one of them. So the unit cubes are precisely the $\boxed{18}$ residues $\equiv\pm1\pmod9$, each with $3$ cube roots.

__The roots of $1$.__ Follow the lifts ({{ref:fig:tree}}). Modulo $3$: $x\equiv1$. Modulo $9$: all three lifts $1,4,7$ work, since the cube modulo $9$ depends only on $x\bmod3$. Modulo $27$ the cube depends on $x\bmod9$: $1^3=1$, $4^3=64\equiv10$, $7^3=343\equiv19$. Only the class of $1$ survives, and all its lifts $1,10,19$ work. Modulo $81$: $1^3=1$, $10^3=1000\equiv28$, $19^3=6859\equiv55$, so the solutions are $1,28,55$. At each level one class survives and splits into three, and the other two die.`
    },
    "c-cube": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`How many $x$ modulo $343$ satisfy $x^3\equiv1\pmod{343}$?`,
      solution: String.raw`Modulo $7$ the roots are $1,2,4$ (for example $2^3=8\equiv1$). For each root $7\nmid3x^2$, so by case 1 of {{ref:lift}} each lifts uniquely to $49$ and then to $343$: $\boxed{3}$ solutions. This agrees with the generator count, $\gcd\left(3,\varphi(343)\right)=\gcd(3,294)=3$.`
    },
    "e-fifth": {
      kind: "example",
      title: String.raw`Fifth roots of $1$ modulo $625$`,
      answer: "5",
      problem: String.raw`Find all solutions of $x^5\equiv1\pmod{625}$.`,
      solution: String.raw`__Modulo $5$ and $25$.__ By Fermat, $x^5\equiv x\pmod5$, so $x\equiv1$. Here $p=j=5$: by case 2 of {{ref:lift}} all five lifts $1,6,11,16,21$ solve it modulo $25$.

__Modulo $125$.__ The fifth power modulo $125$ depends only on $x\bmod25$. For $x=1+5u$,
$$\begin{aligned}(1+5u)^5&=1+25u+250u^2+\dots\\&\equiv1+25u\pmod{125},\end{aligned}$$
so only $u\equiv0\pmod5$ survives: $x\equiv1\pmod{25}$, with five lifts modulo $125$.

__Modulo $625$.__ For $x=1+25u$, $(1+25u)^5\equiv1+125u\pmod{625}$, so again $u\equiv0$: $x\equiv1\pmod{125}$. The solutions are $1,126,251,376,501$: $\boxed{5}$ of them.

The count stays at $5$, the generator count $\gcd\left(5,\varphi(625)\right)=\gcd(5,500)=5$. What changes from level to level is which class carries them.`
    },
    "p-lift": {
      kind: "practice",
      answer: "53",
      problem: String.raw`Find the unique $x$ with $0\le x<125$ and $x^3\equiv2\pmod{125}$.`,
      solution: String.raw`Modulo $5$: $3^3=27\equiv2$, and the cube map is a bijection on the units modulo $5$ (as $\gcd(3,4)=1$), so $x\equiv3$. Since $5\nmid3x^2$, each step has one lift. Modulo $25$: $27\equiv2$ already, so $x\equiv3$. Modulo $125$: put $x=3+25t$, so $x^3\equiv27+3\cdot9\cdot25t=27+675t\equiv27+50t$. We need $27+50t\equiv2$, that is $50t\equiv-25$, or $2t\equiv-1\pmod5$, so $t=2$. Then $x=\boxed{53}$, and indeed $53^3=148877=1191\cdot125+2$.`
    },
    "p-image": {
      kind: "practice",
      answer: "162",
      problem: String.raw`For how many integers $c$ with $1\le c\le729$ and $3\nmid c$ does $x^3\equiv c\pmod{729}$ have a solution?`,
      solution: String.raw`As in {{ref:e-cube}}, every unit cube is $\pm1$ modulo $9$. The units modulo $729=3^6$ have a generator, $\varphi(729)=486$ and $\gcd(3,486)=3$, so there are $486/3=162$ unit cubes. The units that are $\pm1$ modulo $9$ also number $2\cdot729/9=162$. So the cubes are exactly these, and the answer is $\boxed{162}$.`
    },
    "p-cubes": {
      kind: "practice",
      answer: "297",
      problem: String.raw`How many ordered pairs $(a,b)$ with $1\le a,b\le81$ satisfy $3^5\mid a^3+b^3$?`,
      solution: String.raw`The residue of $a^3$ modulo $3^5$ depends only on $a$ modulo $3^4$, by case 2 of {{ref:lift}} for units and directly for multiples of $3$. Sort by $v_3$: $54$ units, $18$ numbers $3u$ with $3\nmid u$, and $9$ multiples of $9$.

- A unit and a nonunit: the sum is not divisible by $3$.
- Two units: $b^3\equiv(-a)^3\pmod{3^5}$. As in {{ref:e-cube}}, $w^3\equiv1\pmod{3^5}$ has exactly three solutions, and they are $1$, $1+81$, $1+162$, so $b\equiv-a\pmod{81}$: one $b$ for each $a$, $54$ pairs.
- Two numbers $3u$, $3v$: we need $27\left(u^3+v^3\right)\equiv0\pmod{243}$, so $u^3+v^3\equiv0\pmod9$. Unit cubes modulo $9$ are $\pm1$, with the sign of $u$ modulo $3$, so $u\equiv-v\pmod3$: $2\cdot9\cdot9=162$ pairs.
- $3u$ and a multiple of $9$: the sum has valuation $3$. Never.
- Two multiples of $9$: both cubes are divisible by $3^6$: $81$ pairs.

The total is $54+162+81=\boxed{297}$.`
    },
    "r-ahsme98": {
      kind: "practice",
      slug: "1998-ahsme-30",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      hints: [String.raw`What must be true of the factors $2$ and $5$ of $a_k$ for its last nonzero digit to be odd?`],
      solution: String.raw`__The condition.__ $a_k=k(k+1)\cdots(k+9)$. Its last nonzero digit is odd exactly when $v_2(a_k)\le v_5(a_k)$.

__The twos.__ Ten consecutive integers contain five even numbers, at least two multiples of $4$ and at least one of $8$, so $v_2(a_k)\ge8$.

__The fives.__ There are exactly two multiples of $5$, five apart, so at least one has $v_5=1$. We need $1+v_5(\text{other})\ge8$: some term is divisible by $5^7=78125$. So $k\ge78116$. For $k=78116$ the even terms $78116,\dots,78124$ give $v_2=2+1+3+1+2=9>8$. For $k=78117$ they are $78118,78120,78122,78124,78126$, with $v_2=1+3+1+2+1=8=v_5$. So $k=78117$.

__The digit.__ The digit is odd, and modulo $5$ it is the product of the ten terms with all factors $2$ and $5$ removed:
$$\begin{aligned}&2\cdot4\cdot4\cdot3\cdot1\cdot1\cdot3\cdot1\cdot1\cdot3\\&\quad\equiv864\equiv4\pmod5.\end{aligned}$$
The odd digit that is $4$ modulo $5$ is $9$, $\boxed{\textbf{(E)}}$.`
    },
    "r-amc10": {
      kind: "practice",
      slug: "2010-amc-12b-25",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      hints: [String.raw`$2010=2\cdot3\cdot5\cdot67$. Which of the four primes is scarcest in the product, and which $n$ contribute a factor $67$ at all?`],
      solution: String.raw`__The prime $67$.__ $\operatorname{pow}(n)$ is a power of $67$ exactly when $67$ is the largest prime of $n$, so $n=67s$ with every prime of $s$ at most $67$ and $s\le5300/67$, that is $s\le79$. That excludes $s=71,73,79$, leaving $76$ values. One of them, $s=67$, gives $n=67^2$ and contributes $2$; the other $75$ contribute $1$. So $v_{67}=77$.

__The other primes.__ For $2$: $\operatorname{pow}(n)$ is a power of $2$ only for $n=2^j$, $j\le12$, giving $1+2+\dots+12=78$. For $3$ and $5$ there are many more contributors: the numbers $3^j2^i\le5300$ with $j\le4$ already give $11+20+24+28=83$ factors $3$, and the numbers $5\cdot2^i3^j$ and $25\cdot2^i3^j$ give $41+2\cdot25=91$ factors $5$.

So $m=77$, $\boxed{\textbf{(D)}}$. The prime $2$ is a near miss.`
    },
    "r-arml12": {
      kind: "practice",
      slug: "2012-arml-individual-7",
      answer: "1510",
      solution: String.raw`$2012!!=2^{1006}\cdot1006!$.

__Even $n=2j$.__ $n!!=2^jj!$ divides $2^{1006}1006!$ exactly when $j\le1006$: $1006$ values.

__Odd $n$.__ $n!!$ is odd, so it must divide $1006!$. For odd $n\le1005$ it is a product of distinct numbers at most $1006$, so it does. For $n=1007=19\cdot53$: $1006!=1005!!\cdot\left(2^{503}\cdot503!\right)$, and $503!$ contains $19$ and $53$, so $1007!!\mid1006!$. For odd $n\ge1009$ the prime $1009$ divides $n!!$ but not $1006!$. So the odd $n$ are $1,3,\dots,1007$: $504$ values.

The total is $1006+504=\boxed{1510}$.`
    },
    "r-last": {
      kind: "practice",
      answer: "2",
      problem: String.raw`Find the last nonzero digit of $2026!$.`,
      solution: String.raw`In base $5$, $2026=31101_5$, and $z=v_5(2026!)=405+81+16+3=505$. By {{ref:strip}},
$$\begin{aligned}\mathrm{u}_5(2026)&\equiv(-1)^{505}\cdot1!\cdot0!\cdot1!\cdot1!\cdot3!\\&\equiv-6\equiv4\pmod5.\end{aligned}$$
Then $2^{-505}\equiv3^{505}=3^{4\cdot126+1}\equiv3$, and $4\cdot3=12\equiv2\pmod5$. The digit is even: $\boxed{2}$.`
    },
    "r-row": {
      kind: "practice",
      answer: "384",
      problem: String.raw`How many entries of row $2026$ of Pascal's triangle are $2$ modulo $4$?`,
      solution: String.raw`An entry is $2$ modulo $4$ exactly when its valuation $v_2$ is $1$. In binary $2026=11111101010_2$, with digits $n_0,\dots,n_{10}=0,1,0,1,0,1,1,1,1,1,1$. In {{ref:borrow}} with $p=2$, the term for $j$ is nonzero only when $n_j=0$ and $n_{j+1}=1$: $j=0,2,4$. Each gives $1\cdot1\cdot2^7=128$, because the other nine digits include seven ones. The answer is $3\cdot128=\boxed{384}$.`
    },
    "r-order": {
      kind: "practice",
      answer: "500",
      problem: String.raw`Find the least positive $n$ with $7^n\equiv1\pmod{10^5}$.`,
      solution: String.raw`__Modulo $2^5$.__ $7\equiv3\pmod4$ and $s=v_2(48)=4$, so by {{ref:olift2}} the order is $2^{5-4+1}=4$.

__Modulo $5^5$.__ $7\equiv2$ has order $4$ modulo $5$, and $7^4-1=2400=96\cdot25$, so $s=2$. By {{ref:olift}} the order is $4\cdot5^{5-2}=500$.

The order modulo $10^5$ is $\operatorname{lcm}(4,500)=\boxed{500}$.`
    },
    "r-gcd": {
      kind: "practice",
      answer: "13",
      problem: String.raw`For how many positive integers $n\le100$ do $2^n+1$ and $2^{60}+1$ have a common factor greater than $1$?`,
      solution: String.raw`By {{ref:gcdsum}} with $a=2$, the gcd exceeds $1$ exactly when $v_2(n)=v_2(60)=2$, that is $n\equiv4\pmod8$. These are $4,12,\dots,100$: $\boxed{13}$ values.`
    },
    "h-two": {
      kind: "practice",
      answer: "64",
      hints: [String.raw`Two digits means working modulo $4$ and modulo $25$. Section 2 noted what replaces Wilson's theorem modulo a higher power of $p$: what is the product of the numbers prime to $5$ in a block of $25$ consecutive integers?`],
      problem: String.raw`Find the last two nonzero digits of $100!$.`,
      solution: String.raw`Let $z=v_5(100!)=24$ and $N=100!/10^{24}$.

__Modulo $4$.__ $v_2(100!)=97$, so $N=2^{73}\cdot(\text{odd})/5^{24}\equiv0\pmod4$.

__Modulo $25$.__ Write $100!=P\cdot5^{20}\cdot20!$, where $P$ is the product of the numbers up to $100$ prime to $5$. These form four complete blocks modulo $25$, each with product $\equiv-1$, so $P\equiv1$. In the same way $20!=Q\cdot5^4\cdot4!$, where $Q$ is the product of the numbers up to $20$ prime to $5$. The product up to $24$ is $-1$, and $21\cdot22\cdot23\cdot24\equiv(-4)(-3)(-2)(-1)=24\equiv-1$, so $Q\equiv1$. Hence the stripped unit is $100!/5^{24}\equiv1\cdot1\cdot24\equiv-1\pmod{25}$.

__Divide by $2^{24}$.__ The order of $2$ modulo $25$ is $20$, so $2^{-24}\equiv2^{-4}=16^{-1}\equiv11$ (as $16\cdot11=176\equiv1$). So $N\equiv-11\equiv14\pmod{25}$.

__Combine.__ $N\equiv0\pmod4$ and $N\equiv14\pmod{25}$ give $N\equiv64\pmod{100}$. The last two nonzero digits are $\boxed{64}$.`
    },
    "h-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-algebra-and-number-theory-division-1-7",
      answer: "354",
      hints: [String.raw`For each prime $p$, how does $v_p(n)$ compare with $v_p(2021!)$? Which sums over $j$ of terms built from $\lfloor2021/p^j\rfloor$ give the two?`],
      solution: String.raw`__A formula.__ Let $N=2021$ and $q_j=\lfloor N/p^j\rfloor$. Counting each factor $p^j$ of $k$ separately,
$$\begin{aligned}v_p(n)&=\sum_{k\le N}k\,v_p(k)=\sum_{j\ge1}\ \sum_{p^j\mid k\le N}k\\&=\sum_{j\ge1}p^j\frac{q_j(q_j+1)}2,\end{aligned}$$
while $v_p(N!)=\sum_jq_j$. So the ratio $v_p(n)/v_p(N!)$ is the average of the numbers $\frac{p^j(q_j+1)}2$ with weights $q_j$. Here $M_j=p^j(q_j+1)$ is the least multiple of $p^j$ greater than $N$, so $M_j\ge2022$ and every ratio is at least $1011$.

__The day.__ The quotient stays an integer through day $1011$, since every ratio is at least $1011$. On day $1012$ the primes with ratio below $1012$ fail. That needs some $M_j<2024$, that is $p^j\mid2022=2\cdot3\cdot337$ or $p^j\mid2023=7\cdot17^2$. So only $p=2,3,7,17,337$ can fail.

__Check them.__
- $p=337$: $q_1=5$, $M_1=2022$, ratio $1011$. Fails.
- $p=17$: $M_1=M_2=2023$, ratio $1011.5$. Fails.
- $p=7$: $M_1=2023$ with weight $288$, but $M_2=M_3=2058$ with weights $41$ and $5$, ratio $\frac{338646}{334}\approx1013.9$.
- $p=3$: $M_1=2022$ with weight $673$, but $M_2=M_3=M_4=2025$ and $M_5=M_6=2187$, ratio $\frac{1017363}{1005}\approx1012.3$.
- $p=2$: $M_1=2022$ with weight $1010$, but $M_j\ge2024$ after, ratio $\frac{2038090}{2013}\approx1012.5$.

So $b$ has prime factors $17$ and $337$, with sum $\boxed{354}$.`
    },
    "h-aime20": {
      kind: "practice",
      slug: "2020-aime-i-10",
      answer: "407",
      hints: [String.raw`Must every prime of $n$ divide $m$? Which primes can $n$ then contain, given $\gcd(m+n,210)=1$, and what happens if $n$ is squarefree?`],
      solution: String.raw`__The shape of $n$.__ Every prime $p\mid n$ divides $m$, since $n^n\mid m^m$. Then $p\mid m+n$, so $p\notin\{2,3,5,7\}$. If $n$ were squarefree, then $n\mid m$; so some $p^e\parallel n$ has $e\ge2$, and since $n\nmid m$ some prime has $v_p(m)<v_p(n)$. The smallest such $n$ are $11^2=121$ and $13^2=169$.

__A bound on $m$.__ For a prime with $f=v_p(m)<e=v_p(n)$, $n^n\mid m^m$ gives $mf\ge ne$, so $m\ge ne/f>n$. For $n=121$: $v_{11}(m)=1$ and $m\ge242$. Any other $n$ is at least $169$. If its prime with $f<e$ has $e=2$, then $f=1$ and $m\ge2n$, so $m+n\ge3n\ge507$; if $e\ge3$, then $n\ge11^3$. Either way $m+n>407$, the value found next.

__$n=121$.__ $m=11k$ with $11\nmid k$, $m\ge242$, so $k\ge22$, and $m+n=11(k+11)$ must be prime to $210$: $k+11$ is odd and not divisible by $3$, $5$, $7$, so $k$ is even. $k=22$ gives $33$, $k=24$ gives $35$, $k=26$ gives $37$. So $m=286=2\cdot11\cdot13$, and $286^{286}$ has $11^{286}$, enough for $121^{121}=11^{242}$.

The least sum is $286+121=\boxed{407}$.`
    },
    "h-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-number-theory-10",
      answer: "82",
      hints: [String.raw`How is $k!(n-k)!$ related to $\binom nk$? What does the gcd over $k$ then become, in terms of the entries of row $n$?`],
      solution: String.raw`__The lcm of a row.__ $g(n)=n!/\ell_n$, where $\ell_n=\operatorname{lcm}_k\binom nk$. By {{ref:maxcarry}},
$$\begin{aligned}v_p(\ell_n)&=\left\lfloor\log_p(n+1)\right\rfloor-v_p(n+1)\\&=v_p\left(L_{n+1}\right)-v_p(n+1),\end{aligned}$$
where $L_m=\operatorname{lcm}(1,\dots,m)$, since $\lfloor\log_p(n+1)\rfloor$ is the exponent of the highest power of $p$ up to $n+1$. So $\ell_n=L_{n+1}/(n+1)$ and
$$g(n)=\frac{(n+1)!}{L_{n+1}}.$$

__The condition.__ $g(n)=g(n+1)$ exactly when $L_{n+2}/L_{n+1}=n+2$. The ratio $L_m/L_{m-1}$ is $p$ when $m$ is a power of a prime $p$, and $1$ otherwise. It equals $m$ exactly when $m$ is prime.

__Sum.__ $n+2\in\{3,5,7,11,13,17,19,23\}$ for $n\le25$, so $n\in\{1,3,5,9,11,15,17,21\}$, with sum $\boxed{82}$.`
    },
    "h-smt23": {
      kind: "practice",
      slug: "2023-smt-discrete-9",
      answer: "6",
      hints: [String.raw`Can the number be written as $\left(x^n+y^n\right)/2^n$ with $x$ and $y$ odd integers? For which $n$ is that an integer, and what if $x+y=0$?`],
      solution: String.raw`__Reformulate.__ The number is $\frac{x^n+y^n}{2^n}$ with $x=2a^3-6ab+1$ and $y=2b^3+1$, both odd.

__Even $n$.__ $x^n+y^n\equiv1+1=2\pmod4$, so $n\ge2$ even never works.

__Odd $n$.__ If $x+y=0$, the sum is $0$ for every odd $n$: infinitely many, which is excluded. Otherwise $v_2\left(x^n+y^n\right)=v_2(x+y)$ by the lifting lemma, so the good $n$ are the odd $n\le v_2(x+y)$. At least three means $1,3,5$, so $v_2(x+y)\ge5$.

__Factor.__ $x+y=2\left(a^3+b^3+1-3ab\right)=2(a+b+1)Q$ with
$$\begin{aligned}Q&=a^2+b^2+1-ab-a-b\\&=\tfrac12\left((a-b)^2+(a-1)^2+(b-1)^2\right).\end{aligned}$$
$Q=0$ only for $a=b=1$, the case $x+y=0$. So we need $16\mid(a+b+1)Q$.

__Search.__ $a+b=3$: $a+b+1=4$ and $Q=1$. $a+b=4$: $a+b+1=5$ and $Q\in\{4,1\}$. $a+b=5$: $a+b+1=6$ and $Q\in\{9,3\}$. $a+b=6$ with $(a,b)=(1,5)$: $Q=\frac12(16+0+16)=16$. Then $v_2(x+y)=1+4=5$, and exactly $n=1,3,5$ work. The least value is $\boxed{6}$.`
    },
    "h-aime25": {
      kind: "practice",
      slug: "2025-aime-i-15",
      answer: "735",
      hints: [String.raw`How does $a^3$ modulo $3^7$ depend on $v_3(a)$?`, String.raw`As $a$ runs over the units up to $3^6$, which residues modulo $3^7$ does $a^3$ take, and how often? Once two of the numbers are chosen, how many choices are left for the third?`],
      solution: String.raw`__The cubes.__ The numbers $1,\dots,729$ form a complete residue system modulo $3^6$, and $a^3\bmod3^7$ depends only on $a\bmod3^6$. Sort by $v_3$:
- $v_3(a)=0$ ($486$ numbers): $a^3$ runs once over the $486$ residues $\equiv\pm1\pmod9$, as in {{ref:p-image}}.
- $v_3(a)=1$ ($162$ numbers): $a^3=27w$, where $w=(a/3)^3$ modulo $81$ is one of the $18$ residues $\pm1$ modulo $9$, each for $9$ values of $a$.
- $v_3(a)=2$ ($54$ numbers): $a^3\equiv\pm3^6$, with the sign of $a/9$ modulo $3$, $27$ of each.
- $v_3(a)\ge3$ ($27$ numbers): $a^3\equiv0$.

__Count by the smallest valuation.__
- All three $v_3\ge3$: $27^3=19683$.
- A unit is present. One unit alone gives a sum $\equiv\pm1\pmod9$; three units give $\pm1$ or $\pm3$ modulo $9$. With exactly two units, choose the place of the nonunit ($3$ ways), the nonunit ($243$) and one unit ($486$); then $b^3\equiv-a^3-c^3$, which is $\mp1$ modulo $9$, fixes the other unit uniquely. That gives $3\cdot243\cdot486=354294$.
- Smallest valuation $1$. Divide by $27$ and work modulo $81$. One or three numbers with $v_3=1$ fail modulo $9$, as before. With exactly two, the third has $v_3\ge2$ and contributes $0$ or $\pm27$; given the first ($162$ ways) and the third ($81$ ways), the class of $w$ for the second is fixed, and $9$ numbers have it. That gives $3\cdot162\cdot81\cdot9=354294$.
- Smallest valuation $2$. The cubes are $\pm3^6$ or $0$, and the signs of the $v_3=2$ terms must add up to a multiple of $3$. Two of them with opposite signs and one with $v_3\ge3$: $3\cdot2\cdot27\cdot27\cdot27=118098$. Three with equal signs: $2\cdot27^3=39366$.

__Total.__ $N=19683+354294+354294+118098+39366=885735$, and the remainder is $\boxed{735}$.`
    },
    "h-pumac21": {
      kind: "practice",
      slug: "2021-pumac-division-a-number-theory-8",
      answer: "35",
      hints: [String.raw`Does each term divide the next? For an odd prime $p$ dividing $2^x+1$ and an odd $u$, how does $v_p\left(2^{xu}+1\right)$ compare with $v_p\left(2^x+1\right)$?`, String.raw`If $p$ first divides $a_k$, how does $v_p(a_j)$ grow with $j$? Which prime of $a_3$ divides the sequence earliest?`],
      solution: String.raw`__A chain.__ Every $a_i$ is odd. Put $a_{-1}=1$, so that $a_0=2^{a_{-1}}+1$ as well. If $a_{i-1}\mid a_i$ with odd quotient $u$, then $a_i=2^{a_{i-1}}+1$ divides $\left(2^{a_{i-1}}\right)^u+1=a_{i+1}$. So $a_{-1}\mid a_0\mid a_1\mid\cdots$.

__Valuations.__ Let $p$ be a prime, $k\ge0$ the first index with $p\mid a_k$, and $c=v_p(a_k)$. For $j>k$, $a_j=\left(2^{a_{k-1}}\right)^u+1$ with odd $u=a_{j-1}/a_{k-1}$, and $p\mid2^{a_{k-1}}+1$. The lifting lemma with $b=-1$ gives
$$v_p(a_j)=c+v_p(u)=c+v_p(a_{j-1}),$$
since $p\nmid a_{k-1}$. By induction $v_p(a_j)=(j-k+1)c$. For $p=3$: $k=0$, $c=1$, so $v_3(a_j)=j+1$.

__The first index.__ $a_3^3\mid a_m$ needs, for each prime $p\mid a_3$ (so $k\le3$), $(m-k+1)c\ge3(4-k)c$, that is $m\ge11-2k$. The prime $3$ has $k=0$ and forces $m\ge11$; every other prime is satisfied by then. So $m=11$.

__The second.__ $a_{11}^3\mid a_{m'}$ needs $m'-k+1\ge3(12-k)$, that is $m'\ge35-2k$, for every prime of $a_{11}$. Again $p=3$ decides: $m'=\boxed{35}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-gcd", "r-order", "r-last", "r-row", "r-arml12", "r-ahsme98", "r-amc10"] },
  challenge: { title: "Challenge Problems", items: ["h-two", "h-cmimc21", "h-aime20", "h-cmimc17", "h-smt23", "h-aime25", "h-pumac21"] }
};
