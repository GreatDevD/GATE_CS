---
title: Error Detection
---

This topic shows how a receiver finds out that bits were changed on the way: with parity, CRC and checksum. **CRC division is the most common exam question.** Framing and Hamming code are in the PDF but are not named in the 2027 syllabus, so they are in the Background section.

## Place in the data link layer

<svg viewBox="0 0 340 172" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="105" y="4" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.675" text-anchor="middle" font-size="10.5" fill="#111">Data link layer</text>
<polyline points="170,28 170,38 95,38 95,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95,49 91,42 99,42" fill="#1a5fb4"/>
<polyline points="170,38 250,38 250,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="250,49 246,42 254,42" fill="#1a5fb4"/>
<rect x="35" y="50" width="120" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="95.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Data link control</text>
<rect x="185" y="50" width="140" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="255.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Medium access control</text>
<polyline points="95,74 95,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95,87 91,80 99,80" fill="#1a5fb4"/>
<polyline points="95,82 32,82 32,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="32,87 28,80 36,80" fill="#1a5fb4"/>
<polyline points="95,82 158,82 158,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="158,87 154,80 162,80" fill="#1a5fb4"/>
<rect x="4" y="88" width="56" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="32.0" y="103.5" text-anchor="middle" font-size="10" fill="#111">Framing</text>
<rect x="66" y="88" width="58" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="95.0" y="103.5" text-anchor="middle" font-size="10" fill="#111">Error</text>
<rect x="130" y="88" width="56" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="158.0" y="103.5" text-anchor="middle" font-size="10" fill="#111">Flow</text>
<text x="95" y="124" text-anchor="middle" font-size="9" fill="#111">control</text>
<text x="158" y="124" text-anchor="middle" font-size="9" fill="#111">control</text>
<polyline points="255,74 255,84 230,84 230,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="230,133 226,126 234,126" fill="#1a5fb4"/>
<polyline points="255,84 300,84 300,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300,133 296,126 304,126" fill="#1a5fb4"/>
<rect x="180" y="134" width="86" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="223.0" y="152.5" text-anchor="middle" font-size="10" fill="#111">Physical addr.</text>
<rect x="272" y="134" width="62" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="303.0" y="152.5" text-anchor="middle" font-size="10" fill="#111">Access</text>
</g>
</svg>

The data link layer has two major functions:

- **Data link control:** framing, error control and flow control.
- **Medium access control:** physical addressing and access to a shared link.

**Error control** covers error detection, error correction and the retransmission of data. Retransmission is based on **Automatic Repeat Request (ARQ)**.

## Types of errors

| Type | Meaning | Example |
|---|---|---|
| Single-bit error | Only one bit changes | 11101010 → 111**1**1010 |
| Burst error | Two or more bits change | 11101010 → 111**1**101**1** |

<svg viewBox="0 0 340 76" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="4" y="22" text-anchor="start" font-size="10" fill="#111">sent</text>
<text x="4" y="46" text-anchor="start" font-size="10" fill="#111">received</text>
<text x="74" y="22" text-anchor="middle" font-size="13" fill="#111">1</text><text x="74" y="46" text-anchor="middle" font-size="13" fill="#111">1</text>
<text x="102" y="22" text-anchor="middle" font-size="13" fill="#111">1</text><text x="102" y="46" text-anchor="middle" font-size="13" fill="#111">1</text>
<text x="130" y="22" text-anchor="middle" font-size="13" fill="#111">1</text><text x="130" y="46" text-anchor="middle" font-size="13" fill="#111">1</text>
<text x="158" y="22" text-anchor="middle" font-size="13" fill="#111">0</text><text x="158" y="46" text-anchor="middle" font-size="13" font-weight="bold" fill="#c0392b">1</text>
<text x="186" y="22" text-anchor="middle" font-size="13" fill="#111">1</text><text x="186" y="46" text-anchor="middle" font-size="13" fill="#111">1</text>
<text x="214" y="22" text-anchor="middle" font-size="13" fill="#111">0</text><text x="214" y="46" text-anchor="middle" font-size="13" fill="#111">0</text>
<text x="242" y="22" text-anchor="middle" font-size="13" fill="#111">1</text><text x="242" y="46" text-anchor="middle" font-size="13" fill="#111">1</text>
<text x="270" y="22" text-anchor="middle" font-size="13" fill="#111">0</text><text x="270" y="46" text-anchor="middle" font-size="13" font-weight="bold" fill="#c0392b">1</text>
<polyline points="150,54 150,60 278,60 278,54" fill="none" stroke="#c0392b" stroke-width="1.5"/>
<text x="214" y="73" text-anchor="middle" font-size="10" fill="#111">burst length = 5</text>
</g>
</svg>

> [!WARNING]
> The **length of a burst** is counted from the first wrong bit to the last wrong bit. The bits between them may be correct. In the figure only 2 bits are wrong, but the burst length is 5.

## Redundant bits

**Redundant bits** are extra bits added by the sender and removed by the receiver. They make errors visible.

