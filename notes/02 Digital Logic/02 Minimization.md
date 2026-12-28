---
title: Minimization
---

Minimization means finding the smallest SOP or POS for a function, so that the circuit needs fewer gates and fewer inputs. This page covers the Karnaugh map (K-map), prime implicants, don't cares, minimal POS, the variable entered map and the tabular method.

**Literal count** is the number of times variables appear. $AB+\bar{A}C$ has 4 literals. "Minimal" means the fewest terms, and among those the fewest literals.

## 1. What a K-map is

A K-map is a truth table drawn as a grid. For $n$ variables it has $2^n$ cells, one for each minterm. Cells that share a side differ in **exactly one variable**.

That is why the labels run **00, 01, 11, 10** (Gray code) and not 00, 01, 10, 11.

The number in each cell is the minterm number, with $A$ as the most significant bit.

<svg viewBox="0 0 152 132" width="152" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">B</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L136 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L136 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">2</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">3</text></svg>

<svg viewBox="0 0 244 132" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="157.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">3</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">2</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">4</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">5</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">7</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">6</text></svg>

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="157.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">3</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">2</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">4</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">5</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">7</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">6</text><text x="65.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">12</text><text x="111.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">13</text><text x="157.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">15</text><text x="203.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">14</text><text x="65.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">8</text><text x="111.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">9</text><text x="157.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">11</text><text x="203.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">10</text></svg>

- Two variables: 4 cells, $\bar{A}\bar{B},\ \bar{A}B,\ A\bar{B},\ AB$.
- Three variables: 8 cells. Each cell is one minterm: cell 0 is $\bar{A}\bar{B}\bar{C}$, cell 3 is $\bar{A}BC$, cell 5 is $A\bar{B}C$, cell 7 is $ABC$.
- Four variables: 16 cells.
- A K-map is practical for 2 to 5 variables. Beyond that, use the tabular method (section 10).

> [!WARNING]
> The third column (or row) is **11**, not 10. So the order in a row is 0, 1, **3, 2**, and the row order is 0, 4, **12, 8**. Also check which variables are on the side and which are on the top: books and GATE papers use both ways.

## 2. Grouping rules

Why grouping works: two adjacent 1s give $XY+X\bar{Y}=X$. The variable that changes disappears.

1. A group must have 1, 2, 4, 8 or 16 **cells** (a power of 2) and must be a rectangle.
2. Make every group as **large** as possible, and use as **few** groups as possible.
3. Groups may **overlap**.
4. Groups may **wrap around**: the left and right edges touch, the top and bottom edges touch, and the four corners form one group.
5. Every 1 must be in at least one group.
6. The answer may not be unique, because different groupings can be equally good.

<svg viewBox="0 0 312 130" width="312" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M14 14 L94 14" fill="none" stroke="#111" stroke-width="1.2"/><path d="M14 34 L94 34" fill="none" stroke="#111" stroke-width="1.2"/><path d="M14 54 L94 54" fill="none" stroke="#111" stroke-width="1.2"/><path d="M14 74 L94 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M14 94 L94 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M14 14 L14 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M34 14 L34 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M54 14 L54 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M74 14 L74 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M94 14 L94 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M7 18.0 L30.0 18.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M30.0 18.0 L30.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M30.0 90.0 L7 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M78.0 18.0 L101 18.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M101 90.0 L78.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M78.0 90.0 L78.0 18.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="54" y="118" font-size="11" text-anchor="middle" fill="#111">left and right</text><path d="M118 14 L198 14" fill="none" stroke="#111" stroke-width="1.2"/><path d="M118 34 L198 34" fill="none" stroke="#111" stroke-width="1.2"/><path d="M118 54 L198 54" fill="none" stroke="#111" stroke-width="1.2"/><path d="M118 74 L198 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M118 94 L198 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M118 14 L118 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M138 14 L138 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M158 14 L158 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M178 14 L178 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M198 14 L198 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194.0 7 L194.0 30.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M194.0 30.0 L122.0 30.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M122.0 30.0 L122.0 7" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M122.0 78.0 L194.0 78.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M194.0 78.0 L194.0 101" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M122.0 101 L122.0 78.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="158" y="118" font-size="11" text-anchor="middle" fill="#111">top and bottom</text><path d="M222 14 L302 14" fill="none" stroke="#111" stroke-width="1.2"/><path d="M222 34 L302 34" fill="none" stroke="#111" stroke-width="1.2"/><path d="M222 54 L302 54" fill="none" stroke="#111" stroke-width="1.2"/><path d="M222 74 L302 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M222 94 L302 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M222 14 L222 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M242 14 L242 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M262 14 L262 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M282 14 L282 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M302 14 L302 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M238.0 7 L238.0 30.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M238.0 30.0 L215 30.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M309 30.0 L286.0 30.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M286.0 30.0 L286.0 7" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M215 78.0 L238.0 78.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M238.0 78.0 L238.0 101" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M286.0 78.0 L309 78.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M286.0 101 L286.0 78.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="262" y="118" font-size="11" text-anchor="middle" fill="#111">four corners</text></svg>

A wrapped quad can also use only **two** columns, for example cells 0, 1, 8, 9 (top and bottom rows, first two columns) → $\bar{B}\bar{C}$.

A group of $2^k$ cells removes $k$ variables:

$$\text{literals in the term}=n-k$$

$n$ = number of variables in the map, $2^k$ = number of cells in the group.

| Group | Cells | Variables removed | Literals in a 4-variable map |
|---|:-:|:-:|:-:|
| Single | 1 | 0 | 4 |
| Pair | 2 | 1 | 3 |
| Quad | 4 | 2 | 2 |
| Octet | 8 | 3 | 1 |
| Whole map | 16 | 4 | 0 (function is 1) |

**Reading a group:** keep only the variables that stay the same in the whole group. For SOP, a variable that stays 1 is written plain and one that stays 0 is written with a bar.

You do not have to expand a function to canonical form first. A product term can go straight on the map: $\bar{B}C$ fills every cell with $B=0$, $C=1$.

## 3. Examples on small maps

### Two variables

$F=\Sigma m(0,2,3)$

<svg viewBox="0 0 152 132" width="152" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">B</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L136 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L136 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M48.0 44.0 L86.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 44.0 L86.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 112.0 L48.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 112.0 L48.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M50.2 84.2 L129.8 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 84.2 L129.8 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 109.8 L50.2 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M50.2 109.8 L50.2 84.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

