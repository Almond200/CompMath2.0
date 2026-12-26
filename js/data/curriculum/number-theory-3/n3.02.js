// Number Theory III · curriculum/packets/N3.2.md and tools/curriculum/verify/n3_02.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.2"] = {
  title: "Orders, Power Towers and Periodic Residues",
  opening: {
    body: String.raw`The last two digits of $2^n$ are the residue of $2^n$ modulo $100$. Euler's theorem does not apply, because $2$ is not a unit modulo $100$, but the residues still settle into a cycle. From $n=2$ on, $2^{n+20}\equiv2^n\pmod{100}$: both sides are divisible by $4$, and modulo $25$ the order of $2$ is $20$. A calculator uses this to save work. To find the last two digits of $2^n$, it replaces $n$ by its remainder $r$ on division by $20$ and returns the last two digits of $2^{r+20}$.

{{item:c-open}}

The calculator adds $20$ to the remainder for a reason. Returning the last two digits of $2^r$ itself would be wrong whenever $r$ is $0$ or $1$ and $n\ge20$: for instance $2^{20}=1048576$ ends in $76$, not in $01$. The cycle starts at $n=2$, so a reduced exponent must still be at least $2$. The first collision is between $2^1=02$ and $2^{21}=2097152$, which ends in $52$. From $n=2$ on every replacement is safe.

This chapter is about such cycles: where they begin, how long they are, and how to use them when the exponent is itself a power. Number Theory II proved that the powers of any integer are eventually periodic modulo $m$ (N2.2.4), defined the order of a unit and tested it (N2.2.3, N2.3.2), and used primitive roots, Wilson's theorem and the product of all units (N2.3). Section 1 finds the exact start and the exact length of the cycle of $a^n$ modulo $m$, and when a power can be $-1$. Section 2 computes towers such as $2^{3^{4^5}}$ modulo $1000$. Section 3 samples a periodic sequence at every $d$th term and reads one digit of it. Section 4 counts the solutions of $x^k\equiv c$ in a modulus with a generator, and Section 5 multiplies all the units. Section 6 (optional) finds one exponent that sends every unit to $1$.

### What you need

The chapter builds on Chapters N2.2 and N2.3 throughout: the order and its divisibility property (N2.2.3), the eventual periodicity of powers (N2.2.4), Euler's theorem (N2.2.5), the order of a power (N2.3.2), primitive roots and indices (N2.3.3–4) and the product of all units (N2.3.5). Section 3 uses the decimal delay (N2.10.1), and Sections 1 and 5 use the counts of roots of $x^2\equiv1$ from Section N2.1.6 and Chapter N3.1.

- If $\operatorname{ord}_m(a)=d$, then $a^k\equiv1$ exactly when $d\mid k$, and $d\mid\varphi(m)$ (N2.2.3, N2.2.5).
- $\operatorname{ord}_m\!\left(a^k\right)=d/\gcd(d,k)$ (N2.3.2).
- Modulo a prime $p$ there is a primitive root $g$, and every unit is $g^t$ for exactly one $t$ modulo $p-1$ (N2.3.3–4).
- The congruence $x^2\equiv1$ has $2$ roots modulo an odd prime power, $1$, $2$ and $4$ roots modulo $2$, $4$ and $2^e$ with $e\ge3$, and the counts multiply over the prime powers of $m$ (N2.1.6).
- Wilson's theorem: $(p-1)!\equiv-1\pmod p$ (N2.3.1).`
  },
  sections: {
    "N3.2.1": {
      body: String.raw`### Onset and period

Let $m\ge2$ and let $a$ be any integer. The residues of $a^0,a^1,a^2,\dots$ modulo $m$ repeat from some point on (N2.2.4). The __onset__ is the least $s\ge0$ for which some $t\ge1$ has
$$a^{n+t}\equiv a^n\pmod m\quad\text{for every }n\ge s,$$
and the __period__ is the least such $t$. For a unit the onset is $0$ and the period is the order. For a base that shares a factor with $m$, Number Theory II split the modulus into a part where the powers become $0$ and a part where they cycle. Here we prove that this split gives the onset and the period exactly, not just some tail and some period.

:::theorem eventual | Onset and period of the powers of $a$
Let $m\ge2$ and write $m=m_0m_1$, where $m_0$ is the product of the prime powers $p^e\parallel m$ with $p\mid a$, and $\gcd(m_1,a)=1$. For each $p^e\parallel m_0$ let $s_p=\lceil e/v_p(a)\rceil$, the least $n$ with $p^e\mid a^n$. Then the onset of $a^n$ modulo $m$ is $s=\max_p s_p$, and the period is $t=\operatorname{ord}_{m_1}(a)$. An empty part counts as $1$: if $m_0=1$ then $s=0$, and if $m_1=1$ then $t=1$.
:::

__Proof.__ By the Chinese remainder theorem, $a^{n+t'}\equiv a^n\pmod m$ exactly when it holds modulo $m_1$ and modulo each $p^e\parallel m_0$.

Modulo $m_1$, $a$ is a unit, so canceling $a^n$ shows that the relation holds for one $n$ exactly when $a^{t'}\equiv1$, that is, when $t\mid t'$. Modulo $p^e\parallel m_0$, $a^n\equiv0$ for $n\ge s_p$, and $a^n\not\equiv0$ for $n<s_p$.

So $a^{n+t}\equiv a^n$ for every $n\ge s$: both sides are $0$ modulo $m_0$, and they agree modulo $m_1$. No smaller $t'$ works, even for a single $n$, since $t\mid t'$ is needed modulo $m_1$. And no smaller onset works. If $s\ge1$, choose $p$ with $s_p=s$; at $n=s-1$ the left side $a^{s-1+t'}$ is $0$ modulo $p^e$ (its exponent is at least $s$), but $a^{s-1}$ is not. $\square$

Two consequences are used all the time. The onset is at most the largest exponent $e$ in $m$, so it is small, but a reduced exponent must stay at least $s$. And the period is the order modulo $m_1$. It divides $\varphi(m_1)$, which can be much smaller than $\varphi(m)$, but $a^{\varphi(m)}$ itself need not be $1$ when $a$ is not a unit.

{{item:e-320}}

{{fig:rho}}

{{item:c-onset}}

### Testing an order

Number Theory II tested a primitive root by checking one power for each prime factor of $p-1$ (N2.3.3). The same test certifies any order.

:::theorem exact | Testing an exact order
Let $a$ be a unit modulo $m$ and $d\ge1$. Then $\operatorname{ord}_m(a)=d$ if and only if $a^d\equiv1$ and $a^{d/q}\not\equiv1$ for every prime $q\mid d$.
:::

__Proof.__ If the order is $d$, no smaller positive exponent gives $1$. Conversely, the order $t$ divides $d$ (N2.2.3). If $t<d$, then $d/t$ has a prime factor $q$, and $t\mid d/q$, so $a^{d/q}\equiv1$. $\square$

So an order $d=2^2\cdot5^2$ is certified by three powers, $a^{100}$, $a^{50}$ and $a^{20}$, not by checking all nine divisors of $100$.

{{item:e-exact}}

### When a power is $-1$

:::theorem minus | When a power is $-1$
Let $m\ge3$ and let $a$ be a unit of order $d$ modulo $m$. If $a^n\equiv-1\pmod m$, then $d$ is even and $n\equiv d/2\pmod d$. If moreover $\pm1$ are the only roots of $x^2\equiv1$ modulo $m$ (for instance if $m$ is prime), then conversely $a^n\equiv-1$ for every $n\equiv d/2\pmod d$.
:::

__Proof.__ If $a^n\equiv-1$, then $a^{2n}\equiv1$, so $d\mid2n$, while $d\nmid n$ because $-1\not\equiv1$ for $m\ge3$. If $d$ were odd, $d\mid2n$ would give $d\mid n$. So $d$ is even, $d/2$ divides $n$, and the quotient $n/(d/2)$ is odd: $n\equiv d/2\pmod d$. For the converse, $b=a^{d/2}$ has $b^2\equiv1$ and $b\not\equiv1$, so $b\equiv-1$ by the hypothesis on $m$, and $a^{d/2+kd}\equiv b\equiv-1$. $\square$

The useful form is about an odd prime $p$ that divides $a^n+1$: the order of $a$ modulo $p$ is even, and $v_2(n)=v_2(d)-1$ exactly. If $p$ also divides $a^k-1$, then $d\mid k$, so $v_2(k)\ge v_2(d)>v_2(n)$.

{{item:e-aime21}}

{{item:c-minus}}

### Practice

{{item:p-period}}

{{item:p-pumac11}}

{{item:p-cmimc19}}

{{item:p-amc26}}

{{item:p-aime01}}

{{item:p-aime04}}

{{item:p-own-never}}

{{item:p-cmimc20}}`
    },
    "N3.2.2": {
      body: String.raw`A __power tower__ $b_1^{b_2^{\cdot^{\cdot^{b_k}}}}$ is read from the top: $b_{k-1}^{b_k}$ is the exponent of $b_{k-2}$, and so on. Its exponent is far too large to write down. By {{ref:eventual}}, the residue of $a^E$ modulo $m$ needs only two facts about $E$: its residue modulo the period $t$, and whether $E$ is at least the onset $s$.

:::theorem tower | Reducing an exponent
Let $s$ and $t$ be the onset and period of $a^n$ modulo $m$. If $E\ge s$, $E'\ge s$ and $E\equiv E'\pmod t$, then $a^E\equiv a^{E'}\pmod m$. In particular, if $E\ge s$, then $a^E\equiv a^{E^*}$, where $E^*$ is the unique integer with $s\le E^*<s+t$ and $E^*\equiv E\pmod t$. If $E<s$, then $E$ itself is needed.
:::

__Proof.__ Say $E'=E+kt$ with $k\ge0$. Each of the $k$ steps $a^{E+jt}\to a^{E+(j+1)t}$ starts from an exponent at least $s$, so it does not change the residue. $\square$

### The recursion

To find $b_1^{E}$ modulo $m$, where $E$ is the tower on $b_2,\dots,b_k$:

1. Find the onset $s$ and the period $t$ of $b_1^n$ modulo $m$.
2. Find $E$ modulo $t$: the same problem, with the shorter tower $E$ and the modulus $t$.
3. Decide whether $E\ge s$, and replace $E$ by $E^*$.

Step 3 is a size question, and it is easy because $s$ is small: $s$ is at most the largest exponent in $m$, so $s\le\log_2m$. If $E$ has at least two entries, all at least $2$, then $E\ge b_{k-1}^{b_k}\ge4$, and each further level makes it far larger; when that does not settle $E\ge s$, a direct multiplication does. So the recursion carries a pair for $E$: its residue modulo $t$ and its size capped at $s$, that is $\min(E,s)$.

The recursion stops. Each call removes the bottom of the tower, so the height falls by $1$. The modulus falls too, since $t\le\varphi(m_1)<m$ when $m_1\ge2$, and $t=1<m$ otherwise. Once the modulus is $1$, every residue is $0$ and only the size is needed.

Three special cases need care.

- __Base $1$.__ $1^E=1$ whatever $E$ is: the onset is $0$ and the period $1$, and nothing about $E$ is needed.
- __A base divisible by $m$.__ Then $s=1$ and $t=1$: $a^E\equiv0$ for every $E\ge1$.
- __A zero reduced residue.__ If $E\equiv0\pmod t$ and $s\ge1$, the representative is not $0$ but the multiple of $t$ in $[s,s+t)$. Using $a^0=1$ there is the mistake that the opening's calculator avoids by adding $20$.

{{item:e-ladder}}

{{fig:ladder}}

{{item:e-amc25}}

{{item:e-smt21}}

{{item:c-tower}}

### Practice

{{item:p-tower3}}

{{item:p-amc08}}

{{item:p-pumac12}}`
    },
    "N3.2.3": {
      body: String.raw`### Sampling a periodic sequence

Let $(x_n)_{n\ge0}$ be eventually periodic with onset $s$ and period $t$. An observer records only every $d$th term, starting at index $c$: $y_j=x_{c+dj}$ for $j\ge0$. The record is again eventually periodic, and its onset and period come from an index congruence.

:::theorem decimate | Sampling every $d$th term
Let $g=\gcd(t,d)$ and $j_0=\max\!\left(0,\lceil(s-c)/d\rceil\right)$. Then $y_{j+t/g}=y_j$ for every $j\ge j_0$, so the record has onset at most $j_0$ and a period dividing $t/g$. For the powers $x_n=a^n\bmod m$ both are exact: the onset is $j_0$ and the period is $t/g$.
:::

__Proof.__ The indices of $y_{j+t/g}$ and $y_j$ differ by $dt/g$, a multiple of $t$, so the two terms agree once $c+dj\ge s$, that is, once $j\ge j_0$. The least period of the record divides $t/g$, because two periods $u<v$ that hold from some point on give the period $v-u$, so the least one divides every other, as in the Euclidean algorithm.

For powers, split $m=m_0m_1$ as in {{ref:eventual}}. Modulo $m_1$, $y_{j+k}\equiv y_j$ means $a^{c+dj}\left(a^{dk}-1\right)\equiv0$, so $a^{dk}\equiv1$, so $t\mid dk$, which is exactly $t/g\mid k$. Modulo a prime power $p^e$ with $s_p=s$, the term $y_j$ is $0$ exactly when $c+dj\ge s$. So a term recorded before index $s$ equals no term recorded after it, and the onset is exactly $j_0$. $\square$

{{item:e-56}}

{{fig:strip}}

### Reading one digit

A record of the whole state $x_n$ repeats with the full period. One digit of it, or its residue modulo a divisor of the modulus, repeats with the same period or with a divisor of it. The last two digits of $2^n$ repeat with period $20$ from $n=2$ on. The last digit is $2^n$ modulo $10$, whose onset is $1$ and whose period is $\operatorname{ord}_5(2)=4$. So a period found for the state is safe to use for a digit, but it may not be the least one. To find the period of a digit, find the residue that determines the digit, then test the divisors of its period.

{{item:e-aime17}}

### Decimals as records of powers

The digits of a fraction are another record of powers. If $a/q$ is in lowest terms and $q=2^\alpha5^\beta q'$ with $\gcd(q',10)=1$, the decimal of $a/q$ has $\max(\alpha,\beta)$ digits before its repeating block, and the block has $\operatorname{ord}_{q'}(10)$ digits (N2.10.1). In the language of this chapter, the state after $k$ digits is the remainder $a\cdot10^k\bmod q$, and the onset and period of $10^k$ modulo $q$ from {{ref:eventual}} are exactly the delay and the length of the block. A far digit, or a sum of digits, is a question about this record.

{{item:c-decimal}}

### Practice

{{item:p-stride}}

{{item:p-decimal}}

{{item:p-hmmt11}}

{{item:p-hmmt01}}

{{item:p-amc16}}

{{item:p-smt22}}

{{item:p-hmmt16}}`
    },
    "N3.2.4": {
      body: String.raw`### Generators

A unit $g$ modulo $m$ is a __generator__, or primitive root, if its powers $g^0,g^1,g^2,\dots$ run through every unit before they return to $1$: its order is $\varphi(m)$. Listing powers until they cover the units is a complete test, and {{ref:exact}} shortens it to one power for each prime factor of $\varphi(m)$. Every prime has a generator (N2.3.3). We also use, as a stated result whose proof is outside this book, that there is a generator modulo every odd prime power $p^e$ and modulo every $2p^e$. Section 6 shows that $1$, $2$, $4$ and these are the only moduli with a generator.

With a generator $g$ and $n=\varphi(m)$, every unit is $g^u$ for exactly one $u$ modulo $n$, and multiplying units adds their exponents modulo $n$. A question about powers of units becomes a linear congruence in the exponents.

:::theorem image | Power maps with a generator
Let $g$ be a generator modulo $m$, $n=\varphi(m)$, $k\ge1$ and $e=\gcd(n,k)$. On the units, the map $x\mapsto x^k$ takes exactly $n/e$ values, and each value is taken by exactly $e$ units. A unit $c$ is a value exactly when $c^{n/e}\equiv1$.
:::

__Proof.__ With $x=g^u$ and $c=g^v$, the equation $x^k\equiv c$ says $ku\equiv v\pmod n$. This has exactly $e$ solutions $u$ when $e\mid v$, and none otherwise (N2.1.2). So the values are the $g^v$ with $e\mid v$, which are $n/e$ units, each taken $e$ times. And $c^{n/e}=g^{vn/e}\equiv1$ exactly when $n\mid vn/e$, that is, when $e\mid v$. $\square$

For a prime modulus this is the count of $k$th roots in Section N2.3.4. The new points are that any modulus with a generator behaves the same way, and that the test $c^{n/e}\equiv1$ needs no index.

{{item:e-power}}

{{item:c-image}}

### Two conditions on one unknown

Two conditions $x^a\equiv1$ and $x^b\equiv1$ hold together exactly when $x^{\gcd(a,b)}\equiv1$, in any modulus: both say that the order of $x$ divides $a$ and $b$. With a generator the number of such units is $\gcd(n,a,b)$, by {{ref:image}}. Conditions with other right sides become two linear congruences $au\equiv v$, $bu\equiv w$ in the exponent $u$ modulo $n$, which are merged as in Chapter N3.1.

Without a generator the counts change. Modulo $15$ there are $8$ units, and every one of them satisfies $x^4\equiv1$, since $x^2\equiv1\pmod3$ and $x^4\equiv1\pmod5$. That is $8$ solutions, while a modulus with a generator and $8$ units would have $\gcd(8,4)=4$. The safe method splits the modulus into prime powers, counts with a generator in each, and multiplies the counts.

{{item:e-lehigh}}

### Practice

{{item:p-image}}

{{item:p-intersect}}

{{item:p-composite}}

{{item:p-pumac25}}`
    },
    "N3.2.5": {
      body: String.raw`### Pairing the units

Pair each unit with its inverse. A unit whose inverse is a different unit contributes $u\cdot u^{-1}=1$ to the product of all units, so that product is the product of the self-inverse units, the roots of $x^2\equiv1$. Number Theory II showed that the product is $-1$ when there are exactly two roots and $1$ otherwise (N2.3.5). Here the same answer is derived one prime power at a time, which also explains where the extra roots come from.

__The roots modulo $2^k$.__ Let $k\ge3$ and $x$ odd. The neighbors $x-1$ and $x+1$ are consecutive even numbers, so one of them is $2$ modulo $4$, with exactly one factor $2$. If $2^k\mid(x-1)(x+1)$, the other neighbor must carry $2^{k-1}$. So $x\equiv\pm1\pmod{2^{k-1}}$, and modulo $2^k$ the roots are
$$x\equiv1,\quad-1,\quad1+2^{k-1},\quad-1+2^{k-1}.$$
All four work: $\left(\pm1+2^{k-1}\right)^2=1\pm2^k+2^{2k-2}\equiv1$. Modulo $2$ and $4$ there are $1$ and $2$ roots, and modulo an odd prime power only $\pm1$, since $p$ cannot divide both neighbors.

:::theorem crtprod | The product of the units, one factor at a time
Let $P(m)$ be the product of the units modulo $m$, and let $m=m_1m_2$ with $\gcd(m_1,m_2)=1$. Then
$$P(m)\equiv P(m_1)^{\varphi(m_2)}\pmod{m_1}.$$
:::

__Proof.__ By the Chinese remainder theorem the units modulo $m$ correspond to the pairs $(u_1,u_2)$ of a unit modulo $m_1$ and a unit modulo $m_2$. Reducing modulo $m_1$ keeps only $u_1$, and each $u_1$ occurs once for each of the $\varphi(m_2)$ choices of $u_2$. $\square$

For a single prime power the pairing gives $P(p^e)\equiv-1$ for odd $p$ (the roots $\pm1$), $P(4)\equiv-1$, $P(2)=1$, and for $k\ge3$
$$P(2^k)\equiv1\cdot(-1)\cdot\left(2^{2k-2}-1\right)\equiv1.$$
Now let $p^e\parallel m$. By {{ref:crtprod}}, $P(m)\equiv P(p^e)^{\varphi(m/p^e)}\pmod{p^e}$, and $\varphi(m/p^e)$ is even unless $m/p^e$ is $1$ or $2$. So $P(m)\equiv1$ modulo every prime power of $m$ (and so $P(m)\equiv1$), except when $m$ is $4$, $p^e$ or $2p^e$. In those cases $P(m)\equiv-1$ modulo $p^e$ (or $4$), and modulo $2$ every unit is $1\equiv-1$, so $P(m)\equiv-1$.

{{item:e-prod}}

{{item:c-prod}}

### Factorials contain nonunits

A factorial is not a product of units. For a composite $m\ne4$, the product $(m-1)!$ of all nonzero residues is $0$ modulo $m$. Write $m=ab$ with $1<a\le b<m$. If $a<b$, both $a$ and $b$ are factors of $(m-1)!$. If $a=b$, then $a>2$, so both $a$ and $2a<a^2=m$ are factors, and $a\cdot2a=2m$. For a prime, a factorial that stops short of $p-1$ is reduced with Wilson's theorem. The factors $p-k,\dots,p-1$ are $-k,\dots,-1$, so $(p-1)!=(p-1-k)!\,(-1)^kk!$, and
$$(p-1-k)!\;k!\equiv(-1)^{k+1}\pmod p.$$

{{item:c-fact}}

{{item:e-hmmt16}}

### Practice

{{item:p-fact}}

{{item:p-prod2}}

{{item:p-hmmt18}}

{{item:p-cmimc16}}`
    },
    "N3.2.6": {
      body: String.raw`### One exponent for every unit

Euler's theorem gives one exponent, $\varphi(m)$, that sends every unit to $1$. The least such exponent is the __Carmichael exponent__ $\lambda(m)$: the least $L\ge1$ with $a^L\equiv1\pmod m$ for every unit $a$. Since $a^L\equiv1$ exactly when the order of $a$ divides $L$, $\lambda(m)$ is the least common multiple of the orders of all the units. Every order divides it, and it divides $\varphi(m)$.

:::theorem lambda | The Carmichael exponent
(i) $\lambda(m)=\operatorname{lcm}\{\lambda(p^e):p^e\parallel m\}$.
(ii) For an odd prime power, $\lambda(p^e)=\varphi(p^e)=p^{e-1}(p-1)$.
(iii) $\lambda(2)=1$, $\lambda(4)=2$, and $\lambda(2^k)=2^{k-2}$ for $k\ge3$, where $5$ has order exactly $2^{k-2}$.
(iv) Some unit has order exactly $\lambda(m)$.
:::

__Proof.__ (i) $a^L\equiv1\pmod m$ exactly when it holds modulo each $p^e\parallel m$, and the units modulo $m$ reduce to all the units modulo $p^e$. So $L$ works for $m$ exactly when $\lambda(p^e)\mid L$ for every $p^e$.

(ii) A generator modulo $p^e$ has order $\varphi(p^e)$, and every order divides $\varphi(p^e)$.

(iii) Modulo $2$ the only unit is $1$, and modulo $4$ the unit $3$ has order $2$. For $k\ge3$, every odd $a$ has $a^{2^{k-2}}\equiv1\pmod{2^k}$, by successive squaring. For $k=3$, odd squares are $1$ modulo $8$. If $a^{2^{k-2}}=1+2^ku$, then
$$a^{2^{k-1}}=1+2^{k+1}u+2^{2k}u^2\equiv1\pmod{2^{k+1}}.$$
For sharpness, $5^{2^{k-3}}=1+2^{k-1}w$ with $w$ odd, for every $k\ge3$. For $k=3$, $5=1+4$. Squaring gives $1+2^kw+2^{2k-2}w^2$, and $2k-2\ge k+1$, so $5^{2^{k-2}}\equiv1+2^kw\pmod{2^{k+1}}$ with $w$ odd, which is the claim for $k+1$. So $5^{2^{k-3}}\not\equiv1\pmod{2^k}$, and by {{ref:exact}} the order of $5$ is $2^{k-2}$.

(iv) For each $p^e\parallel m$ choose a unit of order $\lambda(p^e)$: a generator, or $5$, $3$ or $1$ for a power of $2$. Combine them by the Chinese remainder theorem. The order of the result is the least common multiple of its orders modulo the $p^e$, which is $\lambda(m)$. $\square$

Since $\lambda(m)$ is the order of some unit, a generator exists exactly when $\lambda(m)=\varphi(m)$. That fails for $2^k$ with $k\ge3$. It also fails whenever $m$ has two prime power factors with even $\varphi$ (two odd primes, or an odd prime and $4$), because the lcm of two even numbers is at most half their product. So $1$, $2$, $4$, $p^e$ and $2p^e$ are the only moduli with a generator.

{{item:e-five}}

{{item:c-lambda}}

### Towers with one exponent

For every integer $a$, unit or not, and every $n\ge e_{\max}$, the largest exponent in $m$,
$$a^{n+\lambda(m)}\equiv a^n\pmod m.$$
By {{ref:eventual}}, the onset is at most $e_{\max}$, and the period divides $\lambda(m_1)$, which divides $\lambda(m)$. So a tower can be computed with the single pair $\left(\lambda(m),e_{\max}\right)$ for every base, without finding each order. An exponent $E\ge e_{\max}$ is replaced by a residue modulo $\lambda(m)$ that is at least $e_{\max}$. An exponent below $e_{\max}$ is unsaturated, and it is kept exactly, never replaced by its residue. For $1{,}000$ the chain of exponents is $\lambda(1{,}000)=100$, $\lambda(100)=20$, $\lambda(20)=4$, $\lambda(4)=2$, $\lambda(2)=1$.

{{item:e-smt24}}

### Korselt's criterion

:::theorem korselt | When $a^n\equiv a$ for every $a$
Let $n\ge2$. Then $a^n\equiv a\pmod n$ for every integer $a$ if and only if $n$ is squarefree and $(p-1)\mid(n-1)$ for every prime $p\mid n$.
:::

__Proof.__ If $p^2\mid n$, take $a=p$: $p^n\equiv0\pmod{p^2}$, but $p\not\equiv0$. If $n$ is squarefree, the condition holds modulo $n$ exactly when it holds modulo each prime $p\mid n$. For $p\mid a$ both sides are $0$. For the units it says $a^{n-1}\equiv1$ for every unit modulo $p$, that is, $\lambda(p)=p-1$ divides $n-1$. $\square$

A composite $n$ with this property is a __Carmichael number__. The least is $561=3\cdot11\cdot17$: $560$ is divisible by $2$, $10$ and $16$.

{{item:e-smt19}}

### Practice

{{item:p-lambda}}

{{item:p-aime17}}

{{item:r-lambda}}

{{item:h-pumac20}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The powers of $a$ modulo $m$ have onset exactly the largest saturation threshold $\lceil e/v_p(a)\rceil$ over the primes of $m$ that divide $a$, and period exactly the order of $a$ modulo the part of $m$ prime to $a$ ({{ref:eventual}}).
- An order $d$ is certified by $a^d\equiv1$ and one power $a^{d/q}$ for each prime $q\mid d$ ({{ref:exact}}). A power $a^n$ is $-1$ only if the order $d$ is even and $n\equiv d/2\pmod d$ ({{ref:minus}}).
- A tower is computed from the top. Each level carries a residue modulo the next period and the size of the exponent capped at the onset ({{ref:tower}}). When the onset is positive, a zero residue is replaced by a multiple of the period that is at least the onset.
- Sampling every $d$th term divides the period by $\gcd(t,d)$ and shifts the onset to $\lceil(s-c)/d\rceil$ ({{ref:decimate}}). One digit of a periodic state may have a smaller period.
- With a generator, $x\mapsto x^k$ on the units has $n/\gcd(n,k)$ values, each taken $\gcd(n,k)$ times ({{ref:image}}). Without one, count prime power by prime power.
- The product of the units modulo $m$ is $-1$ for $m=4$, $p^e$, $2p^e$ and $1$ otherwise, component by component ({{ref:crtprod}}). A factorial with nonunit factors behaves differently.
- The Carmichael exponent $\lambda(m)$ is the lcm of $\lambda(p^e)$, with $\lambda(2^k)=2^{k-2}$ for $k\ge3$ ({{ref:lambda}}), and $a^n\equiv a$ for every $a$ exactly when $n$ is squarefree and $p-1\mid n-1$ ({{ref:korselt}}).

### Signals to look for

- The last digits of a power of a base that shares a factor with $10$: find the onset first.
- An exponent that is itself a power: climb down the tower, carrying the residue and the size.
- "Divides $a^n+1$": the order is even and $n$ is an odd multiple of half of it.
- A sum over $n$ of a function of $a^n$, or of a digit: find the period of the summand, sum one period, and handle the leftover terms.
- Every $d$th term, or a subsequence such as $n=4j$: the period becomes $t/\gcd(t,d)$.
- $x^k\equiv c$ modulo a prime or a prime power: pass to exponents with a generator.
- A product of all units, or a factorial near $p$: Wilson's theorem, the pairing and {{ref:crtprod}}.

### Where this goes next

Chapter N3.3 studies the exact power of a prime in $a^n-1$, which governs how the period grows from $p$ to $p^2$ and beyond. Chapter N3.8 uses periods to describe blocks of digits, and Chapter N3.9 returns to sampled records.

### Reference cards

- [[multiplicative-order]] The order of a unit and the divisibility property.
- [[eulers-theorem]] The exponent $\varphi(m)$ that returns every unit to $1$.
- [[primitive-roots]] Generators and indices.
- [[wilsons-theorem]] Wilson's theorem and the product of the units.
- [[carmichael-function]] The Carmichael exponent.
- [[cycle-hunting]] Finding the cycle of a sequence.
- [[periodic-sequences]] Periodic sequences and their periods.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`For how many positive integers $n$ does the calculator return the wrong last two digits of $2^n$?`,
      solution: String.raw`For $n\ge2$, the exponents $n$ and $r+20$ are both at least $2$ and differ by a multiple of $20$. Both powers are $0$ modulo $4$, and modulo $25$ they agree because $2^{20}\equiv1$. So the answer is right. For $n=1$ the calculator returns the last two digits of $2^{21}=2097152$, namely $52$, instead of $02$. Exactly $\boxed{1}$ value is wrong.`
    },
    "e-320": {
      kind: "example",
      title: String.raw`Onset and period of a nonunit base`,
      problem: String.raw`Find the onset and the period of $12^n$ modulo $320$, and find $12^{2026}\bmod320$.`,
      solution: String.raw`__Split the modulus.__ $320=2^6\cdot5$ and $12=2^2\cdot3$. The prime $2$ divides $12$, so $m_0=64$ and $m_1=5$.

__Onset.__ $v_2(12)=2$, so $64\mid12^n$ exactly when $2n\ge6$: $s=3$.

__Period.__ $12\equiv2\pmod5$, and $2$ has order $4$ modulo $5$, so $t=4$.

__The residues.__ The powers are $1,12,144,128,256,192,64,128,\dots$ ({{ref:fig:rho}}): three terms before the cycle, then a cycle of four. Note that $12^4\equiv256$, not $1$: the period does not send the base to $1$, because $12$ is not a unit.

__The far power.__ $2026\ge3$ and $2026\equiv2\pmod4$, so $12^{2026}\equiv12^6$, the term of the cycle with exponent $\equiv2$. Directly, $12^{2026}\equiv0\pmod{64}$ and $12^{2026}\equiv2^{2026}\equiv2^2=4\pmod5$. The multiple of $64$ that is $4$ modulo $5$ is $\boxed{64}$.`
    },
    "c-onset": {
      kind: "checkpoint",
      answer: "56",
      q: String.raw`Find the onset and the period of $6^n$ modulo $200$, and then find $6^{2026}\bmod200$.`,
      solution: String.raw`$200=2^3\cdot5^2$ and $6=2\cdot3$, so $m_0=8$ with $s=3$, and $m_1=25$. Since $6^5=7{,}776=311\cdot25+1$ and $6\not\equiv1$, the order of $6$ modulo $25$ is $5$, so $t=5$. As $2026\equiv1\pmod5$, $6^{2026}\equiv0\pmod8$ and $\equiv6\pmod{25}$, which gives $\boxed{56}$. The exponent $1$ itself is below the onset: $6^1=6$ is not the answer.`
    },
    "e-exact": {
      kind: "example",
      title: String.raw`Three powers certify an order`,
      problem: String.raw`Show that the order of $3$ modulo $1{,}000$ is $100$.`,
      solution: String.raw`By {{ref:exact}} with $d=100=2^2\cdot5^2$, it is enough to show $3^{100}\equiv1$, $3^{50}\not\equiv1$ and $3^{20}\not\equiv1$. Square repeatedly, keeping three digits:
$$\begin{aligned}3^{10}&=59{,}049\equiv49,\\3^{20}&\equiv49^2=2{,}401\equiv401,\\3^{40}&\equiv401^2=160{,}801\equiv801,\\3^{50}&\equiv801\cdot49=39{,}249\equiv249,\\3^{100}&\equiv249^2=62{,}001\equiv1.\end{aligned}$$
So $3^{100}\equiv1$, while $3^{50}\equiv249$ and $3^{20}\equiv401$. The order is $100$. Euler's theorem only gives $3^{400}\equiv1$, and the other six divisors of $100$ never need checking.`
    },
    "e-aime21": {
      kind: "example",
      slug: "2021-aime-ii-9",
      answer: "295",
      title: String.raw`A common prime of $2^m+1$ and $2^n-1$`,
      solution: String.raw`__A necessary condition.__ Let $p$ be a prime dividing both. It is odd, since both numbers are odd. Let $d$ be the order of $2$ modulo $p$. From $2^n\equiv1$, $d\mid n$. From $2^m\equiv-1$ and {{ref:minus}}, $d$ is even and $m\equiv d/2\pmod d$, so $v_2(m)=v_2(d)-1$. Hence $v_2(n)\ge v_2(d)>v_2(m)$.

__It is also sufficient.__ Suppose $v_2(n)>v_2(m)$, and write $m=2^ku$ with $u$ odd. Since $u$ is odd, $x+1$ divides $x^u+1$; with $x=2^{2^k}$ this gives $2^{2^k}+1\mid2^m+1$. And $2^{2^k}+1$ divides $2^{2^{k+1}}-1$, which divides $2^n-1$ because $2^{k+1}\mid n$. So $2^{2^k}+1\ge3$ is a common divisor.

__Count.__ Among $1,\dots,30$ the numbers with $v_2=0,1,2,3,4$ number $15,8,4,2,1$. The pairs with $v_2(n)>v_2(m)$ number
$$8\cdot15+4\cdot23+2\cdot27+1\cdot29=295.$$
The answer is $\boxed{295}$.`
    },
    "c-minus": {
      kind: "checkpoint",
      answer: "17",
      q: String.raw`For how many integers $n$ with $1\le n\le100$ is $3^n+1$ divisible by $7$?`,
      solution: String.raw`The powers of $3$ modulo $7$ are $3,2,6,4,5,1$, so the order is $6$. By {{ref:minus}} (with $7$ prime), $3^n\equiv-1$ exactly when $n\equiv3\pmod6$: $n=3,9,\dots,99$, which is $\boxed{17}$ values.`
    },
    "p-period": {
      kind: "practice",
      answer: "1376",
      problem: String.raw`Find the onset and the period of $18^n$ modulo $1{,}400$, and then find $18^{1000}\bmod1{,}400$.`,
      solution: String.raw`$1{,}400=2^3\cdot5^2\cdot7$ and $18=2\cdot3^2$, so $m_0=8$ with $s=3$, and $m_1=175$. Modulo $25$, $18^2=324\equiv-1$, so the order is $4$. Modulo $7$, $18\equiv4$ and $4^3=64\equiv1$, so the order is $3$. Hence $t=\operatorname{lcm}(4,3)=12$. As $1{,}000\ge3$ and $1{,}000\equiv4\pmod{12}$,
$$18^{1000}\equiv18^4=104{,}976\equiv\boxed{1{,}376}.$$
Check: $1{,}376\equiv0\pmod8$, $\equiv1\pmod{25}$ and $\equiv4\pmod7$.`
    },
    "p-amc26": {
      kind: "practice",
      slug: "2026-amc-12b-23",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`$R(N,2^k)$ is the number formed by the last $k$ binary digits of $N$, and it is at least $2^{k-1}$ exactly when the $k$th binary digit from the right is $1$. So the conditions say that the last $200$ binary digits of $N$ are all $1$, and the least such $N$ is $2^{200}-1$.

For $2^{200}$ modulo $1000=8\cdot125$, the onset is $3$ and the period is the order of $2$ modulo $125$, which divides $100$. So $2^{200}\equiv0\pmod8$ and $2^{200}\equiv1\pmod{125}$, which gives $2^{200}\equiv376$. The last three digits of $N$ are $375$: $\boxed{\textbf{(C)}}$.`
    },
    "p-pumac11": {
      kind: "practice",
      slug: "2011-pumac-division-a-number-theory-3",
      answer: "3",
      solution: String.raw`Modulo $43$: $7^2=49\equiv6$ and $7^3\equiv42\equiv-1$, so $7$ has order $6$; and $6^3=216=5\cdot43+1$, so $6$ has order $3$. So $7^p-6^p+2$ modulo $43$ depends only on $p\bmod6$.

For $p=2$: $49-36+2=15$. For $p=3$: $-1-1+2=0$, so $p=3$ works. Every prime $p>3$ is $1$ or $5$ modulo $6$. For $p\equiv1$: $7-6+2=3$. For $p\equiv5$: $7^5\equiv-6\equiv37$ and $6^5\equiv6^2=36$, giving $37-36+2=3$. So $p=3$ is the only prime, and the sum is $\boxed{3}$.`
    },
    "p-aime04": {
      kind: "practice",
      slug: "2004-aime-ii-10",
      answer: "913",
      hints: [String.raw`Which numbers have exactly two $1$'s in binary, and which factor of such a number decides whether $9$ divides it?`],
      solution: String.raw`$\mathcal S$ consists of the numbers $2^j+2^i$ with $0\le i<j\le39$, so it has $\binom{40}2=780$ elements. Since $2^j+2^i=2^i\left(2^d+1\right)$ with $d=j-i$, divisibility by $9$ means $2^d\equiv-1\pmod9$. The powers of $2$ modulo $9$ are $2,4,8,7,5,1$, so the order is $6$. By {{ref:minus}} ($9$ is an odd prime power, whose only square roots of $1$ are $\pm1$), $2^d\equiv-1$ exactly when $d\equiv3\pmod6$.

For each such $d\le39$ there are $40-d$ pairs:
$$37+31+25+19+13+7+1=133.$$
Since $133=7\cdot19$ and $780=2^2\cdot3\cdot5\cdot13$, the probability $\tfrac{133}{780}$ is in lowest terms, and $p+q=\boxed{913}$.`
    },
    "p-aime01": {
      kind: "practice",
      slug: "2001-aime-ii-10",
      answer: "784",
      solution: String.raw`$10^j-10^i=10^i\left(10^{d}-1\right)$ with $d=j-i$, and $1001=7\cdot11\cdot13$ is coprime to $10$, so the condition is $10^d\equiv1\pmod{1001}$. Since $10^3=1001-1$, $10^3\equiv-1$ modulo $7$, $11$ and $13$. So the order of $10$ is $2$ modulo $11$ (as $10\equiv-1$), and $6$ modulo $7$ and modulo $13$, by {{ref:exact}}: $10^3\equiv-1$ and $10^2=100$ is $2$ modulo $7$ and $9$ modulo $13$. So the order modulo $1001$ is $\operatorname{lcm}(6,2,6)=6$, and the condition is $6\mid d$.

For $d=6k\le99$ there are $100-d$ pairs $(i,j)$, so the count is
$$\sum_{k=1}^{16}(100-6k)=1600-6\cdot136=\boxed{784}.$$`
    },
    "p-own-never": {
      kind: "practice",
      title: "A number that never divides $2^n-1$",
      proof: true,
      hints: [String.raw`Look at the smallest prime factor of $n$.`],
      problem: String.raw`Prove that no integer $n>1$ divides $2^n-1$.`,
      solution: String.raw`Suppose that $n>1$ and $n\mid2^n-1$. Then $n$ is odd. Let $p$ be its smallest prime factor, and let $d$ be the order of $2$ modulo $p$.

Since $p\mid2^n-1$, $d$ divides $n$. By Fermat's little theorem $d$ also divides $p-1$, so $d<p$. But a divisor of $n$ that is greater than $1$ has a prime factor of $n$ in it, so it is at least $p$. So $d=1$, which says $2^1\equiv1\pmod p$, or $p\mid1$. That is impossible. $\square$

The smallest prime is what makes this work: $p-1$ is then too small to share a factor with $n$.`
    },
    "p-cmimc20": {
      kind: "practice",
      slug: "2020-cmimc-algebra-and-number-theory-5",
      answer: "11",
      solution: String.raw`__Odd parts fail.__ If $n=2^ku$ with $u>1$ odd, then $x+y$ divides $x^u+y^u$, so $f(2^k)=2^{2^k}+3^{2^k}$ divides $f(n)$. Since $2^k<n$ and $f(2^k)>1$, $f(n)$ is not coprime to $f(2^k)$.

__Powers of $2$ succeed.__ Let $n=2^k$ and suppose a prime $p$ divides $f(n)$ and $f(j)$ for some $j<n$. As $f(0)=2$ and $f(j)$ is odd for $j\ge1$, $j\ge1$ and $p\ne2,3$. Let $r\equiv2\cdot3^{-1}\pmod p$, so that $p\mid f(j)$ exactly when $r^j\equiv-1$. From $r^{2^k}\equiv-1$, {{ref:minus}} gives that the order $d$ of $r$ is even with $2^k\equiv d/2\pmod d$, so $d=2^{k+1}$. Then $r^j\equiv-1$ needs $j\equiv2^k\pmod{2^{k+1}}$, so $j\ge2^k=n$, a contradiction.

So $n$ works exactly when $n$ is a power of $2$: $n=1,2,4,\dots,1024$, which is $\boxed{11}$ values.`
    },
    "p-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-algebra-and-number-theory-4",
      answer: "360",
      solution: String.raw`$2^n-1$ is odd. The order of $2$ modulo $3$ is $2$ and modulo $9$ is $6$. So $3$ divides the gcd exactly when $2\mid n$ and $3\mid n$, and $9$ never may: if $9\mid n$ then $6\mid n$ too, and $9\mid2^n-1$. So $n=6k$ with $3\nmid k$:
$$n\in\{6,12,24,30,42,48,60,66,78,84,96\}.$$
A prime $p\ge5$ dividing $n$ must not divide $2^n-1$, that is, $\operatorname{ord}_p(2)\nmid n$. The orders are $4$ for $5$, $3$ for $7$, $10$ for $11$ and $12$ for $13$. This removes $42$ and $84$ (as $3\mid n$), and $60$ (as $4\mid60$), and keeps $30$, $66$ and $78$. The answer is
$$6+12+24+30+48+66+78+96=\boxed{360}.$$`
    },
    "e-ladder": {
      kind: "example",
      title: String.raw`Climbing down a tower`,
      problem: String.raw`Find $2^{3^{4^5}}\bmod1{,}000$.`,
      solution: String.raw`__The bottom level.__ $1{,}000=8\cdot125$. For the base $2$ the onset is $3$, and the period is the order of $2$ modulo $125$. That order is $100$, by {{ref:exact}}: $2^{100}\equiv1$ by Euler's theorem, while $2^{20}\equiv76$ and $2^{50}\equiv-1\pmod{125}$. So we need $E=3^{4^5}$ modulo $100$, and whether $E\ge3$. Clearly it is.

__The middle level.__ $3$ is a unit modulo $100$, of order $20$: $3^{10}=59{,}049\equiv49$ and $3^{20}\equiv49^2\equiv1$, while $3^{10}\not\equiv1$ and $3^4=81\not\equiv1$. So we need $4^5$ modulo $20$, and this is small enough to compute: $4^5=1{,}024\equiv4$. Hence $E\equiv3^4=81\pmod{100}$.

__Climb back up__ ({{ref:fig:ladder}}). Since $E\ge3$ and $81\ge3$, {{ref:tower}} gives $2^E\equiv2^{81}\pmod{1{,}000}$. Modulo $125$:
$$\begin{aligned}2^{10}&\equiv24,\quad2^{20}\equiv76,\quad2^{40}\equiv26,\\2^{80}&\equiv51,\quad2^{81}\equiv102.\end{aligned}$$
Modulo $8$ the power is $0$. The number $102+125k$ is divisible by $8$ for $k=2$, so the answer is $\boxed{352}$.`
    },
    "e-amc25": {
      kind: "example",
      slug: "2025-amc-12b-9",
      answer: "C",
      title: String.raw`A residue below the onset`,
      solution: String.raw`__The base modulo $100$.__ $100=4\cdot25$ and $6=2\cdot3$, so the onset is $s=2$ (as $4\mid6^2$) and the period is the order of $6$ modulo $25$. Since $6^5=7776\equiv1\pmod{25}$ and $6\not\equiv1$, that order is $5$.

__The exponent.__ $E=6^6=46656$, so $E\ge2$ and $E\equiv1\pmod5$.

__The representative.__ The residue $1$ is below the onset, so it cannot be used: $6^1=06$ is wrong, since $6^E$ is divisible by $4$. The representative in $[s,s+t)=[2,7)$ with residue $1$ is $6$, so $6^E\equiv6^6=46656\equiv56\pmod{100}$. The tens digit is $5$: $\boxed{\textbf{(C)}}$.`
    },
    "e-smt21": {
      kind: "example",
      slug: "2021-smt-number-theory-8",
      answer: "2",
      title: String.raw`Five towers, three prime factors`,
      solution: String.raw`__Split.__ $2020=4\cdot5\cdot101$. Work modulo each factor and recombine.

__The easy terms.__ $2019\equiv-1$ and its exponent is even, so the second term is $1$. $2021\equiv1$, so the fourth term is $1$. $2020\equiv0$ and its exponent is at least $1$, so the third term is $0$. These hold modulo $2020$ itself.

__The first term, $2018^{2019^{2020}}$.__ $2018\equiv2\pmod4$ and the exponent is at least $2$, so it is $0$ modulo $4$. Modulo $5$, $2018\equiv3$ has order $4$, and $2019^{2020}\equiv(-1)^{2020}=1\pmod4$, so the term is $3$. Modulo $101$, $2018\equiv-2$, whose order divides $100$. The exponent modulo $100$: $19^2=361\equiv61$ and $61^5=(1+60)^5\equiv1+300\equiv1\pmod{100}$, so $19^{10}\equiv1$ and $2019^{2020}\equiv1\pmod{100}$. So the term is $-2\equiv99$.

__The fifth term, $2022^{2021^{2020}}$.__ $2022\equiv2$ modulo $4$, $5$ and $101$. Modulo $4$ it is $0$. Modulo $5$ the order of $2$ is $4$ and $2021^{2020}\equiv1\pmod4$, so the term is $2$. Modulo $101$, the order of $2$ divides $100$, and $21^5=(1+20)^5\equiv1+100\equiv1\pmod{100}$, so $2021^{2020}\equiv1\pmod{100}$ and the term is $2$.

__Add.__
$$\begin{aligned}\bmod4:&\quad0+1+0+1+0=2,\\\bmod5:&\quad3+1+0+1+2\equiv2,\\\bmod101:&\quad99+1+0+1+2\equiv2.\end{aligned}$$
The sum is $\boxed{2}$ modulo $2020$. (Separately the first and fifth terms are $1008$ and $1012$ modulo $2020$.)`
    },
    "c-tower": {
      kind: "checkpoint",
      answer: "43",
      q: String.raw`Find $7^{7^7}\bmod100$.`,
      solution: String.raw`$7$ is a unit modulo $100$ with $7^2=49$ and $7^4=2{,}401\equiv1$, so the order is $4$ and the onset $0$. The exponent $7^7\equiv(-1)^7\equiv3\pmod4$, so $7^{7^7}\equiv7^3=343\equiv\boxed{43}$.`
    },
    "p-pumac12": {
      kind: "practice",
      slug: "2012-pumac-division-a-number-theory-3",
      answer: "75",
      solution: String.raw`Every $x_k$ is odd, and $x_{2011}\ge5$. Modulo $100$:

- If $x_{2012}=5^{x_{2011}}$: the onset of $5^n$ is $2$ and the period is $1$ (as $5\equiv1\pmod4$), so the value is $25$.
- If $x_{2012}=7^{x_{2011}}$: $7$ has order $4$ modulo $100$, so the value depends on $x_{2011}\bmod4$. If $x_{2011}=5^{x_{2010}}$, it is $1$ modulo $4$. If $x_{2011}=7^{x_{2010}}$, it is $(-1)^{x_{2010}}=-1$ modulo $4$, as $x_{2010}$ is odd. So the value is $7^1=07$ or $7^3=343\equiv43$.

All three values occur, and their sum is $25+7+43=\boxed{75}$.`
    },
    "p-amc08": {
      kind: "practice",
      slug: "2008-amc-10a-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The powers of $2$ modulo $10$ have onset $1$ and period $4$: $2,4,8,6,\dots$. Since $2008\equiv0\pmod4$, $2^{2008}$ ends in $6$, and $2008^2$ ends in $4$, so $k$ ends in $0$ and $k^2$ ends in $0$. Also $k=2008^2+2^{2008}\equiv0\pmod4$ and $k\ge1$, so $2^k$ ends in $6$. The units digit of $k^2+2^k$ is $6$: $\boxed{\textbf{(D)}}$.`
    },
    "p-tower3": {
      kind: "practice",
      answer: "387",
      problem: String.raw`Find $3^{3^{3^3}}\bmod1{,}000$.`,
      solution: String.raw`$3$ is a unit modulo $1{,}000$ of order $100$ ({{ref:e-exact}}), so we need $3^{27}$ modulo $100$. Modulo $100$ the order of $3$ is $20$, and $27\equiv7\pmod{20}$, so $3^{27}\equiv3^7=2{,}187\equiv87$. Then
$$\begin{aligned}3^{87}&=3^{80}\cdot3^7,\\3^{80}&\equiv801^2\equiv601,\\3^{87}&\equiv601\cdot187\equiv387,\end{aligned}$$
using $3^{40}\equiv801$ and $3^7\equiv187$. The answer is $\boxed{387}$.`
    },
    "e-56": {
      kind: "example",
      title: String.raw`Two observers of $2^n$ modulo $56$`,
      problem: String.raw`The residues $x_n=2^n\bmod56$, $n\ge0$, are recorded by two observers. The first records $y_j=x_{1+2j}$, the second $z_j=x_{1+3j}$, both for $j\ge0$. Find the onset and the period of each record.`,
      solution: String.raw`__The full sequence.__ $56=8\cdot7$, so by {{ref:eventual}} the onset is $3$ and the period is $\operatorname{ord}_7(2)=3$. The terms are
$$1,\ 2,\ 4,\ 8,\ 16,\ 32,\ 8,\ 16,\ 32,\ \dots$$

__First observer__ ($c=1$, $d=2$). By {{ref:decimate}} the period is $3/\gcd(3,2)=3$ and the onset is $\lceil(3-1)/2\rceil=1$. Indeed the record is $2,\ 8,\ 32,\ 16,\ 8,\ 32,\ 16,\dots$ ({{ref:fig:strip}}).

__Second observer__ ($c=1$, $d=3$). The period is $3/\gcd(3,3)=1$ and the onset is $\lceil2/3\rceil=1$. The record is $2,\ 16,\ 16,\ 16,\dots$: after one term it is constant.

__The components.__ Modulo $8$ the full sequence is $1,2,4,0,0,0,\dots$: it shows the onset and no cycle at all. Modulo $7$ it is $1,2,4,1,2,4,\dots$: it shows the cycle and hides the onset. Only together, by the Chinese remainder theorem, do they give the record modulo $56$. For the second observer, the residue modulo $7$ is $2^{1+3j}\equiv2$ for every $j$, so the component modulo $7$ hides the whole cycle of the full sequence.`
    },
    "e-aime17": {
      kind: "example",
      slug: "2017-aime-i-3",
      answer: "69",
      title: String.raw`The period of one digit`,
      solution: String.raw`__The period.__ $d_n$ is the units digit of $T_n=n(n+1)/2$. The residue of $T_n$ modulo $10$ is determined by $n$ modulo $20$: $T_{n+20}-T_n=20n+210$, which is divisible by $10$. So $(d_n)$ has period dividing $20$.

__One period.__ For $n=1,\dots,20$ the triangular numbers end in
$$\begin{gathered}1,3,6,0,5,1,8,6,5,5,\\6,8,1,5,0,6,3,1,0,0,\end{gathered}$$
with sum $70$.

__The sum.__ $2017=100\cdot20+17$, so the sum is $100\cdot70$ plus the first $17$ digits, which are the period sum minus $d_{18}+d_{19}+d_{20}=1+0+0$:
$$7000+70-1=7069.$$
The remainder modulo $1000$ is $\boxed{69}$.`
    },
    "c-decimal": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`What is the $2026$th digit after the decimal point of $\tfrac1{3700}$?`,
      solution: String.raw`$3700=2^2\cdot5^2\cdot37$, so there are $2$ digits before the block, and the block has $\operatorname{ord}_{37}(10)=3$ digits ($10^3=27\cdot37+1$). Indeed $\tfrac1{3700}=0.00\overline{027}$. Digit $2026$ is digit number $2026-2=2024$ of the repeating part, and $2024\equiv2\pmod3$, so it is the second digit of the block $027$: $\boxed{2}$.`
    },
    "p-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-november-general-4",
      answer: "1",
      solution: String.raw`The powers of $2$ modulo $7$ have period $3$, so each term depends on $T_n=n(n+1)/2$ modulo $3$. Since $T_{n+3}-T_n=3n+6$, that residue has period $3$ in $n$: $T_n\equiv1,0,0$ for $n\equiv1,2,0\pmod3$. The terms are $2,1,1$ in each block of three, summing to $4$. As $2011=3\cdot670+1$, the sum is $670\cdot4+2=2682$, and $2682=7\cdot383+1$. The remainder is $\boxed{1}$.`
    },
    "p-hmmt01": {
      kind: "practice",
      slug: "2001-hmmt-february-algebra-6",
      answer: "0",
      solution: String.raw`For any $x$, the powers $x^k$ modulo $10$ have onset at most $1$ and period dividing $4$. So for $k\ge1$, $x^k\bmod10$ depends only on $x\bmod10$ and $k\bmod4$, and $n^n\bmod10$ has period $20$ in $n$. The units digits of $n^n$ for $n=1,\dots,20$ are
$$\begin{gathered}1,4,7,6,5,6,3,6,9,0,\\1,6,3,6,5,6,7,4,9,0,\end{gathered}$$
with sum $94$. The hundred terms are five periods, so the sum is $5\cdot94=470$, whose last digit is $\boxed{0}$.`
    },
    "p-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-algebra-4",
      answer: "14",
      hints: [String.raw`How far is $\left\lfloor2^i/25\right\rfloor$ from $2^i/25$, and what do those gaps add up to over a period?`],
      solution: String.raw`__Remove the floors.__ With $r_i=2^i\bmod25$,
$$\sum_{i=0}^{2015}\left\lfloor\frac{2^i}{25}\right\rfloor=\frac{2^{2016}-1-R}{25},\quad R=\sum_{i=0}^{2015}r_i.$$
To know this modulo $100$ we need the numerator modulo $2{,}500$.

__The remainders.__ The order of $2$ modulo $25$ is $20=\varphi(25)$, so every block of $20$ consecutive $r_i$ is the list of all $20$ units modulo $25$, which pair as $u,25-u$ and sum to $250$. With $2016=100\cdot20+16$ and $r_0,\dots,r_{15}$ equal to $1,2,4,8,16,7,14,3,6,12,24,23,21,17,9,18$, summing to $185$,
$$R=100\cdot250+185=25{,}185.$$

__The power.__ Modulo $625$ the order of $2$ is $500$, and $2016\equiv16\pmod{500}$, so $2^{2016}\equiv2^{16}=65{,}536\equiv536\pmod{625}$. It is also $0$ modulo $4$, and $536$ is divisible by $4$, so $2^{2016}\equiv536\pmod{2{,}500}$.

__Combine.__ The numerator is $\equiv536-1-25{,}185\equiv350\pmod{2{,}500}$, so the sum is $\equiv350/25=\boxed{14}\pmod{100}$.`
    },
    "p-amc16": {
      kind: "practice",
      slug: "2016-amc-12b-25",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Write $a_n=2^{e_n/19}$. Then $e_0=0$, $e_1=1$ and $e_n=e_{n-1}+2e_{n-2}$, so $e_n=\frac{2^n-(-1)^n}3$. The product $a_1\cdots a_k$ is $2^{S_k/19}$ with
$$S_k=e_1+\dots+e_k=\frac{2^{k+1}-2+[k\text{ odd}]}3,$$
and it is an integer exactly when $19\mid S_k$, that is (as $3$ is a unit), when $2^{k+1}\equiv2-[k\text{ odd}]\pmod{19}$.

The order of $2$ modulo $19$ is $18$: $2^9=512\equiv-1$ and $2^6=64\equiv7$. For even $k$ the condition is $2^k\equiv1$, so $18\mid k$. For odd $k$ it is $2^{k+1}\equiv1$, so $18\mid k+1$. The least $k$ is $17$: $\boxed{\textbf{(A)}}$.`
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-general-24",
      answer: "12",
      solution: String.raw`__Split.__ $2022=2\cdot3\cdot337$. Modulo $2$ the map is $a\mapsto a^2+a\equiv0$. Modulo $3$ it is $a\mapsto a^2+a$, which sends $0\to0$, $1\to2\to0$. So both components are eventually $0$, and the period comes from modulo $337$, where the map is $a\mapsto a^2$.

__Modulo $337$.__ If $a_1\equiv0$, the sequence is $0$. Otherwise $a_n=a_1^{2^{n-1}}$, where $a_1$ has some order $k\mid336=2^4\cdot3\cdot7$. Since $a_1^x\equiv a_1^y$ exactly when $x\equiv y\pmod k$, the sequence $(a_n)$ has the same onset and period as $2^{n-1}$ modulo $k$. Write $k=2^iu$ with $u$ odd. By {{ref:eventual}} the powers of $2$ modulo $k$ have period $\operatorname{ord}_u(2)$.

__The periods.__ $u\in\{1,3,7,21\}$ gives $\operatorname{ord}_u(2)=1,2,3,6$. Modulo the prime $337$ there is a generator, so every divisor $k$ of $336$ is the order of some $a_1$, and all four periods occur. Their sum is $1+2+3+6=\boxed{12}$.`
    },
    "p-stride": {
      kind: "practice",
      answer: "10",
      problem: String.raw`The order of $7$ modulo $1{,}000$ is $20$. How many different residues modulo $1{,}000$ occur among $7^5,7^{11},7^{17},\dots$, the powers $7^{5+6j}$ with $j\ge0$?`,
      solution: String.raw`$7$ is a unit, so the onset is $0$ and the period is $20$ ({{ref:fig:p-stride}}). Sampling with $d=6$ gives period $20/\gcd(20,6)=10$ and onset $0$, by {{ref:decimate}}, and for powers this period is exact. A purely periodic record with least period $10$ takes $10$ different values, since $7^{5+6j}\equiv7^{5+6j'}$ needs $20\mid6(j-j')$, that is $10\mid j-j'$. The answer is $\boxed{10}$.

{{fig:p-stride}}`
    },
    "p-decimal": {
      kind: "practice",
      answer: "587",
      problem: String.raw`Find the sum of the first $100$ digits after the decimal point of $\tfrac7{1480}$.`,
      solution: String.raw`$1480=2^3\cdot5\cdot37$, so there are $3$ digits before the block, and the block has $\operatorname{ord}_{37}(10)=3$ digits. Since $\tfrac7{1480}\cdot1000=\tfrac{175}{37}=4+\tfrac{27}{37}$ and $\tfrac{27}{37}=0.\overline{729}$, the decimal is $0.004\overline{729}$. The first $100$ digits are $0,0,4$ and then $97=3\cdot32+1$ digits of the block: $32$ full blocks and one more $7$. The sum is $4+32\cdot18+7=\boxed{587}$.`
    },
    "e-power": {
      kind: "example",
      title: String.raw`Sixth powers modulo $31$`,
      problem: String.raw`How many units modulo $31$ are sixth powers? How many solutions do $x^6\equiv2$ and $x^6\equiv3\pmod{31}$ have?`,
      solution: String.raw`__The image.__ $31$ is prime, so there is a generator and $n=30$. With $k=6$, $e=\gcd(30,6)=6$, so by {{ref:image}} there are $30/6=5$ sixth powers among the units, each with $6$ sixth roots. They are the units with $c^5\equiv1$. These are $1,2,4,8,16$, since $2^5=32\equiv1$.

__The two equations.__ $2^5\equiv1$, so $2$ is a sixth power and $x^6\equiv2$ has $6$ solutions: $x\equiv2,10,12,19,21,29$. But $3^5=243=7\cdot31+26$, so $3^5\equiv26\not\equiv1$, and $x^6\equiv3$ has no solution.

__Check one.__ $10^2=100\equiv7$ and $7^3=343=11\cdot31+2$, so $10^6\equiv2$.`
    },
    "c-image": {
      kind: "checkpoint",
      answer: "14",
      q: String.raw`How many nonzero residues modulo $43$ are cubes?`,
      solution: String.raw`$n=42$ and $\gcd(42,3)=3$, so by {{ref:image}} the cubes of units are $42/3=\boxed{14}$ residues, each the cube of $3$ units.`
    },
    "e-lehigh": {
      kind: "example",
      slug: "2022-lehigh-math-contest-28",
      answer: "27",
      title: String.raw`A constant sequence of powers`,
      solution: String.raw`__The condition.__ All residues are modulo $13$, and $a,b$ are units. The value $a^n+b^{n+9}$ is the same for all $n\ge1$ exactly when consecutive values agree:
$$a^n(a-1)\equiv-b^{n+9}(b-1)\quad\text{for all }n\ge1.\qquad(*)$$

__The case $a\equiv1$ or $b\equiv1$.__ If $a=1$, then $(*)$ says $b^{n+9}(b-1)\equiv0$, so $b=1$. Likewise $b=1$ forces $a=1$. So $(1,1)$ is one pair.

__Otherwise $a=b$.__ Let $g_n=a^n(a-1)$ and $h_n=b^{n+9}(b-1)$, so $g_n\equiv-h_n$, with $g_{n+1}=ag_n$ and $h_{n+1}=bh_n$. Then $ag_n\equiv-bh_n\equiv bg_n$, and $g_n$ is a unit, so $a=b$. Now $(*)$ reads $a^n(a-1)\left(1+a^9\right)\equiv0$, so $a^9\equiv-1$.

__Solve $a^9\equiv-1$.__ By {{ref:minus}} the order $d$ of $a$ is even with $9\equiv d/2\pmod d$, and $d\mid12$. That leaves $d=2$ ($9\equiv1\pmod2$) and $d=6$ ($9\equiv3\pmod6$), and rules out $d=4$ and $d=12$. The element of order $2$ is $12$. Since $4^3=64\equiv-1$, $4$ has order $6$. Its powers $1,4,3,12,9,10$ are all $\gcd(12,6)=6$ roots of $x^6\equiv1$ ({{ref:image}}), so every unit of order $6$ is among them, and only $4$ and $4^5\equiv10$ have order $6$ (N2.3.2). So $a\in\{4,10,12\}$.

__Sum.__ The pairs are $(1,1),(4,4),(10,10),(12,12)$, and the first coordinates sum to $\boxed{27}$.`
    },
    "p-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-number-theory-4",
      answer: "113",
      solution: String.raw`__Odd $p$.__ There is a generator modulo $p^k$, with $n=p^{k-1}(p-1)$. By {{ref:image}} the number of units with $x^{2^k}\equiv1$ is $\gcd\!\left(2^k,n\right)=2^{\min(k,v)}$ with $v=v_2(p-1)$, and nonunits are never roots. Summing over $k=1,\dots,4$:
- $v=1$ ($p=3,7,11,19,23$): $2+2+2+2=8$ each, $40$ in all;
- $v=2$ ($p=5,13$): $2+4+4+4=14$ each, $28$ in all;
- $v=4$ ($p=17$): $2+4+8+16=30$.

__$p=2$.__ There are $2^{k-1}$ units modulo $2^k$, and $x^{2^{k-1}}\equiv1$ for each by Euler's theorem, so all of them are roots: $1+2+4+8=15$.

__Total.__ $40+28+30+15=\boxed{113}$.`
    },
    "p-intersect": {
      kind: "practice",
      answer: "4",
      problem: String.raw`How many $x$ modulo $61$ satisfy both $x^{12}\equiv1$ and $x^{20}\equiv1\pmod{61}$?`,
      solution: String.raw`$x$ must be a unit, and the two conditions together say that the order of $x$ divides $\gcd(12,20)=4$, that is, $x^4\equiv1$. Modulo the prime $61$ there is a generator with $n=60$, so the count is $\gcd(60,4)=\boxed{4}$. (They are $\pm1$ and $\pm11$, as $11^2=121\equiv-1$.)`
    },
    "p-composite": {
      kind: "practice",
      answer: "12",
      problem: String.raw`How many units $x$ modulo $35$ satisfy $x^6\equiv1\pmod{35}$? Compare with the count $\gcd(n,6)$ that {{ref:image}} would give if there were a generator.`,
      solution: String.raw`Split the modulus. Modulo $5$ there is a generator with $n=4$, so $x^6\equiv1$ has $\gcd(4,6)=2$ roots, $\pm1$. Modulo $7$ there is a generator with $n=6$, so all $\gcd(6,6)=6$ units are roots. By the Chinese remainder theorem the count modulo $35$ is $2\cdot6=\boxed{12}$. A modulus with a generator and $\varphi(35)=24$ units would give only $\gcd(24,6)=6$. So there is no generator modulo $35$. Indeed every unit has $x^{12}\equiv1$, since $x^4\equiv1\pmod5$ and $x^6\equiv1\pmod7$, so no unit has order $24$.`
    },
    "p-image": {
      kind: "practice",
      answer: "3",
      problem: String.raw`How many different residues modulo $37$ have the form $x^{12}$ with $x$ a unit?`,
      solution: String.raw`$n=36$ and $\gcd(36,12)=12$, so the image has $36/12=\boxed{3}$ elements. They are the cube roots of $1$: $1$, $10$ and $26$, as $10^3=1{,}000=27\cdot37+1$ and $26\equiv10^2$.`
    },
    "e-prod": {
      kind: "example",
      title: String.raw`The product of the units modulo $60$`,
      problem: String.raw`Find the product of all units modulo $60$, in two ways.`,
      solution: String.raw`__By components.__ $60=4\cdot3\cdot5$. By {{ref:crtprod}}, modulo each factor the product is a power of the product for that factor:
$$\begin{aligned}\bmod4:&\quad(-1)^{\varphi(15)}=(-1)^8=1,\\\bmod3:&\quad(-1)^{\varphi(20)}=(-1)^8=1,\\\bmod5:&\quad(-1)^{\varphi(12)}=(-1)^4=1.\end{aligned}$$
So the product is $\boxed{1}$ modulo $60$.

__By the roots of $x^2\equiv1$.__ There are $2\cdot2\cdot2=8$ roots: $1,11,19,29,31,41,49,59$. They pair as $x,-x$ with product $-x^2\equiv-1$, and there are four pairs, so their product is $(-1)^4=1$. Both methods agree.`
    },
    "c-prod": {
      kind: "checkpoint",
      answer: "49",
      q: String.raw`Find the product of all units modulo $50$, as a residue between $0$ and $49$.`,
      solution: String.raw`$50=2\cdot25$. Modulo $25$ the product is $(-1)^{\varphi(2)}=-1$, and modulo $2$ it is $1\equiv-1$. So it is $-1\equiv\boxed{49}$. This agrees with $50=2p^e$, a modulus with only two roots of $x^2\equiv1$.`
    },
    "c-fact": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which statement is true?`,
      choices: [String.raw`$8!\equiv-1\pmod9$, because the product of the units modulo $9$ is $-1$.`, String.raw`$8!\equiv0\pmod9$.`, String.raw`$(m-1)!\equiv0\pmod m$ for every composite $m$, including $m=4$.`, String.raw`The product of the units modulo $16$ is $-1$, because $16$ is a prime power.`],
      solution: String.raw`$8!$ contains the nonunits $3$ and $6$, and $3\cdot6=18$ is divisible by $9$, so $8!\equiv0$ and (B) is true. (A) is the tempting mistake: it treats $8!$ as the product of the units. The units alone, $1,2,4,5,7,8$, do multiply to $2{,}240\equiv-1$, but $8!$ also contains $3$ and $6$. In (C), $3!=6\equiv2\pmod4$: $m=4$ is the one exception. In (D), $x^2\equiv1$ has four roots modulo $16$, and the product of the units is $1$; only $4$, $p^e$ and $2p^e$ with $p$ odd give $-1$.`
    },
    "e-hmmt16": {
      kind: "example",
      slug: "2016-hmmt-february-algebra-8",
      answer: "30",
      title: String.raw`When the product of the units is $-1$`,
      solution: String.raw`__Translate.__ $\phi^!(n)$ is the product of the units modulo $n$, so the condition is $\phi^!(n)\equiv-1\pmod n$.

__Which $n$.__ For $n=2$ the only unit is $1\equiv-1$, so $n=2$ works. For $n\ge3$, by {{ref:crtprod}} the product is $-1$ exactly when $n$ is $4$, $p^e$ or $2p^e$ with $p$ an odd prime.

__Count up to $50$.__
- $n=2$ and $n=4$: $2$ values.
- Odd prime powers: the $14$ odd primes up to $47$, and $9,25,27,49$: $18$ values.
- Twice an odd prime power: $6,10,14,22,26,34,38,46$ and $18,50$: $10$ values.

The total is $2+18+10=\boxed{30}$.`
    },
    "p-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-number-theory-8",
      answer: "12",
      hints: [String.raw`Every denominator $y\le70$ is a unit modulo $71$. What is $\sum_{x=1}^{70}x^y$ modulo $71$?`],
      solution: String.raw`__Reduce the double sum.__ Let $T$ be the double sum. Its denominators $y\le70$ are units modulo $71$, so $T$ has a residue modulo $71$, and $m=67!\,T$ is congruent modulo $71$ to $67!$ times that residue. By the power sums (N2.3), $\sum_{x=1}^{70}x^y\equiv-1$ if $70\mid y$ and $\equiv0$ otherwise. Only $y=70$ survives:
$$T\equiv\frac{-1}{70}\equiv\frac{-1}{-1}=1\pmod{71}.$$

__The factorial.__ By Wilson's theorem $70!\equiv-1$, and $70\cdot69\cdot68\equiv(-1)(-2)(-3)=-6$. So
$$67!\equiv\frac{-1}{-6}=\frac16\equiv12\pmod{71},$$
as $6\cdot12=72\equiv1$. Hence $m\equiv\boxed{12}$.`
    },
    "p-fact": {
      kind: "practice",
      answer: "11",
      problem: String.raw`Find $20!\bmod23$.`,
      solution: String.raw`With $p=23$ and $k=2$, $(p-1-k)!\,k!\equiv(-1)^{k+1}$ gives $20!\cdot2\equiv-1\pmod{23}$. Since $2\cdot12=24\equiv1$, $20!\equiv-12\equiv\boxed{11}$.`
    },
    "p-prod2": {
      kind: "practice",
      answer: "1",
      problem: String.raw`Find the product $1\cdot3\cdot5\cdots1{,}023$ of all odd numbers below $1{,}024$, modulo $1{,}024$.`,
      solution: String.raw`These are the units modulo $2^{10}$. There are four roots of $x^2\equiv1$: $\pm1$ and $\pm1+512$. Their product is $1\cdot(-1)\cdot(512^2-1)\equiv1$, since $512^2=2^{18}$. So the product of all the units is $\boxed{1}$.`
    },
    "p-hmmt18": {
      kind: "practice",
      slug: "2018-hmmt-february-algebra-and-number-theory-5",
      answer: "98",
      solution: String.raw`__Exponents.__ The roots are $\zeta^1,\dots,\zeta^{100}$ with $\zeta=e^{2\pi i/101}$. Write $\omega_k=\zeta^{a_k}$, where $a_1,\dots,a_{100}$ is a permutation of the nonzero residues modulo $101$. Then $\omega_k^k=\zeta^{ka_k}$, and two of these are equal exactly when the exponents $ka_k$ agree modulo $101$.

__The minimum.__ Take $a_k\equiv k^{-1}$: every $\omega_k^k$ is $\zeta$, so $N=1$.

__The maximum.__ If all $100$ products $ka_k$ were different, they would be all the nonzero residues, and their product would be $100!$. But it is $(1\cdots100)(a_1\cdots a_{100})=(100!)^2$, so $(100!)^2\equiv100!$ and $100!\equiv1$, contradicting Wilson's theorem $100!\equiv-1$. So $M\le99$. And $99$ occurs. For $k\le99$ take $a_k\equiv1+k^{-1}$. As $k$ runs over $1,\dots,99$, $k^{-1}$ misses only $100^{-1}\equiv100$, so these $a_k$ are $2,\dots,100$. Then take $a_{100}=1$. The products are $ka_k\equiv k+1$ for $k\le99$, and $100$ for $k=100$: the $99$ values $2,\dots,100$.

So $M-N=99-1=\boxed{98}$.`
    },
    "e-five": {
      kind: "example",
      title: String.raw`The units modulo $2^k$`,
      problem: String.raw`Find the order of $5$ modulo $2^k$ for $k=3,\dots,8$, and show that every unit modulo $256$ is $\pm5^u$ for exactly one sign and one $u$ modulo $64$.`,
      solution: String.raw`__The orders.__ By the proof of {{ref:lambda}}, $5^{2^{k-3}}\equiv1+2^{k-1}\pmod{2^k}$:
$$\begin{array}{c|cccccc}k&3&4&5&6&7&8\\\hline5^{2^{k-3}}&5&9&17&33&65&129\end{array}$$
None of these is $1$, while the next squaring gives $1$. So the order of $5$ is $2^{k-2}$: $2,4,8,16,32,64$.

__The units modulo $256$.__ The powers $5^u$, $0\le u<64$, are $64$ different residues, all $\equiv1\pmod4$. There are exactly $64$ units $\equiv1\pmod4$, so these powers are all of them. The other $64$ units are $\equiv3\pmod4$, and they are their negatives. So every unit is $\pm5^u$, the sign fixed by the residue modulo $4$ and $u$ fixed modulo $64$. No unit has order $128=\varphi(256)$: there is no generator, and $\lambda(256)=64$.`
    },
    "c-lambda": {
      kind: "checkpoint",
      answer: "12",
      q: String.raw`Find $\lambda(720)$.`,
      solution: String.raw`$720=2^4\cdot3^2\cdot5$, and $\lambda(16)=4$, $\lambda(9)=6$, $\lambda(5)=4$. So $\lambda(720)=\operatorname{lcm}(4,6,4)=\boxed{12}$, while $\varphi(720)=192$.`
    },
    "e-smt24": {
      kind: "example",
      slug: "2024-smt-general-25",
      answer: "1568",
      title: String.raw`A tower of repdigits`,
      solution: String.raw`__The modulus.__ $2024=2^3\cdot11\cdot23$, so $e_{\max}=3$, and $\lambda(2024)=\operatorname{lcm}(2,10,22)=110$. The exact period is smaller: $4$ has order $5$ modulo $11$ ($4^5=1024=93\cdot11+1$) and order $11$ modulo $23$ ($2^{11}=2048=89\cdot23+1$), so $t=55$, and the onset is $2$ ($8\mid4^2$). Every exponent $N_k=44\ldots4$ ($k$ digits) is at least $4$.

__The exponents modulo $55$.__ $N_k$ ends in $4$, so $N_k\equiv4\pmod5$. Modulo $11$, $N_k=4\cdot(11\ldots1)$, and the repunit is $1$ for odd $k$ and $0$ for even $k$ (alternating digit sum). So $N_k\equiv4\pmod{55}$ for odd $k$ and $N_k\equiv44\pmod{55}$ for even $k$.

__The two remainders.__ For odd $k$, $4^{N_k}\equiv4^4=256$. For even $k$, $4^{N_k}\equiv4^{44}$: it is $0$ modulo $8$, $4^4\equiv3$ modulo $11$, and $4^{0}=1$ modulo $23$, which gives $1312$. Both occur (for $k=1$ and $k=2$), and the sum of the distinct remainders is $256+1312=\boxed{1568}$.

With $\lambda$ alone the same answer comes out: modulo $110$ the exponents are $4$ and $44$, both at least $e_{\max}=3$.`
    },
    "e-smt19": {
      kind: "example",
      slug: "2019-smt-discrete-10",
      answer: "59",
      title: String.raw`Korselt's criterion with a fixed factor`,
      solution: String.raw`__The conditions.__ By {{ref:korselt}}, $5N=5pq$ must be squarefree, so $p,q\ne5$ and $p<q$, and $4$, $p-1$ and $q-1$ must divide $5pq-1$. Since $5pq-1=5p(q-1)+5p-1$, the condition on $q$ is $(q-1)\mid5p-1$. Likewise $(p-1)\mid5q-1$.

__Small $p$.__ $p=2$ fails, as $10q-1$ is odd. For $p=3$, $(q-1)\mid14$ gives $q\in\{2,3,8,15\}$, none a prime above $3$.

__Write $5p-1=k(q-1)$.__ Since $q>p$, $k<5$. Also $k=1$ gives $q=5p$, not prime. For $k=2,3,4$, $q=\frac{5p+k-1}k$, and $(p-1)\mid5q-1$ becomes $(p-1)\mid\frac{25p+5k-5-k}{k}$. Multiplying by $k$ and using $p\equiv1$ modulo $p-1$:
$$\begin{aligned}k=2:&\quad(p-1)\mid28,\\k=3:&\quad(p-1)\mid32,\\k=4:&\quad(p-1)\mid36.\end{aligned}$$

__The candidates.__ For $k=2$: $p=29$ gives $q=73$. For $k=3$: $p=17$ gives $q=29$. For $k=4$: $p=13$ gives $q=17$, while $p=7,19,37$ give $q=\frac{38}4,\frac{98}4$ or $q=47$ with $36\nmid234$. The other divisors give no prime $q>p$.

__Check.__ For $(13,17)$, $(17,29)$ and $(29,73)$, $5N-1$ is $1{,}104$, $2{,}464$ and $10{,}584$. Each is divisible by $4$ and by its $p-1$ and $q-1$: $12$ and $16$, $16$ and $28$, $28$ and $72$. The sum of the $p$ is $13+17+29=\boxed{59}$.`
    },
    "p-lambda": {
      kind: "practice",
      answer: "160",
      problem: String.raw`How many units modulo $1{,}000$ have order exactly $\lambda(1{,}000)=100$?`,
      solution: String.raw`The order modulo $1{,}000$ is the lcm of the orders modulo $8$ and modulo $125$. Modulo $8$ every unit has order $1$ or $2$. So the lcm is $100$ exactly when the order modulo $125$ is $100$; an order $50$ or $25$ would give at most $50$. Modulo $125$ there is a generator, and $\varphi(100)=40$ units of order $100$. With any of the $4$ units modulo $8$, that gives $4\cdot40=\boxed{160}$.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-i-14",
      answer: "896",
      hints: [String.raw`Both equations are about logarithms of powers of $2$. If $a$ is itself a power of $2$, which power makes $24\log_a2$ a power of $2$ too?`],
      solution: String.raw`__Find $a$.__ The first equation says $\log_a\!\left(24\log_a2\right)=128+a^{128}$. With $a=2^{1/t}$ and $t>0$, this is
$$t\log_2(24t)=128+2^{128/t}.$$
For $t=\tfrac{64}3$: $24t=512$, so the left side is $\tfrac{64}3\cdot9=192$, and the right side is $128+2^6=192$. The left side is negative when $24t<1$ and increasing when $24t\ge1$, and the right side is decreasing, so this is the only solution, and $a^{128}=2^{6}$.

__Find $x$.__ $\log_a x=a^{256}=2^{12}=4096$, so $x=a^{4096}=2^{4096\cdot3/64}=2^{192}$.

__Reduce.__ $\lambda(1000)=100$ and $e_{\max}=3$, so $2^{192}\equiv2^{92}\pmod{1000}$. Modulo $8$ it is $0$. Modulo $125$, $2^{92}\equiv2^{-8}=256^{-1}\equiv6^{-1}\equiv21$, as $6\cdot21=126$. The multiple of $8$ that is $21$ modulo $125$ is $21+7\cdot125=896$. The answer is $\boxed{896}$.`
    },
    "r-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-algebra-9",
      answer: "677",
      hints: [String.raw`If $d$ divides $a_k$, what is $a_{k+1}$ modulo $d$? What does that make the whole sequence modulo $d$?`],
      solution: String.raw`__A zero restarts the sequence.__ If $d\mid a_k$, then modulo $d$, $a_{k+1}=a_k^2+1\equiv1=a_0$. Each term determines the next, so $a_{n+k+1}\equiv a_n\pmod d$ for all $n\ge0$: the sequence modulo $d$ is periodic from the start with period $k+1$.

__$677$ divides both.__ $a_0,\dots,a_4=1,2,5,26,677$. Modulo $677$ the period is $5$, and $999\equiv4$, $2004\equiv4\pmod5$, so $a_{999}\equiv a_{2004}\equiv a_4\equiv0$.

__Nothing larger does.__ Let $g=\gcd(a_{999},a_{2004})$. Modulo $g$ the sequence has periods $1{,}000$ and $2005$ from the start, so it also has period $\gcd(1{,}000,\ 2005)=5$: indeed $5=2005-2\cdot1{,}000$, and $a_{n+5}\equiv a_{n+2005}\equiv a_n$, the first step by the period $1{,}000$ used twice. Then $a_4\equiv a_{999}\equiv0\pmod g$, so $g\mid677$. Hence $g=\boxed{677}$.`
    },
    "r-umd10": {
      kind: "practice",
      slug: "2010-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The order of $10$ modulo $101$ is $4$, since $10^2=100\equiv-1$. As $2010\equiv2\pmod4$, $10^{2010}\equiv-1\pmod{101}$. So $q=\frac{10^{2010}+1}{101}$ is an integer, and $\frac{10^{2010}}{101}=q-\frac1{101}$, so the smallest integer above it is $n=q$. Then $101n=10^{2010}+1$ ends in $1$, and $101n\equiv n\pmod{10}$, so $n$ ends in $1$: $\boxed{\textbf{(B)}}$.`
    },
    "r-onset": {
      kind: "practice",
      answer: "675",
      problem: String.raw`Find $15^{2027}\bmod2{,}700$.`,
      solution: String.raw`$2{,}700=2^2\cdot3^3\cdot5^2$ and $15=3\cdot5$, so $m_0=675$ with onset $\max(3,2)=3$, and $m_1=4$, where $15\equiv-1$ has order $2$. As $2027\ge3$ is odd, $15^{2027}\equiv15^3=3{,}375\equiv\boxed{675}$. Check: $675\equiv0\pmod{675}$ and $675\equiv3\equiv-1\pmod4$.`
    },
    "r-tower": {
      kind: "practice",
      answer: "343",
      problem: String.raw`Find $7^{7^{7^7}}\bmod1{,}000$.`,
      solution: String.raw`$7$ has order $20$ modulo $1{,}000$: $7^4=2{,}401\equiv401$, $7^{10}\equiv249$ and $7^{20}\equiv1$, and {{ref:exact}} applies. So we need $7^{7^7}$ modulo $20$. Modulo $20$, $7^2=49\equiv9$ and $7^4\equiv81\equiv1$, so the order is $4$, and $7^7\equiv(-1)^7\equiv3\pmod4$. Hence $7^{7^7}\equiv7^3=343\equiv3\pmod{20}$, and $7^{7^{7^7}}\equiv7^3=\boxed{343}\pmod{1{,}000}$.`
    },
    "r-prod": {
      kind: "practice",
      answer: "97",
      problem: String.raw`Find the product of all units modulo $98$, as a residue between $0$ and $97$.`,
      solution: String.raw`$98=2\cdot49=2p^2$, so $x^2\equiv1$ has only the two roots $\pm1$, and the product is $-1\equiv\boxed{97}$. By {{ref:crtprod}}: modulo $49$ it is $(-1)^{\varphi(2)}=-1$, and modulo $2$ it is $1\equiv-1$.`
    },
    "r-power": {
      kind: "practice",
      answer: "10",
      problem: String.raw`How many $x$ modulo $121$ satisfy $x^{10}\equiv1\pmod{121}$?`,
      solution: String.raw`$x$ must be a unit. There is a generator modulo $121=11^2$, with $n=110$, so by {{ref:image}} the count is $\gcd(110,10)=\boxed{10}$.`
    },
    "r-lambda": {
      kind: "practice",
      answer: "180",
      problem: String.raw`Find the least $L\ge1$ such that $a^{n+L}\equiv a^n\pmod{2{,}700}$ for every integer $a$ and every $n\ge3$.`,
      solution: String.raw`For units, $n$ can be canceled, so $L$ must be a multiple of every order: $\lambda(2{,}700)\mid L$. Conversely, for every $a$ the onset is at most $3$ (the largest exponent in $2{,}700=2^2\cdot3^3\cdot5^2$), and the period divides $\lambda(2{,}700)$. So $L=\lambda(2{,}700)=\operatorname{lcm}(2,18,20)=\boxed{180}$.`
    },
    "h-aime23": {
      kind: "practice",
      slug: "2023-aime-ii-13",
      answer: "167",
      hints: [String.raw`Two simple expressions in $\sec A$ and $\tan A$ are constants here. Which ones, and for which $n$ can $\sec^nA+\tan^nA$ be rational at all?`],
      solution: String.raw`__The numbers.__ From $\sin A=2\cos^2A$, $\sec A\tan A=2$, and $\sec^2A-\tan^2A=1$. So $u=\sec^2A$ and $w=-\tan^2A$ satisfy $u+w=1$ and $uw=-4$: they are the roots $\frac{1\pm\sqrt{17}}2$ of $x^2-x-4=0$. Let $L_k=u^k+w^k$ and $G_k=\frac{u^k-w^k}{u-w}$, integer sequences with $L_0=2$, $L_1=1$, $G_0=0$, $G_1=1$, and both satisfy $x_k=x_{k-1}+4x_{k-2}$. $G_k>0$ for $k\ge1$.

__Only $4\mid n$ works.__ For $n=2k$, $\sec^nA+\tan^nA=u^k+(-w)^k$, which is $L_k$ for even $k$ and $\sqrt{17}\,G_k$ for odd $k$. For odd $n$, the square of $\sec^nA+\tan^nA$ is $u^n+(-w)^n+2(\sec A\tan A)^n=\sqrt{17}\,G_n+2^{n+1}$, irrational. So the value is an integer exactly when $n=4j$, and then it is $L_{2j}$.

__Units digits.__ Modulo $2$, $L_k\equiv L_{k-1}$, so $L_k$ is odd for $k\ge1$. Modulo $5$, $L_k\equiv L_{k-1}-L_{k-2}$, which has period $6$: $2,1,4,3,4,1,\dots$ By {{ref:decimate}}, $L_{2j}$ modulo $5$ has period $3$: $4,4,2$ for $j\equiv1,2,0\pmod3$. With $L_{2j}$ odd, the units digits are $9,9,7$ repeating.

__Count.__ $j=1,\dots,250$ and $250=3\cdot83+1$, so the number of $j\not\equiv0\pmod3$ is $2\cdot83+1=\boxed{167}$.`
    },
    "h-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-algebra-and-number-theory-9",
      answer: "256",
      hints: [String.raw`The condition says that the pair $(F_m,F_{m+1})$ is back at $(F_0,F_1)$. Of what object is the least such $m$ an order, and which exponents are worth testing?`],
      solution: String.raw`__An order.__ With $Q=\begin{pmatrix}1&1\\1&0\end{pmatrix}$, $Q^m=\begin{pmatrix}F_{m+1}&F_m\\F_m&F_{m-1}\end{pmatrix}$. If $F_m\equiv0$ and $F_{m+1}\equiv1$, then $F_{m-1}=F_{m+1}-F_m\equiv1$, so the condition is $Q^m\equiv I\pmod{127}$. The least such $m$ is the order of $Q$, and as in Section N2.2.3 every $m$ with $Q^m\equiv I$ is a multiple of it.

__Doubling.__ $F_{2n}=F_n\left(2F_{n+1}-F_n\right)$ and $F_{2n+1}=F_n^2+F_{n+1}^2$. Starting from $(F_1,F_2)=(1,1)$, the pairs $\left(F_{2^k},F_{2^k+1}\right)$ modulo $127$ are
$$\begin{array}{c|cccccccc}2^k&1&2&4&8&16&32&64&128\\\hline F&1&1&3&21&98&5&80&0\\F_{+1}&1&2&5&34&73&74&40&126\end{array}$$
For example $F_{16}=21\cdot47=987\equiv98$ and $F_{17}=21^2+34^2=1{,}597\equiv73$.

__Conclude.__ $F_{128}\equiv0$ and $F_{129}\equiv-1$, so $F_{127}\equiv-1$ and $Q^{128}\equiv-I$. Then $Q^{256}\equiv I$, so the order divides $256$, and it does not divide $128$. The only such divisor is $\boxed{256}$.`
    },
    "h-hmmt22": {
      kind: "practice",
      slug: "2022-hmmt-february-algebra-and-number-theory-8",
      answer: "675",
      hints: [String.raw`What do the conditions say about the exponents of the $a_i$ with respect to a generator modulo $167$? What does going once around the cycle say about $b_1\cdots b_7$?`],
      solution: String.raw`__Exponents.__ $167$ is prime and $166=2\cdot83$. Let $g$ be a generator and $a_i=g^{x_i}$. Since $2\le a_i\le166$, $x_i\not\equiv0\pmod{166}$. The conditions are
$$b_ix_i\equiv2x_{i+1}\pmod{166},\quad x_8=x_1.$$

__Modulo $83$.__ If some $x_i\equiv0\pmod{83}$, then $x_{i+1}\equiv0$ (as $2$ is a unit), and so all are. Then every $x_i\equiv83$ is odd, and modulo $2$ the condition $b_ix_i\equiv0$ makes every $b_i$ even. That gives $\prod b_i\ge2^7$ and $\sum b_i\ge14$, a value at least $1{,}792$. Otherwise every $x_i$ is a unit modulo $83$, and multiplying the seven conditions around the cycle gives
$$b_1\cdots b_7\equiv2^7=128\equiv45\pmod{83}.$$

__Minimize.__ So $P=\prod b_i$ is $45$, $128$, $211,\dots$ For $P\ge211$ the value is at least $211\cdot7>675$. For $P=128$ the sum is at least $7\cdot2=14$, as $128=2^7$ with seven factors, so the value is at least $1{,}792$. For $P=45$, the factorizations into seven factors are, up to order, $45\cdot1^6$, $15\cdot3\cdot1^5$, $9\cdot5\cdot1^5$ and $5\cdot3\cdot3\cdot1^4$, with sums $51$, $23$, $19$ and $15$. The least value is $45\cdot15=675$.

__It occurs.__ Take $b=(1,1,1,1,3,3,5)$, all $x_i$ even, and choose $x_1\not\equiv0\pmod{83}$ and $x_{i+1}\equiv b_ix_i\cdot2^{-1}\pmod{83}$. Going around returns to $x_1$, because $45\cdot2^{-7}\equiv1\pmod{83}$. The conditions hold modulo $2$ and modulo $83$. The answer is $\boxed{675}$.`
    },
    "h-aime21": {
      kind: "practice",
      slug: "2021-aime-i-14",
      answer: "125",
      hints: [String.raw`For a prime $q$, $\sigma(q^n)-1=q+q^2+\dots+q^n$. Which primes $q$ give the strongest conditions modulo $43$ and modulo $47$?`],
      solution: String.raw`Let $p$ be $43$ or $47$.

__Necessary.__ Take a prime $q\equiv1\pmod p$: $173=4\cdot43+1$ and $283=6\cdot47+1$ are prime. Then $\sigma(q^n)-1=q+\dots+q^n\equiv n$, so $p\mid n$. Take a prime $q$ that is a generator modulo $p$: $3$ modulo $43$ and $5$ modulo $47$ (their orders are $42$ and $46$, by {{ref:exact}}). Then $\sigma(q^n)-1=q\cdot\frac{q^n-1}{q-1}$ with $q$ and $q-1$ units, so $q^n\equiv1$ and $(p-1)\mid n$. Hence $p(p-1)\mid n$.

__Sufficient.__ If $p(p-1)\mid n$, then for every prime power $q^{f}$ with $f=ne$, $\sigma(q^f)=1+q+\dots+q^f\equiv1$: for $q=p$ obviously; for $q\equiv1$ it is $f+1\equiv1$; otherwise it is $\frac{q^{f+1}-1}{q-1}\equiv\frac{q-1}{q-1}=1$, as $q^f\equiv1$. Since $\sigma$ is multiplicative, $\sigma(a^n)\equiv1$ for every $a$.

__The least $n$.__ $n=\operatorname{lcm}(43\cdot42,47\cdot46)=\operatorname{lcm}(2\cdot3\cdot7\cdot43,\ 2\cdot23\cdot47)$. Its prime factors sum to $2+3+7+43+23+47=\boxed{125}$.`
    },
    "h-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-number-theory-8",
      answer: "331",
      hints: [String.raw`For a fixed $b$, how many $a$ satisfy $a^b\equiv x$? Which single property of $x$ decides that?`, String.raw`Suppose a prime $q$ divides $p-1$ more than once. Which two residues have orders that differ by a factor of $q$, and what does $f$ do at them?`],
      solution: String.raw`__A formula for $f$.__ Let $n=p-1$ and let $x$ have order $d$, with $e=n/d$. By {{ref:image}}, $a^b\equiv x$ has $\gcd(n,b)$ solutions if $x^{n/\gcd(n,b)}\equiv1$, that is, if $\gcd(n,b)\mid e$, and none otherwise. Grouping the $b\in[1,n]$ by $g=\gcd(n,b)$, of which there are $\varphi(n/g)$:
$$f(x)=F(e)=\sum_{g\mid e}g\,\varphi(n/g).$$
Every divisor $e$ of $n$ occurs, and $F$ factors over the prime powers $q^c\parallel n$ as $\prod F_q(j)$ with $j=v_q(e)$ and $F_q(j)=\sum_{i\le j}q^i\varphi(q^{c-i})$.

__$n$ must be squarefree.__ If $c\ge2$, then $F_q(0)=q^{c-1}(q-1)$ and $F_q(1)=F_q(0)+q\cdot q^{c-2}(q-1)=2F_q(0)$. Two elements whose $e$ differ only in $v_q$ ($0$ against $1$) then have $f$ in the ratio $2$. So $n$ is squarefree, $n=2q_1\cdots q_r$ with odd primes $q_i$, and $F_q(0)=q-1$, $F_q(1)=2q-1$ (and $1,3$ for $q=2$).

__The size condition.__ The maximum is $F(n)=3\prod(2q_i-1)>2018$, so $\prod(2q_i-1)\ge673$, while $\prod q_i=n/2$. With one odd prime, $q\ge337$ and $n>330$. With two, $(2q_1-1)(2q_2-1)<4q_1q_2$ forces $q_1q_2>168$, so $n>336$. With three, the only products $q_1q_2q_3\le165$ are $3\cdot5\cdot7$, which fails ($5\cdot9\cdot13=585$), and $3\cdot5\cdot11=165$. Four odd primes give $n\ge2\cdot1155$. So $n\ge330$, and $n=330$ gives $p=331$, a prime.

__$p=331$ works.__ The values of $f$ are the products $c_2c_3c_5c_{11}$ with $c_2\in\{1,3\}$, $c_3\in\{2,5\}$, $c_5\in\{4,9\}$, $c_{11}\in\{10,21\}$:
$$\begin{gathered}80,168,180,200,240,378,420,450,\\504,540,600,945,1134,1260,1350,2835.\end{gathered}$$
No value is twice another, and the maximum $2835$ exceeds $2018$. The answer is $\boxed{331}$.`
    },
    "h-aime21b": {
      kind: "practice",
      slug: "2021-aime-ii-13",
      answer: "797",
      hints: [String.raw`What does each prime power factor of $1000$ say about $n$? Modulo $125$, on which residue of $n$ does $2^n$ depend?`],
      solution: String.raw`__Modulo $8$.__ For $n\ge3$ the condition is $5^n\equiv n\pmod8$. Since $5^n$ is $5$ for odd $n$ and $1$ for even $n$, and $n\equiv1$ is impossible for even $n$, we need $n\equiv5\pmod8$. So $n\equiv1\pmod4$. (Small $n$ fail: $n<3$ gives no multiple of $1000$.)

__Modulo $125$.__ The condition is $2^n\equiv n$. The order of $2$ modulo $125$ is $100$, and modulo $25$ it is $20$. Let $r=n\bmod100$ and $v=n\bmod20$. Then $n\equiv2^n$ modulo $25$ says $r\equiv2^v\pmod{25}$, and reducing modulo $5$, $v\equiv2^v\pmod5$. With $v\equiv1\pmod4$, $2^v\equiv2\pmod5$, so $v\equiv2\pmod5$: $v=17$. Then $r\equiv17\pmod{20}$ and $r\equiv2^{17}\pmod{25}$, where $2^{10}\equiv-1$ gives $2^{17}\equiv-128\equiv22$. So $r=97$.

__Assemble.__ $n\equiv2^{97}\pmod{125}$, and $2^{97}=2^{100}/8\equiv8^{-1}\equiv47$, as $8\cdot47=376$. With $n\equiv97\pmod{100}$ this gives $n\equiv297\pmod{500}$, and with $n\equiv5\pmod8$, $n\equiv797\pmod{1000}$. The least is $\boxed{797}$.`
    },
    "h-pumac20": {
      kind: "practice",
      slug: "2020-pumac-division-a-number-theory-7",
      answer: "2704",
      hints: [String.raw`Every odd residue modulo $256$ has the form shown in {{ref:e-five}}. Where does $-95$ sit in that form?`, String.raw`For $x=\pm5^k$, how does the least $n$ depend on $v_2(k)$, and when does the sign matter?`],
      solution: String.raw`__The target.__ For even $x$, $x^n+95$ is odd, so $\phi(x,8)=0$. For odd $x$ we need $x^n\equiv-95\equiv161\pmod{256}$. Since $161=1+2^5\cdot5$, squaring three times reaches $1$ modulo $2^8$ and twice does not, so $161$ has order $8$. It is $\equiv1\pmod4$, so $161=5^{8u}$ with $u$ odd (the power $5^k$ has order $64/\gcd(64,k)$).

__One unit.__ Let $x=\varepsilon5^k$ with $\varepsilon=\pm1$. Then $x^n\equiv161$ means $\varepsilon^n=1$ and $kn\equiv8u\pmod{64}$. Let $v=v_2(k)$. If $v\ge4$ (including $k=0$), $v_2(kn)\ge4$, impossible. If $v\le3$, the solutions are $n\equiv2^{3-v}w\pmod{2^{6-v}}$, where $w\equiv u\left(k/2^v\right)^{-1}\pmod8$ is odd. The least is $n_0=2^{3-v}w$ with $w\in\{1,3,5,7\}$. For $\varepsilon=-1$ we also need $n$ even: for $v\le2$ $n_0$ is even, and for $v=3$ every solution is odd, so $\phi=0$.

__Sum.__ For a fixed $v\le3$ there are $2^{5-v}$ residues $k$ with $v_2(k)=v$, and as $k/2^v$ runs over the odd residues modulo $2^{6-v}$, each $w$ occurs $2^{3-v}$ times. So the $n_0$ for these $k$ sum to $2^{3-v}\cdot2^{3-v}(1+3+5+7)=16\cdot4^{3-v}$: that is $1{,}024,\ 256,\ 64,\ 16$ for $v=0,1,2,3$. Both signs count for $v\le2$ and only $+$ for $v=3$:
$$2(1{,}024+256+64)+16=\boxed{2{,}704}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-onset", "r-power", "r-prod", "r-umd10", "r-tower", "r-hmmt04"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt17", "h-aime23", "h-aime21b", "h-hmmt22", "h-aime21", "h-pumac18"] },
  marks: { hard: ["p-cmimc16", "p-aime17", "h-pumac20", "h-aime23", "h-hmmt22"], veryHard: ["h-aime21", "h-pumac18"] }
};