| | Error detecting code | Error correcting code |
|---|---|---|
| Receiver learns | That the data is corrupted | Also **which bit** is corrupted |
| Recovery | Retransmission | The receiver repairs the data |
| Examples | Parity, CRC, checksum | Hamming code |

A code changes $k$ data bits into a **codeword** of $n$ bits, with $n-k$ redundant bits.

## Hamming distance

The **Hamming distance** $d(x, y)$ is the number of positions in which two words differ. It is the number of 1s in $x \oplus y$.

Example: $d(11111, 10101) = 2$.

The **minimum Hamming distance** $d_{min}$ of a code is the smallest distance between any two **valid codewords**.

| Goal | Condition |
|---|---|
| Detect up to $t$ errors | $d_{min} \ge t + 1$ |
| Correct up to $t$ errors | $d_{min} \ge 2t + 1$ |

**Why?** An error is missed only if it turns one valid codeword into another one. With $d_{min} = t+1$, $t$ changes cannot do that. For correction, the received word must stay closer to the original than to any other codeword.

So with $d_{min}$ given, the code detects $d_{min} - 1$ errors and corrects $\left\lfloor \dfrac{d_{min}-1}{2} \right\rfloor$ errors.

## Simple parity check

One **parity bit** is added, so $n = k + 1$ and $d_{min} = 2$.

- **Even parity:** the total number of 1s in the codeword is made even. Add 0 if the data has an even number of 1s, and add 1 if it is odd.
- The parity bit is the **modulo-2 sum (XOR)** of all data bits.
- The receiver takes the XOR of the whole codeword. The result is the **syndrome**: 0 means no error found, 1 means error.

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="100" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="58.0" y="21.675" text-anchor="middle" font-size="10.5" fill="#111">data 1 1 0 1</text>
<polyline points="58,30 58,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="58,45 54,38 62,38" fill="#1a5fb4"/>
<rect x="8" y="46" width="100" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="58.0" y="61.675" text-anchor="middle" font-size="10.5" fill="#111">code 1 1 0 1 1</text>
<polyline points="108,58 175,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175,58 168,54 168,62" fill="#1a5fb4"/>
<text x="141" y="52" text-anchor="middle" font-size="9.5" fill="#111">no error</text>
<rect x="176" y="46" width="158" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="255.0" y="61.675" text-anchor="middle" font-size="10.5" fill="#111">1⊕1⊕0⊕1⊕1 = 0  accept</text>
<polyline points="58,70 58,112 175,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175,112 168,108 168,116" fill="#1a5fb4"/>
<text x="116" y="106" text-anchor="middle" font-size="9.5" fill="#111">bit 3 changes</text>
<rect x="176" y="100" width="158" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="255.0" y="115.675" text-anchor="middle" font-size="10.5" fill="#111">1⊕1⊕1⊕1⊕1 = 1  error</text>
<text x="170" y="144" text-anchor="middle" font-size="9.5" fill="#111">the XOR of all received bits is the syndrome</text>
</g>
</svg>

> [!IMPORTANT]
> Simple parity detects every **odd** number of errors (1, 3, 5, …). It misses every **even** number of errors. It corrects nothing.

## Cyclic redundancy check (CRC)

CRC treats a bit string as a polynomial with coefficients 0 and 1. Sender and receiver know the same divisor, called the **generator** $G(x)$.

**From polynomial to bits:** write the coefficient of every power, also the missing ones.

| Polynomial | Bits |
|---|---|
| $x^3 + x^2 + 1$ | 1101 |
| $x^3 + x + 1$ | 1011 |
| $x^4 + x + 1$ | 10011 |

### Steps

Let $r$ be the degree of $G(x)$. The generator has $r+1$ bits, and the CRC has $r$ bits.

<svg viewBox="0 0 340 92" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="30" width="60" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="34.0" y="47.85" text-anchor="middle" font-size="11" fill="#111">M(x)</text>
<polyline points="64,44 83,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="83,44 76,40 76,48" fill="#1a5fb4"/>
<rect x="84" y="30" width="72" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="47.5" text-anchor="middle" font-size="10" fill="#111">add r zeros</text>
<polyline points="156,44 175,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175,44 168,40 168,48" fill="#1a5fb4"/>
<rect x="176" y="30" width="72" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="212.0" y="47.5" text-anchor="middle" font-size="10" fill="#111">divide by G</text>
<polyline points="248,44 267,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267,44 260,40 260,48" fill="#1a5fb4"/>
<rect x="268" y="30" width="68" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="47.5" text-anchor="middle" font-size="10" fill="#111">M + CRC</text>
<text x="170" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">sender</text>
<text x="212" y="74" text-anchor="middle" font-size="9.5" fill="#111">keep the remainder</text>
<text x="120" y="74" text-anchor="middle" font-size="9.5" fill="#111">r = degree of G</text>
</g>
</svg>

1. Append $r$ zeros to the data.
2. Divide by $G$ with **modulo-2** arithmetic: subtraction is XOR, without carry or borrow.
3. The remainder has $r$ bits (keep the leading zeros). It **replaces** the zeros.
4. The receiver divides the received word by $G$. Remainder 0 means no error found. Otherwise the frame is rejected.

