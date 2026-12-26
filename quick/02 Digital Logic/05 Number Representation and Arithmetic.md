---
title: Number Representation and Arithmetic
---

## Bases

- To decimal: digit × weight. From decimal: **divide** for the integer (read upwards), **multiply** for the fraction (read downwards).
- Octal = 3 bits, hexadecimal = 4 bits, grouped from the point outwards.
- $n$ digits in base $r$: largest value $r^n-1$. Digits needed for $K$ values: $\lceil\log_r K\rceil$.
- Unknown base: write an equation, and check that every digit is smaller than the base.

## Codes

- **BCD:** illegal 1010 to 1111. Add 6 if a group is illegal **or** has a carry.
- **Excess-3:** carry → +3, no carry → –3, for every group.
- **Self-complementing:** 2421, 3321, 84–2–1, 631–1, excess-3. Not 8421.
- **Gray:** $G_i=b_{i+1}\oplus b_i$. Back: $b_i=b_{i+1}\oplus G_i$.

## Complements

- $(b-1)$'s: $(b^n-1)-x$. Carry → add 1. No carry → complement again, minus sign.
- $b$'s: $b^n-x$. Carry → drop it. No carry → complement again, minus sign.

## Signed numbers (n bits)

| Form | Range | Zeros |
|---|:-:|:-:|
| Sign-magnitude | $\pm(2^{n-1}-1)$ | 2 |
| 1's | $\pm(2^{n-1}-1)$ | 2 |
| 2's | $-2^{n-1}$ to $2^{n-1}-1$ | 1 |

- MSB weight in 2's complement: $-2^{n-1}$
- Sign extension: copy the MSB (1's and 2's)
- Arithmetic right shift: $\lfloor x/2\rfloor$

## Overflow

- Unsigned: $C_{out}=1$
- Signed: $V=C_{in}\oplus C_{out}$, or two equal signs give the other sign
- Different signs: never in an addition

## Booth

| $q_i\,q_{i-1}$ | Do |
|:-:|---|
| 00, 11 | shift |
| 10 | $A-M$, shift |
| 01 | $A+M$, shift |

- Start with $q_{-1}=0$. $n$ shifts for $n$ bits.
- Full block: 1 add + 1 sub. Block that reaches the MSB: only 1 sub.
- Best: long blocks of 1s. Worst: 0101…01.
- Product of two $n$-bit numbers: $2n$ bits.

## Floating point

- Value: $(-1)^S\times1.M\times2^{E-bias}$. The hidden 1 gives one more bit of precision.

| IEEE | S, E, M | Bias |
|---|:-:|:-:|
| Single | 1, 8, 23 | 127 |
| Double | 1, 11, 52 | 1023 |

| E | M = 0 | M ≠ 0 |
|:-:|:-:|:-:|
| 0 | $\pm0$ | denormal |
| all 1s | $\pm\infty$ | NaN |

- Denormal (single): $0.M\times2^{-126}$
- Single: smallest normal $2^{-126}$, smallest denormal $2^{-149}$, largest $(2-2^{-23})2^{127}$
- Gap in $[2^e,2^{e+1})$: $2^{e-23}$. First integer that is not exact: $2^{24}+1$
- Add: align to the **larger** exponent, add, normalize, round.
- Multiply: $E=E_1+E_2-\text{bias}$
- Not associative.

## Don't confuse

> [!WARNING]
> - **Carry** (unsigned) vs **overflow** (signed)
> - Bias $2^{n-1}-1$ (IEEE) vs $2^{n-1}$ ("excess 128")
> - Denormal exponent –126, not –127
> - Division remainders go **up**, fraction digits go **down**
> - BCD correction +6 vs excess-3 correction ±3
