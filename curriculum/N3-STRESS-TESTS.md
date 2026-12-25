# Number Theory III · route audit

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Number Theory III is written and live since 2026-12-23. "Plans" and "preview" below are of its time.

[Series plan](VOLUME-III.md) · [Chapter specifications](books/number-theory-3/README.md) · [Recompute](../tools/curriculum/check-volume-iii.py)

Author diagnostics for CR-12. All nine chapters are plans. The archive provides varied levels of resistance. The constructed changes test a specific mathematical claim that a short contest solution can miss. No new placements.

## N3.1

**Test.** Reconstruct $a/b\equiv15\bmod 37$ with $|a|\le3$ and $1\le b\le5$. Since $2\cdot3\cdot5<37$, the cross difference between any answers must vanish. The five multiples give $1/5$. At modulus 6 and denominator bound one, $3$ and $-3$ collide. Retain the strict inequality.

**Archive.** `2021-smt-number-theory-2` has first remainders $2,3,3,0$, so **2024** wins by direct testing. Contrast `2021-smt-number-theory-10`. An odd prime dividing $n^{44}+1$ requires order 8 or 88, so below 44 only 17 and 41 qualify. With 2 required too, merge oddness with $\{\pm2,\pm8\}$ modulo 17 and $\{\pm3,\pm14\}$ modulo 41. Each list is exhaustive by the order condition and a quartic bound. Least representative **161**. Use the latter for choosing branches, then change one modulus to share a factor.

## N3.2

**Test.** For $12^n\bmod320$ the component modulo 64 first vanishes at $n=3$, while the order modulo 5 is four. Thus the least onset and period are 3 and 4. Exponents zero and four agree modulo four but give 1 and 256. Keeping only the period fails for the short prefix.

**Archive.** In `2021-smt-number-theory-8` the five tower terms give $-2,1,0,1,2$ modulo 101. Keep the central zero even though the exponent reduces to zero. Modulo 20 the first and last powers use exponents $2019^{2020}$ and $2021^{2020}$, which are congruent to one modulo four (not zero) and at least two, giving 8 and 12. The units give one each, and $8+1+0+1+12\equiv2$. The answer is **2**. (Corrected in the N3.2 packet: an earlier version of this note had 16 for both powers.) In `2024-hmmt-february-algebra-and-number-theory-6` test orders modulo $2n+3$ against $n!$ for $50\le n\le100$. Composite moduli have all prime-power totients dividing $n!$ here (a proper prime power divisor is at most $(2n+3)/3$, and for a whole odd prime power $p^r$ with $r\ge2$, both $p^{r-1}$ and $p-1$ are at most $n$ and coprime). Direct modular powering also settles all cases. Failures sum to **222**. Keep a method comparison with the inexpensive direct check.

## N3.3

**Test.** Which entries in row 16 of Pascal's triangle are divisible by 9? In base three $16=121_3$. Two borrows require the low and middle digits of the index to be two, and no final borrow forces the high digit to be zero. Only index eight works. For an order test, $v_3(10-1)=2$ gives order $3^4$ modulo $3^6$. Starting the growth one step earlier fails.

**Archive.** `2023-smt-discrete-3` reduces to the product of integers 60 through 220 times $5^{161}$. Legendre gives 161 factors of two, so the answer is **161**. Keep as recall. In `2025-hmmt-february-algebra-and-number-theory-6` write $2025!=2017B$. Each prime-power totient for $B$ divides $2025!$ since $(p-1)$ is present and prime to $p$. The remainder of $2017^{2025!}-1$ is $qB$ with $qB\equiv-1\bmod2017$. Wilson gives $B\equiv-8!$, hence **1311/2017**. Require the local unit computation and the global divisibility proof.

## N3.4

**Test.** Count ordered coprime pairs in $[1,6]^2$. Subtract exact gcd classes in descending order. For gcds 6 through 2 they have sizes $1,1,1,3,7$, leaving 23. Direct factor tables cannot simply be multiplied for the two independent bounds. Compare the hyperbola split for $\sum_{n\le 6}\tau(n)=14$.

**Archive.** `2025-hmmt-february-algebra-and-number-theory-1` needs only the divisors $1,21,81$ after excluding 2 and 5 from the prime choices, giving **103**. For `2026-aime-i-8` the primes $7,11,13,17$ reduce to $7,11,1,5$ modulo 12. Two parity bits determine the product in the four-element unit group. Each class occurs $18^4/4=26244$ times, giving **244**. Replacing 17 by a prime dividing 12 breaks the unit argument. Require an explicit local table for that variant.

## N3.5

**Test.** Modulo 729 the equation $x^2=81$ forces $x=9u$ and $u^2=1\bmod9$. Each of two roots has nine lifts modulo 81, giving 18. Change the target to 27 or zero and obtain 0 or 27. Modulo 32 the target 4 gives eight solutions, since all odd $u$ solve $u^2=1\bmod8$ with two free lifts. The power of two requires its own check.

