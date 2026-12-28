---
title: Number Representation and Arithmetic
---

How numbers are written in different bases, how negative numbers and fractions are stored, and how a computer adds, subtracts and multiplies them. The two big parts for GATE are **fixed point** (2's complement) and **floating point** (IEEE 754).

$(N)_r$ means that $N$ is written in base $r$.

## 1. Number systems

A **digital system** handles information as discrete values, stored as bits. A **digital computer** follows a list of instructions (a program) that works on given data.

A **number system** is a way of writing numbers with a fixed set of symbols. The **base** or **radix** $r$ is the number of different symbols. The digits go from $0$ to $r-1$.

| System | Base | Digits |
|---|:-:|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0 to 7 |
| Decimal | 10 | 0 to 9 |
| Hexadecimal | 16 | 0 to 9, A to F (10 to 15) |

All four are **positional weighted** systems: the value of a digit depends on its place.

$$\ldots d_2\,d_1\,d_0\,.\,d_{-1}\,d_{-2}\ldots$$

$$N=\sum_i d_i\,r^i$$

The weights are $\ldots,r^2,r,1$ before the point and $\frac1r,\frac1{r^2},\ldots$ after it.

## 2. Any base to decimal

Multiply each digit by its weight and add.

**Binary, $(110010)_2$:**

$$32+16+0+0+2+0=50$$

**Binary with fraction, $(011010.011)_2$:**

$$16+8+2+0.25+0.125=26.375$$

**Octal, $(4057.06)_8$:**

$$4\cdot512+0\cdot64+5\cdot8+7+\frac{0}{8}+\frac{6}{64}$$

$$=2048+47+0.09375$$

So the value is 2095.09375.

**Hexadecimal, $(A26)_{16}$:** $10\cdot256+2\cdot16+6=2598$

## 3. Decimal to any base

Convert the integer part and the fraction part separately.

- **Integer:** divide by $r$ again and again until the quotient is 0. Read the remainders from **bottom to top**.
- **Fraction:** multiply by $r$ again and again. Write down the integer parts and read them from **top to bottom**. Stop when the fraction becomes 0, or after enough digits.

**$(52)_{10}$ to binary**

| Divide | Quotient | Remainder |
|---|:-:|:-:|
| 52 ÷ 2 | 26 | 0 |
| 26 ÷ 2 | 13 | 0 |
| 13 ÷ 2 | 6 | 1 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Upwards: $(52)_{10}=(110100)_2$

**$(0.75)_{10}$ to binary:** $0.75\times2=\mathbf{1}.50$, $0.50\times2=\mathbf{1}.00$. So $(0.11)_2$.

**$(105.15)_{10}$ to binary**

- 105: remainders 1, 0, 0, 1, 0, 1, 1, so $(1101001)_2$
- 0.15: products 0.30, 0.60, 1.20, 0.40, 0.80, 1.60 …, so $0.001001\ldots$

$$(105.15)_{10}\approx(1101001.001001)_2$$

The fraction repeats for ever, so 0.15 has **no exact** binary form.

**$(378.93)_{10}$ to octal**

- 378 ÷ 8 = 47 r 2, 47 ÷ 8 = 5 r 7, 5 ÷ 8 = 0 r 5, so $(572)_8$
- 0.93 × 8 = 7.44, 0.44 × 8 = 3.52, 0.52 × 8 = 4.16, 0.16 × 8 = 1.28, so $0.7341\ldots$

$$(378.93)_{10}\approx(572.7341)_8$$

**$(2598.675)_{10}$ to hexadecimal**

- 2598 ÷ 16 = 162 r 6, 162 ÷ 16 = 10 r 2, 10 ÷ 16 = 0 r 10 (A), so $(A26)_{16}$
- 0.675 × 16 = 10.8 (A), 0.8 × 16 = 12.8 (C), and C again and again

$$(2598.675)_{10}\approx(A26.ACCC)_{16}$$

## 4. Binary, octal and hexadecimal

$8=2^3$ and $16=2^4$. So one octal digit is exactly **3 bits**, and one hexadecimal digit exactly **4 bits**.

- **Binary to octal / hex:** make groups of 3 / 4, starting at the **point**: to the left for the integer part, to the right for the fraction. Fill the end groups with zeros.
- **Octal / hex to binary:** write every digit with 3 / 4 bits.
- **Octal to hex:** go through binary.

- $(110101.101010)_2$ to octal: 110 101 . 101 010 → $(65.52)_8$
- $(2BAC)_{16}$ to binary: 0010 1011 1010 1100
- $(3A9E.B0D)_{16}$ to binary: 0011 1010 1001 1110 . 1011 0000 1101
- $(001011011011)_2$ to hexadecimal: 0010 1101 1011 → $(2DB)_{16}$

> [!WARNING]
> Zeros are added on the **right** of the fraction. $(0.1)_2$ is $0.100$ → $(0.4)_8$ and $0.1000$ → $(0.8)_{16}$, not 0.1.

## 5. How many digits are needed?

The largest $n$-digit number in base $x$ has every digit equal to $x-1$:

$$(x-1)\left(1+x+\ldots+x^{n-1}\right)$$

$$=(x-1)\cdot\frac{x^n-1}{x-1}=x^n-1$$

To hold every $k$-digit number of base $x$ in $n$ digits of base $y$:

$$y^n\ge x^k\quad\Rightarrow\quad n=\lceil k\log_y x\rceil$$

- **32-digit decimal number in binary:** $n\ge32\log_2 10=106.3$, so $n=107$ bits.
- **10-digit octal number in binary:** $2^n\ge8^{10}=2^{30}$, so $n=30$ bits.
- **$(617)_{10}$ in base 4:** $4^4=256\le617<1024=4^5$, so 5 digits. $(617)_{10}=(21221)_4$. With 2 bits for each base-4 digit this is 10 bits, the same as in binary ($2^9\le617<2^{10}$).
- **Binary roll numbers for 60 students:** $2^5<60\le2^6$, so 6 bits.

## 6. Finding an unknown base

Write both sides in decimal with the base as a variable. Then check that **every digit is smaller than its base**.

**Example:** find $a,b,c$ in $(11)_2+(22)_3+(33)_4+(44)_5=(abc)_6$.

$$3+8+15+24=50=(122)_6$$

So $a=1$, $b=2$, $c=2$.

**Example:** which values can $x$ have in $(123)_5=(x8)_y$?

In decimal $38=xy+8$, so $xy=30$. The digits need $x<y$ and $y>8$:

- $(x,y)=(1,30)$, $(2,15)$, $(3,10)$ are possible.
- $(5,6)$ fails because $y$ must be more than 8.
- $(6,5)$, $(10,3)$, $(15,2)$, $(30,1)$ fail because $x<y$.

So $x$ can be 1, 2 or 3.

**Example:** the equation $x^2-11x+22=0$ has the roots 3 and 6. In which base is it written?

The product of the roots is $c/a$:

$$3\cdot6=(22)_b=2b+2\quad\Rightarrow\quad b=8$$

Check with the sum: $3+6=9=(11)_8$. Correct.

**More:** find a base in which each statement is true.

| Statement | Equation | Base |
|---|---|:-:|
| 1234 + 5432 = 6666 | no carry in any column | any $r\ge7$ |
| 41 / 3 = 13 | $4r+1=3(r+3)$ | 8 |
| 33 / 3 = 11 | $3r+3=3(r+1)$ | any $r\ge4$ |
| 44 + 32 + 14 + 23 = 223 | $10r+13=2r^2+2r+3$ | 5 |
| 302 / 20 = 12.1 | $3r^2+2=2r(r+2+\frac1r)$ | 4 |
| √41 = 5 | $4r+1=25$ | 6 |

## 7. Binary codes

<svg viewBox="0 0 340 300" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="115" y="6" width="110" height="26" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="170.0" y="24.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Binary codes</text><path d="M170 32 L170 45" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 45 L240 45" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 45 L80 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 58 L76 51 L84 51 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M240 45 L240 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 58 L236 51 L244 51 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="30" y="58" width="100" height="26" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="80.0" y="76.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Alphanumeric</text><rect x="195" y="58" width="90" height="26" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="240.0" y="76.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Numeric</text><path d="M80 84 L80 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M45 98 L115 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M45 98 L45 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M45 112 L41 105 L49 105 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M115 98 L115 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M115 112 L111 105 L119 105 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="18" y="112" width="54" height="24" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="45.0" y="129.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">ASCII</text><rect x="84" y="112" width="62" height="24" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="115.0" y="129.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">EBCDIC</text><path d="M240 84 L240 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 112 L236 105 L244 105 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="195" y="112" width="90" height="24" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="240.0" y="129.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">BCD type</text><path d="M240 136 L240 149" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 149 L290 149" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 149 L195 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 162 L191 155 L199 155 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M290 149 L290 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M290 162 L286 155 L294 155 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="155" y="162" width="80" height="24" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="195.0" y="179.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Weighted</text><rect x="245" y="162" width="90" height="24" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="290.0" y="179.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Non-weighted</text><text x="195" y="204" font-size="12" text-anchor="middle" fill="#111">8421</text><text x="195" y="224" font-size="12" text-anchor="middle" fill="#111">3321</text><text x="195" y="244" font-size="12" text-anchor="middle" fill="#111">2421</text><text x="195" y="264" font-size="12" text-anchor="middle" fill="#111">8 4 –2 –1</text><text x="195" y="284" font-size="12" text-anchor="middle" fill="#111">6 3 1 –1</text><text x="290" y="204" font-size="12" text-anchor="middle" fill="#111">Gray</text><text x="290" y="224" font-size="12" text-anchor="middle" fill="#111">Excess-3</text></svg>

- **Alphanumeric codes** stand for letters, digits and signs: ASCII, EBCDIC.
- **Weighted codes:** each bit position has a fixed weight.
- **Non-weighted codes:** the positions have no fixed weights (Gray, excess-3).

### BCD (8421 code)

Each decimal digit is written with its own 4 bits, with weights 8, 4, 2, 1. It is also called the natural BCD code.

- 14 is 1110 in pure binary but 0001 0100 in BCD. BCD needs **more bits**.
- Arithmetic is more complex than in pure binary.
- Six patterns are **illegal**: 1010, 1011, 1100, 1101, 1110, 1111.

### Self-complementing codes

The code of $9-d$ is the 1's complement of the code of $d$. This makes subtraction easy.

Example, code 6 3 1 –1: digit 2 is 0101 ($3-1$). Its 1's complement is 1010 ($6+1=7$), and $7=9-2$.

For a weighted code this needs weights with sum 9: 2421, 3321, 84–2–1 and 631–1 can be self-complementing. 8421 has sum 15 and is not. Excess-3 is self-complementing without weights.

### Excess-3 code

Excess-3 code of a digit = its 8421 code + 0011. It is non-weighted, self-complementing and sequential (each code is the one before + 1).

| Digit | 8421 | Excess-3 | 2421 |
| :-: | :-: | :-: | :-: |
| 0 | 0000 | 0011 | 0000 |
| 1 | 0001 | 0100 | 0001 |
| 2 | 0010 | 0101 | 0010 |
| 3 | 0011 | 0110 | 0011 |
| 4 | 0100 | 0111 | 0100 |
| 5 | 0101 | 1000 | 1011 |
| 6 | 0110 | 1001 | 1100 |
| 7 | 0111 | 1010 | 1101 |
| 8 | 1000 | 1011 | 1110 |
| 9 | 1001 | 1100 | 1111 |

Two more weighted codes:

| Digit | 84–2–1 | 631–1 |
| :-: | :-: | :-: |
| 0 | 0000 | 0000 |
| 1 | 0111 | 0010 |
| 2 | 0110 | 0101 |
| 3 | 0101 | 0100 |
| 4 | 0100 | 0110 |
| 5 | 1011 | 1001 |
| 6 | 1010 | 1011 |
| 7 | 1001 | 1010 |
| 8 | 1000 | 1101 |
| 9 | 1111 | 1111 |

Illegal in excess-3: 0000, 0001, 0010, 1101, 1110, 1111.

### Excess-3 addition

Add the 4-bit groups from the right. Then correct **every** group:

- group produced a carry → **add** 0011
- no carry → **subtract** 0011

**7 + 2:** no carry, so subtract 3.

```text
  1010   (7)
+ 0101   (2)
------
  1111   no carry
- 0011
------
  1100   (9)
```

**7 + 3**, written 07 + 03:

```text
  0011 1010   (07)
+ 0011 0110   (03)
-----------
  0111 0000   carry on right
- 0011+0011
-----------
  0100 0011   (10)
```

**37 + 28:**

```text
  0110 1010   (37)
+ 0101 1011   (28)
-----------
  1100 0101   carry on right
- 0011+0011
-----------
  1001 1000   (65)
```

**247.6 + 359.4:**

```text
  0101 0111 1010.1001
+ 0110 1000 1100.0111
---------------------
  1100 0000 0111.0000
- 0011+0011+0011+0011
---------------------
  1001 0011 1010.0011  607.0
```

The three groups on the right each produced a carry (+3). The left one did not (–3).

## 8. Gray code

Neighbouring numbers differ in **only one bit**. It is also called cyclic, unit-distance or reflected code. It is non-weighted and not suited for arithmetic.

**Construction by reflection:** write the $(n-1)$-bit code, then its mirror image below. Put 0 in front of the upper half and 1 in front of the lower half.

| 1 bit | 2 bits | 3 bits |
|:-:|:-:|:-:|
| 0 | 00 | 000 |
| 1 | 01 | 001 |
| | 11 | 011 |
| | 10 | 010 |
| | | 110 |
| | | 111 |
| | | 101 |
| | | 100 |

So the $n$ low bits of the codes for $2^n$ to $2^{n+1}-1$ are the mirror image of the codes for $0$ to $2^n-1$.

**Binary to Gray:** keep the first bit, then XOR each pair of neighbouring binary bits.

- $G_4=b_4$
- $G_3=b_4\oplus b_3$
- $G_2=b_3\oplus b_2$
- $G_1=b_2\oplus b_1$

<svg viewBox="0 0 300 110" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="6" y="30" font-size="11" text-anchor="start" fill="#111">binary</text><text x="6" y="96" font-size="11" text-anchor="start" fill="#111">Gray</text><text x="90" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M90 36 L90 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 80 L86 73 L94 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="90" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M98 34 L137 54" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="120" y="60" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="145" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M145 36 L145 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M145 80 L141 73 L149 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="145" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M153 34 L192 54" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="175" y="60" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="200" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M200 36 L200 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 80 L196 73 L204 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M208 34 L247 54" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="230" y="60" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="255" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M255 36 L255 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M255 80 L251 73 L259 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="255" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text></svg>

$(1111)_2$ is Gray 1000.

**Gray to binary:** keep the first bit, then XOR the **binary bit just found** with the next Gray bit.

- $b_4=G_4$
- $b_3=b_4\oplus G_3=G_4\oplus G_3$
- $b_2=b_3\oplus G_2=G_4\oplus G_3\oplus G_2$
- $b_1=b_2\oplus G_1=G_4\oplus G_3\oplus G_2\oplus G_1$

<svg viewBox="0 0 300 110" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="6" y="30" font-size="11" text-anchor="start" fill="#111">Gray</text><text x="6" y="96" font-size="11" text-anchor="start" fill="#111">binary</text><text x="90" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M90 36 L90 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 80 L86 73 L94 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="90" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M98 88 L137 62" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="120" y="66" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="145" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M145 36 L145 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M145 80 L141 73 L149 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="145" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M153 88 L192 62" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="175" y="66" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="200" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M200 36 L200 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 80 L196 73 L204 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M208 88 L247 62" fill="none" stroke="#c5221f" stroke-width="1.6"/><text x="230" y="66" font-size="14" text-anchor="middle" fill="#c5221f">⊕</text><text x="255" y="30" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text><path d="M255 36 L255 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M255 80 L251 73 L259 73 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="255" y="98" font-size="16" text-anchor="middle" fill="#111" font-weight="bold">0</text></svg>

Gray 1010 is $(1100)_2$.

## 9. Complements

Complements turn a subtraction into an addition, so the same adder can do both. For an $n$-digit number $x$ in base $b$:

| Name | Formula |
|---|:-:|
| Diminished radix, $(b-1)$'s complement | $(b^n-1)-x$ |
| Radix, $b$'s complement | $b^n-x$ |

$$b\text{'s}=(b-1)\text{'s}+1$$

| Base | $(b-1)$'s complement | $b$'s complement |
|:-:|---|---|
| 2 | 1's: $(2^n-1)-x$ | 2's: $2^n-x$ |
| 3 | 2's: $(3^n-1)-x$ | 3's: $3^n-x$ |
| 10 | 9's: $(10^n-1)-x$ | 10's: $10^n-x$ |
| 16 | 15's: $(16^n-1)-x$ | 16's: $16^n-x$ |

- $x=1011$: 1's complement $1111-1011=0100$, 2's complement $0100+1=0101$
- $x=(1234)_{16}$: 15's complement $FFFF-1234=EDCB$, 16's complement $EDCC$
- $x=(685)_{10}$: 9's complement $999-685=314$, 10's complement $315$

> [!TIP]
> **2's complement by eye:** from the right, copy everything up to and including the first 1, then invert the rest. $10110100\to01001100$.

### Subtraction M – N with the (b–1)'s complement

$$M+(b^n-1-N)$$

$$=(M-N)+b^n-1$$

1. Add $M$ and the $(b-1)$'s complement of $N$.
2. **End carry** ($M>N$): remove it and **add 1** to the result (end-around carry). This is $M-N$.
3. **No carry** ($M\le N$): take the $(b-1)$'s complement of the sum and put a minus sign in front.

### Subtraction M – N with the b's complement

$$M+(b^n-N)=(M-N)+b^n$$

1. Add $M$ and the $b$'s complement of $N$.
2. **End carry** ($M\ge N$): throw it away. The rest is $M-N$.
3. **No carry** ($M<N$): take the $b$'s complement of the sum and put a minus sign in front, because $b^n-(b^n+M-N)=N-M$.

For $b=2$: add the 2's complement of $N$. Carry → discard it. No carry → 2's complement of the sum with a minus sign.

### Examples

- **97 – 23**, 9's complement: $99-23=76$, $97+76=1\,73$. Carry: $73+1=\mathbf{74}$
- **23 – 97**, 9's: $99-97=02$, $23+02=25$. No carry: $-(99-25)=\mathbf{-74}$
- **1011 – 0101**, 1's: $1011+1010=1\,0101$. Carry: $0101+1=\mathbf{0110}$, that is 6
- **00111 – 10100**, 1's: $00111+01011=10010$. No carry: $-01101=\mathbf{-13}$
- **212 – 121 in base 3**, 2's: $222-121=101$, $212+101=1\,020$. Carry: $020+1=\mathbf{021}$, that is 7
- **0101 – 1011**, 2's in base 2: $0101+0101=1010$. No carry: $-0110=\mathbf{-6}$
- **212 – 121 in base 3**, 3's: $101+1=102$, $212+102=1\,021$. Drop the carry: $\mathbf{021}$

> [!WARNING]
> Give both numbers the **same number of digits** first. 111 – 10100 must be written 00111 – 10100.

## 10. Signed numbers

**Unsigned** numbers have no sign: 0 to $2^n-1$. **Signed** numbers have three common forms. In all of them the MSB is 0 for positive and 1 for negative numbers, and positive numbers look the same.

- **Sign-magnitude:** MSB = sign, the other bits = magnitude.
- **1's complement:** $-x$ is the 1's complement of $x$. $010=2$, $101=-2$. $001=1$, $110=-1$.
- **2's complement:** $-x$ is the 2's complement of $x$. $001=1\to110+1=111=-1$. $010=2\to101+1=110=-2$.

| Bits | Unsigned | Sign-mag. | 1's | 2's |
|:-:|:-:|:-:|:-:|:-:|
| 000 | 0 | 0 | 0 | 0 |
| 001 | 1 | 1 | 1 | 1 |
| 010 | 2 | 2 | 2 | 2 |
| 011 | 3 | 3 | 3 | 3 |
| 100 | 4 | –0 | –3 | –4 |
| 101 | 5 | –1 | –2 | –3 |
| 110 | 6 | –2 | –1 | –2 |
| 111 | 7 | –3 | –0 | –1 |

### Ranges for n bits

Half of the $2^n$ patterns ($2^{n-1}$) have MSB 0 and half have MSB 1.

| Form | Range | Zeros |
|---|:-:|:-:|
| Unsigned | $0$ to $2^n-1$ | 1 |
| Sign-magnitude | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | 2 |
| 1's complement | $-(2^{n-1}-1)$ to $2^{n-1}-1$ | 2 |
| 2's complement | $-2^{n-1}$ to $2^{n-1}-1$ | 1 |

| Bits | Sign-mag. and 1's | 2's |
|:-:|:-:|:-:|
| 3 | –3 to 3 | –4 to 3 |
| 4 | –7 to 7 | –8 to 7 |
| 8 | –127 to 127 | –128 to 127 |

### Why 2's complement is used

**Sign-magnitude:** two zeros, the signs must be checked before adding or subtracting, and extra hardware is needed.

**1's complement:** two zeros. $x-x$ gives the sum

$$x+(2^n-1-x)=2^n-1$$

which is all ones, "–0". The extra $2^n-1$ must be repaired with the end-around carry.

**2's complement:** one zero, and the end carry is simply dropped.

### Weights

- Unsigned: weights $2^{n-1},\ldots,2,1$.
- 2's complement: the same, but the MSB has weight $-2^{n-1}$. So $100=1\cdot(-2^2)=-4$.
- Sign-magnitude: the magnitude bits are weighted, and the sign bit only selects + or –.
- 1's complement: called non-weighted. (It works with a weight of $-(2^{n-1}-1)$ for the MSB.)

$$x=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i$$

### Minimum number of bits (2's complement)

- **How many bits for +15?** $2^{n-1}-1\ge15$, so $n=5$.
- **How many bits for –30?** $2^{n-1}\ge30$, $n-1\ge4.9$, so $n=6$.

## 11. Sign extension

Writing a number with more bits without changing its value.

| Form | Rule | Example, 4 to 8 bits |
|---|---|---|
| Unsigned | add 0s on the left | 0110 → 0000 0110 (6) |
| Sign-magnitude | move the sign to the new MSB, fill with 0s | 1 110 → 1 000 0110 (–6) |
| 1's complement | copy the sign bit | 1001 → 1111 1001 (–6) |
| 2's complement | copy the sign bit | 1101 → 1111 1101 (–3) |
| 2's, positive | copy the sign bit | 0101 → 0000 0101 (5) |

<svg viewBox="0 0 320 120" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="20" y="38" font-size="11" text-anchor="start" fill="#111">4 bits</text><text x="20" y="98" font-size="11" text-anchor="start" fill="#111">8 bits</text><rect x="190" y="20" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="204.0" y="39.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="218" y="20" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="232.0" y="39.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="246" y="20" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="39.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">0</text><rect x="274" y="20" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="288.0" y="39.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="78" y="80" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="92.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="106" y="80" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="120.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="134" y="80" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="148.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="162" y="80" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="176.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="190" y="80" width="28" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="204.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="218" y="80" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="232.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><rect x="246" y="80" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">0</text><rect x="274" y="80" width="28" height="28" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="288.0" y="99.0" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M204 48 L204 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M204 80 L200 73 L208 73 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M204 60 L92 60 L92 80" fill="none" stroke="#c5221f" stroke-width="1"/><path d="M204 60 L120 60 L120 80" fill="none" stroke="#c5221f" stroke-width="1"/><path d="M204 60 L148 60 L148 80" fill="none" stroke="#c5221f" stroke-width="1"/><path d="M204 60 L176 60 L176 80" fill="none" stroke="#c5221f" stroke-width="1"/><text x="130" y="54" font-size="11" text-anchor="middle" fill="#c5221f">copy the sign bit</text></svg>

Going back: a leading 1 can be removed as long as the next bit is also 1. $(FFF3)_{16}$ is $1111\,1111\,1111\,0011$, the same as $10011=-16+3=-13$.

## 12. Overflow

**Overflow** means that the true result is outside the range of the available bits. The computer keeps the result in a register of fixed size: 8 bits hold only –128 to 127, so a larger result is stored wrongly. In 4-bit 2's complement (–8 to 7), –16 cannot be written at all.

**Unsigned:** a carry out of the MSB always means overflow.

```text
  1000   (8)
+ 1100   (12)
------
 10100   5 bits needed
```

The 4-bit range is 0 to 15, so 20 does not fit.

**Signed 2's complement:** a carry does **not** necessarily mean overflow.

```text
  1010   (-6)
+ 0110   ( 6)
------
1 0000   carry, 0 is right
```

Signed overflow can happen only in two cases:

| Case | Example (4 bits) | Stored |
|---|---|---|
| positive + positive = negative | 0111 + 0001 (7 + 1) | 1000 = –8, not 8 |
| negative + negative = positive | 1000 + 1100 (–8 – 4) | 0100 = 4, not –12 |

Positive + negative **never** overflows.

**Two tests.** $C_{in}$ is the carry into the MSB column, $C_{out}$ the carry out of it.

<svg viewBox="0 0 320 130" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="70" y="50" font-size="13" text-anchor="middle" fill="#111">A3</text><text x="70" y="74" font-size="13" text-anchor="middle" fill="#111">B3</text><text x="102" y="50" font-size="13" text-anchor="middle" fill="#111">A2</text><text x="102" y="74" font-size="13" text-anchor="middle" fill="#111">B2</text><text x="134" y="50" font-size="13" text-anchor="middle" fill="#111">A1</text><text x="134" y="74" font-size="13" text-anchor="middle" fill="#111">B1</text><text x="166" y="50" font-size="13" text-anchor="middle" fill="#111">A0</text><text x="166" y="74" font-size="13" text-anchor="middle" fill="#111">B0</text><ellipse cx="70" cy="57" rx="14" ry="30" fill="none" stroke="#1a56db" stroke-width="1.5"/><path d="M55 84 L180 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M100 38 C98 18 80 14 74 26" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M74 26 L73 17 L81 21 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="108" y="20" font-size="12" text-anchor="middle" fill="#c5221f">Cin</text><path d="M62 84 L40 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 104 L43 101 L51 93 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="34" y="118" font-size="12" text-anchor="middle" fill="#111">Cout</text><path d="M228 42 L248 42" fill="none" stroke="#111" stroke-width="1.6"/><text x="214" y="46" font-size="11" text-anchor="middle" fill="#111">Cin</text><path d="M228 58 L248 58" fill="none" stroke="#111" stroke-width="1.6"/><text x="211" y="62" font-size="11" text-anchor="middle" fill="#111">Cout</text><path d="M245 35 Q270 35 284 50 Q270 65 245 65 Q255 50 245 35 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M239 35 Q249 50 239 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M284 50 L298 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="278" y="84" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Overflow</text></svg>

$$V=C_{in}\oplus C_{out}$$

With the sign bits $a$, $b$ of the two numbers and $s$ of the sum:

$$V=ab\bar{s}+\bar{a}\bar{b}s$$

$C_{out}\ne C_{in}$: overflow. $C_{out}=C_{in}$: no overflow.

### Multiplying by a power of 2

A left shift by $k$ multiplies by $2^k$, if no overflow happens. For $P=(F87B)_{16}$: $8P$ is $P$ shifted left by 3, and the lowest 16 bits are $(C3D8)_{16}$.

Reading a bit pattern as an operation: $P_3P_2P_1P_0\to P_3P_3P_3P_2P_1P_0\,1$. The sign extension changes nothing, and adding a 1 on the right gives $2N+1$.

## 13. Binary addition and subtraction

**Addition:** $0+0=0$, $0+1=1$, $1+0=1$, $1+1=10$ (0, carry 1). Also $1+1+1=11$ (1, carry 1).

```text
  1101.101   (13.625)
+  111.011   ( 7.375)
-----------
 10101.000   (21)
```

Column by column from the right:

| Column | Sum | Write | Carry |
|:-:|:-:|:-:|:-:|
| $2^{-3}$ | 1+1 | 0 | 1 |
| $2^{-2}$ | 0+1+1 | 0 | 1 |
| $2^{-1}$ | 1+0+1 | 0 | 1 |
| 1 | 1+1+1 | 1 | 1 |
| 2 | 0+1+1 | 0 | 1 |
| 4 | 1+1+1 | 1 | 1 |
| 8 | 1+1 | 0 | 1 |

**Subtraction:** $0-0=0$, $1-1=0$, $1-0=1$, $0-1=1$ with a **borrow** of 1.

```text
  1010.010   (10.25)
-  111.111   ( 7.875)
-----------
  0010.011   (2.375)
```

A borrow travels left to the nearest 1. Each 0 on the way becomes 1, and the column that needs it gets $10_2$. Here $10-1=1$ in the last column, and so on.

## 14. Binary multiplication

$0\times0=0$, $0\times1=0$, $1\times0=0$, $1\times1=1$. $M$ = multiplicand, $Q$ = multiplier.

**Paper and pencil method:** one partial product for every bit of $Q$, each one place further left. If the bit is 0, the partial product is 0 and need not be computed.

```text
      1110   (14)  M
    x 1010   (10)  Q
    ------
      0000
     1110
    0000
   1110
  --------
  10001100   (140)
```

**Partial sum method:** the same rows, added up one after another. $5\times6$: $0101\times0110=0011110=30$.

Two $n$-bit numbers need up to **$2n$ bits** for the product.

**With registers:** start with 0. For each bit of $Q$, from the LSB: add $M$ to the upper half if the bit is 1, then shift the whole register right by one.

| Step | Bit of Q | After adding | After the shift |
|:-:|:-:|:-:|:-:|
| 1 | 0 | 0000 0000 | 0000 0000 |
| 2 | 1 | 0101 0000 | 0010 1000 |
| 3 | 1 | 0111 1000 | 0011 1100 |
| 4 | 0 | 0011 1100 | 0001 1110 |

Result: $0001\,1110=30$. For unsigned numbers the carry of the addition is shifted in from the left.

- Number of additions = number of 1s in $Q$
- Number of shifts = number of bits in $Q$

Example: $Q=011111110$ needs 7 additions and 9 shifts.

**Problem with signed numbers:** $1010\times0011$ gives $0011110=30$. This is right for unsigned $10\times3$. But in 2's complement 1010 is –6, and $-6\times3$ should be –18. The sign bit was treated as a normal bit. Booth's algorithm solves this.

## 15. Booth's algorithm

It multiplies two signed 2's complement numbers and often needs fewer additions.

**Idea:** a block of 1s is the difference of two powers of 2.

$$011110=2^5-2^1=30$$

$$0110=2^3-2^1=6$$

If a block of 1s goes from position $i$ (right end) to $j$ (left end), its value is $2^{j+1}-2^i$. For $K$ blocks:

$$V=\sum_{m=1}^{K}\left(2^{j_m+1}-2^{i_m}\right)$$

So $M\times011110=2^5M-2^1M$: one addition, one subtraction and 6 shifts, instead of 4 additions and 6 shifts.

**Rules**

- Only the first and the last 1 of a block cause an operation. The 1s in the middle need none.
- A **full** block (a 0 on its left) needs 1 subtraction and 1 addition.
- A **partial** block (it reaches the MSB) needs only 1 subtraction.
- The partial sum is shifted **arithmetically** to the right, so its sign is kept.

Blocks: $0\,11111\,0\,111$ has two full blocks, $0\,11111\,0$ has one, $11111\,0\,111\,0$ has one partial and one full block.

### Booth recoding

Write a 0 to the right of the LSB. Then look at every bit $q_i$ with its right neighbour $q_{i-1}$:

| $q_i\,q_{i-1}$ | Digit | Operation |
|:-:|:-:|---|
| 0 0 | 0 | only shift |
| 0 1 | +1 | add $M$ (end of a block) |
| 1 0 | –1 | subtract $M$ (start of a block) |
| 1 1 | 0 | only shift |

$$d_i=q_{i-1}-q_i$$

The digits are –1, 0, +1 and all weights are positive. Position $i$ of a block gets –1, position $j+1$ gets +1, all others 0. The recoded form gives the value of the number and the number of operations.

- **011110111** → +1 0 0 0 –1 +1 0 0 –1. Value $2^8-2^4+2^3-2^0=256-16+8-1=247$. 2 additions, 2 subtractions.
- **01111100** → +1 0 0 0 0 –1 0 0. Value $2^7-2^2=128-4=124$. 1 addition, 1 subtraction.
- **1000111** (–57 in 7 bits) → –1 0 0 +1 0 0 –1. Value $-2^6+2^3-2^0=-57$. 1 addition, 2 subtractions.

The hardware makes one shift for each bit of the multiplier: 9, 8 and 7 here.

**Which multiplier is best for Booth?**

- 00011111: 1 full block → 1 add + 1 sub = **2**
- 10101010: 3 full, 1 partial → 3 add + 4 sub = 7
- 11110111: 1 full, 1 partial → 1 add + 2 sub = 3
- 01110111: 2 full → 2 add + 2 sub = 4

The first one is best.

### Flow chart

<svg viewBox="0 0 320 430" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="125" y="6" width="70" height="24" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="160.0" y="23.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Start</text><path d="M160 30 L160 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 48 L156 41 L164 41 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="80" y="48" width="160" height="60" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="160.0" y="68.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">A = 0, Q–1 = 0</text><text x="160.0" y="83.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">M = multiplicand</text><text x="160.0" y="98.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Q = multiplier, count = n</text><path d="M160 108 L160 142" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 142 L156 135 L164 135 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M160 142 L212 170 L160 198 L108 170 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="160" y="174" font-size="12" text-anchor="middle" fill="#111">Q0 Q–1</text><path d="M108 170 L62 170" fill="none" stroke="#111" stroke-width="1.6"/><path d="M62 170 L62 212" fill="none" stroke="#111" stroke-width="1.6"/><path d="M62 212 L58 205 L66 205 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="84" y="164" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text><path d="M212 170 L258 170" fill="none" stroke="#111" stroke-width="1.6"/><path d="M258 170 L258 212" fill="none" stroke="#111" stroke-width="1.6"/><path d="M258 212 L254 205 L262 205 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="236" y="164" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><rect x="22" y="212" width="80" height="28" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="62.0" y="231.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A = A – M</text><rect x="218" y="212" width="80" height="28" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="258.0" y="231.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A = A + M</text><path d="M160 198 L160 270" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 270 L156 263 L164 263 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="166" y="228" font-size="11" text-anchor="start" fill="#111">00 or 11</text><path d="M62 240 L62 290" fill="none" stroke="#111" stroke-width="1.6"/><path d="M62 290 L85 290" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 290 L78 286 L78 294 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M258 240 L258 290" fill="none" stroke="#111" stroke-width="1.6"/><path d="M258 290 L235 290" fill="none" stroke="#111" stroke-width="1.6"/><path d="M235 290 L242 294 L242 286 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="85" y="270" width="150" height="42" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="160.0" y="288.5" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Arithmetic right shift</text><text x="160.0" y="303.5" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">of A Q Q–1, count – 1</text><path d="M160 312 L160 332" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 332 L156 325 L164 325 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M160 332 L218 358 L160 384 L102 358 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="160" y="362" font-size="12" text-anchor="middle" fill="#111">count = 0?</text><path d="M102 358 L10 358 L10 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 125 L160 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 125 L153 121 L153 129 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="84" y="352" font-size="11" text-anchor="middle" fill="#111">no</text><path d="M160 384 L160 402" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 402 L156 395 L164 395 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="168" y="397" font-size="11" text-anchor="start" fill="#111">yes</text><rect x="125" y="402" width="70" height="24" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="160.0" y="419.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">End</text></svg>

The accumulator $A$ has the same size as $M$. $Q_{-1}$ is one extra bit, 0 at the start. $A-M$ is done as $A$ + 2's complement of $M$. The number of steps is the number of bits of $Q$.

In the tables, 00 and 11 mean "only shift", 10 leads to $A-M$ and 01 to $A+M$, each followed by a shift.

**Example 1:** $(-5)\times(-4)$. $M=1011$, $-M=0101$, $Q=1100$.

| Step | Do | A | Q | $Q_{-1}$ |
|:-:|---|:-:|:-:|:-:|
| 0 | start | 0000 | 1100 | 0 |
| 1 | 00 | 0000 | 0110 | 0 |
| 2 | 00 | 0000 | 0011 | 0 |
| 3 | A–M | 0101 | 0011 | 0 |
| | shift | 0010 | 1001 | 1 |
| 4 | 11 | 0001 | 0100 | 1 |

$AQ=0001\,0100=+20$

**Example 2:** $(-5)\times4$. $M=1011$, $Q=0100$.

| Step | Do | A | Q | $Q_{-1}$ |
|:-:|---|:-:|:-:|:-:|
| 0 | start | 0000 | 0100 | 0 |
| 1 | 00 | 0000 | 0010 | 0 |
| 2 | 00 | 0000 | 0001 | 0 |
| 3 | A–M | 0101 | 0001 | 0 |
| | shift | 0010 | 1000 | 1 |
| 4 | A+M | 1101 | 1000 | 1 |
| | shift | 1110 | 1100 | 0 |

$AQ=1110\,1100=-20$

**Advantages**

- Works directly for signed numbers, negative ones too.
- Fewer operations if the multiplier has long blocks: 0111110 needs 1 addition, 1 subtraction and 7 shifts. Negative numbers with small magnitude have many leading 1s, which cost nothing.

**Disadvantage:** alternating bits such as 01010101 are the **worst case**. Every 1 is its own block, so there is an operation at every position.

## 16. Octal and hexadecimal arithmetic

Either work directly in base 8 or 16 (carry when the sum reaches 8 or 16), or go through binary.

**Octal addition**

- $25+13$: $5+3=8=(10)_8$, write 0 carry 1; $2+1+1=4$. Result $(40)_8$. In binary: $010\,101+001\,011=100\,000$.
- $27.5+74.4=(124.1)_8$. In binary: $010\,111.101+111\,100.100=1\,010\,100.001$.

**Octal subtraction** with 8-bit 2's complement:

```text
66 - 45
  00110110   (66)
+ 11011011   -45
----------
1 00010001   21 octal
```

The number added is the 2's complement of 45. The carry is discarded.

```text
25 - 73
  00010101   (25)
+ 11000101   -73
----------
  11011010   no carry
  00100110   so -46 octal
```

Check: $(25)_8-(73)_8=21-59=-38=-(46)_8$.

**Hexadecimal**

- $6E+C5$: $E+5=19=(13)_{16}$, write 3 carry 1; $6+C+1=19$. Result $(133)_{16}$. In binary: $0110\,1110+1100\,0101=1\,0011\,0011$.
- $C4-7B$: 2's complement of 7B is 1000 0101. $1100\,0100+1000\,0101=1\,0100\,1001$, discard the carry: $(49)_{16}$.
- $3A-5D$: 2's complement of 5D is 1010 0011. $0011\,1010+1010\,0011=1101\,1101$, no carry, so negative: $-(23)_{16}$.

Subtraction also works with the 15's and 16's complement: $C4+(FF-7B)+1=C4+85=1\,49$.

**Other bases:** convert to decimal first, then to binary.

- $(4433)_5=500+100+15+3=618$ → 1001101010
- $(1199)_{12}=1728+144+108+9=1989$ → 11111000101
- $(5654)_7=1715+294+35+4=2048$ → 100000000000

## 17. BCD addition

Add the 4-bit groups from the right.

- Sum of a group is 9 or less and there is no carry: it is correct.
- The group is illegal (1010 to 1111) **or** produced a carry: **add 0110** (6). The carry goes to the next group.

Why 6? A 4-bit group counts to 16, a decimal digit only to 10. The six illegal codes are skipped.

**25 + 13:** $0010\,0101+0001\,0011=0011\,1000$. No correction: 38.

**679.6 + 536.8:**

```text
  0110 0111 1001.0110  679.6
+ 0101 0011 0110.1000  536.8
---------------------
  1011 1010 1111.1110
+ 0110 0110 0110.0110
---------------------
1 0010 0001 0110.0100  1216.4
```

All four sums are illegal codes, so 6 is added to each group.

The carries between the groups are already included in the last line.

## 18. Floating-point numbers

**Fixed point:** the point has a fixed place (integers, fractions). **Floating point:** the point can move, because an exponent is stored too.

**Why?** Very large and very small numbers ($2.78\times10^{24}$, $3.98\times10^{-26}$) would need too many bits in fixed point.

$$N=m\times r^e$$

$m$ = mantissa (integer or fraction), $r$ = base, $e$ = exponent, which gives the true place of the point.

**Example of a simple format:** a 16-bit word with a 10-bit mantissa in 2's complement (its MSB is the sign) and a 6-bit exponent: mantissa 0110000000, exponent 100101. The mantissa is $+0.75$. If the exponent is stored in excess 32, it is $37-32=5$, and the number is $0.75\times2^5=24$.

**4.5 in the form sign, mantissa, exponent:**

$$4.5=(100.1)_2=0.1001\times2^3$$

<svg viewBox="0 0 330 84" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="20" font-size="12" text-anchor="start" fill="#111" font-weight="bold">4.5 = 0.1001 × 2³</text><rect x="10" y="28" width="50" height="30" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="35.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><text x="35.0" y="72" font-size="11" text-anchor="middle" fill="#111">sign</text><rect x="60" y="28" width="150" height="30" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="135.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1001</text><text x="135.0" y="72" font-size="11" text-anchor="middle" fill="#111">mantissa</text><rect x="210" y="28" width="110" height="30" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="265.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><text x="265.0" y="72" font-size="11" text-anchor="middle" fill="#111">exponent</text></svg>

Check: $(2^{-1}+2^{-4})\cdot2^3=2^2+2^{-1}=4.5$

### Normalization

The same number can be written in many ways: $0.004\times10^{15}=0.04\times10^{14}=0.4\times10^{13}$. The hardware needs **one** form. A number is **normalized** if the mantissa has no leading zeros. This also keeps the most precision for a given number of bits.

$0.003\times10^7$ is not normalized, $0.3\times10^5$ is. In base 16 the first mantissa digit must be non-zero. In base 2 it must be **1**.

| | Explicit | Implicit |
|---|---|---|
| Point | before the first 1 | after the first 1 |
| Form | $0.1xxx\times2^e$ | $1.xxx\times2^e$ |
| Leading 1 | stored | **not** stored (hidden bit) |
| Value | $(-1)^S\times0.M\times2^{E-bias}$ | $(-1)^S\times1.M\times2^{E-bias}$ |

Implicit normalization gives **one more bit of precision**, because the first 1 need not be stored.

Without a bias, the value of an explicit format is $(-1)^S\times0.M\times2^E$. Example with $E$ = 4 bits, $M$ = 5 bits: $100.1=0.1001\times2^3$ is stored as 0 | 0011 | 10010.

### Biased exponent

Exponents can be negative. A **bias** is added so that the stored exponent $E$ is never negative:

$$E=e+\text{bias}$$

An $n$-bit exponent in 2's complement would have the range $-2^{n-1}$ to $2^{n-1}-1$. So the simple bias is $2^{n-1}$ (excess $2^{n-1}$). **IEEE uses $2^{n-1}-1$.**

- **Explicit, 5-bit exponent:** $0.101\times2^{-2}$. Bias 16, $E=-2+16=14$. Stored: 0 | 01110 | 1010.
- **Implicit, 4-bit exponent, 5-bit mantissa:** $100.111=1.00111\times2^2$. Bias 8, $E=2+8=10$. Stored: 0 | 1010 | 00111.

<svg viewBox="0 0 330 84" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="20" font-size="12" text-anchor="start" fill="#111" font-weight="bold">Sign, exponent, mantissa</text><rect x="10" y="28" width="40" height="30" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="30.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">S</text><text x="30.0" y="72" font-size="11" text-anchor="middle" fill="#111">1 bit</text><rect x="50" y="28" width="110" height="30" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="105.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">E</text><text x="105.0" y="72" font-size="11" text-anchor="middle" fill="#111">biased exponent</text><rect x="160" y="28" width="160" height="30" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="240.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">M</text><text x="240.0" y="72" font-size="11" text-anchor="middle" fill="#111">fraction</text></svg>

With the biased exponent on the left of the mantissa, positive numbers can be compared like integers.

### Example: hexadecimal pattern

**Question:** a 32-bit format has 1 sign bit, 8 exponent bits (excess **128**) and 23 mantissa bits, implicitly normalized. What is the hexadecimal pattern of 127.5?

$$127.5=(1111111.1)_2$$

$$=1.1111111\times2^6$$

$S=0$, $E=6+128=134=10000110$, $M=1111111\,000\ldots$

```text
0 10000110 1111111 0000...
0100 0011 0111 1111 0000...
   4    3    7    F    0
```

Answer: $\text{0x437F0000}$

### Drawbacks

1. The numbers are **not evenly spaced**: the gap doubles at each power of 2.
2. A plain implicit format cannot show exact 0 or ∞. Special patterns are needed.
3. **Overflow** (too large) and **underflow** (too close to 0) are possible, and results are rounded.

<svg viewBox="0 0 330 86" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M14 44 L316 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M50.0 36 L50.0 52" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M59.0 36 L59.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M68.0 36 L68.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M77.0 36 L77.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M86.0 36 L86.0 52" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M104.0 36 L104.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M122.0 36 L122.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M140.0 36 L140.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M158.0 36 L158.0 52" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M194.0 36 L194.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M230.0 36 L230.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M266.0 36 L266.0 52" fill="none" stroke="#1a56db" stroke-width="1.4"/><path d="M302 36 L302 52" fill="none" stroke="#c5221f" stroke-width="2"/><text x="14" y="70" font-size="12" text-anchor="middle" fill="#111">0</text><text x="50" y="70" font-size="12" text-anchor="middle" fill="#111">1</text><text x="86" y="70" font-size="12" text-anchor="middle" fill="#111">2</text><text x="158" y="70" font-size="12" text-anchor="middle" fill="#111">4</text><text x="302" y="70" font-size="12" text-anchor="middle" fill="#111">8</text><text x="165" y="20" font-size="11" text-anchor="middle" fill="#111">2 fraction bits: 4 values between powers of 2</text></svg>

## 19. IEEE 754

IEEE 754 (1985) defines single and double precision. The 2008 version added half and quadruple precision. The base is 2, the mantissa is implicit normalized or in "fractional" (denormal) form, and some patterns are kept for 0, ∞ and NaN (not a number).

<svg viewBox="0 0 330 160" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="20" font-size="12" text-anchor="start" fill="#111" font-weight="bold">Single precision: 32 bits, excess 127</text><rect x="10" y="28" width="36" height="30" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="28.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">S</text><text x="28.0" y="72" font-size="11" text-anchor="middle" fill="#111">1</text><rect x="46" y="28" width="90" height="30" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="91.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">E</text><text x="91.0" y="72" font-size="11" text-anchor="middle" fill="#111">8</text><rect x="136" y="28" width="184" height="30" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="228.0" y="48.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">M</text><text x="228.0" y="72" font-size="11" text-anchor="middle" fill="#111">23</text><text x="10" y="98" font-size="12" text-anchor="start" fill="#111" font-weight="bold">Double precision: 64 bits, excess 1023</text><rect x="10" y="106" width="36" height="30" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="28.0" y="126.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">S</text><text x="28.0" y="150" font-size="11" text-anchor="middle" fill="#111">1</text><rect x="46" y="106" width="90" height="30" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="91.0" y="126.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">E</text><text x="91.0" y="150" font-size="11" text-anchor="middle" fill="#111">11</text><rect x="136" y="106" width="184" height="30" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="228.0" y="126.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">M</text><text x="228.0" y="150" font-size="11" text-anchor="middle" fill="#111">52</text></svg>

**Single precision**

| E | M | Value |
|:-:|:-:|---|
| 0 | 0 | $\pm0$ |
| 0 | $\ne0$ | denormal: $(-1)^S\times0.M\times2^{-126}$ |
| 1 to 254 | any | normal: $(-1)^S\times1.M\times2^{E-127}$ |
| 255 | 0 | $\pm\infty$ |
| 255 | $\ne0$ | NaN |

**Double precision**

| E | M | Value |
|:-:|:-:|---|
| 0 | 0 | $\pm0$ |
| 0 | $\ne0$ | denormal: $(-1)^S\times0.M\times2^{-1022}$ |
| 1 to 2046 | any | normal: $(-1)^S\times1.M\times2^{E-1023}$ |
| 2047 | 0 | $\pm\infty$ |
| 2047 | $\ne0$ | NaN |

> [!WARNING]
> For denormal numbers the exponent is **–126**, not $0-127=-127$, and there is **no hidden 1**.

**Question:** what is the smallest normal number minus the largest denormal number (single precision, both positive)?

- Smallest normal: $E=1$, $M=0$: $A=1.0\times2^{-126}$
- Largest denormal: $M$ all ones: $0.111\ldots1=\frac12+\frac14+\ldots+\frac1{2^{23}}=1-2^{-23}$, so $B=(1-2^{-23})\times2^{-126}$

$$A-B=2^{-23}\times2^{-126}=2^{-149}$$

The gap is one denormal step, so there is no hole near 0.

**Question:** which decimal value has the single precision pattern 0 01111100 11011010000000000000000?

$E=124$, so the exponent is $-3$. $1.1101101_2=1.8515625$

$$1.8515625\times2^{-3}\approx0.2314$$

## 20. Extra (not in PDF)

### Fixed-point fractions

With $k$ bits after the point, the stored integer is divided by $2^k$. The step is $2^{-k}$. An $n$-bit 2's complement number then has the range

$$-2^{n-1-k}\ \text{ to }\ 2^{n-1-k}-2^{-k}$$

A decimal fraction is **exact** in binary only if its reduced denominator is a power of 2: $0.375=\frac38$ is exact, $0.1$, $0.2$ and $0.15$ are not.

### Shifts of signed numbers

- Left shift: $\times2$, if the sign bit does not change.
- **Arithmetic** right shift (copies the sign): $\lfloor x/2\rfloor$. For $x=-5$ it gives $-3$, not $-2$.
- **Logical** right shift (fills with 0): $\div2$ only for unsigned numbers.

### Useful 2's complement facts

- $-x=\bar{x}+1$, so $\bar{x}=-x-1$
- $-(-2^{n-1})$ overflows: the smallest number has no positive partner.
- Subtraction $A-B$ overflows only if $A$ and $B$ have **different** signs and the result has not the sign of $A$.
- Product of $n$-bit and $m$-bit signed numbers: $n+m$ bits are always enough. Only $(-2^{n-1})(-2^{m-1})$ really needs all of them.

### Binary division (restoring)

Long division works as in decimal: at each step compare the partial remainder with the divisor, write 1 and subtract if it fits, else write 0. In hardware: shift $A,Q$ left, $A=A-M$; if $A<0$, set $Q_0=0$ and add $M$ back, else set $Q_0=1$. After $n$ steps $Q$ is the quotient and $A$ the remainder.

Example $1101\div0011$ (13 ÷ 3): quotient 0100, remainder 0001.

### Bit-pair (radix-4) Booth recoding

Take overlapping groups of 3 bits. $d=q_{i-1}+q_i-2q_{i+1}$ is one of –2, –1, 0, 1, 2. There are only $n/2$ partial products for an $n$-bit multiplier, even in the worst case.

### IEEE facts to remember

| | Single | Double |
|---|:-:|:-:|
| Precision (with hidden bit) | 24 bits | 53 bits |
| Decimal digits | about 7 | about 15 to 16 |
| Smallest normal | $2^{-126}$ | $2^{-1022}$ |
| Smallest denormal | $2^{-149}$ | $2^{-1074}$ |
| Largest | $(2-2^{-23})2^{127}$ | $(2-2^{-52})2^{1023}$ |

Half: 1 + 5 + 10 bits, bias 15. Quadruple: 1 + 15 + 112 bits, bias 16383.

- **Gap** between neighbours in $[2^e,2^{e+1})$: $2^{e-23}$ in single precision. Each such interval holds $2^{23}$ numbers.
- Every integer up to $2^{24}$ is exact in single precision. $2^{24}+1$ is not.
- 1.0 is `0x3F800000`, 0.5 is `0x3F000000`, –2.0 is `0xC0000000`.
- $\infty-\infty$, $0/0$, $0\times\infty$ and $\sqrt{-1}$ give NaN. $1/0$ gives $\infty$. NaN is not equal to anything, not even itself.

### Floating-point addition and multiplication

**Addition**

1. Compare the exponents. Shift the mantissa of the **smaller** number right by the difference.
2. Add or subtract the mantissas.
3. Normalize the result and adjust the exponent.
4. Round. Normalize again if needed, and check for overflow or underflow.

**Multiplication:** sign $=S_1\oplus S_2$, stored exponent $=E_1+E_2-\text{bias}$, mantissas are multiplied, then normalize and round. For division: $E_1-E_2+\text{bias}$.

**Rounding:** the default is to the nearest value, and in a tie to the one whose last bit is 0 ("ties to even"). Guard, round and sticky bits keep the information needed. The other modes are toward 0, toward $+\infty$ and toward $-\infty$.

> [!WARNING]
> Floating-point addition is commutative but **not associative**. In single precision $(2^{24}+1)-2^{24}=0$, but $(2^{24}-2^{24})+1=1$.

## 21. Solved examples

### Example 1 (easy): octal to hexadecimal

**Question:** Convert $(725.3)_8$ to hexadecimal.

**Solution:** $(725.3)_8=111\,010\,101.011$. In groups of 4 from the point: $0001\,1101\,0101.0110$, so $(1D5.6)_{16}$.

### Example 2 (easy): value in four forms

**Question:** An 8-bit register holds 1000 0101. What is its value as an unsigned, sign-magnitude, 1's complement and 2's complement number?

**Solution:** Unsigned 133, sign-magnitude –5, 1's complement –122, 2's complement –123.

### Example 3 (GATE level): overflow

**Question:** 8-bit 2's complement, $A=\text{0x7A}$, $B=\text{0x1C}$. Does $A+B$ overflow?

**Solution:** $A+B=\text{0x96}$. No carry out, but two positive numbers gave a negative one: **overflow** ($122+28=150>127$).

### Example 4 (GATE level): Booth

**Question:** The multiplier is –6 in 8 bits. Recode it for Booth's algorithm and count the additions and subtractions. Then recode the multiplier of $6\times(-3)$ in 4 bits.

**Solution:** $-6=11111010$. Recoded: $0\,0\,0\,0\,-1\,+1\,-1\,0$, value $-8+4-2=-6$. So 1 addition and 2 subtractions. $6\times(-3)$ in 4 bits: $Q=1101$ recodes to $0\,-1\,+1\,-1$.

### Example 5 (GATE level): decimal to IEEE single

**Question:** Write –6.75 in IEEE 754 single precision, in hexadecimal.

**Solution:** $-6.75=-(110.11)_2=-1.1011\times2^2$. $S=1$, $E=2+127=129=10000001$, $M=1011000\ldots$

$1100\,0000\,1101\,1000\,0\ldots=\text{0xC0D80000}$

### Example 6 (tough): a small format

**Question:** 1 sign, 7 exponent and 8 mantissa bits, bias $2^6=64$, implicit, no special patterns. What is the difference between the smallest and the second smallest positive number?

**Solution:**

- Smallest: $E=0$, $M=0$: $1.0\times2^{-64}$
- Next: $M=00000001$: $(1+2^{-8})\times2^{-64}$

Difference: $2^{-8}\times2^{-64}=2^{-72}$.

If the format followed the IEEE rules (bias 63, denormals), both would be denormal, and the difference would be $2^{-8}\times2^{-62}=2^{-70}$. **Read which rules the question gives.**

### Example 7 (tough): balanced digits

**Question:** A system has the digits –3 to 3, written C, B, A, 0, 1, 2, 3. There are 7 digits, so the base is 7. Write 102.

**Solution:**

- $102=7\cdot15-3$: digit C, carry on with 15
- $15=7\cdot2+1$: digit 1
- $2$: digit 2

So $(102)_{10}=21C$. Check: $2\cdot49+7-3=102$.

## Questions from the PDF, with solutions

Every question of the PDF is here, in its own order where possible. Try it first, then open the solution. Page numbers are PDF page numbers.

### Number systems

**Question 1** · PDF p. 140 · Q1

Convert $(110010)_2$ to decimal.

<details>
<summary><b>Show solution</b></summary>

$2^5+2^4+2^1=32+16+2=$ **50**

</details>

---

**Question 2** · PDF p. 140 · Q2

Convert $(011010.011)_2$ to decimal.

<details>
<summary><b>Show solution</b></summary>

Integer part: $16+8+2=26$. Fraction: $\frac14+\frac18=0.375$. **26.375**

</details>

---

**Question 3** · PDF p. 141 · Q3

Convert $(52)_{10}$ to binary.

<details>
<summary><b>Show solution</b></summary>

Remainders of the divisions by 2: 0, 0, 1, 0, 1, 1. Read upwards: **$(110100)_2$**

</details>

---

**Question 4** · PDF p. 141 · Q4

Convert $(0.75)_{10}$ to binary.

<details>
<summary><b>Show solution</b></summary>

$0.75\times2=1.5$ → 1. $0.5\times2=1.0$ → 1. **$(0.11)_2$**

</details>

---

**Question 5** · PDF p. 141 · Q5

Convert $(105.15)_{10}$ to binary.

<details>
<summary><b>Show solution</b></summary>

105: remainders 1, 0, 0, 1, 0, 1, 1 → 1101001.

0.15: 0.30, 0.60, 1.20, 0.40, 0.80, 1.60 → 001001…

**Answer:** **$(1101001.001001\ldots)_2$.** The fraction never ends.

</details>

---

**Question 6** · PDF p. 142 · Q6

Convert $(4057.06)_8$ to decimal.

<details>
<summary><b>Show solution</b></summary>

$4\cdot512+0+5\cdot8+7=2095$ and $0\cdot\frac18+6\cdot\frac1{64}=0.09375$. **2095.09375**

</details>

---

**Question 7** · PDF p. 143 · Q7

Convert $(378.93)_{10}$ to octal.

<details>
<summary><b>Show solution</b></summary>

378: remainders 2, 7, 5 → 572. Fraction: 7.44, 3.52, 4.16, 1.28 → 7341…

**Answer:** **$(572.7341\ldots)_8$**

</details>

---

**Question 8** · PDF p. 143 · Q8

Convert $(110101.101010)_2$ to octal.

<details>
<summary><b>Show solution</b></summary>

Groups of 3 from the point: 110 101 . 101 010. **$(65.52)_8$**

</details>

---

**Question 9** · PDF p. 144 · Q9

Convert $(2598.675)_{10}$ to hexadecimal.

<details>
<summary><b>Show solution</b></summary>

2598: remainders 6, 2, 10 → A26. Fraction: 10.8 (A), 12.8 (C), 12.8 (C) …

**Answer:** **$(A26.ACCC\ldots)_{16}$**

</details>

---

**Question 10** · PDF p. 145 · Q10

Convert $(2BAC)_{16}$ to binary.

<details>
<summary><b>Show solution</b></summary>

2 = 0010, B = 1011, A = 1010, C = 1100. **0010 1011 1010 1100**

</details>

---

**Question 11** · PDF p. 145 · Q11

Convert $(3A9E.B0D)_{16}$ to binary.

<details>
<summary><b>Show solution</b></summary>

**0011 1010 1001 1110 . 1011 0000 1101**

</details>

---

**Question 12** · PDF p. 145 · Q12

Convert $(001011011011)_2$ to hexadecimal.

<details>
<summary><b>Show solution</b></summary>

Groups of 4: 0010 1101 1011. **$(2DB)_{16}$**

</details>

---

**Question 13** · PDF p. 147 · Q13

What is the largest $n$-digit number in base $x$? Give its decimal value.

<details>
<summary><b>Show solution</b></summary>

Every digit is $x-1$:

$$(x-1)(1+x+\ldots+x^{n-1})$$

$$=x^n-1$$

**Answer:** **$x^n-1$.** Example: $n=3$, $x=10$ gives 999.

</details>

---

**Question 14** · PDF p. 147 · Rack Your Brain

$(617)_{10}$ is written in base 4. What is the minimum number of bits needed?

<details>
<summary><b>Show solution</b></summary>

$4^4=256\le617<1024=4^5$, so 5 base-4 digits: $(21221)_4$.

Each base-4 digit needs 2 bits: **10 bits**.

</details>

---

**Question 15** · PDF p. 147 · Q14

What is the minimum number of bits needed to represent every 32-digit decimal number in binary?

<details>
<summary><b>Show solution</b></summary>

The largest number is $10^{32}-1$. So $2^n-1\ge10^{32}-1$.

$n\ge32\log_210=32\times3.3219=106.3$. **$n=107$ bits**

</details>

---

**Question 16** · PDF p. 148 · Q15

What is the minimum number of binary digits needed to represent every 10-digit number of base 8?

<details>
<summary><b>Show solution</b></summary>

$2^n\ge8^{10}=2^{30}$. **$n=30$** (3 bits for each octal digit)

</details>

---

**Question 17** · PDF p. 148 · Q16

Find $a,b,c$ if $(11)_2+(22)_3+(33)_4+(44)_5=(abc)_6$.

<details>
<summary><b>Show solution</b></summary>

In decimal: $3+8+15+24=50$.

$50=1\cdot36+2\cdot6+2=(122)_6$. **$a=1,\ b=2,\ c=2$**

</details>

---

**Question 18** · PDF p. 149 · Q17

Find the possible values of $x$ in $(123)_5=(x8)_y$.

<details>
<summary><b>Show solution</b></summary>

$(123)_5=25+10+3=38$, and $(x8)_y=xy+8$. So $xy=30$.

A digit must be smaller than its base: $y>8$ and $x<y$.

- $(1,30)$, $(2,15)$, $(3,10)$: allowed
- $(5,6)$: $y$ is not above 8. All others have $x>y$.

**Answer:** **$x=1,\ 2$ or $3$**

</details>

---

**Question 19** · PDF p. 150 · Q18

The solutions of the quadratic equation $x^2-11x+22=0$ are $x=3$ and $x=6$. In which base are the numbers of the equation written?

<details>
<summary><b>Show solution</b></summary>

Product of the roots: $3\cdot6=18=(22)_b=2b+2$, so $b=8$.

Check with the sum: $3+6=9=(11)_8$. **Base 8**

</details>

---

**Question 20** · PDF p. 188 · Rack Your Brain

Each of these statements is true in at least one number system. Find the possible bases.

- (a) $1234+5432=6666$
- (b) $41/3=13$
- (c) $33/3=11$
- (d) $44+32+14+23=223$
- (e) $302/20=12.1$
- (f) $\sqrt{41}=5$

<details>
<summary><b>Show solution</b></summary>

- (a) No column has a carry, and the largest digit is 6: **any $r\ge7$**
- (b) $4r+1=3(r+3)$: **$r=8$**
- (c) $3r+3=3(r+1)$ is always true, the largest digit is 3: **any $r\ge4$**
- (d) $10r+13=2r^2+2r+3$, so $r^2-4r-5=0$: **$r=5$**
- (e) $3r^2+2=2r(r+2+\frac1r)=2r^2+4r+2$, so $r^2=4r$: **$r=4$**
- (f) $4r+1=25$: **$r=6$**

</details>

---

**Question 21** · PDF p. 189 · Rack Your Brain

How many bits are needed to give binary roll numbers to a class of 60 students?

Options:

- (1) 5
- (2) 6
- (3) 7
- (4) 8

<details>
<summary><b>Show solution</b></summary>

$2^5=32<60\le64=2^6$. **6 bits, option 2**

</details>

---

**Question 22** · PDF p. 189 · ISRO CS 2008

$N^2=(7601)_8$ and $N$ is a positive integer. What is $N$?

Options:

- (1) $(241)_5$
- (2) $(143)_6$
- (3) $(165)_7$
- (4) $(39)_{16}$

<details>
<summary><b>Show solution</b></summary>

$(7601)_8=7\cdot512+6\cdot64+0+1=3969=63^2$, so $N=63$.

The options are 71, 63, 96 and 57. **Option 2: $(143)_6$**

</details>

---

**Question 23** · PDF p. 171 · Rack Your Brain

A number system has the digits –3, –2, –1, 0, 1, 2, 3, written C, B, A, 0, 1, 2, 3. Write $(102)_{10}$ in this system.

<details>
<summary><b>Show solution</b></summary>

7 digits, so the base is 7. Each remainder must lie between –3 and 3:

- $102=7\cdot15-3$ → C
- $15=7\cdot2+1$ → 1
- $2$ → 2

**21C.** Check: $2\cdot49+1\cdot7-3=102$

</details>

---

### Codes and complements

**Question 24** · PDF p. 151 · Q19

Add in excess-3 code: (i) $7+2$ (ii) $7+3$

<details>
<summary><b>Show solution</b></summary>

**(i)** $1010+0101=1111$, no carry, so $-0011$: **1100** = 9

**(ii)** With two digits, $07+03$: $0011\,1010+0011\,0110=0111\,0000$. The right group had a carry (+3), the left one not (–3): **0100 0011** = 10

</details>

---

**Question 25** · PDF p. 151 · Q20

Add in excess-3 code: (a) $37+28$ (b) $247.6+359.4$

<details>
<summary><b>Show solution</b></summary>

**(a)** $0110\,1010+0101\,1011=1100\,0101$. Right group: carry, +3. Left group: no carry, –3. **1001 1000** = 65

**(b)** $0101\,0111\,1010.1001+0110\,1000\,1100.0111=1100\,0000\,0111.0000$. The three groups on the right had a carry (+3), the left one not (–3). **1001 0011 1010.0011** = 607.0

</details>

---

**Question 26** · PDF p. 153 · Q21

Convert $(1111)_2$ to Gray code.

<details>
<summary><b>Show solution</b></summary>

Keep the first bit, then XOR neighbours: $1,\ 1\oplus1=0,\ 1\oplus1=0,\ 1\oplus1=0$. **1000**

</details>

---

**Question 27** · PDF p. 153 · Example

Convert the Gray code 1010 to binary.

<details>
<summary><b>Show solution</b></summary>

$b_4=1$, $b_3=1\oplus0=1$, $b_2=1\oplus1=0$, $b_1=0\oplus0=0$. **1100**

</details>

---

**Question 28** · PDF p. 155 · Example

Find the 15's and the 16's complement of $(1234)_{16}$.

<details>
<summary><b>Show solution</b></summary>

$FFFF-1234=$ **EDCB**. Plus 1: **EDCC**

</details>

---

**Question 29** · PDF p. 155 · Q22

Find the 9's complement of $(685)_{10}$.

<details>
<summary><b>Show solution</b></summary>

$999-685=$ **314** (the 10's complement is 315)

</details>

---

**Question 30** · PDF p. 156 · Q23

Subtract with the 9's complement: (a) $97-23$ (b) $23-97$

<details>
<summary><b>Show solution</b></summary>

**(a)** $97+(99-23)=97+76=1\,73$. Carry: $73+1=$ **74**

**(b)** $23+(99-97)=23+02=25$. No carry: $-(99-25)=$ **–74**

</details>

---

**Question 31** · PDF p. 157 · Q24

Subtract with the 1's complement: (a) $1011-0101$ (b) $111-10100$

<details>
<summary><b>Show solution</b></summary>

**(a)** $1011+1010=1\,0101$. Carry: $0101+1=$ **0110** (11 – 5 = 6)

**(b)** Equal length: $00111+01011=10010$. No carry: 1's complement with a minus sign: **–01101** (7 – 20 = –13)

</details>

---

**Question 32** · PDF p. 158 · Q25

Calculate $(212)_3-(121)_3$ with the 2's complement of base 3 (the diminished radix complement).

<details>
<summary><b>Show solution</b></summary>

$222-121=101$. $212+101=1\,020$. Carry: $020+1=$ **$(021)_3$** (23 – 16 = 7)

</details>

---

**Question 33** · PDF p. 159 · Q26

Calculate $0101-1011$ with the 2's complement.

<details>
<summary><b>Show solution</b></summary>

2's complement of 1011 is 0101. $0101+0101=1010$. No carry: 2's complement of 1010 with a minus sign: **–0110** (5 – 11 = –6)

</details>

---

**Question 34** · PDF p. 159 · Q27

Calculate $(212)_3-(121)_3$ with the 3's complement.

<details>
<summary><b>Show solution</b></summary>

$222-121+1=102$. $212+102=1\,021$. Drop the carry: **$(021)_3$** = 7

</details>

---

### Signed numbers and overflow

**Question 35** · PDF p. 165 · Q28

What is the minimum number of bits needed to store 15 in 2's complement?

<details>
<summary><b>Show solution</b></summary>

$2^{n-1}-1\ge15$, so $n\ge5$. **5 bits** (01111)

</details>

---

**Question 36** · PDF p. 166 · Q29

What is the minimum number of bits needed to store –30 in 2's complement?

<details>
<summary><b>Show solution</b></summary>

$-2^{n-1}\le-30$, so $2^{n-1}\ge30$ and $n\ge6$. **6 bits** (100010)

</details>

---

**Question 37** · PDF p. 168 · Rack Your Brain

A machine uses 2's complement. What is the decimal value of $(FFF3)_{16}$?

<details>
<summary><b>Show solution</b></summary>

The MSB is 1, so the number is negative. Invert and add 1: $000C+1=000D=13$. **–13**

</details>

---

**Question 38** · PDF p. 168 · GATE CSE 2013

What is the smallest integer that an 8-bit number in 2's complement can represent?

Options:

- (1) –256
- (2) –128
- (3) –127
- (4) 0

<details>
<summary><b>Show solution</b></summary>

The range is $-2^{n-1}$ to $2^{n-1}-1$. For $n=8$: –128 to 127. **Option 2: –128**

</details>

---

**Question 39** · PDF p. 168 · GATE CSE 2010

$P$ is a 16-bit signed integer with the 2's complement representation $(F87B)_{16}$. What is the 2's complement representation of $8\times P$?

Options:

- (1) $(C3D8)_{16}$
- (2) $(187B)_{16}$
- (3) $(F878)_{16}$
- (4) $(987B)_{16}$

<details>
<summary><b>Show solution</b></summary>

$8P$ is a left shift by 3:

- $P=1111\,1000\,0111\,1011$
- $8P=1100\,0011\,1101\,1000$

The bits that go out on the left are copies of the sign, so there is no overflow. **Option 1: $(C3D8)_{16}$**

</details>

---

**Question 40** · PDF p. 169 · GATE CSE 2008

$r$ is the base of a number system. Which values of $r$ satisfy $\sqrt{(121)_r}=(11)_r$?

Options:

- (1) decimal 10
- (2) decimal 11
- (3) decimal 10 and 11
- (4) any value > 2

<details>
<summary><b>Show solution</b></summary>

$(121)_r=r^2+2r+1=(r+1)^2$ and $(11)_r=r+1$. This is always true. The digit 2 needs $r>2$. **Option 4**

</details>

---

**Question 41** · PDF p. 169 · Rack Your Brain

The 2's complement number $N=P_3P_2P_1P_0$ is changed to $P_3P_3P_3P_2P_1P_0\,1$. Which operation was done on $N$?

Options:

- (1) $2N+1$
- (2) $2N$
- (3) $N+1$
- (4) $3N+1$

<details>
<summary><b>Show solution</b></summary>

- The extra $P_3$ on the left are sign extension: no change.
- One place to the left with a 1 on the right: $2N+1$.

**Option 1.** Example: $N=1101=-3$ becomes $1111011=-5=2(-3)+1$

</details>

---

**Question 42** · PDF p. 172 · GATE CSE 2008

Two 8-bit numbers $A_7\ldots A_0$ and $B_7\ldots B_0$ in 2's complement are added with a ripple carry adder. The sum bits are $S_7\ldots S_0$ and the carry bits $C_7\ldots C_0$. When has an overflow occurred?

- (1) The carry bit $C_7$ is 1
- (2) All carry bits $C_7\ldots C_0$ are 1
- (3) $A_7B_7\bar{S_7}+\bar{A_7}\bar{B_7}S_7$ is 1
- (4) $A_0B_0\bar{S_0}+\bar{A_0}\bar{B_0}S_0$ is 1

<details>
<summary><b>Show solution</b></summary>

Overflow: both numbers have the same sign, and the sum has the other one. The signs are the bits with index 7.

**Option 3.** A carry out alone (option 1) is normal, for example in $-1+1$.

</details>

---

### Arithmetic

**Question 43** · PDF p. 172 · Q30

Add the binary numbers $1101.101$ and $111.011$.

<details>
<summary><b>Show solution</b></summary>

$13.625+7.375=21$. **10101.000** (all columns are shown in section 13)

</details>

---

**Question 44** · PDF p. 173 · Q31

Subtract $111.111$ from $1010.010$.

<details>
<summary><b>Show solution</b></summary>

$10.25-7.875=2.375$. **0010.011**

</details>

---

**Question 45** · PDF p. 174 · Example

Multiply $1110\times1010$.

<details>
<summary><b>Show solution</b></summary>

Partial products: 0000, 1110, 0000, 1110, each one place further left. **10001100** ($14\times10=140$)

</details>

---

**Question 46** · PDF p. 175 · Example

Multiply $5\times6$ in 4-bit binary with the partial sum method.

<details>
<summary><b>Show solution</b></summary>

$0101\times0110$: $0000+01010+010100=$ **011110** = 30

</details>

---

**Question 47** · PDF p. 179 · Example

Give the Booth recoding of the multiplier 011110111. How many additions and subtractions does it need?

<details>
<summary><b>Show solution</b></summary>

Write a 0 on the right and use $d_i=q_{i-1}-q_i$: **+1 0 0 0 –1 +1 0 0 –1**

Value: $256-16+8-1=247$. **2 additions, 2 subtractions**

</details>

---

**Question 48** · PDF p. 179 · Example

Give the Booth recoding of the multiplier 01111100 and the number of operations.

<details>
<summary><b>Show solution</b></summary>

**+1 0 0 0 0 –1 0 0**, value $128-4=124$. **1 addition, 1 subtraction**

</details>

---

**Question 49** · PDF p. 180 · Example

Give the Booth recoding of –57.

<details>
<summary><b>Show solution</b></summary>

–57 in 7 bits is 1000111. Recoded: **–1 0 0 +1 0 0 –1**

Value: $-64+8-1=-57$. 1 addition, 2 subtractions. In 8 bits (11000111): 0 –1 0 0 +1 0 0 –1.

</details>

---

**Question 50** · PDF p. 180 · Example

For which multiplier does Booth's algorithm work best?

Options:

- (1) 00011111
- (2) 10101010
- (3) 11110111
- (4) 01110111

<details>
<summary><b>Show solution</b></summary>

Count additions + subtractions:

- (1) one full block: 1 + 1 = 2
- (2) three full blocks, one partial: 3 + 4 = 7
- (3) one full, one partial: 1 + 2 = 3
- (4) two full blocks: 2 + 2 = 4

**Option 1**

</details>

---

**Question 51** · PDF p. 183 · Example

Multiply $(-5)\times(-4)$ with Booth's algorithm in 4 bits.

<details>
<summary><b>Show solution</b></summary>

$M=1011$, $-M=0101$, $Q=1100$. Steps: shift, shift, $A-M$ and shift, shift. $AQ=0001\,0100=$ **+20**. The full table is in section 15.

</details>

---

**Question 52** · PDF p. 184 · Example

Multiply $(-5)\times4$ with Booth's algorithm in 4 bits.

<details>
<summary><b>Show solution</b></summary>

$M=1011$, $-M=0101$, $Q=0100$. Steps: shift, shift, $A-M$ and shift, $A+M$ and shift. $AQ=1110\,1100=$ **–20**. The full table is in section 15.

</details>

---

**Question 53** · PDF p. 185 · GATE IT 2008

Two numbers are multiplied with Booth's algorithm.

- Multiplicand: 0101 1010 1110 1110
- Multiplier: 0111 0111 1011 1101

How many additions and subtractions are needed?

Options:

- (1) 6
- (2) 8
- (3) 10
- (4) 12

<details>
<summary><b>Show solution</b></summary>

Only the **multiplier** matters. Its blocks of 1s: 111, 1111, 1111, 1. All four are full blocks (each has a 0 on its left).

4 subtractions + 4 additions. **Option 2: 8**

</details>

---

**Question 54** · PDF p. 185 · Q32

Add in octal: (a) $25+13$ (b) $27.5+74.4$

<details>
<summary><b>Show solution</b></summary>

**(a)** $5+3=8=(10)_8$: 0, carry 1. $2+1+1=4$. **$(40)_8$**

**(b)** $5+4=9=(11)_8$: 1, carry 1. $7+4+1=12=(14)_8$: 4, carry 1. $2+7+1=10=(12)_8$. **$(124.1)_8$**

</details>

---

**Question 55** · PDF p. 186 · Q33

Subtract in octal with the 8-bit 2's complement: (a) $66-45$ (b) $25-73$

<details>
<summary><b>Show solution</b></summary>

**(a)** $00110110+11011011=1\,00010001$. Drop the carry: **$(21)_8$**

**(b)** $00010101+11000101=11011010$. No carry, so negative: 2's complement $00100110$: **$-(46)_8$** (21 – 59 = –38). The PDF prints –48, which is wrong.

</details>

---

**Question 56** · PDF p. 187 · Q34

Add $(6E)_{16}+(C5)_{16}$.

<details>
<summary><b>Show solution</b></summary>

$14+5=19=(13)_{16}$: 3, carry 1. $6+12+1=19$: 13. **$(133)_{16}$**

</details>

---

**Question 57** · PDF p. 187 · Q35

Calculate $(C4)_{16}-(7B)_{16}$ with the 2's complement.

<details>
<summary><b>Show solution</b></summary>

$1100\,0100+1000\,0101=1\,0100\,1001$. Drop the carry: **$(49)_{16}$** (196 – 123 = 73)

</details>

---

**Question 58** · PDF p. 187 · Q36

Calculate $(3A)_{16}-(5D)_{16}$ with the 2's complement.

<details>
<summary><b>Show solution</b></summary>

$0011\,1010+1010\,0011=1101\,1101$. No carry, so negative: 2's complement $0010\,0011$. **$-(23)_{16}$** (58 – 93 = –35)

</details>

---

**Question 59** · PDF p. 187 · Q37

Convert to decimal and then to binary: (a) $(4433)_5$ (b) $(1199)_{12}$ (c) $(5654)_7$

<details>
<summary><b>Show solution</b></summary>

- (a) $500+100+15+3=$ **618** = **1001101010**
- (b) $1728+144+108+9=$ **1989** = **11111000101**
- (c) $1715+294+35+4=$ **2048** = **100000000000**

</details>

---

**Question 60** · PDF p. 189 · Q38

Add in 8421 (BCD) code: (a) $25+13$ (b) $679.6+536.8$

<details>
<summary><b>Show solution</b></summary>

**(a)** $0010\,0101+0001\,0011=$ **0011 1000** = 38, no correction

**(b)** The group sums are $1011\,1010\,1111.1110$, all illegal. Add 0110 to each group with the carries: **0001 0010 0001 0110.0100** = 1216.4

</details>

---

### Floating point

**Question 61** · PDF p. 191 · Example

Write 4.5 in the form sign, mantissa, exponent with an explicitly normalized mantissa.

<details>
<summary><b>Show solution</b></summary>

$4.5=(100.1)_2=0.1001\times2^3$. Sign 0, mantissa 1001, exponent 11.

</details>

---

**Question 62** · PDF p. 193 · Example

Store $+0.101\times2^{-2}$ in an explicit format with a 5-bit exponent (excess 16) and a 4-bit mantissa.

<details>
<summary><b>Show solution</b></summary>

$E=-2+16=14=01110$. The mantissa is 1010. **0 | 01110 | 1010**

</details>

---

**Question 63** · PDF p. 193 · Example

Store $(100.111)_2$ in an implicit format with a 4-bit exponent (excess 8) and a 5-bit mantissa.

<details>
<summary><b>Show solution</b></summary>

$100.111=1.00111\times2^2$. $E=2+8=10=1010$, and the 1 before the point is not stored. **0 | 1010 | 00111**

</details>

---

**Question 64** · PDF p. 194 · Q39

A system stores floating-point numbers in 32-bit registers: 1 sign bit, 8 exponent bits in excess-128 form and 23 mantissa bits. The mantissa is implicitly normalized and the base is 2. What is the hexadecimal pattern of $(127.5)_{10}$?

<details>
<summary><b>Show solution</b></summary>

- $127.5=(1111111.1)_2=1.1111111\times2^6$
- $S=0$, $E=6+128=134=10000110$, $M=1111111\,00\ldots0$

Pattern: $0100\,0011\,0111\,1111\,0000\ldots$ **= 0x437F0000**

The PDF prints 0x37FF0000, because one exponent bit is wrong there.

</details>

---

**Question 65** · PDF p. 194 · Rack Your Brain

What is the difference between the smallest and the second smallest positive number of this format?

<svg viewBox="0 0 300 62" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="10" y="8" width="50" height="30" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="35.0" y="28.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">S</text><text x="35.0" y="54" font-size="11" text-anchor="middle" fill="#111">1 bit</text><rect x="60" y="8" width="100" height="30" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="110.0" y="28.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">E</text><text x="110.0" y="54" font-size="11" text-anchor="middle" fill="#111">7 bits</text><rect x="160" y="8" width="130" height="30" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="225.0" y="28.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">M</text><text x="225.0" y="54" font-size="11" text-anchor="middle" fill="#111">8 bits</text></svg>

<details>
<summary><b>Show solution</b></summary>

The PDF gives no bias. With the rule of this chapter (excess $2^{7-1}=64$, implicit, no special patterns):

- smallest: $E=0$, $M=0$: $1.0\times2^{-64}$
- second smallest: $M=00000001$: $(1+2^{-8})\times2^{-64}$

**Difference: $2^{-8}\cdot2^{-64}=2^{-72}$**

With IEEE rules (bias 63, denormal numbers) it would be $2^{-8}\cdot2^{-62}=2^{-70}$.

</details>

---

**Question 66** · PDF p. 196 · Q40

$A$ is the smallest positive normalized number and $B$ the largest positive denormalized ("fractional") number in IEEE single precision. Find $A-B$.

<details>
<summary><b>Show solution</b></summary>

- $A$: $E=1$, $M=0$: $1.0\times2^{1-127}=2^{-126}$
- $B$: $E=0$, $M$ all ones: $0.11\ldots1\times2^{-126}=(1-2^{-23})\,2^{-126}$

**Answer:** **$A-B=2^{-23}\cdot2^{-126}=2^{-149}$**

</details>

---

**Question 67** · PDF p. 198 · GATE CSE 2017 Set 2

A number is given in the 32-bit IEEE 754 single precision format:

`0011 1110 0110 1101 0000 0000 0000 0000`

Which decimal value is closest to it?

Options:

- (a) $1.45\times10^1$
- (b) $1.45\times10^{-1}$
- (c) $2.27\times10^{-1}$
- (d) $2.27\times10^1$

<details>
<summary><b>Show solution</b></summary>

- $S=0$, $E=01111100=124$, so the exponent is $124-127=-3$
- $1.M=1.1101101_2=1.8515625$

$1.8515625\times2^{-3}=0.2314\ldots$ **Option (c)**

</details>

---

## 22. Common mistakes

> [!WARNING]
> - Grouping bits from the wrong side of the point, or filling zeros on the wrong side.
> - Reading division remainders from top to bottom. The first remainder is the **LSB**.
> - "Carry = overflow" for signed numbers.
> - "2's complement **of** x" (an operation) is not the same as "x **in** 2's complement" (a representation). +5 in 2's complement is just 0101.
> - BCD: adding 6 only for illegal codes and forgetting groups that produced a **carry**.
> - Excess-3: correcting only some groups. **Every** group gets +3 or –3.
> - Gray to binary: XOR with the Gray bit before instead of the **binary** bit before.
> - Booth: forgetting the 0 on the right of the LSB, or counting an addition for a block that reaches the MSB.
> - Bias: $2^{n-1}-1$ in IEEE (127), $2^{n-1}$ in "excess-$2^{n-1}$" questions (128).
> - Using a hidden 1 or exponent –127 for denormal numbers.

## 23. How GATE asks it

> [!IMPORTANT]
> Verified previous year questions and what they test:
>
> | Paper | Idea |
> |---|---|
> | GATE CSE 2002 | When 2's complement addition overflows |
> | GATE IT 2005 | Booth recoding of –57 |
> | GATE CSE 2008 | Base with √121 = 11; overflow expression |
> | GATE IT 2008 | Number of Booth operations |
> | GATE CSE 2010 | 8P for a hexadecimal P |
> | GATE CSE 2012 | IEEE fields of 0.5 |
> | GATE CSE 2013 | Smallest 8-bit 2's complement integer |
> | GATE CSE 2017 Set 2 | Decimal value of an IEEE pattern |
> | GATE CSE 2019 | –28 in 16-bit 2's complement |
> | GATE CSE 2021 Set 1 | Base 3 to hexadecimal |
> | GATE CSE 2021 Set 2 | Binary fraction to decimal; IEEE value of a pattern; smallest normal number |
> | GATE CSE 2024 Set 1 | 5-bit signed integers |
> | GATE CSE 2024 Set 2 | Largest of several IEEE numbers |

Fast methods:

- **Compare IEEE numbers:** same positive sign → compare the bit patterns as integers. For negative numbers the order is reversed.
- **2's complement to decimal:** MSB 1 → unsigned value $-\,2^n$.
- **Booth count:** number of places where neighbouring bits differ, with a 0 added on the right.
- **Unknown base:** the largest digit gives the smallest possible base. Check it at the end.

## Summary

- To decimal: weights. From decimal: divide (integer), multiply (fraction).
- Octal 3 bits, hexadecimal 4 bits, grouped from the point.
- BCD: +6 for illegal or carry. Excess-3: +3 with carry, –3 without.
- Gray: neighbours differ in one bit; $G_i=b_{i+1}\oplus b_i$.
- Complements: $(b^n-1)-x$ and $b^n-x$.
- 2's complement range $-2^{n-1}$ to $2^{n-1}-1$, one zero; the other two forms have two zeros.
- Signed overflow: $C_{in}\oplus C_{out}$. Unsigned: $C_{out}$.
- Booth: 10 → subtract, 01 → add, 00 and 11 → only shift.
- Implicit normalization $1.M$ hides one bit. IEEE bias 127 and 1023.
- Single 1 + 8 + 23, double 1 + 11 + 52 (sign, exponent, mantissa).
- $E=0$: zero or denormal. $E$ all ones: ∞ or NaN.
