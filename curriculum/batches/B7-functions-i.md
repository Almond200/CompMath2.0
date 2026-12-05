<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 7

# Production batch 7: Algebra II, functions I (A2.1–A2.4)

The first batch of Algebra II, the volume that follows Geometry II (owner, 2026-12-05: the other Volume II books next, Algebra II first; DEVELOPMENT-PLAN, Phase 4). The standard is AUTHORING-STANDARD.md, with §12 (competition purpose), §13 (instructional development), §14 (hints) and §15 (the model volume, Geometry II). Each chapter is written, verified and committed separately and goes to the batch's PR as it is finished; the volume is finished by §15.2 after batch 12.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **A2.1** Sets and Mappings | How do we say exactly which objects we mean, and how one collection is matched with another? | Sets and membership, an element against a singleton; roster, set-builder and interval notation; subsets and the $2^n$ include/exclude argument; intersection, union, difference and complement, with two-set counting; mappings $A\to B$, images and preimages, one-to-one and onto, counting mappings; functions as mappings of numbers, domain, range, and why the domain is part of the function; Russell's paradox (Optional). | Particular families of functions, starting with powers and exponentials (A2.2). |
| **A2.2** Power and Exponential Functions | What changes when the variable moves from the base to the exponent? | Power functions $x^\alpha$ and their domains; their graphs and monotonicity on $x>0$; comparing powers by matching bases or exponents and by intermediate values; the exponent laws revisited where they fail (negative bases, even roots); exponential functions $b^x$, the number $e$ from compounding (the limit stated, not proved); exponential graphs, equations and inequalities. | Undoing $b^x$: logarithms (A2.3). |
| **A2.3** Logarithms I | How do we solve for an exponent? | $\log_b a$ as the exponent; the one-to-one property of $b^x$ and $\log_b x$; the product, quotient and power laws, derived from the exponent laws, and the errors they forbid; change of base, $\log_a b\log_b a=1$ and chains that telescope. | Logarithms as functions (A2.4). |
| **A2.4** Logarithms II | What does the graph of a logarithm tell us that its algebra does not? | Domains of composite logarithmic expressions; the graph of $\log_b x$, the base deciding whether an inequality is kept or reversed, ranges and extrema; equations and inequalities with variable bases and parameters, solved with domain checks; digit counts, $d=\lfloor\log_b n\rfloor+1$, and comparing huge powers. | Symmetry and periodicity of functions in general (A2.5). |

## 2. Dividing overlapping material

- **Exponent laws.** A1.4 (Volume I) owns the integer and rational exponent laws. A2.2.4 cites A1.4 and adds only what Volume II needs: where each law holds (positive bases for rational exponents, $\sqrt{x^2}=|x|$), and their use with variable exponents.
- **Domain and range.** A1.6.4 introduces them; A2.1.6 makes the domain part of the definition of a function; A2.4.1 owns domains of logarithmic expressions; A2.8.2 owns the domain of a composite (already written; A2.1 and A2.4 point to it).
- **Inverse functions.** A2.8 owns them (written). A2.3 treats $\log_b$ as "the exponent", and A2.4.2 shows the reflection of $b^x$ in $y=x$ with a forward pointer to A2.8.4, without the general theory.
- **Counting subsets and mappings.** A2.1.3 owns the include/exclude argument ($2^n$ subsets) and A2.1.5 the counts $|B|^{|A|}$ and one-to-one mappings. Combinations are C1.4's; bijective counting is C2.3's. Three-set inclusion–exclusion is C2.2's (Year 2 L18): A2.1.4 uses only two sets and region reasoning in a Venn diagram, and leaves the three-set formula to C2.2.
- **Digit counts.** A2.4.4 owns $\lfloor\log_{10}n\rfloor+1$; the number-theoretic side of bases is N2.10.
- **The number $e$.** A2.2.5 introduces it by compounding and states the limit (CR-6); its proof is deferred (A2.22).

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Expressions, factoring, solving linear and quadratic equations and inequalities | A1.1, A1.2, A1.5, A1.8 | All |
| Exponent laws, radicals, exact comparison | A1.4 | A2.2, A2.3 |
| Function notation, graphs, domain and range, transformations | A1.6 | A2.1.6, A2.2, A2.4 |
| Arithmetic and geometric sequences | A1.9 | A2.2.5, A2.3.4 |
| Basic counting (multiplication principle), $\binom nk$ | C1.1–C1.2, C1.4 | A2.1.3–A2.1.5 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| A2.1 | 7 | A2.1.7 (Optional) | 16–20 | 12–14 | 5–6 |
| A2.2 | 6 | — | 16–20 | 12–14 | 5–6 |
| A2.3 | 4 | — | 15–18 | 12 | 5–6 |
| A2.4 | 4 | — | 15–18 | 12 | 6 |

Volume II's level (§12): AMC 10/12 to AIME. Problems rated below about 1100 are left for Volume I unless one teaches something the others do not.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| A2.1 | S4 | Written, verified (51 values) and through the chapter pass, 2026-12-05. [Packet](../packets/A2.1.md). |
| A2.2 | S4 | Written, verified (47 values) and through the chapter pass, 2026-12-05. [Packet](../packets/A2.2.md). |
| A2.3 | S4 | Written, verified (54 values) and through the chapter pass, 2026-12-05. [Packet](../packets/A2.3.md). |
| A2.4 | S4 | Written, verified (48 values) and through the chapter pass, 2026-12-05. [Packet](../packets/A2.4.md). Batch 7 is complete. |
