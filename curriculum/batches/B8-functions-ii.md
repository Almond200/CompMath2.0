<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 8

# Production batch 8: Algebra II, functions II (A2.5–A2.7)

The second batch of Algebra II (owner, 2026-12-05: "Continue with Batch 8"). Batch 7 (A2.1–A2.4) built sets, mappings and four families of functions; this batch studies the structure of functions in general (monotonicity, symmetry, periodicity), then two families that competition problems use constantly: quadratics as functions, and functions with changing rules (piecewise, absolute value, floor and ceiling, maximum and minimum). A2.8, the next chapter, is already written. The standard is AUTHORING-STANDARD.md, §12–§15, with Geometry II as the model volume. Each chapter is written, verified and committed separately and goes to the open Algebra II PR as it is finished.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.5** Odd, Even and Periodic Functions | What can we say about a function from its shape alone, without its values? | Increasing and decreasing functions in general: the definition, the rules for sums, negatives and compositions, and the three uses (a value is taken at most once, comparisons, inequalities $f(u)<f(v)\iff u<v$); even and odd functions, their graphs and algebra; the even and odd parts of a function, and the coefficient sums they give; symmetry about a line $x=a$ and a point $(a,b)$, with the pairing sums it produces; periods and the fundamental period; periods forced by relations ($f(x+a)=-f(x)$, two axes, an axis and a centre, the recurrence $a_{n+1}=a_n-a_{n-1}$). | Quadratics, where the axis of symmetry and monotonicity on each side do the work (A2.6). |
| **A2.6** Advanced Quadratic Functions | What does each form of a quadratic make visible, and how do we use it when the answer is not a root? | The four forms (standard, vertex, factored, "equal values") and when each is the right one; the vertex from completing the square, monotonicity on each side of the axis, comparing values by distance from the axis; extrema on an interval with a moving axis or a moving interval; where the roots lie (signs at the ends, the axis, the discriminant); integer problems (discriminant a perfect square, integer roots with a parameter, perfect-square values); quadratics as tools of proof (a nonnegative quadratic has a nonpositive discriminant; existence and bounds). | Functions whose rule changes from piece to piece (A2.7). |
| **A2.7** Special Functions | How do we handle a function whose rule changes from one part of the line to another? | Piecewise functions, their graphs, ranges and the number of solutions with a parameter; absolute-value functions as graphs ($|f(x)|$, $f(|x|)$, nested absolute values), the median rule for sums of distances; the floor, ceiling and fractional part, their definitions and identities ($\lfloor x+n\rfloor=\lfloor x\rfloor+n$, $\lfloor -x\rfloor=-\lceil x\rceil$, the floor of a sum); equations in which the floor is named $n$ and the rest is solved as an inequality; staircase graphs and counting crossings; the upper and lower envelopes $\max$ and $\min$, and minimizing a maximum. | Combining and reversing rules: composite and inverse functions (A2.8, written). |

## 2. Dividing overlapping material

