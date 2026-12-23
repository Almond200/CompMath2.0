    "C1.2.3": {
      body: String.raw`How many different words can be made from the letters A, A, B, C? Before listing them, predict: how many of the words start with A, how many with B, how many with C?

A tempting guess is that each letter starts the same number of words. It doesn't. Let's count.

Give the two As labels for a moment, $A_1$ and $A_2$. Now the four letters are different, so they make $4!=24$ labeled words. Erase the labels again. The labeled words $A_1BA_2C$ and $A_2BA_1C$ both become ABAC, and every word with letters A, A, B, C comes from exactly two labeled words: the two As can carry their labels in $2!$ orders. So there are $24/2=12$ words.

{{fig:aabc}}

Now the first letters ({{ref:fig:aabc}}). A word starting with A is A followed by an arrangement of A, B, C: $3!=6$ words. A word starting with B is B followed by an arrangement of A, A, C, which has $3$ words, and C is the same. So the groups have $6$, $3$ and $3$ words. Dividing $12$ by $3$ letters gives $4$ in each group, which is wrong: the first letters are not equally frequent, because A is twice as common in the word. Division is safe only when every outcome is counted the same number of times, and here the groups are not of equal size.

:::theorem thm-multi | Arrangements with repeated objects | the formula for arrangements with repeated objects
If $n$ objects consist of $n_1$ identical objects of one kind, $n_2$ identical objects of a second kind, and so on up to $n_r$ of the last kind, with $n_1+\dots+n_r=n$, then the number of different arrangements in a row is
$$\frac{n!}{n_1!\,n_2!\cdots n_r!}.$$
:::

__Why.__ Label the objects so that they are all different. They have $n!$ arrangements. Each arrangement of the unlabeled objects comes from exactly $n_1!\,n_2!\cdots n_r!$ labeled ones, because the labels of each kind can be put on the objects of that kind in any order, independently. So the labeled count is that many times the unlabeled count.

With two kinds the formula is $\frac{n!}{k!\,(n-k)!}=\binom nk$. This is no accident: a row of $k$ letters X and $n-k$ letters O is fixed by the set of $k$ places that hold an X. With more kinds we can choose places kind by kind. For A, A, B, C: choose $2$ of the $4$ places for the As, then $1$ of the $2$ remaining places for B, and C takes the last: $\binom42\binom21=12$.

{{item:c-aabc}}

{{item:ex-pepper}}

### Numbers can't start with $0$

When the objects are digits, an arrangement that starts with $0$ is not a number of that length. Count all arrangements, then subtract the ones with $0$ in front. These are the arrangements of the other digits after a fixed $0$.

{{item:ex-05l}}

{{item:c-lead}}

### Order that is partly fixed

Some problems fix the order of some of the objects. Five people line up, and M must be ahead of A, who must be ahead of C. Replace M, A and C by three identical letters X. An arrangement of X, X, X and the other two letters, then names the three Xs M, A, C from front to back, which gives every allowed lineup exactly once. So the allowed lineups match the arrangements with three identical letters.

{{item:ex-17pu}}

{{item:ex-01a}}

### Practice

{{item:c-04a8}}

{{item:c-25m}}

{{item:c-12um}}

{{item:c-04cs}}

{{item:c-12cs}}

{{item:c-20b}}

{{item:c-miss}}

{{item:c-10u}}

{{item:c-08cs}}

{{item:c-21um}}

{{item:c-12ut}}

{{item:c-12a8}}

{{item:c-09b}}

{{item:c-13p}}

{{item:c-85a}}

{{item:c-23bt}}

{{item:c-14ar}}

{{item:c-15d}}

{{item:c-25l}}`
    },
    "C1.2.4": {
      body: String.raw`A committee is a selection, so the restrictions on it are usually about how many members come from each group. Two methods do most of the work.

__Cases by the numbers in each group.__ If the people fall into groups that don't overlap, a committee is described by how many members come from each group and which ones. Split by the numbers, choose separately inside each group, multiply, and add the cases.

__The complement.__ If the condition is "at least one" or "not both", it is often easier to count the committees that break the condition and subtract them from the total.

Before using either method, check that the groups really split the people: every person in exactly one group. And check that the cases split the committees: every committee in exactly one case.

{{item:ex-21bt}}

The wrong count in this example is a typical mistake. "First choose one of each kind, then fill up the rest" makes a committee in several ways, so it counts the committee several times. Choosing "the required ones" first is not a description of the committee.

{{item:c-split}}

{{item:ex-05cs}}

{{item:ex-00p}}

{{item:ex-17a}}

### Several conditions at once

With several conditions, choose the description that makes the cases simple. Sometimes one condition decides the cases and the others are checked inside each case.

{{item:ex-12ai}}

### Practice

{{item:d-12cs}}

{{item:d-17d}}

{{item:d-09u}}

{{item:d-91a}}

{{item:d-09p}}

{{item:d-20u}}

{{item:d-05a8}}

{{item:d-15cs}}

{{item:d-96a}}

{{item:d-24a8}}

{{item:d-20u5}}

{{item:d-16bm}}

{{item:d-15u}}

{{item:d-11a8}}

{{item:d-02h}}

{{item:d-13l}}

{{item:d-13ch}}

{{item:d-07h}}`
    },
    "C1.2.5": {
      body: String.raw`Every division in this chapter had the same justification. We built each finished object in several ways, and every object was built the same number of times. This section practices finding that number, and shows what to do when it is not the same for every object.

A useful question is: __how many descriptions does one finished object have?__ A description is one path of the counting process that ends at the object.

{{item:ex-lead}}

The same idea gives a check on any count. If two processes build the same objects, and we know how many times each process builds each object, the two counts must agree.

{{item:ex-18mm}}

### When the division breaks

{{item:ex-26m}}

The coins show the danger. "$\binom62=15$ and then divide" fails because the different color pairs have different numbers of descriptions: red with blue has $2\cdot2=4$, but red with red has only $1$. When the numbers of descriptions differ, there is no single number to divide by. Count by cases instead, or find a description that every object has exactly once.

Sometimes the number of descriptions differs at first sight but turns out to be the same after all.

{{item:ex-14h}}

### Count each object once

The surest repair is a description that every object has exactly once. In a knockout tournament, each game eliminates exactly one team, and each team except the winner is eliminated in exactly one game. So the games match the eliminated teams, and $16$ teams play $15$ games, whatever the bracket.

{{item:ex-24b}}

{{item:c-desc}}

### Practice

{{item:e-04a8}}

{{item:e-16a8}}

{{fig:club}}

{{item:e-59a}}

{{item:e-chair}}

{{item:e-19p}}

{{item:e-09u}}

{{item:e-15pu}}

{{item:e-08cs}}

{{item:e-99um}}

{{fig:cross}}

{{item:e-09l}}

{{item:pf-lead}}`
    },
    "C1.2.6": {
      body: String.raw`Six people are to be paired into three teams of two, and the teams are not labeled. How many pairings are there?

Fix one person, say person $1$, and ask who is person $1$'s partner. There are $5$ choices. Four people remain. Fix the smallest of them and choose a partner: $3$ choices. The last two people form the last pair. So there are $5\cdot3\cdot1=15$ pairings, and the tree in {{ref:fig:match}} lists them.

{{fig:match}}

Every pairing is made exactly once in this way. Given a finished pairing, the first step must choose person $1$'s actual partner, and the second step must choose the partner of the smallest person left. So the process can be run backwards, and no pairing appears twice.

Compare a tempting count: choose the first pair in $\binom62=15$ ways, the second in $\binom42=6$ ways, the third in $1$ way, for $90$. This builds every pairing $3!=6$ times, once for each order in which its three pairs are chosen. It is the right count if the teams are labeled, for example if they play on courts $1$, $2$ and $3$. For unlabeled teams, $90/6=15$.

:::theorem thm-match | Counting pairings | the number of pairings
Let $M_n$ be the number of ways to split $2n$ people into $n$ unlabeled pairs. Then $M_1=1$ and $M_n=(2n-1)M_{n-1}$, so
$$M_n=(2n-1)(2n-3)\cdots3\cdot1=\frac{(2n)!}{2^n\,n!}.$$
:::

The first formula is the argument above: the first person has $2n-1$ possible partners, and the other $2n-2$ people are then paired in $M_{n-1}$ ways. The values are $M_1=1$, $M_2=3$, $M_3=15$, $M_4=105$, $M_5=945$. The second formula is the division argument: arrange the $2n$ people in a row and pair them off from the left. Each pairing is made $n!\cdot2^n$ times, because the pairs can come in any order and each pair can be written in two orders.

Note the difference between three ideas. Choosing two people is $\binom n2$. Choosing several pairs that don't overlap, but not using everyone, is another count. Pairing __everyone__ is $M_n$.

{{item:ex-six}}

{{item:ex-forbid}}

{{item:c-pair}}

{{item:ex-16u}}

### Pairs between two groups

If $4$ players of one school each play one of the $4$ players of another school, each pairing matches the first school's players, in order, with an arrangement of the second school's players. So there are $4!=24$ pairings. Pairing across two groups is a permutation, not $M_4$.

### Pairs that must know each other

{{fig:ten}}

{{item:ex-20b17}}

### Practice

{{item:f-20u}}

{{item:f-p8}}

{{item:f-18b}}

{{item:f-21b}}

{{item:f-12c}}

{{item:f-court}}

{{item:f-tog}}

{{item:f-3s}}

{{item:f-22f}}

{{item:f-10p}}

{{item:pf-pair}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- $n$ different objects can be arranged in $n!$ ways, and $k$ of them can be put in order in $P(n,k)=\frac{n!}{(n-k)!}$ ways ({{ref:thm-perm}}). Fill the restricted places first.
- A set of $k$ objects from $n$ can be chosen in $\binom nk=\frac{n!}{k!(n-k)!}$ ways ({{ref:thm-choose}}), because every set gives exactly $k!$ ordered lists. Choosing what to take equals choosing what to leave ({{ref:thm-sym}}).
- Objects with repeats can be arranged in $\frac{n!}{n_1!\cdots n_r!}$ ways ({{ref:thm-multi}}). The same count gives lineups in which the order of some people is fixed.
- Restricted selections: split into cases by the number from each group, or subtract the bad selections from all of them.
- Dividing is correct only when every finished object has the same number of descriptions. When the numbers differ, count by cases, or find a description that every object has once.
- $2n$ people can be split into $n$ unlabeled pairs in $M_n=(2n-1)(2n-3)\cdots1$ ways ({{ref:thm-match}}). Labeled pairs give $n!$ times as many.

### Signals to look for

- "In how many orders", "arrangements", "first, second, third": permutations.
- "Committee", "team", "hand of cards", "subset", "handshakes": combinations.
- Repeated letters or digits: divide by the factorials of the repeats, then remove a leading $0$.
- "Before", "after", "ahead of" with no other rule: the order of those people is fixed, so treat them as identical letters.
- "At least one", "not both", "refuse to serve together": the complement.
- "Split into pairs", "teams of two": fix one person and choose the partner.

### Common mistakes

- Dividing by a number when the objects are not all counted that number of times, as with identical coins or dice.
- "Choose one of each kind, then fill up the rest", which counts a selection several times.
- Counting pairs of a pairing as if they were labeled, which gives $n!$ times too many.
- Forgetting that a number can't start with $0$.
- Using $P(n,k)$ for a committee, or $\binom nk$ for a list of officers.

### Where this goes next

Chapter C1.3 adds rules about positions. Some objects must be next to each other, or must not be. People sit around a circle instead of in a row. Identical objects are given to different people. The counts of this chapter are the building blocks for all of them.`
  },
