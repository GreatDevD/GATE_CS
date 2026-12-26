---
title: Combinational Circuits
---

Output depends only on the present inputs. Steps: inputs and outputs → truth table → simplify → draw.

## Adders and subtractors

| Block | Main output | Second output | NAND | NOR |
|---|---|---|:-:|:-:|
| Half adder | $A\oplus B$ | $AB$ | 5 | 5 |
| Full adder | $A\oplus B\oplus C$ | $AB+C(A\oplus B)$ | 9 | 9 |
| Half subtractor | $A\oplus B$ | $\bar{A}B$ | 5 | 5 |
| Full subtractor | $A\oplus B\oplus b$ | $\bar{A}B+(\overline{A\oplus B})b$ | 9 | 9 |

- Full adder = 2 half adders + OR. $C_{out}$ = majority $=AB+BC+CA$.
- Full subtractor borrow $=\bar{A}B+\bar{A}b+Bb$.
- Adder–subtractor: $M=1$ → $A+\bar{B}+1$ ($M$ to the XORs and to $C_0$).
- Signed overflow $=C_n\oplus C_{n-1}$.

## Speed

- Ripple: $T=(n-1)t_c+\max(t_s,t_c)$, $O(n)$
- From gates: last sum $=2t_X+(n-1)(t_A+t_O)$, last carry $=t_X+n(t_A+t_O)$
- CLA: $G_i=A_iB_i$, $P_i=A_i\oplus B_i$, $C_{i+1}=G_i+P_iC_i$, $S_i=P_i\oplus C_i$
- CLA generator: $\frac{n(n+1)}{2}$ AND, $n$ OR
- Fan-in $k$: $\lceil\log_k(n+1)\rceil$ levels, $O(\log n)$

## BCD adder

Add 0110 if sum > 9: $K+Z_8Z_4+Z_8Z_2=1$. Two 4-bit adders.

## Encoder and decoder

- Encoder: $2^n$ → $n$. Output bit $j$ = OR of inputs with bit $j$ = 1. Only one input may be active.
- 8 to 3: $A_2=D_4+D_5+D_6+D_7$, $A_1=D_2+D_3+D_6+D_7$, $A_0=D_1+D_3+D_5+D_7$
- Priority 4 to 2: $Y_1=I_3+I_2$, $Y_0=I_3+\bar{I_2}I_1$, valid $=I_3+I_2+I_1+I_0$
- Decoder: $n$ → $2^n$, output $i=E\cdot m_i$. Decoder + OR = any function.
- Active-low outputs: NAND of outputs = OR of minterms; AND = product of maxterms.

## MUX and DEMUX

- $2^n\times1$ MUX: $n$ selects. 2×1: $Y=\bar{S}I_0+SI_1$
- 2×1 MUXes needed: NOT, AND, OR → 1; NAND, NOR, XOR, XNOR → 2
- $n$-variable function: $2^n\times1$ MUX, or $2^{n-1}\times1$ MUX + inverter
- Data input rule: both minterms → 1, none → 0, else $X$ or $\bar{X}$
- DEMUX = decoder with enable as data

## Trees

$$\text{levels}=\lceil\log_N M\rceil$$

$$\text{devices}=\sum\left\lceil\frac{M}{N^k}\right\rceil$$

8×1 from 2×1: 7. 3×8 from 1×2: 7. 4×16 from 2×4: 5. 6×64 from 3×8: 9.

## ROM

- Size $=2^{\text{inputs}}\times\text{outputs}$ bits. ROM = decoder + OR matrix.
- Decoder $d$ bits + MUX $n-d$ bits: connections $2^d+2^{n-d}$ (fewest when equal), links $2^n$.
- More words → new address bit on enables. Wider words → same address to all chips.
- PLA: both arrays programmable. PAL: AND only. ROM: OR only.

## Comparator

$x_i=A_i\odot B_i$

- $A=B$: $x_1x_0$
- $A>B$: $A_1\bar{B_1}+x_1A_0\bar{B_0}$
- $A<B$: $\bar{A_1}B_1+x_1\bar{A_0}B_0$
- Number of pairs with $A>B$: $2^{n-1}(2^n-1)$

## Hazards

- Static-1: two adjacent 1s with no common group. Fix: add the consensus term.
- $AB+\bar{A}C$ glitches at $B=C=1$ → add $BC$.

## Don't confuse

> [!WARNING]
> - **Carry** $AB+C(A\oplus B)$ vs **borrow** $\bar{A}B+b(\overline{A\oplus B})$
> - **Decoder** (1 of $2^n$ lines on) vs **encoder** (code of the active line)
> - **MUX** (many → one) vs **DEMUX** (one → many)
> - **3×8 decoder** = 3 inputs; **8×1 MUX** = 8 data inputs
> - **More words** vs **wider words** in ROM expansion
> - **Glitch** (short, from delays) vs **stuck-at fault** (permanent)