- **Monotonicity.** A2.2 and A2.4 proved the monotonicity of powers, exponentials and logarithms and stated, without proof, that their graphs have no breaks. A2.5.1 owns the general definition and the rules (sums, negatives, reciprocals of positive functions, compositions) and cites A2.2–A2.4 for the particular functions. Continuity remains a stated fact (A2.2.6); its theory is A2.22 (deferred).
- **Even and odd functions.** A2.2.2 met them for powers and points here. A2.5.2 owns the definitions and A2.5.3 the decomposition.
- **Symmetry, shifts and periods.** A2.5.4–A2.5.6 own symmetry about a line and a point, periods, and periods forced by a given relation. A2.9.4 (unwritten) uses them inside functional equations, and A3.5.4 extends them; periodic sequences found by listing states are A1.9's, so A2.5.6 places only problems where the period is derived from a relation. Constant-coefficient recurrences are solved in A2.10; A2.5.6 uses one only to read a period off $a_{n+3}=-a_n$. Substitution systems such as $f(x)+2f(1-x)=x^2$ are A2.9.3's, except where the substitution is $x\to-x$ and the point is the even and odd parts. Trigonometric periods are A2.18's: no trigonometric problem is placed in this batch.
- **Quadratics.** A1.5 owns solving, the discriminant and Vieta; A1.6.2 the graph of a quadratic; A1.8.4 vertex-form bounds and a minimum on an interval that misses the vertex. A2.6 cites them and adds the function view: forms chosen for a purpose, monotonicity on each side of the axis (from A2.5.1), parameters (a moving axis, roots in a given interval), integer structure and proof. AM-GM is A2.11's and Cauchy–Schwarz A2.12's; A2.6.4 may prove a two-term inequality from a discriminant, and says that A2.12 returns to the method.
- **Absolute value.** A1.8.3 and A1.8.5 own $|x-a|$ as distance and sums of two distances with their breakpoints. A2.7.2 adds graphs built from absolute values, nested absolute values, parameters, and the median rule for any number of terms.
- **Floor and ceiling.** N1.6 owns the quotient–remainder form, counting multiples, and turning $a\le n<b$ into integer bounds. A2.7.3–A2.7.5 own the floor, ceiling and fractional part as functions of a real variable: identities, equations with a real unknown, graphs and crossings. A2.4.4 has already used $\lfloor\log_bn\rfloor$ for digit counts, citing N1.6; A2.7 cites both. Floor sums over a range ($\sum\lfloor\sqrt k\rfloor$) are placed in A2.7 as applications of the staircase.
- **Composite and inverse functions.** A2.8 (written) owns them; A2.7 does not compose more than the nested absolute values its problems need, and says so.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Factoring, quadratic equations, discriminant, Vieta | A1.1, A1.5 | All |
| Graphs of linear and quadratic functions, transformations | A1.6 | All |
| Sign charts, absolute value as distance, vertex-form bounds | A1.8 | A2.5.1, A2.6, A2.7.2 |
| Sequences, periodic patterns, arithmetic and geometric sums | A1.9 | A2.5.5–A2.5.6, A2.7.5 |
| Remainder theorem, polynomial coefficients | A1.10 | A2.5.3 |
| Integer division, floor, parity, perfect squares | N1.1, N1.6 | A2.6.3, A2.7.3–A2.7.5 |
| Functions, domain and range | A2.1.6 | All |
| Monotonicity of powers, exponentials, logarithms; continuity stated | A2.2–A2.4 | A2.5.1, A2.5.2 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.5 | 6 | — | 16–20 | 12–14 | 5–6 |
| A2.6 | 4 | — | 15–18 | 12–14 | 6 |
| A2.7 | 6 | — | 16–20 | 12–14 | 6 |

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not. The archive has few problems on parity, symmetry and periods that are not trigonometric, so A2.5 uses more of our own problems than the other chapters; each is written fresh for a role the archive cannot fill, and the packet says which.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.5 | S4 | Written, verified (49 values) and through the chapter pass, 2026-12-06. [Packet](../packets/A2.5.md). |
| A2.6 | S4 | Written, verified (45 values) and through the chapter pass, 2026-12-06. [Packet](../packets/A2.6.md). |
| A2.7 | S4 | Written, verified (48 values) and through the chapter pass, 2026-12-06. [Packet](../packets/A2.7.md). |
| A2.8 | S4 | Written 2026-11-28 (Batch 2); chapter pass 2026-12-06: two discovery Checkpoints, 12 hints, 49 values verified. [Packet](../packets/A2.8.md) §9. |
| A2.9 | S4 | Written, verified (53 values) and through the chapter pass, 2026-12-06 (§7). [Packet](../packets/A2.9.md). |

## 6. A2.7 candidates (noted while selecting for A2.5 and A2.6)

Unplaced archive problems to read first for A2.7; each is to be solved and checked against §2 before it is placed.

- Piecewise and absolute value: 2018 HMMT February Algebra and Number Theory 1, 1983 AIME 2, 1999 AHSME 22, 2003 AMC 12B 24, 2010 AMC 12A 22, 2023 UMD 21, 1963 AHSME 37, 2017 BMT Analysis 5, 2021 AIME I 8, 2014 AMC 12A 24, 2018 Duke Individual 4, 2021 Fall AMC 10A 14 and 16.
- Floor, ceiling and fractional part: 1982 AHSME 15, 2023 AMC 10B 22, 2018 AMC 10B 25, 1985 AHSME 30, 2020 AMC 10B 24, 2014 AMC 12A 21, 2025 AMC 10B 18, 2024 BMT Algebra 4, 2022 BMT Algebra 4, 2021 BMT Algebra 5, 2018 SMT Algebra 8, 2024 Lehigh 8, 2014 MMATHS 4.
- Maximum and minimum: 2015 CHMMC 12, 2019 HMMT November General 8, 2025 Lehigh 5, 2002 AMC 12A 19.

## 7. The rest of the batch (added 2026-12-06)

`DEVELOPMENT-PLAN.md` gives Batch 8 four chapters: A2.5–A2.7, A2.9, and A2.8's chapter pass. This plan's first version covered only A2.5–A2.7, and Batch 8 was wrongly reported complete after A2.7. The chapter pass of A2.8 is done (table above). A2.9 Functional Equations and Mathematical Induction comes next. Its plan is in [A2.9's packet](../packets/A2.9.md) once written, following §2's division (substitution systems such as $f(x)+2f(1-x)=x^2$ belong to A2.9.3, and periods derived from relations to A2.5.6).

**Batch 8 is complete (2026-12-06).** A2.5–A2.7 and A2.9 are written and verified, and A2.8 has had its chapter pass; all five chapters are at S4, awaiting the owner's review. Two answers in A2.9 needed care with the book's answer check: 2017 CMIMC Algebra 2 became an Example, since its answer $\frac{2^{2017}}{2^{2017}-1}$ is within the check's tolerance of $1$, and 2007 HMMT February Algebra 8 asks for the answer with $\ln$ (the book's $\log$ is base $10$). One database key was corrected on the way (2016 MBMT Upper Algebra 8; AUDITS.md). Batch 9 (A2.10–A2.12) is next.