The column $B=0$ gives $\bar{B}$ and the row $A=1$ gives $A$. So $F=A+\bar{B}$.

### Three variables, SOP

$F=\Sigma m(0,2,3,4,6)$

<svg viewBox="0 0 244 132" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="157.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M37 44.0 L86.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 44.0 L86.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 112.0 L37 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 44.0 L235 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M235 112.0 L186.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 112.0 L186.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M142.2 46.2 L221.8 46.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 46.2 L221.8 71.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 71.8 L142.2 71.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M142.2 71.8 L142.2 46.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

The two outer columns wrap into a quad: only $C=0$ is common, so the term is $\bar{C}$. The 1 in cell 3 pairs with cell 2: $\bar{A}B$.

$$F=\bar{C}+\bar{A}B$$

### Three variables, POS

$F=\Pi M(1,5,7)$. Put 0 in these cells and group the zeros.

<svg viewBox="0 0 244 132" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><path d="M94.0 44.0 L132.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 44.0 L132.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 112.0 L94.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M94.0 112.0 L94.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M96.2 84.2 L175.8 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 84.2 L175.8 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 109.8 L96.2 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M96.2 109.8 L96.2 84.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

In a POS term a variable that stays **0** is written plain and one that stays **1** gets a bar.

- Cells 1, 5: $B=0$, $C=1$ → $(B+\bar{C})$
- Cells 5, 7: $A=1$, $C=1$ → $(\bar{A}+\bar{C})$

$$F=(B+\bar{C})(\bar{A}+\bar{C})$$

### Four variables: largest groups first

$F=\Sigma m(0,1,4,5,10,12,13,14)$

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="86" y="150" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="65.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="150" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="111.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="150" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="224" y="150" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="203.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="188" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="132" y="188" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="178" y="188" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="224" y="188" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="203.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M48.0 44.0 L132.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 44.0 L132.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 112.0 L48.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 112.0 L48.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M50.2 84.2 L129.8 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 84.2 L129.8 147.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 147.8 L50.2 147.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M50.2 147.8 L50.2 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M37 124.4 L81.6 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M81.6 124.4 L81.6 145.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M81.6 145.6 L37 145.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M190.4 124.4 L235 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M235 145.6 L190.4 145.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M190.4 145.6 L190.4 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M186.0 120.0 L224.0 120.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M224.0 120.0 L224.0 188.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M224.0 188.0 L186.0 188.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M186.0 188.0 L186.0 120.0" fill="none" stroke="#b06000" stroke-width="2"/></svg>

Suppose you cover cells 12 and 13 with a pair $AB\bar{C}$. That is correct but not minimal, because the quad 4, 5, 12, 13 gives the smaller term $B\bar{C}$. **Always look for an octet, then a quad, then a pair.**

- Quad 0, 1, 4, 5 → $\bar{A}\bar{C}$
- Quad 4, 5, 12, 13 → $B\bar{C}$
- Pair 10, 14 → $AC\bar{D}$

$$F=\bar{A}\bar{C}+B\bar{C}+AC\bar{D}$$

This has 7 literals.

The green pair 12, 14 is also possible, but all its cells are already covered, so it is not used.

## 4. Implicants, prime and essential

<svg viewBox="0 0 250 170" width="250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><ellipse cx="125" cy="85" rx="113.1" ry="78" fill="#ffe3b3" stroke="#111" stroke-width="1.5"/><text x="125" y="24" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Implicants</text><ellipse cx="125" cy="85" rx="78.3" ry="54" fill="#cfe0fa" stroke="#111" stroke-width="1.5"/><text x="125" y="54" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Prime implicants</text><ellipse cx="125" cy="85" rx="36.25" ry="25" fill="#cfeedd" stroke="#111" stroke-width="1.5"/><text x="125" y="90" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">EPI</text></svg>

| Name | Meaning |
|---|---|
| **Implicant** | a product term that is 1 only where $f$ is 1: any valid group |
| **Prime implicant (PI)** | a group that is not completely inside a bigger valid group |
| **Essential prime implicant (EPI)** | a PI that covers at least one 1 that **no other PI** covers |
| **Redundant PI** | a PI whose 1s are all covered by the terms already chosen |

Formally, $g$ is an implicant of $f$ if $g=1$ always makes $f=1$, written $g\to f$; we also say $f$ covers $g$. Example: for $f=x\bar{y}+z$, both $x\bar{y}$ and $z$ are implicants. In any SOP, every product term is an implicant of the function.

In a 3-variable map, if a whole row of four 1s exists, a pair inside that row is an implicant but **not** prime, because the quad contains it.

> [!IMPORTANT]
> To find the EPIs: for every 1, count the PIs that cover it. If the count is 1, that PI is essential.

### The biggest group can be useless

$F=\Sigma m(1,5,6,7,11,12,13,15)$

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="150" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="65.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="150" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="111.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="150" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="157.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="150" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="86" y="188" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="132" y="188" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="178" y="188" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="157.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="188" font-size="8.5" text-anchor="end" fill="#777">10</text><path d="M94.0 44.0 L132.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 44.0 L132.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 112.0 L94.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M94.0 112.0 L94.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M142.2 84.2 L221.8 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 84.2 L221.8 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 109.8 L142.2 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M142.2 109.8 L142.2 84.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M144.4 124.4 L173.6 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M173.6 124.4 L173.6 183.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M173.6 183.6 L144.4 183.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M144.4 183.6 L144.4 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M48.0 120.0 L132.0 120.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M132.0 120.0 L132.0 150.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M132.0 150.0 L48.0 150.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M48.0 150.0 L48.0 120.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M96.2 84.2 L175.8 84.2" fill="none" stroke="#8430ce" stroke-width="2"/><path d="M175.8 84.2 L175.8 147.8" fill="none" stroke="#8430ce" stroke-width="2"/><path d="M175.8 147.8 L96.2 147.8" fill="none" stroke="#8430ce" stroke-width="2"/><path d="M96.2 147.8 L96.2 84.2" fill="none" stroke="#8430ce" stroke-width="2"/></svg>

- 5 prime implicants: $\bar{A}\bar{C}D,\ \bar{A}BC,\ ACD,\ AB\bar{C}$ and the quad $BD$.
- Cells 1, 6, 11 and 12 are each covered by one PI only, so the four **pairs** are essential.
- After choosing them, all cells of the quad are covered. $BD$ is **redundant**.