### Worked example

Data 1011011, generator 1101. The generator has 4 bits, so append 3 zeros.

```text
1011011000
1101
----
 1100
 1101
 ----
    1110
    1101
    ----
      1100
      1101
      ----
       001  <- remainder
```

The CRC is 001, so the sender transmits **1011011001**.

The receiver divides this word by 1101 again:

```text
1011011001
1101
----
 1100
 1101
 ----
    1110
    1101
    ----
      1101
      1101
      ----
       000  <- remainder
```

All zeros, so the word is accepted.

### Which errors does CRC detect?

Let $E(x)$ be the error pattern, with a 1 at each wrong bit. The receiver gets $T(x) + E(x)$. Since $T(x)$ is divisible by $G(x)$:

$$\text{missed} \iff G(x) \mid E(x)$$

The symbol $\mid$ means "divides without remainder".

| Error | Detected if |
|---|---|
| Single-bit | $G(x)$ has at least two terms |
| Two single-bit errors, distance $k$ | $G(x)$ does not divide $x^k + 1$ (and the last term of $G$ is 1) |
| Any **odd** number of errors | $x + 1$ is a factor of $G(x)$ |
| Any burst of length $\le r$ | The last term of $G(x)$ is 1 |

**Rules for a good generator**

1. It should **not be divisible by $x$**, which means that the last bit is 1. Then all bursts of length up to $r$ are detected.
2. It should be **divisible by $x+1$**. Then every odd number of errors is detected.

> [!TIP]
> $G(x)$ is divisible by $x+1$ exactly when it has an **even number of terms** (an even number of 1s). For example, $x^3+x^2+1$ has 3 terms, so it is not divisible.

### Facts

- CRC detects single-bit errors, double errors, odd numbers of errors and bursts, if the generator is chosen well.
- It is very fast in **hardware** (shift registers and XOR gates), faster than in software.
- **CRC-32** is used in LANs (Ethernet), **CRC-8** in the ATM header.

## Checksum

The data is divided into words of equal size, and the words are added. The **complement of the sum** is sent with the data.

**Idea:** to send (10, 20, 30), the sender sends (10, 20, 30, −60). The receiver adds all numbers. A result of 0 means no error.

The Internet uses **one's complement** addition:

1. Add all words.
2. If there is a carry out of the top bit, add it to the lowest bit (**wrap around**).
3. The checksum is the one's complement of the sum (invert all bits).
4. The receiver adds all words **and** the checksum in the same way, then takes the complement. The result must be 0 (so the sum before the complement is all 1s).

### Worked example with 2-bit words

Data 01110001 → words 01, 11, 00, 01.

| Side | Calculation |
|---|---|
| Sender | 01 + 11 + 00 + 01 = 101 |
| Wrap around | 01 + 1 = 10 |
| Checksum | complement of 10 = **01** |
| Transmitted | 01110001**01** |
| Receiver | 01 + 11 + 00 + 01 + 01 = 110 |
| Wrap around | 10 + 1 = 11 |
| Complement | 00, so no error |

The checksum is used in the **Internet** protocols (IPv4 header, TCP, UDP), not in the data link layer. The data link layer uses **CRC**.

## Comparison

| | Parity | Checksum | CRC |
|---|---|---|---|
| Operation | XOR | One's complement sum | Modulo-2 division |
| Redundant bits | 1 | Usually 16 | Degree of $G$ |
| Strength | Weak | Medium | Strong |
| Done in | Hardware | Software | Hardware |
| Used in | Memory, serial lines | IPv4 header, TCP, UDP | Ethernet, Wi-Fi |

## Extra (not in PDF)

### Two-dimensional parity

The data is written as a table. Each row and each column gets a parity bit.

<svg viewBox="0 0 340 140" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="70" y="8" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="87.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="104" y="8" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="121.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="138" y="8" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="155.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="172" y="8" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="189.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="206" y="8" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="223.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="70" y="34" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="87.0" y="50.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="104" y="34" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="121.0" y="50.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="138" y="34" width="34" height="26" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="155.0" y="50.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="172" y="34" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="189.0" y="50.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="206" y="34" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="223.0" y="50.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="70" y="60" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="87.0" y="76.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="104" y="60" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="121.0" y="76.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="138" y="60" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="155.0" y="76.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="172" y="60" width="34" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="189.0" y="76.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="206" y="60" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="223.0" y="76.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="70" y="86" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="87.0" y="102.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="104" y="86" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="121.0" y="102.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="138" y="86" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="155.0" y="102.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="172" y="86" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="189.0" y="102.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<rect x="206" y="86" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="223.0" y="102.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="262" y="51" text-anchor="middle" font-size="10" fill="#111">row fails</text>
<text x="155" y="126" text-anchor="middle" font-size="10" fill="#111">column fails</text>
<text x="34" y="24" text-anchor="middle" font-size="10" fill="#111">data</text>
<text x="34" y="102" text-anchor="middle" font-size="10" fill="#111">parity</text>
</g>
</svg>

