// Number Theory III · curriculum/packets/N3.8.md and tools/curriculum/verify/n3_08.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.8"] = {
  title: "Advanced Digits, Bases and Carry Problems",
  opening: {
    body: String.raw`Number Theory II wrote a numeral as a polynomial in its base, read periods of decimals as orders, and counted the carries of an addition through the digit sum (N2.10.1–3). Those tools answer a question about one end of a numeral at a time: the last digits for divisibility by $8$, the digit sum for divisibility by $9$. This chapter is about conditions that tie the two ends of a numeral together, and about the carries that pass between columns without being written down.

Start with an addition that is read from both ends.

{{item:e-open}}

{{fig:columns}}

{{item:c-open}}

The units column fixes the outer pair at once, and the thousands column then needs a carry of $1$ arriving from the hundreds. Neither end can be finished alone: the two inner columns hold the same pair of digits, $b$ and $c$, and each makes a demand on its sum. The carries $c_1,\dots,c_4$, drawn above the columns in {{ref:fig:columns}}, are unknowns as real as the digits, each $0$ or $1$, and the count comes out only after every column's equation is written and the carries are solved together.

Section 1 sets up the column equations and the bounds on carries for any number of summands. Section 2 applies them to a numeral added to its reversal, where columns come in pairs with equal digit sums and the middle column needs its own test. Section 3 sums the column equations into statements about digit sums and alternating sums. Section 4 turns to the digits of a repeating block, where moving a digit from one end to the other is a multiplication. Section 5 counts numerals under a divisibility condition by keeping a running remainder. Section 6 treats the base itself as unknown.

### What you need

The chapter uses numerals as polynomials in the base, digit-sum tests and decimal periods (N2.10.1–3), the carries of Section N2.5.3, and the Möbius inversion of Section N3.4.4.

- The numeral $\left(d_k\dots d_1d_0\right)_b$ has the value $d_kb^k+\dots+d_1b+d_0$ (N2.10.2).
- $n\equiv S(n)\pmod9$ and $n\equiv A(n)\pmod{11}$, where $S(n)$ is the digit sum and $A(n)=d_0-d_1+d_2-\cdots$ the alternating digit sum (N2.10.2).
- For $\gcd(n,b)=1$, the period of $\frac1n$ in base $b$ is the order of $b$ modulo $n$ (N2.10.5).
- The number of carries when $a$ and $b$ are added in base $p$ is $v_p\binom{a+b}a$ (N2.5.3).`
  },
  sections: {
    "N3.8.1": {
      body: String.raw`### The column equations

Write numbers in base $b$ with digits indexed from the units: column $0$ is the units, column $j$ has place value $b^j$. When numbers are added, each column passes a carry to the next.

:::theorem column | Column equations and carry bounds
Let $k\ge2$ numbers be added in base $b$. Let $\sigma_j$ be the sum of their digits in column $j$, let $z_j$ be the digit of the total in column $j$, and let $c_j$ be the carry into column $j$, with $c_0=0$.
1. $\sigma_j+c_j=z_j+b\,c_{j+1}$ for every $j$, with $0\le z_j\le b-1$.
2. $0\le c_j\le k-1$ for every $j$.
3. Read forwards, $c_{j+1}=\left\lfloor\frac{\sigma_j+c_j}b\right\rfloor$. Read backwards, $\sigma_j=z_j+b\,c_{j+1}-c_j$, which must lie between $0$ and $k(b-1)$.
4. If the summands have at most $L$ digits, the total is $\sum_jz_jb^j$ over $j<L$ plus $c_Lb^L$, so its part above column $L-1$ is the carry $c_L\le k-1$.
:::

__Proof.__ 1. Column $j$ receives $\sigma_j+c_j$ units of $b^j$. It keeps the remainder on division by $b$ and passes the quotient on as $c_{j+1}$.

2. By induction: $c_0=0$, and if $c_j\le k-1$, then $\sigma_j+c_j\le k(b-1)+k-1=kb-1$, so $c_{j+1}=\left\lfloor\frac{\sigma_j+c_j}b\right\rfloor\le k-1$.

3. Part 3 restates part 1. The range of $\sigma_j$ is that of a sum of $k$ digits.

4. Summing part 1 times $b^j$ over $j<L$, the carries telescope: $\sum_j\sigma_jb^j=\sum_{j<L}z_jb^j+c_Lb^L$. $\square$

For two summands in base $10$ every carry is $0$ or $1$, and the leading digit of a longer total is $1$. Part 3 is the useful direction in most problems. The total's digits are given, the carries are unknown, and each column's digit sum follows from the two carries around it. A problem becomes a short list of carry patterns, each of which fixes every column sum.

{{item:c-carry}}

{{item:e-odd}}

### Parity and the forced carry

In {{ref:e-odd}} every carry was forced by parity. Two odd digits have an even sum, so a column whose output digit is odd must receive a carry. The same reasoning applies whenever the digits are restricted to a residue class. It decides each carry from the column above, without any search.

{{item:e-aime24}}

The grid problem needed the backward reading of part 3 twice: the row sum fixed the column sums, and the column sum of the second reading then fixed a total. When the total in a column is too large for the digits available, part 3 forbids a carry pattern outright.

### Practice

{{item:p-even}}

{{item:p-own-nine}}

{{item:p-amc18}}`
    },
    "N3.8.2": {
      body: String.raw`### A numeral and its reversal

Let $N$ have $n$ digits $d_{n-1}\dots d_1d_0$, with $d_{n-1}\ge1$, and let $R$ be its reversal $d_0d_1\dots d_{n-1}$ (its leading digit $d_0$ may be $0$). In the sum $N+R$, column $j$ holds $d_j$ and $d_{n-1-j}$, so columns $j$ and $n-1-j$ hold the same pair of digits.

:::theorem reverse | Adding a numeral to its reversal
Let $s_j=d_j+d_{n-1-j}$, so $s_j=s_{n-1-j}$. Let $t_j$ be the digits of a target $T$, and $c_j$ the carries of $N+R$, with $c_0=0$. Then $N+R=T$ exactly when, for every $j<n$,
$$s_j+c_j=t_j+10c_{j+1},$$
and $T$ has $c_n$ as its digit in column $n$ (with no digit above it).
1. __Two ends.__ Columns $j$ and $n-1-j$ give two equations in the same $s_j$. The low one involves $c_j$ and $c_{j+1}$, and the high one involves $c_{n-1-j}$ and $c_{n-j}$.
2. __The seam.__ If $n=2m$, the middle columns $m-1$ and $m$ have the same sum $s$, so the equations $s+c_{m-1}=t_{m-1}+10c_m$ and $s+c_m=t_m+10c_{m+1}$ must agree.
3. __The central column.__ If $n=2m+1$, the middle column has $s_m=2d_m$, which is even: $2d_m+c_m=t_m+10c_{m+1}$.
4. __Counting.__ For $0\le s\le18$ the number of ordered pairs of digits with sum $s$ is $s+1$ if $s\le9$ and $19-s$ if $s\ge10$. If the first digit of the pair must be at least $1$, subtract $1$ when $s\le9$.
:::

__Proof.__ The column equations are {{ref:column}} with $k=2$, and $s_j=s_{n-1-j}$ because both columns hold $d_j$ and $d_{n-1-j}$. Parts 2 and 3 restate these equations for the middle columns. For part 4, a pair $(u,s-u)$ needs $\max(0,s-9)\le u\le\min(9,s)$, and $u\ge1$ removes only $u=0$, which is possible when $s\le9$. $\square$

The equations are solved from both ends at once. The units column gives $s_0$ and $c_1$ in terms of $t_0$. The top column then uses the same $s_0$ and reveals $c_{n-1}$. Then come $s_1$ and $c_2$ from below and $c_{n-2}$ from above, and so on inward. The last step is the seam or the central column, and it is where a target usually fails. Once the carries are fixed, every $s_j$ is known, and the count is a product of the pair counts of part 4.

{{item:e-bmt21}}

{{item:c-mid}}

{{item:e-mid}}

### Differences

The same pairing works for $N-R$. Grouping place values, a four-digit $N$ gives
$$N-R=999(d_3-d_0)+90(d_2-d_1).$$
Each difference of a pair is between $-9$ and $9$, and the size of the result bounds them at once.

### Practice

{{item:p-arml10}}

{{item:p-rev4}}

{{item:p-rev6}}

{{item:p-duke15}}`
    },
    "N3.8.3": {
      body: String.raw`### Summing the column equations

Section N2.10.3 proved that adding two numbers lowers the digit sum by $b-1$ for each carry. Summing the column equations of {{ref:column}} with different weights gives that fact for any number of summands, and a second fact for the alternating digit sum. Write $S(x)$ for the digit sum of $x$ in base $10$, and
$$A(x)=x_0-x_1+x_2-x_3+\cdots$$
for its alternating digit sum read from the units digit, so that $A(x)\equiv x\pmod{11}$.

:::theorem carrysum | Carries in the digit sum
Let $x^{(1)},\dots,x^{(k)}$ be added in base $10$ with carries $c_1,c_2,\dots$ (carry $c_{j+1}$ leaves column $j$), and let $z$ be the total.
1. $S\left(x^{(1)}\right)+\dots+S\left(x^{(k)}\right)-S(z)=9\left(c_1+c_2+\cdots\right)$.
2. $A\left(x^{(1)}\right)+\dots+A\left(x^{(k)}\right)-A(z)=11\left(c_1-c_2+c_3-\cdots\right)$.
3. If $n$ ends in exactly $t$ nines, then $S(n+1)=S(n)+1-9t$.
:::

__Proof.__ Column $j$ gives $\sigma_j+c_j=z_j+10c_{j+1}$, with $c_0=0$.

1. Summing over $j$ gives $\sum\sigma_j+\sum c_j=S(z)+10\sum c_{j+1}$. The carries on the left are the same as those on the right, so $\sum\sigma_j-S(z)=9\sum c_{j+1}$.

2. Multiply column $j$ by $(-1)^j$ and sum. The term $(-1)^jc_j$ is $-(-1)^{j-1}c_j$, so the carries on the left sum to $-\sum_j(-1)^jc_{j+1}$. Hence $\sum_j(-1)^j\sigma_j-A(z)=11\sum_j(-1)^jc_{j+1}$.

3. Add $n$ and $1$: the $t$ trailing nines each carry once, and nothing else does. Part 1 with $S(1)=1$ gives $S(n)+1-S(n+1)=9t$. $\square$

Part 1 counts carries; part 2 also records where they happen. A carry out of an even column (units, hundreds, ...) adds $11$, a carry out of an odd column subtracts $11$. Two additions with the same number of carries can therefore differ in their alternating sums.

{{item:c-alt}}

{{item:e-aime15}}

### Consecutive integers

Part 3 describes how digit sums move along consecutive integers: up by one, except at a number ending in nines, where the sum drops by $9t-1$. A condition on the digit sums of two consecutive numbers is a condition on $t$.

{{item:c-trail}}

{{item:c-digit}}

{{item:e-eleven}}

### Practice

{{item:p-smt19}}

{{item:p-amc07}}

{{item:p-aime99}}

{{item:p-hmmt02}}`
    },
    "N3.8.4": {
      body: String.raw`### Rotating a block

Section N2.10.4 showed that the repeating block of $\frac1n$ is $\frac{10^k-1}n$ and that rotating a repeating block multiplies the fraction by a power of $10$. Here the block itself is the object. A __word__ of length $k$ in base $b$ is a string of $k$ digits, leading zeros allowed. Its value $W$ satisfies $0\le W\le b^k-1$. Moving the first digit to the end is the __rotation__ of the word.

:::theorem rotate | Rotation is multiplication modulo $b^k-1$
Let $W$ be the value of a word of length $k$ in base $b$, and $M=b^k-1$.
1. The rotation has value $bW-M\cdot d$, where $d$ is the first digit. So it is $\equiv bW\pmod M$, and for $0<W<M$ it is the remainder of $bW$ on division by $M$.
2. The words $0\dots0$ (value $0$) and $(b-1)\dots(b-1)$ (value $M$) are fixed by rotation. For any other word, the least $r\ge1$ with $r$ rotations returning the word is the order of $b$ modulo $\frac M{\gcd(W,M)}$, and $r\mid k$.
3. A word has least period $r$ exactly when it is a word $U$ of length $r$ with least period $r$, repeated $\frac kr$ times. Then $W=U\cdot\frac{b^k-1}{b^r-1}$.
4. Call a word of length $k$ __primitive__ if its least period is $k$. The number of primitive words is $P(k)=\sum_{d\mid k}\mu\left(\frac kd\right)b^d$. They fall into $\frac{P(k)}k$ rotation classes of $k$ words each.
:::

__Proof.__ 1. If $W=d\,b^{k-1}+W'$ with $W'<b^{k-1}$, the rotation is $bW'+d=bW-d\left(b^k-1\right)$.

2. By part 1, $r$ rotations multiply by $b^r$ modulo $M$, and since both $W$ and the rotated value lie strictly between $0$ and $M$ (a rotation of a word other than the two constant ones is again not constant), the word returns exactly when $M\mid\left(b^r-1\right)W$, that is, when $\frac M{\gcd(W,M)}$ divides $b^r-1$. As $b^k\equiv1\pmod M$, the order divides $k$.

3. If $r$ rotations return the word, its digits repeat with period $r$, and the least such $r$ divides $k$ by part 2. So the word is a block $U$ of length $r$ repeated, and $U$ itself has no smaller period. The value is $U\left(1+b^r+b^{2r}+\cdots\right)=U\cdot\frac{b^k-1}{b^r-1}$.

4. By part 3, each of the $b^k$ words has a least period $d\mid k$, and the words of least period $d$ correspond to the primitive words of length $d$. So $\sum_{d\mid k}P(d)=b^k$, and Möbius inversion (N3.4.4) gives the formula. A primitive word has $k$ distinct rotations, all primitive. $\square$

Two cautions come with part 2. The congruence alone cannot tell the zero word from the all-$(b-1)$ word, since both values are $\equiv0\pmod M$. And a statement about "numbers" whose digits rotate must say whether a leading zero is allowed: the block of $\frac1{17}$ is the word $0588235294117647$, but as a number it has $15$ digits.

{{item:e-cyclic}}

{{fig:wheel}}

{{item:c-thirteen}}

### Least blocks and repeated blocks

Part 2 removes the common factor before taking the order. A word that looks long may have a short least block, and the gcd detects it: $W=123123$ has $\gcd\left(123123,10^6-1\right)=3003$, and the order of $10$ modulo $\frac{999999}{3003}=333$ is $3$. Part 3 counts the words that are not repeats of a shorter block.

{{item:c-period}}

{{item:e-primitive}}

### Moving a digit from the end to the front

A number whose last digit moves to the front is rotated the other way. If $N$ has $k$ digits and last digit $d$, moving it to the front gives $\frac{N-d}{10}+d\cdot10^{k-1}$. A condition such as "the moved number is $4N$" becomes a congruence for the length $k$.

### Practice

{{item:p-front}}

{{item:p-rot17}}

{{item:p-necklace}}`
    },
    "N3.8.5": {
      body: String.raw`### Counting with a running remainder

To count numerals with a divisibility condition, read the digits from the left and keep the remainder of the part read so far. Appending a digit $d$ to a prefix of value $P$ gives $bP+d$, so the new remainder depends only on the old remainder and $d$.

:::theorem states | Counting by states
Let $m\ge2$, and count numerals of a fixed length in base $b$ subject to conditions on the digits and on the remainder modulo $m$.
1. If two prefixes of the same length have the same remainder modulo $m$, and the same value of any other quantity the remaining conditions depend on (the digits already used, a digit sum), then they have the same number of completions. So the count is a sum over states of (number of prefixes in the state) $\times$ (number of completions from it).
2. When digits are chosen in outer pairs, as in a palindrome or a numeral tied to its reversal, the pair $\left(d_{n-1-j},d_j\right)$ contributes $d_{n-1-j}b^{n-1-j}+d_jb^j$, so its effect on the remainder uses both place weights.
3. If $m\mid b^t$, divisibility by $m$ depends only on the last $t$ digits. If $m\mid b^t+1$, then $b^t\equiv-1$, and the remainder is the alternating sum of the blocks of $t$ digits.
:::

__Proof.__ 1. The completions of a prefix are the strings that make the whole numeral satisfy the conditions. The final remainder is $b^{\ell}P+Q$, where $Q$ is the completion and $\ell$ its length, so it depends on $P$ only through $P$ modulo $m$, and the other conditions depend on the prefix only through the quantities named.

2. This is the place-value expansion grouped in pairs.

3. Write the numeral as $Hb^t+L$ with $L<b^t$. If $m\mid b^t$, it is $\equiv L$. If $b^t\equiv-1$, each block of $t$ digits enters with a sign that alternates. $\square$

Part 3 handles a modulus that shares a factor with the base. Split it as $m=m_1m_2$, where $m_1$ divides a power of $b$ and $\gcd(m_2,b)=1$. The factor $m_1$ is a condition on the last few digits. The factor $m_2$ is a remainder carried through the whole numeral.

{{item:e-pal7}}

{{item:c-pal11}}

### A search by blocks

When the question asks for the least numeral with a property, the states are explored in increasing order of length and then of prefix, and the first success is the answer. The state must carry everything the property depends on, here the digits already used.

{{item:e-smt20}}

### Practice

{{item:p-25}}

{{item:p-aime13}}

{{item:p-bmt24}}

{{item:p-hmmt11}}

{{item:p-aime03}}`
    },
    "N3.8.6": {
      body: String.raw`### The base as an unknown

A numeral with digits $d_k\dots d_0$ names a number in every base larger than its digits, namely $P(b)$ for the polynomial $P(x)=d_kx^k+\dots+d_1x+d_0$. When the base is unknown, the numeral is an equation in $b$.

:::theorem base | Numerals in an unknown base
Let $P(x)=d_kx^k+\dots+d_0$ with integer digits $d_i\ge0$, $d_k\ge1$ and $k\ge1$.
1. The numeral is valid in base $b$ exactly when $b$ is larger than every digit. On valid bases $P(b)$ is strictly increasing, so $P(b)=N$ has at most one solution.
2. In a valid base, $b^k\le P(b)<b^{k+1}$.
3. For integers $b$ and $c$, $P(b)\equiv P(c)\pmod{b-c}$. In particular $P(b)$ is congruent to the digit sum modulo $b-1$ and to $d_0-d_1+d_2-\cdots$ modulo $b+1$.
4. In base $b$, a fraction $\frac1n$ has a terminating expansion exactly when every prime factor of $n$ divides $b$.
:::

__Proof.__ 1. Each term $d_ix^i$ is nondecreasing for $x\ge0$, and $d_kx^k$ is strictly increasing.

2. $P(b)\ge d_kb^k\ge b^k$, and $P(b)\le(b-1)\left(b^k+\dots+1\right)=b^{k+1}-1$.

3. $b-c$ divides $b^i-c^i$ for every $i$.

4. $\frac1n$ terminates in base $b$ exactly when $\frac{b^t}n$ is an integer for some $t$, that is, when $n\mid b^t$. If every prime of $n$ divides $b$, a large $t$ works, and if a prime of $n$ does not divide $b$, it divides no power of $b$. $\square$

Part 1 often settles a problem by itself: a numeral read in a smaller base names a smaller number. Part 3 is the remainder of a polynomial: a divisibility question about $P(b)$ for all bases at once becomes a question about a fixed number. Part 4 says that termination depends only on which primes divide the base. So a sum over bases is organized by the set of primes the base contains, and nothing else about the base matters.

{{item:c-121}}

{{item:e-poly}}

{{item:e-aime26}}

### Palindromes in two bases

A two-digit palindrome $dd$ in base $b$ is $d(b+1)$. A three-digit palindrome $ded$ is $d\left(b^2+1\right)+eb$. So a number that is a palindrome in two bases solves a small system, and part 2 says which lengths are possible.

### Practice

{{item:p-arml14}}

{{item:p-aime23}}

{{item:p-ahsme67}}

{{item:p-smt13}}

{{item:p-gim24}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- An addition is a system of column equations $\sigma_j+c_j=z_j+bc_{j+1}$. With $k$ summands every carry is at most $k-1$, and reading a column backwards gives its digit sum from the carries on either side ({{ref:column}}).
- In $N+R$ paired columns hold the same digits. The equations are solved from both ends, and the last test is the seam (even length) or the parity of the central column (odd length) ({{ref:reverse}}).
- The digit sum drops by $9$ for each carry, the alternating sum changes by $\pm11$ according to the column of each carry, and $S(n+1)=S(n)+1-9t$ ({{ref:carrysum}}).
- Rotating a word of length $k$ multiplies its value by $b$ modulo $b^k-1$. The least period is an order after the gcd is removed, and the primitive words are counted by Möbius inversion ({{ref:rotate}}).
- Counting under a remainder condition merges prefixes by state, uses both place weights for outer pairs, and splits a modulus into the part that divides a power of the base and the part coprime to it ({{ref:states}}).
- In an unknown base a numeral is a polynomial: it increases with the base, it is pinned between $b^k$ and $b^{k+1}$, and it has fixed remainders modulo $b\pm1$. A fraction $\frac1n$ terminates when every prime of $n$ divides the base ({{ref:base}}).

### Signals to look for

- A sum of numerals with a given total, or digits restricted to a class: write the column equations and solve for the carries first.
- A numeral and its reversal, or any condition that pairs the first and last digits: process both ends, and expect the middle to decide.
- "Digit sum of $n$ and of $n+k$": count the carries of the addition.
- A digit moved from one end to the other, or a repeating block: multiply modulo $b^k-1$.
- "How many numerals divisible by $m$": a running remainder, and part 3 of {{ref:states}} when $m$ shares a factor with the base.
- An unknown base: monotonicity first, then the size bound, then remainders modulo $b\pm1$.

### Where this goes next

Chapter N3.9 turns from digits to floors. A floor sum is a lattice count shortened like a step of the Euclidean algorithm, and the quotients $\left\lfloor\frac Nk\right\rfloor$ fall into blocks, another way to reduce an infinite question to finitely many states.

### Reference cards

- [[digit-sum-carries]] How each carry lowers the digit sum.
- [[numeral-as-polynomial]] A numeral as a polynomial in its base.
- [[base-conversion]] Converting between bases.
- [[repeating-decimals]] The period of a repeating decimal.
- [[terminating-decimals]] When a fraction terminates.
- [[divisibility-rules]] Divisibility tests read from the digits.
- [[palindromes]] Numbers that read the same in both directions.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "A numeral plus its reversal",
      answer: "81",
      problem: String.raw`How many four-digit numbers $\underline a\,\underline b\,\underline c\,\underline d$ satisfy $\underline a\,\underline b\,\underline c\,\underline d+\underline d\,\underline c\,\underline b\,\underline a=11110$?`,
      solution: String.raw`__The columns.__ Let $c_1,c_2,c_3,c_4$ be the carries into the tens, hundreds, thousands and ten-thousands columns, each $0$ or $1$. Reading $11110$ from the units:
$$\begin{aligned}a+d&=0+10c_1,\\b+c+c_1&=1+10c_2,\\c+b+c_2&=1+10c_3,\\d+a+c_3&=1+10c_4,\end{aligned}$$
and $c_4=1$ is the leading digit.

__The outer pair.__ $a\ge1$, so $a+d=10$ and $c_1=1$. The thousands column then reads $10+c_3=11$, so $c_3=1$.

__The inner pair.__ The tens column gives $b+c=10c_2$, and the hundreds column gives $b+c=11-c_2$. So $10c_2=11-c_2$, which forces $c_2=1$ and $b+c=10$.

__Two independent choices.__ $a+d=10$ with $a\ge1$ has $9$ solutions, and so does $b+c=10$. The total is $9\cdot9=\boxed{81}$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`Repeat the analysis with the target $11010$. How many four-digit $\underline a\,\underline b\,\underline c\,\underline d$ give $\underline a\,\underline b\,\underline c\,\underline d+\underline d\,\underline c\,\underline b\,\underline a=11010$?`,
      solution: String.raw`The outer columns are as before: $a+d=10$, $c_1=1$, and the thousands column $10+c_3=11$ gives $c_3=1$. The tens column gives $b+c=10c_2$, and the hundreds column now reads $b+c+c_2=0+10c_3=10$. So $10c_2=10-c_2$, and $11c_2=10$ has no solution. The two inner columns demand different sums from the same pair: $\boxed{0}$.`
    },
    "c-carry": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Seven whole numbers, each less than $1000$, are added. What is the largest possible thousands digit of the total?`,
      solution: String.raw`By part 4 of {{ref:column}}, the part of the total above the hundreds is the carry $c_3\le k-1=6$, and seven copies of $999$ give $6993$. The answer is $\boxed{6}$.`
    },
    "e-odd": {
      kind: "example",
      title: "Every carry forced by parity",
      answer: "625",
      problem: String.raw`How many ordered pairs $(x,y)$ of four-digit numbers, all of whose digits are odd, satisfy $x+y=11110$?`,
      solution: String.raw`__The units.__ Two odd digits have an even sum between $2$ and $18$. The units digit of the total is $0$, so the sum is $10$ and $c_1=1$.

__The tens, hundreds and thousands.__ In each of these columns the total's digit is $1$, so the column reads $u+v+c_j=1+10c_{j+1}$. Since $c_j=1$ arrives from below, $u+v=10c_{j+1}$, and $u+v\ge2$ forces $u+v=10$ and $c_{j+1}=1$. By induction every column has digit sum $10$, and the last carry $c_4=1$ is the leading $1$ of $11110$.

__Five pairs in each column.__ The ordered pairs of odd digits with sum $10$ are $(1,9),(3,7),(5,5),(7,3),(9,1)$. With $5$ choices in each of the four columns there are $5^4=\boxed{625}$ pairs.

__Why parity decides.__ The equation of part 3 of {{ref:column}} gives each column sum from the carries on both sides. Here the parity of the column sum is known in advance, so each carry is determined before any digit is chosen.`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-ii-3",
      answer: "45",
      solution: String.raw`__The two rows.__ Let the top row be $a,b,c$ and the bottom row $d,e,f$. The rows give $\underline a\,\underline b\,\underline c+\underline d\,\underline e\,\underline f=999$. In the units column $c+f=9+10c_1$ with $c+f\le18$, so $c_1=0$ and $c+f=9$. The tens column is then $b+e=9+10c_2$, and the same argument gives $b+e=9$, $c_2=0$, and finally $a+d=9$ with no carry out. No column carries.

__The three columns.__ The columns are read top to bottom as $\underline a\,\underline d$, $\underline b\,\underline e$, $\underline c\,\underline f$, and their sum is
$$10(a+b+c)+(d+e+f)=99.$$
Substituting $d+e+f=27-(a+b+c)$ gives $9(a+b+c)+27=99$, so $a+b+c=8$.

Each choice of digits $a,b,c\ge0$ with $a+b+c=8$ determines $d=9-a$, $e=9-b$, $f=9-c$. The number of choices is $\binom{10}2=\boxed{45}$.`
    },
    "p-own-nine": {
      kind: "practice",
      title: "Nine digits in one addition",
      answer: "981",
      problem: String.raw`In the addition $\overline{ABC}+\overline{DEF}=\overline{GHI}$, each of the digits $1,2,\dots,9$ is used exactly once. Find the largest possible value of $\overline{GHI}$.`,
      solution: String.raw`Let $s$ be the sum of the six digits that are added, $z=G+H+I$, and $c$ the number of carries. Adding the column equations of {{ref:column}} over the three columns, each carry takes away $10$ in one column and adds $1$ in the next, so $s=z+9c$.

All nine digits are used, so $s+z=45$, and $2z+9c=45$. So $c$ is odd. The last column passes on no carry, because the total has three digits, so $c\le2$. That leaves $c=1$ and $z=18$, for every such addition.

The largest number with three different nonzero digits and digit sum $18$ is $981$: the first digit is $9$, the second is $8$, and the third must be $1$. It is reached by $746+235=981$. So the answer is $\boxed{981}$.`
    },
    "p-even": {
      kind: "practice",
      title: "Even digits",
      answer: "81",
      problem: String.raw`How many ordered pairs $(x,y)$ of four-digit numbers, all of whose digits are even, satisfy $x+y=13332$?`,
      solution: String.raw`__Parity of each column.__ Two even digits have an even sum. The total's digits are, from the units, $2,3,3,3$ and then $1$. A column with output digit $3$ must receive an odd carry, so the carry into the tens, the hundreds and the thousands is $1$. The last carry, $c_4=1$, is the leading digit.

__The column sums.__ By part 3 of {{ref:column}}, $\sigma_j=z_j+10c_{j+1}-c_j$. So
$$\begin{aligned}\sigma_0&=2+10-0=12,\\\sigma_1=\sigma_2=\sigma_3&=3+10-1=12.\end{aligned}$$

The ordered pairs of even digits with sum $12$ are $(4,8),(6,6),(8,4)$. They are all nonzero, so the leading digits are allowed. The count is $3^4=\boxed{81}$.`
    },
    "p-amc18": {
      kind: "practice",
      slug: "2018-amc-10a-25",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Numerals as polynomials.__ Let $R=\frac{10^n-1}9=11\dots1$ ($n$ ones). Then $A_n=aR$, $B_n=bR$, and
$$C_n=c\cdot\frac{10^{2n}-1}9=cR\left(10^n+1\right)=cR(9R+2).$$

__The equation.__ $C_n-B_n=A_n^2$ becomes $cR(9R+2)-bR=a^2R^2$. Dividing by $R$:
$$\left(9c-a^2\right)R+(2c-b)=0.$$

__Two values of $n$.__ Two values of $n$ give two different values of $R$, and a linear expression in $R$ that vanishes at two points has both coefficients $0$. So $a^2=9c$ and $b=2c$. Then $3\mid a$. $a=3$ gives $c=1$, $b=2$; $a=6$ gives $c=4$, $b=8$; $a=9$ gives $c=9$, $b=18$, which is not a digit. The largest sum is $6+8+4=18$: $\boxed{\textbf{(D)}}$.`
    },
    "e-bmt21": {
      kind: "example",
      slug: "2021-bmt-discrete-math-5",
      answer: "233",
      solution: String.raw`__The pair sums.__ The outer columns of $\underline a\,\underline b\,\underline c+\underline c\,\underline b\,\underline a$ both hold $s=a+c$, and the middle column holds $2b$. Here $a\ge1$ and $c\ge0$.

__No carry from the units.__ If $s\le9$, the units digit is $s$ and $c_1=0$. If also $2b\le9$, the total is $\underline s\,\underline{2b}\,\underline s$, a palindrome. If $2b\ge10$, the hundreds column receives a carry and its digit is $s+1\ne s$, unless $s+1=10$; then the total is $1\,0\,(2b-10)\,9$, which is not a palindrome. So this case gives $s\le9$ and $b\le4$.

__A carry from the units.__ If $s\ge10$, the total has four digits, $1$ followed by the hundreds, tens and units digits. The units digit is $s-10$, so a palindrome needs $s-10=1$, $s=11$. Then the hundreds digit is $s-10+c_2=1+c_2$ and the tens digit is $2b+1-10c_2$, and they must be equal. With $c_2=0$ this is $2b+1=1$, so $b=0$. With $c_2=1$ it is $2b-9=2$, impossible.

The first case has $\sum_{s=1}^9s=45$ pairs $(a,c)$ (part 4 of {{ref:reverse}}: $s+1$ pairs, less the one with $a=0$) and $5$ values of $b$, so $225$. The second has $s=11$, $b=0$ and $19-11=8$ pairs. The total is $225+8=\boxed{233}$.`
    },
    "c-mid": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`How many five-digit $N$ satisfy $N+R=99999$, where $R$ is the reversal of $N$?`,
      solution: String.raw`The total has five digits, so $c_5=0$. The top column is $s_0+c_4=9$, so $s_0\le9$, and the units column $s_0=9+10c_1$ then gives $c_1=0$, $s_0=9$, $c_4=0$. The second pair works the same way: $c_2=0$, $s_1=9$, $c_3=0$. The central column reads $2d_2=9$, an even number equal to an odd one. By part 3 of {{ref:reverse}}, $\boxed{0}$.`
    },
    "e-mid": {
      kind: "example",
      title: "The central column decides",
      answer: "64",
      problem: String.raw`How many five-digit numbers $N$ satisfy $N+R=121121$, where $R$ is the reversal of $N$?`,
      solution: String.raw`__The outer pair.__ Let $s_0=d_0+d_4$ and $s_1=d_1+d_3$. The target's digits from the units are $1,2,1,1,2$, with $c_5=1$ on top. The units column gives $s_0=1+10c_1$. The top column gives $s_0+c_4=2+10=12$. If $c_1=0$, then $s_0=1$ and $c_4=11$, impossible. So $c_1=1$, $s_0=11$ and $c_4=1$.

__The second pair.__ The tens column gives $s_1+1=2+10c_2$, so $s_1=1+10c_2$. The thousands column gives $s_1+c_3=1+10c_4=11$.

__The central column.__ It reads $2d_2+c_2=1+10c_3$. The left side has the parity of $c_2$ and the right side is odd, so $c_2=1$. Then $s_1=11$, the thousands column gives $c_3=0$, and the central column gives $2d_2+1=1$, so $d_2=0$.

Here $s_0=11$ with $d_4\ge1$: $19-11=8$ pairs. $s_1=11$: $8$ pairs. $d_2=0$: one choice. So $8\cdot8=\boxed{64}$.

The carry $c_2$ was not decided by either end; only the parity of the central column fixed it.`
    },
    "p-arml10": {
      kind: "practice",
      slug: "2010-arml-local-individual-9",
      answer: "630",
      solution: String.raw`__The difference.__ $x=999(A-D)+90(B-C)$, with $A,B,C,D$ distinct and nonzero, so $A\ne D$ and $B\ne C$, and $|B-C|\le8$.

__The outer pair.__ If $A-D\ge2$, then $x\ge1998-720>999$. If $A-D\le-1$, then $x\le-999+720<0$. So $A-D=1$ and $x=999+90(B-C)$.

__The inner pair.__ $x\le999$ needs $B-C<0$, and then $x=999+90(B-C)$ runs from $999-720=279$ (at $B-C=-8$) to $999-90=909$ (at $B-C=-1$). Both are attained, for example by $3192$ and $3452$. The difference is $909-279=\boxed{630}$.`
    },
    "p-rev4": {
      kind: "practice",
      title: "A carry from the middle",
      answer: "8",
      problem: String.raw`How many four-digit numbers $N$ satisfy $N+R=9988$, where $R$ is the reversal of $N$?`,
      solution: String.raw`__The outer pair.__ The total has four digits, so $c_4=0$, and the top column reads $s_0+c_3=9$. The units column gives $s_0=8+10c_1$. As $s_0\le9$, $c_1=0$ and $s_0=8$, so $c_3=1$.

__The seam.__ The digits of $9988$ from the units are $8,8,9,9$. The tens column gives $s_1+c_1=8+10c_2$, so $s_1=8+10c_2$, and the hundreds column gives $s_1+c_2=9+10c_3=19$. With $c_2=0$ this reads $8=19$; with $c_2=1$ it reads $18+1=19$. So $c_2=1$ and $s_1=18$, which forces both middle digits to be $9$.

Here $s_0=8$ with leading digit at least $1$: $9-1=8$ pairs. $s_1=18$: one pair. The answer is $\boxed{8}$.`
    },
    "p-rev6": {
      kind: "practice",
      title: "Six digits and the seam",
      answer: "512",
      problem: String.raw`How many six-digit numbers $N$ satisfy $N+R=1222221$, where $R$ is the reversal of $N$?`,
      solution: String.raw`__From both ends.__ Write $s_0,s_1,s_2$ for the three pair sums. The target has digits $1,2,2,2,2,2$ from the units and $c_6=1$ on top.
- Units and top: $s_0=1+10c_1$ and $s_0+c_5=12$. $c_1=0$ would give $c_5=11$, so $c_1=1$, $s_0=11$, $c_5=1$.
- Tens and fifth column: $s_1=1+10c_2$ and $s_1+c_4=12$. The same argument gives $c_2=1$, $s_1=11$, $c_4=1$.

__The seam.__ The middle columns are $s_2+1=2+10c_3$ and $s_2+c_3=2+10c_4=12$. So $1+10c_3=12-c_3$, giving $c_3=1$ and $s_2=11$. The seam is consistent.

Every pair sums to $11$, with $8$ ordered pairs each (the leading digit is at least $2$ automatically). The answer is $8^3=\boxed{512}$.`
    },
    "p-duke15": {
      kind: "practice",
      slug: "2015-duke-math-meet-individual-4",
      answer: "1089",
      solution: String.raw`__The ends.__ Let $N$ have $k$ digits and $9N=R$, its reversal. Then $9N$ also has $k$ digits, so $N<\frac{10^k}9$: the first digit of $N$ is $1$, and the second is $0$ or $1$. The last digit of $R=9N$ is the first digit of $N$, which is $1$, so the last digit of $N$ is $9$ ($9\cdot9=81$).

__Small lengths.__ For $k\le2$ the second digit, or the only digit, would have to be both $9$ and at most $1$. For $k=3$: $N=\underline1\,\underline e\,\underline9$ with $e\le1$, and $9N\ge9\cdot109=981$ must equal $\underline9\,\underline e\,\underline1$, so $981+90e=901+10e$, impossible.

__Four digits.__ $N=\underline1\,\underline0\,\underline e\,\underline9$ or $\underline1\,\underline1\,\underline e\,\underline9$. In the first case $9(1009+10e)=9081+90e$ must equal $\underline9\,\underline e\,\underline0\,\underline1=9001+100e$, so $10e=80$ and $e=8$: $N=1089$, and $9\cdot1089=9801$. Every four-digit candidate of the second kind exceeds $1099$, so the smallest is $\boxed{1089}$.`
    },
    "c-alt": {
      kind: "checkpoint",
      answer: "11",
      q: String.raw`$5097+3958=9055$. Compute $A(5097)+A(3958)-A(9055)$.`,
      solution: String.raw`$A(5097)=7-9+0-5=-7$, $A(3958)=8-5+9-3=9$ and $A(9055)=5-5+0-9=-9$, so the value is $-7+9+9=\boxed{11}$. The carries are $c_1=c_2=c_3=1$ (out of the units, tens and hundreds) and $c_4=0$, and part 2 of {{ref:carrysum}} gives $11(1-1+1-0)=11$.`
    },
    "e-aime15": {
      kind: "example",
      slug: "2015-aime-i-8",
      answer: "695",
      solution: String.raw`__Two carries.__ $s(864)=18$, so part 1 of {{ref:carrysum}} gives
$$20+18-20=9C,$$
and the addition $n+864$ has exactly $C=2$ carries.

__Three digits suffice.__ A number with at most two digits has digit sum at most $18$. So $n\ge100$, and we look for a three-digit $n=\underline c\,\underline b\,\underline a$ first. Its columns are $a+4$, then $b+6+c_1$, then $c+8+c_2$. A carry out of the hundreds lands in an empty thousands column and stops there, so the two carries come from two of the three columns.
- __Units and tens.__ No carry out of the hundreds needs $c+9\le9$, so $c=0$, and $a+b\le18<20$.
- __Units and hundreds.__ No carry out of the tens needs $b+7\le9$, so $b\le2$. Then $a+c=20-b\ge18$ forces $a=c=9$ and $b=2$: $n=929$.
- __Tens and hundreds.__ No carry out of the units needs $a\le5$; the tens carry needs $b\ge4$; the hundreds carry needs $c\ge1$. To make $n$ small, make $c$ small: $c=20-a-b\ge20-5-9=6$, with equality at $a=5$, $b=9$. So $n=695$.

The smallest is $\boxed{695}$, and indeed $695+864=1559$, with digit sums $20$ and $20$.`
    },
    "c-trail": {
      kind: "checkpoint",
      answer: "126",
      q: String.raw`A positive integer $k$ has digit sum $152$ and ends in exactly three nines. What is $S(k+1)$?`,
      solution: String.raw`By part 3 of {{ref:carrysum}}, $S(k+1)=152+1-9\cdot3=\boxed{126}$.`
    },
    "c-digit": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which statement is true for every positive integer $n$?`,
      choices: [String.raw`$S(n+1)=S(n)+1$`, String.raw`$S(n+1)-S(n)$ leaves the remainder $1$ on division by $9$.`, String.raw`$S(2n)=2S(n)$`, String.raw`$S(n+9)=S(n)$`],
      solution: String.raw`(B). By part 3 of {{ref:carrysum}} the difference is $1-9t$. The tempting (D) holds for many $n$ ($S(10)=S(1)$, $S(14)=S(5)$), but only the remainder modulo $9$ is forced: $S(99)=18$ and $S(108)=9$. (A) and (C) are true exactly when the addition has no carries: $S(9)=9$ but $S(10)=1$, and $S(5)=5$ but $S(10)=1$.`
    },
    "e-eleven": {
      kind: "example",
      title: "Two consecutive digit sums divisible by 11",
      answer: "2899999",
      problem: String.raw`Find the smallest positive integer $n$ such that both $S(n)$ and $S(n+1)$ are divisible by $11$.`,
      solution: String.raw`__The number of trailing nines.__ Let $n$ end in exactly $t$ nines. By part 3 of {{ref:carrysum}}, $S(n+1)-S(n)=1-9t$, and this must be divisible by $11$. Since $9\cdot5=45=4\cdot11+1$, the condition is $t\equiv5\pmod{11}$, so $t\ge5$.

