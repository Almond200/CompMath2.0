// Combinatorics & Probability III · curriculum/packets/C3.7.md and tools/curriculum/verify/c3_07.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.7"] = {
  title: "Symmetry, Burnside's Lemma and Counting up to Equivalence",
  opening: {
    body: String.raw`Section C2.3.4 counted classes of equal size by dividing, and named Burnside's lemma. This chapter proves the lemma for classes of different sizes and asks the question that every application turns on: for this symmetry, with these restrictions, which colorings does it fix?

{{item:e-open}}

{{item:c-open}}

Dividing by the number of rotations fails because a periodic word has fewer distinct rotations; it is counted fewer times, and the division undercounts its class. Section 1 measures the size of each class, Section 2 proves Burnside's lemma by counting fixed pairs, Section 3 adds reflections, Section 4 classifies the rotations of grids and of the cube, and Section 5 counts colorings with adjacency restrictions by rebuilding the restriction on the classes that a symmetry forces equal.

### What you need

- Division by a symmetry when the classes have equal size, and the statement of Burnside's lemma (C2.3.4).
- The cycles of a permutation (C2.3.6).
- The greatest common divisor and Euler's function (C2.2.5).
- Stars and bars for multisets (C1.3.3).
- Proper colorings of a ring (C3.5.4), for Section C3.7.5.`
  },
  sections: {
    "C3.7.1": {
      body: String.raw`### Orbits and stabilizers

A __symmetry group__ $G$ is a set of permutations of the positions (the beads of a ring, the cells of a grid, the faces of a solid) that contains the identity and is closed under composition and inverses. A symmetry $g$ moves a coloring $x$ to the coloring $g\cdot x$ that puts the color of each position $p$ on $g(p)$. Two colorings are __equivalent__ if a symmetry moves one to the other; the classes are the __orbits__, and $\operatorname{Stab}(x)=\{g:g\cdot x=x\}$ is the __stabilizer__ of $x$.

:::theorem orbstab | Orbit and stabilizer
For every coloring $x$, $|G\cdot x|\cdot|\operatorname{Stab}(x)|=|G|$.
:::

__Proof.__ Consider the map $g\mapsto g\cdot x$ from $G$ onto the orbit. If $g\cdot x=h\cdot x$, then $h^{-1}g$ fixes $x$, so $g=hs$ with $s\in\operatorname{Stab}(x)$; conversely each $hs$ with $s$ in the stabilizer sends $x$ to $h\cdot x$. So every coloring in the orbit is the image of exactly $|\operatorname{Stab}(x)|$ symmetries, and the $|G|$ symmetries are shared among the orbit's members in groups of that size. $\square$

For words on a ring of $n$ positions under the $n$ rotations, the stabilizer of a word is the set of rotations by multiples of some $d$, where $d\mid n$ is the word's __least period__: the word is a primitive word of length $d$ repeated $\frac nd$ times, and its orbit has exactly $d$ members. A word whose least period is its length is __primitive__ ({{ref:fig:ring6}}).

:::theorem primitive | Primitive words
Let $P(d)$ be the number of primitive words of length $d$ in $k$ letters. Then $\sum_{d\mid n}P(d)=k^n$, so $P(n)=k^n-\sum_{d\mid n,\,d<n}P(d)$, and the number of orbits of words of length $n$ under rotation is $\sum_{d\mid n}\frac{P(d)}d$.
:::

__Proof.__ The rotations fixing a word $w$ form a set closed under composition and inverses, so by the paragraph above they are the multiples of one $d\mid n$, and $w$ is the $\frac nd$-th power of its first $d$ letters, which form a primitive word. That primitive word is unique: if $w$ is also a power of a primitive word of length $e$, then rotation by $e$ fixes $w$, so $d\mid e$, and the primitive word of length $e$ would itself be a power. Sorting the $k^n$ words by their least period gives the first formula. A word of least period $d$ has an orbit of $d$ words, all of least period $d$, so these words form $\frac{P(d)}d$ orbits. $\square$

{{fig:ring6}}

{{item:e-prim}}

A restriction can destroy a symmetry. "Count the words whose first letter is $1$, up to rotation" has no meaning: rotating moves the first letter, so a class would contain words with and without the property. Before dividing or averaging, check that every symmetry preserves every condition.

{{item:c-restrict}}

The same care applies when a symmetry is a witness rather than an equivalence: in the next Example the colorings are chosen at random as labeled colorings, and a rotation only has to exist.

{{item:e-aime24}}

### Practice

{{item:p-neck5}}

{{item:p-umd24}}

{{item:p-cmimc19}}`
    },
    "C3.7.2": {
      body: String.raw`### Burnside's lemma

Write $\operatorname{Fix}(g)$ for the set of colorings that $g$ fixes.

:::theorem burnside | Burnside's lemma
The number of orbits is $\dfrac1{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|$. More generally, if $w$ is a weight with the same value on all colorings of an orbit, the sum of $w$ over the orbits (one value per orbit) is $\dfrac1{|G|}\sum_{g\in G}\sum_{x\in\operatorname{Fix}(g)}w(x)$.
:::

__Proof.__ Count the pairs $(g,x)$ with $g\cdot x=x$, weighted by $w(x)$. By symmetries, the total is $\sum_g\sum_{x\in\operatorname{Fix}(g)}w(x)$. By colorings, it is $\sum_x|\operatorname{Stab}(x)|w(x)=\sum_x\frac{|G|}{|G\cdot x|}w(x)$ by {{ref:orbstab}}. The colorings of one orbit contribute $|G\cdot x|$ terms of $\frac{|G|}{|G\cdot x|}w$, which is $|G|\,w$ in total. Dividing by $|G|$ gives one $w$ per orbit; with $w=1$ this counts the orbits. $\square$

The lemma replaces the question "how large is each class?" by "which colorings does each symmetry fix?", and a coloring is fixed by $g$ exactly when it is constant on each cycle of $g$.

:::theorem rings | Rotations of a ring
On a ring of $n$ positions, rotation by $r$ splits the positions into $g=\gcd(r,n)$ cycles of length $\frac ng$. It fixes $k^g$ colorings in $k$ colors. It fixes a coloring that uses color $i$ exactly $a_i$ times only if $\frac ng$ divides every $a_i$, and then it fixes $\dbinom{g}{a_1g/n,\ \dots,\ a_kg/n}$ of them.
:::

__Proof.__ The cycle of position $p$ is $p,p+r,p+2r,\dots$ modulo $n$, of length the least $t$ with $n\mid tr$, which is $\frac n{\gcd(r,n)}$; so there are $\gcd(r,n)$ cycles. A fixed coloring gives each cycle one color, freely, which gives $k^g$; a color used $a_i$ times covers $\frac{a_ig}n$ whole cycles, and choosing which cycles get which color is a multinomial coefficient. $\square$

{{item:e-smt21}}

{{item:c-fix}}

{{item:e-inventory}}

### Practice

{{item:p-umd14}}

{{item:p-hmmt01}}

{{item:p-weight}}`
    },
    "C3.7.3": {
      body: String.raw`### Reflections

A __bracelet__ is a ring that may also be turned over: its group is the $2n$ symmetries of a regular $n$-gon, the $n$ rotations and $n$ reflections. To use {{ref:burnside}}, find the cycles of each reflection.

:::theorem reflect | Cycles of a reflection
1. If $n$ is odd, each of the $n$ axes passes through one bead and the midpoint of the opposite side; its reflection fixes that bead and swaps the other beads in $\frac{n-1}2$ pairs.
2. If $n$ is even, $\frac n2$ axes pass through two opposite beads (fixing both, with $\frac{n-2}2$ swapped pairs) and $\frac n2$ axes pass between beads (with $\frac n2$ swapped pairs and no bead fixed).
:::

__Proof.__ Number the beads $0,\dots,n-1$; the reflections are $p\mapsto c-p$ modulo $n$ for $c=0,\dots,n-1$. A bead is fixed when $2p\equiv c$. If $n$ is odd this has exactly one solution for every $c$. If $n$ is even it has two solutions when $c$ is even and none when $c$ is odd. Every other bead is swapped with $c-p\ne p$, and applying the reflection twice gives the identity, so the rest of the cycles are pairs. $\square$

{{fig:axes}}

{{item:e-bracelet}}

Comparing the two counts measures mirror images. A necklace that equals its mirror image is one bracelet; a necklace that does not is half of a __chiral pair__, two necklaces that become one bracelet. So the number of chiral pairs is the number of necklaces minus the number of bracelets.

{{item:c-chiral}}

The same method works for any figure whose symmetries are known: list them, find their cycles on the positions, and check that each symmetry preserves the conditions of the problem.

### Practice

{{item:p-chmmc10}}

{{item:p-pumac09}}

{{item:p-aime06}}`
    },
    "C3.7.4": {
      body: String.raw`### Rotations of the cube

The symmetries of a solid are rotations; a mirror image is a different object unless the problem says otherwise.

:::theorem cube | The rotations of the cube
The cube has exactly $24$ rotations: the identity; $6$ quarter turns and $3$ half turns about the axes through the centers of opposite faces; $8$ turns of $120^\circ$ about the axes through opposite vertices; and $6$ half turns about the axes through the midpoints of opposite edges.
:::

__Proof.__ A rotation is determined by where it sends one face, say the top, and a neighboring face, say the front: once these two are placed, the rest of the cube is placed. The top can go to $6$ faces and then the front to the $4$ faces adjacent to that one, so there are at most $24$ rotations. The list names $1+6+3+8+6=24$ different rotations ($3$ face axes with $3$ turns each, $4$ vertex axes with $2$ turns each, $6$ edge axes), so the list is complete. $\square$

{{fig:cube}}

{{ref:fig:cube}} shows one axis of each kind. The cycles of a rotation depend on what is colored. On the $6$ faces: a quarter turn has cycles $1,1,4$; a face half turn $1,1,2,2$; a vertex turn $3,3$; an edge half turn $2,2,2$. On the $8$ vertices: a quarter turn has $4,4$; a face half turn $2,2,2,2$; a vertex turn $1,1,3,3$; an edge half turn $2,2,2,2$.

{{item:e-cube3}}

{{item:c-vertex}}

When the colors are all different, only the identity fixes a coloring, every orbit has $|G|$ members, and dividing is correct; this is the case of Section C2.3.4.

### Practice

{{item:p-lehigh11}}

{{item:p-amc21}}

{{item:p-pumac12}}

{{item:p-amc00}}`
    },
    "C3.7.5": {
      body: String.raw`### Symmetry with adjacency restrictions

When neighboring positions may not share a color, or may not both be chosen, a fixed coloring must be constant on each cycle of the symmetry and must also obey the restriction. Both conditions can be read from a smaller graph.

:::theorem quotient | Fixed colorings with restrictions
Let $g$ be a symmetry that preserves the adjacency of the positions. Form the __quotient graph__: one vertex for each cycle of $g$, an edge between two cycles when some position of one is adjacent to some position of the other, and a __loop__ at a cycle that contains two adjacent positions. Then the colorings fixed by $g$ that obey a restriction on adjacent positions correspond to the colorings of the quotient graph that obey the same restriction, with a loop requiring a color to be allowed next to itself.
:::

__Proof.__ A fixed coloring is the same as a color for each cycle. Two adjacent positions lie in the same cycle or in two cycles joined by an edge, so the restriction on all adjacent pairs is exactly the restriction on the edges and loops of the quotient. $\square$

A loop is the usual way that a symmetry fixes nothing: if adjacent beads must differ and a rotation's cycle contains two neighbors, it fixes no coloring at all.

{{item:e-ring6}}

{{fig:quotient}}

{{item:c-chiral9}}

{{item:e-proper6}}

{{item:e-octa}}

### Practice

{{item:p-proper6}}

{{item:p-amc25}}

{{item:p-indep9}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Orbits.__ The size of a class times the number of symmetries fixing one member is the size of the group; on a ring, a word's class has as many members as its least period, and necklaces are counted period by period.
- __Burnside.__ The number of classes is the average number of fixed colorings, and the same average of a weight sums the weight over the classes. A rotation by $r$ of an $n$-ring has $\gcd(r,n)$ cycles.
- __Reflections and solids.__ Axes through beads and between beads have different cycles; necklaces minus bracelets count chiral pairs. The cube has $24$ rotations in five types, found by placing one face and a neighbor.
- __Restrictions.__ Check that every symmetry preserves every condition. A fixed coloring with an adjacency restriction is a coloring of the quotient graph on the cycles, and a loop usually forces zero.

### Signals to look for

- Colorings counted up to rotation or another symmetry: the average number of fixed colorings over the group.
- The size of one class, or words on a ring: orbit times stabilizer, and the least period gives the class size.
- A ring that may be turned over: axes through beads and between beads have different cycles.
- Colorings of a cube or another solid: list the rotations by type first, by placing one face and a neighbor.
- Symmetry together with an adjacency rule: a fixed coloring is a coloring of the quotient graph on the cycles.

### Where this goes next

Chapter C3.9 asks what changes when the classes, rather than the colorings, are chosen at random. Chapter C3.11 separates the least period, the allowed reflections and the rule by which a coloring is sampled.

### Reference cards

- [[burnsides-lemma]] Classes counted as an average of fixed colorings.
- [[necklace-formula]] Necklaces under rotation.
- [[figure-symmetries]] The rotations and reflections of a figure.
- [[permutation-cycle-structure]] The cycles of a symmetry.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Sixty-four words, fourteen rings",
      answer: "14",
      problem: String.raw`Two binary words of length $6$ are equivalent if one is a rotation of the other. Into how many classes do the $64$ words fall? Explain why $\frac{64}6$ is not the answer.`,
      solution: String.raw`__By the words.__ Sort the words by the shortest rotation that brings them back to themselves. The two constant words come back after one step, so each is a class of size $1$. The words $010101$ and $101010$ come back after two steps and form one class of size $2$. The words with a repeated block of length $3$ that are not constant, $001001$ and the others, number $8-2=6$ and form $2$ classes of size $3$. The remaining $64-2-2-6=54$ words need all six rotations and form $9$ classes of size $6$. In all, $2+1+2+9=\boxed{14}$ classes.

__By the symmetries.__ The six rotations fix $64,2,4,8,4,2$ words (a word fixed by rotation by $r$ repeats a block of length $\gcd(r,6)$), and $\frac{64+2+4+8+4+2}6=14$, as Section 2 proves.

__Why not 64/6.__ Dividing assumes every class has $6$ members. The periodic words have fewer distinct rotations, so their classes are smaller.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "5",
      q: String.raw`In {{ref:e-open}}, how many of the $14$ classes have fewer than $6$ members?`,
      solution: String.raw`The two constant classes, the class of $010101$ and the two classes of period $3$: $\boxed5$.`
    },
    "e-prim": {
      kind: "example",
      title: "Primitive words of length twelve",
      answer: "335",
      problem: String.raw`How many binary words of length $12$ are primitive, and into how many rotation classes do they fall?`,
      solution: String.raw`__Period by period.__ By {{ref:primitive}}, $P(1)=2$, $P(2)=4-2=2$, $P(3)=8-2=6$, $P(4)=16-2-2=12$, $P(6)=64-2-2-6=54$, and
$$P(12)=4096-(2+2+6+12+54)=4020.$$

__The classes.__ Each primitive word of length $12$ has a class of $12$ words, all primitive, so they form $\frac{4020}{12}=\boxed{335}$ classes. Adding the classes of the other periods, $\frac21+\frac22+\frac63+\frac{12}4+\frac{54}6=17$, gives $352$ necklaces of length $12$ in all.`
    },
    "c-restrict": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Which of these conditions on binary words of length $8$ can be counted "up to rotation"?`,
      choices: [String.raw`The first letter is $1$`, String.raw`The word begins with the block $00$`, String.raw`The word contains exactly three $1$'s`, String.raw`The last two letters are equal`],
      solution: String.raw`(C). Rotation does not change the number of $1$'s, so the condition holds for all words of a class or for none. Each of the others refers to a position that a rotation moves: $10000000$ satisfies (A) and its rotation $01000000$ does not, and similar pairs break (B) and (D).`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-i-11",
      answer: "371",
      solution: String.raw`__Witnesses, not classes.__ The $256$ colorings are equally likely as labeled colorings; a rotation is only a witness that must exist. Let $B$ be the set of blue vertices. A rotation by $r$ works when $B$ and $B+r$ are disjoint.

__At most three blue vertices.__ The differences $b-b'$ of distinct blue vertices take at most $3\cdot2=6$ nonzero values modulo $8$, so some $r\in\{1,\dots,7\}$ is not a difference, and then $B\cap(B+r)=\varnothing$. These colorings number $1+8+28+56=93$. With five or more blue vertices no rotation works, since $B$ and $B+r$ would need $2|B|>8$ places.

__Four blue vertices.__ Now $B+r$ must be exactly the red set, so $B+2r=B$. For $r=4$, $B$ contains exactly one of each opposite pair: $2^4=16$ sets. For $r=2$ or $6$, $B+4=B$ and $B$ contains one of each pair $\{i,i+2\}$: the $4$ sets $\{0,1,4,5\},\{1,2,5,6\},\{2,3,6,7\},\{3,4,7,0\}$. For odd $r$, $B+2r=B$ forces $B$ to be the even or the odd vertices: $2$ sets. These three families are different (the sets of the first have $B+4\ne B$, those of the second have $B+2\ne B$), so there are $22$.

__The answer.__ The probability is $\frac{93+22}{256}=\frac{115}{256}$, and $m+n=\boxed{371}$. Counting classes instead would give each class one vote, whatever its size, and the wrong probability. {{ref:fig:aime24}} shows a coloring from the case $r=2$.

{{fig:aime24}}`
    },
    "p-neck5": {
      kind: "practice",
      title: "A prime length",
      answer: "51",
      problem: String.raw`How many necklaces of $5$ beads can be made with $3$ colors, if two necklaces that differ by a rotation are the same?`,
      solution: String.raw`Since $5$ is prime, a word has least period $1$ (the $3$ constant words) or $5$. The other $243-3=240$ words are primitive, in classes of $5$: $48$ classes. With the $3$ constant classes, $\boxed{51}$.`
    },
    "p-umd24": {
      kind: "practice",
      slug: "2024-umd-hsmc-part-i-19",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`(B). The rotations of the quilt move each of the $16$ squares around a cycle of $4$ (there is no central square), so the squares fall into $4$ classes, and a quilt that looks the same after each rotation is constant on each class: $3^4=81$ quilts. Removing those that miss a color by inclusion and exclusion, $81-3\cdot2^4+3=\boxed{36}$. {{ref:fig:umd24}} shows the four classes.

{{fig:umd24}}`
    },
    "p-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-combinatorics-and-computer-science-7",
      answer: "1250",
      hints: [String.raw`If $x^a=y^b$, the common word is fixed by the rotation by $|x|$ and by the rotation by $|y|$. What does that say about $x$ and $y$?`],
      solution: String.raw`__The condition.__ If $x^a=y^b=z$, then rotating $z$ by $|x|$ or by $|y|$ leaves it unchanged, so it is fixed by rotation by $\gcd(|x|,|y|)$, and $x$ and $y$ are both powers of the same word of that length. So $x^+\cap y^+\ne\varnothing$ exactly when $x$ and $y$ are powers of the same primitive word, and conversely two powers of $u$ have the common power $u^{\operatorname{lcm}}$.

__Pairs of powers.__ For a primitive word $u$ of length $d\le9$, the strings in $L$ that are powers of $u$ number $\lfloor9/d\rfloor$, giving $\lfloor9/d\rfloor^2$ ordered pairs. With $P(1),\dots,P(9)=2,2,6,12,30,54,126,240,504$ from {{ref:primitive}}, the total is
$$\begin{aligned}&2\cdot81+2\cdot16+6\cdot9+12\cdot4\\&\quad+(30+54+126+240+504)\\&=162+32+54+48+954=\boxed{1250}.\end{aligned}$$`
    },
    "e-smt21": {
      kind: "example",
      slug: "2021-smt-combinatorics-10",
      answer: "350",
      solution: String.raw`__The classes.__ A chord is a subset of the $12$ pitches, a binary word on a ring of $12$, and transpositions are the rotations. Count all subsets up to rotation, then remove the empty set and the singletons, which form one class each.

__The fixed counts.__ By {{ref:rings}}, rotation by $r$ fixes $2^{\gcd(r,12)}$ subsets. The number of $r$ with $\gcd(r,12)=g$ is $\varphi(\frac{12}g)$, so the sum of the fixed counts is
$$\begin{aligned}&2^{12}+2^6+2\cdot2^4+2\cdot2^3+2\cdot2^2+4\cdot2\\&\quad=4{,}096+64+32+16+8+8=4{,}224.\end{aligned}$$
By {{ref:burnside}} there are $\frac{4{,}224}{12}=352$ classes, and $352-2=\boxed{350}$ chords. {{ref:fig:pitches}} shows a chord and one of its transpositions.

{{fig:pitches}}`
    },
    "c-fix": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`How many binary words of length $12$ with exactly six $1$'s are fixed by the rotation by $4$?`,
      solution: String.raw`By {{ref:rings}}, $\gcd(4,12)=4$ cycles of length $3$. Six $1$'s fill $2$ of the $4$ cycles: $\binom42=\boxed6$.`
    },
    "e-inventory": {
      kind: "example",
      title: "Six black beads of twelve",
      answer: "80",
      problem: String.raw`How many necklaces of $12$ beads, $6$ black and $6$ white, are there, if two necklaces that differ by a rotation are the same?`,
      solution: String.raw`__The fixed counts.__ By {{ref:rings}}, the rotation by $r$ with $g=\gcd(r,12)$ fixes such a word only if the cycle length $\frac{12}g$ divides $6$, that is $g\in\{2,4,6,12\}$, and then it fixes $\binom g{g/2}$ words. The numbers of rotations with these $g$ are $\varphi(6)=2$, $\varphi(3)=2$, $\varphi(2)=1$ and $1$.

__The average.__
$$\begin{aligned}\frac{\binom{12}6+\binom63+2\binom42+2\binom21}{12}&=\frac{924+20+12+4}{12}\\&=\frac{960}{12}=\boxed{80}.\end{aligned}$$
Dividing $924$ by $12$ would not even give an integer.`
    },
    "p-umd14": {
      kind: "practice",
      slug: "2014-umd-hsmc-part-i-24",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`(B). By {{ref:rings}}, the identity fixes $\binom84=70$ colorings; the rotations by $1,3,5,7$ (one cycle of $8$) fix none; the rotations by $2$ and $6$ ($2$ cycles of $4$) fix $\binom21=2$ each; the rotation by $4$ ($4$ cycles of $2$) fixes $\binom42=6$. By {{ref:burnside}}, $\frac{70+2+2+6}8=\boxed{10}$. {{ref:fig:umd14}} shows colorings fixed by rotations.

{{fig:umd14}}`
    },
    "p-hmmt01": {
      kind: "practice",
      slug: "2001-hmmt-february-advanced-topics-4",
      prompt: "Enter $n$.",
      answer: "729",
      solution: String.raw`A shape is decided by how many checkers are in each column, a number from $0$ to $8$. So there are $9^7$ shapes on the seven columns.

The group has two elements. The identity fixes all $9^7$ shapes. The flip exchanges the columns in three pairs and keeps the middle one, so a shape is fixed when each pair has equal heights: $9^4$ shapes. By {{ref:burnside}} the number of classes is $\frac{9^7+9^4}2$.

Set this equal to $9\cdot\frac{n(n+1)}2$. Then
$$n(n+1)=9^6+9^3=9^3\left(9^3+1\right)=729\cdot730,$$
so $n=\boxed{729}$.`
    },
    "p-weight": {
      kind: "practice",
      title: "Black beads, summed over necklaces",
      answer: "42",
      problem: String.raw`Over all the $14$ two-color necklaces of $6$ beads (up to rotation), find the total number of black beads, counting each necklace once.`,
      solution: String.raw`The number of black beads is the same on a whole class, so the weighted form of {{ref:burnside}} applies. The identity contributes the total over all $64$ words, $6\cdot32=192$. The rotations by $1$ and $5$ fix the two constant words, with weights $0+6$: $6$ each. The rotations by $2$ and $4$ fix the words $ababab$, with weight $3(a+b)$ summed over $a,b\in\{0,1\}$: $12$ each. The rotation by $3$ fixes $abcabc$, with weight $2(a+b+c)$: $24$. The total is $\frac{192+12+24+24}6=\boxed{42}$, three black beads per necklace on average, as swapping the colors shows.`
    },
    "e-bracelet": {
      kind: "example",
      title: "Necklaces and bracelets of six beads",
      answer: "13",
      problem: String.raw`How many two-color bracelets of $6$ beads are there, if two bracelets that differ by a rotation or a reflection are the same? How many chiral pairs are there?`,
      solution: String.raw`__Rotations.__ As in {{ref:e-open}}, the rotations fix $64+2+4+8+4+2=84$ words in total.

__Reflections.__ By {{ref:reflect}}, the $3$ axes through two beads have $2$ fixed beads and $2$ pairs, so each fixes $2^4=16$ words; the $3$ axes between beads have $3$ pairs and fix $2^3=8$ each ({{ref:fig:axes}}).

By {{ref:burnside}}, $\frac{84+48+24}{12}=\frac{156}{12}=\boxed{13}$ bracelets. There are $14$ necklaces, so $14-13=1$ chiral pair: $110100$ and its mirror image $001011$ (read backwards, $001011$ is $110100$ reversed), which no rotation matches.`
    },
    "c-chiral": {
      kind: "checkpoint",
      answer: "117",
      q: String.raw`With $3$ colors and $7$ beads there are $315$ necklaces and $198$ bracelets. How many chiral pairs are there?`,
      solution: String.raw`Each bracelet is one necklace (if it equals its mirror image) or two (a chiral pair), so the chiral pairs number $315-198=\boxed{117}$.`
    },
    "p-pumac09": {
      kind: "practice",
      slug: "2009-pumac-division-a-combinatorics-8",
      answer: "198",
      solution: String.raw`By {{ref:rings}}, the identity fixes $3^7$ colorings and each of the $6$ other rotations (one cycle, since $7$ is prime) fixes $3$. By {{ref:reflect}}, each of the $7$ reflections fixes one bead and swaps $3$ pairs: $3^4$ colorings. By {{ref:burnside}},
$$\frac{2{,}187+6\cdot3+7\cdot81}{14}=\frac{2{,}772}{14}=\boxed{198}.$$`
    },
    "p-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-8",
      answer: "336",
      solution: String.raw`The symmetries of the large triangle fix the center triangle and permute the three corner triangles in all $6$ ways. So a large triangle is a color for the center ($6$ ways) and a multiset of $3$ colors for the corners: $\binom{6+2}3=56$, by stars and bars. The total is $6\cdot56=\boxed{336}$. By {{ref:burnside}}: $\frac{6^4+3\cdot6^3+2\cdot6^2}6=\frac{1296+648+72}6=336$.`
    },
    "p-chmmc10": {
      kind: "practice",
      slug: "2010-chmmc-winter-individual-10",
      answer: "102",
      solution: String.raw`The square has $8$ symmetries. On the $9$ cells, the identity has $9$ cycles; the quarter turns $3$ (the center and two cycles of $4$); the half turn $5$; each of the $4$ reflections $6$ (three cells on the axis and three pairs). By {{ref:burnside}},
$$\begin{aligned}\frac{2^9+2\cdot2^3+2^5+4\cdot2^6}8&=\frac{512+16+32+256}8\\&=\boxed{102}.\end{aligned}$$

{{ref:fig:chmmc10}} shows the cycles of three of the symmetries.

{{fig:chmmc10}}`
    },
    "e-cube3": {
      kind: "example",
      title: "Faces in three colors",
      answer: "57",
      problem: String.raw`In how many ways can the faces of a cube be colored with $3$ colors (not all need be used), up to rotation?`,
      solution: String.raw`By {{ref:cube}} and the face cycles listed after it, the fixed counts are: identity $3^6=729$; $6$ quarter turns, $3$ cycles, $27$ each; $3$ face half turns, $4$ cycles, $81$ each; $8$ vertex turns, $2$ cycles, $9$ each; $6$ edge half turns, $3$ cycles, $27$ each. By {{ref:burnside}},
$$\frac{729+162+243+72+162}{24}=\frac{1{,}368}{24}=\boxed{57}.$$`
    },
    "c-vertex": {
      kind: "checkpoint",
      answer: "23",
      q: String.raw`In how many ways can the $8$ vertices of a cube be colored black or white, up to rotation?`,
      solution: String.raw`With the vertex cycles of each type: $\frac{2^8+6\cdot2^2+3\cdot2^4+8\cdot2^4+6\cdot2^4}{24}=\frac{256+24+48+128+96}{24}=\frac{552}{24}=\boxed{23}$. The face colorings of {{ref:e-cube3}} use different cycles for the same rotations.`
    },
    "p-lehigh11": {
      kind: "practice",
      slug: "2011-lehigh-math-contest-27",
      answer: "30",
      solution: String.raw`With six different colors, a rotation other than the identity moves some face to a face of another color, so it fixes no coloring. Every class has $24$ members ({{ref:orbstab}}), and the count is $\frac{6!}{24}=\boxed{30}$.`
    },
    "p-amc00": {
      kind: "practice",
      slug: "2000-amc-12-25",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`(E). The octahedron has as many rotations as the cube, $24$ (its faces correspond to the cube's vertices). With eight different colors no rotation but the identity fixes a coloring, so the count is $\frac{8!}{24}=\boxed{1680}$.`
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-fall-amc-10b-24",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`(A). The unit cubes sit at the $8$ vertices of the large cube, so use the vertex cycles. The identity fixes $\binom84=70$; each quarter turn (two $4$-cycles) $2$; each face half turn (four $2$-cycles) $\binom42=6$; each vertex turn (cycles $1,1,3,3$) $4$, since four whites are one fixed vertex and one $3$-cycle; each edge half turn $6$. By {{ref:burnside}}, $\frac{70+6\cdot2+3\cdot6+8\cdot4+6\cdot6}{24}=\frac{168}{24}=\boxed7$. {{ref:fig:amc21}} shows one of the constructions.

{{fig:amc21}}`
    },
    "p-pumac12": {
      kind: "practice",
      slug: "2012-pumac-division-a-combinatorics-6",
      answer: "120",
      solution: String.raw`The solid has $10$ rotations: $5$ about the axis through the two apexes, and $5$ half turns about axes in the plane of the pentagon, each swapping the two pyramids. The identity fixes $2^{10}$ colorings. A nonzero turn about the axis cycles the $5$ upper faces and the $5$ lower faces: $2^2$. A half turn swaps the faces in $5$ pairs, one upper with one lower: $2^5$. By {{ref:burnside}}, $\frac{1024+4\cdot4+5\cdot32}{10}=\frac{1200}{10}=\boxed{120}$. {{ref:fig:pyramids}} shows the two kinds of axes.

{{fig:pyramids}}`
    },
    "e-ring6": {
      kind: "example",
      title: "No two adjacent ones",
      answer: "5",
      problem: String.raw`Binary words on a ring of $6$ positions with no two adjacent $1$'s number $18$. How many are there up to rotation, and up to rotation and reflection?`,
      solution: String.raw`__The quotients.__ By {{ref:quotient}}, use the cycles of each rotation. The rotations by $1$ and $5$ have one cycle containing neighbors, so it has a loop and must be $0$: only the all-$0$ word, $1$ each. The rotations by $2$ and $4$ have the cycles $\{0,2,4\}$ and $\{1,3,5\}$, joined by an edge: at most one of them is $1$, $3$ each. The rotation by $3$ has the cycles $\{0,3\},\{1,4\},\{2,5\}$, which form a triangle ({{ref:fig:quotient}}): at most one is $1$, $4$ words.

__Rotations.__ $\frac{18+1+1+3+3+4}6=\frac{30}6=\boxed5$: the words $000000$, $100000$, $101000$, $100100$, $101010$ up to rotation.

__Reflections.__ Each of these five reads the same backwards up to rotation, so reflections merge nothing and there are still $5$ classes.`
    },
    "c-chiral9": {
      kind: "checkpoint",
      answer: "9",
      q: String.raw`On a ring of $9$ positions, the words with no two adjacent $1$'s fall into $10$ classes up to rotation. Each reflection fixes one position and swaps four pairs; its quotient graph is a path of five cycles with a loop at the far end. How many classes are there up to rotation and reflection?`,
      solution: String.raw`There are $76$ such words ({{ref:fig:c-chiral9}}). A reflection's quotient is the path (fixed bead)$-\{1,8\}-\{2,7\}-\{3,6\}-\{4,5\}$, and the loop at $\{4,5\}$ (positions $4$ and $5$ are neighbors) forces it to be $0$; the first four vertices form a path, with $8$ choices of no two adjacent $1$'s. So each of the $9$ reflections fixes $8$ words, and the rotations fix $10\cdot9=90$ words in total. By {{ref:burnside}}, $\frac{90+72}{18}=\boxed9$. One chiral pair appears at this length: $101001000$ and its mirror image.

{{fig:c-chiral9}}`
    },
    "e-proper6": {
      kind: "example",
      title: "Three colors, no equal neighbors",
      answer: "14",
      problem: String.raw`How many ways are there to color a ring of $6$ beads with $3$ colors so that neighbors differ, up to rotation?`,
      solution: String.raw`__Labeled colorings.__ The proper colorings of a cycle of length $m$ with $3$ colors number $2^m+2(-1)^m$ (C3.5.4 with $a=0$, $b=1$): $66$ for $m=6$.

__Fixed counts.__ By {{ref:quotient}}: the rotations by $1$ and $5$ have a single cycle with a loop, so they fix $0$. The rotations by $2$ and $4$ have two cycles joined by an edge: $3\cdot2=6$ each. The rotation by $3$ has three cycles forming a triangle: $3\cdot2\cdot1=6$.

The average is $\frac{66+0+6+6+6+0}6=\frac{84}6=\boxed{14}$.`
    },
    "e-octa": {
      kind: "example",
      slug: "2014-pumac-division-a-combinatorics-3",
      answer: "15",
      solution: String.raw`__Coordinates.__ Label the $8$ faces of the octahedron by the sign vectors $(\pm1,\pm1,\pm1)$ (the octant each face lies in). Two faces share an edge exactly when their vectors differ in one sign, so the adjacency is that of the cube's vertices, and the $24$ rotations act as on those vertices.

__Labeled colorings.__ Faces with an even number of minus signs are adjacent only to faces with an odd number, and each odd face is adjacent to the three even faces other than its opposite. Color the even faces first. If they use one color ($3$ ways), each odd face has $2$ choices: $48$. If they use two colors, an odd face has $2$ choices when the three even faces it touches share a color and $1$ otherwise: the $24$ even colorings split $3+1$ give $2$ each and the $18$ split $2+2$ give $1$, so $66$. If they use three colors, some odd face touches all three: $0$. In all $114$.

__Fixed counts.__ The rotations are named as for the cube, whose vertices the faces stand for. By {{ref:quotient}}: a quarter turn's two $4$-cycles each contain adjacent faces, so it fixes $0$. A face half turn has four $2$-cycles forming a $4$-cycle in the quotient: $2^4+2=18$. A vertex turn fixes two faces and has two $3$-cycles; the quotient is a path of four: $3\cdot2^3=24$. An edge half turn swaps two adjacent faces: $0$.

The average is $\frac{114+3\cdot18+8\cdot24}{24}=\frac{360}{24}=\boxed{15}$. {{ref:fig:octa}} shows why the octahedron's faces behave like a cube's vertices.

{{fig:octa}}`
    },
    "p-indep9": {
      kind: "practice",
      answer: "20",
      problem: String.raw`Some cells of a $3\times3$ grid are marked, possibly none, so that no two marked cells share a side. Two markings are considered the same if a rotation or reflection of the grid takes one to the other. How many different markings are there?`,
      solution: String.raw`Use {{ref:burnside}} with the $8$ symmetries of the square, and {{ref:quotient}} for each kind. A cycle of cells is marked as a whole, and two adjacent cycles cannot both be marked ({{ref:fig:p-indep9}}).

{{fig:p-indep9}}

- __The identity.__ Choose the middle row first. A row has $5$ possible markings: none, one of three single cells, or both ends. The number of rows that can stand beside the middle row is $5$ if it is empty, $3$ if one end is marked, $4$ if the center is marked, and $2$ if both ends are. The rows on the two sides are independent: $5^2+3^2+3^2+4^2+2^2=63$.
- __The two quarter turns.__ The cycles are the corners $k$, the side cells $s$ and the center $c$, and $s$ is adjacent to both others. Either $s$ alone is marked, or any subset of $\{k,c\}$: $1+4=5$.
- __The half turn.__ There are two cycles of corners, two of side cells, and the center. Each cycle of side cells is adjacent to the center and to both cycles of corners. With no side cell there are $2^3=8$ markings, and with side cells $2^2-1=3$: together $11$.
- __The two reflections in a middle line.__ The quotient is a $3\times2$ grid. A row of two cells is empty, left or right. A middle row that is empty allows $3$ markings on each side, and the others allow $2$: $3^2+2^2+2^2=17$.
- __The two reflections in a diagonal.__ The cells $t$, $c$, $r$ on the diagonal and the cycle $k$ of the other two corners are not adjacent to each other. The side cells form two cycles $p$ and $q$. $p$ is adjacent to $t$, $c$, $k$, and $q$ is adjacent to $c$, $r$, $k$. With neither $p$ nor $q$ there are $2^4=16$ markings. With $p$ alone only $r$ is free, which gives $2$, and $q$ alone gives $2$. With both there is $1$: together $21$.

The number of different markings is
$$\frac{63+2\cdot5+11+2\cdot17+2\cdot21}8=\frac{160}8=\boxed{20}.$$`
    },
    "p-amc25": {
      kind: "practice",
      slug: "2025-amc-10b-21",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Changing red to blue, blue to yellow and yellow to red keeps the condition. A symmetry of the square fixes the center, so we count the classes with a red center and multiply by $3$.

__What is forced.__ Name the outer squares by compass directions. The red center needs a blue neighbor. Turn the grid so that N is blue. It needs a yellow neighbor, which must be a corner, and by a reflection we may take NW. That yellow corner needs a red neighbor, and N is blue, so W is red. Now W needs a blue neighbor. The center is red and NW is yellow, so SW is blue. Finally SW needs a yellow neighbor, and W is red, so S is yellow.

__What is left.__ The squares NE, E and SE remain. The conditions on them, and on E's own neighbors, allow the following:

- E yellow: SE must be blue, and NE is red or blue.
- E red: E needs a blue neighbor. NE would need a yellow E to be blue, so SE is blue. Then NE is red or yellow.
- E blue: E needs a yellow corner beside it, but a yellow NE or SE would need a red neighbor and has none.

__No class is counted twice.__ The four results can be turned into each other only by a symmetry that takes a blue edge square with a yellow corner beside it to another such pair. In the first three there is only one such pair, N with NW. In the fourth, with NE yellow and E red, the pair N with NE is the only other one, and the reflection that exchanges the two pairs leaves the coloring unchanged. So there are $4$ classes with a red center, and $3\cdot4=\boxed{12}$ in all, choice (C).`
    },
    "p-proper6": {
      kind: "practice",
      title: "Four colors on a ring of six",
      answer: "130",
      problem: String.raw`How many ways are there to color a ring of $6$ beads with $4$ colors so that neighbors differ, up to rotation?`,
      solution: String.raw`The proper colorings of a cycle of length $m$ with $4$ colors number $3^m+3(-1)^m$: $732$ for $m=6$. By {{ref:quotient}}, the rotations by $1$ and $5$ fix $0$; by $2$ and $4$, an edge: $4\cdot3=12$ each; by $3$, a triangle: $4\cdot3\cdot2=24$. The count is $\frac{732+24+24}6=\boxed{130}$.`
    },
    "r-neck4": {
      kind: "practice",
      title: "Four beads, three colors",
      answer: "24",
      problem: String.raw`How many necklaces of $4$ beads can be made with $3$ colors, up to rotation?`,
      solution: String.raw`By {{ref:rings}}: $\frac{3^4+3+3^2+3}4=\frac{96}4=\boxed{24}$.`
    },
    "r-bracelet5": {
      kind: "practice",
      title: "Five beads, turned over",
      answer: "39",
      problem: String.raw`How many bracelets of $5$ beads can be made with $3$ colors, up to rotation and reflection?`,
      solution: String.raw`The rotations fix $3^5+4\cdot3=255$ colorings in total, and each of the $5$ reflections fixes one bead and swaps two pairs: $3^3=27$. So $\frac{255+135}{10}=\boxed{39}$.`
    },
    "r-cube2": {
      kind: "practice",
      title: "Faces in two colors",
      answer: "10",
      problem: String.raw`In how many ways can the faces of a cube be colored black or white, up to rotation?`,
      solution: String.raw`With the face cycles: $\frac{2^6+6\cdot2^3+3\cdot2^4+8\cdot2^2+6\cdot2^3}{24}=\frac{64+48+48+32+48}{24}=\boxed{10}$. Directly: by the number of black faces $0,\dots,6$ there are $1,1,2,2,2,1,1$ classes (two black faces are adjacent or opposite; three meet at a corner or form a strip).`
    },
    "r-amc20": {
      kind: "practice",
      slug: "2020-amc-12b-20",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`(D). Two independent random colorings look alike when they lie in the same class, so the probability is $\frac{\sum|O|^2}{64^2}$ over the classes $O$. By {{ref:r-cube2}}'s list, the class sizes are $1,6,12,3,8,12,12,3,6,1$ (for $0$ to $6$ black faces, two classes each for $2,3,4$). Then $\sum|O|^2=1+36+144+9+64+144+144+9+36+1=588$, and $\frac{588}{4096}=\boxed{\frac{147}{1024}}$. The classes are not equally likely, which is why their number, $10$, is not the denominator.`
    },
    "r-eight": {
      kind: "practice",
      title: "Two black beads of eight",
      answer: "4",
      problem: String.raw`How many necklaces of $8$ beads, $2$ black and $6$ white, are there, up to rotation?`,
      solution: String.raw`By {{ref:rings}}, two black beads fill whole cycles only for the identity ($\binom82=28$) and the rotation by $4$ (four cycles of $2$: $\binom41=4$) ({{ref:fig:r-eight}}). So $\frac{28+4}8=\boxed4$: the black beads are $1$, $2$, $3$ or $4$ steps apart.

{{fig:r-eight}}`
    },
    "r-three": {
      kind: "practice",
      title: "Three black beads of six, turned over",
      answer: "3",
      problem: String.raw`How many bracelets of $6$ beads, $3$ black and $3$ white, are there, up to rotation and reflection?`,
      solution: String.raw`Rotations: the identity fixes $\binom63=20$, the rotations by $2$ and $4$ (two cycles of $3$) fix $2$ each, and the others fix none, since $3$ black beads cannot fill cycles of length $2$ or $6$ ({{ref:fig:r-three}}). Reflections: an axis through two beads fixes $2\cdot2=4$ (one fixed bead and one pair), and an axis between beads fixes none. By {{ref:burnside}}, $\frac{24+3\cdot4}{12}=\boxed3$. The $4$ necklaces become $3$ bracelets, because $110100$ and its mirror image form a chiral pair.

{{fig:r-three}}`
    },
    "h-venn": {
      kind: "practice",
      slug: "2018-pumac-division-a-combinatorics-5",
      answer: "1248",
      hints: [String.raw`The symmetries of the diagram permute the three circles in all $6$ ways. Which regions does each one fix, and does it preserve the condition that every color is used?`],
      solution: String.raw`__The group.__ The rotations and reflections of the symmetric three-circle diagram ({{ref:fig:venn}}) permute the circles $A,B,C$ in all $6$ ways, and a region is named by the set of circles containing it. The outside region and the center are fixed by every symmetry. "Each color is used at least once" is preserved by every symmetry, so {{ref:burnside}} applies to the colorings that use all three colors.

__Fixed counts.__ A coloring fixed by $g$ is a coloring of the cycles of $g$ on the $8$ regions, and it uses all three colors exactly when the cycle coloring does, so the count is $3^c-3\cdot2^c+3$ for $c$ cycles. The identity has $8$ cycles: $5{,}796$. A swap of two circles, say $A$ and $B$, fixes $\varnothing$, $C$, $AB$, $ABC$ and swaps $A$ with $B$ and $AC$ with $BC$: $6$ cycles, $540$. A rotation of the circles fixes $\varnothing$ and $ABC$ and has two $3$-cycles: $4$ cycles, $36$.

The average is $\frac{5{,}796+3\cdot540+2\cdot36}6=\frac{7{,}488}6=\boxed{1{,}248}$.

{{fig:venn}}`
    },
    "h-cube4": {
      kind: "practice",
      title: "Four colors on the cube",
      answer: "10",
      hints: [String.raw`For each type of rotation, what are the cycles on the faces? Does a cycle contain two adjacent faces? If not, what is the quotient graph?`],
      problem: String.raw`In how many ways can the faces of a cube be colored with $4$ colors so that faces sharing an edge have different colors, up to rotation?`,
      solution: String.raw`__Labeled colorings.__ Faces from different pairs of opposite faces are adjacent, so the three pairs use disjoint sets of colors. With $4$ colors, either every pair is one color ($4\cdot3\cdot2=24$ colorings) or exactly one pair uses two colors and the other two pairs one color each ($3$ choices of the pair, $4\cdot3$ for its two faces, $2$ for the others: $72$). In all $96$.

__Fixed counts.__ By {{ref:quotient}}: a quarter turn's $4$-cycle of side faces contains neighbors, so $0$; a vertex turn's $3$-cycles contain neighbors, so $0$; an edge half turn swaps two adjacent faces, so $0$. A face half turn swaps opposite side faces in two pairs $X$, $Y$ and fixes top $T$ and bottom $U$; the quotient has edges $XY$, $XT$, $XU$, $YT$, $YU$ but not $TU$: $4\cdot3$ for $X,Y$, then $2$ each for $T$ and $U$, $48$.

The average is $\frac{96+3\cdot48}{24}=\frac{240}{24}=\boxed{10}$. {{ref:fig:quot4}} is this quotient graph.

{{fig:quot4}}`
    },
    "h-smt23": {
      kind: "practice",
      slug: "2023-smt-discrete-10",
      answer: "405",
      hints: [String.raw`The die has $12$ rotations: $6$ about the long axis and $6$ half turns that swap the two pyramids. Adjacent faces on different pyramids may share a color. What does each rotation's quotient look like?`],
      solution: String.raw`__Labeled colorings.__ Each pyramid's six faces form a ring in which neighbors differ, and the two rings are independent: $(2^6+2)^2=66^2=4356$, as in {{ref:e-proper6}}.

__Fixed counts.__ By {{ref:quotient}}, ring by ring: the turns by $60^\circ$ and $300^\circ$ fix $0$ (a loop); the turns by $120^\circ$ and $240^\circ$ fix $6^2=36$ each (an edge on each ring); the turn by $180^\circ$ fixes $6^2=36$ (a triangle on each ring). A half turn swapping the pyramids pairs each upper face with a lower face. Faces on different pyramids are never restricted, even when they share an edge, so a fixed coloring is any proper coloring of the upper ring with the lower ring as its image: $66$ each.

The average is $\frac{4356+2\cdot36+36+6\cdot66}{12}=\frac{4860}{12}=\boxed{405}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-neck4", "r-bracelet5", "r-eight", "r-three", "r-cube2", "r-amc20"] },
  challenge: { title: "Challenge Problems", items: ["h-venn", "h-cube4", "h-smt23"] },
  marks: { hard: ["p-cmimc19", "h-smt23"] }
};
