// New curriculum, Algebra II, Chapter A2.1: Sets and Mappings (algebra-2/A2.1).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.1.md (batch plan:
// curriculum/batches/B7-functions-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_01.py; figures by figures/a2_01.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.1"] = {
  title: "Sets and Mappings",
  opening: {
    body: String.raw`Many competition problems turn on a question that sounds too simple to ask: which objects are we counting, and is each one counted once? A list can repeat itself; a collection of different things cannot.

{{item:open-values}}

Sixteen pairs gave only eleven values. The pairs are a list, in which $(1,1)$ and $(2,2)$ are different entries; the values form a __set__, in which $1$ is one object however often it is produced. This chapter makes that distinction precise and then uses it.

Sections A2.1.1 and A2.1.2 say what a set is and how to write one down. Sections A2.1.3 and A2.1.4 compare sets and combine them; the one idea that runs through both is to decide, element by element, where each element goes. Sections A2.1.5 and A2.1.6 match the elements of one set with those of another, which is what a function is. The language is used by every later chapter of this book, starting with the next one.

Think of the graph of $y=x^2$ from Chapter A1.6. A horizontal line at height $4$ meets it twice. If the inputs are $-2$ and $2$, how many outputs should you list? The answer depends on whether you are recording the two input-output pairs or just the set of values.

### What you need

- Solving linear and quadratic equations and inequalities (A1.2, A1.5, A1.8).
- Function notation and graphs (A1.6).
- The multiplication principle and binomial coefficients $\binom nk$ (C1.1, C1.4).`
  },
  sections: {
    "A2.1.1": {
      body: String.raw`A __set__ is a collection of objects, called its __elements__, described precisely enough that every object either belongs to it or does not. We write $x\in A$ when $x$ is an element of $A$, and $x\notin A$ when it is not. Two things follow from the definition and are used constantly:

- an element is in the set or not; it is never "in it twice", so $\{1,1,2\}$ and $\{1,2\}$ are the same set;
- order does not matter, so $\{1,2\}=\{2,1\}$.

Two sets are __equal__ when they have exactly the same elements. "The tall students in the class" is not a set in this sense, because "tall" does not decide membership.

The __empty set__ $\varnothing$ has no elements. A set with finitely many elements is __finite__, and the number of its elements, its __size__, is written $|A|$. The number sets have standard names: $\mathbb Z$ (integers), $\mathbb Q$ (rational numbers) and $\mathbb R$ (real numbers). Books disagree on whether $\mathbb N$ contains $0$; in this book $\mathbb N=\{1,2,3,\dots\}$, and a problem that means something else says so.

An element and the set containing only that element are different objects: $2$ is a number, while $\{2\}$ is a set with one element. A set may even have sets as elements.

{{item:c-member}}

### How many elements?

Most sets in this book are described by a condition, and the first question about such a set is often its size. When the condition is an equation, the size is the number of distinct solutions, and the coefficient in front of the highest power deserves a second look.

{{item:ex-param}}

{{item:c-one-elem}}

### Practice

{{item:p-one-elem}}

{{item:p-cool}}

{{item:p-col12}}`
    },
    "A2.1.2": {
      body: String.raw`The same set can be written in several ways, and choosing the right one is often half the work.

- __Roster notation__ lists the elements: $\{2,4,6,8\}$. It is clear but works only for small sets, or with "$\dots$" when the pattern is unmistakable, as in $\{1,4,9,16,\dots\}$.
- __Set-builder notation__ gives a condition: $\{x\in\mathbb Z: 0<x<10,\ x \text{ even}\}$ is read "the integers $x$ with $0<x<10$ and $x$ even". The part before the colon says where $x$ comes from, and changing it changes the set.
- __Interval notation__ describes sets of real numbers between two endpoints: $[a,b]$ includes both endpoints, $(a,b)$ neither, $[a,b)$ only $a$, and $(a,\infty)$ is everything greater than $a$. A solution set made of several pieces is written with $\cup$ ("or"), as in $(-\infty,-1]\cup[3,\infty)$.

{{item:c-roster}}

{{fig:numline}}

{{item:ex-repr}}

The part before the colon is easy to overlook. A careful solution writes the solution set of an inequality in interval notation, checks each endpoint separately (is it included, or excluded because a denominator vanishes?), and only then restricts to integers if the problem asks for them.

### Practice

{{item:p-utah09}}

{{item:p-utah19}}

{{item:p-hmmt16}}`
    },
    "A2.1.3": {
      body: String.raw`A set $A$ is a __subset__ of $B$, written $A\subseteq B$, if every element of $A$ is an element of $B$. Two sets are equal exactly when each is a subset of the other, and this is how equality of sets is usually proved. If $A\subseteq B$ and $A\ne B$, then $A$ is a __proper subset__ of $B$, written $A\subsetneq B$. The empty set is a subset of every set, because it has no element that could fail to be in $B$.

{{item:c-subsets3}}

### Why there are $2^n$ subsets

Listing the subsets of $\{a,b,c\}$ is easiest in an order that makes the pattern visible: first those without $c$, which are the four subsets of $\{a,b\}$, and then the same four with $c$ added. Adding one element to a set doubles its number of subsets. The same observation, made for every element at once, is the reason.

:::theorem thm-subsets | Number of subsets | ; subset count
A set with $n$ elements has exactly $2^n$ subsets. Of these, $2^n-1$ are proper, and when $n\ge1$, $2^n-2$ are nonempty and proper.
:::

__Proof.__ To build a subset of $\{x_1,\dots,x_n\}$, decide for each element in turn whether it is in or out. These are $n$ independent choices with two options each, so by the multiplication principle there are $2^n$ ways, and different decisions give different subsets. The set itself is the one subset that is not proper, and when $n\ge1$ the empty set is a different one that is not nonempty. $\square$

The proof is worth more than the formula. Many subset problems are solved the same way: decide, element by element, what may happen to that element, and multiply.

{{item:c-proper}}

{{item:ex-umd13}}

The idea of {{ref:ex-umd13}}, counting by element instead of by subset, is the main tool of this section. It fails only when the elements' decisions are not independent, as when the subsets must have a fixed size; that is a binomial coefficient, not a power of $2$.

### Subsets with a parameter

When a set is defined by an equation with a parameter, "$B\subseteq A$" becomes a condition on the parameter. The case students forget is the empty set, which is a subset of everything.

{{item:ex-contain}}

### Practice

{{item:p-ahsme72}}

{{item:p-umd18}}

{{item:p-lehigh15}}

{{item:p-hmmt10}}

{{item:p-hmmt05}}`
    },
    "A2.1.4": {
      body: String.raw`Sets combine in three basic ways. The __intersection__ $A\cap B$ is the set of elements in both $A$ and $B$; the __union__ $A\cup B$ is the set of elements in at least one of them; the __difference__ $A\setminus B$ is the set of elements of $A$ that are not in $B$. Sets with no common element, $A\cap B=\varnothing$, are __disjoint__.

In a problem all the sets usually live inside one larger set $U$, the __universal set__ (the students of a class, the integers from $1$ to $100$). The __complement__ of $A$ is $A^c=U\setminus A$, everything in $U$ that is not in $A$. A complement depends on $U$: the complement of the even numbers is the odd numbers in $\mathbb Z$, but not in $\mathbb R$.

{{fig:venn}}

A __Venn diagram__ ({{ref:fig:venn}}) shows two sets as overlapping regions. The diagram suggests identities, such as $A\setminus B=A\cap B^c$, but it is not a proof; a proof follows one element and shows that it is in the left side exactly when it is in the right side.

{{item:c-demorgan}}

:::theorem thm-demorgan | De Morgan's laws | De Morgan's laws
For subsets $A$ and $B$ of a universal set $U$,
$$\begin{gathered}(A\cup B)^c=A^c\cap B^c,\\(A\cap B)^c=A^c\cup B^c.\end{gathered}$$
:::

__Proof.__ An element $x$ of $U$ is in $(A\cup B)^c$ when it is not in $A\cup B$, that is, when it is in neither $A$ nor $B$; and that says exactly $x\in A^c$ and $x\in B^c$. For the second law, $x$ is in $(A\cap B)^c$ when it fails to be in both, that is, when it is missing from at least one of them: $x\in A^c\cup B^c$. $\square$

In words: "not (this or that)" is "not this and not that". Complements turn unions into intersections, and the reverse.

### Counting a union

{{item:c-venn}}

The numbers in {{ref:c-venn}} fit the diagram: the elements of $A\cup B$ fall into three disjoint regions, $x$ elements only in $A$, $y$ in both and $z$ only in $B$.

:::theorem thm-union | Size of a union | ; union count
For finite sets $A$ and $B$,
$$|A\cup B|=|A|+|B|-|A\cap B|.$$
In particular $|A\cup B|=|A|+|B|$ when $A$ and $B$ are disjoint.
:::

__Proof.__ With the regions of {{ref:fig:venn}}, $|A|+|B|=(x+y)+(y+z)$ counts the $y$ common elements twice, and subtracting $|A\cap B|=y$ leaves $x+y+z=|A\cup B|$. $\square$

The same count for three or more sets is the principle of inclusion and exclusion (Chapter C2.2); in this chapter, two sets and their complements are enough.

The complement is often the shortest route: to count what is in neither $A$ nor $B$, count $A\cup B$ and subtract it from $U$. That is De Morgan's law, $(A\cup B)^c=A^c\cap B^c$, used as a count.

{{item:ex-aime17}}

{{item:ex-lehigh21}}

### Where each element goes

The element-by-element idea of Section A2.1.3 extends to two sets. For two subsets $A$ and $B$ of $U$, each element of $U$ is in exactly one of four regions: $A$ only, $B$ only, both, or neither. A pair $(A,B)$ is the same thing as a choice of region for every element, and conditions on $A$ and $B$ become conditions on the allowed regions.

{{item:ex-amc08}}

### Practice

{{item:p-utah12}}

{{item:p-umd26}}

{{item:p-mmaths24}}

{{item:p-amc19}}`
    },
    "A2.1.5": {
      body: String.raw`To compare two sets, we match their elements.

:::definition def-mapping | Mapping | ; mapping
A __mapping__ (or function) $f:A\to B$ from a set $A$ to a set $B$ assigns to each element $a$ of $A$ exactly one element $f(a)$ of $B$, its __image__. The set $A$ is the __domain__ of $f$. The __image__ of $f$ is the set $f(A)=\{f(a): a\in A\}$ of all values. For $b\in B$, the __preimage__ of $b$ is the set of all $a$ with $f(a)=b$.

- $f$ is __one-to-one__ if different elements have different images: $f(a)=f(a')$ only when $a=a'$.
- $f$ is __onto__ if every element of $B$ is an image: $f(A)=B$.
- $f$ is a __one-to-one correspondence__ (a __bijection__) if it is both.
:::

{{fig:maps}}

"Each element of $A$, exactly one image" has two halves, and a rule can fail either one: it may leave some element of $A$ without an image, or give it two. Nothing is required of $B$: an element of $B$ may be the image of many elements, or of none ({{ref:fig:maps}}).

{{item:c-image}}

### Counting mappings

{{item:c-maps}}

:::theorem thm-maps | Number of mappings | ; mapping count
Let $|A|=m$ and $|B|=n$. There are $n^m$ mappings $A\to B$. If $m\le n$, exactly $n(n-1)(n-2)\cdots(n-m+1)$ of them are one-to-one; in particular there are $n!$ one-to-one correspondences from a set of $n$ elements to itself.
:::

__Proof.__ A mapping is a choice of image for each of the $m$ elements of $A$, with $n$ options each: $n^m$ choices. For a one-to-one mapping, the first element has $n$ options, the second must avoid the first image ($n-1$ options), and so on. $\square$

{{ref:thm-subsets}} is a special case. A subset $S$ of $A$ is the same thing as the mapping $A\to\{0,1\}$ that sends the elements of $S$ to $1$ and the others to $0$, and there are $2^m$ such mappings. This matching of subsets with mappings is itself a one-to-one correspondence.

### Counting with a correspondence

If there is a one-to-one correspondence between two finite sets, they have the same size. So a set that is hard to count can be counted by matching it with one that is easy. The matching must be checked in both directions: different objects go to different objects, and every object of the second set is reached.

{{item:ex-utah12}}

The correspondence in {{ref:ex-utah12}} works because $1$ is odd; with no odd element available, toggling would not change the parity, and the two kinds of subsets need not be equally many (every subset of $\{2,4\}$ has an even sum).

{{item:ex-hmmt09}}

### Practice

{{item:p-umd24}}

{{item:p-mmaths15}}

{{item:p-onto}}

{{item:p-inc}}`
    },
    "A2.1.6": {
      body: String.raw`A function of a real variable, $y=f(x)$, is a mapping whose domain is a set of real numbers, with real values. Its __range__ is its image, the set of values it takes. Here $x$ is the __independent variable__ and $y$ the __dependent variable__.

:::definition def-function | Function | function
A real __function__ consists of a domain $D\subseteq\mathbb R$ and a rule that assigns to each $x$ in $D$ exactly one real number $f(x)$. Two functions are __equal__ when they have the same domain and the same value at every point of it.
:::

When a function is given by a formula alone, its domain is understood to be every real $x$ for which the formula makes sense (no zero denominator, no even root of a negative number); this is its __natural domain__. The definition has a consequence that surprises students: two formulas that simplify to the same expression need not define the same function, because simplifying can change the domain. The graph of a function meets each vertical line at most once, because each $x$ has only one value.

{{item:c-samefn}}

{{item:ex-ahsme92}}

### Reading the domain from the conditions

Sometimes a problem does not give the domain at all, only conditions the function must satisfy, and the domain has to be deduced from them.

{{item:ex-amc06}}

### Practice

{{item:p-ahsme54}}

{{item:p-ahsme55}}

{{item:p-range}}`
    },
    "A2.1.7": {
      body: String.raw`The definition of a set asked only for a precise condition. It seems that any precise condition should define a set. In 1901 Bertrand Russell showed that this cannot be right.

Some sets are elements of themselves (the set of all sets with more than one element has more than one element), and most are not. Let $R$ be the set of all sets that are not elements of themselves. Is $R$ an element of itself?

{{item:c-russell}}

The same knot appears in the barber of a village who shaves exactly those villagers who do not shave themselves: does he shave himself? Either answer contradicts the rule, so no such barber exists. The rule has to be tested on the one person it did not have in mind, the barber.

{{item:ex-barber}}

Mathematicians resolved the paradox in the way of the second village. A set-builder condition may only select elements from a set already known to exist, as in $\{x\in\mathbb R: x^2<2\}$. The new set is then allowed to turn out to be outside the set it was selected from, just as that barber lives outside the village. That is one reason the part before the colon matters. The practice problems carry this out for the subsets of a given set.

### Practice

{{item:p-diag}}

{{item:pp-diag}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A set is determined by its elements: repetition and order do not matter, and $\{a\}$ is not $a$. The same set can be written in roster, set-builder or interval notation, and the set an element is drawn from is part of the description. A set with $n$ elements has $2^n$ subsets ({{ref:thm-subsets}}); complements turn unions into intersections ({{ref:thm-demorgan}}); $|A\cup B|=|A|+|B|-|A\cap B|$ ({{ref:thm-union}}). A mapping $A\to B$ gives each element of $A$ exactly one image; there are $|B|^{|A|}$ of them ({{ref:thm-maps}}), and a one-to-one correspondence proves two sets the same size. A function's domain is part of the function.

### Signals to look for

- A set described by an equation with a parameter: check the case where the leading coefficient vanishes, and the empty set.
- A count over all subsets, or over pairs and triples of sets: decide what can happen to each element, and multiply.
- "Neither", "not", "at least one": count the complement of a union.
- Two sets that look equally large: look for a one-to-one correspondence, such as toggling one element.
- Two formulas that simplify to the same thing: compare their domains.

### Where this goes next

Chapter A2.2 begins the study of particular families of functions with powers and exponentials, where the domain of $x^\alpha$ already depends on $\alpha$. Composites and inverses are Chapter A2.8. The principle of inclusion and exclusion for three or more sets is Chapter C2.2, and counting by one-to-one correspondence is developed in Chapter C2.3.

### Reference cards

- [[counting-functions]] Counting the mappings $A\to B$, and the one-to-one ones.
- [[nested-subset-pairs]] Pairs of subsets, counted by deciding where each element goes.
- [[subset-sum-facts]] Sums over all subsets of a set, taken element by element.
- [[complementary-counting]] Counting the elements that fail a condition, then subtracting.`
  },
  items: {
    "open-values": {
      kind: "checkpoint",
      q: String.raw`Choose $a$ and $b$ from $\{1,2,3,4\}$ (they may be equal). There are $16$ choices of the pair $(a,b)$. How many different values does $\dfrac ab$ take?`,
      answer: "11",
      solution: String.raw`The value $1$ comes from four pairs, $(1,1),(2,2),(3,3),(4,4)$; the value $2$ from $(2,1)$ and $(4,2)$; the value $\tfrac12$ from $(1,2)$ and $(2,4)$. Every other value comes from one pair. So $16-3-1-1=11$ different values: $1,2,3,4,\tfrac12,\tfrac32,\tfrac13,\tfrac23,\tfrac43,\tfrac14,\tfrac34$.`
    },
    "c-member": {
      kind: "checkpoint",
      q: String.raw`Let $A=\{1,\{2\},\varnothing\}$. Which statement is __false__?`,
      choices: [String.raw`$\{2\}\in A$`, String.raw`$2\in A$`, String.raw`$\varnothing\in A$`, String.raw`$|A|=3$`],
      answer: "B",
      solution: String.raw`The elements of $A$ are $1$, the set $\{2\}$ and the empty set: three elements, so $|A|=3$, and $\{2\}\in A$ and $\varnothing\in A$ are true. The number $2$ is an element of $\{2\}$, not of $A$.`
    },
    "ex-param": {
      kind: "example",
      title: "A size that depends on a parameter",
      problem: String.raw`For which real numbers $a$ does the set $\{x\in\mathbb R: ax^2+2x+1=0\}$ have exactly one element? For which does it have two, and for which none?`,
      solution: String.raw`The size of the set is the number of distinct real solutions, and the equation is not always quadratic: it is quadratic only when $a\ne0$.

__When $a=0$.__ The equation is $2x+1=0$, with the single solution $x=-\tfrac12$. The set is $\{-\tfrac12\}$, with one element.

__When $a\ne0$.__ The quadratic has discriminant $4-4a$. It has two distinct real roots when $4-4a>0$, one double root when $4-4a=0$, and none when $4-4a<0$. A double root is one element: at $a=1$ the equation is $(x+1)^2=0$ and the set is $\{-1\}$.

__Together.__ One element for $a=0$ and $a=1$; two elements for $a<1$ with $a\ne0$; none for $a>1$.

The value $a=0$ is the one most solutions miss: "one element" was read as "discriminant zero", which assumes the equation is quadratic. Whenever the leading coefficient contains the parameter, the case where it vanishes is checked separately.`
    },
    "c-one-elem": {
      kind: "checkpoint",
      q: String.raw`The set $\{x\in\mathbb R: x^2-6x+k=0\}$ has exactly one element. Find $k$.`,
      answer: "9",
      solution: String.raw`The equation is quadratic for every $k$, so it needs a double root: $36-4k=0$, $k=9$, and the set is $\{3\}$.`
    },
    "p-one-elem": {
      kind: "practice",
      problem: String.raw`For how many real numbers $k$ does the set $\{x\in\mathbb R: (k-1)x^2+4x-2=0\}$ have exactly one element?`,
      answer: "2",
      solution: String.raw`If $k=1$, the equation is $4x-2=0$ and the set is $\{\tfrac12\}$. If $k\ne1$, it is quadratic and needs discriminant zero: $16+8(k-1)=0$, so $k=-1$, and then $-2x^2+4x-2=-2(x-1)^2$ gives the set $\{1\}$. Two values, $k=1$ and $k=-1$.`
    },
    "p-col12": {
      kind: "practice", slug: "2012-columbus-state-tournament-48",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $x=\dfrac{5n+2m}{10}$, so $X$ is the set of numbers $\dfrac k{10}$ where $k=5n+2m$ with $0\le n,m\le100$. Each element counts once, however many pairs $(n,m)$ produce it, so the task is to find which $k$ occur.

__Which $k$.__ For a fixed $n$, the values $5n+2m$ are the numbers of the same parity as $n$ from $5n$ to $5n+200$. The runs for $n$ and $n+2$ start $10$ apart, so they overlap. The even $n=0,2,\dots,100$ therefore give every even $k$ from $0$ to $700$ ($351$ values), and the odd $n=1,3,\dots,99$ every odd $k$ from $5$ to $695$ ($346$ values). So $|X|=697$.

__The sum.__ The map $k\mapsto700-k$ (replace $n,m$ by $100-n,100-m$) sends $X$ onto itself, so its elements pair off with average $\dfrac{700}{10\cdot2}=35$. The sum is $35\cdot697=24395$, choice (d).`
    },
    "p-cool": {
      kind: "practice", slug: "2008-umd-hsmc-part-i-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Suppose a cool set $X$ had two or more elements. Let $M$ be its largest element and $a$ another one. Then $a+M\in X$, but $a+M>M$, contradicting the choice of $M$. So a cool set has exactly one element. Conversely every one-element set $\{k\}$ is cool, because condition (3) asks nothing when there are no two distinct elements. There are $2008$ cool sets, choice (C).`
    },
    "c-roster": {
      kind: "checkpoint",
      q: String.raw`How many elements does $\{n\in\mathbb Z: n^2\le2n+15\}$ have?`,
      answer: "9",
      solution: String.raw`$n^2-2n-15=(n-5)(n+3)\le0$ means $-3\le n\le5$. The integers $-3,-2,\dots,5$ are $9$ elements. Over $\mathbb R$ the same condition gives the interval $[-3,5]$, an infinite set.`
    },
    "ex-repr": {
      kind: "example",
      title: "One condition, three sets",
      problem: String.raw`Write each set in roster or interval notation:
(a) $\{x\in\mathbb R: x^2<2x+3\}$; (b) its complement in $\mathbb R$; (c) $\{n\in\mathbb Z: n^2<2n+3\}$.`,
      solution: String.raw`__The inequality.__ $x^2-2x-3=(x+1)(x-3)<0$ holds exactly when $x$ is strictly between the roots.

__(a)__ $(-1,3)$, with both endpoints excluded because at $x=-1$ and $x=3$ the two sides are equal ({{ref:fig:numline}}).

__(b)__ The complement is $\{x\in\mathbb R: x^2\ge2x+3\}=(-\infty,-1]\cup[3,\infty)$. The endpoints change sides: they were excluded from (a), so they belong to its complement. Negating "$<$" gives "$\ge$", not "$>$".

__(c)__ The same condition, read in $\mathbb Z$, keeps only the integers of $(-1,3)$: $\{0,1,2\}$. The set the variable is drawn from changed the answer from an interval to three numbers.`
    },
    "p-utah09": {
      kind: "practice", slug: "2009-utah-state-math-contest-junior-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Do not multiply by $x-3$, whose sign is unknown. Instead, $\dfrac{x-6}{x-3}-2=\dfrac{-x}{x-3}\ge0$, that is, $\dfrac x{x-3}\le0$. The quotient is zero at $x=0$, undefined at $x=3$, and negative between them. The solution set is $\{x\mid 0\le x<3\}$, choice (d): $0$ is included, $3$ is not.`
    },
    "p-utah19": {
      kind: "practice", slug: "2019-utah-state-math-contest-senior-35",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Find each set with a sign chart, watching the endpoints and the isolated points.

__$A$.__ $\dfrac{(x-3)(x+3)}{x+2}\le0$ on $(-\infty,-3]\cup(-2,3]$.

__$B$.__ $3x^2(x+3)(x-3)^2\le0$: the factors $3x^2$ and $(x-3)^2$ are never negative, so either one of them is zero ($x=0$ or $x=3$) or $x+3\le0$. So $B=(-\infty,-3]\cup\{0,3\}$.

__$C$.__ $\dfrac{(x-3)(x-2)^3}{x+3}\le0$ on $(-\infty,-3)\cup[2,3]$; $x=-3$ is excluded by the denominator.

__The intersection.__ On $(-\infty,-3)$ all three hold; $x=-3$ is not in $C$; $0$ is not in $C$; $3$ is in all three. So $A\cap B\cap C=(-\infty,-3)\cup\{3\}$, which is none of (a)–(d): choice (e). The isolated point $3$ is what the other choices lose.`
    },
    "p-hmmt16": {
      kind: "practice", slug: "2016-hmmt-february-algebra-3",
      answer: "7294927",
      solution: String.raw`__Listing the set by its structure.__ A digit sum of $2$ means either one digit $2$ and the rest $0$, or two digits $1$ and the rest $0$. In set-builder form, $A=\{10^i+10^j: 0\le i\le j\}$ with the bound $n\le10000$; the case $i=j$ gives $2\cdot10^i$. Since $10000$ itself has digit sum $1$, the positions are $0$ to $3$, and $A$ has $4+\binom42=10$ elements:
$$\begin{aligned}A=\{&2,11,20,101,110,\\&200,1001,1010,1100,2000\}.\end{aligned}$$

Their squares are $4$, $121$, $400$, $10201$, $12100$, $40000$, $1002001$, $1020100$, $1210000$, $4000000$, whose sum is $7294927$.`
    },
    "c-subsets3": {
      kind: "checkpoint",
      q: String.raw`How many subsets does $\{a,b,c\}$ have? Count the empty set and the set itself.`,
      answer: "8",
      solution: String.raw`$\varnothing,\{a\},\{b\},\{c\},\{a,b\},\{a,c\},\{b,c\},\{a,b,c\}$: eight.`
    },
    "c-proper": {
      kind: "checkpoint",
      q: String.raw`How many nonempty proper subsets does $\{1,2,3,4,5\}$ have?`,
      answer: "30",
      solution: String.raw`$2^5=32$ subsets, less the empty set and the whole set: $30$.`
    },
    "ex-umd13": {
      kind: "example", slug: "2013-umd-hsmc-part-i-15",
      title: "Count by element, not by subset",
      solution: String.raw`Listing $512$ subset sums is hopeless, so change what is counted. The final total is a sum of contributions: each time an element $k$ is in a subset $A$, it adds $k$ to that subset's sum.

__How often is $k$ counted?__ It is counted once for each subset that contains it. A subset containing $k$ is $\{k\}$ together with any subset of the other eight elements, so there are $2^8=256$ of them ({{ref:thm-subsets}}).

__The total.__ Each of $1,2,\dots,9$ contributes $256$ times its value: $256(1+2+\dots+9)=256\cdot45=11520$, choice (E).

__A check.__ For $S=\{1,2\}$ the subsets have sums $0,1,2,3$, total $6$, and the formula gives $2^1(1+2)=6$.`
    },
    "ex-contain": {
      kind: "example",
      title: "A subset condition on a parameter",
      problem: String.raw`Let $A=\{x\in\mathbb R: x^2-3x+2=0\}$.
(a) For which $a$ is $\{x\in\mathbb R: x^2-ax+a-1=0\}\subseteq A$?
(b) For which $b$ is $\{x\in\mathbb R: x^2-bx+2=0\}\subseteq A$?`,
      solution: String.raw`First, $A=\{1,2\}$.

__(a)__ The quadratic factors: $x^2-ax+a-1=(x-1)\bigl(x-(a-1)\bigr)$, so its solution set is $\{1,a-1\}$, which is never empty and already contains $1$. It lies inside $A$ exactly when $a-1\in\{1,2\}$, that is, $a=2$ or $a=3$. (At $a=2$ the set is $\{1\}$, a double root.)

__(b)__ Now the set can be empty, and the empty set is a subset of $A$. Its elements are real roots of $x^2-bx+2$, whose product is $2$.
- No real roots: $b^2-8<0$, that is, $-2\sqrt2<b<2\sqrt2$. The set is $\varnothing\subseteq A$.
- One double root $r$: then $r^2=2$, so $r=\pm\sqrt2\notin A$. Not a subset.
- Two roots: both must be in $A=\{1,2\}$, so they are $1$ and $2$ (product $2$, as required), and $b=1+2=3$.

So the answer is $-2\sqrt2<b<2\sqrt2$ or $b=3$. A solution that tested only "both roots in $A$" would give $b=3$ alone and lose an entire interval.`
    },
    "p-ahsme72": {
      kind: "practice", slug: "1972-ahsme-4",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$X$ must contain $1$ and $2$; each of $3,4,5$ is in or out freely. That is $2^3=8$ sets, choice (D).`
    },
    "p-umd18": {
      kind: "practice", slug: "2018-umd-hsmc-part-i-11",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The condition ties $x$ to $11-x$, so the elements come in five pairs $\{1,10\},\{2,9\},\{3,8\},\{4,7\},\{5,6\}$, and a balanced set contains each pair entirely or not at all. Deciding pair by pair gives $2^5=32$ sets, of which $31$ are nonempty, choice (D).`
    },
    "p-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-17",
      answer: "3",
      solution: String.raw`Count the complement. If $|B|=k$, the subsets of $A$ that miss $B$ are the subsets of the other $26-k$ letters: $2^{26-k}$ of them, a fraction $2^{-k}$ of all $2^{26}$ subsets. So the fraction that meets $B$ is $1-2^{-k}=\tfrac78$, and $k=3$.`
    },
    "p-hmmt10": {
      kind: "practice", slug: "2010-hmmt-february-combinatorics-1",
      hints: [String.raw`Where does $1$ lead under repeated doubling? Which other numbers are tied together in the same way?`],
      answer: "180",
      solution: String.raw`The condition only links $x$ with $2x$, so split $S$ into the chains $1\to2\to4\to8$, $3\to6$, $5\to10$, $7$, $9$. The decisions in different chains are independent.

In a chain, once an element is in $T$, everything after it must be in $T$. So $T$ meets the chain in an end segment: for $1,2,4,8$ there are $5$ choices ($\varnothing,\{8\},\{4,8\},\{2,4,8\},\{1,2,4,8\}$), for each two-element chain $3$, and for $7$ and $9$ two each. The number of sets $T$ is $5\cdot3\cdot3\cdot2\cdot2=180$.`
    },
    "p-hmmt05": {
      kind: "practice", slug: "2005-hmmt-february-combinatorics-2",
      hints: [String.raw`Once the smallest element is chosen, which elements are free to be in or out?`],
      answer: "1365",
      solution: String.raw`Let the smallest element be $a$; then the largest is $13-a$, which needs $a<13-a$, so $a\le6$ (a one-element set would need $2a=13$). The elements strictly between $a$ and $13-a$, of which there are $12-2a$, are each in or out freely. So the count is
$$\begin{aligned}\sum_{a=1}^{6}2^{12-2a}&=2^{10}+2^8+2^6+2^4+2^2+2^0\\&=1{,}365.\end{aligned}$$`
    },
    "c-demorgan": {
      kind: "checkpoint",
      q: String.raw`Which set is always equal to $(A\cup B)^c$?`,
      choices: [String.raw`$A^c\cup B^c$`, String.raw`$A^c\cap B^c$`, String.raw`$A\cap B$`, String.raw`$(A\cap B)^c$`],
      answer: "B",
      solution: String.raw`An element is outside $A\cup B$ when it is in neither set: outside $A$ and outside $B$. The choice $A^c\cup B^c$ also contains the elements of $A$ that are not in $B$, which are inside $A\cup B$.`
    },
    "c-venn": {
      kind: "checkpoint",
      q: String.raw`Sets $A$ and $B$ have $|A|=20$, $|B|=15$ and $|A\cup B|=28$. How many elements are in both?`,
      answer: "7",
      solution: String.raw`$20+15=35$ counts every element of $A\cup B$ once and the common ones twice, so the $35-28=7$ extra counts are the common elements.`
    },
    "ex-aime17": {
      kind: "example", slug: "2017-aime-ii-1",
      title: "Neither one nor the other",
      solution: String.raw`"Subsets of neither $P=\{1,2,3,4,5\}$ nor $Q=\{4,5,6,7,8\}$" is a complement. Let $U$ be the set of all $2^8=256$ subsets of $\{1,\dots,8\}$, and let $\mathcal A$ and $\mathcal B$ be the families of subsets of $P$ and of $Q$. We want $|(\mathcal A\cup\mathcal B)^c|$.

__The union.__ $|\mathcal A|=|\mathcal B|=2^5=32$. A set is a subset of both $P$ and $Q$ exactly when it is a subset of $P\cap Q=\{4,5\}$, so $|\mathcal A\cap\mathcal B|=2^2=4$. By {{ref:thm-union}}, $|\mathcal A\cup\mathcal B|=32+32-4=60$.

The subsets of neither number $256-60=196$.

The elements of these "sets" are themselves sets, but nothing changed: the union count needs only to know what the two families have in common.`
    },
    "ex-lehigh21": {
      kind: "example", slug: "2021-lehigh-math-contest-10",
      title: "Count the students who are missing something",
      solution: String.raw`Four overlapping languages would need many regions. The complements are simpler.

__The complements.__ $10$ students do not study Spanish, $20$ not French, $30$ not German, $40$ not Italian: $100$ in all. Since no student studies all four, every one of the $100$ students is in at least one of these complements. So $100$ students account for $100$ memberships of the complements, with each student counted at least once: every student is counted exactly once. In other words, the four complements are disjoint, and each student misses exactly one language ({{ref:fig:strip}}).

{{fig:strip}}

Now a student studies both Spanish and French exactly when the language they miss is German or Italian: $30+40=70$ students.

__Existence.__ The data are consistent: put $10,20,30,40$ students in the four blocks, each studying the three languages other than their own; this gives $90,80,70,60$ students for the four languages, and no student takes all four.`
    },
    "ex-amc08": {
      kind: "example", slug: "2008-amc-10a-23",
      title: "Assign each element to a region",
      solution: String.raw`Think of a pair $(A,B)$ as a choice, for each element, of where it goes. Since $A\cup B=S$, no element is in neither set.

__The common elements.__ Exactly two elements are in both sets: $\binom52=10$ choices.

__The others.__ Each of the remaining three elements is in exactly one of the sets: $A$ only or $B$ only, $2^3=8$ ways. So there are $10\cdot8=80$ ordered pairs $(A,B)$.

__Order does not matter.__ The two sets in such a pair are always different (they differ on the three elements in exactly one of them), so each unordered selection was counted twice: $\tfrac{80}2=40$, choice (B).

Dividing by $2$ is right only because no pair has $A=B$; in {{ref:ch-aime93}} that case occurs and must be handled separately.`
    },
    "p-utah12": {
      kind: "practice", slug: "2012-utah-state-math-contest-junior-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$A\cap(A\cap B^c)=A\cap B^c$, and $(A\cap B^c)\cap B=\varnothing$, since no element is both in $B$ and not in $B$. The complement of $\varnothing$ is $U$, choice (d).`
    },
    "p-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-5",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The values $a^2+2^a$ increase with $a$, so $B$ has $50$ elements. Those in $A$ are at most $50$: $a=1,2,3,4$ give $3,8,17,32$, and $a=5$ already gives $57$. So $|A\cap B|=4$ and $|A\cup B|=50+50-4=96$, choice (E).`
    },
    "p-mmaths24": {
      kind: "practice", slug: "2024-mmaths-individual-5",
      answer: "3125",
      solution: String.raw`Decide, for each element, which of $A,B,C$ contain it. If it is in $B$, it is in neither $A$ nor $C$: one option. If it is not in $B$, it can be in $A$ or not and in $C$ or not: four options. So each element has $5$ options and there are $5^5=3{,}125$ triples.`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-10a-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$201^9=3^9\cdot67^9$, and its divisors are $3^a67^b$ with $0\le a,b\le9$. A divisor is a square when $a,b$ are even ($5\cdot5=25$ of them), a cube when $a,b\in\{0,3,6,9\}$ ($16$), and both when $a,b\in\{0,6\}$ ($4$). By {{ref:thm-union}}, $25+16-4=37$, choice (C).`
    },
    "c-image": {
      kind: "checkpoint",
      q: String.raw`The mapping $f:\{-2,-1,0,1,2,3\}\to\mathbb Z$ is given by $f(x)=x^2$. How many elements does its image have?`,
      answer: "4",
      solution: String.raw`The values are $4,1,0,1,4,9$, so the image is $\{0,1,4,9\}$. The preimage of $4$ is $\{-2,2\}$ and that of $2$ is empty; $f$ is not one-to-one.`
    },
    "c-maps": {
      kind: "checkpoint",
      q: String.raw`How many mappings are there from $\{1,2,3\}$ to $\{a,b\}$?`,
      answer: "8",
      solution: String.raw`Each of $1,2,3$ independently gets the image $a$ or $b$: $2\cdot2\cdot2=8$. (Two of them are constant; the other six are onto.)`
    },
    "ex-utah12": {
      kind: "example", slug: "2012-utah-state-math-contest-junior-18",
      title: "A correspondence by toggling one element",
      solution: String.raw`__The correspondence.__ For a subset $T$ of $\{1,\dots,9\}$, let $T'$ be $T$ with the element $1$ toggled: removed if it is there, added if it is not. The sum changes by $\pm1$, so $T\mapsto T'$ sends even-sum subsets to odd-sum ones. It is a one-to-one correspondence: toggling twice gives $T$ back, so different sets have different images and every odd-sum set is the image of one even-sum set.

So exactly half of the $2^9=512$ subsets have an even sum: $256$, including the empty set (sum $0$). The nonempty ones number $255$, choice (b).

Counting even-sum subsets directly would mean splitting by how many odd numbers are chosen, a sum of binomial coefficients; the correspondence avoids all of it.`
    },
    "ex-hmmt09": {
      kind: "example", slug: "2009-hmmt-february-combinatorics-4",
      title: "What the condition says about the image",
      solution: String.raw`__What $f(f(x))=f(x)$ means.__ Every value $y=f(x)$ satisfies $f(y)=y$: the function fixes every element of its image. Conversely, if $f$ fixes every element of its image, then $f(f(x))=f(x)$ for every $x$. So these functions are described by their image $I$, which is fixed pointwise, and by where the elements outside $I$ go, which is anywhere in $I$ ({{ref:fig:idem}}).

{{fig:idem}}

__Counting by the image.__ If $|I|=k$, choose $I$ in $\binom5k$ ways; the other $5-k$ elements each have $k$ possible images, and $I$ is then exactly the image of $f$. So the count is
$$\begin{aligned}\sum_{k=1}^5\binom5k k^{5-k}&=5\cdot1+10\cdot8+10\cdot9+5\cdot4+1\cdot1\\&=196.\end{aligned}$$

The condition looked like a statement about composing $f$ with itself; it became a statement about the image, which can be counted.`
    },
    "p-umd24": {
      kind: "practice", slug: "2024-umd-hsmc-part-i-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$x+f(x)+xf(x)=(x+1)(f(x)+1)-1$ is odd exactly when $(x+1)(f(x)+1)$ is even. For $x=1$ this always holds ($5$ choices of $f(1)$); for $x=0$ and $x=2$, $x+1$ is odd, so $f(x)+1$ must be even and $f(x)\in\{1,3,5\}$ ($3$ choices each). The images are chosen independently: $3\cdot5\cdot3=45$, choice (E).`
    },
    "p-mmaths15": {
      kind: "practice", slug: "2015-mmaths-individual-8",
      answer: "131071",
      solution: String.raw`$700=2^2\cdot5^2\cdot7$ has $3\cdot3\cdot2=18$ divisors, and $1$ is one of them. Toggling $1$ is a one-to-one correspondence between subsets of even sum and of odd sum, as in {{ref:ex-utah12}}, so exactly half of the $2^{18}$ subsets have an even sum. Removing the empty set leaves $2^{17}-1=131{,}071$.`
    },
    "p-onto": {
      kind: "practice",
      problem: String.raw`How many mappings from $\{1,2,3,4\}$ to $\{a,b\}$ are onto?`,
      answer: "14",
      solution: String.raw`Of the $2^4=16$ mappings, only the two constant ones miss an element of $\{a,b\}$, so $14$ are onto.`
    },
    "p-inc": {
      kind: "practice",
      problem: String.raw`How many functions $f:\{1,2,3\}\to\{1,2,3,4,5\}$ satisfy $f(1)<f(2)<f(3)$?`,
      answer: "10",
      solution: String.raw`Such a function is determined by its image, a $3$-element subset of $\{1,\dots,5\}$: list the subset in increasing order and give its elements to $1,2,3$. Conversely every $3$-element subset arises this way. This one-to-one correspondence gives $\binom53=10$ functions.`
    },
    "c-samefn": {
      kind: "checkpoint",
      q: String.raw`Each pair of formulas defines two functions on their natural domains. Which pair defines the same function?`,
      choices: [String.raw`$x$ and $\dfrac{x^2}x$`, String.raw`$x$ and $\sqrt{x^2}$`, String.raw`$|x|$ and $\sqrt{x^2}$`, String.raw`$x$ and $(\sqrt x)^2$`],
      answer: "C",
      solution: String.raw`$|x|$ and $\sqrt{x^2}$ are both defined for every real $x$ and agree everywhere. In (A) and (D) the values agree but the domains do not ($x\ne0$, and $x\ge0$); in (B) the domains agree but $\sqrt{x^2}=-x$ for $x<0$.`
    },
    "ex-ahsme92": {
      kind: "example", slug: "1992-ahsme-14",
      title: "Same simplification, different graphs",
      solution: String.raw`All three equations simplify to $y=x-2$, which is why the question is a trap. Compare the sets of points.

__I__ is the line $y=x-2$.

__II__ needs $x\ne-2$. For every other $x$, $\dfrac{x^2-4}{x+2}=x-2$. So its graph is the line without the point $(-2,-4)$.

__III__ has no denominator. For $x\ne-2$ it again gives $y=x-2$. But at $x=-2$ it reads $0\cdot y=0$, true for every $y$: the whole vertical line $x=-2$ belongs to the graph.

{{fig:graphs}}

The three graphs differ ({{ref:fig:graphs}}): choice (E). Note that III is not the graph of a function at all, since the vertical line $x=-2$ meets it infinitely often.`
    },
    "ex-amc06": {
      kind: "example", slug: "2006-amc-12a-18",
      title: "The conditions decide the domain",
      solution: String.raw`__Use the condition twice.__ If $x$ is in the domain, so is $\tfrac1x$, and the condition at $\tfrac1x$ reads $f\!\left(\tfrac1x\right)+f(x)=\tfrac1x$. The left side is the same as in the condition at $x$, whose right side is $x$. So $x=\tfrac1x$, that is, $x^2=1$: every $x$ in the domain is $1$ or $-1$.

__Both can be in it.__ The set $\{-1,1\}$ is closed under $x\mapsto\tfrac1x$, and $f(1)=\tfrac12$, $f(-1)=-\tfrac12$ satisfies $2f(\pm1)=\pm1$. So the largest possible domain is $\{-1,1\}$, choice (E).

Each of (A)–(D) would allow some $x$ with $x\ne\tfrac1x$, and with it a contradiction; a domain is not chosen to be large, it is whatever the conditions allow.`
    },
    "p-ahsme54": {
      kind: "practice", slug: "1954-ahsme-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Combine: $\dfrac{2x^2-x-4-x}{(x+1)(x-2)}=\dfrac{2(x^2-x-2)}{(x+1)(x-2)}=\dfrac{2(x+1)(x-2)}{(x+1)(x-2)}=2$ for every $x\ne-1,2$. So the expression has only the value $2$, choice (B). As a function it is the constant $2$ on the domain $\mathbb R\setminus\{-1,2\}$, not on $\mathbb R$.`
    },
    "p-ahsme55": {
      kind: "practice", slug: "1955-ahsme-49",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x\ne2$, $\dfrac{x^2-4}{x-2}=x+2$, and $x+2=2x$ only at $x=2$, which is not in the domain. So the graphs do not meet, choice (C).`
    },
    "p-range": {
      kind: "practice",
      problem: String.raw`The function $f(x)=\dfrac{2x+1}{x-3}$, on its natural domain, takes every real value except one. Which?`,
      answer: "2",
      solution: String.raw`A value $y$ is in the range when $\dfrac{2x+1}{x-3}=y$ has a solution $x\ne3$. Clearing the denominator, $x(y-2)=3y+1$. For $y\ne2$ this gives $x=\dfrac{3y+1}{y-2}$, which is never $3$ (that would need $3y+1=3y-6$). For $y=2$ it reads $0=7$, with no solution. So the range is $\mathbb R\setminus\{2\}$.`
    },
    "ex-barber": {
      kind: "example",
      title: "Three barbers",
      problem: String.raw`Which of these rules can a barber really follow?
1. The barber lives in the village and shaves exactly those villagers who do not shave themselves.
2. The barber lives outside the village and shaves exactly those villagers who do not shave themselves.
3. The barber lives in the village and shaves exactly those villagers who do shave themselves.`,
      solution: String.raw`For every villager other than the barber, each rule is clear. So ask what the rule says about the barber.

__Rule 1__ applies to the barber, who is a villager. If the barber does not shave himself, the rule says that he does. If he does, the rule says that he does not. Both answers are ruled out, so no barber can follow this rule.

__Rule 2__ speaks about villagers only, and the barber is not one of them. It says nothing about who shaves the barber, so there is nothing to contradict. The rule can be followed.

__Rule 3__ applies to the barber again. If he shaves himself, the rule says that he does. If he does not, the rule says that he does not. Either way it agrees with itself. The rule can be followed, but it does not decide whether the barber shaves himself.

So a rule that speaks about itself can be impossible, as in rule 1, or can leave a question open, as in rule 3. Limiting whom the rule is about, as in rule 2, avoids both. Russell's set has the form of rule 1: "is not an element of itself" plays the part of "does not shave himself".`
    },
    "p-diag": {
      kind: "practice",
      problem: String.raw`Each element $x$ of $A=\{1,2,3,4\}$ is given a subset $f(x)$ of $A$: $f(1)=\{2,3\}$, $f(2)=\{2,4\}$, $f(3)=\{1,2,3\}$ and $f(4)=\{1,2,3\}$. Let $D$ be the set of all $x$ in $A$ with $x\notin f(x)$. Find the sum of the elements of $D$.`,
      answer: "5",
      prompt: "Enter the number.",
      solution: String.raw`Test each element against its own set. $1\notin\{2,3\}$, so $1\in D$. $2\in\{2,4\}$ and $3\in\{1,2,3\}$, so neither is in $D$. $4\notin\{1,2,3\}$, so $4\in D$. Hence $D=\{1,4\}$, with sum $5$. Notice that $D$ is none of the four sets $f(1),\dots,f(4)$.`
    },
    "pp-diag": {
      kind: "practice", proof: true,
      problem: String.raw`Let $A$ be any set, and let $f$ give each element $x$ of $A$ a subset $f(x)$ of $A$. Show that the set $D=\{x\in A: x\notin f(x)\}$ is not equal to $f(d)$ for any $d$ in $A$.`,
      solution: String.raw`Suppose $D=f(d)$ for some $d$ in $A$, and ask whether $d$ is in $D$.

If $d\in D$, then $d$ satisfies the condition that defines $D$, so $d\notin f(d)=D$. If $d\notin D$, then $d\notin f(d)$, so $d$ satisfies the condition and $d\in D$. Both are impossible, so no such $d$ exists. $\square$

This is Russell's argument again, with one difference: $D$ selects its elements from a set $A$ that is already known to exist, so $D$ is a set, and the contradiction falls on the assumption $D=f(d)$. It says that no list of subsets of $A$ indexed by the elements of $A$ is complete. For a finite $A$ with $n$ elements we knew this already, because $2^n>n$.`
    },
    "c-russell": {
      kind: "checkpoint",
      q: String.raw`Let $R$ be "the set of all sets that are not elements of themselves". Which is true?`,
      choices: [String.raw`$R\in R$`, String.raw`$R\notin R$`, String.raw`Each of $R\in R$ and $R\notin R$ leads to a contradiction, so no such set $R$ exists`, String.raw`$R=\varnothing$`],
      answer: "C",
      solution: String.raw`If $R\in R$, then $R$ is one of the sets that are not elements of themselves, so $R\notin R$. If $R\notin R$, then $R$ satisfies the condition for membership, so $R\in R$. Both are impossible, so the description defines no set. (And $R$ is not empty: $\varnothing\notin\varnothing$, so $\varnothing$ would be an element of $R$.)`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-10b-21",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The first progression is $1,4,\dots,6{,}010$ (the numbers $\equiv1\pmod3$), the second $9,16,\dots,14{,}030$ (the numbers $\equiv2\pmod7$ from $9$ on). A common term is $\equiv16\pmod{21}$, lies in both ranges, so between $16$ and $6{,}010$: these are $16+21t$ for $0\le t\le285$, $286$ numbers. So $|S|=2004+2004-286=3{,}722$, choice (A).`
    },
    "r-aime90": {
      kind: "practice", slug: "1990-aime-1",
      hints: [String.raw`Among $1,2,\dots,n$, how many are removed?`],
      answer: "528",
      solution: String.raw`Among $1,\dots,n$, the removed numbers form the union of the squares and the cubes; their intersection is the sixth powers. So the number of terms up to $n$ is $n-\lfloor\sqrt n\rfloor-\lfloor\sqrt[3]n\rfloor+\lfloor\sqrt[6]n\rfloor$. At $n=528$: $\lfloor\sqrt{528}\rfloor=22$, $\lfloor\sqrt[3]{528}\rfloor=8$, $\lfloor\sqrt[6]{528}\rfloor=2$, so $528-22-8+2=500$. Since $528$ is neither a square nor a cube, it is the $500$th term.`
    },
    "r-aime01": {
      kind: "practice", slug: "2001-aime-i-2",
      answer: "651",
      solution: String.raw`Let $|\mathcal S|=n$ and its mean be $m$. The mean changes when $1$ is put in, so $1\notin\mathcal S$ (adding an element already present gives the same set), and $\mathcal S\cup\{1\}$ has $n+1$ elements; likewise for $2001$. Then $nm+1=(n+1)(m-13)$ and $nm+2001=(n+1)(m+27)$, which simplify to $m=13n+14$ and $m=1974-27n$. So $40n=1960$, $n=49$, and $m=651$.`
    },
    "r-ahsme89": {
      kind: "practice", slug: "1989-ahsme-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`First, the expression is defined for every real $x$: $\sqrt{x^2+1}>\sqrt{x^2}=|x|\ge-x$, so the denominator $x+\sqrt{x^2+1}$ is positive. Since $(\sqrt{x^2+1}+x)(\sqrt{x^2+1}-x)=1$, the fraction is $\sqrt{x^2+1}-x$, and the expression simplifies to $2x$. So the set is $\{x\in\mathbb R: 2x\in\mathbb Q\}$, which is the set of rational $x$: choice (B).`
    },
    "r-aime03": {
      kind: "practice", slug: "2003-aime-i-3",
      answer: "484",
      solution: String.raw`Count by element: an element is written once for every smaller element of $\mathcal S$. In increasing order the elements are $1,2,3,5,8,13,21,34$, so the $k$th of them is written $k-1$ times. The sum is $0\cdot1+1\cdot2+2\cdot3+3\cdot5+4\cdot8+5\cdot13+6\cdot21+7\cdot34=484$.`
    },
    "r-aime06": {
      kind: "practice", slug: "2006-aime-i-2",
      hints: [String.raw`What does a $90$-element subset leave out?`],
      answer: "901",
      solution: String.raw`Let $B$ be the complement of $\mathcal A$, a $10$-element subset; then $S=5{,}050-\Sigma(B)$, where $\Sigma(B)$ is the sum of $B$. The sum $\Sigma(B)$ ranges from $1+\dots+10=55$ to $91+\dots+100=955$, and takes every value in between: from any $10$-element set other than $\{91,\dots,100\}$, raise by $1$ the largest element $b$ with $b<100$ and $b+1\notin B$ (one exists, or $B$ would be $\{91,\dots,100\}$). This gives another $10$-element set whose sum is one larger, so the sums climb from $55$ to $955$ in steps of $1$. So $\Sigma(B)$, and with it $S$, takes $955-55+1=901$ values.`
    },
    "r-ahsme59": {
      kind: "practice", slug: "1959-ahsme-46",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`No day had rain both morning and afternoon, so each day is in exactly one of three regions: rain in the morning only ($a$ days), in the afternoon only ($b$), or none ($c$). Then $a+b=7$, the clear afternoons are $a+c=5$ and the clear mornings $b+c=6$. Adding, $2(a+b+c)=18$, so $d=9$, choice (B).`
    },
    "r-amc16": {
      kind: "practice", slug: "2016-amc-12a-11",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Complements give the sets: $100-42=58$ can sing, $35$ can dance, $71$ can act, $164$ memberships in all. Each student has one or two talents, so $164=100+t$, where $t$ is the number with two. So $t=64$, choice (E).`
    },
    "r-mbmt17": {
      kind: "practice", slug: "2017-mbmt-upper-counting-5",
      answer: "20",
      solution: String.raw`With $a$ mints and $\ell$ lollipops, "some but not all" excludes the full set, and also the empty set if "some" means at least one. Either way $M=2^a-c$ and $L=2^\ell-c$ with the same constant $c$, so $2^a-2^\ell=3840=4096-256=2^{12}-2^8$. A difference of two powers of $2$ determines them ($2^\ell(2^{a-\ell}-1)$ fixes the power of $2$ and then the odd part), so $a=12$, $\ell=8$ and $N=20$.`
    },
    "r-umd17": {
      kind: "practice", slug: "2017-umd-hsmc-part-i-15",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $k=|X\cap Y|$. Sums of elements add like sizes: the sum over $X\cup Y$ is the sum over $X$ plus the sum over $Y$ minus the sum over $X\cap Y$. So $1\cdot(200-k)=-1{,}000+1{,}000-(-4k)$, that is, $200-k=4k$, and $k=40$, choice (C).`
    },
    "r-amc8": {
      kind: "practice", slug: "2010-amc-8-20",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $n$ people, $|G\cup H|\le n$, so $|G\cap H|=|G|+|H|-|G\cup H|\ge\tfrac25n+\tfrac34n-n=\tfrac3{20}n$. Both fractions must give whole numbers, so $n$ is a multiple of $20$, and the bound is smallest, $3$, at $n=20$. It is attained: of $20$ people, let $8$ wear gloves and $15$ hats, with everyone wearing at least one. Choice (A).`
    },
    "r-empty": {
      kind: "practice",
      problem: String.raw`Let $A=\{x\in\mathbb R: x^2-5x+6=0\}$ and $B=\{x\in\mathbb R: mx=1\}$. Find the sum of all real $m$ for which $A\cup B=A$.`,
      answer: "5/6",
      solution: String.raw`$A\cup B=A$ means $B\subseteq A=\{2,3\}$. If $m=0$, then $B=\varnothing$, which is a subset. If $m\ne0$, then $B=\{\tfrac1m\}$, so $\tfrac1m\in\{2,3\}$ and $m=\tfrac12$ or $\tfrac13$. The sum is $0+\tfrac12+\tfrac13=\tfrac56$; including $m=0$ does not change the sum, but leaving it out of the list of values would be an error.`
    },
    "r-subset-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $A\cap B=A$ if and only if $A\subseteq B$.`,
      solution: String.raw`Suppose $A\subseteq B$. Always $A\cap B\subseteq A$. Conversely, an element of $A$ is also in $B$, hence in $A\cap B$. So $A\subseteq A\cap B$, and the two sets are equal.

Suppose $A\cap B=A$. An element of $A$ is then an element of $A\cap B$, so it is in $B$. Hence $A\subseteq B$.`
    },
    "ch-smt24": {
      kind: "practice", slug: "2024-smt-general-24",
      hints: [String.raw`If $1$ and $2$ cannot be told apart and neither can $1$ and $3$, what about $2$ and $3$?`],
      answer: "216",
      solution: String.raw`There are $8$ subsets of $\{1,2,3\}$, so $2^8=256$ families $F$. Count the families that are not distinguishing.

__When two elements look alike.__ Elements $1$ and $2$ cannot be told apart when every set of $F$ contains both or neither. There are $4$ such sets ($\varnothing$, $\{3\}$, $\{1,2\}$, $\{1,2,3\}$), so $2^4=16$ families do this.

__Disjoint cases.__ "Cannot be told apart" passes along: if $1$ looks like $2$ and $1$ looks like $3$, then $2$ looks like $3$. So a bad family either confuses all three elements or confuses exactly one pair. All three are confused when every set is $\varnothing$ or $\{1,2,3\}$: $2^2=4$ families. Exactly the pair $\{1,2\}$ is confused in $16-4=12$ families, and the same for the other two pairs.

Altogether the bad families number $4+3\cdot12=40$, and $256-40=216$ are distinguishing.`
    },
    "ch-aime93": {
      kind: "practice", slug: "1993-aime-8",
      hints: [String.raw`How do the counts of ordered and unordered pairs differ? Which ordered pairs have no partner?`],
      answer: "365",
      solution: String.raw`__Ordered pairs.__ For $A\cup B=S$, each of the six elements is in $A$ only, in $B$ only, or in both: $3^6=729$ ordered pairs $(A,B)$.

__Forgetting the order.__ A pair with $A\ne B$ is counted twice, as $(A,B)$ and $(B,A)$; the pair with $A=B$ is counted once. And $A=B$ with $A\cup B=S$ forces $A=B=S$: one such pair. So the number of selections is $\dfrac{729-1}2+1=365$.`
    },
    "ch-amc11": {
      kind: "practice", slug: "2011-amc-12a-21",
      hints: [String.raw`When is $f_n(x)$ defined, in terms of the domain of $f_{n-1}$?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $D_n$ be the domain of $f_n$. Then $x\in D_n$ exactly when $x\le n^2$ and $\sqrt{n^2-x}\in D_{n-1}$.

- $D_1=(-\infty,1]$.
- $D_2$: $0\le\sqrt{4-x}\le1$, so $3\le x\le4$.
- $D_3$: $3\le\sqrt{9-x}\le4$, so $9\le9-x\le16$ and $-7\le x\le0$.
- $D_4$: $\sqrt{16-x}\in[-7,0]$; a square root is never negative, so $\sqrt{16-x}=0$ and $D_4=\{16\}$.
- $D_5$: $\sqrt{25-x}=16$, so $D_5=\{-231\}$.
- $D_6$: $\sqrt{36-x}=-231$ is impossible, so $D_6=\varnothing$, and then every later domain is empty too.

So $N=5$, $c=-231$ and $N+c=-226$, choice (A).`
    },
    "ch-amc03": {
      kind: "practice", slug: "2003-amc-12a-25",
      hints: [String.raw`Which numbers can be in the range of a square root? What does that force on the domain, and so on the sign of $a$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The range of $f$ is a set of nonnegative numbers, so the domain must be too. Take $b>0$.

__$a>0$.__ $ax^2+bx=x(ax+b)\ge0$ also for every $x\le-\tfrac ba<0$, so the domain contains negative numbers. Impossible.

__$a=0$.__ $f(x)=\sqrt{bx}$ has domain $[0,\infty)$ and range $[0,\infty)$. This works.

__$a<0$.__ $x(ax+b)\ge0$ on $\left[0,-\tfrac ba\right]$. On this interval $ax^2+bx$ has its maximum $\tfrac{b^2}{-4a}$ at the vertex, so the range is $\left[0,\dfrac b{2\sqrt{-a}}\right]$. The two intervals agree when $-\tfrac ba=\dfrac b{2\sqrt{-a}}$, that is, $2\sqrt{-a}=-a$, which gives $a=-4$ (and $a=0$, excluded here). For $a=-4$ every $b>0$ works.

So $a=0$ and $a=-4$: two values, choice (C).`
    },
    "ch-aime13": {
      kind: "practice", slug: "2013-aime-ii-11",
      hints: [String.raw`If the constant value is $c$, what are $f(c)$, and $f$ of an element of the image?`, String.raw`Look at the image $I$ of $f$. What must be true of its elements other than $c$?`],
      answer: "399",
      solution: String.raw`__Structure.__ Let $f(f(x))=c$ for all $x$, and let $I$ be the image of $f$. For $y\in I$, say $y=f(x)$, we have $f(y)=f(f(x))=c$: every element of the image goes to $c$. In particular $c\in I$, so $f(c)=c$. Conversely, if $f(c)=c$, every element of $I$ goes to $c$, and every element of $A$ goes into $I$, then $f(f(x))=c$ for all $x$.

__Counting.__ Choose $c$ ($7$ ways) and $K=I\setminus\{c\}$ with $|K|=k$ ($\binom6k$ ways). The $6-k$ elements outside $I$ go into $I=K\cup\{c\}$, and each element of $K$ must be hit by at least one of them. Let $g(k)$ count those choices.
- $k=0$: all six go to $c$: $g=1$.
- $k=1$: five elements into $\{c,u\}$, not all to $c$: $2^5-1=31$.
- $k=2$: four elements into $\{c,u,v\}$, hitting both $u$ and $v$. The maps missing $u$ and those missing $v$ number $2^4$ each, and $1$ misses both, so by {{ref:thm-union}} $3^4-(16+16-1)=50$.
- $k=3$: three elements must hit three targets: $3!=6$.
- $k\ge4$: fewer outside elements than elements of $K$; impossible.

So $N=7\bigl(1+6\cdot31+15\cdot50+20\cdot6\bigr)=7\cdot1057=7399$, and the remainder is $399$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc8", "r-ahsme89", "r-empty", "r-ahsme59", "r-umd17", "r-mbmt17", "r-subset-proof", "r-amc16", "r-aime03", "r-amc04", "r-aime90", "r-aime01", "r-aime06"] },
  challenge: { title: "Challenge Problems", items: ["ch-smt24", "ch-aime93", "ch-amc11", "ch-amc03", "ch-aime13"] },
  marks: { veryHard: ["ch-aime13"] }
};