$$F=\bar{A}\bar{C}D+\bar{A}BC+ACD+AB\bar{C}$$

> [!WARNING]
> "Take the largest group first" is only a guide. Choose the essential PIs first, and then see what is left.

## 5. Finding the minimal SOP

1. Find **all** prime implicants.
2. Mark the essential ones and put them in the answer.
3. Cross out every 1 that they cover. Drop any PI that now covers nothing new.
4. If nothing is left, the answer is complete and it is the **only** minimal SOP.
5. If something is left, choose the fewest extra PIs. Prefer a PI that covers the most uncovered 1s, and among equal choices the one with fewer literals. Every 1 must be covered at the end.

### Prime implicant chart

Write PIs as rows and minterms as columns, and mark what each PI covers. A column with a single mark shows an essential PI. For the function in section 4:

| PI | 1 | 5 | 6 | 7 | 11 | 12 | 13 | 15 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $\bar{A}\bar{C}D$ (EPI) | ✓ | ✓ | | | | | | |
| $\bar{A}BC$ (EPI) | | | ✓ | ✓ | | | | |
| $ACD$ (EPI) | | | | | ✓ | | | ✓ |
| $AB\bar{C}$ (EPI) | | | | | | ✓ | ✓ | |
| $BD$ (redundant) | | ✓ | | ✓ | | | ✓ | ✓ |

## 6. How many minimal expressions?

If the essential PIs do not cover everything, there may be more than one minimal answer.

$F=\Sigma m(1,3,5,7,8,9,12)$

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="157.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="86" y="150" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="65.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="150" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="178" y="150" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="224" y="150" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="86" y="188" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="65.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="188" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="111.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="188" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="224" y="188" font-size="8.5" text-anchor="end" fill="#777">10</text><path d="M94.0 44.0 L178.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M178.0 44.0 L178.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M178.0 112.0 L94.0 112.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M94.0 112.0 L94.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M50.2 122.2 L83.8 122.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 122.2 L83.8 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 185.8 L50.2 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M50.2 185.8 L50.2 122.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M127.6 33 L127.6 69.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M127.6 69.6 L98.4 69.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M98.4 69.6 L98.4 33" fill="none" stroke="#188038" stroke-width="2"/><path d="M98.4 162.4 L127.6 162.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M127.6 162.4 L127.6 199" fill="none" stroke="#188038" stroke-width="2"/><path d="M98.4 199 L98.4 162.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M48.0 158.0 L132.0 158.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M132.0 158.0 L132.0 188.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M132.0 188.0 L48.0 188.0" fill="none" stroke="#b06000" stroke-width="2"/><path d="M48.0 188.0 L48.0 158.0" fill="none" stroke="#b06000" stroke-width="2"/></svg>

- PIs: $\bar{A}D,\ A\bar{C}\bar{D},\ \bar{B}\bar{C}D,\ A\bar{B}\bar{C}$
- EPIs: $\bar{A}D$ (cells 3, 5, 7) and $A\bar{C}\bar{D}$ (cell 12)
- Only cell 9 is left. Either $\bar{B}\bar{C}D$ or $A\bar{B}\bar{C}$ covers it, and both have 3 literals.

So there are **2** minimal SOPs:

$$\bar{A}D+A\bar{C}\bar{D}+\bar{B}\bar{C}D$$

$$\bar{A}D+A\bar{C}\bar{D}+A\bar{B}\bar{C}$$

**To count them:** remove the columns covered by EPIs, write the small chart that is left, and list every way to cover it with the fewest PIs. If the leftover parts are independent, multiply the number of choices.

### Cyclic map

In a cyclic map every 1 is covered by at least two PIs, so there is **no essential PI**. In the usual cyclic maps all PIs have the same size.

$F=\Sigma m(0,1,2,5,6,7)$ has 6 PIs, all pairs, and 2 minimal answers:

<svg viewBox="0 0 244 132" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M48.0 44.0 L132.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 44.0 L132.0 74.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 74.0 L48.0 74.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 74.0 L48.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M96.2 84.2 L175.8 84.2" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M175.8 84.2 L175.8 109.8" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M175.8 109.8 L96.2 109.8" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M96.2 109.8 L96.2 84.2" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M190.4 48.4 L219.6 48.4" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M219.6 48.4 L219.6 107.6" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M219.6 107.6 L190.4 107.6" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M190.4 107.6 L190.4 48.4" fill="none" stroke="#c5221f" stroke-width="2"/></svg>

$$F=\bar{A}\bar{B}+AC+B\bar{C}$$

<svg viewBox="0 0 244 132" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M37 44.0 L86.0 44.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M86.0 44.0 L86.0 74.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M86.0 74.0 L37 74.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M186.0 44.0 L235 44.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M235 74.0 L186.0 74.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M186.0 74.0 L186.0 44.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M96.2 46.2 L129.8 46.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 46.2 L129.8 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M129.8 109.8 L96.2 109.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M96.2 109.8 L96.2 46.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M144.4 86.4 L219.6 86.4" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M219.6 86.4 L219.6 107.6" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M219.6 107.6 L144.4 107.6" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M144.4 107.6 L144.4 86.4" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$F=\bar{A}\bar{C}+\bar{B}C+AB$$

## 7. Don't care conditions

A function is **completely specified** if it has a value 0 or 1 for every input. Sometimes an input never occurs, or its output does not matter. That row is a **don't care**, written X, d or $\phi$. Such a function is written $F=\Sigma m(\dots)+\Sigma d(\dots)$.

With $k$ don't cares, each can become 0 or 1, so the description stands for $2^k$ different functions. For example, with 2 don't cares there are 4 functions: the pair can be 00, 01, 10 or 11.

**Rules:**

- Use an X as 1 if it makes a group bigger. Otherwise leave it as 0.
- **Never** make a group of X cells only.
- An X never has to be covered.
- For EPIs, look only at the real 1s, not at the X cells.

$F(W,X,Y,Z)=\Sigma m(5,7,8,10,13)+\Sigma d(2,9,14,15)$

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">YZ</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">WX</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="86" y="150" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="132" y="150" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="111.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="150" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="157.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="224" y="150" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="203.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="86" y="188" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="65.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="188" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="111.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="178" y="188" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="224" y="188" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="203.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M94.0 82.0 L178.0 82.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M178.0 82.0 L178.0 150.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M178.0 150.0 L94.0 150.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M94.0 150.0 L94.0 82.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M37 160.2 L83.8 160.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 160.2 L83.8 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 185.8 L37 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M188.2 160.2 L235 160.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M235 185.8 L188.2 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M188.2 185.8 L188.2 160.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

