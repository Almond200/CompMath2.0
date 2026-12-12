<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 21

# Production batch 21: Number Theory II, valuations and residues (N2.5–N2.6)

The third batch of Number Theory II, after Batch 20 (N2.2–N2.4). Batch 20 asked what powers do modulo $m$. This batch asks two finer questions about large numbers: how many times a prime divides one (N2.5), and whether a square can have a given residue (N2.6). The batch number follows Batch 20 and leaves room for the Combinatorics II batches; the owner may renumber it.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **N2.5** Valuations, Factorials and Divisibility of Expressions | How many times does a prime divide a number too large to write down? | $v_p$ and its rules; Legendre's formula and its digit form; Kummer's carries; lifting the exponent with its hypotheses, for odd $p$ and for $p=2$; Lucas's theorem. | Exponent questions against residue questions: Kummer against Lucas. |
| **N2.6** Quadratic Residues and Modular Obstructions | Which residues can a square have, and how does that rule out equations? | Square tables modulo $3,4,5,8$ and others; quadratic congruences and their solution counts by CRT; Euler's criterion; Lagrange's bound on polynomial roots modulo $p$; combining moduli. | A sum-of-squares equation ruled out by two moduli and finished by a bound. |

## 2. Dividing overlapping material

- **Trailing zeros.** N1.4 counts the fives of a factorial for one base; N2.5.2 owns Legendre's formula, the digit form and all other bases.
- **Valuations of $a^n-1$.** N2.5.4 owns LTE. N2.2 and N2.4 use orders to decide *whether* $p\mid a^n-1$; problems whose main step is the exact power go to N2.5.
- **Binomial coefficients modulo $p$.** N2.5.3 (Kummer) and N2.5.6 (Lucas) own them. C2 places counting problems whose answer is a binomial coefficient; problems about its divisibility come here. C3.6.4 uses Lucas for polynomials.
- **Euler's criterion and Lagrange's theorem.** N2.6.3 owns both, as Batch 20 promised. Legendre symbols by name and quadratic reciprocity are not taught (the specification stops before reciprocity); a problem that needs reciprocity is left out.
- **Sums of two squares.** N2.7 owns which numbers are sums of two squares. N2.6 uses square residues only as obstructions.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Prime factorization, base $p$, trailing zeros | N1.2, N1.4, N1.6 | N2.5 |
| Binomial theorem | C1 | N2.5.4, N2.5.6 |
| Fermat's little theorem, orders | N2.2.2, N2.2.3 | N2.5 Challenge, N2.6.3 |
| Primitive roots (existence stated) | N2.3.3 | N2.6.3 |
| CRT and counting solutions prime power by prime power | N2.1.3, N2.1.6 | N2.6.2 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| N2.5 | 6 | N2.5.6 Lucas (intermediate extension) | 22–25 | 10–12 | 6 |
| N2.6 | 5 | — | 22–26 (raised from 18–22 when written: four short own Practice Problems on root counts) | 10–12 | 6 |

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| N2.5 | S4 | Written and verified 2026-12-12 ([packet](../packets/N2.5.md)): 12 Examples, 5 Checkpoints, 25 Practice, 10 Review, 6 Challenge, 1 figure, 46 values verified. |
| N2.6 | S4 | Written and verified 2026-12-12 ([packet](../packets/N2.6.md)): 11 Examples, 5 Checkpoints, 26 Practice, 10 Review, 6 Challenge, 1 figure, 47 values verified. |