- One wrong bit makes one row and one column fail. Their crossing shows the bit, so **one error can be corrected**.
- All errors of 1, 2 or 3 bits are detected.
- Four errors at the corners of a rectangle are **missed**.
- Data of $a$ rows and $b$ columns needs $a + b + 1$ parity bits (with the corner bit).

### Long bursts with CRC

For a generator of degree $r$ with last term 1, and random error bits:

| Burst length | Probability of being missed |
|---|---|
| $\le r$ | 0 |
| $r + 1$ | $\dfrac{1}{2^{r-1}}$ |
| $> r + 1$ | $\dfrac{1}{2^r}$ |

A burst of length $r+1$ is missed only if it is exactly the pattern of $G$.

### Counting missed patterns

In a codeword of $n$ bits, the missed error patterns are the nonzero multiples of $G$. There are

$$2^{\,n-r} - 1$$

### Weak points of the checksum

Addition does not depend on the order, so the checksum misses:

- two words that are **exchanged**
- one word that grows by $x$ while another falls by $x$

CRC finds such changes much better.

### Probability of an error

If each bit is wrong with probability $p$, independently:

$$P(\text{error in } n \text{ bits}) = 1 - (1-p)^n$$

A **missed** error with simple parity means 2, 4, 6, … wrong bits.

### Detect and correct together

To correct $t$ errors and at the same time detect up to $s$ errors ($s > t$):

$$d_{min} \ge t + s + 1$$

## Solved examples

### Example 1 (easy): minimum distance

**Question:** A code has the codewords 00000, 01011, 10101 and 11110. How many errors can it detect, and how many can it correct?

**Solution:** The distances are:

| Pair | Distance |
|---|:-:|
| 00000, 01011 | 3 |
| 00000, 10101 | 3 |
| 00000, 11110 | 4 |
| 01011, 10101 | 4 |
| 01011, 11110 | 3 |
| 10101, 11110 | 3 |

$d_{min} = 3$, so it detects **2** errors and corrects **1**.

### Example 2 (medium): CRC with a generator of degree 4

**Question:** The data 1101011 is sent with the generator $x^4 + x + 1$. Find the transmitted word.

**Solution:** $G = 10011$, so append 4 zeros.

```text
11010110000
10011
-----
 10011
 10011
 -----
      10000
      10011
      -----
       0011  <- remainder
```

The remainder is 0011, so the word is **11010110011**.

Keep all four bits of the remainder, also the leading zeros.

**Common mistake:** writing $x^4+x+1$ as 111 and forgetting the missing powers.

### Example 3 (GATE level): 16-bit checksum

**Question:** Find the Internet checksum of the words 0x8A3F, 0x5C20 and 0x3B11.

**Solution:**

- 0x8A3F + 0x5C20 = 0xE65F
- 0xE65F + 0x3B11 = 0x12170
- Wrap around: 0x2170 + 1 = 0x2171
- Complement: 0xFFFF − 0x2171 = **0xDE8E**

### Example 4 (GATE level): choosing a generator

**Question:** Which of these generators detects every odd number of errors **and** every burst of length up to 3? (i) $x^3+x+1$ (ii) $x^3+x^2+x+1$ (iii) $x^3+x$

**Solution:**

- (i) has 3 terms, so $x+1$ is not a factor. It fails the odd test.
- (ii) has 4 terms, so $x+1$ is a factor, and the last term is 1. **It satisfies both.**
- (iii) has 2 terms, but it is divisible by $x$. It misses the burst 101, which is $x^2+1$: shifted by one place it is $x^3 + x$ itself.

**Answer:** only (ii).

## Background: outside the 2027 syllabus

The syllabus names only error **detection**. Read framing once. Hamming code deserves more care, because GATE CSE 2021 asked it.

### Framing

The physical layer keeps sender and receiver synchronised bit by bit. The data link layer packs the bits into **frames**: it takes packets from the network layer, encloses them in frames and gives them to the physical layer.

A frame has three parts: **header**, **payload** and **trailer**.

<svg viewBox="0 0 340 126" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="60" width="46" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="27.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Header</text>
<rect x="50" y="60" width="68" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="84.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Payload</text>
<rect x="118" y="60" width="46" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="141.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Trailer</text>
<rect x="50" y="8" width="68" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="84.0" y="23.5" text-anchor="middle" font-size="10" fill="#111">Packet</text>
<rect x="176" y="60" width="46" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="199.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Header</text>
<rect x="222" y="60" width="68" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="256.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Payload</text>
<rect x="290" y="60" width="46" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="313.0" y="77.5" text-anchor="middle" font-size="10" fill="#111">Trailer</text>
<rect x="222" y="8" width="68" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="256.0" y="23.5" text-anchor="middle" font-size="10" fill="#111">Packet</text>
<polyline points="84,32 84,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="84,59 80,52 88,52" fill="#1a5fb4"/>
<polyline points="256,59 256,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="256,32 252,39 260,39" fill="#1a5fb4"/>
<polyline points="84,88 84,108 256,108 256,89" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="256,89 252,96 260,96" fill="#1a5fb4"/>
<text x="170" y="121" text-anchor="middle" font-size="9.5" fill="#111">frame sent over the link</text>
</g>
</svg>

