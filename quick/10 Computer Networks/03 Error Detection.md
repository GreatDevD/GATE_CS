---
title: Error Detection
---

## Hamming distance

- $d(x,y)$ = number of 1s in $x \oplus y$. $d_{min}$ = smallest distance between two **codewords**.
- Detect $t$ errors: $d_{min} \ge t+1$. Correct $t$ errors: $d_{min} \ge 2t+1$.
- Correct $t$ and detect $s > t$: $d_{min} \ge t+s+1$.

## Three methods

| | Parity | Checksum | CRC |
|---|---|---|---|
| Operation | XOR | One's complement sum | Modulo-2 division |
| Extra bits | 1 | 16 | Degree of $G$ |
| Used in | Memory | IPv4 header, TCP, UDP | Ethernet (CRC-32) |

## Parity

- Even parity bit = XOR of the data bits. $n = k+1$, $d_{min} = 2$.
- Finds every odd number of errors, misses every even number.
- 2D parity: corrects 1 error, detects up to 3, misses 4 at the corners of a rectangle.

## CRC in four steps

1. $r$ = degree of $G$. Write $G$ with all powers: $x^4+x+1$ = 10011.
2. Append $r$ zeros and divide with XOR.
3. Replace the zeros by the $r$-bit remainder.
4. The receiver divides again: remainder 0 = accept.

## What CRC detects

Missed only if $G(x)$ divides $E(x)$.

| Error | Condition on $G$ |
|---|---|
| Single bit | At least two terms |
| Double, distance $k$ | Does not divide $x^k+1$ |
| Odd number | Factor $x+1$ (even number of terms) |
| Burst $\le r$ | Last term 1 |

- Burst of length $r+1$: missed with probability $1/2^{r-1}$. Longer: $1/2^r$.
- Missed patterns in $n$ bits: $2^{n-r}-1$.
- Burst length = first to last wrong bit.

## Checksum

Add words → wrap the carry around → invert. The receiver adds everything including the checksum: all 1s, complement 0.

Misses exchanged words.

## Don't confuse

- Zeros to append = degree, **not** number of bits of $G$.
- Detecting = known that it is wrong. Correcting = known which bit.
- Even number of terms in $G$ → finds **odd** errors.
- Ethernet has a CRC, IPv4 a header checksum, IPv6 none.

## Background (outside the 2027 syllabus)

- Bit stuffing (flag 01111110): insert 0 after every five 1s, always.
- Byte stuffing: ESC before every FLAG or ESC in the data.
- Hamming code: $2^t \ge d+t+1$. Parity at positions 1, 2, 4, 8. The failed checks added together give the wrong position.
