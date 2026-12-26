---
title: Minimization
---

Everything to recall for K-maps and the tabular method in 3–5 minutes.

## K-map basics

- $2^n$ cells. Order **00, 01, 11, 10**. Neighbours differ in one variable.
- 4-variable cell order: row 1 → 0, 1, 3, 2; row 2 → 4, 5, 7, 6; row 3 → 12, 13, 15, 14; row 4 → 8, 9, 11, 10.
- Wrap: left–right, top–bottom, four corners.
- 5 variables: two 4-variable maps; same position = neighbour.

| Group of | Removes | Literals left |
|:-:|:-:|:-:|
| $2^k$ cells | $k$ variables | $n-k$ |

## Reading a group

| | Group the | Stays 0 | Stays 1 | Changes |
|---|:-:|:-:|:-:|:-:|
| SOP | 1s | $\bar{A}$ | $A$ | drop |
| POS | 0s | $A$ | $\bar{A}$ | drop |

## Implicants

| Term | One line |
|---|---|
| Implicant | any valid group of 1s |
| Prime (PI) | not inside a bigger valid group |
| Essential (EPI) | only PI that covers some real 1 |
| Redundant | all its 1s are already covered |

- EPI ⊂ PI ⊂ implicants.
- Every EPI is in **every** minimal SOP. A PI need not be in any.
- A large group can be redundant (four pairs around a quad).

## Minimal SOP

1. All PIs → 2. choose EPIs → 3. cross out covered 1s → 4. fewest extra PIs, then fewest literals.

- EPIs cover all → **unique** minimal SOP.
- Number of minimal SOPs: solve the leftover chart; independent parts multiply.
- Cyclic map: every 1 has at least 2 PIs, no EPI. $\Sigma m(0,1,2,5,6,7)$: 6 PIs, 0 EPIs, 2 minimal SOPs.
- Worst case: checkerboard (XOR), $2^{n-1}$ terms of $n$ literals.

## Don't cares

- X = 1 only if it makes a group bigger. No group of X cells only.
- X never needs cover and never makes a PI essential.
- $k$ don't cares → $2^k$ possible functions.
- Minimal SOP and minimal POS may choose X differently, so they can be different functions.

## Minimal POS

Group the 0s, or minimize $\bar{F}$ and use De Morgan. Check both SOP and POS if the question asks for the fewest literals. Without don't cares both use the same variables.

## VEM

1. Entered variables = 0 → SOP of the 1s.
2. One entered literal = 1, old 1s → X, other cells 0 → SOP × literal.
3. Repeat for each literal ($C$ and $\bar{C}$ separately) → OR everything.

## Tabular method

1. Binary, grouped by number of 1s (include don't cares).
2. Combine terms of neighbouring groups that differ in **one** bit; dashes must match. Tick both.
3. Unticked terms = PIs.
4. Chart **without** don't care columns → EPIs → rest (Petrick: multiply the sums).

## Don't confuse

> [!WARNING]
> - **Number of PIs** (all of them) vs **terms in the minimal SOP**
> - **Prime** (cannot grow) vs **essential** (cannot be replaced)
> - **Minimal SOP** (1s) vs **minimal POS** (0s, with bars reversed)
> - **Fewest terms** first, then **fewest literals**
> - **Difference is a power of 2** is necessary, not enough: 7 and 8 do not combine.
