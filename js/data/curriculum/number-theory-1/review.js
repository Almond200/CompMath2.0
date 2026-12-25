// Number Theory I: the volume review set, "Number Theory I Review" (curriculum/packets/N1-review.md).
// Its Review Problems are not another chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places; the others are our own, fresh variants of curriculum/TIER-I-ASSESSMENTS.md.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/n1_review.py every answer.
// Figures: review-figures.js, from tools/curriculum/figures/n1_review.py.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["number-theory-1"] = {
  title: "Number Theory I Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. If your answer is a list, ask yourself why nothing is missing. Only the hardest problems have a hint.`,
  order: [
    "rv-odometer", "rv-ones", "rv-largest", "rv-stops", "rv-root", "rv-numeral", "rv-stripes", "rv-fours",
    "rv-boxes", "rv-sum", "rv-tram", "rv-divide", "rv-twenty", "rv-erase", "rv-factorial", "rv-twins",
    "rv-digit", "rv-cycle", "rv-three", "rv-halves", "rv-skipped", "rv-tuples", "rv-rectangle", "rv-percent",
    "rv-family", "rv-powers", "rv-ages", "rv-squarish", "rv-pentagon", "rv-quadruples"
  ],
  items: {
    "rv-odometer": {
      kind: "review", slug: "2010-amc-10a-9", uses: ["N1.5", "N1.9"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`A bound decides before any digit does. $x$ has three digits, so $x+32$ is at most $999+32=1031$. It has four digits, so it is at least $1000$. The only palindrome from $1000$ to $1031$ is $1001$. So $x=1001-32=969$. This is a palindrome, too, and its digit sum is $24$, choice (E).`
    },
    "rv-ones": {
      kind: "review", slug: "1993-ahsme-7", uses: ["N1.2", "N1.5"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`A number of $k$ ones is $\frac{10^k-1}9$, because $k$ nines are $10^k-1$. So
$$Q=\frac{10^{24}-1}{10^4-1}.$$
This is a {{go:N1.2:thm-anbn|difference of powers}} with $a=10^4$ and $n=6$:
$$Q=10^{20}+10^{16}+10^{12}+10^8+10^4+1.$$
The number has $21$ digits, and $6$ of them are ones. So there are $15$ zeros, choice (E).

It would also work without a formula: long division of $24$ ones by $1111$ gives a $1$ for each block of four.`
    },
    "rv-largest": {
      kind: "review", slug: "2026-amc-10a-11", uses: ["N1.1", "N1.3"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`First find the lcm of the five given numbers. $24=2^3\cdot3$, $60=2^2\cdot3\cdot5$ and $240=2^4\cdot3\cdot5$, so it is $240$, one of the numbers. The lcm of all six is a multiple of $240$, and it is one of the six. So there are two cases.

- The lcm is $240$. Then $n$ is a divisor of $240$ with three digits and not $240$ itself. The next smaller divisors are $120$ and $80$. So $n=120$.
- The lcm is $n$. Then $n$ is a multiple of $240$ with three digits and not $240$: $480$, $720$ or $960$.

The sum is $120+480+720+960=2280$, choice (D). The word "distinct" excludes $n=240$. Whoever overlooks it gets $2520$, which is not among the choices.`
    },
    "rv-stops": {
      kind: "review", uses: ["N1.1", "N1.5"],
      problem: String.raw`For how many integers $n$ from $1$ to $1000$ is $\frac n{420}$ a terminating decimal?`,
      answer: "47", prompt: "Enter a number.",
      solution: String.raw`"Terminating" is a question about the primes in the denominator. $420=2^2\cdot3\cdot5\cdot7$. In lowest terms only $2$ and $5$ may be left (N1.5.3). So the factors $3$ and $7$ must cancel, and this happens exactly when $21$ divides $n$.

Now we count multiples: $\left\lfloor\frac{1000}{21}\right\rfloor=47$, since $21\cdot47=987$.`
    },
    "rv-root": {
      kind: "review", uses: ["N1.2", "N1.6"],
      problem: String.raw`For how many integers $n$ from $1$ to $200$ is $\sqrt{12n}$ a rational number?`,
      answer: "8", prompt: "Enter a number.",
      solution: String.raw`The square root of an integer is either an integer or irrational (N1.6.2). So $12n$ must be a perfect square. In $12n=2^2\cdot3\cdot n$ the exponent of $3$ has to become even. So $n=3k^2$ with a positive integer $k$, and then $12n=(6k)^2$.

From $3k^2\le200$ we get $k^2\le66$, so $k=1,\dots,8$. There are $8$ such integers.`
    },
    "rv-numeral": {
      kind: "review", uses: ["N1.5", "N1.9"],
      problem: String.raw`In base $b$ the sum $56_b+34_b$ is a number with three digits. The first two of them are $1$ and $0$. Find $b$.`,
      answer: "9", prompt: "Enter a number.",
      solution: String.raw`We add place by place. The units are $6+4=10$, and the next place is $5+3$ and perhaps a carry. The result there must be exactly $b$: one carry to the third place, and $0$ is left. So $b=8$ without a carry from the units, or $b=9$ with one.

For $b=8$ the units $10=1\cdot8+2$ give a carry. This is a contradiction. For $b=9$ we have $10=1\cdot9+1$, and the carry is there. So $b=9$, and the sum is $101_9$.

Test in base $10$: $56_9=51$, $34_9=31$, and $101_9=82=51+31$.`
    },
    "rv-stripes": {
      kind: "review", slug: "2018-pumac-division-a-algebra-1", uses: ["N1.3", "N1.5"],
      answer: "37", prompt: "Enter a number.",
      solution: String.raw`The first numbers are $a_1=0.11$, $a_2=0.0101$ and $a_3=0.001001$. Each has two ones, at the places $k$ and $2k$. So we add all first ones and all second ones separately. The first ones are at the places $1,2,3,\dots$, and the second ones at $2,4,6,\dots$:
$$0.1111\dots+0.0101\dots=0.1212\dots$$
This {{go:N1.5:thm-rep|repeating decimal}} is $\frac{12}{99}=\frac4{33}$, in lowest terms. So $p+q=37$.`
    },
    "rv-fours": {
      kind: "review", slug: "2023-bmt-discrete-math-3", uses: ["N1.5", "N1.9"],
      answer: "1111", prompt: "Enter a number.",
      solution: String.raw`What changes from $n$ to $n+1$? If $n$ ends in some nines, they become zeros, and the digit before them grows by $1$. All other digits stay. Nines and zeros are not fours. So the number of fours grows exactly when the digit that grows was a $3$.

So $n$ ends in a $3$ and then some nines, perhaps none. We count by the number of nines:

- ending $3$: $1000$ numbers below $10{,}000$,
- ending $39$: $100$ numbers,
- ending $399$: $10$ numbers,
- $3999$: one number.

The cases do not overlap. The sum is $1111$.`
    },
    "rv-boxes": {
      kind: "review", uses: ["N1.3", "N1.8"],
      problem: String.raw`A shop sells pencils in closed boxes of $9$ and of $15$. In how many ways can it deliver exactly $300$ pencils if it uses at least one box of each kind?`,
      answer: "6", prompt: "Enter a number.",
      solution: String.raw`$9x+15y=300$ becomes $3x+5y=100$ after division by the gcd $3$. (If the gcd did not divide $300$, we could stop here.) Modulo $3$ this says $2y\equiv1$, so $y\equiv2$. So $y=2+3t$ and $x=30-5t$.

Both are at least $1$. This means $t\ge0$ and $30-5t\ge1$, so $t\le5$. These are $6$ ways, from $30$ small and $2$ large boxes to $5$ small and $17$ large ones. At $t=6$ there would be no small box, and this is not allowed.`
    },
    "rv-sum": {
      kind: "review", slug: "2026-amc-12b-9", uses: ["N1.7", "N1.8"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Divide by $2$: $10a+13b=1013$. The remainder on division by $10$ shows which $b$ are possible: $3b\equiv3\pmod{10}$. We may cancel $3$, so $b\equiv1\pmod{10}$.

Which $b$ is best? If $b$ grows by $10$, then $a$ falls by $13$, and the sum falls by $3$. So $b$ should be as large as possible. $13b<1013$ gives $b\le77$, so $b=71$ and $a=\frac{1013-923}{10}=9$. The sum is $80$, choice (B).`
    },
    "rv-tram": {
      kind: "review", uses: ["N1.3", "N1.7"],
      problem: String.raw`A tram passes a crossing at minute $3$ and then every $10$ minutes. A bus passes it at minute $9$ and then every $14$ minutes. How many times do they pass in the same minute, from minute $0$ to minute $360$?`,
      answer: "5", prompt: "Enter a number.",
      solution: String.raw`We look for $m\equiv3\pmod{10}$ and $m\equiv9\pmod{14}$. The bus comes at $9,23,\dots$, and $23$ fits both. After that, common minutes are {{go:N1.7:thm-meet|as far apart}} as the lcm of $10$ and $14$, which is $70$. So they are $23,93,163,233,303$, and $373$ is too late. They meet $5$ times.

If the bus started one minute later, it would come only at even minutes, and the tram only at odd ones. Then they would never meet. The gcd of $10$ and $14$ is $2$, and this decides.`
    },
    "rv-divide": {
      kind: "review", slug: "2025-amc-10a-17", uses: ["N1.1", "N1.3"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`A remainder tells us a multiple: $N$ divides $273436-16=273420$ and $272760-15=272745$. So $N$ divides the gcd of these numbers. We use the Euclidean algorithm. The difference is $675$, and $273420=675\cdot405+45$. Since $45$ divides $675$, the gcd is $45$.

So $N$ is a divisor of $45$. But a remainder is smaller than the divisor, so $N>16$. The divisors of $45$ are $1,3,5,9,15,45$. Only $45$ is left, with the tens digit $4$, choice (E).`
    },
    "rv-twenty": {
      kind: "review", uses: ["N1.2", "N1.4"],
      problem: String.raw`Find the smallest positive integer that is a multiple of $18$ and has exactly $20$ positive divisors.`,
      answer: "432", prompt: "Enter a number.",
      solution: String.raw`The number of divisors is a product of exponents plus $1$. $20=10\cdot2=5\cdot4=5\cdot2\cdot2$, so the exponents are $(19)$, $(9,1)$, $(4,3)$ or $(4,1,1)$. The number is a multiple of $2\cdot3^2$. So it has at least two primes, and the exponent of $3$ is at least $2$.

- $(9,1)$: the $3$ needs the exponent $9$. This gives $2\cdot3^9$, more than $30{,}000$.
- $(4,3)$: $2^4\cdot3^3=432$ or $2^3\cdot3^4=648$.
- $(4,1,1)$: the $3$ needs the exponent $4$, so the smallest is $2\cdot3^4\cdot5=810$.

The smallest number is $432$. Without the condition about $18$ it would be $2^4\cdot3\cdot5=240$. But $240$ is not a multiple of $9$.`
    },
    "rv-erase": {
      kind: "review", slug: "2007-umd-hsmc-part-i-22", uses: ["N1.6", "N1.9"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The choices are intervals, so an example may be enough. Products become large quickly. If the small numbers are gone, the product of two remaining ones is greater than $2007$. $44\cdot45=1980$ is still possible, but $45\cdot46=2070$ is not. So Mary erases $2,3,\dots,44$. The number $1$ can stay: it would only give $1\cdot k=k$, and this is not a product of two __other__ numbers.

So $43$ erased numbers are enough. The smallest number $x$ is at most $43$, and so $x<50$, choice (A). We do not need to know $x$ exactly.`
    },
    "rv-factorial": {
      kind: "review", uses: ["N1.2", "N1.4"],
      problem: String.raw`Find the largest integer $k$ such that $24^k$ divides $60!$.`,
      answer: "18", prompt: "Enter a number.",
      solution: String.raw`$24^k=2^{3k}\cdot3^k$. So we compare two exponents. By {{go:N1.4:thm-legendre|Legendre's formula}} the prime $2$ occurs $30+15+7+3+1=56$ times in $60!$, and $3$ occurs $20+6+2=28$ times.

We need $3k\le56$ and $k\le28$. The first condition gives $k\le18$, and it is the stricter one. So $k=18$. Here the smaller prime is the bottleneck, because each $24$ uses three of them.`
    },
    "rv-twins": {
      kind: "review", uses: ["N1.1", "N1.2"],
      problem: String.raw`Let $p$ and $p+2$ both be prime, and $p>3$. Show that their sum is a multiple of $12$.`,
      proof: true,
      solution: String.raw`Every prime greater than $3$ is a {{go:N1.2:thm-six|neighbor of a multiple of 6}}, so it leaves $1$ or $5$ on division by $6$. If $p$ left $1$, then $p+2$ would leave $3$ and would be a multiple of $3$. It is greater than $3$, so it would not be prime. So $p=6k+5$ with an integer $k\ge0$. The sum is
$$p+(p+2)=2(6k+5)+2=12(k+1).$$
This is a multiple of $12$. $\square$

Another way is to look at the number between them. It is a multiple of $2$ and of $3$, so of $6$, and the sum is twice this number. The condition $p>3$ is necessary: $3+5=8$.`
    },
    "rv-digit": {
      kind: "review", slug: "1983-ahsme-16", uses: ["N1.1", "N1.6"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Sort the digits by the length of the numbers. The numbers $1$ to $9$ use $9$ digits, and $10$ to $99$ use $2\cdot90=180$. So $189$ digits come before $100$. Then $1983-189=1794$ digits belong to numbers with three digits. Division with remainder says where we are: $1794=3\cdot598+0$.

The remainder is $0$, so it is the last digit of the $598$th number. The first one is $100$, so this number is $100+597=697$. The digit is $7$, choice (D). (Adding $598$ instead of $597$ gives the wrong digit $8$, and this is a choice, too.)`
    },
    "rv-cycle": {
      kind: "review", uses: ["N1.3", "N1.7"],
      problem: String.raw`A sequence starts at $1$, and each term is $12$ times the term before it. What is the remainder of the $61$st term on division by $40$?`,
      answer: "16", prompt: "Enter a number.",
      solution: String.raw`The $61$st term is $12^{60}$, because the first one is $12^0$. We write down the remainders on division by $40$:
$$1,\ 12,\ 24,\ 8,\ 16,\ 32,\ 24,\ 8,\ \dots$$
From $12^2$ on, the block $24,8,16,32$ of length $4$ repeats, since the next remainder depends only on the last one. The start $1,12$ never comes back. The exponents $4,8,12,\dots$ belong to the remainder $16$. So $12^{60}$ leaves $16$.

__Without a list.__ $40=8\cdot5$, and $8$ and $5$ are relatively prime. $12^{60}$ is a multiple of $8$. Modulo $5$ it is $2^{60}=16^{15}\equiv1$. The multiples of $8$ below $40$ are $0,8,16,24,32$, and only $16$ leaves $1$ on division by $5$.`
    },
    "rv-three": {
      kind: "review", slug: "2008-pumac-division-a-number-theory-8", uses: ["N1.2", "N1.8"],
      answer: "2,29,31", prompt: "Enter the three primes, separated by commas.",
      solution: String.raw`Three primes with $p+q=r$: two odd primes would have an even sum greater than $2$. So $p=2$ or $q=2$. The expression is $(r-p)(q-p)-27p=q(q-p)-27p$.

- $q=2$: we get $4-2p-27p=4-29p$, and this is negative. So it is not a square.
- $p=2$: we get $q^2-2q-54=(q-1)^2-55$. Let this be $s^2$. Then $(q-1-s)(q-1+s)=55$.

The factor pairs are $1\cdot55$ and $5\cdot11$. Half of the sum is $q-1$, so $q-1=28$ or $q-1=8$. Only $q=29$ is prime ($9$ is not). Then $r=31$ is prime, too, and $28^2-55=729=27^2$. So the only set is $\{2,29,31\}$.`
    },
    "rv-halves": {
      kind: "review", slug: "1999-lehigh-math-contest-39", uses: ["N1.3", "N1.5"],
      answer: "3", prompt: "Enter a number.",
      solution: String.raw`The number is $100a+b$. Both sides contain $a+b$, so let $s=a+b$. Then $100a+b=99a+s$, and the condition is $s^2=99a+s$, or
$$s(s-1)=99a.$$
Neighbors are relatively prime. So $9$ divides one of $s,s-1$ completely, and $11$ also divides one of them. The number has four digits, so $s$ is between $32$ and $99$.

- Both divide $s$: $s=99$.
- Both divide $s-1$: $s=100$ is too large.
- $9\mid s$ and $11\mid s-1$: $s=45$.
- $11\mid s$ and $9\mid s-1$: $s=55$.

Now the test: $99^2=9801$ with $98+01=99$, $45^2=2025$ with $20+25=45$, and $55^2=3025$ with $30+25=55$. All three work. So there are $3$ numbers.`
    },
    "rv-skipped": {
      kind: "review", uses: ["N1.3", "N1.6"],
      problem: String.raw`Let $f(n)=\left\lfloor\frac n3\right\rfloor+\left\lfloor\frac n5\right\rfloor$ for positive integers $n$. How many of the integers from $1$ to $100$ are not values of $f$?`,
      answer: "12", prompt: "Enter a number.",
      solution: String.raw`Follow $f$ step by step. When $n$ grows by $1$, the first floor grows only if the new $n$ is a multiple of $3$, and the second only for a multiple of $5$. So $f$ usually stays or grows by $1$. It grows by $2$ exactly at the common multiples of $3$ and $5$, the multiples of $15$. There one value is skipped.

At $n=15k$ we have $f=5k+3k=8k$. So the skipped value is $8k-1$. From $8k-1\le100$ we get $k\le12$. So $12$ integers are skipped: $7,15,23,\dots,95$.`
    },
    "rv-tuples": {
      kind: "review", slug: "2019-aime-ii-3", uses: ["N1.3", "N1.4"],
      answer: "96", prompt: "Enter a number.",
      solution: String.raw`Seven unknowns and three equations look hopeless. But $70,71,72$ are neighbors, and the equations share letters. The number $c$ divides $70$ and $71$, so $c=1$. The number $e$ divides $71$ and $72$, so $e=1$. Then $d=71$.

What is left is $ab=70$ and $fg=72$. An ordered pair with a given product is fixed by its first number, and this can be any divisor. $70=2\cdot5\cdot7$ has $8$ divisors, and $72=2^3\cdot3^2$ has $12$. The two choices are independent, so there are $8\cdot12=96$ tuples.`
    },
    "rv-rectangle": {
      kind: "review", slug: "2020-smt-general-24", uses: ["N1.2", "N1.8"],
      answer: "188", prompt: "Enter a number.",
      solution: String.raw`Let the sides be $a\le b$. The area is $ab$, the perimeter is $2(a+b)$. A product and a sum of the same letters call for {{go:N1.8:thm-product|completing the product}}:
$$ab-2a-2b=(a-2)(b-2)-4.$$
This is $2020$ or $-2020$. So $(a-2)(b-2)$ is $2024$ or $-2016$.

- $-2016$: one factor is negative, and $a\ge1$ leaves only $a-2=-1$. Then $b=2018$, and the perimeter is $4038$.
- $2024=2^3\cdot11\cdot23$: for a given product the sum is smallest when the factors are close together. The closest ones are $44\cdot46$. So $a=46$, $b=48$, and the perimeter is $188$. (Two negative factors would both be $-1$, with the product $1$.)

The answer is $188$. Test: $46\cdot48=2208=2020+188$.`
    },
    "rv-percent": {
      kind: "review", slug: "2015-aime-ii-1", uses: ["N1.3", "N1.9"],
      answer: "131", prompt: "Enter a number.",
      solution: String.raw`Translate the percents into fractions in lowest terms: $N=\frac{78}{100}a=\frac{39}{50}a$ and $N=\frac{116}{100}b=\frac{29}{25}b$ with integers $a$ and $b$.

From $50N=39a$ we see that $39$ divides $50N$. It is relatively prime to $50$, so $39$ divides $N$. In the same way $29$ divides $N$. So $N$ is a multiple of $39\cdot29=1131$. This is a necessary condition, and now we test the smallest candidate: $N=1131$ gives $a=1450$ and $b=975$, and both are integers. So $N=1131$, and the remainder is $131$.`
    },
    "rv-family": {
      kind: "review", slug: "2003-fermat-contest-25", uses: ["N1.4", "N1.8"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$1\cdot4+2112=2116=46^2$ is a square already. So $n+2112$ and $4n+2112$ must be squares. The second is $4(n+528)$, so $n+528$ is a square. Let
$$n+2112=a^2,\qquad n+528=c^2.$$
The difference is free of $n$: $(a-c)(a+c)=1584$. Both factors have the same parity, and the product is even, so both are even. Let them be $2u$ and $2v$ with $u<v$. Then $uv=396=2^2\cdot3^2\cdot11$ and $c=v-u$. The number $396$ has $18$ divisors, so there are $9$ pairs $u<v$.

But $n=c^2-528$ must be positive, so $c\ge23$. The pairs with the closest factors have the smallest $c$: $18\cdot22$ gives $4$, $12\cdot33$ gives $21$, and $11\cdot36$ gives $25$. So two pairs drop out, and $7$ are left. The smallest of the other values is $n=25^2-528=97$, so $n$ is different from $1$ and $4$. The answer is $7$, choice (B).`
    },
    "rv-powers": {
      kind: "review", slug: "2019-smt-general-22", uses: ["N1.2", "N1.9"],
      answer: "4911", prompt: "Enter a number.",
      solution: String.raw`If all exponents of a number have the common divisor $k>1$, then it is a $k$th power, and the other way round. So "exponent-happy" means: not a {{go:N1.2:thm-power|perfect power}}. There are $4999$ integers from $2$ to $5000$, and we count the perfect powers among them. Prime exponents are enough, because a sixth power is a square, too. Without the number $1$ we have

- squares: $70^2=4900$, so $69$,
- cubes: $17^3=4913$, so $16$,
- fifth powers: $5^5=3125$, so $4$,
- seventh powers: $3^7=2187$, so $2$,
- eleventh powers: only $2^{11}=2048$, so $1$.

Thirteenth powers are too large. Some numbers are counted twice. Squares and cubes at once are the sixth powers $2^6,3^6,4^6$. Squares and fifth powers at once are the tenth powers, only $2^{10}$. Other combinations need the exponent $14$ or more. So there are $69+16+4+2+1-3-1=88$ perfect powers, and $4999-88=4911$ numbers are left.`
    },
    "rv-ages": {
      kind: "review", slug: "1972-ahsme-34", uses: ["N1.2", "N1.3"],
      answer: "A", prompt: "Enter the letter of your choice.",
      hints: [String.raw`In both equations bring the terms so that $H$ and $D$ stand on one side and $D$ and $T$ on the other. What do the new equations have in common?`],
      solution: String.raw`Let $D,T,H$ be the ages. Then $3D+T=2H$ and $2H^3=3D^3+T^3$. The same pattern of coefficients appears in both. Take $2D$ and $2D^3$ to the left side:
$$\begin{aligned}2(H-D)&=D+T,\\2(H^3-D^3)&=D^3+T^3.\end{aligned}$$
Now both sides of the second equation can be factored, and the first gives one factor. Since $D+T>0$, we may divide:
$$H^2+HD+D^2=D^2-DT+T^2.$$
So $H(H+D)=T(T-D)$. With $T=2H-3D$ the right side is $(2H-3D)(2H-4D)$. This gives $3H^2-15HD+12D^2=0$, or
$$(H-D)(H-4D)=0.$$
$H=D$ would give $T=-D$, and this is not an age. So $H=4D$ and $T=5D$. All ages are multiples of $D$, and they are relatively prime. So $D=1$, and the ages are $1,4,5$. The sum of the squares is $1+16+25=42$, choice (A).`
    },
    "rv-squarish": {
      kind: "review", slug: "1980-ahsme-30", uses: ["N1.5", "N1.6"],
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`The first two digits are a square $a^2$. How far can the whole square $n^2$ be from $(100a)^2$?`, String.raw`Write $n=100a+k$ and look at each block of two digits.`],
      solution: String.raw`Let the first two digits be $a^2$, so $a$ is from $4$ to $9$. Then $n^2$ lies between $(100a)^2$ and $(100a)^2+10^4$. Let $n=100a+k$:
$$n^2=10{,}000a^2+200ak+k^2.$$
From $200ak<10{,}000$ we get $ak<50$, so $k\le12$. The last two digits are those of $k^2$. They must be a square without a $0$, so $k=4,\dots,9$. ($k=11$ and $k=12$ give $21$ and $44$.)

Then $k^2$ stays below $100$, and the middle two digits are $2ak$. This must be one of $16,25,36,49,64,81$, and it is even: $ak=8$, $18$ or $32$. With $a$ and $k$ from $4$ to $9$ only $32=4\cdot8=8\cdot4$ is possible. So there are $2$ numbers, choice (B): $408^2=166464$ and $804^2=646416$.`
    },
    "rv-pentagon": {
      kind: "review", slug: "2000-aime-i-2", uses: ["N1.2", "N1.8"],
      answer: "21", prompt: "Enter a number.",
      solution: String.raw`The points are $B=(v,u)$, $C=(-v,u)$, $D=(-v,-u)$ and $E=(v,-u)$. So $BCDE$ is a rectangle with the sides $2v$ and $2u$, and the triangle $ABE$ is attached to its right side.

{{fig:review-pentagon}}

The triangle has the base $BE=2u$ and the height $u-v$. So the area is
$$4uv+u(u-v)=u^2+3uv=u(u+3v).$$
Now the geometry is finished, and a product of integers is left: $u(u+3v)=451=11\cdot41$. The second factor is larger than $u$ and smaller than $4u$. So $1\cdot451$ is impossible, and $u=11$, $u+3v=41$, $v=10$. The sum is $21$.`
    },
    "rv-quadruples": {
      kind: "review", slug: "1993-aime-4", uses: ["N1.6", "N1.8"],
      answer: "870", prompt: "Enter a number.",
      hints: [String.raw`Describe $b$ and $c$ by their distances from $a$. What is $d$ then?`, String.raw`Two distances with a given product are left. For each pair, count the possible values of $a$.`],
      solution: String.raw`The condition $a+d=b+c$ says that $b$ is as far from $a$ as $d$ is from $c$. So let $b=a+x$, $c=a+y$ and $d=a+x+y$ with $0<x<y$. Then
$$bc-ad=(a+x)(a+y)-a(a+x+y)=xy.$$
So $xy=93=3\cdot31$, and $a$ has disappeared. There are two pairs.

- $x=1$, $y=93$: $d=a+94\le499$, so $a$ is from $1$ to $405$.
- $x=3$, $y=31$: $d=a+34\le499$, so $a$ is from $1$ to $465$.

Together these are $405+465=870$ quadruples.`
    }
  }
};