| | Fixed-size framing | Variable-size framing |
|---|---|---|
| End of frame | Known from the length | Must be marked |
| Flexibility | None | Yes |
| Methods | – | Character (byte) stuffing, bit stuffing |

**Character stuffing**

- A **flag** at the beginning and at the end marks the frame.
- The flag size is a multiple of 8 bits.
- It was used when only text characters were exchanged.

Two flags in a row mean the end of one frame and the start of the next. The flag of **HDLC** is 01111110 = 0x7E.

**Byte stuffing**

With audio, images or video, the flag pattern may appear inside the data. So the sender adds one extra byte, **ESC** (escape), before every flag or ESC in the data. The receiver removes it.

<svg viewBox="0 0 340 112" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="8" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="26.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">Data 1</text>
<rect x="48" y="8" width="44" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="70.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">FLAG</text>
<rect x="92" y="8" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="114.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">Data 2</text>
<polyline points="138,21 157,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="157,21 150,17 150,25" fill="#1a5fb4"/>
<rect x="158" y="8" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="180.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">Data 1</text>
<rect x="202" y="8" width="44" height="26" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="224.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">ESC</text>
<rect x="246" y="8" width="44" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="268.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">FLAG</text>
<rect x="290" y="8" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="312.0" y="24.325" text-anchor="middle" font-size="9.5" fill="#111">Data 2</text>
<rect x="4" y="62" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="26.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">Data 1</text>
<rect x="48" y="62" width="44" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="70.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">ESC</text>
<rect x="92" y="62" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="114.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">Data 2</text>
<polyline points="138,75 157,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="157,75 150,71 150,79" fill="#1a5fb4"/>
<rect x="158" y="62" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="180.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">Data 1</text>
<rect x="202" y="62" width="44" height="26" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="224.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">ESC</text>
<rect x="246" y="62" width="44" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="268.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">ESC</text>
<rect x="290" y="62" width="44" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="312.0" y="78.325" text-anchor="middle" font-size="9.5" fill="#111">Data 2</text>
<text x="70" y="104" text-anchor="middle" font-size="9.5" fill="#111">original</text>
<text x="246" y="104" text-anchor="middle" font-size="9.5" fill="#111">after byte stuffing</text>
</g>
</svg>

Disadvantage: a full byte is added each time, and the method is tied to 8-bit characters.

**Bit stuffing**

With the flag 01111110, the sender inserts a **0 after every five consecutive 1s** in the data. The receiver removes a 0 that follows five 1s.

<svg viewBox="0 0 340 122" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="8" width="76" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="42.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">01111110</text>
<rect x="80" y="8" width="180" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="25.2" text-anchor="middle" font-size="12" fill="#111">0110111111011</text>
<rect x="260" y="8" width="76" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="298.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">01111110</text>
<text x="42" y="48" text-anchor="middle" font-size="10" fill="#111">Flag</text>
<text x="170" y="48" text-anchor="middle" font-size="10" fill="#111">Data</text>
<text x="298" y="48" text-anchor="middle" font-size="10" fill="#111">Flag</text>
<rect x="4" y="66" width="76" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="42.0" y="82.85" text-anchor="middle" font-size="11" fill="#111">01111110</text>
<rect x="80" y="66" width="180" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="83.2" text-anchor="middle" font-size="12" fill="#111">01101111101011</text>
<rect x="260" y="66" width="76" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="298.0" y="82.85" text-anchor="middle" font-size="11" fill="#111">01111110</text>
<text x="42" y="106" text-anchor="middle" font-size="10" fill="#111">Flag</text>
<text x="170" y="106" text-anchor="middle" font-size="10" fill="#111">Stuffed data</text>
<text x="298" y="106" text-anchor="middle" font-size="10" fill="#111">Flag</text>
</g>
</svg>

- The data 01111110 becomes 011111**0**10.
- With the flag 10000001, a 1 is inserted after five 0s: 10000001 becomes 100000**1**01.
- The real flags are not stuffed, so the receiver does not destuff them.

> [!WARNING]
> The 0 is inserted after five 1s **always**, even if the next bit is 0 and no flag would appear.

### Hamming code (single-error correction)

Let $d$ be the number of data bits and $t$ the number of redundant bits. The code sends $d + t$ bits. The $t$ bits must describe $d + t + 1$ cases: an error in any one position, or no error.

$$2^t \ge d + t + 1$$

For $d = 4$: $t = 2$ fails ($4 \ge 7$ is false) and $t = 3$ works ($8 \ge 8$). So at least 3 bits are needed.

| Data bits $d$ | 1 | 2–4 | 5–11 | 12–26 | 27–57 |
|---|:-:|:-:|:-:|:-:|:-:|
| Redundant bits $t$ | 2 | 3 | 4 | 5 | 6 |

