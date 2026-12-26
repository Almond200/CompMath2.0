// Combinatorics & Probability III · curriculum/packets/C3.11.md and tools/curriculum/verify/c3_11.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.11"] = {
  title: "Combinatorial Synthesis: Late AIME and Beyond",
  opening: {
    body: String.raw`The last problems of an AIME rarely ask for one formula. They ask which outcomes are equally likely, which distinctions can be thrown away, and how to be sure the final number is right. This chapter practices those decisions on problems that combine the tools of the volume.

{{item:e-open}}

{{item:c-open}}

The two devices report the same kind of number, and the numbers they can report are the same. What differs is the experiment behind each denominator. Section 1 turns one model into the other. Section 2 counts rings that repeat a block, Section 3 checks exact answers in more than one way, and Section 4 is a mixed set.

### What you need

- Orbits, least periods and Burnside's lemma (C3.7.1, C3.7.2).
- Rings, the trace and two statistics at once (C3.5.3, C3.5.5).
- Hall's theorem (C3.8.2).
- Size-biased classes (C3.9.1).
- Deciding with information (C3.10.9).`
  },
  sections: {
    "C3.11.1": {
      body: String.raw`### Choosing the sample space

A ring of $n$ sites is colored, and rotations act on the colorings. Section C3.9.1 showed that a uniform coloring lands in a class with probability proportional to the class's size. To get a uniform class from uniform colorings, give each coloring a weight.

:::theorem orbitweight | Weights for uniform classes
Let a group $G$ act on a finite set $X$ with $k$ orbits, and write $O(x)$ for the orbit of $x$. Then
$$\sum_{x\in X}\frac1{|O(x)|}=k,$$
and for a property $E$ that is the same for all members of each orbit, the probability that a uniformly random orbit has $E$ is $\dfrac1k\sum_{x\in E}\dfrac1{|O(x)|}$.
:::

__Proof.__ The members of one orbit contribute $|O|\cdot\frac1{|O|}=1$, so the sum counts orbits, and the second statement counts the orbits with $E$. By orbit and stabilizer (C3.7.1), $\frac1{|O(x)|}=\frac{|\operatorname{Stab}(x)|}{|G|}$, so the first sum is also the number of fixed pairs divided by $|G|$: Burnside's lemma again. $\square$

The property must be the same for every member of an orbit. "Site $1$ is black" is not: it depends on which representative is chosen, and it has no probability under the class model until the experiment says how a representative is chosen. Either the experiment says how, for instance a uniform class followed by a uniform rotation (C3.9.1), or the property must be replaced by one that every rotation keeps, such as the number of black sites.

{{item:e-weight}}

{{item:c-rep}}

### Practice

{{item:p-four}}

{{item:p-own-expected}}

{{item:p-trace}}`
    },
    "C3.11.2": {
      body: String.raw`### Rings that repeat a block

A ring word of length $n$ with least period $d$ is a block of length $d$ repeated $\frac nd$ times. A statistic that counts a local pattern around the ring is the same in each copy of the block.

:::theorem scale | Scaling by the repetition count
Let $s_n(w)$ count the positions $i$ of a ring word $w$ of length $n$ at which a fixed pattern of length at most $d$ starts (reading cyclically). If $w$ has least period $d$ and block $b$, then $s_n(w)=\frac nd\,s_d(b)$, where $s_d(b)$ counts the pattern around the ring of length $d$.
:::

__Proof.__ Positions $i$ and $i+d$ read the same letters, so the $n$ positions fall into $\frac nd$ groups of $d$ that each repeat the count around the block's own ring. $\square$

So a class of least period $d$ has a given statistic exactly when its block has the scaled-down value; when $\frac dn\,s_n$ is not a whole number, no class of that period qualifies. And a residue condition such as "$s_n$ is even" can hold automatically when $\frac nd$ is even. There are two ways to count classes with a rotation-invariant property: list the primitive blocks by least period and divide each count by its period, or count the words fixed by each rotation and average (C3.7.2). Each checks the other.

{{item:e-period}}

{{item:e-mod}}

{{item:c-period}}

### Practice

{{item:p-mod}}

{{item:p-nine3}}

{{item:p-own-ten}}`
    },
    "C3.11.3": {
      body: String.raw`### Exact answers, checked twice

A large count is trusted when two different routes agree on it. Three habits help.

- __Rule out first.__ Before counting assignments, test whether any exists: a group with too few options (C3.8.2) makes the count $0$ without listing anything.
- __Check a small case.__ Run the same argument on a case small enough to list, and compare.
- __Keep enough precision.__ When an answer is $\frac Mp$ and only its residue modulo $p$ is needed, $M$ modulo $p$ is not enough, since $M$ is a multiple of $p$; compute $M$ modulo $p^2$ and then divide.

{{item:c-hall}}

{{item:e-modp}}

{{item:c-modp}}

{{item:e-aime26}}

### Practice

{{item:p-three7}}

{{item:p-seven}}

{{item:p-hmmt24}}`
    },
    "C3.11.4": {
      body: String.raw`### A mixed set

The problems of this section are not grouped by method. Before computing, decide what the sample space is, which distinctions can be dropped, and what a small case would show. The first problem is worked in that order.

{{item:e-dots}}

### Practice

{{item:p-aime14}}

{{item:p-aime17}}

{{item:p-aime18}}

{{item:p-info}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __The sample space comes first.__ Uniform labeled outcomes weight classes by size; weights of $\frac1{|O|}$ make classes uniform. A property must be the same across each class before a class model can ask about it.
- __Periodic rings.__ A periodic word's pattern count is the repetition count times its block's count; count classes by least period or by fixed words, and compare.
- __Checks.__ Rule out impossible cases, check a small case, keep enough precision to divide.

### Signals to look for

- A random ring or a random necklace: decide first whether a coloring or a class is uniform, and give each coloring the weight $\frac1{|O|}$ for uniform classes.
- A pattern counted around a ring with a repeated block: the repetition count times the block's count.
- A large final count: a second route or a small case before trusting it, with enough precision to divide.
- A problem with no section label: name the sample space and the distinctions that can be dropped before choosing a method.

### Where this goes next

This is the last chapter of Combinatorics & Probability III. The Combinatorics & Probability III Review follows. It draws on every chapter of the book without saying which one a problem comes from. Before computing, decide which experiment each question describes; then count a small case by hand, and only then the full one.

### Reference cards

- [[burnsides-lemma]] Classes counted as an average of fixed colorings.
- [[necklace-formula]] Necklaces counted period by period.
- [[symmetry-probability]] Equal chances from symmetry.
- [[casework-method]] Splitting a count into cases.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two devices, one report",
      answer: String.raw`$\frac{15}{64}$ and $\frac3{14}$`,
      problem: String.raw`Each of six sites on a ring is black ($1$) or white ($0$), and a device reports the number of places where two neighboring sites are both black. Device $A$ colors the sites by fair coins. Device $B$ picks one of the $14$ rotation classes of colorings uniformly and reports for it. What is the probability that the report is $2$, for each device?`,
      solution: String.raw`__Device A.__ The colorings with exactly two black neighboring pairs number $15$: $000111$ and $010111$ with their $6$ rotations each, and $011011$ with its $3$. So $P=\frac{15}{64}$.

__Device B.__ Those $15$ colorings form $3$ of the $14$ classes, so $P=\frac3{14}$ ({{ref:fig:rings}}).

The answers are $\boxed{\frac{15}{64}\text{ and }\frac3{14}}$. Neither is "the" probability: $A$ describes a random coloring, $B$ a random pattern up to rotation.

{{fig:rings}}`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "5/14",
      q: String.raw`With device $B$ of {{ref:e-open}}, what is the probability that the report is $0$?`,
      solution: String.raw`No two black neighbors: the classes of $000000$, $000001$, $000101$, $001001$ and $010101$. So $P=\boxed{\frac5{14}}$, against $\frac{18}{64}$ for device $A$.`
    },
    "e-weight": {
      kind: "example",
      title: "From colorings to classes",
      answer: "3/14",
      problem: String.raw`Recover device $B$'s answer in {{ref:e-open}} from the $15$ labeled colorings, without listing the classes.`,
      solution: String.raw`By {{ref:orbitweight}}, weight each coloring by $\frac1{|O|}$. Of the $15$, twelve have no rotation symmetry and lie in classes of size $6$; the three rotations of $011011$ repeat after $3$ and lie in a class of size $3$. The weights add up to $12\cdot\frac16+3\cdot\frac13=3$, and the same weights over all $64$ colorings add up to $14$. So $P=\boxed{\frac3{14}}$.`
    },
    "c-rep": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Device $B$ of {{ref:e-open}} is asked for the probability that site $1$ is black. Which answer is right?`,
      choices: [String.raw`$\frac12$, since half of all colorings have site $1$ black`, String.raw`$\frac{7}{14}$, the classes whose least representative ends in $1$`, String.raw`The question has no answer until the device says how it places a class on the sites; with a uniform rotation of the chosen class it is $\frac12$`, String.raw`$\frac9{14}$, the classes that contain a black site`],
      solution: String.raw`(C). "Site $1$ is black" changes from one rotation of a coloring to another, so it is not a property of a class. Once the device places the chosen class by a uniform rotation, the experiment is complete. Swapping black and white maps the classes to the classes one to one, so it keeps the device's experiment the same, and site $1$ is black or white with equal chances: $\frac12$. (A) answers for device $A$; (B) and (D) depend on how a class is written down.`
    },
    "p-own-expected": {
      kind: "practice",
      title: "Neighbors in a random class",
      answer: "11/7",
      problem: String.raw`One of the rotation classes of black and white rings of $6$ sites is chosen uniformly. What is the expected number of black neighboring pairs? Compare with a ring colored by fair coins.`,
      solution: String.raw`The number of pairs is the same for all members of a class, so the question makes sense. By {{ref:orbitweight}} each class counts once, whatever its size. Sort the classes by the number of black sites.

| black sites | classes | their numbers of pairs | sum |
| $0$ or $1$ | $1$ each | $0$ | $0$ |
| $2$ | $3$ | $1,0,0$ | $1$ |
| $3$ | $4$ | $2,1,1,0$ | $4$ |
| $4$ | $3$ | $3,2,2$ | $7$ |
| $5$ | $1$ | $4$ | $4$ |
| $6$ | $1$ | $6$ | $6$ |

There are $14$ classes and the sum is $22$, so the expected number is $\frac{22}{14}=\boxed{\frac{11}7}$.

With fair coins each of the $6$ pairs is black with probability $\frac14$, and the expected number is $\frac32$. The class model gives more, because the ring that is all black counts as much as a class of six.`
    },
    "p-four": {
      kind: "practice",
      title: "Four beads",
      answer: "1/3",
      problem: String.raw`Four beads on a ring are black or white, and a rotation class is chosen uniformly. What is the probability that exactly two beads are black? Compare with fair coins.`,
      solution: String.raw`The $16$ colorings form $6$ classes: $0000$, $0001$, $0011$, $0101$, $0111$, $1111$. Two of them have two black beads, so $P=\frac26=\boxed{\frac13}$; with fair coins it is $\frac6{16}=\frac38$.`
    },
    "p-trace": {
      kind: "practice",
      title: "Counting by a trace",
      answer: "18",
      problem: String.raw`Let $T=\begin{pmatrix}1&1\\1&y\end{pmatrix}$, with rows and columns indexed by the previous and the next bit. The trace of $T^6$ is $y^6+6y^4+6y^3+15y^2+18y+18$. How many of the $64$ colorings of {{ref:e-open}} have exactly one pair of black neighbors?`,
      solution: String.raw`A closed walk of length $6$ through the states $0,1$ is a ring coloring, and the entry $y$ marks each step from $1$ to $1$, that is, each black neighboring pair. So the coefficient of $y^k$ in the trace counts the colorings with exactly $k$ pairs: $\boxed{18}$ for $k=1$, and $15$ for $k=2$, as in {{ref:e-open}} (C3.5.3, C3.5.5).`
    },
    "e-period": {
      kind: "example",
      title: "Classes by least period",
      answer: "3",
      problem: String.raw`Count the rotation classes of {{ref:e-open}} with exactly two black neighboring pairs by least period.`,
      solution: String.raw`By {{ref:scale}}, a class of least period $d$ has two pairs exactly when its block has $\frac d6\cdot2$ pairs around its own ring.

- $d=6$: of the $15$ colorings, those of smaller period are the $3$ rotations of $011011$, so $12$ are primitive: $\frac{12}6=2$ classes.
- $d=3$: blocks with exactly one pair around a ring of $3$: $011$ and its rotations, $1$ class.
- $d=2$ and $d=1$: $\frac26\cdot2$ and $\frac16\cdot2$ are not whole numbers, so no class.

In all $\boxed3$ classes.`
    },
    "e-mod": {
      kind: "example",
      title: "An even number of pairs",
      answer: "10",
      problem: String.raw`How many rotation classes of colorings of a ring of $6$ sites have an even number of black neighboring pairs?`,
      solution: String.raw`__By least period.__ For $d=1$: $000000$ and $111111$ have $0$ and $6$ pairs, both even: $2$ classes. For $d=2$: $010101$ has $3\cdot0=0$: $1$ class. For $d=3$: any block gives $2s_3$, which is even: the $2$ classes of $001001$ and $011011$. For $d=6$: the colorings with an even count number $18+15+6+1=40$ (from {{ref:p-trace}}); taking away the $2+2+6=10$ of smaller period leaves $30$ primitive ones, $\frac{30}6=5$ classes. In all $2+1+2+5=\boxed{10}$.

__By fixed colorings.__ The rotation by $0$ fixes all $40$; by $1$ or $5$, the $2$ constant colorings; by $2$ or $4$, the $4$ colorings of period $2$, all even; by $3$, the $8$ colorings of period $3$, all even since their count is $2s_3$. The average is $\frac{40+2\cdot2+2\cdot4+8}6=10$.`
    },
    "c-period": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`Among the rotation classes of $8$-site rings, how many classes of least period $4$ have exactly two black neighboring pairs?`,
      solution: String.raw`By {{ref:scale}} the block needs exactly one pair around a ring of $4$: the blocks $0011$, $0110$, $1100$, $1001$, which are rotations of one another and form $\boxed1$ class.`
    },
    "p-own-ten": {
      kind: "practice",
      title: "Ten sites and four pairs",
      answer: "14",
      problem: String.raw`How many rotation classes of colorings of a ring of $10$ sites in black and white have exactly $4$ black neighboring pairs?`,
      solution: String.raw`__Colorings.__ If the black sites form $r$ runs, a run of $k$ sites has $k-1$ pairs, so there are $4+r$ black sites and $6-r$ white ones. Mark one of the runs and place its first site in $10$ ways. Then choose the lengths of the $r$ black runs and of the $r$ white gaps, and divide by $r$ for the mark:
- $r=1$: $10$;
- $r=2$: $\frac{10}2\binom51\binom31=75$;
- $r=3$: $\frac{10}3\binom62\binom22=50$.

For $r\ge4$ there are fewer white sites than gaps. The total is $135$.

__Periods.__ By {{ref:scale}} a coloring of least period $d$ has a block with $\frac{4d}{10}$ pairs, which is a whole number only for $d=5$ and $d=10$. For $d=5$ the block is a ring of $5$ with $2$ pairs: one run of three black sites, in $5$ positions. (Two runs would need four black sites and two gaps.) Those $5$ colorings form one class.

The other $130$ colorings form classes of $10$, so there are $13+1=\boxed{14}$ classes.`
    },
    "p-nine3": {
      kind: "practice",
      title: "Three neighboring pairs",
      answer: "11",
      problem: String.raw`How many rotation classes of colorings of a ring of $9$ sites in black and white have exactly $3$ black neighboring pairs?`,
      solution: String.raw`By {{ref:scale}}, a class of least period $d$ has $3$ pairs exactly when its block has $\frac d9\cdot3=\frac d3$ pairs around its own ring. So $d=1$ is impossible.

- $d=3$: the block has one pair, so it is $011$ up to rotation: $1$ class, with $3$ colorings.
- $d=9$: count all the colorings with $3$ pairs and remove those $3$.

__All colorings.__ If the $m$ black sites form $r$ runs, there are $m-r$ pairs, so $m=r+3$. The $9-m=6-r$ white sites also form $r$ runs, so $r\le3$. Choose the lengths of the black and the white runs in order, and then where the first black run starts. Each coloring arises $r$ times, once for each run that can be called the first. The count is $\frac9r\binom{r+2}{r-1}\binom{5-r}{r-1}$, which is $9\cdot1\cdot1=9$ for $r=1$, $\frac92\cdot4\cdot3=54$ for $r=2$ and $3\cdot10\cdot1=30$ for $r=3$.

The total is $93$, so $93-3=90$ colorings have least period $9$. They form $\frac{90}9=10$ classes. In all there are $10+1=\boxed{11}$.`
    },
    "p-mod": {
      kind: "practice",
      title: "A multiple of four",
      answer: "13",
      hints: [String.raw`For each least period $d$ of $8$, the count is $\frac8d$ times the block's count. Which periods make the count a multiple of $4$ automatically?`],
      problem: String.raw`How many rotation classes of colorings of a ring of $8$ sites have a number of black neighboring pairs that is a multiple of $4$?`,
      solution: String.raw`By {{ref:scale}}, a class of least period $d$ has count $\frac8ds_d$.

- $d=1$: $0$ and $8$ pairs, both multiples of $4$: $2$ classes.
- $d=2$: $4s_2$, always a multiple of $4$: the $1$ class $01010101$.
- $d=4$: $2s_4$, a multiple of $4$ when $s_4$ is even. The primitive blocks of length $4$ form the classes of $0001$, $0011$, $0111$, with $s_4=0,1,2$: $2$ classes.
- $d=8$: the colorings with $0$, $4$ or $8$ pairs number $47+28+1=76$. Those of smaller period among them: $2$ of period $1$, $2$ of period $2$, and the $8$ rotations of the period-$4$ words $00010001$ and $01110111$; that leaves $64$ primitive colorings, $8$ classes.

In all $2+1+2+8=\boxed{13}$.`
    },
    "p-three7": {
      kind: "practice",
      title: "Three colors",
      answer: "0",
      problem: String.raw`The number of rotation classes of rings of $7$ sites in three colors is $N=\frac{3^7+6\cdot3}7$. Find the remainder of $N$ on division by $7$ without computing $N$.`,
      solution: String.raw`Work modulo $49$. $3^4=81\equiv32$ and $3^3=27$, so $3^7\equiv32\cdot27=864\equiv31\pmod{49}$. The numerator is $\equiv31+18=49\equiv0\pmod{49}$, so $N\equiv\boxed0\pmod7$. Indeed $N=315=7\cdot45$.`
    },
    "p-hmmt24": {
      kind: "practice", slug: "2024-hmmt-november-theme-9",
      answer: "4365",
      solution: String.raw`__The structure.__ Take three consecutive rows, a strip. Moving a $3\times3$ window one step to the right drops one column of the strip and adds another, so these two columns have the same number of rubies. So the columns of the strip that contain a ruby are exactly those with one remainder $c$ modulo $3$, and each contains one ruby. The same holds for three consecutive columns, with rows in place of columns.

Compare two neighboring strips, starting in rows $i$ and $i+1$, with remainders $c$ and $c'$.

- __If $c=c'$ for every two neighboring strips,__ all rubies lie in the $6$ columns with one remainder. In each of these columns any three consecutive cells contain one ruby, so the ruby cells repeat with period $3$: $3$ choices for each column. This gives $3\cdot3^6$ colorings ({{ref:fig:p-hmmt24}}), and each of them works.
- __If $c\ne c'$ somewhere,__ no ruby of the first strip lies in the two rows that the strips share, because it would belong to both. So row $i$ has a ruby in every column with remainder $c$, and every three consecutive columns contain a ruby in row $i$. By the statement for columns, all rubies lie in rows that have the same remainder as $i$. This is the first case with rows and columns exchanged, so there are again $3\cdot3^6$ colorings of this form.

{{fig:p-hmmt24}}

__The overlap.__ Colorings of both forms have rubies in all cells where one kind of row meets one kind of column: $3\cdot3=9$. The count is
$$2\cdot3^7-9=4{,}374-9=\boxed{4{,}365}.$$

__A small case.__ For a $3\times3$ grid the same argument gives $2\cdot3\cdot3-9=9$, and there are indeed $9$ colorings with one ruby. Forgetting the overlap would give $18$.`
    },
    "p-seven": {
      kind: "practice",
      title: "Two routes to one count",
      answer: "579",
      problem: String.raw`Seven workers $0,\dots,6$ are assigned to seven tasks $0,\dots,6$, one each. Worker $i$ cannot do task $i$ or task $i+1$ (modulo $7$). In how many ways can this be done? Check your count modulo $7$ by a second route.`,
      solution: String.raw`__The count.__ As in Section C3.8.2, the $14$ forbidden cells form a cycle in which neighbors share a row or a column. A set of $j\ge1$ of them can be used together in $\frac{14}j\binom{13-j}{j-1}$ ways, which is $14,77,210,294,196,49,2$ for $j=1,\dots,7$. With $(7-j)!$ ways to finish,
$$\begin{aligned}N&=5{,}040-14\cdot720+77\cdot120-210\cdot24\\&\quad+294\cdot6-196\cdot2+49\cdot1-2\cdot1\\&=\boxed{579}.\end{aligned}$$

__The second route.__ Raise every worker's number and every task's number by $1$ modulo $7$. The rule does not change, so this turns each assignment into an assignment. Repeating it groups the assignments into sets of $7$, except for those that do not change at all, in which worker $i$ does task $i+c$ for one fixed $c$. The rule allows $c=2,3,4,5,6$, so there are $5$ of these and $N\equiv5\pmod7$. Indeed $579=7\cdot82+5$. An error in one term of the long sum would very likely fail this test.`
    },
    "c-hall": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`Five students are to sit in five chairs, one each. Students $1$, $2$ and $3$ may use only chairs $1$ and $2$; students $4$ and $5$ may use any chair. In how many ways can they sit?`,
      solution: String.raw`Three students share two chairs, so by Hall's theorem (C3.8.2) no seating exists: $\boxed0$, before any counting.`
    },
    "e-modp": {
      kind: "example",
      title: "A count modulo the prime that divides it",
      answer: "6",
      problem: String.raw`The number of rotation classes of black and white rings of $7$ sites is $N=\frac{2^7+6\cdot2}7$ (C3.7.2). Find $N$ modulo $7$ without computing $N$.`,
      solution: String.raw`Modulo $7$ the numerator is $0$, which says nothing about $N$. Work modulo $49$ instead: $2^7=128\equiv30$, so the numerator is $\equiv42\pmod{49}$, and $N\equiv\frac{42}7=\boxed6\pmod7$. Indeed $N=20$.`
    },
    "c-modp": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`The number of rotation classes of black and white rings of $11$ sites is $\frac{2^{11}+10\cdot2}{11}$. Find it modulo $11$ by working modulo $121$.`,
      solution: String.raw`$2^{11}=2{,}048\equiv2{,}048-16\cdot121=112\pmod{121}$, so the numerator is $\equiv132$ and the count is $\equiv\frac{132}{11}=12\equiv\boxed1\pmod{11}$. The count is $188$.`
    },
    "e-aime26": {
      kind: "example",
      slug: "2026-aime-ii-15",
      answer: "393",
      solution: String.raw`__The structure.__ Work modulo $3$, writing each $a_k$ as $0$ (for $3$) or $\pm1$ (for $1$ and $2$). The seven triples in the second sum are the lines of a configuration in which every two positions lie on exactly one line and every two lines meet in exactly one position ({{ref:fig:fano}}). A line's product is $0$ unless all three of its positions are nonzero, and then it is the product of their signs. Count by the number $m$ of nonzero positions.

__Small $m$.__ $m=0$: $1$. $m=1$: the sum is $\pm1$: $0$. $m=2$: no full line, and the two signs must be opposite: $\binom72\cdot2=42$. $m=3$: the sum of three signs is a multiple of $3$ only when they are equal, and the three positions must not form a line: $(35-7)\cdot2=56$.

__$m=4$.__ Two signs of each kind ($6$ ways). A $4$-set contains one line unless it is the complement of a line, and a full line would contribute $\pm1$; so the $7$ complements of lines: $42$.

__$m=5$.__ Four signs of one kind and one of the other ($10$ ways). The two zero positions lie on one line; the two lines avoiding both meet at a point $P$ and cover all five active positions. Their products must be opposite, so the minority sign lies on exactly one of the two lines: one of the $4$ positions other than $P$. That gives $\binom72\cdot2\cdot4=168$.

__$m=6$.__ One zero position $z$; the $4$ lines avoiding it meet in pairs at the $6$ active positions, so think of the positions as the edges of a complete graph on the $4$ lines. All signs equal fails (the four products add to $\pm4$). Three minus signs form a graph with $3$ edges, and a line's product is $-1$ exactly when it meets an odd number of them; the four products add to $0$ exactly when two lines are odd, which happens for the $12$ paths and not for the triangles or stars. That gives $7\cdot12=84$.

__$m=7$.__ The signs must be five and two; the four lines through exactly one minority position contribute one sign, the other three the other, and the sum is $\pm1$: $0$.

__Total.__ $1+42+56+42+168+84=\boxed{393}$. Listing all $3^7$ tuples gives the same count, subtotal by subtotal.

{{fig:fano}}`
    },
    "e-dots": {
      kind: "example",
      slug: "2023-hmmt-november-theme-7",
      answer: "408",
      title: "A grid without a one-colored rectangle",
      solution: String.raw`__The sample space.__ There are $2^{12}$ colorings, too many to list but few enough to sort. Take each of the $4$ columns as one object with $3$ dots.

__What can be dropped.__ A rectangle uses two columns and two rows. So the only thing that matters about a column is which pairs of its dots share a color, and which color that is. There are $3$ pairs of rows and $2$ colors, which makes $6$ possible __marks__. The condition says that no mark appears in two columns.

A column with both colors has exactly one pair of equal dots, so it carries one mark, and each mark comes from exactly one such column. A column of one color carries all three marks of that color.

__Counting.__ Sort by the number of one-colored columns.

- None: the four columns carry different marks, $6\cdot5\cdot4\cdot3=360$ ways.
- One: choose its place and its color, $4\cdot2$ ways. The other three columns must carry the three marks of the other color, in $3!$ orders. That makes $48$ ways.
- Two or more: two columns of one color must have different colors, and then they use all $6$ marks. Nothing is left for the other columns.

The total is $360+48=\boxed{408}$.

__A small case.__ With $2$ columns the same argument gives $6\cdot5+2\cdot2\cdot3+2=44$. Directly: a first column with both colors rules out itself and the one-colored column that carries its mark, which leaves $6\cdot6=36$ pairs. A one-colored first column rules out itself and the three columns with two dots of its color, which leaves $2\cdot4=8$. The sum is again $44$.`
    },
    "p-aime14": {
      kind: "practice",
      slug: "2014-aime-ii-13",
      answer: "28",
      solution: String.raw`The child's pairing is a permutation $\sigma$: the left shoe of adult $i$ goes with the right shoe of adult $\sigma(i)$. A collection of $k$ pairs holds the shoes of exactly $k$ adults exactly when it is a union of cycles of $\sigma$. So the condition says no union of cycles has size $1$ to $4$: every cycle has length at least $5$, and the cycle type is $10$ or $5+5$. These number $9!+\frac12\binom{10}5(4!)^2=362{,}880+72{,}576$, and the probability is $\frac{435{,}456}{10!}=\frac3{25}$, so $m+n=\boxed{28}$.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-i-12",
      answer: "252",
      solution: String.raw`The number $1$ is excluded ($1\cdot a=a$) and $7$ is free (no product involves it), a factor of $2$. Among $2,3,4,5,6,8,9,10$ the products are $2\cdot2=4$, $2\cdot3=6$, $2\cdot4=8$, $2\cdot5=10$, $3\cdot3=9$.

- Without $2$: only $3$ and $9$ conflict: $2^7-2^5=96$.
- With $2$: then $4$ is out, and the conflicts are $\{3,6\}$, $\{3,9\}$, $\{5,10\}$, with $8$ free. With $3$: $6,9$ out, $3$ choices for $\{5,10\}$, $2$ for $8$: $6$. Without $3$: $4\cdot3\cdot2=24$. Total $30$.

So $2\cdot(96+30)=\boxed{252}$.`
    },
    "p-aime18": {
      kind: "practice",
      slug: "2018-aime-ii-10",
      answer: "756",
      solution: String.raw`The condition says that every value of $f\circ f$ is a fixed point. So the arrows $x\to f(x)$ form trees of depth at most $2$ hanging from fixed points. Choose $k$ fixed points, then $j$ of the other $m=5-k$ elements to map to fixed points ($k^j$ ways), and map the remaining $m-j$ to those $j$ ($j^{m-j}$ ways):
$$\begin{aligned}&\sum_k\binom5k\sum_j\binom mjk^jj^{m-j}\\&\quad=5\cdot41+10\cdot38+10\cdot15+5\cdot4+1\\&\quad=\boxed{756}.\end{aligned}$$`
    },
    "p-info": {
      kind: "practice",
      title: "A changed rule",
      answer: "4/3",
      problem: String.raw`Play the red and black game of Section C3.10.9 with $2$ red and $2$ black cards, but before you start you are told that the bottom card is black. What is the value of the game now, played well? Is the policy of Section C3.10.9 still right?`,
      solution: String.raw`The known black card at the bottom is never worth turning, so the game is the same game played on the top three cards, $2$ red and $1$ black in random order. Its value is $V(2,1)=\boxed{\frac43}$, against $\frac23$ without the information. The old policy, which may turn the last card, is no longer optimal: the new state must record that the last card is known.`
    },
    "r-weight": {
      kind: "practice",
      title: "Five beads",
      answer: "1/4",
      problem: String.raw`Five beads on a ring are black or white, and a rotation class is chosen uniformly. What is the probability of exactly one pair of black neighbors?`,
      solution: String.raw`There are $\frac{2^5+4\cdot2}5=8$ classes. Exactly one pair: $00011$ and $01011$, $2$ classes; so $P=\frac28=\boxed{\frac14}$. With fair coins it is $\frac{10}{32}$.`
    },
    "r-modp": {
      kind: "practice",
      title: "Thirteen sites",
      answer: "8",
      problem: String.raw`Find the number of rotation classes of black and white rings of $13$ sites, $\frac{2^{13}+12\cdot2}{13}$, modulo $13$.`,
      solution: String.raw`$2^{13}=8{,}192\equiv8{,}192-48\cdot169=80\pmod{169}$, so the numerator is $\equiv104$ and the count is $\equiv\frac{104}{13}=\boxed8\pmod{13}$. (The count is $632$.)`
    },
    "r-trace": {
      kind: "practice",
      title: "No two black neighbors",
      answer: "18",
      problem: String.raw`How many of the $64$ colorings of a ring of $6$ sites have no two black neighbors?`,
      solution: String.raw`The constant term of the trace in {{ref:p-trace}}: $\boxed{18}$, the Lucas number $L_6$.`
    },
    "h-eight": {
      kind: "practice",
      title: "Eight beads",
      answer: "2/9",
      hints: [String.raw`By {{ref:scale}}, which least periods can give exactly two pairs?`],
      problem: String.raw`Eight beads on a ring are black or white, and one of the $36$ rotation classes is chosen uniformly. What is the probability of exactly two pairs of black neighbors? (With fair coins it is $\frac{60}{256}=\frac{15}{64}$.)`,
      solution: String.raw`By {{ref:scale}}, period $4$ needs blocks with one pair around a ring of $4$: the one class of $0011$, whose $4$ rotations have period $4$ as words of length $8$. Periods $2$ and $1$ would need $\frac12$ and $\frac14$ of a pair. The other $60-4=56$ colorings are primitive: $7$ classes. So $8$ classes of the $36$, and $P=\frac8{36}=\boxed{\frac29}$.`
    },
    "h-aime01": {
      kind: "practice",
      slug: "2001-aime-i-15",
      answer: "85",
      hints: [String.raw`Which solid has one corner for each face of the octahedron, two corners joined exactly when the faces share an edge? Which pairs of corners are not joined, and what must the cycle $1,2,\dots,8,1$ look like among them?`],
      solution: String.raw`__The graph.__ The faces of the octahedron correspond to the corners of a cube, with shared edges as cube edges. Two corners are not joined exactly when they are on the same side of the cube's two-coloring, or opposite. So consecutive numbers must sit on such pairs, and $1,2,\dots,8$ is a cycle through all eight corners in the graph of non-joined pairs: two complete graphs on the four corners of each color, linked by the four opposite pairs.

__The cycles.__ The cycle changes color only along opposite pairs, an even number of times. Twice: a path through one color class ($12$ undirected Hamiltonian paths of a complete graph on $4$ corners), across, a path through the other class between the two fixed opposite corners ($2$ ways), and back: $24$. Four times: the first class splits into two adjacent pairs ($3$ ways) and the second is then joined in $2$ ways: $6$. So there are $30$ cycles.

__Count, then divide.__ Each cycle gives $8\cdot2$ labelings, so $480$ of the $8!$ placements work: $\frac{480}{40{,}320}=\frac1{84}$, and $m+n=\boxed{85}$. Using the octahedron's $24$ rotations here would only complicate the count; the direct count of cycles is shorter. {{ref:fig:aime01}} shows one of the cycles, of the kind that changes color twice.

{{fig:aime01}}`
    }
  },
  review: { title: "Review Problems", items: ["r-weight", "r-modp", "r-trace"] },
  challenge: { title: "Challenge Problems", items: ["h-eight", "h-aime01"] },
  marks: { hard: ["p-seven"], veryHard: ["h-aime01"] }
};