- Cell 15 is used as 1 to complete the quad 5, 7, 13, 15 → $XZ$
- Cells 8 and 10 make the pair $W\bar{X}\bar{Z}$
- Cells 2, 9 and 14 are not needed, so they become 0

$$F=XZ+W\bar{X}\bar{Z}$$

> [!WARNING]
> When don't cares exist, the minimal SOP and the minimal POS may use the same X differently. Both are correct answers, but they can be **different functions**.

## 8. Minimal POS

Two ways, same result:

1. Group the **0s** and write each group as a sum: stays 0 → plain, stays 1 → bar.
2. Find the minimal SOP of $\bar{F}$ from the 0s, then apply De Morgan.

$F=\Sigma m(1,2,3,5,6,7,13)$

<svg viewBox="0 0 244 208" width="244" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="140.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="178.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L228 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L228 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L228 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 154 L228 154" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 192 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 40 L182 192" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 40 L228 192" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="74" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="132" y="74" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="74" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="157.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="74" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="112" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="132" y="112" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="112" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="112" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="203.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="150" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="65.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="132" y="150" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="111.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="150" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="157.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="224" y="150" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="203.0" y="140.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="86" y="188" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="65.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="132" y="188" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="111.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="178" y="188" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="157.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="224" y="188" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="203.0" y="178.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M48.0 44.0 L86.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 44.0 L86.0 188.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 188.0 L48.0 188.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 188.0 L48.0 44.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M50.2 160.2 L221.8 160.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 160.2 L221.8 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M221.8 185.8 L50.2 185.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M50.2 185.8 L50.2 160.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M144.4 124.4 L219.6 124.4" fill="none" stroke="#188038" stroke-width="2"/><path d="M219.6 124.4 L219.6 183.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M219.6 183.6 L144.4 183.6" fill="none" stroke="#188038" stroke-width="2"/><path d="M144.4 183.6 L144.4 124.4" fill="none" stroke="#188038" stroke-width="2"/></svg>

- Column 00: $\bar{C}\bar{D}$ → $(C+D)$
- Row 10: $A\bar{B}$ → $(\bar{A}+B)$
- Quad 10, 11, 14, 15: $AC$ → $(\bar{A}+\bar{C})$

$$F=(C+D)(\bar{A}+B)(\bar{A}+\bar{C})$$

This has 6 literals.

The minimal SOP of the same function is $\bar{A}D+\bar{A}C+B\bar{C}D$ with 7 literals. If a question asks for the cheapest circuit, check both forms.

The same rule holds for the zeros as for the ones:

**Minimal expression = all EPIs + the fewest extra PIs for the cells still left.**

> [!NOTE]
> If there are no don't cares, minimal SOP and minimal POS use the same set of variables. A variable missing from one is missing from the other, because the function does not depend on it.

## 9. Variable entered map (VEM)

A VEM is a smaller map: one or more variables are taken out of the cell labels and written **inside** the cells.

To make it, compare the rows that differ only in the entered variable. For $f(A,B,C)=\Sigma m(0,1,3,6)$ with $C$ entered:

| $A$ | $B$ | $f$ at $C=0$ | $f$ at $C=1$ | Cell |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | $C$ |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | $\bar{C}$ |

<svg viewBox="0 0 152 132" width="152" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">B</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="67.0" y="34" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="34" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="64.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="102.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L136 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 78 L136 78" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 116 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 40 L90 116" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 40 L136 116" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="111.0" y="64.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">C</text><text x="65.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="111.0" y="102.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">C'</text></svg>

**Steps to minimize:**

1. Put 0 for every entered variable and find the SOP of the 1s.
2. Take **one** entered literal ($C$). Make its cells 1, change the old 1s to **don't care**, and put 0 in all other cells. Find the SOP and AND it with that literal.
3. Repeat for every other entered literal. $C$ and $\bar{C}$ are done separately.
4. OR all the results.

For the example:

- Step 1: only cell 00 is 1 → $\bar{A}\bar{B}$
- For $C$: cell 01 is 1, cell 00 is X → group $\bar{A}$ → $\bar{A}C$
- For $\bar{C}$: cell 11 is 1. Cell 00 is not adjacent → $AB\bar{C}$

$$f=\bar{A}\bar{B}+\bar{A}C+AB\bar{C}$$

> [!TIP]
> The 1 cells can become X in step 2 because $1=C+\bar{C}$, and step 1 has already covered them. A cell that holds X in the VEM stays X in every step.

## 10. Extra (not in PDF)

### Tabular method (Quine–McCluskey)

This is in the 2027 syllabus. The PDF shows only the final chart. The method finds all PIs by a fixed procedure, so it works for any number of variables and is easy to program.

**Steps:**