**Encoding 1011 with even parity.** The parity bits stand at the positions that are powers of 2.

<svg viewBox="0 0 340 56" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">

<text x="74" y="16" text-anchor="middle" font-size="10" fill="#111">7</text><rect x="58" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="74.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="106" y="16" text-anchor="middle" font-size="10" fill="#111">6</text><rect x="90" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="106.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="138" y="16" text-anchor="middle" font-size="10" fill="#111">5</text><rect x="122" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="138.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="170" y="16" text-anchor="middle" font-size="10" fill="#111">4</text><rect x="154" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">t4</text>
<text x="202" y="16" text-anchor="middle" font-size="10" fill="#111">3</text><rect x="186" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="202.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="234" y="16" text-anchor="middle" font-size="10" fill="#111">2</text><rect x="218" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="234.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">t2</text>
<text x="266" y="16" text-anchor="middle" font-size="10" fill="#111">1</text><rect x="250" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="266.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">t1</text>
</g>
</svg>

| Bit | Checks positions | Ones in the data positions | Value |
|---|---|---|:-:|
| $t_1$ | 1, 3, 5, 7, … | 3, 5, 7 → 1, 1, 1 (odd) | 1 |
| $t_2$ | 2, 3, 6, 7, … | 3, 6, 7 → 1, 0, 1 (even) | 0 |
| $t_4$ | 4, 5, 6, 7, … | 5, 6, 7 → 1, 0, 1 (even) | 0 |

$t_i$ checks every position whose binary number contains $i$.

<svg viewBox="0 0 340 56" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="74" y="16" text-anchor="middle" font-size="10" fill="#111">7</text><rect x="58" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="74.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="106" y="16" text-anchor="middle" font-size="10" fill="#111">6</text><rect x="90" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="106.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="138" y="16" text-anchor="middle" font-size="10" fill="#111">5</text><rect x="122" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="138.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="170" y="16" text-anchor="middle" font-size="10" fill="#111">4</text><rect x="154" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="202" y="16" text-anchor="middle" font-size="10" fill="#111">3</text><rect x="186" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="202.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="234" y="16" text-anchor="middle" font-size="10" fill="#111">2</text><rect x="218" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="234.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="266" y="16" text-anchor="middle" font-size="10" fill="#111">1</text><rect x="250" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="266.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
</g>
</svg>

The codeword is **1010101**.

**Correcting.** Let bit 3 change on the way:

<svg viewBox="0 0 340 56" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="74" y="16" text-anchor="middle" font-size="10" fill="#111">7</text><rect x="58" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="74.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="106" y="16" text-anchor="middle" font-size="10" fill="#111">6</text><rect x="90" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="106.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="138" y="16" text-anchor="middle" font-size="10" fill="#111">5</text><rect x="122" y="20" width="32" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="138.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="170" y="16" text-anchor="middle" font-size="10" fill="#111">4</text><rect x="154" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="202" y="16" text-anchor="middle" font-size="10" fill="#111">3</text><rect x="186" y="20" width="32" height="26" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="202.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="234" y="16" text-anchor="middle" font-size="10" fill="#111">2</text><rect x="218" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="234.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">0</text>
<text x="266" y="16" text-anchor="middle" font-size="10" fill="#111">1</text><rect x="250" y="20" width="32" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="266.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">1</text>
</g>
</svg>

| Check | Ones | Result |
|---|---|:-:|
| 4, 5, 6, 7 | 2, even | 0 |
| 2, 3, 6, 7 | 1, odd | 1 |
| 1, 3, 5, 7 | 3, odd | 1 |

The result 011 = **3** is the position of the wrong bit. The receiver inverts it.

## Questions from the PDF, with solutions

Try each question first.

**Question 1** · PDF p. 42 · Rack Your Brain

The CRC generator is $x^3 + x^2 + 1$. Convert it into binary.

<details>
<summary><b>Show solution</b></summary>

$1 \cdot x^3 + 1 \cdot x^2 + 0 \cdot x + 1$ → **1101**

</details>

---

**Question 2** · PDF p. 43 · Question 1

In CRC, what is the relationship between the size of the divisor and the size of the remainder?

<details>
<summary><b>Show solution</b></summary>

The remainder is always **one bit smaller** than the divisor. A divisor of $r+1$ bits gives $r$ CRC bits.

</details>

---

**Question 3** · PDF p. 43 · Question 2

The CRC generator is $x^3 + x + 1$ and the data bits are 1101. What is the CRC that has to be appended to the data?

<details>
<summary><b>Show solution</b></summary>

$G = 1011$. Append 3 zeros.

```text
1101000
1011
----
 1100
 1011
 ----
  1110
  1011
  ----
   1010
   1011
   ----
    001  <- remainder
```

CRC = **001**, and the codeword is **1101001**.

**Mistake in the PDF:** the text says that the CRC is 010. Its own division and its codeword show 001.

</details>

---

**Question 4** · PDF p. 43 · Question 3

What is the checksum value that has to be sent for the two data items 0x4589 and 0xBA76?

