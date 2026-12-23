  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Five runners finish a heat. In the first question, a gold medal and a silver medal are given to two of them. In the second, two of them are chosen to run in the final. How many outcomes does each question have?`,
      choices: [String.raw`$20$ and $20$`, String.raw`$10$ and $10$`, String.raw`$20$ and $10$`, String.raw`$10$ and $20$`],
      answer: "C",
      solution: String.raw`Medals: the gold goes to any of $5$ runners and the silver to any of the other $4$, so there are $5\cdot4=20$ outcomes, and "Ana gold, Ben silver" differs from "Ben gold, Ana silver". For the final only the set of two runners matters. The $20$ ordered outcomes list every set twice, so there are $10$ sets. One outcome is an ordered pair in the first question and a set in the second.`
    },
    "ex-12u": {
      kind: "example", slug: "2012-utah-state-math-contest-junior-10",
      title: "Three places out of twelve",
      solution: String.raw`An outcome is an ordered list (first, second, third) of three different sprinters. The winner is any of $12$, second place any of the other $11$, third any of the remaining $10$. So there are $P(12,3)=12\cdot11\cdot10=1320$ outcomes, choice (D). The other $9$ places are not asked about, so we stop after three factors.`
    },
    "ex-00l": {
      kind: "example", slug: "2000-lehigh-math-contest-22",
      title: "Officers are an ordered list",
      solution: String.raw`The four positions are different, so a board is an ordered list (president, vice-president, secretary, treasurer) of four different students. There are $P(10,4)=10\cdot9\cdot8\cdot7=5040$ boards. As a check with factorials: $\frac{10!}{6!}=5040$.`
    },
    "c-perm": {
      kind: "checkpoint",
      q: String.raw`A lock code is a list of $3$ letters from A, B, C, D, E. Which count is $5\cdot4\cdot3=60$?`,
      choices: [String.raw`Codes in which letters may repeat.`, String.raw`Codes with three different letters.`, String.raw`Sets of three different letters.`, String.raw`Codes with three different letters in alphabetical order.`],
      answer: "B",
      solution: String.raw`Each factor is the number of letters still unused, so the product counts ordered lists of three different letters. With repeats allowed the count is $5^3=125$. A set of three letters, or a code in alphabetical order, is fixed by its letters, so those counts are $60/3!=10$.`
    },
    "ex-03a8": {
      kind: "example", slug: "2003-amc-8-16",
      title: "The driver first",
      solution: String.raw`The driver's seat has a rule, so fill it first ({{ref:fig:car}}): Bonnie or Carlo, $2$ ways. The other three people can sit in the other three seats in any order, $3!=6$ ways. So there are $2\cdot6=12$ arrangements, choice (D).