__The other digits.__ Take $t=5$; a larger $t$ means at least $16$ trailing nines. Write $n=10^5m+99999$, where the last digit of $m$ is not $9$. Then $S(n)=S(m)+45$, and $11\mid S(n)$ means $S(m)\equiv-45\equiv10\pmod{11}$. The smallest $m$ has $S(m)=10$ and last digit not $9$. One digit cannot reach $10$; among two-digit numbers with digit sum $10$, the smallest is $19$, which ends in $9$, and the next is $28$.

So $n=\boxed{2899999}$, with $S(n)=55$ and $S(n+1)=S(2900000)=11$.`
    },
    "p-smt19": {
      kind: "practice",
      slug: "2019-smt-discrete-5",
      answer: "90",
      solution: String.raw`__The possible values.__ If $k$ ends in exactly $t$ nines, part 3 of {{ref:carrysum}} gives $S(k+1)=153-9t$. This is a multiple of $5$ when $9t\equiv153\equiv3\pmod5$, that is, $4t\equiv3$, so $t\equiv2\pmod5$. The values are $t=2,7,12$, giving $135$, $90$ and $45$; $t=17$ gives $0$, which is not the digit sum of a positive integer.

__They occur.__ For $t=12$ take twelve nines (sum $108$) preceded by digits summing to $44$ whose last digit is not $9$, such as $9,9,9,9,8$. The cases $t=2$ and $t=7$ work the same way. The difference is $135-45=\boxed{90}$.`
    },
    "p-aime99": {
      kind: "practice",
      slug: "1999-aime-5",
      answer: "223",
      solution: String.raw`__The values of $T$.__ Let $C$ be the number of carries when $2$ is added to $x$. Part 1 of {{ref:carrysum}} gives $S(x)+2-S(x+2)=9C$, so $T(x)=|2-9C|$. With no carry $T(x)=2$; with $C\ge1$ carries, $T(x)=9C-2$.