<details>
<summary><b>Show solution</b></summary>

0x4589 + 0xBA76 = 0xFFFF. There is no carry. The complement is **0x0000**.

</details>

---

**Question 5** · PDF p. 43 · Example b

By taking chunks of 2 bits, explain how the checksum works on the sender side if the data is 01110001.

<details>
<summary><b>Show solution</b></summary>

01 + 11 + 00 + 01 = 101. Wrap around: 01 + 1 = 10. Complement: **01**.

The sender transmits **0111000101**. The receiver gets 110 → 10 + 1 = 11 → complement 00, so there is no error.

</details>

---

**Question 6** · PDF p. 44 · **GATE 2006** (year as given in the PDF)

Which of the following statements is TRUE?

- (a) Both Ethernet frame and IP packet include checksum fields
- (b) Ethernet frame includes a checksum field and IP packet includes a CRC field
- (c) Ethernet frame includes a CRC field and IP packet includes a checksum field
- (d) Both Ethernet frame and IP packet include CRC fields

<details>
<summary><b>Show solution</b></summary>

The Ethernet trailer has a CRC-32. The IPv4 header has a 16-bit checksum. (IPv6 has none.)

**Answer: (c)**

</details>

---

**Question 7** · PDF p. 45 · **GATE CSE 2017 Set 1**

A computer network uses polynomials over GF(2) for error checking with 8 bits as information bits and uses $x^3 + x + 1$ as the generator polynomial to generate the check bits. In this network, the message 01011011 is transmitted as:

- (a) 01011011010
- (b) 01011011011
- (c) 01011011101
- (d) 01011011100

<details>
<summary><b>Show solution</b></summary>

$G = 1011$. Append 3 zeros.

```text
01011011000
 1011
 ----
      1100
      1011
      ----
       1110
       1011
       ----
        101  <- remainder
```

The remainder is 101. **Answer: (c)**

</details>

---

**Question 8** · PDF p. 46 · **GATE 2014** (year as given in the PDF)

A bit-stuffing based framing protocol uses an 8-bit delimiter pattern of 01111110. If the output bit-string after stuffing is 01111100101, then the input bit-string is:

- (a) 0111110100
- (b) 0111110101
- (c) 0111111101
- (d) 0111111111

<details>
<summary><b>Show solution</b></summary>

Find five 1s in a row and remove the 0 after them:

0 11111 **0** 0101 → 0 11111 0101 = 0111110101

**Answer: (b)**

</details>

---

**Question 9** · PDF p. 40, 41 · Concept Building Exercises

(a) What are redundant bits? (b) What is $d_{min}$? (c) Find d(0000, 1010) and d(1100, 1111). (d) What minimum distance is needed to detect $t$ errors? (e) If the minimum Hamming distance is 2, how many bit errors can be detected? (f) What minimum distance is needed to correct $t$ errors?

<details>
<summary><b>Show solution</b></summary>

(a) Extra bits, added by the sender and removed by the receiver, for detecting and correcting errors.

(b) The smallest Hamming distance between any two valid codewords.

(c) $0000 \oplus 1010 = 1010$ → **2**. $1100 \oplus 1111 = 0011$ → **2**.

(d) $t + 1$ (e) **1** (f) $2t + 1$

**Mistake in the PDF:** it defines $d_{min}$ as the number of bits that are changed during the transmission. That is the distance between the sent and the received word, not a property of the code.

</details>

---

**Question 10** · PDF p. 37 · Concept Building Exercise

(a) Is it possible to put the entire message into a single frame? Is it efficient? (b) Why?

<details>
<summary><b>Show solution</b></summary>

(a) It is possible, but **not efficient**.

(b) If a single bit is wrong, the entire frame must be sent again. With small frames only one small frame is repeated.

</details>

---

**Question 11** · PDF p. 38, 39 · Concept Building Exercises

(a) What do we do when the data is not text, such as audio, video or images? Why not simple character framing? (b) What do two continuous flags mean? (c) What does a flag look like? (d) What is done if a flag-like pattern appears in the data?

<details>
<summary><b>Show solution</b></summary>

(a) Use byte stuffing. Without an escape byte, a data byte equal to the flag would end the frame too early.

(b) The end of one frame and the start of the next.

(c) A special pattern, such as 01111110 = 0x7E in HDLC.

(d) Byte stuffing adds an ESC byte. Bit stuffing adds a single 0 after five consecutive 1s.

</details>

---

**Question 12** · PDF p. 44 · Question in the text

How many states must the $t$ redundant bits of a Hamming code describe for $d$ data bits?

<details>
<summary><b>Show solution</b></summary>

$d + t + 1$: one state for an error in each of the $d + t$ positions, and one for "no error". Hence $2^t \ge d + t + 1$.

</details>

## More PYQs on this topic

These are not in the PDF.

**GATE CSE 2007** · 2 marks

The message 11001001 is to be transmitted using the CRC polynomial $x^3 + 1$ to protect it from errors. The message that should be transmitted is:

- (a) 11001001000
- (b) 11001001011
- (c) 11001010
- (d) 110010010011

<details>
<summary><b>Show solution</b></summary>

$G = 1001$. Append 3 zeros.

```text
11001001000
1001
----
 1011
 1001
 ----
   1000
   1001
   ----
      1100
      1001
      ----
       1010
       1001
       ----
        011  <- remainder
```

The remainder is 011. **Answer: (b)**

</details>

---

**GATE CSE 2009** · 2 marks

Let $G(x)$ be the generator polynomial used for CRC checking. What is the condition that should be satisfied by $G(x)$ to detect odd number of bits in error?

- (a) $G(x)$ contains more than two terms
- (b) $G(x)$ does not divide $1 + x^k$, for any $k$ not exceeding the frame length
- (c) $1 + x$ is a factor of $G(x)$
- (d) $G(x)$ has an odd number of terms

<details>
<summary><b>Show solution</b></summary>

An error pattern with an odd number of terms has $E(1) = 1$, so it is never divisible by $x+1$. If $x+1$ is a factor of $G$, then $G$ cannot divide such a pattern either.

(b) is the condition for double errors.

**Answer: (c)**

</details>

---

**GATE CSE 2021 Set 2** · 2 marks

Consider the cyclic redundancy check (CRC) based error detecting scheme having the generator polynomial $X^3 + X + 1$. Suppose the message $m_4m_3m_2m_1m_0 = 11000$ is to be transmitted. Check bits $c_2c_1c_0$ are appended at the end of the message by the transmitter using the above CRC scheme. The transmitted bit string is denoted by $m_4m_3m_2m_1m_0c_2c_1c_0$. The value of the check bit sequence $c_2c_1c_0$ is

- (a) 101
- (b) 110
- (c) 100
- (d) 111

<details>
<summary><b>Show solution</b></summary>

$G = 1011$. Append 3 zeros.

```text
11000000
1011
----
 1110
 1011
 ----
  1010
  1011
  ----
     100  <- remainder
```

**Answer: (c)**

</details>

---

**GATE CSE 2021 Set 1** · 2 marks · Hamming code

Assume that a 12-bit Hamming codeword consisting of 8-bit data and 4 check bits is $d_8d_7d_6d_5c_8d_4d_3d_2c_4d_1c_2c_1$, where the data bits and the check bits are given in the following tables:

| $d_8$ | $d_7$ | $d_6$ | $d_5$ | $d_4$ | $d_3$ | $d_2$ | $d_1$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 1 | 1 | 0 | x | 0 | 1 | 0 | 1 |

| $c_8$ | $c_4$ | $c_2$ | $c_1$ |
|:-:|:-:|:-:|:-:|
| y | 0 | 1 | 0 |

Which choice gives the correct values of x and y? (The choices are the four combinations of 0 and 1.)

<details>
<summary><b>Show solution</b></summary>

The positions from 12 down to 1 are: 1 1 0 x y 0 1 0 0 1 1 0.

- $c_1$ checks 1, 3, 5, 7, 9, 11: $0 + 1 + 0 + 0 + x + 1$ must be even, so $x = 0$.
- $c_8$ checks 8 to 12: $y + x + 0 + 1 + 1$ must be even, so $y = x = 0$.
- Check of the parity type: $c_2$ has 1, 1, 1, 0, 0, 1 (even) and $c_4$ has 0, 0, 1, 0, 1 (even). So it is even parity.

**Answer: x = 0 and y = 0**

</details>

## Common traps

- Append $r$ zeros, where $r$ is the **degree**, not the number of bits of $G$.
- Keep the leading zeros of the remainder: 001, not 1.
- Write the zeros of missing powers in $G$.
- Subtraction is XOR. Never carry or borrow.
- Remainder 0 does not **prove** that there is no error. It only means that none was found.
- $x+1$ as a factor means an **even** number of terms. The errors detected are the **odd** ones.
- Detection needs $t+1$, correction $2t+1$.
- A checksum is added with wrap around, and then **inverted**.
- Ethernet uses CRC. The IPv4 checksum covers only the **header**.

## How GATE asks it

| Year | Asked |
|---|---|
| 2006 | CRC or checksum in Ethernet and IP |
| 2007, 2017 Set 1, 2021 Set 2 | Find the CRC or the transmitted word |
| 2009 | Generator that detects odd errors |
| 2014 | Bit stuffing |
| 2021 Set 1 | Hamming code |

The usual form is a 2-mark CRC division. Always check the answer by dividing the full word again: the remainder must be 0.

## Summary

- $d_{min} \ge t+1$ detects $t$ errors, $d_{min} \ge 2t+1$ corrects $t$ errors.
- Parity: 1 bit, finds odd numbers of errors.
- CRC: append $r$ zeros, divide with XOR, replace the zeros by the remainder.
- An error is missed only if $G(x)$ divides $E(x)$. All bursts up to length $r$ are found.
- Checksum: one's complement sum, wrap around, invert. The receiver must get 0.
- Ethernet: CRC-32. IPv4, TCP, UDP: checksum.