If we filled the back seats first, the number of possible drivers would depend on who sits in the back, and we couldn't simply multiply.`
    },
    "ex-15a8": {
      kind: "example", slug: "2015-amc-8-4",
      title: "Ends and middle",
      solution: String.raw`The two ends must hold the boys. They can be placed there in $2!=2$ orders. The three girls fill the three middle seats in $3!=6$ orders. The two steps don't affect each other, so there are $2\cdot6=12$ arrangements, choice (E).`
    },
    "ex-02b": {
      kind: "example", slug: "2002-amc-10b-9",
      title: "The position of a word",
      solution: String.raw`In alphabetical order the letters are A, M, O, S, U. Count the words that come before USAMO.

Words starting with A, M, O or S come first: $4$ blocks of $4!=24$ words, so $96$ words. Inside the block starting with U, the second letter is A, M, O or S. Words starting UA, UM or UO come before US: $3$ blocks of $3!=6$, so $18$ words. Inside the block US, the next letter A is the smallest available, and so are M and O after it: USAMO is the first word of the block.

So $96+18=114$ words come before USAMO, and it is in position $115$, choice (D).`
    },
    "c-dict": {
      kind: "checkpoint",
      q: String.raw`The $24$ arrangements of the letters P, Q, R, S are listed in alphabetical order. In which position is the first word that starts with S?`,
      choices: [String.raw`$18$`, String.raw`$19$`, String.raw`$21$`, String.raw`$24$`],
      answer: "B",
      solution: String.raw`The blocks starting with P, Q and R come first, and each has $3!=6$ words. That is $18$ words, so the first word starting with S, which is SPQR, is in position $19$.`
    },
    "a-15m": {
      kind: "practice", slug: "2015-mbmt-lower-counting-2", answer: "24", prompt: "Enter a number.",
      solution: String.raw`Four different letters in a row: $4!=4\cdot3\cdot2\cdot1=24$.`
    },
    "a-23b": {
      kind: "practice", slug: "2023-bmmt-individual-2", answer: "6", prompt: "Enter a number.",
      solution: String.raw`An order is a permutation of the three fruits: $3!=6$.`
    },
    "a-17m": {
      kind: "practice", slug: "2017-mbmt-lower-counting-6", answer: "720", prompt: "Enter a number.",
      solution: String.raw`Each song is played once, so an order is a permutation of the $6$ songs: $6!=720$.`
    },
    "a-code": {
      kind: "practice", answer: "15600", prompt: "Enter a number.",
      problem: String.raw`How many three-letter codes, using the $26$ letters of the alphabet, have three different letters?`,
      solution: String.raw`An ordered list of $3$ different letters from $26$: $P(26,3)=26\cdot25\cdot24=15600$.`
    },
    "a-18c": {
      kind: "practice", slug: "2018-calgary-junior-math-contest-1", answer: "18", prompt: "Enter a number.",
      solution: String.raw`Fill the restricted place first. The first digit can be $2$, $1$ or $8$: $3$ ways. The other three digits, including $0$, fill the last three places in $3!=6$ ways. So $3\cdot6=18$. Another way: all $4!=24$ arrangements, minus the $3!=6$ that start with $0$.`
    },
    "a-13c": {
      kind: "practice", slug: "2013-cayley-contest-14", answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The largest number puts the digits in decreasing order: $3210$. The smallest can't start with $0$, so it starts with the smallest other digit, $1$, and continues in increasing order: $1023$. The difference is $3210-1023=2187$, choice (A).`
    },
    "a-05p": {
      kind: "practice", slug: "2005-pascal-contest-16", answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`An even number must end in $2$ or $6$. The largest: put the largest digits in front, $9,6,5,1$, and end with $2$: $96512$. (Ending in $6$ gives at most $95216$.) The smallest: start with the smallest digits and end with the larger even digit, $6$: $12596$. The difference is $96512-12596=83916$, choice (A).`
    },
    "a-19f": {
      kind: "practice", slug: "2019-fermat-contest-10", answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The first digit must be $2$ or $3$ to come near $30000$. Starting with $2$, the largest number is $28753$, which is $1247$ below $30000$. Starting with $3$, the smallest number is $32578$, which is $2578$ above. So $N=28753$, and its tens digit is $5$, choice (B).`
    },
    "a-17u": {
      kind: "practice", slug: "2017-utah-state-math-contest-junior-8", answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Six circles, no two in a row, on a $6\times6$ board: each row gets exactly one circle. Go row by row. The circle of the first row can be in any of $6$ columns, the second row's in any of the $5$ columns still free, and so on. So there are $6!=720$ placements, choice (B). Each placement is a permutation: row $i$ gets column $c_i$, and the columns $c_1,\dots,c_6$ are all different.`
    },
    "a-06b": {
      kind: "practice", slug: "2006-amc-12b-7", answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The driver's seat first: Mr. or Mrs. Lopez, $2$ ways. The other three people take the other three seats in $3!=6$ ways. So there are $2\cdot6=12$ arrangements, choice (B).`
    },
    "a-09m": {
      kind: "practice", slug: "2009-umd-hsmc-part-i-13", answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The three adults are the reader and two others who can drive. Fill the restricted seats first. The driver is one of the two adults who drive: $2$ ways. The front passenger seat can't hold a child, so it holds one of the two remaining adults: $2$ ways. The three people left, the two children and one adult, take the three back seats in $3!=6$ ways. So there are $2\cdot2\cdot6=24$ ways, choice (D).`
    },
    "a-20b": {
      kind: "practice", slug: "2020-bmt-discrete-math-1", answer: "96", prompt: "Enter a number.",
      solution: String.raw`The first place first: any of the $4$ elements other than B. The other $4$ elements fill the remaining places in $4!=24$ ways. So there are $4\cdot24=96$. Equivalently, $5!-4!=120-24$, all permutations minus those starting with B.`
    },
    "a-03cs": {
      kind: "practice", slug: "2003-columbus-state-tournament-13", answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $4!=24$ numbers. Look at one place, say the units. Each digit is the units digit of $3!=6$ of the numbers, because the other three digits can be in any order. So the units digits add up to $6(1+2+3+4)=60$. The same is true for the tens, hundreds and thousands. The sum is $60\cdot(1000+100+10+1)=60\cdot1111=66660$, choice (D).`
    },
    "a-14c": {
      kind: "practice", slug: "2014-cayley-contest-22", answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Which digits can't be the hundreds digit? Start with the place that is smaller than two others.`],
      solution: String.raw`Write the number as $abcde$. The conditions say $b>c$, $b>a$, $d>c$, $d>e$. So $b$ and $d$ are each larger than two of the digits, and $c$ is smaller than both $b$ and $d$.

The digit $9$ is larger than all others, so it must be $b$ or $d$: if it were $a$, $c$ or $e$, the digit beside it would have to be larger. By symmetry, say $b=9$; this gives half the numbers. Now $d$ must be larger than $c$ and $e$, so $d$ is $7$, $5$ or $3$, not $1$.

- $d=7$: $c,e$ are two of $1,3,5$, in order, $3\cdot2=6$ ways, and $a$ is the last digit. $6$ numbers.
- $d=5$: $c,e$ are $1,3$ in either order, $2$ ways, and $a=7$. $2$ numbers.
- $d=3$: $c$ and $e$ would both have to be $1$. None.

So $8$ numbers have $b=9$ and $8$ have $d=9$, $16$ in all, choice (C).`
    },
    "a-90a": {
      kind: "practice", slug: "1990-ajhsme-12", answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each first digit starts a block of $3!=6$ numbers. Positions $1$ to $6$ start with $2$, positions $7$ to $12$ with $4$, and positions $13$ to $18$ with $5$. The $17$th number is the $5$th in the block of $5$. That block, in order, is $5247, 5274, 5427, 5472, 5724, 5742$, so the $5$th is $5724$, choice (B).`
    },
    "a-06cs": {
      kind: "practice", slug: "2006-columbus-state-tournament-43", answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each first digit starts a block of $4!=24$ numbers: positions $1$ to $24$ start with $1$, $25$ to $48$ with $2$, $49$ to $72$ with $3$. So the $55$th number starts with $3$ and is the $7$th in that block. Inside the block, each second digit starts $3!=6$ numbers: positions $1$ to $6$ have second digit $1$, positions $7$ to $12$ second digit $2$. So the number starts $32$ and is the first of its group, with the rest in increasing order: $32145$, choice (A).`
    },
    "a-24m": {
      kind: "practice", slug: "2024-mbmt-lower-counting-8", answer: "53", prompt: "Enter a number.",
      solution: String.raw`The letters in order are e, i, l, s, w. Words starting with e or i come before lewis: $2\cdot4!=48$. In the block starting with l, the second letter e is the smallest, so we are in the first sub-block of $3!=6$. Its third letter must be smaller than w: words starting lei or les come first, $2\cdot2!=4$ words. Then lewis is the first of the words starting lew, because i comes before s. So $48+4=52$ words come before lewis, and it is in position $53$.`
    },
    "a-86a": {
      kind: "practice", slug: "1986-ahsme-10", answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`In order the letters are A, E, H, M, S. Each first letter starts $4!=24$ words: A gives positions $1$ to $24$, E $25$ to $48$, H $49$ to $72$, M $73$ to $96$. So word $86$ starts with M and is the $14$th of that block. Each second letter starts $3!=6$ words: MA gives $1$ to $6$, ME $7$ to $12$, MH $13$ to $18$. So the word starts MH and is the $2$nd of that group. The remaining letters A, E, S in order give MHAES first and MHASE second. The last letter is E, choice (E).`
    },
    "a-13s": {
      kind: "practice", slug: "2013-smt-advanced-4", answer: "3657214", prompt: "Enter a number.",
      hints: [String.raw`Each first digit starts a block of $6!=720$ numbers. How many numbers come before the one you want?`],
      solution: String.raw`We want the number with $2012$ numbers before it. Work digit by digit, each time dividing the numbers still before it into blocks.

- First digit: blocks of $6!=720$. Since $2012=2\cdot720+572$, two blocks come first, so the first digit is the $3$rd smallest, $3$. Still $572$ numbers to skip.
- Second digit: blocks of $5!=120$ among $1,2,4,5,6,7$. $572=4\cdot120+92$, so it is the $5$th smallest of these, $6$. Left: $92$.
- Third: blocks of $4!=24$ among $1,2,4,5,7$. $92=3\cdot24+20$: the $4$th, $5$. Left: $20$.
- Fourth: blocks of $3!=6$ among $1,2,4,7$. $20=3\cdot6+2$: the $4$th, $7$. Left: $2$.
- Fifth: blocks of $2$ among $1,2,4$. $2=1\cdot2+0$: the $2$nd, $2$. Left: $0$.
- The remaining digits $1,4$ in increasing order.

The number is $3657214$.`
    },
