// New curriculum, Number Theory II, Chapter N2.6: Quadratic Residues and Modular Obstructions
// (number-theory-2/N2.6). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.6.md
// (batch plan: curriculum/batches/B21-number-theory-ii-valuations-and-residues.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_06.py (exhaustive search over residues and solutions); the figure by figures/n2_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.6"] = {
  title: "Quadratic Residues and Modular Obstructions",
  opening: {
    body: String.raw`{{item:open-11}}

Can $2027$ be written as a sum of two squares? Trying all $x$ up to $45$ would settle it. So does one line: a square leaves remainder $0$ or $1$ on division by $4$, so a sum of two squares leaves $0$, $1$ or $2$, and $2027$ leaves $3$. The same idea rules out whole families of equations at once, and it is the subject of this chapter. It has two halves. The first is knowing which remainders squares (and cubes and fourth powers) can have, modulo small numbers and modulo a prime. The second is choosing the modulus that makes a given equation impossible, and knowing what a test that does not fail has shown: nothing about existence.

### What you need

- Congruences and the Chinese remainder theorem (N1.7, N2.1.3–N2.1.6).
- Fermat's little theorem and Euler's theorem (N2.2.2, N2.2.5), and orders (N2.2.3).
- Primitive roots, used in one Example of Section N2.6.3 and one Review Problem (N2.3.3–4).`
  },
  sections: {
    "N2.6.1": {
      body: String.raw`:::definition def-qr | Quadratic residue | ; quadratic residue
Let $m\ge2$. An integer $a$ is a __square modulo $m$__ if $x^2\equiv a\pmod m$ has a solution. For an odd prime $p$ and $p\nmid a$, such an $a$ is called a __quadratic residue__ modulo $p$, and a nonzero $a$ that is not a square modulo $p$ is a __quadratic non-residue__.
:::

To list the squares modulo $m$ it is enough to square $0,1,\dots,\left\lfloor\frac m2\right\rfloor$, since $(-x)^2=x^2$. The tables used most often are these.

:::theorem thm-tables | Squares modulo small numbers | ; squares modulo small numbers
A perfect square leaves remainder
- $0$ or $1$ modulo $3$ and modulo $4$;
- $0$, $1$ or $4$ modulo $5$ and modulo $8$, and an odd square is $\equiv1\pmod8$;
- $0$, $1$, $4$ or $7$ modulo $9$;
- $0$, $1$, $4$ or $9$ modulo $16$.

In base $10$, a square ends in $0$, $1$, $4$, $5$, $6$ or $9$.
:::

__Proof.__ Square the residues up to half the modulus. Modulo $8$: $0,1,4,9,16\equiv0,1,4,1,0$. Modulo $9$: $0,1,4,9,16\equiv0,1,4,0,7$. Modulo $16$: $0,1,4,9,16,25,36,49,64\equiv0,1,4,9,0,9,4,1,0$. The odd squares $1,9,25,49$ are all $\equiv1\pmod8$; in general $(2k+1)^2=4k(k+1)+1$, and $k(k+1)$ is even. Modulo $10$, square $0,\dots,5$. $\square$

Modulo a prime the pairing $x\leftrightarrow-x$ is exact.

:::theorem thm-half | Half the units are squares
Let $p$ be an odd prime. Then $x^2\equiv y^2\pmod p$ exactly when $x\equiv\pm y$. So the nonzero squares modulo $p$ are $1^2,2^2,\dots,\left(\frac{p-1}2\right)^2$, they are distinct, and there are $\frac{p-1}2$ quadratic residues and $\frac{p-1}2$ non-residues. Each residue has exactly two square roots.
:::

__Proof.__ $x^2-y^2=(x-y)(x+y)$, and a prime divides a product only if it divides a factor. For $1\le x<y\le\frac{p-1}2$, neither $y-x$ nor $x+y$ is a multiple of $p$, so the squares listed are distinct; every nonzero $x$ is $\pm$ one of $1,\dots,\frac{p-1}2$. $\square$

Section N2.3.4 found the same count through a primitive root.

{{fig:sqmap}}

Modulo $11$ ({{ref:fig:sqmap}}) the residues are $1,3,4,5,9$, each reached twice, and $2,6,7,8,10$ are never reached. The tables give the first obstructions directly.

:::corollary cor-sums | Sums of squares modulo 4 and 8 | ; sums of squares modulo 4 and 8
A sum of two squares is never $\equiv3\pmod4$, and is never $\equiv3,6,7\pmod8$. A sum of three squares is never $\equiv7\pmod8$.
:::

__Proof.__ Add the possible values $0,1,4$ modulo $8$: two of them give $0,1,2,4,5$, three of them give $0,1,2,3,4,5,6$. $\square$

{{item:c-mod8}}

{{item:ex-utah20}}

{{item:ex-amc18}}

### Practice

{{item:p-ajhsme90}}

{{item:p-pumac09}}

{{item:p-umd09}}

{{item:p-smt14}}

{{item:p-lehigh07}}

{{item:p-mmaths16}}

{{item:p-ahsme82}}

{{item:p-mod32}}`
    },
    "N2.6.2": {
      body: String.raw`To solve a quadratic congruence modulo $m$, solve it modulo each prime power of $m$ and combine by the CRT: the number of solutions modulo $m$ is the product of the numbers modulo the prime powers (N2.1.6). The simplest case already shows how a composite modulus differs from a prime.

:::theorem thm-sq1 | Square roots of 1 | ; square roots of one
1. If $p$ is an odd prime and $k\ge1$, then $x^2\equiv1\pmod{p^k}$ has exactly the two solutions $x\equiv\pm1$.
2. Modulo $2$, $4$ and $2^k$ with $k\ge3$ it has $1$, $2$ and $4$ solutions; for $k\ge3$ they are $\pm1$ and $\pm1+2^{k-1}$.
3. So if $m$ has $r$ distinct odd prime factors, $x^2\equiv1\pmod m$ has $2^r$, $2^r$, $2^{r+1}$ or $2^{r+2}$ solutions according as $v_2(m)$ is $0$ or $1$, $2$, or at least $3$.
:::

__Proof.__ (1) $p^k\mid(x-1)(x+1)$, and the two factors differ by $2$, so $p$ divides at most one of them. That one is divisible by $p^k$.

(2) For $k\ge3$, $x$ is odd and $(x-1)(x+1)$ is divisible by $2^k$. The two factors are consecutive even numbers, so one of them is $\equiv2\pmod4$ and the other is divisible by $2^{k-1}$: $x\equiv\pm1\pmod{2^{k-1}}$. Modulo $2^k$ that gives four values, and all four work, since $\left(\pm1+2^{k-1}\right)^2=1\pm2^k+2^{2k-2}\equiv1$. The cases $k=1,2$ are checked directly.

(3) Multiply the counts by the CRT. $\square$

So modulo $24=8\cdot3$ there are $4\cdot2=8$ square roots of $1$, and in fact every unit modulo $24$ is one of them. A prime modulus allows only two; a composite modulus allows more, and each extra root gives a factorization: $5^2\equiv1\pmod{24}$ because $24\mid4\cdot6$.

{{item:c-sq60}}

{{item:ex-sq11}}

{{item:ex-bmmt15}}

### Practice

{{item:p-bmmt17}}

{{item:p-sq120}}

{{item:p-sq105}}

{{item:p-chmmc16}}

{{item:p-cmimc21}}`
    },
    "N2.6.3": {
      body: String.raw`Tables do not scale: to decide whether $5$ is a square modulo $1{,}009$ nobody lists $504$ squares. Fermat's little theorem gives a test, and a theorem about polynomials makes it exact.

:::theorem thm-lagrange | Lagrange's theorem on roots modulo a prime | Lagrange's theorem
Let $p$ be prime and $f(x)=c_dx^d+\dots+c_0$ a polynomial with integer coefficients and $p\nmid c_d$. Then $f(x)\equiv0\pmod p$ has at most $d$ solutions modulo $p$.
:::

__Proof.__ By induction on $d$; for $d=0$ there are none. If $r$ is a root, divide: $f(x)=(x-r)g(x)+f(r)$ with $g$ of degree $d-1$ and leading coefficient $c_d$. Since $p\mid f(r)$, every root $s$ satisfies $p\mid(s-r)g(s)$, so $s\equiv r$ or $s$ is a root of $g$: at most $1+(d-1)$ roots. $\square$

The prime matters: $x^2-1$ has four roots modulo $8$ ({{ref:thm-sq1}}).

:::theorem thm-euler | Euler's criterion | Euler's criterion
Let $p$ be an odd prime and $p\nmid a$. Then
$$a^{\frac{p-1}2}\equiv\begin{cases}1&\text{if }a\text{ is a quadratic}\\&\text{residue modulo }p,\\-1&\text{if }a\text{ is a non-residue.}\end{cases}$$
:::

__Proof.__ Let $h=\frac{p-1}2$. If $a\equiv x^2$, then $a^h\equiv x^{p-1}\equiv1$ by Fermat. So the $h$ residues are roots of $x^h-1$, which by {{ref:thm-lagrange}} has at most $h$ roots: they are all of them, and a non-residue $a$ has $a^h\not\equiv1$. But $\left(a^h\right)^2=a^{p-1}\equiv1$, and the only square roots of $1$ are $\pm1$ ({{ref:thm-sq1}}). So $a^h\equiv-1$. $\square$

Two consequences follow at once.

:::corollary cor-minus1 | When −1 is a square | ; minus one as a quadratic residue
Let $p$ be an odd prime.
1. $-1$ is a quadratic residue modulo $p$ exactly when $p\equiv1\pmod4$. So every odd prime factor of $n^2+1$ is $\equiv1\pmod4$.
2. The product of two residues, or of two non-residues, is a residue; the product of a residue and a non-residue is a non-residue.
:::

__Proof.__ (1) $(-1)^{\frac{p-1}2}=1$ exactly when $\frac{p-1}2$ is even. If $p\mid n^2+1$, then $n^2\equiv-1$. (2) Multiply the two values $\pm1$ given by {{ref:thm-euler}}. $\square$

Euler's criterion is a test, not a construction. It says $5$ is a square modulo $29$, but not which number squares to it. For that one still searches, or lifts a known root.

{{item:c-euler}}

{{item:ex-euler29}}

{{item:ex-chmmc10}}

### Practice

{{item:p-euler17}}

{{item:p-minus1}}

{{item:p-n2p1}}

{{item:p-x4}}`
    },
    "N2.6.4": {
      body: String.raw`An obstruction is a modulus in which the two sides of an equation have no residue in common. The skill is choosing it. Three guides cover most problems.

- __Make terms vanish.__ Pick a modulus that divides a coefficient or a large power, so that a term drops out: modulo $3$ for $3y^2$, modulo $8$ for $6\cdot n!$ when $n\ge4$.
- __Make powers take few values.__ Squares take few values modulo $3,4,5,8$; higher powers take even fewer modulo the right number, by the next lemma.
- __Use two moduli for two kinds of term.__ A sum of a power of $2$ and a power of $3$ is tested modulo $3$ (which sees the $2$s) and modulo $4$ (which sees the $3$s).

:::lemma lem-powres | Cubes and fourth powers modulo small numbers | ; cubes and fourth powers modulo small numbers
A cube is $\equiv0$ or $\pm1$ modulo $7$ and modulo $9$. A fourth power is $\equiv0$ or $1$ modulo $5$ and modulo $16$.
:::

__Proof.__ If $7\nmid x$, then $\left(x^3\right)^2=x^6\equiv1\pmod7$ by Fermat, so $x^3\equiv\pm1$ ({{ref:thm-sq1}}). If $3\nmid x$, then $x^6\equiv1\pmod9$ by Euler's theorem ($\varphi(9)=6$), and again $x^3\equiv\pm1$; if $3\mid x$ then $27\mid x^3$. If $5\nmid x$, $x^4\equiv1\pmod5$ by Fermat. If $x$ is odd, $x^2=1+8t$ ({{ref:thm-tables}}), so $x^4=1+16t+64t^2\equiv1\pmod{16}$; if $x$ is even, $16\mid x^4$. $\square$

So a sum of three cubes is never $\equiv4$ or $5\pmod9$, and a sum of fewer than $15$ fourth powers can never be $\equiv15\pmod{16}$.

{{item:c-modulus}}

{{item:ex-utah17}}

{{item:ex-lehigh08}}

{{item:ex-smt11}}

### Practice

{{item:p-ahsme70}}

{{item:p-cube9}}

{{item:p-lehigh15}}

{{item:p-ahsme80}}

{{item:p-duke12}}`
    },
    "N2.6.5": {
      body: String.raw`The squares modulo $8$ are $0,1,4$ and modulo $3$ are $0,1$. Used together with a size bound, they turn a search over hundreds of cases into a search over a few. And when an equation is homogeneous, a modulus that forces every variable to be divisible by $p$ can be applied again and again.

{{item:ex-arml10}}

{{item:ex-descent}}

### What a test does not show

A modulus can only rule things out. The equation $x^2+y^2=2026$ passes the tests modulo $3$, $4$ and $8$, and so does $x^2+y^2=21$; the first has a solution ($45^2+1^2$), the second has none ($21=3\cdot7$, and N2.7 explains why). Passing every test tried shows nothing until a solution is found or a proof by other means is given.

{{item:c-test}}

### Practice

{{item:p-col12}}

{{item:p-lehigh13}}

{{item:p-x23}}

{{item:p-x3}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Squares take only a few values modulo small numbers ({{ref:thm-tables}}), and exactly half the units modulo an odd prime ({{ref:thm-half}}); sums of two or three squares miss whole residue classes ({{ref:cor-sums}}). $x^2\equiv1$ has only $\pm1$ modulo an odd prime power and four roots modulo $2^k$, $k\ge3$; the count modulo $m$ multiplies ({{ref:thm-sq1}}). A polynomial of degree $d$ has at most $d$ roots modulo a prime ({{ref:thm-lagrange}}), and Euler's criterion decides residues by one power ({{ref:thm-euler}}): $-1$ is a residue exactly for $p\equiv1\pmod4$ ({{ref:cor-minus1}}). Cubes and fourth powers take three and two values modulo $7,9$ and $5,16$ ({{ref:lem-powres}}).

### Signals to look for

- An equation in squares, or a "perfect square" condition: try modulo $3$, $4$, $8$, then $5$ and $16$.
- A coefficient or a factorial: choose a modulus it is divisible by.
- Powers of two different primes: one modulus for each.
- A homogeneous equation whose tests force every variable to be a multiple of $p$: divide and descend.
- "Is $a$ a square modulo $p$?": Euler's criterion; "which $p$ divide $n^2+1$?": $p\equiv1\pmod4$.
- A test that does not fail proves nothing: find a solution or bound and search.

### Where this goes next

Chapter N2.7 decides exactly which numbers are sums of two squares and counts the ways; Pell's equation comes in Chapters N2.8 and N2.9. Quadratic reciprocity, which predicts residues modulo different primes from each other, is not needed in this volume.

### Reference cards

- [[squares-mod-small]] The values that squares take modulo small numbers.
- [[eulers-criterion]] Deciding whether $a$ is a square modulo $p$ by one power.
- [[lagrange-roots-mod-p]] At most $d$ roots modulo a prime for a polynomial of degree $d$.
- [[infinite-descent]] Turning a solution into a smaller one, to show there is none.`
  },
  items: {
    "c-modulus": {
      kind: "checkpoint",
      q: String.raw`Which modulus shows that $x^3+9y=4$ has no integer solutions?`,
      choices: [String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$9$`],
      answer: "D",
      solution: String.raw`Modulo $9$ the term $9y$ vanishes, and a cube is $0$ or $\pm1$, never $4$ ({{ref:lem-powres}}). The others leave solutions: $x=1$, $y=0$ works modulo $3$, $x=0$, $y=0$ modulo $4$, and $x=0$, $y=1$ modulo $5$.`
    },
    "open-11": {
      kind: "checkpoint",
      q: String.raw`Square each of $0,1,2,\dots,10$ and reduce modulo $11$. How many different remainders appear?`,
      answer: "6",
      solution: String.raw`The squares are $0,1,4,9,16,25,36,49,64,81,100\equiv0,1,4,9,5,3,3,5,9,4,1$. The remainders $0,1,3,4,5,9$ appear: six of them. Each nonzero one appears twice, from $x$ and $11-x$.`
    },
    "c-mod8": {
      kind: "checkpoint",
      q: String.raw`Exactly one of these numbers is not a sum of three squares of integers. Which?`,
      choices: [String.raw`$2023$`, String.raw`$2025$`, String.raw`$2026$`, String.raw`$2027$`],
      answer: "A",
      solution: String.raw`$2023=8\cdot252+7$, so it is not a sum of three squares by {{ref:cor-sums}}. The others are: $2025=45^2+0^2+0^2$, $2026=45^2+1^2+0^2$, $2027=45^2+1^2+1^2$.`
    },
    "ex-utah20": {
      kind: "example", slug: "2020-utah-state-math-contest-junior-3",
      title: "Squares among repeated digits",
      solution: String.raw`$4=2^2$ is a square. For two or more digits, $44\ldots4=4\cdot11\ldots1$, so it is a square exactly when $11\ldots1$ is. But $11\ldots1$ with at least two digits ends in $11$, so it is $\equiv11\equiv3\pmod4$, and squares are $0$ or $1$ modulo $4$ ({{ref:thm-tables}}). So $4$ is the only square: choice (a).

Modulo $4$ only the last two digits matter, which is why the test worked for numbers of any length.`
    },
    "ex-amc18": {
      kind: "example", slug: "2018-amc-10b-11",
      title: "Never prime, by a residue modulo 3",
      solution: String.raw`For $p=3$, $p^2+26=35=5\cdot7$. For every other prime $p$, $3\nmid p$, so $p^2\equiv1\pmod3$ and $p^2+26\equiv0\pmod3$, while $p^2+26>3$. So $p^2+26$ is never prime: choice (C).

The modulus $3$ was chosen because $p^2\equiv1$ and $26\equiv2$ add to $0$. For $16$, $24$, $46$ and $96$ they do not, and each of those choices is prime for some $p$: $5^2+16=41$, $7^2+24=73$, $5^2+46=71$, $19^2+96=457$.`
    },
    "p-ajhsme90": {
      kind: "practice", slug: "1990-ajhsme-4",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Squares end in $0,1,4,5,6,9$ ({{ref:thm-tables}}), so $8$ is impossible. Choice (E).`
    },
    "p-umd09": {
      kind: "practice", slug: "2009-umd-hsmc-part-i-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A prime with $2009$ digits is odd and not a multiple of $3$, so $p^2\equiv1\pmod8$ and $p^2\equiv1\pmod3$. Hence $p^2\equiv1\pmod{24}$, and so $p^2\equiv1\pmod{12}$. Choice (A).`
    },
    "p-smt14": {
      kind: "practice", slug: "2014-smt-advanced-2",
      answer: "24", prompt: "Enter the number.",
      solution: String.raw`For a prime $p>3$, $p^2\equiv1\pmod8$ and $p^2\equiv1\pmod3$, so $24\mid p^2-1$. No larger number works: $5^2-1=24$.`
    },
    "p-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-17",
      answer: "1", prompt: "Enter the number.",
      solution: String.raw`If $p\ne3$, then $p^2\equiv1\pmod3$, so $p^2+3p-1\equiv0\pmod3$, and it is larger than $3$. For $p=3$ it is $17$, which is prime. So exactly $1$ prime works.`
    },
    "p-mmaths16": {
      kind: "practice", slug: "2016-mmaths-individual-9",
      answer: "7", prompt: "Enter $p$.",
      solution: String.raw`Work modulo $7$, where the squares of non-multiples of $7$ are $1,2,4$. The three numbers are $\equiv p^2-1$, $p^2-2$ and $p^2+3\pmod7$, so for $p\ne7$ one of them is a multiple of $7$. It equals $7$ only when $p^2-2=7$, that is $p=3$, and then $p^2-8=1$ is not prime. So no prime other than $7$ works, and $p=7$ does: $41$, $47$ and $59$ are prime. The answer is $7$.`
    },
    "p-ahsme82": {
      kind: "practice", slug: "1982-ahsme-26",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The number is $512a+64b+24+c\equiv8+c\pmod{16}$. A square is $0,1,4$ or $9$ modulo $16$ ({{ref:thm-tables}}), and $8+c$ for $0\le c\le7$ is one of these only for $c=1$. Such squares exist: $27^2=729=1331_8$. Choice (B).`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-b-number-theory-2",
      answer: "4", prompt: "Enter the sum.",
      solution: String.raw`$1!+2!+3!+4!=33$, and $k!$ ends in $0$ for $k\ge5$, so for $n\ge4$ the sum ends in $3$, which no square does. For $n=1,2,3$ the sums are $1,3,9$, and $1$ and $9$ are squares. The answer is $1+3=4$.`
    },
    "p-mod32": {
      kind: "practice",
      problem: String.raw`How many of $0,1,2,\dots,31$ are remainders of perfect squares modulo $32$?`,
      answer: "7",
      solution: String.raw`An odd square is $\equiv1\pmod8$ ({{ref:thm-tables}}), and all four such remainders occur: $1^2=1$, $3^2=9$, $7^2=49\equiv17$, $5^2=25$. An even square is $4x^2$, and $x^2$ is $0$, $1$ or $4$ modulo $8$, which gives $0$, $4$ and $16$. That is $4+3=7$.`
    },
    "c-sq60": {
      kind: "checkpoint",
      q: String.raw`How many $x$ with $0\le x<60$ satisfy $x^2\equiv1\pmod{60}$?`,
      answer: "8",
      solution: String.raw`$60=4\cdot3\cdot5$, with two roots modulo each of $4$, $3$ and $5$, so $2\cdot2\cdot2=8$ by {{ref:thm-sq1}}. They are $1,11,19,29,31,41,49,59$. Not every unit is one: $7^2=49$.`
    },
    "ex-sq11": {
      kind: "example",
      title: "A quadratic congruence by the CRT",
      problem: String.raw`Solve $x^2\equiv11\pmod{35}$.`,
      solution: String.raw`Split $35=5\cdot7$. Modulo $5$, $x^2\equiv1$, so $x\equiv\pm1$. Modulo $7$, $x^2\equiv4$, so $x\equiv\pm2$ ({{ref:thm-half}}: each residue has exactly two roots). The four combinations give, by the CRT,
$$x\equiv9,\ 16,\ 19,\ 26\pmod{35}.$$
For example $x\equiv1\pmod5$, $x\equiv2\pmod7$ gives $16$, and $16^2=256=7\cdot35+11$. Four roots, not two: a residue that has roots modulo both prime factors has $2\cdot2$ modulo the product.`
    },
    "ex-bmmt15": {
      kind: "example", slug: "2015-bmmt-individual-14",
      title: "When every unit squares to 1",
      solution: String.raw`By the CRT, $n$ has the property exactly when each prime power $q$ in $n$ does: every unit modulo $q$ is a square root of $1$.

__Odd $q=p^k$.__ By {{ref:thm-sq1}} the only square roots of $1$ are $\pm1$, so every unit must be $\pm1$: $\varphi(p^k)\le2$, which means $q=3$.

__$q=2^k$.__ For $k\le3$ every odd square is $\equiv1\pmod8$, so it works. For $k\ge4$, $3^2=9\not\equiv1\pmod{16}$.

So $n=2^a3^b$ with $a\le3$, $b\le1$: $n=1,2,3,4,6,8,12,24$.`
    },
    "p-bmmt17": {
      kind: "practice", slug: "2017-bmmt-individual-4",
      answer: "6", prompt: "Enter $x$.",
      solution: String.raw`$x^2\equiv1\pmod7$ exactly when $x\equiv\pm1\pmod7$ ({{ref:thm-sq1}}). The smallest such $x>1$ is $6$.`
    },
    "p-sq120": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<120$ satisfy $x^2\equiv1\pmod{120}$?`,
      answer: "16",
      solution: String.raw`$120=8\cdot3\cdot5$: $4\cdot2\cdot2=16$.`
    },
    "p-sq105": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<105$ satisfy $x^2\equiv4\pmod{105}$?`,
      answer: "8",
      solution: String.raw`$105=3\cdot5\cdot7$, and $4$ is a nonzero square modulo each prime ($x\equiv\pm2$ modulo $5$ and $7$, $x\equiv\pm1$ modulo $3$). Two roots modulo each prime give $2^3=8$.`
    },
    "p-chmmc16": {
      kind: "practice", slug: "2016-chmmc-individual-8",
      answer: "19", prompt: "Enter $n$.",
      solution: String.raw`Modulo $5$, $n^2$ is $1$ or $4$; modulo $7$ it is $1$, $2$ or $4$. For $n^2\%5<n^2\%7$ we need $n^2\equiv1\pmod5$, so $n\equiv\pm1\pmod5$. The candidates are $1,4,6,9,16,19$ ($11$ and $14$ are excluded). Their remainders modulo $5,7,11,13$:
- $1$: $1,1$; $6$: $1,1$; both fail at once.
- $4$: $1,2,5,3$; $9$: $1,4,4$; $16$: $1,4,3$; all fail.
- $19$: $1,4,9,10$, increasing.

The answer is $19$.`
    },
    "p-cmimc21": {
      kind: "practice", slug: "2021-cmimc-algebra-and-number-theory-division-1-2",
      answer: "326", prompt: "Enter $n$.",
      hints: [String.raw`When do pigeons $i<j$ share a hole? What do $j-i$ and $j+i$ have to do with it?`],
      solution: String.raw`Pigeons $i<j$ share a hole exactly when $n\mid j^2-i^2=(j-i)(j+i)$.

__$n\le320$ fails.__ For $161\le n\le319$, pigeons $n-160$ and $160$ have $j+i=n$. For $n\le160$, pigeons $1$ and $n-1$ (or $1$ and $n+1$ when $n\le2$) collide. For $n=320$, pigeons $40$ and $120$ give $80\cdot160=40\cdot320$.

__$321$ to $325$ fail.__ Choose $j-i$ and $j+i$ of the same parity whose product is a multiple of $n$:
- $321=3\cdot107$: $j-i=3$, $j+i=107$, pigeons $52$ and $55$.
- $322$: $j-i=14$, $j+i=46$, product $644=2\cdot322$, pigeons $16$ and $30$.
- $323=17\cdot19$: $j-i=17$, $j+i=95$, product $5\cdot323$, pigeons $39$ and $56$.
- $324$: $j-i=6$, $j+i=54$, pigeons $24$ and $30$.
- $325=5\cdot65$: pigeons $30$ and $35$.

__$326=2\cdot163$ works.__ A collision needs $163\mid j-i$ or $163\mid j+i$. Since $j-i<160$ and $j+i<320$, that means $j+i=163$. Then $j-i$ is odd as well, so $(j-i)(j+i)$ is odd and not a multiple of $326$. The answer is $326$.`
    },
    "c-euler": {
      kind: "checkpoint",
      q: String.raw`Compute $3^5\bmod11$. Is $3$ a square modulo $11$?`,
      answer: "1",
      solution: String.raw`$3^5=243=22\cdot11+1$, so $3^5\equiv1$, and by {{ref:thm-euler}} $3$ is a residue. Indeed $5^2=25\equiv3$.`
    },
    "ex-euler29": {
      kind: "example",
      title: "Deciding residues by one power",
      problem: String.raw`Decide whether $5$ and $2$ are squares modulo $29$.`,
      solution: String.raw`Here $\frac{p-1}2=14$. By repeated squaring, $5^2=25\equiv-4$, $5^4\equiv16$, $5^8\equiv256\equiv-5$, so $5^{14}=5^8\cdot5^4\cdot5^2\equiv(-5)(16)(-4)=320\equiv1$. So $5$ is a residue; indeed $11^2=121\equiv5$.

$2^5=32\equiv3$, $2^{10}\equiv9$, $2^{14}\equiv9\cdot16=144\equiv-1$. So $2$ is a non-residue. Then $10=2\cdot5$ is a non-residue too ({{ref:cor-minus1}}), with no further computation.`
    },
    "ex-chmmc10": {
      kind: "example", slug: "2010-chmmc-winter-individual-15",
      title: "Which primes divide n² + n + 1",
      solution: String.raw`$p=2$ never divides $n^2+n+1$, which is odd. $p=3$ does ($n=1$). For $p\ge5$: if $p\mid n^2+n+1$, then $p\mid(n-1)(n^2+n+1)=n^3-1$, so $n^3\equiv1$. If $n\equiv1$, then $n^2+n+1\equiv3\not\equiv0$; so $n\not\equiv1$ and the order of $n$ is $3$, which divides $p-1$ (N2.2.3).

Conversely, if $3\mid p-1$, take a primitive root $g$ (N2.3.3) and $n=g^{(p-1)/3}$, of order $3$. Then $n^3-1=(n-1)(n^2+n+1)\equiv0$ with $n\not\equiv1$, so $p\mid n^2+n+1$.

So the primes are $3$ and the $p\equiv1\pmod3$. Below $100$ these are $7,13,19,31,37,43,61,67,73,79,97$: with $3$, $12$ primes.

(Completing the square, $4\left(n^2+n+1\right)=(2n+1)^2+3$: the same primes are those for which $-3$ is a square.)`
    },
    "p-euler17": {
      kind: "practice",
      problem: String.raw`Compute $2^8\bmod17$. (So is $2$ a square modulo $17$?)`,
      answer: "1",
      solution: String.raw`$2^4=16\equiv-1$, so $2^8\equiv1$, and $2$ is a residue: $6^2=36\equiv2$.`
    },
    "p-minus1": {
      kind: "practice",
      problem: String.raw`For how many primes $p<100$ does $x^2\equiv-1\pmod p$ have a solution?`,
      answer: "12",
      solution: String.raw`$p=2$ ($x=1$) and, by {{ref:cor-minus1}}, the primes $p\equiv1\pmod4$: $5,13,17,29,37,41,53,61,73,89,97$. That is $1+11=12$.`
    },
    "p-n2p1": {
      kind: "practice",
      problem: String.raw`For how many integers $n$ with $1\le n\le100$ is $n^2+1$ divisible by $13$?`,
      answer: "16",
      solution: String.raw`$13\equiv1\pmod4$, so $-1$ has two square roots modulo $13$ ({{ref:thm-half}}, {{ref:cor-minus1}}): $5^2=25\equiv-1$, so $n\equiv5$ or $8$. From $1$ to $100$ there are $8$ numbers $\equiv5$ ($5,\dots,96$) and $8$ numbers $\equiv8$ ($8,\dots,99$): $16$.`
    },
    "p-x4": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<13$ satisfy $x^4\equiv1\pmod{13}$?`,
      answer: "4",
      solution: String.raw`At most $4$ by {{ref:thm-lagrange}}. And $x^4-1=(x^2-1)(x^2+1)$ has the roots $\pm1$ and, since $13\equiv1\pmod4$, the two roots $\pm5$ of $x^2\equiv-1$. So exactly $4$.`
    },
    "ex-utah17": {
      kind: "example", slug: "2017-utah-state-math-contest-junior-28",
      title: "A modulus that kills a coefficient",
      solution: String.raw`The right side has $3y^2+9y$, so work modulo $3$: it is $\equiv1$. The left side is $x(x+2)(x+4)\equiv x(x+2)(x+1)\pmod3$, a product of three consecutive integers, so it is $\equiv0$. No pairs: choice (a).

The factoring was the choice of the modulus: modulo $3$ the shifts $0,2,4$ cover every residue.`
    },
    "ex-lehigh08": {
      kind: "example", slug: "2008-lehigh-math-contest-25",
      title: "A factorial and a square",
      solution: String.raw`The equation is $m^2=6\cdot n!+13$. For $n\ge4$, $6\cdot n!$ is a multiple of $6\cdot24=144$, hence of $8$, so $m^2\equiv13\equiv5\pmod8$. Squares are $0,1,4$ modulo $8$ ({{ref:thm-tables}}): impossible. (Modulo $5$ would only start working at $n=5$, where $5\mid n!$.)

For $n=1,2,3$: $m^2=19$, $25$, $49$. So $n=2$ and $n=3$ work, and the sum is $5$.`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-general-6",
      title: "Two moduli for two primes",
      solution: String.raw`Let $2^a+3^b=k^2$.

__$a=0$ or $b=0$.__ If $b=0$, $2^a=(k-1)(k+1)$: two powers of $2$ that differ by $2$, so $k=3$, giving $9$. If $a=0$, $3^b=(k-1)(k+1)$: two powers of $3$ that differ by $2$, so $k=2$, giving $4$.

__$a,b\ge1$.__ Modulo $3$, $k^2\equiv2^a\equiv(-1)^a$, which must be $0$ or $1$: $a$ is even. Then $a\ge2$, and modulo $4$, $k^2\equiv3^b\equiv(-1)^b$: $b$ is even. Write $a=2s$, $b=2t$. Then
$$3^{2t}=k^2-4^s=\left(k-2^s\right)\left(k+2^s\right),$$
so both factors are powers of $3$, and they differ by $2^{s+1}$, which is not a multiple of $3$. So $k-2^s=1$, and $3^{2t}-1=2^{s+1}$, that is $\left(3^t-1\right)\left(3^t+1\right)=2^{s+1}$: two powers of $2$ that differ by $2$, so $3^t=3$, $t=1$, $s=2$. This gives $16+9=25$.

The squares are $4$, $9$ and $25$. The fact offered in the problem is not needed.`
    },
    "p-ahsme70": {
      kind: "practice", slug: "1970-ahsme-4",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(n-1)^2+n^2+(n+1)^2=3n^2+2\equiv2\pmod3$, so no member is divisible by $3$. Modulo $11$, $3n^2+2\equiv0$ needs $n^2\equiv3$, and $5^2=25\equiv3$: $n=5$ gives $77=7\cdot11$. Choice (B).`
    },
    "p-cube9": {
      kind: "practice",
      problem: String.raw`How many of the integers $1,2,\dots,100$ can be shown not to be a sum of three cubes of integers by working modulo $9$?`,
      answer: "22",
      solution: String.raw`By {{ref:lem-powres}} each cube is $0,\pm1$ modulo $9$, so a sum of three is in $\{-3,\dots,3\}$, which misses $4$ and $5$. From $1$ to $100$ there are $11$ numbers $\equiv4$ ($4,\dots,94$) and $11$ numbers $\equiv5$ ($5,\dots,95$): $22$.`
    },
    "p-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-35",
      answer: "719", prompt: "Enter $p$.",
      solution: String.raw`By {{ref:lem-powres}}, a prime other than $5$ has fourth power $\equiv1\pmod5$, and a prime other than $3$ has fourth power $\equiv1\pmod3$. If none of $a,b,c$ is $5$, then $p\equiv1+1+1-3=0\pmod5$, and $p>5$; likewise one of them must be $3$. So two of them are $3$ and $5$, and $p=81+625+c^4-3=703+c^4$. For odd $c$ this is even, so $c=2$ and $p=719$, which is prime.`
    },
    "p-ahsme80": {
      kind: "practice", slug: "1980-ahsme-29",
      answer: "A", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What does the sum of the three equations look like?`],
      solution: String.raw`Adding the three equations gives $x^2-2xy+2y^2+6yz+9z^2=175$, that is
$$(x-y)^2+(y+3z)^2=175.$$
But $175\equiv3\pmod4$, and a sum of two squares never is ({{ref:cor-sums}}). So there are no solutions: choice (A).`
    },
    "p-duke12": {
      kind: "practice", slug: "2012-duke-math-meet-individual-8",
      answer: "7", prompt: "Enter $k$.",
      hints: [String.raw`For $m\ge2$, $2^{2m+1}$ is a multiple of $32$. What can $k$ be modulo $8$?`],
      solution: String.raw`For $m\ge2$, $k\equiv-n^2\pmod8$, which is $0$, $7$ or $4$. So $k=1,2,3,5,6$ are impossible.

For $k=4$: $n^2\equiv4\pmod8$ means $n=2t$ with $t$ odd, and then $2^{2m-1}=t^2+1\equiv2\pmod4$, so $2m-1=1$ and $m=1$, which is not allowed.

For $k=7$: $2^5-5^2=7$, with $m=2$. The answer is $7$.`
    },
    "ex-arml10": {
      kind: "example", slug: "2010-arml-individual-2",
      title: "Residues and a bound",
      solution: String.raw`Write $u=\underline{A}\,\underline{B}$ and $w=\underline{A}\,\underline{C}$, two-digit numbers with the same tens digit.

__Bound.__ $u,w\ge10A$, so $2\cdot100A^2\le1313$, and $A\le2$. If $A=1$, then $u^2+w^2\le2\cdot19^2=722<1313$. So $A=2$ and $u,w\in\{20,\dots,29\}$.

__Residues.__ $1313\equiv2\pmod3$, so both squares are $\equiv1$ and neither $u$ nor $w$ is a multiple of $3$. $1313\equiv1\pmod8$, and the only way to make $1$ from two of $0,1,4$ is $0+1$: one of $u,w$ is odd and the other has square $\equiv0\pmod8$, so it is a multiple of $4$. In $20,\dots,29$ that leaves the multiples of $4$ not divisible by $3$, $20$ and $28$, and the odd numbers not divisible by $3$, $23,25,29$.

__Search.__ $1313-20^2=913$, $1313-28^2=529=23^2$. So $\{u,w\}=\{23,28\}$, and $A+B+C=2+3+8=13$.`
    },
    "ex-descent": {
      kind: "example",
      title: "A modulus used again and again",
      problem: String.raw`Show that $x^2+y^2=3z^2$ has no solution in positive integers.`,
      solution: String.raw`Suppose it has one, and take the solution with the smallest $z$. Modulo $3$, $x^2+y^2\equiv0$. Squares are $0$ or $1$ modulo $3$, so both are $0$: $3\mid x$ and $3\mid y$. Then $9\mid3z^2$, so $3\mid z$. Dividing by $3$ gives a solution $\left(\frac x3,\frac y3,\frac z3\right)$ with a smaller $z$: a contradiction.

The argument works because the equation is homogeneous (every term has degree $2$), so dividing every variable by $3$ gives a solution again. This is infinite descent.`
    },
    "c-test": {
      kind: "checkpoint",
      q: String.raw`An equation $x^2+5y^2=n$ has no contradiction modulo $3$, $4$, $5$ and $8$. What follows?`,
      choices: [String.raw`It has an integer solution.`, String.raw`Nothing yet about whether it has a solution.`, String.raw`It has a solution modulo every number, so it has an integer solution.`, String.raw`It has no integer solution.`],
      answer: "B",
      solution: String.raw`A modulus can only rule an equation out. Passing the tests tried leaves existence open: a solution must be found, or another argument given. Even passing every modulus does not guarantee an integer solution for general equations.`
    },
    "p-col12": {
      kind: "practice", slug: "2012-columbus-state-tournament-47",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2012\equiv4\pmod8$. An odd square is $\equiv1$ and an even one $\equiv0$ or $4\pmod8$. The sum is even, so the number of odd squares is $0$ or $2$; two odd squares give $1+1+0$ or $1+1+4$, that is, $2$ or $6$. So $a,b,c$ are all even, and $\left(\frac a2\right)^2+\left(\frac b2\right)^2+\left(\frac c2\right)^2=503\equiv7\pmod8$, which is impossible ({{ref:cor-sums}}). No triples: choice (e).`
    },
    "p-lehigh13": {
      kind: "practice", slug: "2013-lehigh-math-contest-33",
      answer: "16", prompt: "Enter the number.",
      solution: String.raw`$15266\equiv2\pmod{16}$, so by {{ref:lem-powres}} both fourth powers are $\equiv1$: $x$ and $y$ are odd. $15266\equiv1\pmod5$, so exactly one of $x,y$ is a multiple of $5$. And $x,y\le11$ since $12^4>15266$. So one is $5$, and the other has fourth power $15266-625=14641=11^4$. The only value of $x+y$ is $16$.`
    },
    "p-x23": {
      kind: "practice",
      problem: String.raw`How many pairs of positive integers $(x,y)$ satisfy $x^2+3y^2=2026$?`,
      answer: "0",
      solution: String.raw`Modulo $8$, $x^2\in\{0,1,4\}$ and $3y^2\in\{0,3,4\}$, so $x^2+3y^2\in\{0,1,3,4,5,7\}$. But $2026\equiv2\pmod8$. No pairs.`
    },
    "p-x3": {
      kind: "practice",
      problem: String.raw`How many pairs of positive integers $(x,y)$ satisfy $x^2+3y^2=2028$?`,
      answer: "4",
      solution: String.raw`Modulo $3$, $x^2\equiv2028\equiv0$, so $x=3u$ and $3u^2+y^2=676=26^2$. Then $y<26$ and $y^2\equiv676\equiv1\pmod3$, so $3\nmid y$; and modulo $4$, $3u^2+y^2\equiv0$ forces $u$ and $y$ to have the same parity. Checking the $y<26$ with $3\nmid y$ for which $\frac{676-y^2}3$ is a square: $y=1$ ($u=15$), $y=13$ ($u=13$), $y=22$ ($u=8$), $y=23$ ($u=7$). So $(x,y)=(45,1),(39,13),(24,22),(21,23)$: $4$ pairs.`
    },
    "r-mod45": {
      kind: "practice",
      problem: String.raw`How many of $0,1,\dots,44$ are remainders of perfect squares modulo $45$?`,
      answer: "12",
      solution: String.raw`A number is a square modulo $45=9\cdot5$ exactly when it is a square modulo $9$ and modulo $5$, by the CRT. There are $4$ squares modulo $9$ and $3$ modulo $5$ ({{ref:thm-tables}}), so $4\cdot3=12$.`
    },
    "r-sum3": {
      kind: "practice",
      problem: String.raw`What is the smallest positive integer that is not a sum of three squares of integers?`,
      answer: "7",
      solution: String.raw`$1,\dots,6$ are: $1$, $1+1$, $1+1+1$, $4$, $4+1$, $4+1+1$. And $7\equiv7\pmod8$ is not ({{ref:cor-sums}}).`
    },
    "r-sq64": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<64$ satisfy $x^2\equiv1\pmod{64}$?`,
      answer: "4",
      solution: String.raw`$1,31,33,63$ ({{ref:thm-sq1}}).`
    },
    "r-sq1000": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<1{,}000$ satisfy $x^2\equiv1\pmod{1{,}000}$?`,
      answer: "8",
      solution: String.raw`$1{,}000=8\cdot125$: $4\cdot2=8$.`
    },
    "r-cube37": {
      kind: "practice",
      problem: String.raw`How many $x$ with $0\le x<37$ satisfy $x^3\equiv1\pmod{37}$?`,
      answer: "3",
      solution: String.raw`At most $3$ by {{ref:thm-lagrange}}. Since $3\mid36$, Section N2.3.4 gives exactly $\gcd(3,36)=3$: $1$, $10$ and $26$.`
    },
    "r-p101": {
      kind: "practice",
      problem: String.raw`What is the smallest prime $p>100$ for which $p$ divides $n^2+1$ for some integer $n$?`,
      answer: "101",
      solution: String.raw`$101\equiv1\pmod4$ ({{ref:cor-minus1}}); indeed $10^2+1=101$.`
    },
    "r-utah16": {
      kind: "practice", slug: "2016-utah-state-math-contest-junior-38",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The digital root is the remainder modulo $9$ (with $9$ for $0$), so the second rule is the table of squares modulo $9$. (d) ends in $8$ and (e) ends in $7$. (a) has digital root $5$ and (b) has $8$. Only (c) passes both tests, and since one choice is a square, it is (c): $2512339789576516=50123246^2$.`
    },
    "r-lehigh02": {
      kind: "practice", slug: "2002-lehigh-math-contest-26",
      answer: "2", prompt: "Enter the number.",
      hints: [String.raw`For $n\ge3$, how many factors of $2$ can the sum have?`],
      solution: String.raw`For $n\ge3$, $2^n+4^n\equiv0\pmod8$, and $1+3^n\equiv1+3=4$ (odd $n$) or $1+1=2$ (even $n$) modulo $8$. So the sum has at most two factors of $2$, and at most $2$ zeros; for $n=1,2$ the sums are $10$ and $30$. And $n=3$ gives $1+8+27+64=100$. The answer is $2$.`
    },
    "r-hmmt22": {
      kind: "practice", slug: "2022-hmmt-february-algebra-and-number-theory-4",
      answer: "179", prompt: "Enter the sum.",
      hints: [String.raw`$p$ is the last two digits of an odd square. Which two-digit endings can an odd square have?`],
      solution: String.raw`$p$ is the number formed by the last two digits of $n^2$, and $p$ is odd, so $n$ is odd and $n^2\equiv1\pmod8$; hence $p\equiv1\pmod4$ and $p\equiv n^2\pmod{25}$. The odd squares end in $01,09,21,25,29,41,49,61,69,81,89$, and the primes among these are $29,41,61,89$.
- $29$: $23^2=529$, $q=5$.
- $61$: $19^2=361$, $q=3$.
- $89$: $17^2=289$, $q=2$.
- $41$: $n\equiv\pm21\pmod{50}$, and $n=50k\pm21$ gives $q=\frac{n^2-41}{100}=25k^2\pm21k+4$, which is even, since $k(25k\pm21)$ is. So $q$ would be $2$, and $241$ is not a square. So $41$ fails.

The sum is $29+61+89=179$.`
    },
    "r-smt23": {
      kind: "practice", slug: "2023-smt-discrete-6",
      answer: "52", prompt: "Enter the remainder.",
      hints: [String.raw`Is some multiple of $n^2+n$ one less than a square? Which $x$ are square-ish, then?`],
      solution: String.raw`Since $4\left(n^2+n\right)+1=(2n+1)^2$ and $2n+1$ runs over all residues, $x$ is square-ish exactly when $4x+1\equiv s$ with $s$ a square modulo $103$ (including $0$). With $x\ne0$ we need $s\ne1$, so the square-ish $x$ are $\frac{s-1}4$ for $s=0$ and the $50$ nonzero residues $s\ne1$.

By {{ref:thm-euler}} the $51$ nonzero residues are exactly the roots of $t^{51}-1$, so $t^{51}-1\equiv\prod_s(t-s)$, and dividing by $t-1$ and putting $t=1$: $\prod_{s\ne1}(1-s)\equiv51$. With $50$ factors, $\prod_{s\ne1}(s-1)\equiv51$ as well. The factor from $s=0$ is $-1$, and $4^{51}=2^{102}\equiv1$ by Fermat. So the product is $\equiv-51\equiv52$.`
    },
    "ch-hmmt14": {
      kind: "practice", slug: "2014-hmmt-november-general-10",
      answer: "29", prompt: "Enter the number.",
      hints: [String.raw`For odd $m$, which $n$ makes $n^{n+1}$ easy to know modulo $m$? For even $m$, what is the parity of $n$, and what kind of power is $n^{n+1}$ then?`],
      solution: String.raw`__Odd $m$.__ By the CRT choose $n$ even with $n\equiv-1\pmod m$. Then $n+1$ is odd and $n^{n+1}\equiv-1$. All $25$ odd $m\le49$ work.

__Even $m$.__ If $n$ were even, $n^{n+1}+1$ would be odd. So $n$ is odd, $n+1$ is even, and $x=n^{(n+1)/2}$ satisfies $x^2\equiv-1\pmod m$. Then $4\nmid m$ (squares are $0,1\bmod4$) and every odd prime factor of $m$ is $\equiv1\pmod4$ ({{ref:cor-minus1}}). The even $m\le49$ of this form are $2,10,26,34$. Each works: $n=1$ for $2$, $n=13$ for $10$ ($13^{14}\equiv3^{14}\equiv-1\pmod5$), $n=5$ for $26$, $n=7$ for $34$.

So $25+4=29$ values.`
    },
    "ch-cmimc19": {
      kind: "practice", slug: "2019-cmimc-algebra-and-number-theory-5",
      answer: "121", prompt: "Enter the sum.",
      hints: [String.raw`How are the roots modulo $49$ related to the roots modulo $7$, and those modulo $343$ to those modulo $49$?`],
      solution: String.raw`Modulo $7$: $x^2\equiv2$ has roots $\pm3$, so $x_1=3$.

Modulo $49$: put $x=3+7t$. Then $x^2-2=7+42t+49t^2$, which is $\equiv0\pmod{49}$ when $1+6t\equiv0\pmod7$, $t\equiv1$: $x\equiv10$. The other root is $-10\equiv39$, so $x_2=10$.

Modulo $343$: put $x=10+49s$. Then $x^2-2=98+980s+49^2s^2$, and dividing by $49$, $2+20s\equiv0\pmod7$, $s\equiv2$: $x\equiv108$, and the other root is $343-108=235$. So $x_3=108$.

The sum is $3+10+108=121$. Each step had exactly one $t$, which is why each prime power has exactly two roots, as for $x^2\equiv1$ ({{ref:thm-sq1}}).`
    },
    "ch-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-number-theory-7",
      answer: "112", prompt: "Enter the number of pairs.",
      hints: [String.raw`How many values of $y$ can one $x$ give? Which $x$ change the parity of the count?`],
      solution: String.raw`For each $x$, $y^2\equiv f(x)=x^3+ax+b$ has $2$ solutions if $f(x)$ is a nonzero residue, $1$ if $f(x)\equiv0$, and $0$ otherwise ({{ref:thm-half}}). So the number of solutions has the parity of the number $r$ of distinct roots of $f$, and we count the $f$ with $r=0$ or $r=2$. By {{ref:thm-lagrange}}, $r\le3$.

- Three distinct roots $u,v,w$ with $u+v+w=0$ (no $x^2$ term): ordered pairs $u\ne v$ number $17\cdot16=272$; excluding $w=u$ ($v=-2u$, $16$ pairs) and $w=v$ ($16$ pairs) leaves $240$, so $40$ polynomials.
- A double root $u$ and a root $-2u\ne u$: $u\ne0$, $16$ polynomials.
- A triple root: $x^3$ only, $1$ polynomial ($r=1$).
- Exactly one root: $(x-u)\left(x^2+ux+c\right)$ with the quadratic having no root, that is, discriminant $u^2-4c$ a non-residue: $8$ values of $c$ for each $u$, $136$ polynomials.

So $r=0$ for $289-40-16-1-136=96$ polynomials, and the answer is $96+16=112$.`
    },
    "ch-pumac25": {
      kind: "practice", slug: "2025-pumac-division-a-number-theory-8",
      answer: "42", prompt: "Enter the number.",
      hints: [String.raw`Which shift of $x$ simplifies the right side? How are its values at $t$ and $-t$ related, modulo $47$?`],
      solution: String.raw`With $t=x-2$: $x^2-4x+1=t^2-3$ and $x^3-6x^2+16=(x-2)\left(x^2-4x-8\right)=t\left(t^2-12\right)$. So the right side is $F(t)=t\left(t^2-3\right)\left(t^2-12\right)$, and $F(-t)=-F(t)$.

Since $47\equiv3\pmod4$, $-1$ is a non-residue ({{ref:cor-minus1}}), so when $F(t)\ne0$ exactly one of $F(t)$ and $F(-t)=-F(t)$ is a residue. That one gives two values of $y$ and the other gives none: two solutions for the pair $\pm t$, as many as the pair has members. A $t$ with $F(t)=0$ gives only $y=0$, which is excluded. So the number of solutions is the number of $t$ with $F(t)\not\equiv0$.

The roots are $t=0$ and the roots of $t^2\equiv3$ and $t^2\equiv12$. Since $12^2=144\equiv3$ and $24^2=576\equiv12$, these are $\pm12$ and $\pm24$: five roots. The answer is $47-5=42$.`
    },
    "ch-cmimc17": {
      kind: "practice", slug: "2017-cmimc-number-theory-8",
      answer: "192", prompt: "Enter the last three digits.",
      hints: [String.raw`How many pairs $(b,c)$ give $b^2+c^2\equiv k\pmod{2017}$? Since $2017\equiv1\pmod4$, does $b^2+c^2$ factor?`],
      solution: String.raw`Let $p=2017\equiv1\pmod4$, and $i^2\equiv-1$ ({{ref:cor-minus1}}). The map $(b,c)\mapsto(u,v)=(b+ic,b-ic)$ is a bijection of pairs modulo $p$ (it can be inverted since $2$ and $2i$ are units), and $b^2+c^2\equiv uv$. So the number of pairs with $b^2+c^2\equiv k$ is the number with $uv\equiv k$: $p-1$ if $k\not\equiv0$, and $2p-1$ if $k\equiv0$.

Counting all triples modulo $p$ (zeros allowed) with $a^2+b^2+c^2\equiv0$: $a=0$ gives $2p-1$, and each of the $p-1$ other $a$ gives $p-1$, for $p^2$ in all. Now remove triples with a zero coordinate. A coordinate is $0$ in $2p-1$ triples (the other two satisfy $b^2+c^2\equiv0$); two coordinates are $0$ only in $(0,0,0)$. By inclusion and exclusion, $3(2p-1)-3+1=6p-5$ triples have a zero. So
$$\begin{aligned}N&=p^2-6p+5=(p-1)(p-5)\\&=2016\cdot2012=4056192,\end{aligned}$$
and the last three digits are $192$.`
    },
    "ch-pumac12": {
      kind: "practice", slug: "2012-pumac-division-a-number-theory-2",
      answer: "1", prompt: "Enter the number of ways.",
      hints: [String.raw`Modulo $8$, can a sum of four squares that is $\equiv0$ contain an odd square? What follows if not?`],
      solution: String.raw`Let $a^2+b^2+c^2+d^2=4^k$ with $k\ge2$, so the sum is $\equiv0\pmod8$. Odd squares are $\equiv1$ and even squares $\equiv0$ or $4\pmod8$. The number of odd squares is even. Two odd squares give $2$ plus two terms from $\{0,4\}$, which is $2$ or $6\pmod8$; four give $4$. Neither is $0$, so $a,b,c,d$ are all even, and $\left(\frac a2\right)^2+\dots+\left(\frac d2\right)^2=4^{k-1}$.

Starting from $2^{2012}=4^{1006}$ and halving $1005$ times reaches $4=1^2+1^2+1^2+1^2$, the only way to write $4$ as four positive squares. So the only way is $a=b=c=d=2^{1005}$: $1$ way.`
    }
  },
  review: { title: "Review Problems", items: ["r-mod45", "r-sum3", "r-sq64", "r-sq1000", "r-cube37", "r-p101", "r-utah16", "r-lehigh02", "r-hmmt22", "r-smt23"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac12", "ch-pumac17", "ch-pumac25", "ch-hmmt14", "ch-cmimc19", "ch-cmimc17"] },
  marks: { veryHard: ["ch-cmimc17"] }
};