**Archive.** `2024-aime-i-13` already appears in N2.11. Order eight forces the first prime 17 and ordinary lifts give $110,134,155,179$ modulo 289, least **110**. Move it to recall. In `2023-smt-discrete-6` the nonzero values of $n(n+1)$ modulo 103 occur once each for $n=1,\ldots,51$ by reflection about $-1/2$. Their product is $51!\,52!\equiv52\pmod{103}$ by Wilson. Here pairing beats an individual square test. Neither archive item alone tests singular roots.

## N3.6

**Test.** For generators $6,7,11$ the least sums by residue modulo six are $0,7,14,21,22,11$. Verify each has a representation and adding either 7 or 11 to any listed value never undercuts the destination. Induction proves minimality. The largest gap is **16**. A search just for attainable examples lacks the lower bound.

**Archive.** `2022-smt-discrete-10` asks for positive even triples up to 200 with $x^2+2y^2+z^2=xyz$. Scale to $a=x,b=\sqrt2 y,c=z$ and order the three lengths $u\le v\le w$. Their equation is $u^2+v^2+w^2=uvw/\sqrt2$. If $u\le2\sqrt2$ the two largest squares alone exceed or equal the right side. Otherwise $u\ge4$. At $w=v$ the quadratic has value $u^2+(2-u/\sqrt2)v^2$. For $u\ge4\sqrt2$ this is negative. For $u=4$ it is negative once $v>4/\sqrt{2\sqrt2-2}$, so the only exception has $u=v=4$, forcing $w=4\sqrt2$. Thus replacing the largest by its other positive root descends to $(4,4,4)$ in original coordinates. The moves are $x\mapsto yz-x$, $y\mapsto xz/2-y$ and $z\mapsto xy-z$. They preserve evenness. Reverse the descent inside the box to get **13**. The checker compares the orbit with a separate enumeration. Keep the exceptional seed argument.

## N3.7

**Test.** For $x^2-2y^2=7$ normalize $1\le u=x+y\sqrt2<3+2\sqrt2$. The conjugate is $7/u$, so $|x|<7$, $|y|<3$. Testing gives $(3,-1)$ and $(3,1)$. Each represents a different orbit. The former yields $(5,3)$ on multiplication by the unit. Starting with only the positive-coordinate seed misses it. A closed upper end duplicates a seed for norm one.

**Archive.** `2025-smt-algebra-9` is a cross-book transfer. The integer recurrence $a_0=1,a_1=5,a_{n+1}=5a_n-a_{n-1}$ preserves $a_n^2-a_{n-1}a_{n+1}=1$, and growth selects the correct radical. Adjacent ratios telescope to **$(23-5\sqrt{21})/10$**. The invariant explains the simplification. It does not prove completeness for an arbitrary norm, so retain the two-seed test. Supply the elementary recurrence solution if A2.10 needs refreshing.

**Period check.** `2017-hmmt-february-algebra-and-number-theory-9` gives successive Fibonacci pairs modulo 127 at indices 64, 128 and 256 of $(80,40),(0,-1),(0,1)$ by doubling. Since the update is invertible the least period divides 256, and the failed half-period forces **256**. The first positive zero index divides 128 by strong divisibility and cannot divide 64. Use the two different targets together.

## N3.8

**Test.** A four-digit numeral plus its reversal is 11110. The outer digit sum must be ten from the units column. The thousands column then forces an incoming carry of one. Both inner columns need digit sum ten. There are $9^2=81$ choices. Change the target to 11010. The two inner columns now disagree on their common sum, so there are none. Check the seam before multiplying.

**Archive.** `2020-smt-discrete-4` requires the least multiple of 2020 with distinct digits. The trailing zero and divisibility by four restrict the tens digit. Search by increasing length and prefix, retaining the remainder and digit mask, to get **351480**. `2026-aime-ii-4` collapses by monotonicity in the base. Every one-digit number works. For longer numbers require a nine, giving $9+90-72+900-648=$ **279**. Keep the shortcut as a contrast to state counting.

## N3.9

**Test.** Count reduced fractions $0<a/b\le2/3$ with $b\le10$. Let $F(n)=\sum_{b=1}^n\lfloor2b/3\rfloor$. Subtract the primitive counts at $\lfloor n/d\rfloor$ for $d=2,\ldots,n$ from $F(n)$. The result is 21 and strict upper inequality gives 20. With unreduced fractions the boundary loss is three. Use a much larger bound for delayed transfer and require a floor recursion.

**Archive.** `2025-hmmt-february-algebra-and-number-theory-4` pairs opposite denominators. Of the 1000 pairs, 14 have odd denominator dividing 4050 after doubling, hence contribute zero. Every other pair contributes minus one. The unpaired term adds two, giving **−984**. Pairing wins. For `2023-hmmt-february-algebra-and-number-theory-7` fix a common multiple below 1000 and group its unordered pairs of different divisors by sum. Distinct pairs with equal sum must be disjoint. The largest repeated sum is **581**, from $83+498=249+332$ at 996. For a hand bound, every divisor in a tie is proper since a pair containing the common multiple $m$ beats all other pairs. To exceed 581 each pair must use a divisor bigger than $m/4$. The only options are $m/2,m/3$. The second pair therefore sums to at most $m/3+m/4$, with both 3 and 4 dividing $m$ if the bound is to exceed 581 (a fifth already fails). Thus $m\le996$, a contradiction. The witness attains the bound.