1. Write the minterms (and don't cares) in binary. Group them by the number of 1s.
2. Compare each term with those in the **next** group. If they differ in one bit, combine them: write a dash there, and tick both.
3. Repeat with the new list. Two terms combine only if their **dashes are in the same place** and one other bit differs.
4. Stop when nothing combines. All **unticked** terms are the prime implicants.
5. Make the PI chart, without columns for don't cares, and choose EPIs first.

Example: $F(A,B,C,D)=\Sigma m(0,1,4,5,7,14,15)$

**Step 1**

| Number of 1s | Minterm | Binary | Used |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0000 | ✓ |
| 1 | 1 | 0001 | ✓ |
| 1 | 4 | 0100 | ✓ |
| 2 | 5 | 0101 | ✓ |
| 3 | 7 | 0111 | ✓ |
| 3 | 14 | 1110 | ✓ |
| 4 | 15 | 1111 | ✓ |

**Step 2: pairs**

| Minterms | Term | Used |
|:-:|:-:|:-:|
| 0, 1 | 000– | ✓ |
| 0, 4 | 0–00 | ✓ |
| 1, 5 | 0–01 | ✓ |
| 4, 5 | 010– | ✓ |
| 5, 7 | 01–1 | PI: $\bar{A}BD$ |
| 7, 15 | –111 | PI: $BCD$ |
| 14, 15 | 111– | PI: $ABC$ |

**Step 3: quads**

| Minterms | Term | Used |
|:-:|:-:|:-:|
| 0, 1, 4, 5 | 0–0– | PI: $\bar{A}\bar{C}$ |

The quad appears twice, from (0,1)+(4,5) and (0,4)+(1,5). Write it once.

**Step 4: chart**

| PI | 0 | 1 | 4 | 5 | 7 | 14 | 15 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $\bar{A}\bar{C}$ (EPI) | ✓ | ✓ | ✓ | ✓ | | | |
| $ABC$ (EPI) | | | | | | ✓ | ✓ |
| $\bar{A}BD$ | | | | ✓ | ✓ | | |
| $BCD$ | | | | | ✓ | | ✓ |

Only 7 is left, and two PIs of equal size cover it. So there are 2 minimal answers:

$$F=\bar{A}\bar{C}+ABC+\bar{A}BD$$

$$F=\bar{A}\bar{C}+ABC+BCD$$

> [!TIP]
> Shortcut with decimals: two terms can combine only if the larger number has one more 1 and the difference is a power of 2. $5$ and $7$: difference 2, combine. $7$ and $8$: difference 1, but 0111 and 1000 differ in four bits, so they do not.

### Petrick's method

When no EPI is left, write one sum for each uncovered minterm and multiply. If 5 is covered by $Q$ or $R$, 13 by $R$ or $S$, and 15 by $S$ or $T$:

$$(Q+R)(R+S)(S+T)$$

Expand and simplify: $QS+RS+RT$. Each product is one way to cover everything, so here there are 3 ways with two PIs each.

### Five-variable map

Draw two 4-variable maps, for $A=0$ and $A=1$, and imagine one on top of the other. Cells in the **same position** are also adjacent.

$F(A,B,C,D,E)$ is 1 for minterms 0, 2, 5, 7, 8, 10, 13, 15, 16, 18, 24, 26.

<svg viewBox="0 0 256 420" width="256" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="136.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">A = 0</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">DE</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="50" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="50" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="156.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="194.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 56 L228 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L228 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 170 L228 170" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 208 L228 208" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 208" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 208" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 208" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 56 L182 208" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 56 L228 208" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="90" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="65.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="90" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="178" y="90" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="224" y="90" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="203.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="128" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="132" y="128" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="111.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="128" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="157.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="128" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="86" y="166" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="132" y="166" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="111.0" y="156.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="178" y="166" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="157.0" y="156.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="224" y="166" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="86" y="204" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="65.0" y="194.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="204" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="178" y="204" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="224" y="204" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="203.0" y="194.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M86.0 49 L86.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 90.0 L37 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M235 90.0 L186.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 90.0 L186.0 49" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M37 174.0 L86.0 174.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 174.0 L86.0 215" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 174.0 L235 174.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 215 L186.0 174.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M96.2 100.2 L175.8 100.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 100.2 L175.8 163.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 163.8 L96.2 163.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M96.2 163.8 L96.2 100.2" fill="none" stroke="#1a56db" stroke-width="2"/><text x="136.0" y="222" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">A = 1</text><path d="M18 240 L44 264" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="244" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">DE</text><text x="16" y="261" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="67.0" y="258" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="258" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="258" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="258" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="288.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="326.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="364.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="402.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 264 L228 264" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 302 L228 302" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 340 L228 340" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 378 L228 378" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 416 L228 416" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 264 L44 416" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 264 L90 416" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 264 L136 416" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 264 L182 416" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 264 L228 416" fill="none" stroke="#111" stroke-width="1.2"/><text x="86" y="298" font-size="8.5" text-anchor="end" fill="#777">16</text><text x="65.0" y="288.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="298" font-size="8.5" text-anchor="end" fill="#777">17</text><text x="178" y="298" font-size="8.5" text-anchor="end" fill="#777">19</text><text x="224" y="298" font-size="8.5" text-anchor="end" fill="#777">18</text><text x="203.0" y="288.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="86" y="336" font-size="8.5" text-anchor="end" fill="#777">20</text><text x="132" y="336" font-size="8.5" text-anchor="end" fill="#777">21</text><text x="178" y="336" font-size="8.5" text-anchor="end" fill="#777">23</text><text x="224" y="336" font-size="8.5" text-anchor="end" fill="#777">22</text><text x="86" y="374" font-size="8.5" text-anchor="end" fill="#777">28</text><text x="132" y="374" font-size="8.5" text-anchor="end" fill="#777">29</text><text x="178" y="374" font-size="8.5" text-anchor="end" fill="#777">31</text><text x="224" y="374" font-size="8.5" text-anchor="end" fill="#777">30</text><text x="86" y="412" font-size="8.5" text-anchor="end" fill="#777">24</text><text x="65.0" y="402.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="132" y="412" font-size="8.5" text-anchor="end" fill="#777">25</text><text x="178" y="412" font-size="8.5" text-anchor="end" fill="#777">27</text><text x="224" y="412" font-size="8.5" text-anchor="end" fill="#777">26</text><text x="203.0" y="402.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M86.0 257 L86.0 298.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 298.0 L37 298.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M235 298.0 L186.0 298.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 298.0 L186.0 257" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M37 382.0 L86.0 382.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 382.0 L86.0 423" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 382.0 L235 382.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 423 L186.0 382.0" fill="none" stroke="#c5221f" stroke-width="2"/></svg>

- The corners are 1 in both maps: 8 cells, $A$ disappears → $\bar{C}\bar{E}$
- The middle quad is only in $A=0$ → $\bar{A}CE$

$$F=\bar{C}\bar{E}+\bar{A}CE$$

### Limits worth knowing

- A checkerboard map (XOR or XNOR of all variables) has no adjacent 1s. Its minimal SOP has $2^{n-1}$ terms of $n$ literals, which is the worst case.
- An SOP that is minimal in two levels is not always the smallest circuit. Factoring or XOR gates can be cheaper.

## 11. Solved examples

### Example 1 (easy): read a group

**Question:** In a 4-variable map a group has cells 1, 3, 9, 11. Write the term.

**Solution:** In binary: 0001, 0011, 1001, 1011. $B=0$ and $D=1$ stay the same. The term is $\bar{B}D$. It is a quad that wraps from top to bottom.

### Example 2 (easy): expression to minimal SOP

**Question:** Minimize $F=\bar{A}B+ABC+\bar{A}\bar{B}\bar{C}$.

**Solution:** Cells: $\bar{A}B$ → 2, 3; $ABC$ → 7; $\bar{A}\bar{B}\bar{C}$ → 0. So $F=\Sigma m(0,2,3,7)$.

Pairs: (0,2) → $\bar{A}\bar{C}$, (2,3) → $\bar{A}B$, (3,7) → $BC$. Cell 0 and cell 7 make the first and last essential, and together they cover everything.

$$F=\bar{A}\bar{C}+BC$$

The term $\bar{A}B$ is the consensus term from topic 02.01.

### Example 3 (GATE level): PIs and EPIs

**Question:** Find the number of PIs and EPIs of $F(A,B,C,D)=\Sigma m(4,5,6,7,8,10,11,15)$.

**Solution:**

- Quad 4, 5, 6, 7 → $\bar{A}B$
- Pairs not inside the quad: (7,15) → $BCD$, (8,10) → $A\bar{B}\bar{D}$, (10,11) → $A\bar{B}C$, (11,15) → $ACD$

That is **5 PIs**. Cell 4 needs $\bar{A}B$ and cell 8 needs $A\bar{B}\bar{D}$. Cells 11 and 15 have two choices each. So there are **2 EPIs**.

The two left cells 11 and 15 are both in $ACD$, so the minimal SOP is $\bar{A}B+A\bar{B}\bar{D}+ACD$.

### Example 4 (GATE level): SOP and POS with don't cares

**Question:** Find the minimal SOP and the minimal POS of $F(W,X,Y,Z)=\Sigma m(1,3,7,11,15)+\Sigma d(0,2,5)$.

**Solution:** **SOP:** $YZ$ covers 3, 7, 11, 15 and is essential. Cell 1 is left. Use 0, 1, 2, 3 → $\bar{W}\bar{X}$, or 1, 3, 5, 7 → $\bar{W}Z$. Both give 4 literals, so there are 2 minimal SOPs.

**POS:** the zeros are 4, 6, 8, 9, 10, 12, 13, 14. All cells with $Z=0$ are 0 or X → $(Z)$. Cells 8, 9, 12, 13 → $(\bar{W}+Y)$.

$$F=Z(\bar{W}+Y)\quad(3\text{ literals})$$

The POS is cheaper. As a function it equals $\bar{W}Z+YZ$, so it agrees with the second SOP but not with the first one: $\bar{W}\bar{X}+YZ$ is 1 at the don't cares 0 and 2.

## Questions from the PDF, with solutions

Every question of the PDF is here, in its own order where possible. Try it first, then open the solution. Page numbers are PDF page numbers.

**Question 1** · PDF p. 38–39 · Example

Find the simplest SOP and the simplest POS for this truth table with a 2-variable K-map.

| $A$ | $B$ | $F$ |
|:-:|:-:|:-:|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

<details>
<summary><b>Show solution</b></summary>

**SOP:** the two 1s (cells 0, 1) form a pair. $B$ changes, $A=0$ stays: $F=\bar{A}$.

**POS:** the two 0s (cells 2, 3) form a pair. $B$ changes, $A=1$ stays, and in POS a 1 is written complemented: $F=\bar{A}$.

Both give **$F=\bar{A}$**.

</details>

---

**Question 2** · PDF p. 40 · Example

Minimize $F(A,B,C)=\Sigma m(0,1,2,4,5)$.

<svg viewBox="0 0 236 124" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text></svg>

<details>
<summary><b>Show solution</b></summary>

- Quad 0, 1, 4, 5: only $B=0$ stays → $\bar{B}$
- Cell 2 is left. Pair 0, 2: $A=0$, $C=0$ stay → $\bar{A}\bar{C}$

**Answer:** **$F=\bar{B}+\bar{A}\bar{C}$**

</details>

---

**Question 3** · PDF p. 40 · Example

Minimize $F(A,B,C)=\Pi M(3,6,7)$ as a POS.

<svg viewBox="0 0 236 124" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BC</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="152.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text></svg>

<details>
<summary><b>Show solution</b></summary>

Group the **zeros**. In POS a 0 is written as the variable, a 1 as its complement.

- Pair 3, 7: $B=1$, $C=1$ stay → $(\bar{B}+\bar{C})$
- Pair 6, 7: $A=1$, $B=1$ stay → $(\bar{A}+\bar{B})$

**Answer:** **$F=(\bar{B}+\bar{C})(\bar{A}+\bar{B})$**

</details>

---

**Question 4** · PDF p. 40–41 · Example

Minimize $F(y,z,w,x)=\Sigma m(1,4,5,7,9,13,14,15)$. How many literals does the minimal SOP have?

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">wx</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">yz</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="108.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text></svg>

<details>
<summary><b>Show solution</b></summary>

- Quad 5, 7, 13, 15 → $xz$ (2 literals)
- Quad 1, 5, 9, 13 → $\bar{w}x$ (2)
- Cell 4: pair 4, 5 → $\bar{w}\bar{y}z$ (3)
- Cell 14: pair 14, 15 → $wyz$ (3)

**Answer:** **$F=\bar{w}x+xz+\bar{w}\bar{y}z+wyz$, 10 literals.** Using two pairs instead of the quad 1, 5, 9, 13 would give 14 literals, so take the biggest groups first.

</details>

---

**Question 5** · PDF p. 43 · Example (Fig. 1.47)

Find the number of prime implicants (PIs) and essential prime implicants (EPIs).

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="64.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="152.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

<details>
<summary><b>Show solution</b></summary>

- Four corners 0, 2, 8, 10 → $\bar{B}\bar{D}$
- Pairs (0,1), (2,6), (8,12), (10,11)

**5 PIs.** Cells 1, 6, 12 and 11 are each covered by only one PI, so the four pairs are essential: **4 EPIs.** The four pairs already cover the corners, so the quad is redundant.

</details>

---

**Question 6** · PDF p. 43 · Rack Your Brain

Find the number of prime implicants and essential prime implicants.

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

<details>
<summary><b>Show solution</b></summary>

The 1s are $\Sigma m(0,1,2,5,6,7,8,10,14,15)$. The prime implicants are:

- 0, 2, 8, 10 → $\bar{B}\bar{D}$
- 6, 7, 14, 15 → $BC$
- 2, 6, 10, 14 → $C\bar{D}$
- 0, 1 → $\bar{A}\bar{B}\bar{C}$
- 1, 5 → $\bar{A}\bar{C}D$
- 5, 7 → $\bar{A}BD$

That is **6 PIs**. Cell 8 is only in $\bar{B}\bar{D}$ and cell 15 only in $BC$. All other cells are in two or more PIs. So there are **2 EPIs**.

</details>

---

**Question 7** · PDF p. 44 · Example

For $F(y,z,w,x)=\Sigma m(3,4,5,7,9,13,14,15)$ find the PIs, the EPIs and the minimal SOP.

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">wx</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">yz</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="152.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="108.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text></svg>

<details>
<summary><b>Show solution</b></summary>

| PI | Cells | Essential? |
|---|---|---|
| $\bar{w}\bar{y}z$ | 4, 5 | yes, 4 |
| $wx\bar{y}$ | 3, 7 | yes, 3 |
| $wyz$ | 14, 15 | yes, 14 |
| $\bar{w}xy$ | 9, 13 | yes, 9 |
| $xz$ | 5, 7, 13, 15 | no |

**5 PIs, 4 EPIs.** The EPIs cover all cells, so the quad is redundant:

**Answer:** **$F=\bar{w}\bar{y}z+wx\bar{y}+wyz+\bar{w}xy$**

</details>

---

**Question 8** · PDF p. 46 · Q7

Minimize $F(x,y,z,w)=\Sigma m(1,2,5,12)+\Sigma d(0,7,8,10,13,15)$.

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">zw</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">xy</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="64.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text></svg>

<details>
<summary><b>Show solution</b></summary>

- Cell 2: quad 0, 2, 8, 10 → $\bar{y}\bar{w}$
- Cells 1 and 5: pair 1, 5 → $\bar{x}\bar{z}w$ covers both at once
- Cell 12: pair 8, 12 → $x\bar{z}\bar{w}$, or pair 12, 13 → $xy\bar{z}$

**Answer:** **$F=\bar{y}\bar{w}+\bar{x}\bar{z}w+x\bar{z}\bar{w}$ or $F=\bar{y}\bar{w}+\bar{x}\bar{z}w+xy\bar{z}$, 8 literals each.**

Taking the quad 5, 7, 13, 15 ($yw$) for cell 5 leaves cell 1 alone and needs a fourth term: 10 literals, not minimal.

</details>

---

**Question 9** · PDF p. 47 · Example

How many minimal SOP expressions does this map have?

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

<details>
<summary><b>Show solution</b></summary>

- $\bar{B}\bar{D}$ (0, 2, 8, 10) is essential because of 8 and 10.
- $BD$ (5, 7, 13, 15) is essential because of 13 and 15.
- Cells 4 and 6 are left. Both are covered by $\bar{A}B$ (4, 5, 6, 7) and also by $\bar{A}\bar{D}$ (0, 2, 4, 6).

**2 minimal SOPs:** $\bar{B}\bar{D}+BD+\bar{A}B$ and $\bar{B}\bar{D}+BD+\bar{A}\bar{D}$

</details>

---

**Question 10** · PDF p. 48 · Q8

Find the number of minimal SOPs of this map. ($AB$ is on top, $CD$ on the left.)

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AB</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">CD</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

<details>
<summary><b>Show solution</b></summary>

The 1s are $\Sigma m(0,4,5,10,11,13,15)$. All PIs are pairs:

- $P$ = (0,4) → $\bar{A}\bar{C}\bar{D}$, **essential** for 0
- $Q$ = (4,5) → $\bar{A}B\bar{C}$
- $R$ = (5,13) → $B\bar{C}D$
- $S$ = (13,15) → $ABD$
- $T$ = (15,11) → $ACD$
- $V$ = (10,11) → $A\bar{B}C$, **essential** for 10

$P$ and $V$ cover 0, 4, 10, 11. Cells 5, 13, 15 are left. Two more pairs are enough: $R+S$, $R+T$ or $Q+S$.

**3 minimal SOPs:** $P+V+R+S$, $P+V+R+T$, $P+V+Q+S$

</details>

---

**Question 11** · PDF p. 49 · Example

Draw the variable entered map (VEM) of $f(x,y,z)=\Sigma m(1,2,3,5,6)$ with $z$ as the entered variable.

<details>
<summary><b>Show solution</b></summary>

Take the rows in pairs with the same $x,y$ and compare $f$ with $z$:

| $x$ | $y$ | $f$ for $z=0$, $z=1$ | Cell |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0, 1 | $z$ |
| 0 | 1 | 1, 1 | 1 |
| 1 | 0 | 0, 1 | $z$ |
| 1 | 1 | 1, 0 | $\bar{z}$ |

</details>

---

**Question 12** · PDF p. 50 · Q9

Find the minimal expression for this VEM. ($XY$ is on top, $Z$ on the left, $\phi$ is a don't care.)

<svg viewBox="0 0 236 124" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">XY</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Z</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">D</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="152.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">D'</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">D'</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">D</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">φ</text></svg>

<details>
<summary><b>Show solution</b></summary>

**Step 1:** set $D$ and $\bar{D}$ to 0. Only the column $XY=01$ is 1 → $\bar{X}Y$

**Step 2, for $D$:** cells with $D$ are 1, the 1s already used become don't cares. Columns 00 and 01 together → $\bar{X}$, so the term is $\bar{X}D$

**Step 3, for $\bar{D}$:** cells $XY=11$ and $10$ with $Z=0$ → $X\bar{Z}$, so the term is $X\bar{Z}\bar{D}$

**Answer:** **$F=\bar{X}Y+\bar{X}D+X\bar{Z}\bar{D}$**

</details>

---

**Question 13** · PDF p. 51 · Q10

Find the minimal POS of $f(p,q,r,s)=\Pi M(0,1,2,3,4,7,$ $8,11,12,13,14,15)$.

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">rs</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">pq</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="152.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="64.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="108.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="152.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

<details>
<summary><b>Show solution</b></summary>

Group the zeros into four quads:

- 0, 1, 2, 3 ($p=0,q=0$) → $(p+q)$
- 12, 13, 14, 15 ($p=1,q=1$) → $(\bar{p}+\bar{q})$
- 0, 4, 8, 12 ($r=0,s=0$) → $(r+s)$
- 3, 7, 11, 15 ($r=1,s=1$) → $(\bar{r}+\bar{s})$

All four are essential.

**Answer:** **$f=(p+q)(r+s)(\bar{p}+\bar{q})(\bar{r}+\bar{s})$, 8 literals.** It equals $(p\oplus q)(r\oplus s)$.

</details>

---

**Question 14** · PDF p. 51 · GATE CSE 2003

The literal count of an expression is the number of literals that appear in it, each time counted. For example, $xy+x\bar{z}$ has the count 4. What are the minimum literal counts of the POS and the SOP of this map? (X = don't care)

<svg viewBox="0 0 236 192" width="236" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M18 16 L44 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="20" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">zw</text><text x="16" y="37" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">xy</text><text x="66.0" y="34" font-size="12" text-anchor="middle" fill="#111">00</text><text x="110.0" y="34" font-size="12" text-anchor="middle" fill="#111">01</text><text x="154.0" y="34" font-size="12" text-anchor="middle" fill="#111">11</text><text x="198.0" y="34" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="62.0" font-size="12" text-anchor="middle" fill="#111">00</text><text x="29" y="96.0" font-size="12" text-anchor="middle" fill="#111">01</text><text x="29" y="130.0" font-size="12" text-anchor="middle" fill="#111">11</text><text x="29" y="164.0" font-size="12" text-anchor="middle" fill="#111">10</text><path d="M44 40 L220 40" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 74 L220 74" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 108 L220 108" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 142 L220 142" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 176 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 40 L44 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M88 40 L88 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M132 40 L132 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M176 40 L176 176" fill="none" stroke="#111" stroke-width="1.2"/><path d="M220 40 L220 176" fill="none" stroke="#111" stroke-width="1.2"/><text x="84" y="70" font-size="8.5" text-anchor="end" fill="#777">0</text><text x="64.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="128" y="70" font-size="8.5" text-anchor="end" fill="#777">1</text><text x="108.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="70" font-size="8.5" text-anchor="end" fill="#777">3</text><text x="152.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="70" font-size="8.5" text-anchor="end" fill="#777">2</text><text x="196.0" y="62.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="84" y="104" font-size="8.5" text-anchor="end" fill="#777">4</text><text x="64.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="128" y="104" font-size="8.5" text-anchor="end" fill="#777">5</text><text x="108.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="172" y="104" font-size="8.5" text-anchor="end" fill="#777">7</text><text x="152.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="216" y="104" font-size="8.5" text-anchor="end" fill="#777">6</text><text x="196.0" y="96.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="84" y="138" font-size="8.5" text-anchor="end" fill="#777">12</text><text x="64.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="128" y="138" font-size="8.5" text-anchor="end" fill="#777">13</text><text x="108.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="172" y="138" font-size="8.5" text-anchor="end" fill="#777">15</text><text x="152.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="216" y="138" font-size="8.5" text-anchor="end" fill="#777">14</text><text x="196.0" y="130.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="84" y="172" font-size="8.5" text-anchor="end" fill="#777">8</text><text x="64.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="128" y="172" font-size="8.5" text-anchor="end" fill="#777">9</text><text x="108.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="172" y="172" font-size="8.5" text-anchor="end" fill="#777">11</text><text x="152.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="216" y="172" font-size="8.5" text-anchor="end" fill="#777">10</text><text x="196.0" y="164.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text></svg>

Options:

- (1) (11, 9)
- (2) (9, 13)
- (3) (9, 10)
- (4) (11, 11)

<details>
<summary><b>Show solution</b></summary>

**POS, group the zeros** (3, 4, 6, 9, 11, 14):

- pair 4, 6 → $(x+\bar{y}+w)$
- 6, 14 with X at 7, 15 → $(\bar{y}+\bar{z})$
- 3, 11 with X at 7, 15 → $(\bar{z}+\bar{w})$
- 9, 11 with X at 8, 10 → $(\bar{x}+y)$

$F=(\bar{y}+\bar{z})(\bar{z}+\bar{w})(\bar{x}+y)(x+\bar{y}+w)$: $2+2+2+3=$ **9 literals**.

**SOP:** this is the same map as in Q7 above: $\bar{y}\bar{w}+\bar{x}\bar{z}w+x\bar{z}\bar{w}$, **8 literals**.

So the map as printed gives **(9, 8)**. The PDF marks option 3, (9, 10), which counts the non-minimal SOP with 4 terms.

</details>

---

## 12. Common mistakes

> [!WARNING]
> - Labelling the map 00, 01, 10, 11.
> - Missing the wrap-around, above all the **four corners**.
> - Making a group of 3 or 6 cells.
> - Counting a small group as a PI when it is inside a bigger one.
> - Forgetting a PI that is not used in the answer. "Number of PIs" counts **all** of them, not only the ones in the minimal SOP.
> - Calling a PI essential because it covers a don't care alone. Only real 1s count.
> - Forgetting that a group made **with** don't cares can swallow a smaller PI.
> - Writing POS terms with the SOP rule. In POS, 0 is plain and 1 has a bar.
> - Reading $f(p,q,r,s)$ with the wrong variable as the most significant bit.

## 13. How GATE asks it

> [!IMPORTANT]
> Verified previous year questions and what they test:
>
> | Paper | Idea |
> |---|---|
> | GATE CSE 2003 | Minimum literal counts of POS and SOP from a map with don't cares |
> | GATE CSE 2008, 2012 | Minimal form of a map with don't cares |
> | GATE CSE 2014 Set 3 | Minimal SOP from a minterm list with don't cares |
> | GATE CSE 2015 Set 3 | Total number of prime implicants |
> | GATE CSE 2017 Set 1 | Work from a map with don't cares |
> | GATE CSE 2018 | Number of essential prime implicants with don't cares |

Fast methods:

- **Count PIs:** start from each 1 and find every maximal group that contains it. Then remove repeats.
- **Count EPIs:** look for lonely 1s with few neighbours first.
- **Match an option:** plug in two or three cells. One wrong cell removes the option.
- **Literals:** use $n-k$ for each group and add.

## Summary

- Map order 00, 01, 11, 10. A group of $2^k$ cells leaves $n-k$ literals.
- PI = cannot grow. EPI = the only PI on some 1.
- Minimal SOP = all EPIs + the fewest extra PIs.
- EPIs cover everything → the minimal SOP is unique. No EPI at all → cyclic map.
- Don't care: use it to grow a group, never cover it alone; $k$ of them mean $2^k$ functions.
- POS: group the 0s; 0 is plain, 1 has a bar.
- VEM: 1s first, then each entered literal with the old 1s as X.
- Tabular method: group by number of 1s, combine terms that differ in one bit, unticked terms are PIs.