__Every $C$ occurs.__ $x=10^C-1$, a string of $C$ nines, has $C$ carries ($x+2=10^C+1$). So the values are $2$ and $9C-2$ for every $C\ge1$.

__The bound on $C$.__ $9C-2\le1999$ means $C\le222$. With the value $2$, there are $222+1=\boxed{223}$ values.`
    },
    "p-amc07": {
      kind: "practice",
      slug: "2007-amc-10a-25",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Modulo $9$.__ $n$, $S(n)$ and $S(S(n))$ are all congruent modulo $9$, so $3n\equiv2007\equiv0\pmod9$ and $3\mid n$.

__A short range.__ $n<2007$, so $S(n)\le1+9+9+9=28$ and $S(S(n))\le S(19)=10$. Hence $n\ge2007-38=1969$.

__The check.__ The multiples of $3$ from $1971$ to $2004$ give
$$\begin{array}{c|cccccc}n&1971&1974&1977&1980&1983&1986\\\hline\Sigma&1998&1998&2007&2007&2007&2016\end{array}$$
$$\begin{array}{c|cccccc}n&1989&1992&1995&1998&2001&2004\\\hline\Sigma&2025&2016&2025&2034&2007&2016\end{array}$$
where $\Sigma=n+S(n)+S(S(n))$.
The solutions are $1977,1980,1983,2001$: four values, $\boxed{\textbf{(D)}}$.`
    },
    "p-hmmt02": {
      kind: "practice",
      slug: "2002-hmmt-february-algebra-9",
      answer: "501",
      solution: String.raw`__The binary version of part 3.__ The proof of part 3 of {{ref:carrysum}} works in any base: if $n$ ends in exactly $t$ digits $b-1$, then adding $1$ makes $t$ carries and the digit sum changes by $1-(b-1)t$. In base $2$, if $n$ ends in exactly $t$ ones, then $f(n+1)=f(n)+1-t$.

__The condition.__ $f(n)=f(n+1)$ exactly when $t=1$: $n$ ends in $01$ in base $2$, that is, $n\equiv1\pmod4$.

The list $1,5,\dots,2001$ gives $\frac{2001-1}4+1=\boxed{501}$ values.`
    },
    "e-cyclic": {
      kind: "example",
      title: "The rotations of 142857",
      answer: "6",
      problem: String.raw`For how many positive integers $n$ is $n\cdot142857$ a rotation of $142857$, that is, a six-digit number obtained by moving some initial block of the digits $1,4,2,8,5,7$ (possibly none) to the end?`,
      solution: String.raw`__The value as a fraction of $M$.__ $142857=\frac{999999}7=\frac M7$ with $M=10^6-1$. By part 1 of {{ref:rotate}}, $r$ rotations give the remainder of $10^r\cdot\frac M7$ on division by $M$, which is $\frac M7\cdot\left(10^r\bmod7\right)$.

__The six rotations.__ The powers $10^0,\dots,10^5$ leave remainders $1,3,2,6,4,5$ modulo $7$. So the rotations are $j\cdot142857$ for $j=1,\dots,6$, as {{ref:fig:wheel}} shows:
$$\begin{gathered}142857,\ 428571,\ 285714,\\857142,\ 571428,\ 714285.\end{gathered}$$

__Larger multipliers.__ $7\cdot142857=999999$ is the all-nines word, which is not a rotation; for $n\ge8$ the product has seven digits. The answer is $\boxed{6}$.`
    },
    "c-thirteen": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`The repeating block of $\frac1{13}$ is the word $076923$. For how many $n$ with $1\le n\le12$ is $n\cdot076923$, written with six digits, a rotation of $076923$?`,
      solution: String.raw`The word has value $\frac{999999}{13}$, and by part 1 of {{ref:rotate}} its rotations are $\frac{999999}{13}\cdot\left(10^r\bmod13\right)$. The powers of $10$ modulo $13$ are $1,10,9,12,3,4$, and then they repeat. So $n\in\{1,3,4,9,10,12\}$: $\boxed{6}$ values. The other six multiples are the rotations of $153846=2\cdot076923$.`
    },
    "c-period": {
      kind: "checkpoint",
      answer: "5",
      q: String.raw`How long is the repeating block of $\frac1{41}$?`,
      solution: String.raw`The length is the order of $10$ modulo $41$, which divides $40$. $10^2=100\equiv18$ and $10^4\equiv18^2=324\equiv-4$, so $10^5\equiv-40\equiv1$, while $10^1\not\equiv1$. The order is $\boxed{5}$, and $\frac1{41}=0.\overline{02439}$.`
    },
    "e-primitive": {
      kind: "example",
      title: "Classes of six-digit strings",
      answer: "166485",
      problem: String.raw`Two strings of six decimal digits (leading zeros allowed) are equivalent if one is a rotation of the other. How many equivalence classes contain exactly six strings?`,
      solution: String.raw`__Classes and periods.__ The class of a word consists of its distinct rotations. By part 2 of {{ref:rotate}}, a word with least period $r$ has exactly $r$ distinct rotations. So a class has six strings exactly when its words have least period $6$.

__Counting primitive words.__ The divisors of $6$ are $1,2,3,6$, with $\mu(6)=1$, $\mu(3)=-1$, $\mu(2)=-1$, $\mu(1)=1$. Part 4 gives
$$P(6)=10^6-10^3-10^2+10=998910.$$
Without the Möbius function: subtract the $10^3$ words of period $3$ and the $10^2$ of period $2$, and add back the $10$ words of period $1$, which were subtracted twice.

__The classes.__ Each class holds six primitive words, so there are $\frac{998910}6=\boxed{166485}$ classes.`
    },
    "p-front": {
      kind: "practice",
      title: "Moving the 4",
      answer: "102564",
      problem: String.raw`Find the smallest positive integer $N$ whose last digit is $4$ and which becomes $4N$ when that last digit is moved to the front.`,
      solution: String.raw`__The equation.__ Let $N=10x+4$, where $x$ has $m$ digits. Moving the $4$ to the front gives $4\cdot10^m+x$, so
$$4\cdot10^m+x=40x+16,\qquad39x=4\left(10^m-4\right).$$

__The congruence.__ As $\gcd(4,39)=1$, we need $10^m\equiv4\pmod{39}$. Modulo $3$ this always holds. Modulo $13$ the powers of $10$ run $1,10,9,12,3,4$, so the least $m$ is $5$.

__The number.__ $x=\frac{4\cdot99996}{39}=10256$, which has five digits as required. So $N=\boxed{102564}$, and $4\cdot102564=410256$.`
    },
    "p-rot17": {
      kind: "practice",
      title: "The block of one seventeenth",
      answer: "16",
      problem: String.raw`The repeating block of $\frac1{17}$ is the word $0588235294117647$. For how many $k$ with $1\le k\le16$ is $k$ times this word, written with sixteen digits, a rotation of it?`,
      solution: String.raw`__The rotations.__ The word has value $W=\frac{10^{16}-1}{17}$. By part 1 of {{ref:rotate}}, its $r$-th rotation has value $W\cdot\left(10^r\bmod17\right)$.

__The order of $10$.__ $10^2=100\equiv-2$, $10^4\equiv4$, $10^8\equiv16\equiv-1\pmod{17}$. So $10^{16}\equiv1$, while $10^8\not\equiv1$, and the order of $10$ is $16$. The powers $10^0,\dots,10^{15}$ are then $16$ distinct nonzero residues, which is all of them.

Every $k$ from $1$ to $16$ is some $10^r\bmod17$, so $kW$ is a rotation in all $\boxed{16}$ cases.`
    },
    "p-necklace": {
      kind: "practice",
      title: "Binary strings that are not repeats",
      answer: "4020",
      problem: String.raw`How many binary strings of length $12$ are not of the form $UU\cdots U$ for a shorter string $U$?`,
      solution: String.raw`__Primitive words.__ These are the words of least period $12$. A repeat has least period dividing $12$ and smaller than $12$, so it has period $6$ or period $4$ (a period of $1$, $2$ or $3$ divides one of these).

__Inclusion and exclusion.__ There are $2^6$ words of period $6$ and $2^4$ of period $4$. A word with both periods has period $\gcd(6,4)=2$, and there are $2^2$ of them. So
$$\begin{aligned}2^{12}-2^6-2^4+2^2&=4096-64-16+4\\&=\boxed{4020},\end{aligned}$$
which is $P(12)$ in part 4 of {{ref:rotate}}.`
    },
    "e-pal7": {
      kind: "example",
      title: "Six-digit palindromes divisible by 7",
      answer: "140",
      problem: String.raw`How many six-digit palindromes $\underline a\,\underline b\,\underline c\,\underline c\,\underline b\,\underline a$ are divisible by $7$?`,
      solution: String.raw`__The pair weights.__ By part 2 of {{ref:states}}, the outer pair contributes $a\left(10^5+1\right)$, the next pair $b\left(10^4+10\right)$ and the middle pair $c\left(10^3+10^2\right)$:
$$\underline a\,\underline b\,\underline c\,\underline c\,\underline b\,\underline a=100001a+10010b+1100c.$$

__Modulo $7$.__ $100001=7\cdot14285+6$, $10010=7\cdot1430$ and $1100=7\cdot157+1$. So the palindrome is $\equiv6a+c\equiv c-a\pmod7$, and the condition is $c\equiv a\pmod7$, with $b$ free.

For $a=1,2,7,8,9$ there are two digits $c\equiv a$ (for instance $c\in\{0,7\}$ when $a=7$), and for $a=3,4,5,6$ only $c=a$. That gives $5\cdot2+4=14$ pairs $(a,c)$, and with ten choices of $b$ the count is $\boxed{140}$.`
    },
    "c-pal11": {
      kind: "checkpoint",
      answer: "90",
      q: String.raw`How many four-digit palindromes are divisible by $11$?`,
      solution: String.raw`By part 3 of {{ref:states}} with $b=10$, $t=1$ and $10\equiv-1\pmod{11}$, the remainder is the alternating digit sum, which for $\underline a\,\underline b\,\underline b\,\underline a$ is $a-b+b-a=0$. All $9\cdot10=\boxed{90}$ of them are divisible by $11$; indeed $1001a+110b=11(91a+10b)$.`
    },
    "e-smt20": {
      kind: "example",
      slug: "2020-smt-discrete-4",
      answer: "351480",
      solution: String.raw`__The two factors.__ $2020=20\cdot101$. A multiple of $20$ ends in $0$ with an even tens digit $t$, and $t\ne0$ since the digits are distinct. For $101$, part 3 of {{ref:states}} applies with $10^2\equiv-1\pmod{101}$: split the number into two-digit blocks from the right, $N=10^4A+10^2B+C$ with $C=10t$, and the condition is
$$A-B+C\equiv0\pmod{101}.$$

__Four and five digits.__ With four digits, $A=0$ and $B\equiv C$ forces $B=C$, a repeated pair of digits. With five digits, $A$ is a single digit and $-78\le A-B+10t\le89$, so $B=A+10t$: the digits read $A,t,A,t,0$, again repeated.

__Six digits.__ Now $A=\underline p\,\underline q$ with $p\ge1$, and $A-B+10t$ lies between $-69$ and $179$, so it is $0$ or $101$.
- If it is $0$, then $B=A+10t$ has the same units digit as $A$: a repeat.
- If it is $101$, then $B=A+10t-101\ge0$. For $q\ge1$, $B$ has digits $p+t-10$ and $q-1$; for $q=0$, digits $p+t-11$ and $9$. Either way $p+t\ge10$, and with $t\le8$ this needs $p\ge2$.

__The least.__ $p=2$ forces $t=8$ and the digit $p+t-10=0$, which repeats the final $0$; the case $q=0$ would need $p+t\ge11$. So $p\ge3$. With $p=3$: $A-B+10t=101$ needs $30+q+10t\ge101$ with $t$ even, so $t=8$, and $N$ has digits $3,q,1,q-1,8,0$. The smallest $q$ that keeps them distinct is $5$ ($q=0,1,2,3,4$ each clash). So $N=\boxed{351480}=2020\cdot174$.`
    },
    "p-25": {
      kind: "practice",
      title: "Distinct digits and 25",
      answer: "154",
      problem: String.raw`How many four-digit numbers with four distinct digits are divisible by $25$?`,
      solution: String.raw`By part 3 of {{ref:states}} with $25\mid10^2$, only the last two digits matter: $00$, $25$, $50$ or $75$, and $00$ repeats a digit.
- Ending $25$ or $75$: the first digit avoids $0$ and the two used digits ($7$ choices), the second avoids the first and the two used ($7$): $49$ each.
- Ending $50$: the first digit avoids $0$ and $5$ ($8$ choices), the second avoids those and the first ($7$): $56$.

The total is $49+49+56=\boxed{154}$.`
    },
    "p-aime13": {
      kind: "practice",
      slug: "2013-aime-i-2",
      answer: "200",
      solution: String.raw`Write $n=\underline a\,\underline b\,\underline c\,\underline d\,\underline a$. Divisibility by $5$ makes the last digit $0$ or $5$, and the first digit is not $0$, so $a=5$. The digit sum $10+b+c+d$ is divisible by $5$ exactly when $b+c+d\equiv0\pmod5$. For each of the $100$ choices of $b,c$, the digit $d$ is fixed modulo $5$, which leaves $2$ digits. The count is $100\cdot2=\boxed{200}$.`
    },
    "p-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-november-general-8",
      answer: "99",
      solution: String.raw`__Three digits in base 11.__ $121=11^2$ and $1331=11^3$, so $x=\underline a\,\underline b\,\underline c_{\,11}=121a+11b+c$ with $1\le a\le10$, and the condition is $c>a$ (which also excludes $x=121$).

__Modulo $5$.__ $121\equiv11\equiv1\pmod5$, so $x\equiv a+b+c\pmod5$. For each pair $a<c$, the middle digit $b\in\{0,\dots,10\}$ must satisfy $b\equiv-(a+c)\pmod5$. The residue $0$ has three such $b$ ($0,5,10$) and every other residue two.

There are $\binom{10}2=45$ pairs $1\le a<c\le10$. Those with $a+c\equiv0\pmod5$ are $\{5,10\}$ and the $4+4$ pairs taking one number from each of the classes $\{1,6\},\{4,9\}$ or $\{2,7\},\{3,8\}$: nine in all. So the count is $45\cdot2+9=\boxed{99}$.`
    },
    "p-aime03": {
      kind: "practice",
      slug: "2003-aime-i-9",
      answer: "615",
      solution: String.raw`Let $s$ be the common sum. By part 4 of {{ref:reverse}}, the leading pair (first digit at least $1$) has $s$ choices for $1\le s\le9$ and $19-s$ for $s\ge10$, and the trailing pair has $s+1$ and $19-s$. So the count is
$$\begin{aligned}&\sum_{s=1}^9s(s+1)+\sum_{s=10}^{18}(19-s)^2\\&\quad=(285+45)+285=\boxed{615}.\end{aligned}$$`
    },
    "p-bmt24": {
      kind: "practice",
      slug: "2024-bmt-discrete-math-6",
      answer: "6020",
      solution: String.raw`__A power of 6.__ $6^3=216=5\cdot43+1$, so $6^3\equiv1$, $6^4\equiv6$ and $6^2=36$ modulo $43$. For $N=\underline a\,\underline b\,\underline c\,\underline d\,\underline e_{\,6}$:
$$\begin{aligned}N&\equiv6a+b+36c+6d+e\\&=6u+v+36c\pmod{43},\end{aligned}$$
where $u=a+d$ and $v=b+e$.

__The condition.__ The digits are $1,\dots,5$, so $u+v+c=15$. Substituting $v=15-u-c$ gives $N\equiv5u+35c+15=5(u+7c+3)$, and since $\gcd(5,43)=1$ the condition is $43\mid u+7c+3$. Here $3\le u\le9$ and $1\le c\le5$, so $u+7c+3$ lies between $13$ and $47$ and must equal $43$. Then $u=40-7c$ is between $3$ and $9$ only for $c=5$, $u=5$, and $v=5$.

__The greatest.__ The pairs $\{a,d\}$ and $\{b,e\}$ are $\{1,4\}$ and $\{2,3\}$ in some order. The largest numeral takes $a=4$, then $b=3$: $N=43512_6=5184+648+180+6+2=\boxed{6020}$, and $6020=43\cdot140$.`
    },
    "c-121": {
      kind: "checkpoint",
      answer: "11",
      q: String.raw`In which base $b$ does the numeral $121_b$ equal $144$?`,
      solution: String.raw`$121_b=b^2+2b+1=(b+1)^2=144$, so $b=\boxed{11}$. By part 1 of {{ref:base}}, there is no other.`
    },
    "e-poly": {
      kind: "example",
      title: "One numeral, every base",
      answer: "2",
      problem: String.raw`For how many bases $b\ge5$ is the number $2024_b$ divisible by $b-1$? Show also that it is divisible by $b+1$ in every base $b\ge5$.`,
      solution: String.raw`__Modulo $b-1$.__ By part 3 of {{ref:base}}, $2024_b\equiv2+0+2+4=8\pmod{b-1}$. So $b-1$ must divide $8$, and $b-1\ge4$ leaves $b-1\in\{4,8\}$: $b=5$ or $b=9$. Checking, $2024_5=264=4\cdot66$ and $2024_9=1480=8\cdot185$. The answer is $\boxed{2}$.

__Modulo $b+1$.__ The alternating sum from the units digit is $4-2+0-2=0$, so $b+1$ divides $2024_b$ in every base. As a polynomial, $2x^3+2x+4=2(x+1)\left(x^2-x+2\right)$.`
    },
    "e-aime26": {
      kind: "example",
      slug: "2026-aime-ii-4",
      answer: "279",
      solution: String.raw`__Monotonicity.__ Let $n$ have digits $d_k\dots d_0$ and read them as the polynomial $P$, so that $n=P(10)$ and $f(n)=P(b)$ with $b=\max d_i+1\le10$. If $n$ has at least two digits, part 1 of {{ref:base}} says $P$ is strictly increasing on valid bases, so $P(b)=P(10)$ only when $b=10$, that is, when $n$ has a digit $9$. A one-digit $n$ gives $f(n)=n$ in every base.

__Numbers with a digit $9$.__
- One digit: $9$ numbers.
- Two digits with a $9$: $90$ to $99$, and $19,29,\dots,89$: $18$ numbers.
- Three digits with a $9$: $900-8\cdot9\cdot9=252$.

The total is $9+18+252=\boxed{279}$.`
    },
    "p-arml14": {
      kind: "practice",
      slug: "2014-arml-individual-7",
      answer: "105",
      solution: String.raw`__The lengths.__ $N>20$ has at least two digits in base $20$. A number below $196=14^2$ has at most two digits in base $14$, and below $400=20^2$ at most two in base $20$.

__Two digits in both.__ A two-digit palindrome $\underline d\,\underline d$ is $d(b+1)$. So $N$ is $21d$ with $d\le19$ and $15e$ with $e\le13$. The least common multiple of $21$ and $15$ is $105=5\cdot21=7\cdot15$, and the digits $d=5$ and $e=7$ are valid.

__Nothing smaller.__ Every $N$ with $20<N<105$ is below $196$, so it has two digits in base $14$, and the only way to be a palindrome in both bases is the case above. So $N=\boxed{105}$.`
    },
    "p-aime23": {
      kind: "practice",
      slug: "2023-aime-ii-2",
      answer: "585",
      solution: String.raw`__Base 8 above the answer.__ Numbers from $512=8^3$ to $999$ have four digits in base $8$, with leading digit $1$. A four-digit palindrome $\underline1\,\underline b\,\underline b\,\underline1_{\,8}$ is $513+72b$, which for $b=0,\dots,7$ gives
$$513,\ 585,\ 657,\ 729,\ 801,\ 873,\ 945,\ 1017.$$

__Base 10.__ Of those below $1000$, only $585$ is a palindrome in base $10$. So the greatest is $\boxed{585}=1111_8$.`
    },
    "p-ahsme67": {
      kind: "practice",
      slug: "1967-ahsme-16",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__The base.__ $(b+2)(b+5)(b+6)=b^3+13b^2+52b+60$ must equal $3b^3+b^2+4b+6$. Reducing modulo $b$ (part 3 of {{ref:base}} with $c=0$) gives $60\equiv6$, so $b\mid54$. The digit $6$ needs $b\ge7$, so $b\in\{9,18,27,54\}$, and the equation $2b^3-12b^2-48b-54=0$, or $b^3-6b^2-24b-27=0$, holds at $b=9$: $729-486-216-27=0$. The other three candidates fail: for $b\ge18$, $b^3-6b^2-24b-27=b\left(b(b-6)-24\right)-27\ge18(18\cdot12-24)-27>0$.

__The sum.__ $s=(b+2)+(b+5)+(b+6)=3b+13=40=4\cdot9+4$, which is $44_9$: $\boxed{\textbf{(B)}}$.`
    },
    "p-smt13": {
      kind: "practice",
      slug: "2013-smt-advanced-6",
      answer: "39",
      solution: String.raw`__The condition.__ $x+\frac yb=k\cdot\frac xy$ means $y(xb+y)=kxb$. Since $xb$ divides $y\cdot xb$, a positive integer $k$ exists exactly when $xb\mid y^2$.

__Neat bases.__ If $b$ is divisible by $p^2$ for a prime $p$, take $x=1$ and $y=\frac bp<b$: then $b\mid\frac{b^2}{p^2}$ because $p^2\mid b$. If $b$ is squarefree, $b\mid y^2$ forces $b\mid y$, impossible for $0<y<b$. So $b$ is neat exactly when it is not squarefree.

Up to $100$, inclusion and exclusion over $4,9,25,49$ counts the non-squarefree numbers as
$$25+11+4+2-2-1=39,$$
where $36$ and $72$ are counted twice under $4$ and $9$, and $100$ under $4$ and $25$. None of them is $1$, so the answer is $\boxed{39}$.`
    },
    "p-gim24": {
      kind: "practice",
      slug: "2024-girls-in-math-at-yale-individual-11",
      answer: "10829",
      solution: String.raw`__One base.__ By part 4 of {{ref:base}}, $\frac1n$ terminates in base $k$ exactly when every prime factor of $n$ divides $k$. So $f(k)$ is the sum of $\frac1n$ over the $n$ built from the primes of $k$, with $n=1$ included:
$$f(k)=\prod_{p\mid k}\left(1+\frac1p+\frac1{p^2}+\cdots\right)=\prod_{p\mid k}\frac p{p-1}.$$

__Organizing the divisors.__ $10!=2^8\cdot3^4\cdot5^2\cdot7$. A divisor whose set of primes is $T$ can be chosen in $\prod_{p\in T}e_p$ ways, where $e_p$ is the exponent of $p$ in $10!$. So the sum over all divisors, $k=1$ included, factors:
$$\prod_p\left(1+e_p\cdot\frac p{p-1}\right)=17\cdot7\cdot\frac72\cdot\frac{13}6=\frac{10829}{12}.$$

Removing $k=1$, whose term is $f(1)=1$, leaves $\frac{10817}{12}$, in lowest terms since $10817$ is odd and its digit sum is $17$. So $m+n=10817+12=\boxed{10829}$. (Without removing $k=1$ the fraction would be $\frac{10829}{12}$, and the sum $10841$.)`
    },
    "r-arml09": {
      kind: "practice",
      slug: "2009-arml-individual-7",
      answer: "42",
      solution: String.raw`$r-s=(10A+B)-(10B+A)=9(A-B)$, so $|r-s|=9|A-B|$ is a square exactly when $|A-B|$ is: $0$, $1$, $4$ or $9$. Then $|A-B|=0$ gives $10$ pairs, $|A-B|=1$ gives $2\cdot9=18$, $|A-B|=4$ gives $2\cdot6=12$ and $|A-B|=9$ gives $2$. The total is $\boxed{42}$.`
    },
    "r-lehigh06": {
      kind: "practice",
      slug: "2006-lehigh-math-contest-31",
      answer: "981",
      solution: String.raw`__The reachable values.__ If $n$ has digits $d_0,d_1,\dots$ from the units, then
$$\begin{aligned}n-d(n)&=\sum_id_i\left(10^i-1\right)\\&=9\left(d_1+11d_2+111d_3+\cdots\right).\end{aligned}$$
So $k=9m$ is reachable exactly when $m=d_1+11d_2+111d_3+\cdots$ with digits $d_i$.

__The gaps.__ Below $111$ only $d_1$ and $d_2$ matter, and $m=11d_2+d_1$ covers the blocks $[11d_2,11d_2+9]$ for $d_2=0,\dots,9$. Between two blocks there is a single gap, $11d_2+10$, until the last block ends at $108$. Then $109$ and $110$ are both missed, and $111$ is reached with $d_3=1$.

The first two consecutive unreachable values of $m$ are $109$ and $110$. So $k=9\cdot109=\boxed{981}$, and $k+9=990$ is also missed.`
    },
    "r-pumac19": {
      kind: "practice",
      slug: "2019-pumac-division-a-number-theory-3",
      answer: "999981",
      solution: String.raw`__Decades.__ The decade $10q,\dots,10q+9$ has digit sums $S(q),S(q)+1,\dots,S(q)+9$, ten consecutive values. They avoid the multiples of $11$ exactly when $S(q)\equiv1\pmod{11}$.

__Two full decades.__ A run of $38$ consecutive integers has at most $9$ numbers in a partial decade at each end, so it contains at least two full decades $q$ and $q+1$. By part 3 of {{ref:carrysum}}, $S(q+1)=S(q)+1-9t$, where $q$ ends in exactly $t$ nines. Both are $\equiv1$ only if $9t\equiv1$, that is, $t\equiv5\pmod{11}$. Three full decades are impossible: $q+1$ ends in $0$, so it cannot also end in five nines. So the run is the last $9$ numbers of decade $q-1$, decades $q$ and $q+1$, and the first $9$ numbers of decade $q+2$.

__The ends.__ $q-1$ ends in $8$, so $S(q-1)=S(q)-1\equiv0$, and the sums $S(q-1)+1,\dots,S(q-1)+9$ are safe. $q+1$ ends in $0$, so $S(q+2)=S(q+1)+1\equiv2$, and $S(q+2),\dots,S(q+2)+8$ are safe. Every $q$ with $t\equiv5$ and $S(q)\equiv1$ works.

__The least.__ The smallest $q$ ending in five nines is $99999$, and $S(99999)=45\equiv1$. The run starts at $10(q-1)+1=\boxed{999981}$ and ends at $1000018$.`
    },
    "r-rev999": {
      kind: "practice",
      title: "Six nines",
      answer: "900",
      problem: String.raw`How many six-digit numbers $N$ satisfy $N+R=999999$, where $R$ is the reversal of $N$?`,
      solution: String.raw`The total has six digits, so $c_6=0$. By part 1 of {{ref:reverse}}, the units column gives $s_0=9+10c_1$ and the top column gives $s_0+c_5=9$, so $c_1=c_5=0$ and $s_0=9$. The same argument on the next pair gives $s_1=9$ and $c_2=c_4=0$, and the seam gives $s_2=9+10c_3$ with $s_2+c_3=9$, so $c_3=0$ and $s_2=9$. No column carries. The outer pair has $9$ choices (first digit at least $1$) and each inner pair $10$: $9\cdot10\cdot10=\boxed{900}$.`
    },
    "r-pal5": {
      kind: "practice",
      title: "Five-digit palindromes and 11",
      answer: "82",
      problem: String.raw`How many five-digit palindromes are divisible by $11$?`,
      solution: String.raw`__The condition.__ For $\underline a\,\underline b\,\underline c\,\underline b\,\underline a$, part 3 of {{ref:states}} gives the alternating sum $a-b+c-b+a=2a-2b+c$, so the condition is $c\equiv2(b-a)\pmod{11}$.

For each of the $9\cdot10=90$ pairs $(a,b)$, the residue of $c$ is fixed, and a digit $c$ exists unless that residue is $10$. The residue is $10$ when $2(b-a)\equiv10$, that is, $b-a\equiv5\pmod{11}$: $b-a=5$ ($4$ pairs) or $b-a=-6$ ($4$ pairs). The count is $90-8=\boxed{82}$.`
    },
    "r-six": {
      kind: "practice",
      title: "Moving the 6",
      answer: "153846",
      problem: String.raw`Find the smallest positive integer whose last digit is $6$ and which is multiplied by $4$ when that $6$ is moved to the front.`,
      solution: String.raw`Let $N=10x+6$ with $x$ of $m$ digits. Then $6\cdot10^m+x=40x+24$, so $39x=6\left(10^m-4\right)$ and $13x=2\left(10^m-4\right)$. The condition is $10^m\equiv4\pmod{13}$, and the powers of $10$ modulo $13$ run $1,10,9,12,3,4$, so $m=5$ and $x=\frac{2\cdot99996}{13}=15384$. So $N=\boxed{153846}$, and $4\cdot153846=615384$.`
    },
    "h-aime16": {
      kind: "practice",
      slug: "2016-aime-i-8",
      answer: "162",
      hints: [String.raw`Which column sums does the units digit of $s(p)$ depend on? Which of the three sums matters most for its size?`],
      solution: String.raw`__The column sums.__ Let $A$, $B$, $C$ be the sums of the hundreds, tens and units digits. Then $A+B+C=45$ and
$$s=100A+10B+C=90A-9C+450.$$

__The units digit.__ $s\equiv C\pmod{10}$, so $C$ is a multiple of $10$. As a sum of three distinct digits from $1$ to $9$, $6\le C\le24$, so $C=10$ or $C=20$.

__The minimum.__ $A\ge1+2+3=6$, and $s$ grows with $A$ and falls with $C$. With $A=6$ the hundreds digits are $1,2,3$, and $C=20$ needs three of $4,\dots,9$ summing to $20$: $\{4,7,9\}$, $\{5,6,9\}$ or $\{5,7,8\}$. So $m=540-180+450=810$, and every other choice gives at least $90\cdot7-180+450=900$ or $540-90+450=900$.

Each of the $3$ choices of the units set fixes the tens set, and the three digits in each column can be arranged in $3!$ ways: $n=3\cdot6^3=648$. So $|m-n|=810-648=\boxed{162}$.`
    },
    "h-ahsme85": {
      kind: "practice",
      slug: "1985-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`Can you write $9ab$ with a factor $10^{1985}-1$? What does multiplying by $99$ or $999$ do to a short number?`],
      solution: String.raw`__A lemma.__ If $0<X<10^n$, then
$$X\left(10^n-1\right)=(X-1)\cdot10^n+\left(10^n-X\right),$$
and the second part is $\left(10^n-1\right)-(X-1)$. Written with $n$ digits, its digits are $9$ minus those of $X-1$, with no borrows. So the digit sum is $S(X-1)+9n-S(X-1)=9n$.

__The product.__ With $n=1985$ and $R=\frac{10^n-1}9$, $a=8R$ and $b=5R$, so
$$9ab=40R\cdot9R=10\cdot4R\left(10^n-1\right).$$
$X=4R=44\dots4$ has $n$ digits, so $0<X<10^n$, and the trailing factor $10$ adds a $0$. The digit sum is $9\cdot1985=17865$: $\boxed{\textbf{(C)}}$.`
    },
    "h-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-algebra-7",
      answer: "14",
      hints: [String.raw`What power of $2$ divides the block $2^{10i}$ once its place in the concatenation is included?`],
      solution: String.raw`__The terms.__ $2^{10j}=10^{3j}\cdot1.024^j$, and $1\le1.024^j<10$ for $j\le97$, so $2^{10j}$ has $L_j=3j+1$ digits. The term $2^{10i}$ is followed by the later terms, so
$$A=\sum_{i=1}^n2^{10i}\cdot10^{e_i},\qquad e_i=\sum_{j=i+1}^nL_j.$$
The last term is $2^{10n}$ itself, so the condition is that $2^{170}$ divides the sum of the terms $i<n$.

__Their valuations.__ The term $i$ is $2^{v(i)}5^{e_i}$ with $v(i)=10i+e_i$. Consecutive terms differ by
$$v(i)-v(i+1)=L_{i+1}-10=3i-6,$$
so $v$ rises from $i=1$ to $2$, is level from $2$ to $3$, and falls from $3$ on. The least valuation among $i<n$ is therefore at $i=1$ or $i=n-1$, with $v(n-1)=10(n-1)+L_n=13n-9$.

For $n=14$, every term $i\le13$ has valuation at least $v(13)=173\ge170$ (and $v(1)$ is far larger), so $n=14$ works. For $6\le n\le13$ the least valuation $13n-9\le160$ is attained only at $i=n-1$, and the sum has exactly that valuation. For $n=3$ and $n=4$ it is attained only at $i=1$, with valuations $27$ and $40$. For $n=5$, $v(1)=v(4)=56$; those two terms add to $2^{56}5^{16}\left(5^{30}+1\right)$, of valuation $57$, and the other two have valuation $59$. In every case below $14$ the valuation is below $170$. The answer is $\boxed{14}$.`
    },
    "h-aime00": {
      kind: "practice",
      slug: "2000-aime-ii-14",
      answer: "495",
      hints: [String.raw`What is the factorial base expansion of $5!-2!$?`, String.raw`How can the given sum be grouped so that every bracket is a difference of that kind?`],
      solution: String.raw`__A difference of factorials.__ $(i+1)!-i!=i\cdot i!$, so for $a<c$,
$$c!-a!=\sum_{i=a}^{c-1}i\cdot i!.$$
In the factorial base this is the digit $f_i=i$, the largest allowed, in every place from $a$ to $c-1$.

__The expansion.__ The given number is
$$16!+\sum_{j=1}^{62}\left[(32j+16)!-(32j)!\right],$$
since $2000=32\cdot62+16$. The bracket for $j$ fills the places $32j,\dots,32j+15$ with $f_i=i$, the blocks do not overlap, and $16!$ contributes $f_{16}=1$. Every digit obeys $0\le f_i\le i$, so by uniqueness this is the expansion.

__The alternating sum.__ $f_{16}=1$ enters with sign $(-1)^{17}=-1$. In a block, the places pair as $(32j+2r,32j+2r+1)$, each pair contributing $-(32j+2r)+(32j+2r+1)=1$, so each block gives $8$. The total is $-1+62\cdot8=\boxed{495}$.`
    },
    "h-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-algebra-and-number-theory-9",
      answer: "81",
      hints: [String.raw`How is $s_b(m)$ related to $m$ and the floors $\left\lfloor\frac m{b^j}\right\rfloor$?`, String.raw`After that, which double sum appears in both of the given sums?`],
      solution: String.raw`__The digit-sum formula.__ If $m=\sum_jd_jb^j$, then $\left\lfloor\frac m{b^k}\right\rfloor=\sum_{j\ge k}d_jb^{j-k}$, and summing over $k\ge1$ gives $\sum_jd_j\left(1+b+\dots+b^{j-1}\right)=\sum_jd_j\frac{b^j-1}{b-1}$. So
$$s_b(m)=m-(b-1)\sum_{k\ge1}\left\lfloor\frac m{b^k}\right\rfloor,$$
which agrees with part 1 of {{ref:carrysum}} in base $b$: counting up to $m$ by adding $1$ makes $\sum_{k\ge1}\left\lfloor\frac m{b^k}\right\rfloor$ carries.

__The two sums.__ Let $P=\sum_{i\ge1}\left\lfloor\frac n{23^i}\right\rfloor$, $Q=\sum_{j\ge1}\left\lfloor\frac n{20^j}\right\rfloor$, and $D=\sum_{i,j\ge1}\left\lfloor\frac n{23^i20^j}\right\rfloor$, using $\left\lfloor\frac{\lfloor n/x\rfloor}y\right\rfloor=\left\lfloor\frac n{xy}\right\rfloor$. Terms with $23^i>n$ or $20^j>n$ are $0$, so the sums in the problem run over all $i,j\ge1$:
$$\begin{aligned}103&=\sum_is_{20}\left(\left\lfloor\tfrac n{23^i}\right\rfloor\right)=P-19D,\\115&=\sum_js_{23}\left(\left\lfloor\tfrac n{20^j}\right\rfloor\right)=Q-22D.\end{aligned}$$

__The difference.__ $s_{20}(n)-s_{23}(n)=(n-19Q)-(n-22P)=22P-19Q$, and
$$\begin{aligned}&22\cdot103-19\cdot115\\&\quad=22(P-19D)-19(Q-22D)\\&\quad=22P-19Q.\end{aligned}$$
So the answer is $2266-2185=\boxed{81}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-arml09", "r-rev999", "r-pal5", "r-six", "r-lehigh06", "r-pumac19"] },
  challenge: { title: "Challenge Problems", items: ["h-ahsme85", "h-aime16", "h-hmmt16", "h-aime00", "h-hmmt23"] },
  marks: { hard: ["h-aime00"], veryHard: ["h-hmmt23"] }
};
