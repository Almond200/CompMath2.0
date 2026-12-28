// New curriculum, Combinatorics & Probability II, Chapter C2.3: Bijections, Double Counting and Binomial Structure (combinatorics-2/C2.3).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.3.md (batch plan:
// curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/c2_03.py; the figures by figures/c2_03.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.3"] = {
  title: "Bijections, Double Counting and Binomial Structure",
  opening: {
    body: String.raw`Some sets are hard to count directly but easy to match, one for one, with a set that is easy to count. Try one.

{{item:open-gap}}

A list of all thirty-five is possible, but there is a faster way. If $a<b<c<d$ have no two consecutive, then $a<b-1<c-2<d-3$ are four different numbers from $1$ to $7$. In the other direction, any four numbers $p<q<r<s$ from $1$ to $7$ give back $p<q+1<r+2<s+3$ with gaps of at least $2$. The two rules undo each other, so the two sets have the same size, $\binom74=35$. Nothing was listed.

This chapter is about two such moves. Section C2.3.1 makes the matching precise: a __bijection__, shown by writing down a map and its inverse. Section C2.3.2 counts one collection of pairs in two ways. The next three sections use both ideas on binomial coefficients and symmetry. Section C2.3.3 proves Vandermonde's identity by choosing a committee from two groups. Section C2.3.4 counts patterns up to rotation, and shows why dividing by the number of rotations can go wrong. Section C2.3.5 marks one member of a set and counts pairs. Section C2.3.6 follows a permutation around its cycles.

### What you need

- Permutations, combinations and $\binom nk$ as the number of $k$-element subsets (C1.2).
- Gaps between chosen objects and stars and bars (C1.3.1, C1.3.3); Pascal's rule and the binomial theorem (C1.4).
- Mappings, one-to-one and onto (A2.1.5); composition and inverse functions (A2.8).
- The least common multiple (N1.3).`
  },
  sections: {
    "C2.3.1": {
      body: String.raw`:::definition def-bij | Bijection | ; bijection; one-to-one correspondence
A __bijection__ from a set $A$ to a set $B$ is a mapping $f:A\to B$ such that every element of $B$ is the image of exactly one element of $A$.
:::

Two finite sets joined by a bijection have the same number of elements, since $f$ pairs them off. To show that a map is a bijection, the clearest way is to write down the map that undoes it.

:::theorem thm-inverse | Two maps that undo each other | the inverse-map test
Let $f:A\to B$ and $g:B\to A$ satisfy $g(f(a))=a$ for every $a\in A$ and $f(g(b))=b$ for every $b\in B$. Then $f$ is a bijection, and $|A|=|B|$.
:::

__Proof.__ If $f(a)=f(a')$, then $a=g(f(a))=g(f(a'))=a'$, so different elements of $A$ have different images. Every $b\in B$ is an image, namely of $g(b)$. So each $b$ is the image of exactly one element. $\square$

Both conditions are needed. The first alone shows that $f$ never merges two elements, but $B$ might contain elements that $f$ never reaches. A count by bijection is complete only when both maps are described and both compositions are checked.

The opening's matching works for any $n$ and $k$. Section C1.3.1 counted these sets by placing the chosen numbers in the gaps; here the two maps are explicit.

:::theorem thm-shift | Subsets with no two consecutive elements | ; the shift bijection
The $k$-element subsets of $\{1,\dots,n\}$ with no two consecutive elements are in bijection with all $k$-element subsets of $\{1,\dots,n-k+1\}$. There are $\binom{n-k+1}k$ of them.
:::

__Proof.__ For $a_1<a_2<\dots<a_k$ with $a_{i+1}\ge a_i+2$, let $f$ give $b_i=a_i-(i-1)$. Then $b_{i+1}-b_i=a_{i+1}-a_i-1\ge1$, so the $b_i$ increase, and $1\le b_1$, $b_k=a_k-k+1\le n-k+1$. For $b_1<\dots<b_k$ in $\{1,\dots,n-k+1\}$, let $g$ give $a_i=b_i+(i-1)$. Then $a_{i+1}-a_i=b_{i+1}-b_i+1\ge2$ and $a_k\le n$. The maps subtract and add the same numbers, so each undoes the other, and {{ref:thm-inverse}} applies. $\square$

The same shift with the signs reversed turns repetition into distinctness.

{{item:c-msets}}

In general, adding $0,1,\dots,k-1$ to the entries of $a_1\le a_2\le\dots\le a_k$ matches the $k$-element multisets from $\{1,\dots,n\}$ with the $k$-element subsets of $\{1,\dots,n+k-1\}$. This gives the stars-and-bars count $\binom{n+k-1}k$ of Section C1.3.3 a second time.

A bijection often hides inside a strange-looking count. The first step is to say what is being counted.

{{item:ex-hmmt06}}

Geometric objects are often determined by a set of points, and then they are counted as subsets.

{{item:ex-aime89}}

The inverse map is where the work is when the forward map is obvious. In the next Example, the inverse map is shown in {{ref:fig:hexagon}}.

{{item:ex-amc10}}

{{fig:hexagon}}

### Practice

{{item:p-amc22}}

{{item:p-ahsme94}}

{{item:p-amc12}}

{{item:p-aime01}}

{{item:p-aime11}}`
    },
    "C2.3.2": {
      body: String.raw`The second way to avoid a direct count is to count one collection twice. Suppose every pair in some collection joins an element of a set $A$ to an element of a set $B$: a student and a club the student belongs to, a line and a point on it. The collection can be counted from either side.

:::theorem thm-double | Double counting | ; double counting
Let $R$ be a set of pairs $(a,b)$ with $a\in A$ and $b\in B$. For $a\in A$ let $r(a)$ be the number of pairs in $R$ whose first entry is $a$, and for $b\in B$ let $c(b)$ be the number whose second entry is $b$. Then
$$\sum_{a\in A}r(a)=|R|=\sum_{b\in B}c(b).$$
:::

__Proof.__ Make a table with a row for each $a$ and a column for each $b$, and put a $1$ where $(a,b)\in R$ and a $0$ elsewhere. The row sums are the $r(a)$, the column sums are the $c(b)$, and both add up to the number of $1$s, which is $|R|$. $\square$

The most common case is uniform: if every $a$ is in exactly $r$ pairs and every $b$ in exactly $c$ pairs, then $r\,|A|=c\,|B|$.

{{item:c-clubs}}

One case deserves a name. In a group of people, count the pairs (person, handshake that person took part in). Each handshake has two people, so the numbers of handshakes made by each person add up to twice the number of handshakes. In particular, the number of people who shook an odd number of hands is even. Chapter C2.11 states this in the language of graphs.

The skill is choosing what to count. Look for two kinds of object and a relation between them whose total is known from one side.

{{item:ex-hmmt04}}

The double count can give an answer even when the individual unknowns are not determined.

{{item:ex-hmmt03}}

Sometimes the pairs counted are pairs of objects of the same kind.

{{item:ex-aime23}}

### Practice

{{item:p-amc23}}

{{item:p-umd12}}

{{item:p-ahsme99}}

{{item:p-umd05}}

{{item:p-aime16}}`
    },
    "C2.3.3": {
      body: String.raw`Double counting proves identities as well as answers: count one set in two ways, and the two expressions are equal. The first identity of this kind is Vandermonde's.

:::theorem thm-vand | Vandermonde's identity | Vandermonde's identity
For nonnegative integers $m$, $n$ and $r$,
$$\sum_{k=0}^{r}\binom mk\binom n{r-k}=\binom{m+n}r,$$
where $\binom nj=0$ when $j>n$.
:::

__Proof.__ Count the committees of $r$ people chosen from $m$ men and $n$ women. Directly there are $\binom{m+n}r$. Sorted by the number $k$ of men, there are $\binom mk$ ways to choose the men and $\binom n{r-k}$ to choose the women. Every committee has exactly one value of $k$, so the sum counts each committee once. $\square$

The sum is a __convolution__: the lower indices add up to the same number $r$ in every term. Using $\binom nj=\binom n{n-j}$ often puts a sum into this form.

:::corollary cor-squares | Sum of squares of a row | the sum of squares of a row
For $n\ge0$, $\displaystyle\sum_{k=0}^{n}\binom nk^2=\binom{2n}n$.
:::

__Proof.__ Write $\binom nk^2=\binom nk\binom n{n-k}$ and apply {{ref:thm-vand}} with $m=n$ and $r=n$. $\square$

{{item:c-vand}}

The signal is a sum of products of two binomial coefficients. Make the lower indices add up to a constant, by replacing a coefficient with its complement if necessary. Then read the sum as one committee.

{{item:ex-amc04}}

{{item:ex-smt12}}

The rewriting $\binom nj=\binom n{n-j}$ also has a meaning, and saying it aloud gives a bijection.

{{item:ex-aime20}}

### Practice

{{item:p-mmaths14}}

{{item:p-amc03}}

{{item:p-amc21}}

{{item:p-hmmt07}}`
    },
    "C2.3.4": {
      body: String.raw`Color two corners of a square black and two white. There are $\binom42=6$ colorings. Two colorings that differ by a rotation of the square look the same, and it is natural to ask how many different patterns there are.

{{item:c-square}}

The square has $4$ rotations, but $6/4$ is not even a whole number. The patterns are the __classes__: two colorings are in the same class when a rotation turns one into the other. Dividing by the number of rotations assumes that every class has $4$ members.

{{item:c-small}}

When is the division right? Call a set of motions of a figure a __group__ when it contains the identity and the inverse of each of its motions, and the composite of any two of its motions. The rotations of a square are a group, and so are its rotations and reflections together.

:::theorem thm-classes | Classes when nothing is fixed | ; equal classes
Let $G$ be a finite group of motions acting on a set $X$ of configurations. If no motion other than the identity fixes any configuration, then every class has exactly $|G|$ members, and the number of classes is $|X|/|G|$.
:::

__Proof.__ The class of $x$ is the set of all $g(x)$ with $g\in G$; it is a class because $G$ contains the identity, the inverses and the composites. The map $g\mapsto g(x)$ from $G$ onto this class is one-to-one: if $g(x)=h(x)$, then $h^{-1}(g(x))=x$, so the motion $h^{-1}g$ fixes $x$, and it must be the identity, so $g=h$. So the class has $|G|$ members. The classes do not overlap and they cover $X$, so there are $|X|/|G|$ of them. $\square$

When some configurations are fixed by a motion other than the identity, their classes are smaller. Then separate the symmetric configurations, count their classes on their own, and divide only the rest. When the symmetric ones are hard to pick out, sort the configurations by type and count the classes of each type by hand. The general rule, that a class has $|G|$ divided by the number of motions fixing one of its members, and Burnside's lemma, which counts classes by counting fixed configurations, are in Volume III.

{{item:ex-pumac13}}

With reflections as well as rotations, the casework is by the shape of the configuration.

{{item:ex-aime96}}

{{item:ex-ajhsme90}}

### Practice

{{item:p-hmmt00}}

{{item:p-amc18}}

{{item:p-amc07b}}`
    },
    "C2.3.5": {
      body: String.raw`A committee with a chair can be chosen in two orders: first the committee and then its chair, or first the chair and then the rest. Counting both ways gives an identity.

:::theorem thm-chair | The committee–chair identity | the committee–chair identity
For $1\le k\le n$, $\displaystyle k\binom nk=n\binom{n-1}{k-1}$.
:::

__Proof.__ Count the $k$-person committees from $n$ people with one member marked as chair. Choosing the committee and then its chair gives $\binom nk\cdot k$. Choosing the chair from all $n$ people and then the other $k-1$ members from the remaining $n-1$ gives $n\binom{n-1}{k-1}$. $\square$

:::corollary cor-ksum | Total size of all subsets | ; the total size of all subsets
For $n\ge1$, $\displaystyle\sum_{k=0}^{n}k\binom nk=n\,2^{n-1}$.
:::

__Proof.__ The left side counts pairs $(S,x)$ with $S\subseteq\{1,\dots,n\}$ and $x\in S$, sorted by the size $k$ of $S$. Sorted by $x$ instead, there are $n$ choices of $x$, and then $S$ is $x$ together with any of the $2^{n-1}$ subsets of the other $n-1$ elements. $\square$

As a check, {{ref:thm-chair}} gives the same sum term by term: $\sum_{k\ge1}k\binom nk=\sum_{k\ge1}n\binom{n-1}{k-1}=n\,2^{n-1}$, since row $n-1$ of Pascal's triangle adds to $2^{n-1}$ (C1.4).

{{item:c-mark}}

Marking two members works the same way. Counting committees with a chair and a different secretary gives $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$, so $\sum k(k-1)\binom nk=n(n-1)2^{n-2}$.

### A feature that occurs more than once

The same move totals any feature over a family of objects. To add up a feature over all objects, count the pairs (object, occurrence of the feature in it), and sort them by the occurrence instead of by the object. Each possible occurrence is then counted once for every object that contains it.

{{item:ex-hmmt99}}

{{item:ex-inter}}

### Practice

{{item:p-ksq}}

{{item:p-lehigh03}}

{{item:p-max}}`
    },
    "C2.3.6": {
      body: String.raw`A __permutation__ of $\{1,\dots,n\}$ is a bijection $\sigma$ from the set to itself (A2.1.5). Applying it repeatedly gives the composites $\sigma^2=\sigma\circ\sigma$, $\sigma^3$, and so on (A2.8). Shuffling a deck the same way again and again is such a repetition. A permutation is often written by listing $\sigma(1),\sigma(2),\dots,\sigma(n)$.

Follow one number. Starting from $1$, the numbers $1,\sigma(1),\sigma^2(1),\dots$ cannot all be different, so some value repeats. The first repeated value is $1$ itself: if $\sigma^i(1)=\sigma^j(1)$ with $0<i<j$, then $\sigma^{i-1}(1)=\sigma^{j-1}(1)$, since $\sigma$ is one-to-one, which is an earlier repeat. So the path returns to $1$ and closes into a __cycle__, written $(1\ \sigma(1)\ \cdots\ \sigma^{L-1}(1))$, of some length $L$. Then start again from a number not yet visited.

{{fig:cycles}}

For example, the permutation $2,3,1,5,4,7,8,9,6$ of {{ref:fig:cycles}} sends $1\to2\to3\to1$, $4\to5\to4$ and $6\to7\to8\to9\to6$. It is written $(1\,2\,3)(4\,5)(6\,7\,8\,9)$. A fixed point is a cycle of length $1$.

:::theorem thm-cycles | Cycle decomposition | cycle decomposition
Every permutation of a finite set splits the set into disjoint cycles. The cycles are determined by the permutation; only the order in which they are written and the starting point of each can change.
:::

__Proof.__ The cycle through $i$ is the set of numbers $i,\sigma(i),\sigma^2(i),\dots$, which returns to $i$ as shown above. If $j$ lies in the cycle through $i$, then following $\sigma$ from $j$ runs through the same cycle, so the cycle through $j$ is the cycle through $i$. So two cycles are equal or disjoint, and every number lies in one. The cycle through $i$ is forced, one entry after another, by $\sigma$. $\square$

:::theorem thm-order | Order of a permutation | ; the order of a permutation
The least $k\ge1$ with $\sigma^k$ equal to the identity is the least common multiple of the lengths of the cycles of $\sigma$.
:::

__Proof.__ On a cycle of length $L$, $\sigma$ moves each number one place around the cycle, so $\sigma^k$ moves it $k$ places. It returns every number of the cycle to its place exactly when $L\mid k$. So $\sigma^k$ is the identity exactly when every cycle length divides $k$. The least such $k$ is the least common multiple. $\square$

{{item:c-order}}

### Counting by cycle type

The __cycle type__ of a permutation lists how many cycles it has of each length.

:::theorem thm-type | Permutations of a given cycle type | ; the cycle-type count
If $m_j$ is the number of cycles of length $j$, with $\sum jm_j=n$, then the number of permutations of $\{1,\dots,n\}$ of that type is
$$\frac{n!}{\prod_j j^{m_j}\,m_j!}.$$
:::

__Proof.__ Write the $n$ numbers in a row in any of the $n!$ orders. Then cut the row into brackets of the given lengths, the shortest first, and read each bracket as a cycle. Every permutation of the type arises. A given permutation arises from exactly $\prod j^{m_j}m_j!$ rows: each cycle of length $j$ can be written starting from any of its $j$ entries, and the $m_j$ cycles of length $j$ can fill their $m_j$ brackets in any order. Every permutation is counted the same number of times, so the overcount can be divided out. $\square$

{{item:c-type}}

A permutation with $\sigma^2$ equal to the identity is an __involution__. By {{ref:thm-order}}, its cycles have length $1$ or $2$, so it is a set of disjoint swaps. With $t$ swaps there are $\frac{n!}{2^t\,t!\,(n-2t)!}$ of them.

{{item:ex-pumac22}}

{{item:ex-hmmt21}}

### Practice

{{item:p-cube}}

{{item:p-smt14}}

{{item:p-hmmt15}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A set can be counted through another of the same size. A bijection is shown by giving a map and the map that undoes it, and checking both compositions. Examples are the shift between subsets with gaps and all subsets, and between multisets and subsets. A collection of pairs can be counted from either side, which gives totals, equations and identities: Vandermonde's convolution and $\sum\binom nk^2=\binom{2n}n$. Marking a member gives $k\binom nk=n\binom{n-1}{k-1}$, $\sum k\binom nk=n2^{n-1}$, and the way to total a feature over a family. Classes under a group of motions all have $|G|$ members only when no configuration is fixed by a motion other than the identity; otherwise the symmetric ones are counted separately. A permutation splits into disjoint cycles. Its order is the lcm of the cycle lengths, and a cycle type is counted by $n!/\prod j^{m_j}m_j!$.

### Signals to look for

- A set that is awkward to list but determined by a simpler choice: gaps, nondecreasing entries, points on a circle, rows and columns. Write the forward and inverse maps.
- A condition and its opposite with no reason to prefer one: look for an involution that swaps them (complement, reversal, toggling one element), then count the fixed or equal cases.
- Two kinds of object and an incidence whose total is known from one side: double count, usually as $r|A|=c|B|$.
- A sum of products of binomial coefficients: make the lower indices add to a constant, then read Vandermonde.
- A factor $k$ next to $\binom nk$, or a total of a feature over all subsets: mark a member.
- "Up to rotation" or "indistinguishable": divide only if nothing is symmetric; otherwise split off the symmetric configurations.
- Repeating the same shuffle, $f(f(f(x)))=x$, "returns to the start": cycles and the lcm of their lengths.

### Where this goes next

Chapter C2.4 changes the question from "how many?" to "must one exist?". Section C2.5.4 and Chapter C2.7 count lattice paths, where the reflection map is the key bijection. Chapter C2.8 proves identities again with generating functions. Burnside's lemma, which turns the casework of Section C2.3.4 into a formula, is in Volume III.

### Reference cards

- [[bijection-method]] Counting one set by matching it with a set that is easier to count.
- [[gap-method]] Choosing objects with no two adjacent by placing them in gaps.
- [[double-counting]] Counting one collection of incidences in two ways.
- [[vandermonde]] Choosing from two groups and summing over the split.
- [[committee-chair]] Choosing a committee and its chair in two orders.
- [[uniform-overcount]] Dividing by the number of times each object is counted.
- [[figure-symmetries]] The rotations and reflections of a figure, and counting up to them.`
  },
  items: {
    "open-gap": {
      kind: "checkpoint",
      q: String.raw`How many $4$-element subsets of $\{1,2,\dots,10\}$ contain no two consecutive numbers?`,
      answer: "35",
      solution: String.raw`Subtract $0,1,2,3$ from the four numbers in increasing order: $a<b<c<d$ with gaps at least $2$ becomes $a<b-1<c-2<d-3$, four different numbers from $1$ to $7$, and adding back reverses it. So the count is $\binom74=35$.`
    },
    "c-msets": {
      kind: "checkpoint",
      q: String.raw`A student maps each triple $(a,b,c)$ with $1\le a\le b\le c\le5$ to the set $\{a,\ b+1,\ c+2\}$. Onto which collection of sets is this map a bijection?`,
      choices: [String.raw`The $3$-element subsets of $\{1,\dots,5\}$`, String.raw`The $3$-element subsets of $\{1,\dots,7\}$`, String.raw`The $3$-element subsets of $\{1,\dots,8\}$`, String.raw`The triples $(a,b,c)$ with $a<b<c$ from $\{1,\dots,5\}$`],
      answer: "B",
      solution: String.raw`From $a\le b\le c$ we get $a<b+1<c+2$, so the image has three different elements, the largest at most $5+2=7$. Every $3$-element subset $\{p<q<r\}$ of $\{1,\dots,7\}$ comes back from $(p,\,q-1,\,r-2)$, which satisfies $1\le p\le q-1\le r-2\le5$. The two maps undo each other, so the triples are counted by $\binom73=35$.`
    },
    "ex-hmmt06": {
      kind: "example", slug: "2006-hmmt-february-combinatorics-2",
      title: "A nested sum that counts sequences",
      solution: String.raw`Each term $1$ of the sum corresponds to one choice of the indices, so the sum counts the sequences of integers with
$$0\le n_0\le n_1\le\cdots\le n_{60}\le2.$$
Such a sequence of $61$ terms is determined by how many of its terms are $0$, $1$ and $2$, say $x$, $y$ and $z$, with $x+y+z=61$. Conversely, any such $x,y,z\ge0$ give exactly one sequence: $x$ zeros, then $y$ ones, then $z$ twos. So the sequences correspond to the solutions of $x+y+z=61$ in nonnegative integers, and by stars and bars (C1.3.3) there are $\binom{63}2=1953$.

The sixty-one nested sums were never evaluated. The first step was to say what one term of the sum stands for.`
    },
    "ex-aime89": {
      kind: "example", slug: "1989-aime-2",
      title: "Polygons as subsets",
      solution: String.raw`Points on a circle are in convex position, so any $3$ or more of them, joined in order around the circle, form a convex polygon with exactly those vertices ({{ref:fig:circle-polygon}}). Different sets of points give polygons with different vertex sets. So the polygons correspond to the subsets of size at least $3$:
$$\begin{aligned}2^{10}-\binom{10}0-\binom{10}1-\binom{10}2&=1{,}024-1-10-45\\&=968.\end{aligned}$$

{{fig:circle-polygon}}`
    },
    "ex-amc10": {
      kind: "example", slug: "2010-amc-10a-22",
      title: "Triangles as sets of six points",
      solution: String.raw`An interior triangle has three sides lying on three chords, and its corners are where these chords cross pairwise inside the circle. Two chords that cross inside the circle have four different endpoints, so the three chords have six different endpoints. Map the triangle to this set of six points.

For the inverse map, take any $6$ of the $8$ points and number them $1$ to $6$ around the circle. In three pairwise crossing chords on these points, each chord is crossed by the other two, so it has one endpoint of each of them on either side: two of the other four points on each side. On six points in order, that makes each chord join opposite points, so the chords must be $14$, $25$ and $36$. These three do cross pairwise, and since no three chords meet at a point, they form a triangle ({{ref:fig:hexagon}}). So each set of six points gives exactly one triangle, and each triangle comes from its six endpoints.

The triangles correspond to the $6$-element subsets of the $8$ points, and there are $\binom86=28$ of them: (A).`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-10b-3",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Change the last digit by the rule $0\leftrightarrow1$, $2\leftrightarrow3$, $\dots$, $8\leftrightarrow9$. This changes the parity of the last digit and nothing else, so the number of even digits goes up or down by one, and its parity changes. Applying the rule twice gives back the number. So the map is a bijection between the three-digit numbers with an odd number of even digits and those with an even number, and each set has half of the $900$: $450$, (D).`
    },
    "p-ahsme94": {
      kind: "practice", slug: "1994-ahsme-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`A professor between two students cannot sit at an end, and cannot sit next to another professor. So the professors take $3$ chairs from chairs $2$ to $8$, no two adjacent. In this row of $7$ chairs there are $\binom{7-3+1}3=\binom53=10$ such choices, by {{ref:thm-shift}}. Conversely, any such choice works, because the six students then fill every other chair. The professors can sit in the chosen chairs in $3!$ orders, giving $60$, (C).`
    },
    "p-amc12": {
      kind: "practice", slug: "2012-amc-10b-22",
      hints: [String.raw`After each step, what do the numbers placed so far look like?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`After each step the numbers placed so far form a block of consecutive integers. This holds after the first step. A new number has a neighbor in the block and is not in it, so it is the number just below or just above the block, and the block stays consecutive.

Map each list to the word of $9$ letters that records, for $a_2,\dots,a_{10}$, whether the new number was below (L) or above (R) the block. For the inverse, a word with $j$ letters L must start at $a_1=j+1$, so that the block grows to exactly $\{1,\dots,10\}$, and then the word gives every later entry. The maps undo each other, so there are $2^9=512$ lists, (B).`
    },
    "p-aime01": {
      kind: "practice", slug: "2001-aime-i-6",
      answer: "79", prompt: "Enter the integer answer.",
      solution: String.raw`The condition says that the four rolls are nondecreasing, and a nondecreasing list of four rolls is the same as a multiset of four values from $\{1,\dots,6\}$. There are $\binom{6+4-1}4=\binom94=126$ of them, by the shift that adds $0,1,2,3$. The probability is $\frac{126}{1{,}296}=\frac7{72}$, and $m+n=79$.`
    },
    "p-aime11": {
      kind: "practice", slug: "2011-aime-ii-6",
      hints: [String.raw`Is there a map that turns a quadruple with $a+d>b+c$ into one with $a+d<b+c$?`],
      answer: "80", prompt: "Enter the integer answer.",
      solution: String.raw`Map $(a,b,c,d)$ to $(11-d,\,11-c,\,11-b,\,11-a)$. It is again increasing with entries from $1$ to $10$, and applying it twice gives back the quadruple. It changes $(a+d)-(b+c)$ into $(b+c)-(a+d)$. So the quadruples with $a+d>b+c$ and those with $a+d<b+c$ are equal in number.

The quadruples with $a+d=b+c$ have $b-a=d-c=s$. For given $s$, the pair $(a,c)$ needs $a\ge1$, $c\ge a+s+1$ and $c+s\le10$, which gives $\frac{(9-2s)(10-2s)}2$ pairs. For $s=1,2,3,4$ that is $28+15+6+1=50$. So the answer is $\frac{\binom{10}4-50}2=\frac{210-50}2=80$.`
    },
    "c-clubs": {
      kind: "checkpoint",
      q: String.raw`Each of $15$ students belongs to exactly $4$ clubs, and each club has exactly $6$ members. How many clubs are there?`,
      answer: "10",
      solution: String.raw`Count the pairs (student, club the student belongs to). By students there are $15\cdot4=60$; by clubs, $6$ for each club. So there are $60/6=10$ clubs.`
    },
    "ex-hmmt04": {
      kind: "example", slug: "2004-hmmt-february-combinatorics-3",
      title: "Pairs of a student and a problem solved",
      solution: String.raw`Let there be $p$ problems, and let the tenth student solve $x$ of them. Count the pairs (student, problem the student solved). By problems there are $7p$. By students there are $9\cdot4+x$. So $7p=36+x$.

Since $0\le x\le p$, we have $36\le7p\le36+p$. That gives $\frac{36}7\le p\le6$, so $p=6$ and $x=7\cdot6-36=6$. The tenth student solved every problem.`
    },
    "ex-hmmt03": {
      kind: "example", slug: "2003-hmmt-february-combinatorics-4",
      title: "Two double counts, one total",
      solution: String.raw`Let there be $a$ committees of $5$ senators, $b$ of $4$ senators and $4$ aides, and $c$ of $2$ senators and $12$ aides. Count the pairs (senator, committee the senator is on): by senators $100\cdot5=500$, by committees $5a+4b+2c$. Count the pairs (aide, committee): by aides $400\cdot3=1{,}200$, by committees $4b+12c$. So
$$5a+4b+2c=500,\qquad 4b+12c=1{,}200.$$
The second equation is $b+3c=300$. Adding it to the first gives $5a+5b+5c=800$, so there are $160$ committees.

The numbers $a$, $b$, $c$ are not determined: both $(60,0,100)$ and $(10,75,75)$ fit. Only their sum is.`
    },
    "ex-aime23": {
      kind: "example", slug: "2023-aime-i-3",
      title: "Pairs of lines counted at their crossings",
      solution: String.raw`No two lines are parallel, so every pair of lines meets at exactly one point. Count the pairs of lines in two ways. Directly there are $\binom{40}2=780$. By meeting points, a point where exactly $k$ lines meet is where $\binom k2$ of the pairs meet. With $x$ points of exactly $2$ lines,
$$\begin{aligned}780&=x+3\binom32+4\binom42+5\binom52+6\binom62\\&=x+9+24+50+90,\end{aligned}$$
so $x=780-173=607$.`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-10a-6",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count how often each vertex value enters the value of the cube. A vertex lies on $3$ faces, and on each of them it is an endpoint of $2$ of the face's $4$ edges ({{ref:fig:cube-vertex}}). So it is counted $3\cdot2=6$ times, and the value of the cube is $6\cdot21=126$, (D).

{{fig:cube-vertex}}`
    },
    "p-umd12": {
      kind: "practice", slug: "2012-umd-hsmc-part-i-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the pairs (reader, thesis read). By readers there are $6\cdot102=612$; by theses, $4$ for each. So there are $612/4=153$ theses, (A).`
    },
    "p-ahsme99": {
      kind: "practice", slug: "1999-ahsme-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the pairs (girl, song she sang). Each song has $3$ singers, so with $S$ songs there are $3S$ pairs. Alina and Tina each sang more than $4$ and fewer than $7$ songs, so $5$ or $6$ each, and $3S=7+4+a+t$ is $21$, $22$ or $23$. Only $21$ is a multiple of $3$, so $S=7$, (A).`
    },
    "p-umd05": {
      kind: "practice", slug: "2005-umd-hsmc-part-i-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the pairs of members who serve together. Each committee contains $3$ pairs, and no pair is in two committees, so $N$ committees use $3N$ different pairs of the $\binom92=36$. So $N\le12$.

Twelve is possible. Put the members in a $3\times3$ array, numbered $(i,j)$ with $i,j\in\{0,1,2\}$. Take as committees the $3$ rows, the $3$ columns and the $6$ wrapped diagonals $\{(i,\,i+c)\}$ and $\{(i,\,c-i)\}$, with entries read mod $3$, for $c=0,1,2$. Any two members lie together in exactly one of these $12$ triples. So the largest number is $12$, (C).`
    },
    "p-aime16": {
      kind: "practice", slug: "2016-aime-ii-4",
      hints: [String.raw`How many green cubes are in the whole box? In how many ways can you see that number?`],
      answer: "180", prompt: "Enter the integer answer.",
      solution: String.raw`Count the cubes of each color in two ways, by the $a$ layers and by the $b$ layers. Green: $12a=20b$. Yellow: each $a$-layer has $bc-21$ yellow cubes, so $a(bc-21)=25b$. Red: each $b$-layer has $ac-45$ red cubes, so $9a=b(ac-45)$.

From $3a=5b$ write $a=5k$, $b=3k$. The yellow equation becomes $5k(3kc-21)=75k$, so $kc=12$. The red equation then holds: $45k=3k(5kc-45)=3k\cdot15$. The volume is $abc=15k^2c=180k$, smallest for $k=1$: $a=5$, $b=3$, $c=12$.

This box can be colored. Color every line of $12$ cubes parallel to the $c$-edges in the same way: $3$ red, $4$ green and $5$ yellow. An $a$-layer holds $3$ such lines, so $9$ red and $12$ green. A $b$-layer holds $5$, so $20$ green and $25$ yellow. The answer is $180$.`
    },
    "c-vand": {
      kind: "checkpoint",
      q: String.raw`Compute $\binom50^2+\binom51^2+\binom52^2+\binom53^2+\binom54^2+\binom55^2$.`,
      answer: "252",
      solution: String.raw`$1+25+100+100+25+1=252=\binom{10}5$, as {{ref:cor-squares}} says.`
    },
    "ex-amc04": {
      kind: "example", slug: "2004-amc-10a-10",
      title: "Equal heads as a convolution",
      solution: String.raw`The probability that both coins show $k$ heads is $\binom3k\binom4k/2^7$, so we need $\sum_k\binom3k\binom4k$. As written, the lower indices do not add to a constant. Replace $\binom4k$ by $\binom4{4-k}$:
$$\sum_{k=0}^{3}\binom3k\binom4{4-k}=\binom74=35$$
by {{ref:thm-vand}}. The probability is $\frac{35}{128}$, (D).

In words: equal numbers of heads means that the heads of coin $A$ and the tails of coin $B$ number $k+(4-k)=4$, so the outcome is a choice of $4$ of the $7$ flips.`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-general-7",
      title: "Balanced subsets",
      solution: String.raw`A balanced set has $k\ge1$ of the five even numbers and $k$ of the five odd ones, so there are $\sum_{k=1}^{5}\binom5k^2=\binom{10}5-1=251$ of them, by {{ref:cor-squares}}. One of them is the whole set $\{1,\dots,10\}$, which is not a strict subset. The answer is $250$.`
    },
    "ex-aime20": {
      kind: "example", slug: "2020-aime-i-7",
      title: "Reading the complement as a choice",
      solution: String.raw`A committee with $k$ men and $k+1$ women can be chosen in $\binom{11}k\binom{12}{k+1}$ ways, so $N=\sum_{k=0}^{11}\binom{11}k\binom{12}{k+1}$. Write $\binom{12}{k+1}=\binom{12}{11-k}$: the lower indices now add to $11$, and $N=\binom{23}{11}$.

The same step as a bijection: describe a committee by the men who are on it and the women who are not. That is $k+(12-(k+1))=11$ people, any $11$ of the $23$, and the committee can be recovered from them.

Finally $\binom{23}{11}=1{,}352{,}078=2\cdot7\cdot13\cdot17\cdot19\cdot23$, and the primes add to $81$.`
    },
    "p-mmaths14": {
      kind: "practice", slug: "2014-mmaths-individual-7",
      answer: "-20", prompt: "Enter the integer answer.",
      solution: String.raw`The coefficients $1,6,15,15,6,1$ are $\binom6j$ with the middle one, $\binom63=20$, missing. With it,
$$\sum_{j=0}^{6}\binom6{6-j}\binom{54}{23+j}=\binom{60}{29},$$
since the lower indices add to $29$. So the numerator is $\binom{60}{29}-20\binom{54}{26}-\binom{60}{29}=-20\binom{54}{26}$, and the quotient is $-20$.`
    },
    "p-amc03": {
      kind: "practice", slug: "2003-amc-12a-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each step raises $x+y$ for $A$ by $1$ and lowers it for $B$ by $1$; they start at $0$ and $12$, so they can meet only after $6$ steps each ({{ref:fig:meet-paths}}). Then $A$ is at $(k,6-k)$ and $B$, after $j$ steps left, at $(5-j,1+j)$; they meet when $j=5-k$, for $k=0,\dots,5$. So the probability is
$$\sum_{k=0}^{5}\frac{\binom6k}{2^6}\cdot\frac{\binom6{5-k}}{2^6}=\frac{\binom{12}5}{4{,}096}=\frac{792}{4{,}096}\approx0.193.$$
The closest choice is $0.20$, (C).

{{fig:meet-paths}}`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-spring-amc-12a-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Describe a group by the $t$ tenors chosen and the $8-b$ basses left out. The condition $4\mid t-b$ is the same as $4\mid t+(8-b)$, since the two differ by $8$. By {{ref:thm-vand}}, the number of groups with $t+(8-b)=j$ is $\binom{14}j$. So the groups, the empty one included, number
$$\begin{aligned}&\binom{14}0+\binom{14}4+\binom{14}8+\binom{14}{12}\\&\quad=1+1{,}001+3{,}003+91=4{,}096.\end{aligned}$$
Without the empty group there are $4{,}095$, with remainder $95$, (D).`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-combinatorics-5",
      hints: [String.raw`Once the rows and the columns used are known, how many choices are left?`],
      answer: "12869", prompt: "Enter the integer answer.",
      solution: String.raw`Suppose $k$ squares are chosen, in different rows and columns. If one is below another, it may not be to its left, so it is to its right. So going up the rows, the columns move left. Hence the chosen rows and columns determine the squares: the lowest row gets the rightmost column, and so on ({{ref:fig:staircase}}). Conversely, any $k$ rows and $k$ columns, matched this way, give an allowed choice. So the answer is
$$\sum_{k=1}^{8}\binom8k^2=\binom{16}8-1=12{,}869.$$

{{fig:staircase}}`
    },
    "c-square": {
      kind: "checkpoint",
      q: String.raw`Two corners of a square are colored black and the other two white. Colorings that differ by a rotation of the square count as the same. How many different colorings are there?`,
      answer: "2",
      solution: String.raw`The two black corners are adjacent or opposite. The $4$ colorings with adjacent black corners are all rotations of one another, and so are the $2$ with opposite black corners. So there are $2$ colorings.`
    },
    "c-small": {
      kind: "checkpoint",
      q: String.raw`In the previous Checkpoint, why does the class of the coloring with black corners opposite have only $2$ members, while the square has $4$ rotations?`,
      choices: [String.raw`A half turn leaves that coloring unchanged, so the four rotations give only two different colorings.`, String.raw`Reflections were not allowed.`, String.raw`The two black corners can be swapped.`, String.raw`Every class has $2$ members.`],
      answer: "A",
      solution: String.raw`Rotating by $0$ or $180$ degrees gives the same coloring, and rotating by $90$ or $270$ degrees gives the same other coloring. The four rotations produce each member of the class twice. A coloring fixed by a rotation other than the identity has a smaller class.`
    },
    "ex-pumac13": {
      kind: "example", slug: "2013-pumac-division-a-combinatorics-2",
      title: "Edges of a hexagon up to rotation",
      solution: String.raw`There are $2^6=64$ colorings and $6$ rotations, but $64/6$ is not a whole number: some classes are small. Sort by the number $j$ of black edges.

- $j=0$ or $6$: one pattern each. $j=1$ or $5$: one pattern each.
- $j=2$: the black edges are $1$, $2$ or $3$ places apart: $3$ patterns. $j=4$ is the same with the colors swapped: $3$.
- $j=3$: there are $\binom63=20$ colorings. Three black edges in a row, the pattern BBOBOO and its mirror image BBOOBO each have $6$ rotations, all different. That accounts for $18$. The alternating BOBOBO is fixed by a turn of two places and has only $2$ rotations, for $20$ in all. So there are $4$ patterns ({{ref:fig:hex-colorings}}).

{{fig:hex-colorings}}

The total is $1+1+3+4+3+1+1=14$. The mirror-image patterns count separately because flips are not allowed.`
    },
    "ex-aime96": {
      kind: "example", slug: "1996-aime-7",
      title: "Separating the symmetric configurations",
      solution: String.raw`There are $\binom{49}2=1{,}176$ schemes and $4$ rotations. Find the schemes that some rotation other than the identity fixes.

A quarter turn moves every square except the center around a cycle of $4$ squares ({{ref:fig:board7}}). A set of $2$ squares that it fixes would be made of such cycles and the center, which is impossible. A half turn fixes a scheme exactly when the two yellow squares are symmetric about the center. The $48$ other squares form $24$ such pairs, so $24$ schemes. A half turn fixes each of them, so the four rotations give only $2$ schemes, and they form $12$ classes of $2$.

{{fig:board7}}

No rotation other than the identity fixes the other $1{,}176-24=1{,}152$ schemes. They form classes of $4$, by {{ref:thm-classes}} applied to them alone: $288$ classes. The answer is $12+288=300$.`
    },
    "ex-ajhsme90": {
      kind: "example", slug: "1990-ajhsme-25",
      title: "Casework by shape",
      solution: String.raw`The $3\times3$ grid has $8$ motions, $4$ turns and $4$ flips, and $\binom92=36$ ways to shade two squares; $36/8$ is not a whole number. Sort the squares into the center, the $4$ corners and the $4$ edge squares, and the pairs by kind ({{ref:fig:grid-pairs}} shows one shading of each class).

- Center and corner: $4$ pairs, $1$ pattern. Center and edge: $4$ pairs, $1$ pattern.
- Two corners: on a common side ($4$ pairs) or opposite ($2$ pairs): $2$ patterns.
- Two edges: opposite ($2$) or at a right angle ($4$): $2$ patterns.
- Corner and edge: the edge square next to the corner ($8$ pairs) or not ($8$ pairs). The flip in the diagonal through the corner swaps the two edge squares of each kind, so $2$ patterns.

{{fig:grid-pairs}}

That is $1+1+2+2+2=8$ patterns, (C), and the pairs add up to $4+4+6+6+16=36$, so none was missed.`
    },
    "p-hmmt00": {
      kind: "practice", slug: "2000-hmmt-february-advanced-topics-1",
      answer: "2", prompt: "Enter the integer answer.",
      solution: String.raw`There are $4!=24$ colorings and $12$ rotations: any face can be turned to the bottom, and then turned in $3$ ways ({{ref:fig:tetra-turn}}). A rotation other than the identity moves some face to another, and with four different colors that changes the coloring. So no coloring is fixed, and by {{ref:thm-classes}} there are $24/12=2$ classes.

{{fig:tetra-turn}}`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-10a-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`A symmetric code gives the same color to any two squares that one of the $8$ motions carries one to the other. So it is a choice of color for each class of squares. Measured from the center, a square has coordinates $(x,y)$ with $|x|,|y|\le3$. Each class contains exactly one square with $0\le y\le x\le3$, and there are $10$ of these ({{ref:fig:scan-classes}}). Every choice of colors on the $10$ classes is symmetric, so there are $2^{10}$ symmetric colorings. Removing the all-black and all-white ones leaves $1022$, (B).

{{fig:scan-classes}}`
    },
    "p-amc07b": {
      kind: "practice", slug: "2007-amc-12b-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Sort by the colors used on the four faces. Any two faces of a tetrahedron share an edge, and a rotation can carry any face to any other face ({{ref:fig:tetra-colors}}).

{{fig:tetra-colors}}

- One color on all four faces: $3$ patterns.
- One color on three faces and another on one: the odd face can be turned to the bottom, so the pattern depends only on the two colors, $3\cdot2=6$ patterns.
- Two colors on two faces each: one pattern for each pair of colors, $3$.
- One color on two faces and the other two colors on one face each: put one single face at the bottom and turn the other to the front; there is one pattern for each choice of the repeated color, $3$.

The total is $3+6+3+3=15$, (A).`
    },
    "c-mark": {
      kind: "checkpoint",
      q: String.raw`Compute $\displaystyle\sum_{k=0}^{6}k\binom6k$.`,
      answer: "192",
      solution: String.raw`By {{ref:cor-ksum}} it is $6\cdot2^5=192$. Term by term: $6+30+60+60+30+6=192$.`
    },
    "ex-hmmt99": {
      kind: "example", slug: "1999-hmmt-february-advanced-topics-5",
      title: "Totaling sums over all subsets",
      solution: String.raw`We need $\sum_Ef(E)$, the total of all elements of all subsets. Count the pairs (subset $E$, element $x$ of $E$), each weighted by $x$. Sorted by $x$, each $x\in S$ lies in $2^{1998}$ subsets, half of the $2^{1999}$. So
$$\sum_{E\subseteq S}f(E)=\sum_{x\in S}x\cdot2^{1998}=2^{1998}f(S),$$
and the sum asked for is $2^{1998}$.`
    },
    "ex-inter": {
      kind: "example",
      title: "Marking a common element",
      problem: String.raw`For every ordered pair $(A,B)$ of subsets of $\{1,2,3,4,5\}$, write down $|A\cap B|$. What is the total of all these numbers?`,
      solution: String.raw`The total counts the triples $(A,B,x)$ with $x\in A\cap B$. Sorted by $x$: there are $5$ choices of $x$, which must lie in both sets. Each of the other $4$ elements can be in $A$ or not and in $B$ or not, $4$ ways each. So the total is $5\cdot4^4=1{,}280$.

Counting by pairs first would need the distribution of $|A\cap B|$ over all $1{,}024$ pairs. Marking the element replaces that with one product.`
    },
    "p-ksq": {
      kind: "practice",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^{10}k^2\binom{10}k$.`,
      answer: "28160",
      solution: String.raw`Write $k^2=k(k-1)+k$. Marking a chair and a different secretary gives $\sum k(k-1)\binom{10}k=10\cdot9\cdot2^8=23{,}040$, and marking one member gives $\sum k\binom{10}k=10\cdot2^9=5{,}120$. The total is $28{,}160$.`
    },
    "p-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-37",
      answer: "192", prompt: "Enter the integer answer.",
      solution: String.raw`Pair each subset $T$ of $\{1,\dots,5\}$, the empty set included, with $T\cup\{6\}$. In $T\cup\{6\}$ the number $6$ comes first, and every element of $T$ moves one place along, so its sign flips. So the alternating sum of $T\cup\{6\}$ is $6$ minus that of $T$, taking the empty set's sum to be $0$. Each of the $32$ pairs contributes $6$, and the total over the nonempty subsets is $32\cdot6=192$.`
    },
    "p-max": {
      kind: "practice",
      problem: String.raw`For each nonempty subset of $\{1,2,\dots,10\}$, write down its largest element. What is the total of all these numbers?`,
      answer: "9217",
      solution: String.raw`Sort by the largest element. The number $m$ is the largest element of exactly $2^{m-1}$ subsets: $m$ together with any subset of $\{1,\dots,m-1\}$. So the total is
$$\begin{aligned}\sum_{m=1}^{10}m\cdot2^{m-1}&=1+4+12+32+80+192\\&\quad+448+1{,}024+2{,}304+5{,}120\\&=9{,}217.\end{aligned}$$`
    },
    "c-order": {
      kind: "checkpoint",
      q: String.raw`The permutation $\sigma$ of $\{1,\dots,9\}$ is $2,3,1,5,4,7,8,9,6$ (so $\sigma(1)=2$, $\sigma(2)=3$, and so on). What is the least $k\ge1$ for which $\sigma^k$ is the identity?`,
      answer: "12",
      solution: String.raw`The cycles are $(1\,2\,3)(4\,5)(6\,7\,8\,9)$, of lengths $3$, $2$ and $4$, so by {{ref:thm-order}} the answer is $\operatorname{lcm}(3,2,4)=12$.`
    },
    "c-type": {
      kind: "checkpoint",
      q: String.raw`How many permutations of $\{1,\dots,6\}$ consist of two cycles of length $3$?`,
      answer: "40",
      solution: String.raw`By {{ref:thm-type}}, $\frac{6!}{3^2\cdot2!}=\frac{720}{18}=40$. Directly: the cycle containing $1$ takes $2$ of the other $5$ numbers in order, $5\cdot4=20$ ways, and the other three numbers form a cycle in $2$ ways.`
    },
    "ex-pumac22": {
      kind: "example", slug: "2022-pumac-division-a-combinatorics-3",
      title: "The largest order of a permutation of 29 cards",
      solution: String.raw`The number of rearrangements is the order of the permutation, the lcm of its cycle lengths, which add up to $29$. So we maximize the lcm of positive integers with sum $29$.

We may use only powers of different primes. A length $L=ab$ with $a,b>1$ coprime can be replaced by lengths $a$ and $b$, plus $ab-a-b\ge0$ fixed points: the lcm is unchanged. Of two powers of the same prime, the smaller can be replaced by fixed points. So the order is a product of prime powers $q_1,q_2,\dots$ of different primes with $q_1+q_2+\cdots\le29$.

The choice $8,9,5,7$ has sum $29$ and product $2{,}520$. Any other choice does worse:
- Without a prime of at least $11$, the primes are among $2,3,5,7$. With $5$ and $7$ both used, $2^a+3^b\le17$, and $8\cdot9$ is the largest product. Leaving out $5$ or $7$ loses a factor of at least $5$, and the space it frees cannot make up for it (for instance $16\cdot9\cdot7=1{,}008$ uses $32$).
- With a prime $p\ge11$, the other prime powers add up to at most $29-p\le18$. The largest product with sum at most $18$ is $2\cdot3\cdot5\cdot7=210$, so the order is at most $11\cdot210=2{,}310$. For $p\ge13$ it is smaller still: $13\cdot140$, $17\cdot60$ and so on.

So the maximum is $2{,}520$, from cycles of lengths $5$, $7$, $8$ and $9$.`
    },
    "ex-hmmt21": {
      kind: "example", slug: "2021-hmmt-february-combinatorics-4",
      title: "Cubing to the identity",
      solution: String.raw`Since $f(f(f(s)))=s$, the function $f\circ f$ undoes $f$, so $f$ is a bijection, a permutation of $S$. By {{ref:thm-order}} its cycles have lengths dividing $3$. A fixed point would give $f(s)-s=0$, which is divisible by $3$, so all cycles have length $3$: there are three of them.

In a cycle $(a\ b\ c)$ the conditions say $b\not\equiv a$, $c\not\equiv b$ and $a\not\equiv c\pmod3$. So each cycle has one number from each residue class: $\{3,6,9\}$, $\{1,4,7\}$ and $\{2,5,8\}$. Split $S$ into three such triples by matching each multiple of $3$ with a number $\equiv1$ and a number $\equiv2$: $3!\cdot3!=36$ ways. Each triple can be made into a cycle in $2$ ways. The answer is $36\cdot2^3=288$.`
    },
    "p-cube": {
      kind: "practice",
      problem: String.raw`How many permutations $\sigma$ of $\{1,2,3,4,5,6\}$ satisfy $\sigma^3=$ identity?`,
      answer: "81",
      solution: String.raw`The cycles must have length $1$ or $3$. No $3$-cycle: $1$ permutation. One $3$-cycle: $\binom63\cdot2=40$. Two: $\frac{6!}{3^2\cdot2!}=40$. The total is $81$.`
    },
    "p-smt14": {
      kind: "practice", slug: "2014-smt-advanced-6",
      hints: [String.raw`For each $k$, how many configurations put Fred's island on a cycle of length $k$?`],
      answer: "11/20", prompt: "Enter the answer as a fraction or a decimal.",
      solution: String.raw`The teleporters form a permutation $\sigma$ of the $10$ islands, and from his island Fred reaches exactly the islands on his own cycle.

For each $k=1,\dots,10$, exactly $9!$ permutations put Fred's island on a cycle of length $k$. The other $k-1$ islands of the cycle are chosen in order, $\frac{9!}{(10-k)!}$ ways, and the remaining $10-k$ islands are permuted freely, $(10-k)!$ ways. So the length of Fred's cycle is equally likely to be any of $1,\dots,10$. Given length $k$, the package is on the cycle with probability $\frac k{10}$. So the probability is
$$\frac1{10}\sum_{k=1}^{10}\frac k{10}=\frac{55}{100}=\frac{11}{20}.$$`
    },
    "p-hmmt15": {
      kind: "practice", slug: "2015-hmmt-november-theme-7",
      hints: [String.raw`Which functions satisfy $f^6=$ identity, and what do rows $2$ to $6$ say?`],
      answer: "1470", prompt: "Enter the integer answer.",
      solution: String.raw`Row $r$ shows $f^{r-1}$ applied to the top row, so the conditions say that $f^6$ is the identity and $f,f^2,\dots,f^5$ are not. Then $f^5$ undoes $f$, so $f$ is a permutation, and its order is exactly $6$: the lcm of its cycle lengths is $6$. The cycle types of $7$ elements with lcm $6$ are $6+1$, $3+2+1+1$ and $3+2+2$, and {{ref:thm-type}} counts them:
$$\begin{aligned}&\frac{7!}6+\frac{7!}{3\cdot2\cdot2!}+\frac{7!}{3\cdot2^2\cdot2!}\\&\quad=840+420+210=1{,}470.\end{aligned}$$`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-10a-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the pairs (man, woman) who danced: $12\cdot3=36$ by men, $2w$ by women. So $w=18$, (D).`
    },
    "r-amc07": {
      kind: "practice", slug: "2007-amc-10a-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Add the six face sums. Each vertex lies on $3$ faces ({{ref:fig:cube-corner}}), so the total is $3(1+2+\cdots+8)=108$, and each face sum is $108/6=18$, (C).

{{fig:cube-corner}}`
    },
    "r-amc09": {
      kind: "practice", slug: "2009-amc-8-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The row sums and the column sums both add up to the total $T$ of the array. So $A=\frac T{40}$ and $B=\frac T{75}$, and $\frac AB=\frac{75}{40}=\frac{15}8$, (D).`
    },
    "r-amc12b03": {
      kind: "practice", slug: "2003-amc-12b-10",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The two triangles sit on two of the pentagon's five sides, which are adjacent or not. Any two choices of adjacent sides are related by a rotation of the pentagon, and so are any two choices of non-adjacent sides. The two kinds are not congruent: in one the triangles share a vertex of the pentagon. So there are $2$ figures, (B).`
    },
    "r-amc21": {
      kind: "practice", slug: "2021-spring-amc-10a-15",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The curves meet when $(A-C)x^2=D-B$ has a solution, that is, when $D-B$ and $A-C$ have the same sign. Swapping the values of $B$ and $D$ changes the sign of $D-B$ and leaves $A-C$ alone, and doing it twice changes nothing. So exactly half of the $6\cdot5\cdot4\cdot3=360$ ordered choices give curves that meet. Each pair of curves arises from two ordered choices, so there are $\frac{180}2=90$ pairs, (C).`
    },
    "r-smt21": {
      kind: "practice", slug: "2021-smt-combinatorics-3",
      answer: "3", prompt: "Enter the integer answer.",
      solution: String.raw`Read the sequence from left to right. Each '01' is a switch from $0$ to $1$ and each '10' a switch back, and the switches alternate. So the numbers of '01' and '10' are equal exactly when the sequence ends with the digit it starts with. Changing the last digit is a bijection between the sequences that do and those that do not, so the probability is $\frac12$, and $m+n=3$.`
    },
    "r-amc16": {
      kind: "practice", slug: "2016-amc-10a-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each face sums to $18$. Let $x,y,z$ be the neighbors of the vertex labeled $8$, let $p,q,r$ be the three vertices two edges away, and let $w$ be the opposite vertex. Name them so that the faces at $8$ are $\{8,x,y,r\}$, $\{8,y,z,p\}$ and $\{8,z,x,q\}$ ({{ref:fig:cube-labels}}). Adding these three face equations gives $2(x+y+z)+(p+q+r)=30$. With $x+y+z+p+q+r+w=28$, this gives $x+y+z=w+2$.

{{fig:cube-labels}}

If $w=1$, then $x+y+z=3$, which is impossible. If $1$ is one of $p,q,r$, say $r=1$, then $x+y=9$ and $z=w-7$, which is impossible. So $1$ is next to $8$, say $x=1$. Then $y+r=9$ and $z+q=9$, and the remaining pair also has $p+w=9$. So $\{y,r\}$, $\{z,q\}$ and $\{p,w\}$ are the pairs $\{2,7\}$, $\{3,6\}$ and $\{4,5\}$ in some order. The face $\{8,y,z,p\}$ needs $y+z+p=10$, using one number from each pair, and only $2+3+5$ works. So $y,z,p$ are $2,3,5$ in any of $3!=6$ orders, and the rest follow.

A rotation can carry any labeling to one with $8$ at a chosen corner and $1$ at a chosen neighbor, and only the identity keeps both there. So the labelings just found are one from each class, and there are $6$ arrangements, (C).`
    },
    "r-amc24": {
      kind: "practice", slug: "2024-amc-10a-9",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Split the juniors into $3$ pairs: $\frac{6!}{2^3\cdot3!}=15$ ways. Split the seniors the same way: $15$. Match the junior pairs with the senior pairs: $3!=6$ ways. The answer is $15\cdot15\cdot6=1350$, (B). Equivalently, $\left(\binom62\binom42\right)^2=8100$ counts the teams in order, and each split is counted $3!$ times.`
    },
    "r-vand": {
      kind: "practice",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^{8}\binom{10}k\binom{10}{k+2}$.`,
      answer: "125970",
      solution: String.raw`Write $\binom{10}{k+2}=\binom{10}{8-k}$. The lower indices add to $8$, so by {{ref:thm-vand}} the sum is $\binom{20}8=125{,}970$.`
    },
    "r-inv": {
      kind: "practice",
      problem: String.raw`How many permutations $\sigma$ of $\{1,2,\dots,6\}$ satisfy $\sigma^2=$ identity?`,
      answer: "76",
      solution: String.raw`These are the involutions, made of disjoint swaps. With $t$ swaps there are $\frac{6!}{2^t\,t!\,(6-2t)!}$ of them: $1$, $15$, $45$ and $15$ for $t=0,1,2,3$. The total is $76$.`
    },
    "r-order": {
      kind: "practice",
      problem: String.raw`How many permutations of $\{1,2,3,4,5\}$ have order $6$, that is, $\sigma^6$ is the identity and no smaller positive power is?`,
      answer: "20",
      solution: String.raw`The cycle lengths add to $5$ and have lcm $6$, so they are $3$ and $2$. By {{ref:thm-type}} there are $\frac{5!}{3\cdot2}=20$.`
    },
    "rp-toggle": {
      kind: "practice", proof: true,
      problem: String.raw`Let $n\ge1$. Prove, by a bijection, that $\{1,\dots,n\}$ has as many subsets with an even number of elements as with an odd number.`,
      solution: String.raw`Let $t(T)$ be $T$ with $1$ added if $1\notin T$ and removed if $1\in T$. Then $t(t(T))=T$, so $t$ undoes itself and is a bijection from the subsets to themselves, by {{ref:thm-inverse}}. It changes the size by exactly $1$, so it maps the even subsets into the odd ones and the odd into the even. Restricted to the even subsets, it is a bijection onto the odd subsets, with inverse $t$ again. So each kind numbers $2^{n-1}$. $\square$ This is $\sum(-1)^k\binom nk=0$, which Chapter C2.2 proved from the binomial theorem.`
    },
    "ch-aime12": {
      kind: "practice", slug: "2012-aime-i-5",
      hints: [String.raw`What happens to the last digits of a binary number when $1$ is subtracted?`],
      answer: "330", prompt: "Enter the integer answer.",
      solution: String.raw`Write $x$ in binary as $\dots1\underbrace{0\cdots0}_t$, ending in a $1$ followed by $t\ge0$ zeros. Then $x-1$ is $\dots0\underbrace{1\cdots1}_t$: the same digits before that point, and the number of $1$s changes by $t-1$. So $x-1\in B$ for $x\in B$ exactly when $t=1$, that is, when $x$ ends in $10$, and then $x-1$ ends in $01$. Each answer $1$ therefore comes from one $x\in B$ ending in $10$. The other $11$ digits of such an $x$ hold $4$ zeros and $7$ ones, so there are $\binom{11}4=330$.`
    },
    "ch-aime88": {
      kind: "practice", slug: "1988-aime-15",
      hints: [String.raw`Which letters can still be in the pile at lunch, and in what order will they come off?`],
      answer: "704", prompt: "Enter the integer answer.",
      solution: String.raw`When letter $8$ was typed, letters $1$ to $8$ had all been delivered. Let $S$ be the set of letters among $1,\dots,7$ not yet typed at lunch. They are in the pile in the order delivered, so they will be typed in decreasing order. Every subset $S$ is possible: type each letter of the complement as soon as it arrives, and type $8$.

Letter $9$ may already be typed, and then the after-lunch order is $S$ in decreasing order. Otherwise $9$ is typed after lunch. It arrives at some moment and is typed before anything beneath it, so it can come at any of the $|S|+1$ places in the decreasing list. So a set $S$ of size $k$ gives $k+2$ orders, all different, and different sets give different orders. The total is
$$\begin{aligned}\sum_{k=0}^{7}\binom7k(k+2)&=7\cdot2^6+2\cdot2^7\\&=448+256=704,\end{aligned}$$
using {{ref:cor-ksum}}.`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-i-7",
      hints: [String.raw`Which terms share the factor $\binom6{a+b}$?`],
      answer: "564", prompt: "Enter the integer answer.",
      solution: String.raw`Group the terms by $s=a+b$:
$$S=\sum_{s=0}^{6}\binom6s\sum_{a+b=s}\binom6a\binom6b=\sum_{s=0}^{6}\binom6s\binom{12}s,$$
by {{ref:thm-vand}}. Write $\binom{12}s=\binom{12}{12-s}$; the lower indices add to $12$, so $S=\binom{18}{12}=18{,}564$. The remainder is $564$.`
    },
    "ch-amc17": {
      kind: "practice", slug: "2017-amc-12b-25",
      hints: [String.raw`In how many of the $9$-person subsets does a given team lie?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let there be $T$ teams. Count the pairs (subset of $9$ people, team contained in it): each team lies in $\binom{n-5}4$ of the $9$-subsets. So the average over $9$-subsets is $T\binom{n-5}4/\binom n9$, and likewise over $8$-subsets $T\binom{n-5}3/\binom n8$. With $P=n(n-1)(n-2)(n-3)(n-4)$ these are $\frac{T\cdot9\cdot8\cdot7\cdot6\cdot5}{P}$ and $\frac{T\cdot8\cdot7\cdot6\cdot5\cdot4}{P}$. Their product is $1$ when
$$T^2=\frac{P^2}{15{,}120\cdot6{,}720}=\left(\frac P{10{,}080}\right)^2,$$
so $T=\frac P{10{,}080}$. This is at most $\binom n5=\frac P{120}$, so it is possible exactly when $10{,}080=2^5\cdot3^2\cdot5\cdot7$ divides $P$.

Five consecutive integers always include a multiple of $5$. Seven divides $P$ when $n\equiv0,1,2,3,4\pmod7$: $5$ residues of $7$. Nine divides $P$ when $n\equiv0,1,2,3,4,6,7\pmod9$: $7$ of $9$. Checking the residues mod $32$ shows $32\mid P$ for exactly $16$ of the $32$ residues. These conditions are independent, so $5\cdot7\cdot16=560$ of any $2016=7\cdot9\cdot32$ consecutive values of $n$ work. The values $9,\dots,2024$ hold $560$. Of $2018,\dots,2024$, exactly $2018$, $2019$ and $2020$ work, so $9\le n\le2017$ gives $557$, (D).`
    },
    "ch-hmmt12": {
      kind: "practice", slug: "2012-hmmt-february-combinatorics-6",
      hints: [String.raw`What does one transposition do to the number of cycles?`, String.raw`How many permutations contain a given cycle of length $k$?`],
      answer: "22212", prompt: "Enter the integer answer.",
      solution: String.raw`Read the arrangement as a permutation, and let $c(\sigma)$ be its number of cycles, fixed points included. Swapping two entries of the same cycle splits it into two cycles, and swapping entries of different cycles merges them. So each transposition changes $c$ by exactly $1$. The identity has $7$ cycles, so $f(\sigma)\ge7-c(\sigma)$, and splitting off one entry at a time reaches the identity in that many steps. So $f(\sigma)=7-c(\sigma)$.

Now total $c(\sigma)$ over all $\sigma$ by counting pairs ($\sigma$, cycle of $\sigma$). A cycle of length $k$ is chosen in $\binom7k(k-1)!$ ways and the rest permuted in $(7-k)!$ ways, which is $\frac{7!}k$. So
$$\begin{aligned}\sum_\sigma c(\sigma)&=7!\left(1+\frac12+\cdots+\frac17\right)\\&=5{,}040\cdot\frac{363}{140}=13{,}068,\end{aligned}$$
and $\sum f(\sigma)=7\cdot5{,}040-13{,}068=22{,}212$.`
    },
    "ch-aime22": {
      kind: "practice", slug: "2022-aime-i-12",
      hints: [String.raw`$|A\cap B|$ counts elements. What objects does $S_n$ count?`, String.raw`Once a common element $x$ of $A$ and $B$ is chosen and removed, what is left?`],
      answer: "245", prompt: "Enter the integer answer.",
      solution: String.raw`$S_n$ counts the triples $(A,B,x)$ with $|A|=|B|$ and $x\in A\cap B$. Choose $x$ in $n$ ways. Then $A=\{x\}\cup A'$ and $B=\{x\}\cup B'$, where $A'$ and $B'$ are subsets of the other $n-1$ elements with $|A'|=|B'|$. By {{ref:cor-squares}} there are $\sum_j\binom{n-1}j^2=\binom{2n-2}{n-1}$ such pairs, so $S_n=n\binom{2n-2}{n-1}$. As a check, $S_2=2\binom21=4$.

Then
$$\begin{aligned}\frac{S_{2022}}{S_{2021}}&=\frac{2022}{2021}\cdot\frac{\binom{4{,}042}{2021}}{\binom{4{,}040}{2020}}\\&=\frac{2022}{2021}\cdot\frac{4{,}042\cdot4{,}041}{2021\cdot2021}\\&=\frac{4{,}044\cdot4{,}041}{2021^2}.\end{aligned}$$
Here $2021=43\cdot47$, and neither prime divides $4{,}044=2^2\cdot3\cdot337$ or $4{,}041=3^2\cdot449$. So $p+q=16{,}341{,}804+4{,}084{,}441=20{,}426{,}245$, and the remainder is $245$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc04", "r-vand", "r-amc21", "r-amc09", "rp-toggle", "r-inv", "r-amc12b03", "r-smt21", "r-amc24", "r-order", "r-amc07", "r-amc16"] },
  challenge: { title: "Challenge Problems", items: ["ch-aime12", "ch-aime88", "ch-aime17", "ch-amc17", "ch-hmmt12", "ch-aime22"] },
  marks: { hard: ["ch-aime88", "ch-amc17", "ch-aime22"], veryHard: ["ch-hmmt12"] }
};
