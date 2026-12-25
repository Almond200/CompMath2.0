// Combinatorics & Probability I: the volume review set, "Combinatorics & Probability I Review" (curriculum/packets/C1-review.md).
// Its Review Problems are not another chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places; the others are our own, fresh variants of curriculum/TIER-I-ASSESSMENTS.md.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/c1_review.py every answer.
// Figures: review-figures.js, from tools/curriculum/figures/c1_review.py.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["combinatorics-1"] = {
  title: "Combinatorics & Probability I Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. Before you calculate, say in one sentence what a single outcome looks like. Only the hardest problems have a hint.`,
  order: [
    "rv-rolls", "rv-digits", "rv-colors", "rv-cookies", "rv-tile", "rv-bags", "rv-houses", "rv-powers",
    "rv-class", "rv-subsets", "rv-draft", "rv-dice", "rv-squares", "rv-hats", "rv-tosses", "rv-desks",
    "rv-cards", "rv-queens", "rv-chords", "rv-robot", "rv-mirror", "rv-triples", "rv-tables", "rv-cube",
    "rv-buckets", "rv-four", "rv-faces", "rv-lines", "rv-rooks", "rv-cookie"
  ],
  items: {
    "rv-rolls": {
      kind: "review", slug: "2011-amc-8-18", uses: ["C1.1", "C1.5"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The two rolls play the same role. So "first greater than second" and "second greater than first" have the same probability. The other rolls are the $6$ pairs with equal numbers, and their probability is $\frac6{36}=\frac16$. So $\frac56$ is left for the two equal parts, $\frac5{12}$ each. We want one of these parts together with the equal pairs:
$$\frac5{12}+\frac2{12}=\frac7{12},$$
choice (D).

Direct counting gives the same: a first roll $k$ allows $k$ second rolls, and $1+2+\dots+6=21$ of $36$ pairs work. Whoever forgets the equal pairs gets choice (B).`
    },
    "rv-digits": {
      kind: "review", slug: "1995-ahsme-11", uses: ["C1.1", "C1.2"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each condition concerns other digits, so we choose in stages. The first digit $a$ is $4$ or $5$, and the last one $d$ is $0$ or $5$. For $b$ and $c$ we need two of the numbers $3,4,5,6$. Their order is given by $b\lt c$, so this is a {{go:C1.2:thm-choose|combination}}: $\binom42=6$. Together $2\cdot6\cdot2=24$ numbers, choice (C).`
    },
    "rv-colors": {
      kind: "review", slug: "2024-mmaths-individual-2", uses: ["C1.2", "C1.5"],
      answer: "720", prompt: "Enter a number.",
      solution: String.raw`There are $21$ balls, and both probabilities have the same denominator $\binom{21}6$. So we only need the numbers of favorable selections, and the denominator cancels. For six different colors we take one ball of each color: $6\cdot5\cdot4\cdot3\cdot2\cdot1=720$ selections. Six balls of one color are possible only with red, in one way. So $\frac PQ=720$.`
    },
    "rv-cookies": {
      kind: "review", uses: ["C1.1", "C1.3"],
      problem: String.raw`Eight identical cookies are given to three children. Each child gets at least one cookie and at most four. In how many ways can this be done?`,
      answer: "12", prompt: "Enter a number.",
      solution: String.raw`The cookies are identical and the children are not. So a result is a triple of numbers with the sum $8$. By the rule for {{go:C1.3:thm-pos|positive solutions}} there are $\binom72=21$ triples if we ignore the upper limit.

Now we take away the triples in which somebody has at least $5$. Give this child $4$ cookies in advance. Then $4$ cookies are left for three children who each still get at least one: $\binom32=3$ ways. Two children cannot both have $5$. So $3\cdot3=9$ triples are bad, and $21-9=12$ are left.

The small list is a test: $4,3,1$ in $6$ orders, and $4,2,2$ and $3,3,2$ in $3$ orders each.`
    },
    "rv-tile": {
      kind: "review", slug: "2008-amc-8-24", uses: ["C1.1", "C1.5"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $10\cdot6=60$ equally likely pairs of a tile and a roll. We go through the six rolls, since that is the shorter list. For a roll of $1$ or $4$ the tile itself must be a square: $1,4,9$. For a roll of $2$ the tile must be $2$ or $8$. For $3$, $5$ and $6$ only the same number on the tile works. (The next ones, $12$, $20$ and $24$, are too large.) So $3+3+2+1+1+1=11$ pairs, and the probability is $\frac{11}{60}$, choice (C).`
    },
    "rv-bags": {
      kind: "review", uses: ["C1.1", "C1.5"],
      problem: String.raw`Bag I holds three red marbles and one blue one. Bag II holds one red marble and two blue ones. Lena rolls a die. With a $1$ or a $2$ she takes Bag I, otherwise Bag II. Then she draws a marble at random from her bag. It is blue. What is the probability that she had Bag I?`,
      answer: "3/19", prompt: "Enter a fraction.",
      solution: String.raw`We know the result and ask for what came before it. So this is a conditional probability, and we need the two ways to a blue marble. Along the {{go:C1.5:thm-tree|branches of a tree}}:
$$\begin{aligned}\text{Bag I, then blue:}&\quad\tfrac13\cdot\tfrac14=\tfrac3{36},\\\text{Bag II, then blue:}&\quad\tfrac23\cdot\tfrac23=\tfrac{16}{36}.\end{aligned}$$
Together a blue marble has the probability $\frac{19}{36}$, and $\frac3{36}$ of it comes from Bag I. So the answer is $\frac3{19}$.

Counting blue marbles alone would give $\frac13$. This is wrong, because neither the bags nor the marbles in them are equally likely.`
    },
    "rv-houses": {
      kind: "review", uses: ["C1.1", "C1.10"],
      problem: String.raw`Four houses in a row have the numbers $1$ to $4$ from left to right. Ana, Ben, Cleo and Dan live there, one person in each house. Each of them has a different animal: a bird, a cat, a dog or a fish.

- Cleo lives directly to the right of the house with the dog.
- Ben has the fish.
- The cat is in house $1$, and it is not Ana's.
- Ana does not live next to Ben.

In which house does Ana live?`,
      answer: "2", prompt: "Enter a number.",
      solution: String.raw`Begin with the hint that leaves the fewest cases. House $1$ has the cat. Its owner is not Ana, and not Ben, who has the fish. It is not Cleo either, since nobody lives to the left of house $1$. So Dan lives there.

Ana, Ben and Cleo have the houses $2$, $3$, $4$. Ana and Ben are not neighbors, so Cleo is between them in house $3$. The dog is in house $2$. Ben has the fish, so he is not in house $2$. So Ana lives in house $2$ with the dog, and Ben in house $4$. For Cleo the bird is left.

All hints fit, and no step had a second possibility. So the answer is certainly $2$.`
    },
    "rv-powers": {
      kind: "review", slug: "2016-umd-hsmc-part-i-24", uses: ["C1.1", "C1.3"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`All elements are powers of $2$ with the exponents $-8,-5,-2,1,4,7,10$. A product of elements belongs to the sum of the exponents. The exponents grow in steps of $3$, so we may number them from $1$ to $7$ and look at the sums of three different numbers from $1$ to $7$.

The smallest sum is $1+2+3=6$, the largest is $5+6+7=18$. Every number between them occurs too: as long as the three numbers are not $5,6,7$, one of them can be raised by $1$. So there are $13$ products, choice (E).

There are $\binom73=35$ ways to choose three elements, but that is choice (A), the number of choices and not of results.`
    },
    "rv-class": {
      kind: "review", uses: ["C1.5", "C1.6"],
      problem: String.raw`The average result of a class in a test is $72$ points. Four new students with an average of $85$ points join the class, and now the average is $74$. Two students of the enlarged class are picked at random. What is the probability that both are new?`,
      answer: "6/325", prompt: "Enter a fraction.",
      solution: String.raw`First we need the size of the class. The four new students are $11$ points above the new average, together $44$ points. Each old student is $2$ points below it. The mean is the {{go:C1.6:thm-balance|point of balance}}, so there are $44\div2=22$ old students and now $26$ students altogether.

Two of $26$ can be picked in $\binom{26}2=325$ ways, and two new ones in $\binom42=6$ ways. The probability is $\frac6{325}$.`
    },
    "rv-subsets": {
      kind: "review", slug: "2023-amc-12b-8", uses: ["C1.1", "C1.2"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The size and the smallest element are the same number $k$. So we sort by $k$. If $k$ is the smallest element, the other $k-1$ elements are chosen from the $12-k$ numbers $k+1,\dots,12$. That is $\binom{12-k}{k-1}$ sets. ($k=0$ is impossible, since a set with the element $0$ is not empty.) We need $k-1\le12-k$, so $k\le6$:
$$\begin{aligned}&\tbinom{11}0+\tbinom{10}1+\tbinom92+\tbinom83+\tbinom74+\tbinom65\\&\quad=1+10+36+56+35+6=144.\end{aligned}$$
Choice (D).`
    },
    "rv-draft": {
      kind: "review", slug: "2018-mbmt-upper-counting-6", uses: ["C1.2", "C1.5"],
      answer: "9/88", prompt: "Enter a fraction.",
      solution: String.raw`The three people he wants must still be there at each of his picks. So we go from one of his picks to the next, and we multiply the conditional probabilities {{go:C1.5:thm-tree|along the branch}}. In each stage the others take a random set.

- Before the 4th pick, $3$ of the $12$ people go. None of the three may be among them: $\binom93\div\binom{12}3=\frac{84}{220}=\frac{21}{55}$. Then he takes one of the three.
- Before the 8th pick, $3$ of the $8$ people who are left go. Both of the others must stay: $\binom63\div\binom83=\frac{20}{56}=\frac5{14}$. He takes one of them.
- Before the 10th pick, one of the last $4$ people goes, and it must not be the one he still needs: $\frac34$.

The product is $\frac{21}{55}\cdot\frac5{14}\cdot\frac34=\frac9{88}$. It does not matter in which order he takes the three, because the others choose without looking at that.`
    },
    "rv-dice": {
      kind: "review", slug: "2022-amc-12b-12", uses: ["C1.1", "C1.5"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`"At least one" and "at least two" together: we count what fails. Each die shows $1,2$ (low), $3,4$ (middle) or $5,6$ (high). There are $6^4=1{,}296$ rolls. A roll fails in one of two ways that cannot both happen.

- No die is high: $4^4=256$ rolls.
- There is a high die, but only one die is not low. So one die is high and three are low: $4\cdot2\cdot2^3=64$ rolls.

Together $320$, and $\frac{320}{1{,}296}=\frac{20}{81}$. The probability is $1-\frac{20}{81}=\frac{61}{81}$, choice (D).`
    },
    "rv-squares": {
      kind: "review", slug: "2026-amc-10b-16", uses: ["C1.1", "C1.3"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each square touches two others, but not the opposite one. So we choose the colors of two opposite squares first. The two other squares touch both of them and not each other, so their colors can then be chosen independently.

- Both white: each of the others has $3$ colors. $1\cdot9=9$.
- One white and one not: $4$ choices. Each of the others has $2$ colors. $4\cdot4=16$.
- Both red or both blue: $2$ choices, again $2$ colors each. $2\cdot4=8$.
- One red and one blue: $2$ choices. Only white is left. $2\cdot1=2$.

The sum is $35$, choice (E). If we went around the square instead, the last one would touch the first one, and the number of its colors would depend on the case.`
    },
    "rv-hats": {
      kind: "review", slug: "2025-mbmt-upper-counting-8", uses: ["C1.1", "C1.3", "C1.5"],
      answer: "55/2048", prompt: "Enter a fraction.",
      solution: String.raw`There are $16$ subsets, so $16^3=4{,}096$ equally likely triples. For a chain of sets it is better to ask each element than each set: in which sets does it lie? In a chain $D\subseteq L\subseteq H$ there are $4$ answers: in none, only in $H$, in $L$ and $H$, or in all three. So $4^4=256$ chains.

Equal neighbors are not allowed. With $D=L$ each element has $3$ answers: $3^4=81$ chains. With $L=H$ it is $81$, too. With both, $2^4=16$ chains. By the rule for {{go:C1.3:thm-two|two overlapping sets}} there are
$$256-81-81+16=110$$
chains with proper subsets. The probability is $\frac{110}{4{,}096}=\frac{55}{2{,}048}$.`
    },
    "rv-tosses": {
      kind: "review", uses: ["C1.4", "C1.5"],
      problem: String.raw`A fair coin is tossed three times. Then as many dice are rolled as there were heads. What is the probability that no die shows a six? (With no heads no die is rolled, and there is no six.)`,
      answer: "1331/1728", prompt: "Enter a fraction.",
      solution: String.raw`The number of dice is random, so we split by it. $k$ heads have the probability $\binom3k\cdot\frac18$, and then no six appears with the probability $\left(\frac56\right)^k$. The sum is
$$\tfrac18\left(1+3\cdot\tfrac56+3\cdot\tfrac{25}{36}+\tfrac{125}{216}\right).$$
In the brackets we see the {{go:C1.4:thm-bin|binomial theorem}} for $\left(1+\frac56\right)^3$. So the result is $\left(\frac12\cdot\frac{11}6\right)^3=\left(\frac{11}{12}\right)^3=\frac{1{,}331}{1{,}728}$.

This form shows a shorter way. Think of a die for each toss. A toss brings a six with the probability $\frac12\cdot\frac16=\frac1{12}$, and the three tosses are independent.`
    },
    "rv-desks": {
      kind: "review", slug: "2026-amc-10b-9", uses: ["C1.1", "C1.10"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`We write down the occupied desks after each student. An arrangement counts only if it can really arise.

- One student: $5$ arrangements.
- Two students: the second one always finds a desk that is not next to the first one. All $6$ pairs without neighbors are possible: $13,14,15,24,25,35$.
- Three students: from $13$, $15$ or $35$ we get $135$. From $14$ each empty desk has one neighbor: $124$, $134$, $145$. From $24$ the desk $3$ has two neighbors, so we get $124$ or $245$. From $25$ we get $125$, $235$, $245$. That is $7$ different ones. The missing ones are $123$, $234$ and $345$.
- Four students: exactly one desk is empty. To reach $1234$ we would have to begin with $124$ or $134$ (the others do not arise). But then desk $5$ has only one neighbor, and the student goes there. So desk $5$ is not the empty one, and by symmetry desk $1$ is not either. The desks $2$, $3$ and $4$ can stay empty, for example from $145$, $125$ and $235$. So $3$.
- Five students: $1$.

The sum is $5+6+7+3+1=22$, choice (D).`
    },
    "rv-cards": {
      kind: "review", uses: ["C1.2", "C1.7"],
      problem: String.raw`Four red and four black cards are shuffled and laid in a row. There are $7$ pairs of neighboring cards. How many of these pairs have two different colors on average?`,
      answer: "4", prompt: "Enter a number.",
      solution: String.raw`"On average" and a number that we count: we use {{go:C1.7:def-ind|indicators}}, one for each of the $7$ places between two cards. The cards there are two random cards of the eight. Of the $\binom82=28$ pairs, $4\cdot4=16$ have different colors. So each place has the probability $\frac{16}{28}=\frac47$, and the average is $7\cdot\frac47=4$.

The places are not independent, but the {{go:C1.7:thm-lin|sum of expected values}} does not need that. With eight tosses of a coin each place would have the probability $\frac12$, and the average would be $3.5$. With cards it is a little more, because after a red card fewer red ones are left.`
    },
    "rv-queens": {
      kind: "review", slug: "2012-smt-advanced-4", uses: ["C1.2", "C1.4", "C1.5"],
      answer: "13/36", prompt: "Enter a fraction.",
      solution: String.raw`There are $\binom{64}2=2016$ pairs of squares. In how many are both squares on the same line? We count for each line the pairs on it. Two squares have at most one line in common, so nothing is counted twice.

- $8$ rows and $8$ columns with $\binom82=28$ pairs each: $16\cdot28=448$.
- In each of the two diagonal directions there is one diagonal of length $8$ and two each of the lengths $2$ to $7$. By the {{go:C1.4:thm-stick|hockey-stick identity}} $\binom22+\binom32+\dots+\binom72=\binom83=56$. So $28+2\cdot56=140$ pairs in each direction, together $280$.

The probability is $\frac{448+280}{2016}=\frac{728}{2016}=\frac{13}{36}$.`
    },
    "rv-chords": {
      kind: "review", slug: "2021-hmmt-november-general-5", uses: ["C1.2", "C1.6"],
      answer: "115", prompt: "Enter a number.",
      solution: String.raw`We could choose the points one after another. But it is easier to imagine that all six points lie on the circle first, and that we then decide at random which ones belong together. (The probability that two points coincide is $0$.) There are $5\cdot3=15$ {{go:C1.2:thm-match|pairings}} of six points, all equally likely.

A piece that is a triangle has three sides on the three chords. So any two of the chords must cross inside the circle. This happens only if each point is joined to the opposite one, with two points on each side of the chord. That is $1$ pairing. If any two of three chords cross, they really form a triangle, unless all three go through one point, and this has the probability $0$.

So the probability is $\frac1{15}$, and the answer is $100+15=115$.`
    },
    "rv-robot": {
      kind: "review", uses: ["C1.3", "C1.8"],
      problem: String.raw`A robot moves from $(0,0)$ to $(5,3)$ in steps of length $1$ to the right or up. It can never take two steps up one after the other, and it cannot visit the point $(3,1)$. How many routes does it have?

{{fig:review-grid}}`,
      answer: "10", prompt: "Enter a number.",
      solution: String.raw`{{fig:review-robot}}

The five steps to the right leave $6$ gaps, numbered $0$ to $5$: gap $k$ is the place after $k$ steps to the right. There is at most one step up in each gap, as in {{go:C1.3:thm-gap|choosing without neighbors}}. So without the forbidden point there are $\binom63=20$ routes, one for each choice of three gaps.

When does the route avoid $(3,1)$? It arrives at $x=3$ after the gaps $0$, $1$, $2$. If only one of them is used, it arrives at height $1$, which is forbidden. If none is used, all three steps up are in the gaps $3$, $4$, $5$, and the route goes up from $(3,0)$ to $(3,1)$. That is forbidden as well. So at least two of the first three gaps are used:
$$\tbinom32\tbinom31+\tbinom33=9+1=10.$$

A count from point to point confirms this. After a step up only a step to the right is allowed, so each point needs two numbers: the routes that arrive from the left, and those that arrive from below. The figure shows them in this order. At $(5,3)$ there are $7+3=10$.`
    },
    "rv-mirror": {
      kind: "review", uses: ["C1.4", "C1.7"],
      problem: String.raw`For every nonempty subset of $\{1,2,\dots,n\}$ we write down the sum of its smallest and its largest element. (For a set with one element $x$ that is $x+x$.) Prove that the average of all these numbers is $n+1$.`,
      proof: true,
      solution: String.raw`We exchange every number $x$ for $n+1-x$. This turns a subset $S$ into a subset $S'$ of the same set $\{1,\dots,n\}$. If we do it twice, we have $S$ again. So $S\to S'$ is a bijection of the nonempty subsets.

The exchange reverses the order. So the smallest element $a$ of $S$ becomes the largest element $n+1-a$ of $S'$, and the largest element $b$ becomes the smallest, $n+1-b$. If $f(S)=a+b$ is the number that we write down, then
$$\begin{aligned}f(S)+f(S')&=(a+b)+(2n+2-a-b)\\&=2(n+1).\end{aligned}$$

Now we add this over all nonempty subsets $S$. On the left we get the sum of all $f(S)$ and the sum of all $f(S')$. They are equal, because $S'$ runs through all nonempty subsets once, too. So twice the sum of all $f(S)$ is $2(n+1)$ times the number of subsets. We divide by twice this number: the average is $n+1$. $\square$`
    },
    "rv-triples": {
      kind: "review", slug: "2025-amc-12a-18", uses: ["C1.1", "C1.2"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The three conditions are the same if we exchange $x$, $y$ and $z$. So we count sets of three numbers, and each set gives $3!=6$ ordered triples.

Let $x\lt y\lt z$. If $x=0$, the condition $xy\gt z$ fails. If $x=1$, it says $y\gt z$, and it fails as well. So $x\ge2$. Then $xz\gt y$ and $yz\gt x$ are true anyway, since $z$ is the largest number. Only $xy\gt z$ is left.

There are $\binom73=35$ sets with numbers from $2$ to $8$. The condition fails if $xy\le z\le8$. For $2,3$ this means $z=6,7,8$, for $2,4$ it is $z=8$, and all other products are larger than $8$. So $35-4=31$ sets and $31\cdot6=186$ triples, choice (C).`
    },
    "rv-tables": {
      kind: "review", slug: "2010-lehigh-math-contest-27", uses: ["C1.1", "C1.7"],
      answer: "30*9!", prompt: "Enter an expression. You may write a factorial like 5!.",
      hints: [String.raw`Take any table and replace each number $x$ by $10-x$. What happens to the row sums?`],
      solution: String.raw`Nobody wants to look at $9!$ tables. So we look for tables that balance each other.

Replace each number $x$ by $10-x$. We get another table with the numbers $1$ to $9$, and each row sum $s$ becomes $30-s$. So the largest row sum $L$ gives the smallest one $30-L$ of the new table, and the smallest one $K$ gives the largest one $30-K$. The four numbers of the two tables have the sum $60$.

If we do the exchange twice, we have the old table again. No table stays the same, since $x=10-x$ only for $x=5$. So the tables form $\frac{9!}2$ pairs, and the sum is $\frac{9!}2\cdot60=30\cdot9!$.`
    },
    "rv-cube": {
      kind: "review", slug: "2020-pumac-division-a-combinatorics-1", uses: ["C1.2", "C1.9"],
      answer: "8640", prompt: "Enter a number.",
      solution: String.raw`The small cubes are the corners of a cube, and two are adjacent if they are joined by an edge. For the first cube there are $8$ choices, and for the second one $3$. The third one is joined to one of these two: $2+2=4$ choices.

Now we have a path of three corners, say $a$, $b$, $c$ with $b$ in the middle. Let $d$ be the fourth corner of their face, and let $a',b',c',d'$ be the opposite corners. Of the five that are left, $d$, $a'$, $b'$ and $c'$ are already joined to a placed cube. They can come at any time. Only $d'$ is not. It needs one of its neighbors $a'$, $c'$ or $d$ before it.

So of the $5!$ orders of the last five cubes, only those are bad in which $d'$ comes before $a'$, $c'$ and $d$. Among these four cubes each one comes first equally often. So $\frac14$ of the orders are bad, and $\frac34\cdot120=90$ are good. Together $8\cdot3\cdot4\cdot90=8{,}640$.`
    },
    "rv-buckets": {
      kind: "review", slug: "2018-fermat-contest-24", uses: ["C1.1", "C1.5"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The green buckets decide how many pucks the others may have. So we split by the largest number of pucks in a green bucket. There are $3^4=81$ equally likely ways for the four green pucks.

- __Four in one bucket:__ $3$ ways, probability $\frac1{27}$. No other bucket can have four pucks, so this always counts.
- __Three and one:__ $4\cdot3\cdot2=24$ ways, probability $\frac8{27}$. The three red pucks must not all be in one bucket. This has the probability $1-\frac3{27}=\frac89$. The blue and the yellow buckets have at most two pucks.
- __Two, one and one:__ $3\cdot\binom42\cdot2=36$ ways, probability $\frac49$. Now no other bucket may have two. The red pucks are in three different buckets with the probability $\frac{3!}{27}=\frac29$, and the blue ones in two different buckets with the probability $\frac23$.
- __Two and two:__ no bucket has more than all the others.

The sum is
$$\tfrac1{27}+\tfrac8{27}\cdot\tfrac89+\tfrac49\cdot\tfrac29\cdot\tfrac23=\tfrac{9+64+16}{243}=\tfrac{89}{243},$$
choice (B).`
    },
    "rv-four": {
      kind: "review", slug: "2026-hmmt-february-combinatorics-3", uses: ["C1.2", "C1.10"],
      answer: "324", prompt: "Enter a number.",
      hints: [String.raw`A swap without $4$ never moves a number past $4$. Which numbers stand to the left of $4$ at the end?`],
      solution: String.raw`A swap without the $4$ cannot bring a number from one side of the $4$ to the other. At the end $1,2,3$ are on the left and $5,6,7$ on the right.

__The 4 is in no swap.__ Then the same numbers were on each side from the beginning: $3!\cdot3!=36$ orderings. Each side can be sorted by itself, so all of them work.

__The 4 is in one swap.__ It moves by one place. At the end it is in the fourth place, so it began in the third or in the fifth. If it began in the third place, it is swapped with a number $x$ that comes from the right to the left. At the end $1,2,3$ are on the left, so the two numbers there at the beginning were two of these three, and $x$ is the third one. We can choose the two numbers and their order in $3\cdot2=6$ ways and the order of the four on the right in $4!=24$ ways. All of them work: we bring $x$ next to the $4$ first. So $144$ orderings. By symmetry there are $144$ with the $4$ in the fifth place.

The cases do not overlap, because the $4$ begins at different places. The sum is $36+144+144=324$.`
    },
    "rv-faces": {
      kind: "review", slug: "2021-spring-amc-12b-19", uses: ["C1.5", "C1.10"],
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`In how many ways can the sum be $7$? What does this tell you about the sum $10$?`],
      solution: String.raw`Let the dice have $a\le b$ faces. All $ab$ pairs are equally likely, so we compare numbers of pairs. Since both dice have at least $6$ faces, a sum of $7$ has $6$ pairs. So a sum of $10$ has $6\div\frac34=8$ pairs.

With large dice a sum of $10$ would have $9$ pairs: $(1,9),(2,8),\dots,(9,1)$. Exactly one of them is missing. If $a=7$, already two would be missing, $(8,2)$ and $(9,1)$. If $a\ge9$, none is missing. So $a=8$, and $b\ge9$, since otherwise $(1,9)$ would be missing, too.

For a sum of $12$ the first die shows $1$ to $8$, and the second one $11$ to $4$. There must be $\frac{8b}{12}=\frac{2b}3$ pairs. For $b=9$ there are the $6$ pairs with $4$ to $9$ on the second die, and $\frac{2\cdot9}3=6$. This works. A smaller $b$ is not possible. So the smallest number of faces is $8+9=17$, choice (B).`
    },
    "rv-lines": {
      kind: "review", slug: "2022-pumac-division-a-combinatorics-2", uses: ["C1.1", "C1.10"],
      answer: "50", prompt: "Enter a number.",
      hints: [String.raw`Go from one vertex of the square to the next one. By how much does the number of the line change?`],
      solution: String.raw`{{fig:review-square}}

Let the sides of the square that begin at its leftmost vertex go $p$ and $q$ lines to the right. Opposite sides are parallel, so the four vertices are on the lines $a$, $a+p$, $a+q$ and $a+p+q$. The lines must be different, so $p\ne q$ and both are positive. We may take $p\lt q$.

Every such choice is possible: the side that goes $p$ to the right and $q$ up is perpendicular to the side that goes $q$ to the right and $p$ down, and they have the same length.

Now we only count. For $s=p+q$ there are $\left\lfloor\frac{s-1}2\right\rfloor$ pairs with $p\lt q$, and $10-s$ choices for $a$.
$$\begin{array}{c|ccccccc}s&3&4&5&6&7&8&9\\\hline\text{pairs}&1&1&2&2&3&3&4\\10-s&7&6&5&4&3&2&1\end{array}$$
The products are $7,6,10,8,9,6,4$, and their sum is $50$. A set belongs to only one choice, because its two middle numbers give $p$ and $q$.`
    },
    "rv-rooks": {
      kind: "review", slug: "2010-pumac-division-a-combinatorics-5", uses: ["C1.2", "C1.3", "C1.9"],
      answer: "8100", prompt: "Enter a number.",
      hints: [String.raw`How many rows and columns do two rooks need if they attack each other? And how many does a single rook need?`],
      solution: String.raw`{{fig:review-rooks}}

First we find $n$. A rook that attacks nobody needs a row and a column for itself. Two rooks that attack each other are in the same row or column, and together they need $3$ lines: one row and two columns, or two rows and one column. No third rook can be on one of these lines, because it would attack one of them or stand between them. So each rook needs at least $1.5$ of the $12$ lines, and there are at most $8$ rooks.

With $8$ rooks all are in pairs, and all lines are used. Let $r$ pairs be in a row and $c$ pairs in a column. The rows give $r+2c=6$ and the columns $2r+c=6$. So $r=c=2$.

Now we count the arrangements. We choose the $2$ rows for the row pairs, $\binom62=15$, and the $2$ columns for the column pairs, again $15$. The $4$ other columns are divided between the two row pairs: $\binom42=6$ ways, since the two rows are different. In the same way the $4$ other rows are divided between the two column pairs in $6$ ways. The number is
$$15\cdot15\cdot6\cdot6=8{,}100.$$`
    },
    "rv-cookie": {
      kind: "review", slug: "2023-bmt-discrete-math-7", uses: ["C1.6", "C1.7"],
      answer: "11/18", prompt: "Enter a fraction.",
      hints: [String.raw`If a point is $x$ away from a corner, then $1-x$ is equally likely. What do the products $xy$, $x(1-y)$, $(1-x)y$ and $(1-x)(1-y)$ add up to?`],
      solution: String.raw`The two sides are neighbors with the probability $\frac23$, because of the three other sides two are neighbors of the first one.

__Neighboring sides.__ Let the points have the distances $x$ and $y$ from the common corner. The small piece is a triangle with the area $\frac{xy}2\le\frac12$. So the difference is $1-xy$. For the average of $xy$ we use symmetry: $x$ and $1-x$ are equally likely, and so are $y$ and $1-y$. The four products add up to
$$\begin{aligned}&xy+x(1-y)+(1-x)y+(1-x)(1-y)\\&\quad=(x+(1-x))(y+(1-y))=1.\end{aligned}$$
So the average of $xy$ is $\frac14$, and the average difference is $\frac34$.

__Opposite sides.__ Let $x$ and $y$ be the distances from the lower side. The lower piece is a trapezoid with the area $\frac{x+y}2$. The other one has the area $1-\frac{x+y}2$. The difference is $|1-x-y|$, the distance between $x$ and $1-y$. So we look for the average distance of two random numbers from $0$ to $1$. This distance is the probability that a third random number lies between them. But of three random numbers each is equally likely to be the middle one. So the average is $\frac13$.

Together
$$\tfrac23\cdot\tfrac34+\tfrac13\cdot\tfrac13=\tfrac12+\tfrac19=\tfrac{11}{18}.$$`
    }
  }
};
