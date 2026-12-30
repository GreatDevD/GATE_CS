---
title: Digital Logic Previous Year Questions
---

149 questions from the GATE CSE papers of 2007 to 2026 (all sets), copied from the original papers. Tap a year to open its questions. Each question shows its topic. Solutions are not added yet.

> [!NOTE]
> If you want to use the 2025 and 2026 papers as full mocks, do not open those two years until then.

## Questions by year

<details>
<summary><b>2026</b> · 10 questions</summary>

### 1. GATE CSE 2026 Set 1 · Q21

**Topic:** Boolean Algebra (02.01)  
*MSQ, 1 mark*

Consider the following Boolean expression of a function $F$:

$$F(P,Q)=(\overline{P}+Q)\oplus(\overline{P}Q)$$

Which of the following expressions is/are equivalent to $F$?

- **(A)** $\overline{P\oplus Q}$
- **(B)** $P\oplus Q$
- **(C)** $\overline{P}\oplus Q$
- **(D)** $\overline{P}\oplus\overline{Q}$

### 2. GATE CSE 2026 Set 1 · Q22

**Topic:** Number Representation and Arithmetic (02.05)  
*MSQ, 1 mark*

Consider the 8-bit signed integers $X, Y$ and $Z$ represented using the sign-magnitude form. The binary representations of $X$ and $Y$ are as follows:

$X$: 10110100

$Y$: 01001100

Which of the following operations to compute $Z$ result(s) in an arithmetic overflow?

- **(A)** $Z=X+Y$
- **(B)** $Z=X-Y$
- **(C)** $Z=-X+Y$
- **(D)** $Z=-X-Y$

### 3. GATE CSE 2026 Set 1 · Q36

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider the real valued variables $X$, $Y$ and $Z$ represented using the IEEE 754 single-precision floating-point format. The binary representations of $X$ and $Y$ in hexadecimal notation are as follows:

$X$: 35C00000

$Y$: 34A00000

Let $Z=X+Y$.

Which one of the following is the binary representation of $Z$, in hexadecimal notation?

- **(A)** 35C80000
- **(B)** 35CC0000
- **(C)** 35E80000
- **(D)** 35EC0000

### 4. GATE CSE 2026 Set 1 · Q37

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Consider a 2-bit saturating up/down counter that performs the saturating up count when the input $P$ is 0, and the saturating down count when $P$ is 1. The Next State table of the counter is as shown. The counter is built as a synchronous sequential circuit using D flip-flops.

<table>
<thead>
<tr><th>Input</th><th colspan="2">Current State</th><th colspan="2">Next State</th></tr>
<tr><th><i>P</i></th><th><i>Q</i><sub>1</sub></th><th><i>Q</i><sub>0</sub></th><th><i>Q</i><sub>1</sub><sup>+</sup></th><th><i>Q</i><sub>0</sub><sup>+</sup></th></tr>
</thead>
<tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
</tbody>
</table>

Which one of the following options corresponds to the expressions for the inputs of the D flip-flops, $D_1$ and $D_0$?

- **(A)** $D_1=PQ_1+\overline{P}Q_0+Q_1Q_0$<br>$D_0=PQ_0+\overline{P}Q_1+Q_1\overline{Q_0}$
- **(B)** $D_1=\overline{P}Q_1+\overline{P}Q_0+Q_1Q_0$<br>$D_0=\overline{P}\,\overline{Q_0}+\overline{P}Q_1+Q_1\overline{Q_0}$
- **(C)** $D_1=\overline{P}\,\overline{Q_1}+\overline{P}Q_0+Q_1Q_0$<br>$D_0=\overline{P}Q_0+\overline{P}Q_1+Q_1\overline{Q_0}$
- **(D)** $D_1=P\overline{Q_1}+\overline{P}Q_0+Q_1Q_0$<br>$D_0=P\overline{Q_0}+\overline{P}Q_1+Q_1\overline{Q_0}$

### 5. GATE CSE 2026 Set 1 · Q48

**Topic:** Minimization (02.02)  
*MSQ, 2 marks*

Consider a Boolean function $F$ with the following minterm expression:

$F(P,Q,R,S)=\sum m(1,2,3,4,5,7,10,12,13,14)$

Which of the following options is/are the minimal sum-of-products expression(s) of $F$?

- **(A)** $\overline{P}S+Q\overline{R}+\overline{P}\,\overline{Q}R+\overline{Q}R\overline{S}$
- **(B)** $\overline{P}S+Q\overline{R}+\overline{P}\,\overline{Q}R+PR\overline{S}$
- **(C)** $\overline{P}S+Q\overline{R}+PQ\overline{S}+PR\overline{S}$
- **(D)** $\overline{P}S+Q\overline{R}+PQ\overline{S}+\overline{Q}R\overline{S}$

### 6. GATE CSE 2026 Set 2 · Q16

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Which one of the following options is **not** a property of Boolean Algebra?

*Note*: $+$ is OR operation, $.$ is AND operation, and $'$ is NOT operation

- **(A)** $a+b=b+a$
- **(B)** $a\,.\,a'=1$
- **(C)** $a+a'=1$
- **(D)** $a\,.\,b=b\,.\,a$

### 7. GATE CSE 2026 Set 2 · Q28

**Topic:** Number Representation and Arithmetic (02.05)  
*MSQ, 1 mark*

In a system, numbers are represented using 4-bit two's complement form. Consider four numbers $N1=1011$, $N2=1101$, $N3=1010$ and $N4=1001$ in the system. Which of the following operations will result in arithmetic overflow?

- **(A)** $N1+N2$
- **(B)** $N2+N3$
- **(C)** $N3-N4$
- **(D)** $N1+N4$

### 8. GATE CSE 2026 Set 2 · Q34

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

The 32-bit IEEE 754 single precision representation of a number is 0xC2710000. The number in decimal representation is \_\_\_\_\_\_. (*rounded off to two decimal places*)

### 9. GATE CSE 2026 Set 2 · Q40

**Topic:** Minimization (02.02)  
*MCQ, 2 marks*

Consider the following 4-variable Boolean function

$F(A,B,C,D)=\Sigma m(0,1,2,3,8,9,10,11)$

Consider $A$ as MSB, $D$ as LSB. Which one of the following options represents the minimal sum of products form for the above function?

*Note*: $+$ is OR operation, $.$ is AND operation, $'$ is NOT operation

- **(A)** $A'+B'+C'+D'$
- **(B)** $B'$
- **(C)** $A'.B'+A\,.\,B$
- **(D)** $A'$

### 10. GATE CSE 2026 Set 2 · Q59

**Topic:** Combinational Circuits (02.03)  
*NAT, 2 marks*

Consider the digital circuit shown below with two input lines A and B, two select lines S0 and S1, and an output line Y. The blocks Q and M represent active high 2:4 decoder and 4-to-1 multiplexer, respectively. Out of 16 possible input combinations, the number of combinations that produce Y=1 is \_\_\_\_\_\_. (*answer in integer*)

*Note:* One input combination is an instance of [A B S1 S0].

<svg viewBox="0 0 360 175" width="360" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="70" y="45" width="66" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><rect x="225" y="45" width="66" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="94" y="102" font-size="14" text-anchor="middle" fill="#111">Q</text><text x="258" y="100" font-size="14" text-anchor="middle" fill="#111">M</text><path d="M26 68 L70 68" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 68 L64.0 64.8 L64.0 71.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="16" y="72" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M26 125 L70 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 125 L64.0 121.8 L64.0 128.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="16" y="129" font-size="13" text-anchor="middle" fill="#111">B</text><text x="122" y="65" font-size="12" text-anchor="middle" fill="#111">D0</text><text x="234" y="65" font-size="12" text-anchor="middle" fill="#111">0</text><text x="122" y="89" font-size="12" text-anchor="middle" fill="#111">D1</text><text x="234" y="89" font-size="12" text-anchor="middle" fill="#111">1</text><text x="122" y="114" font-size="12" text-anchor="middle" fill="#111">D2</text><text x="234" y="114" font-size="12" text-anchor="middle" fill="#111">2</text><text x="122" y="138" font-size="12" text-anchor="middle" fill="#111">D3</text><text x="234" y="138" font-size="12" text-anchor="middle" fill="#111">3</text><path d="M136 61 L225 61" fill="none" stroke="#111" stroke-width="1.6"/><path d="M225 61 L219.0 57.8 L219.0 64.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M136 134 L225 134" fill="none" stroke="#111" stroke-width="1.6"/><path d="M225 134 L219.0 130.8 L219.0 137.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M182 85 L225 85" fill="none" stroke="#111" stroke-width="1.6"/><path d="M225 85 L219.0 81.8 L219.0 88.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="173" y="89" font-size="13" text-anchor="middle" fill="#111">0</text><path d="M182 110 L225 110" fill="none" stroke="#111" stroke-width="1.6"/><path d="M225 110 L219.0 106.8 L219.0 113.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="173" y="114" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M237 24 L237 45" fill="none" stroke="#111" stroke-width="1.6"/><path d="M237 45 L233.8 39.0 L240.2 39.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="237" y="17" font-size="12" text-anchor="middle" fill="#111">S1</text><path d="M278 24 L278 45" fill="none" stroke="#111" stroke-width="1.6"/><path d="M278 45 L274.8 39.0 L281.2 39.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="278" y="17" font-size="12" text-anchor="middle" fill="#111">S0</text><path d="M291 98 L334 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M334 98 L328.0 94.8 L328.0 101.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="346" y="102" font-size="13" text-anchor="middle" fill="#111">Y</text></svg>

</details>

<details>
<summary><b>2025</b> · 11 questions</summary>

### 1. GATE CSE 2025 Set 1 · Q24

**Topic:** Boolean Algebra (02.01)  
*MSQ, 1 mark*

Let $X$ be a 3-variable Boolean function that produces output as '1' when at least two of the input variables are '1'. Which of the following statement(s) is/are CORRECT, where $a,b,c,d,e$ are Boolean variables?

- **(A)** $X(a,b,X(c,d,e))=X(X(a,b,c),d,e)$
- **(B)** $X(a,b,X(a,b,c))=X(a,b,c)$
- **(C)** $X(a,b,X(a,c,d))=(X(a,b,a)$ AND $X(c,d,c))$
- **(D)** $X(a,b,c)=X(a,X(a,b,c),X(a,c,c))$

### 2. GATE CSE 2025 Set 1 · Q25

**Topic:** Number Representation and Arithmetic (02.05)  
*MSQ, 1 mark*

The number $-6$ can be represented as 1010 in 4-bit 2's complement representation. Which of the following is/are CORRECT 2's complement representation(s) of $-6$?

- **(A)** 1000 1010 in 8-bits
- **(B)** 1111 1010 in 8-bits
- **(C)** 1000 0000 0000 1010 in 16-bits
- **(D)** 1111 1111 1111 1010 in 16-bits

### 3. GATE CSE 2025 Set 1 · Q42

**Topic:** Minimization (02.02)  
*MCQ, 2 marks*

Consider the following four variable Boolean function in sum-of-product form

$F(b_3,b_2,b_1,b_0)=\sum(0,2,4,8,10,11,12)$.

where the value of the function is computed by considering $b_3b_2b_1b_0$ as a 4-bit binary number, where $b_3$ denotes the most significant bit and $b_0$ denotes the least significant bit. Note that there are no don't care terms. Which ONE of the following options is the CORRECT minimized Boolean expression for $F$?

- **(A)** $\bar b_1\bar b_0+\bar b_2\bar b_0+b_1\bar b_2b_3$
- **(B)** $\bar b_1\bar b_0+\bar b_2\bar b_0$
- **(C)** $\bar b_2\bar b_0+b_1b_2b_3$
- **(D)** $\bar b_0\bar b_2+\bar b_3$

### 4. GATE CSE 2025 Set 1 · Q59

**Topic:** Sequential Circuits (02.04)  
*NAT, 2 marks*

Consider a finite state machine (FSM) with one input $X$ and one output $f$, represented by the given state transition table. The minimum number of states required to realize this FSM is \_\_\_\_\_\_. (Answer in integer)

<table>
<thead>
<tr><th>Present state</th><th colspan="2">Next state</th><th colspan="2">Output <i>f</i></th></tr>
<tr><th></th><th><i>X</i> = 0</th><th><i>X</i> = 1</th><th><i>X</i> = 0</th><th><i>X</i> = 1</th></tr>
</thead>
<tbody>
<tr><td>A</td><td>F</td><td>B</td><td>0</td><td>0</td></tr>
<tr><td>B</td><td>D</td><td>C</td><td>0</td><td>0</td></tr>
<tr><td>C</td><td>F</td><td>E</td><td>0</td><td>0</td></tr>
<tr><td>D</td><td>G</td><td>A</td><td>1</td><td>0</td></tr>
<tr><td>E</td><td>D</td><td>C</td><td>0</td><td>0</td></tr>
<tr><td>F</td><td>F</td><td>B</td><td>1</td><td>1</td></tr>
<tr><td>G</td><td>G</td><td>H</td><td>0</td><td>1</td></tr>
<tr><td>H</td><td>G</td><td>A</td><td>1</td><td>0</td></tr>
</tbody>
</table>

### 5. GATE CSE 2025 Set 1 · Q60

**Topic:** Sequential Circuits (02.04)  
*NAT, 2 marks*

Consider the given sequential circuit designed using D-Flip-flops. The circuit is initialized with some value (initial state). The number of distinct states the circuit will go through before returning back to the initial state is \_\_\_\_\_\_. (Answer in integer)

<svg viewBox="0 0 385 220" width="385" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="55" y="58" width="48" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="67" y="112" font-size="12" text-anchor="middle" fill="#111">D0</text><text x="92" y="84" font-size="12" text-anchor="middle" fill="#111">Q₀</text><text x="93" y="138" font-size="12" text-anchor="middle" fill="#111">Q₀</text><path d="M86.0 126.5 L100.0 126.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M65 162 L78 134 L91 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M78 162 L78 200" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 80 L140 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 134 L121 134" fill="none" stroke="#111" stroke-width="1.6"/><rect x="140" y="58" width="48" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="112" font-size="12" text-anchor="middle" fill="#111">D1</text><text x="177" y="84" font-size="12" text-anchor="middle" fill="#111">Q₁</text><text x="178" y="138" font-size="12" text-anchor="middle" fill="#111">Q₁</text><path d="M171.0 126.5 L185.0 126.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M150 162 L163 134 L176 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M163 162 L163 200" fill="none" stroke="#111" stroke-width="1.6"/><path d="M188 80 L225 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M188 134 L206 134" fill="none" stroke="#111" stroke-width="1.6"/><rect x="225" y="58" width="48" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="237" y="112" font-size="12" text-anchor="middle" fill="#111">D2</text><text x="262" y="84" font-size="12" text-anchor="middle" fill="#111">Q₂</text><text x="263" y="138" font-size="12" text-anchor="middle" fill="#111">Q₂</text><path d="M256.0 126.5 L270.0 126.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M235 162 L248 134 L261 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M248 162 L248 200" fill="none" stroke="#111" stroke-width="1.6"/><path d="M273 80 L305 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M273 134 L291 134" fill="none" stroke="#111" stroke-width="1.6"/><rect x="305" y="58" width="48" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="317" y="112" font-size="12" text-anchor="middle" fill="#111">D3</text><text x="342" y="84" font-size="12" text-anchor="middle" fill="#111">Q₃</text><text x="343" y="138" font-size="12" text-anchor="middle" fill="#111">Q₃</text><path d="M336.0 126.5 L350.0 126.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M315 162 L328 134 L341 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M328 162 L328 200" fill="none" stroke="#111" stroke-width="1.6"/><path d="M353 80 L370 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M353 134 L378 134 L378 14 L30 14 L30 80 L55 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 200 L328 200" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="192" font-size="12" text-anchor="middle" fill="#111">CLK</text></svg>

### 6. GATE CSE 2025 Set 2 · Q31

**Topic:** Combinational Circuits (02.03)  
*MSQ, 1 mark*

Consider the following logic circuit diagram.

<svg viewBox="0 0 340 200" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="18" y="26" font-size="14" text-anchor="middle" fill="#111">Y</text><text x="18" y="66" font-size="14" text-anchor="middle" fill="#111">X</text><path d="M10 32 L150 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 48 L150 48" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="32" r="3.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="110" cy="48" r="3.4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M150 25 H168 A15 15 0 0 1 168 55 H150 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="186.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M190.2 40 L215 40 L215 86 L243 86" fill="none" stroke="#111" stroke-width="1.6"/><path d="M110 48 L110 142 L150 142" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="110" cy="96" r="3.4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M110 96 L150 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 86 L168 96 L150 106 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="171.6" cy="96" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M175.2 96 L248 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 32 L40 158 L70 158" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 148 L88 158 L70 168 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="91.6" cy="158" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M95.2 158 L150 158" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 135 H168 A15 15 0 0 1 168 165 H150 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M183 150 L215 150 L215 106 L243 106" fill="none" stroke="#111" stroke-width="1.6"/><path d="M238 76 Q268 76 284 96 Q268 116 238 116 Q252 96 238 76 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M284 96 L315 96" fill="none" stroke="#111" stroke-width="1.6"/><text x="306" y="88" font-size="14" text-anchor="middle" fill="#111">F</text></svg>

Which is/are the CORRECT option(s) for the output function $F$?

- **(A)** $\overline{XY}$
- **(B)** $\overline{X}+\overline{Y}+X\overline{Y}$
- **(C)** $\overline{XY}+\overline{X}+X\overline{Y}$
- **(D)** $X+\overline{Y}$

### 7. GATE CSE 2025 Set 2 · Q32

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

The following two signed 2's complement numbers (multiplicand M and multiplier Q) are being multiplied using Booth's algorithm:

M: 1100 1101 1110 1101 and Q: 1010 0100 1010 1010

The total number of addition and subtraction operations to be performed is \_\_\_\_\_\_. (Answer in integer)

### 8. GATE CSE 2025 Set 2 · Q34

**Topic:** Sequential Circuits (02.04)  
*NAT, 1 mark*

In a 4-bit ripple counter, if the period of the waveform at the last flip-flop is 64 microseconds, then the frequency of the ripple counter in kHz is \_\_\_\_\_\_. (Answer in integer)

### 9. GATE CSE 2025 Set 2 · Q43

**Topic:** Minimization (02.02)  
*MSQ, 2 marks*

Given the following Karnaugh Map for a Boolean function $F(w,x,y,z)$:

<svg viewBox="0 0 254 196" width="254" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M24 16 L58 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="52" y="26" font-size="13" text-anchor="middle" fill="#111">yz</text><text x="24" y="44" font-size="13" text-anchor="middle" fill="#111">wx</text><rect x="58" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="58" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="106" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="58" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="140" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="58" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="174" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="104" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="72" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="104" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="106" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="104" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="140" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="104" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="174" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="150" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="72" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="150" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="106" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="150" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="140" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="150" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="174" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="196" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="196" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="106" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="196" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="140" font-size="14" text-anchor="middle" fill="#111">0</text><rect x="196" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="174" font-size="14" text-anchor="middle" fill="#111">1</text></svg>

Which one or more of the following Boolean expression(s) represent(s) $F$?

- **(A)** $\bar w\bar x\bar y\bar z+w\bar x\bar y\bar z+\bar w\bar xy\bar z+w\bar xy\bar z+xz$
- **(B)** $\bar w\bar x\bar y\bar z+\bar w\bar xy\bar z+w\bar xyz+xz$
- **(C)** $\bar w\bar x\bar y\bar z+w\bar x\bar y\bar z+w\bar x\bar yz+xz$
- **(D)** $\bar x\bar z+xz$

### 10. GATE CSE 2025 Set 2 · Q49

**Topic:** Number Representation and Arithmetic (02.05)  
*MSQ, 2 marks*

Three floating point numbers $X, Y$, and $Z$ are stored in three registers R<sub>X</sub>, R<sub>Y</sub>, and R<sub>Z</sub>, respectively in IEEE 754 single precision format as given below in hexadecimal:

R<sub>X</sub> = 0xC1100000, R<sub>Y</sub> = 0x40C00000, and R<sub>Z</sub> = 0x41400000

Which of the following option(s) is/are CORRECT?

- **(A)** $4(X+Y)+Z=0$
- **(B)** $2Y-Z=0$
- **(C)** $4X+3Z=0$
- **(D)** $X+Y+Z=0$

### 11. GATE CSE 2025 Set 2 · Q50

**Topic:** Boolean Algebra (02.01)  
*MSQ, 2 marks*

Which of the following Boolean algebraic equation(s) is/are CORRECT?

- **(A)** $\bar ABC+A\bar B\bar C+\bar A\bar B\bar C+A\bar BC+ABC$ $=BC+\bar B\bar C+\bar A\bar B$
- **(B)** $AB+\bar AC+BC=AB+\bar AC$
- **(C)** $(A+C)(\bar A+B)=AB+\bar AC$
- **(D)** $\scriptsize\overline{(A+\bar B+\bar D)(C+D)(\bar A+C+D)(A+B+\bar D)}$ $=\bar AD+\bar C\bar D$

</details>

<details>
<summary><b>2024</b> · 8 questions</summary>

### 1. GATE CSE 2024 Set 1 · Q13

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Consider a system that uses 5 bits for representing signed integers in 2's complement format. In this system, two integers $A$ and $B$ are represented as $A$=01010 and $B$=11010. Which one of the following operations will result in either an arithmetic overflow or an arithmetic underflow?

- **(A)** $A+B$
- **(B)** $A-B$
- **(C)** $B-A$
- **(D)** $2*B$

### 2. GATE CSE 2024 Set 1 · Q28

**Topic:** Combinational Circuits (02.03)  
*MSQ, 1 mark*

Consider the circuit shown below where the gates may have propagation delays. Assume that all signal transitions occur instantaneously and that wires have no delays. Which of the following statements about the circuit is/are CORRECT?

<svg viewBox="0 0 310 120" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="20" y="28" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">X</text><path d="M12 35 L205 35" fill="none" stroke="#111" stroke-width="1.6"/><path d="M205 35 L199.0 31.8 L199.0 38.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M48 35 L48 82 L80 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 60 L122 82 L80 104 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="95" y="86" font-size="10" text-anchor="middle" fill="#111">NOT</text><circle cx="128" cy="82" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M134 82 L168 82 L168 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 60 L205 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M205 60 L199.0 56.8 L199.0 63.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M205 22 H228 A26 26 0 0 1 228 74 H205 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="227" y="52" font-size="12" text-anchor="middle" fill="#111">AND</text><path d="M254 48 L280 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="290" y="44" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">Y</text></svg>

- **(A)** With no propagation delays, the output ***Y*** is always logic Zero
- **(B)** With no propagation delays, the output ***Y*** is always logic One
- **(C)** With propagation delays, the output ***Y*** can have a transient logic One after ***X*** transitions from logic Zero to logic One
- **(D)** With propagation delays, the output ***Y*** can have a transient logic Zero after ***X*** transitions from logic One to logic Zero

### 3. GATE CSE 2024 Set 1 · Q47

**Topic:** Boolean Algebra (02.01)  
*MSQ, 2 marks*

Consider a Boolean expression given by $F(X,Y,Z)=\sum(3,5,6,7)$.

Which of the following statements is/are CORRECT?

- **(A)** $F(X,Y,Z)=\Pi(0,1,2,4)$
- **(B)** $F(X,Y,Z)=XY+YZ+XZ$
- **(C)** $F(X,Y,Z)$ is independent of input $Y$
- **(D)** $F(X,Y,Z)$ is independent of input $X$

### 4. GATE CSE 2024 Set 1 · Q64

**Topic:** Combinational Circuits (02.03)  
*NAT, 2 marks*

Consider a digital logic circuit consisting of three 2-to-1 multiplexers M1, M2, and M3 as shown below. X1 and X2 are inputs of M1. X3 and X4 are inputs of M2. A, B, and C are select lines of M1, M2, and M3, respectively.

<svg viewBox="0 0 320 300" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="14" width="52" height="90" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="92" y="46" font-size="11" text-anchor="middle" fill="#111">0</text><text x="92" y="82" font-size="11" text-anchor="middle" fill="#111">1</text><text x="113" y="82" font-size="12" text-anchor="middle" fill="#111">M1</text><text x="111" y="99" font-size="11" text-anchor="middle" fill="#111">S1</text><text x="126" y="62" font-size="11" text-anchor="middle" fill="#111">Q1</text><path d="M111 126 L111 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M111 104 L114.2 110.0 L107.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="111" y="140" font-size="13" text-anchor="middle" fill="#111">A</text><rect x="85" y="164" width="52" height="90" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="92" y="196" font-size="11" text-anchor="middle" fill="#111">0</text><text x="92" y="232" font-size="11" text-anchor="middle" fill="#111">1</text><text x="113" y="232" font-size="12" text-anchor="middle" fill="#111">M2</text><text x="111" y="249" font-size="11" text-anchor="middle" fill="#111">S2</text><text x="126" y="212" font-size="11" text-anchor="middle" fill="#111">Q2</text><path d="M111 276 L111 254" fill="none" stroke="#111" stroke-width="1.6"/><path d="M111 254 L114.2 260.0 L107.8 260.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="111" y="290" font-size="13" text-anchor="middle" fill="#111">B</text><rect x="195" y="86" width="52" height="90" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="202" y="118" font-size="11" text-anchor="middle" fill="#111">0</text><text x="202" y="154" font-size="11" text-anchor="middle" fill="#111">1</text><text x="223" y="146" font-size="12" text-anchor="middle" fill="#111">M3</text><text x="221" y="171" font-size="11" text-anchor="middle" fill="#111">S3</text><path d="M221 198 L221 176" fill="none" stroke="#111" stroke-width="1.6"/><path d="M221 176 L224.2 182.0 L217.8 182.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="221" y="212" font-size="13" text-anchor="middle" fill="#111">C</text><path d="M48 42 L85 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 42 L79.0 38.8 L79.0 45.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="42" y="46" font-size="12" text-anchor="end" fill="#111">X1</text><path d="M48 78 L85 78" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 78 L79.0 74.8 L79.0 81.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="42" y="82" font-size="12" text-anchor="end" fill="#111">X2</text><path d="M48 192 L85 192" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 192 L79.0 188.8 L79.0 195.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="42" y="196" font-size="12" text-anchor="end" fill="#111">X3</text><path d="M48 228 L85 228" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 228 L79.0 224.8 L79.0 231.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="42" y="232" font-size="12" text-anchor="end" fill="#111">X4</text><path d="M137 58 L165 58 L165 114 L195 114" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 114 L189.0 110.8 L189.0 117.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M137 208 L165 208 L165 150 L195 150" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 150 L189.0 146.8 L189.0 153.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M247 132 L285 132" fill="none" stroke="#111" stroke-width="1.6"/><path d="M285 132 L279.0 128.8 L279.0 135.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="297" y="136" font-size="13" text-anchor="middle" fill="#111">Y</text></svg>

For an instance of inputs **X1=1, X2=1, X3=0**, and **X4=0**, the number of combinations of A, B, C that give the output **Y=1** is \_\_\_\_\_\_

### 5. GATE CSE 2024 Set 2 · Q14

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The format of a single-precision floating-point number as per the **IEEE 754** standard is:

| Sign (1bit) | Exponent (8 bits) | Mantissa (23 bits) |
|:-:|:-:|:-:|

Choose the largest floating-point number among the following options.

- **(A)** Sign `0`, Exponent `0111 1111`,<br>Mantissa `1111 1111 1111 1111 1111 111`
- **(B)** Sign `0`, Exponent `1111 1110`,<br>Mantissa `1111 1111 1111 1111 1111 111`
- **(C)** Sign `0`, Exponent `1111 1111`,<br>Mantissa `1111 1111 1111 1111 1111 111`
- **(D)** Sign `0`, Exponent `0111 1111`,<br>Mantissa `0000 0000 0000 0000 0000 000`

### 6. GATE CSE 2024 Set 2 · Q30

**Topic:** Boolean Algebra (02.01)  
*MSQ, 1 mark*

For a Boolean variable $x$, which of the following statements is/are FALSE?

- **(A)** $x.1=x$
- **(B)** $x+1=x$
- **(C)** $x.x=0$
- **(D)** $x+\bar x=1$

### 7. GATE CSE 2024 Set 2 · Q49

**Topic:** Number Representation and Arithmetic (02.05)  
*MSQ, 2 marks*

Which of the following is/are EQUAL to 224 in radix-5 (*i.e.*, base-5) notation?

- **(A)** 64 in radix-10
- **(B)** 100 in radix-8
- **(C)** 50 in radix-16
- **(D)** 121 in radix-7

### 8. GATE CSE 2024 Set 2 · Q50

**Topic:** Combinational Circuits (02.03)  
*MSQ, 2 marks*

Consider 4-variable functions $f1, f2, f3, f4$ expressed in sum-of-minterms form as given below.

$f1=\sum(0,2,3,5,7,8,11,13)$

$f2=\sum(1,3,5,7,11,13,15)$

$f3=\sum(0,1,4,11)$

$f4=\sum(0,2,6,13)$

<svg viewBox="0 0 350 190" width="350" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M20 25 L80 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 25 L74.0 21.8 L74.0 28.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="26" y="19" font-size="13" text-anchor="middle" fill="#111">f1</text><path d="M20 53 L80 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 53 L74.0 49.8 L74.0 56.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="26" y="47" font-size="13" text-anchor="middle" fill="#111">f2</text><path d="M20 135 L86 135" fill="none" stroke="#111" stroke-width="1.6"/><path d="M86 135 L80.0 131.8 L80.0 138.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="26" y="129" font-size="13" text-anchor="middle" fill="#111">f3</text><path d="M20 163 L86 163" fill="none" stroke="#111" stroke-width="1.6"/><path d="M86 163 L80.0 159.8 L80.0 166.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="26" y="157" font-size="13" text-anchor="middle" fill="#111">f4</text><path d="M80 10 H112 A29 29 0 0 1 112 68 H80 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="106" y="44" font-size="12" text-anchor="middle" fill="#111">AND</text><path d="M78 118 Q118 118 144 149 Q118 180 78 180 Q96 149 78 118 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><text x="110" y="154" font-size="12" text-anchor="middle" fill="#111">OR</text><path d="M141 39 L205 39 L205 80 L250 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M250 80 L244.0 76.8 L244.0 83.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M144 149 L205 149 L205 108 L250 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M250 108 L244.0 104.8 L244.0 111.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M252 66 Q288 66 312 94 Q288 122 252 122 Q268 94 252 66 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M245 66 Q261 94 245 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="283" y="98" font-size="12" text-anchor="middle" fill="#111">XOR</text><path d="M312 94 L328 94" fill="none" stroke="#111" stroke-width="1.6"/><text x="334" y="86" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">Y</text></svg>

With respect to the circuit given above, which of the following options is/are CORRECT?

- **(A)** $\boldsymbol{Y}=\sum(0,1,2,11,13)$
- **(B)** $\boldsymbol{Y}=\Pi(3,4,5,6,7,8,9,10,12,14,15)$
- **(C)** $\boldsymbol{Y}=\sum(0,1,2,3,4,5,6,7)$
- **(D)** $\boldsymbol{Y}=\Pi(8,9,10,11,12,13,14,15)$

</details>

<details>
<summary><b>2023</b> · 6 questions</summary>

### 1. GATE CSE 2023 · Q21

**Topic:** Sequential Circuits (02.04)  
*MCQ, 1 mark*

The output of a 2-input multiplexer is connected back to one of its inputs as shown in the figure.

<svg viewBox="0 0 300 185" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="105" y="48" width="72" height="96" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="141" y="40" font-size="12" text-anchor="middle" fill="#111">Multiplexer</text><text x="115" y="72" font-size="13" text-anchor="middle" fill="#111">0</text><text x="115" y="116" font-size="13" text-anchor="middle" fill="#111">1</text><text x="167" y="97" font-size="13" text-anchor="middle" fill="#111">Q</text><text x="146" y="139" font-size="13" text-anchor="middle" fill="#111">S</text><path d="M105 68 L70 68 L70 14 L212 14 L212 93" fill="none" stroke="#111" stroke-width="1.6"/><path d="M177 93 L252 93" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="252" cy="93" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M60 112 L105 112" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="60" cy="112" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M60 162 L146 162 L146 144" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="60" cy="162" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/></svg>

Match the functional equivalence of this circuit to one of the following options.

- **(A)** D Flip-flop
- **(B)** D Latch
- **(C)** Half-adder
- **(D)** Demultiplexer

### 2. GATE CSE 2023 · Q32

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

A particular number is written as 132 in radix-4 representation. The same number in radix-5 representation is \_\_\_\_\_\_.

### 3. GATE CSE 2023 · Q42

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

A 4 kilobyte (KB) byte-addressable memory is realized using four 1 KB memory blocks. Two input address lines (IA4 and IA3) are connected to the chip select (CS) port of these memory blocks through a decoder as shown in the figure. The remaining ten input address lines from IA11–IA0 are connected to the address port of these blocks. The chip select (CS) is active high.

<svg viewBox="0 0 342 212" width="342" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="8,24 338,24" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="8" y="14" text-anchor="start" font-size="10">IA11 ... IA5, IA2, IA1, IA0 (10 bits)</text>
<polyline points="104,24 104,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="104.0,43.0 100.0,36.0 108.0,36.0" fill="#1a5fb4"/>
<rect x="78" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="104" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="104" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="94" y="104" text-anchor="middle" font-size="10" font-weight="bold">X1</text>
<text x="116" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="170,24 170,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,43.0 166.0,36.0 174.0,36.0" fill="#1a5fb4"/>
<rect x="144" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="170" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="160" y="104" text-anchor="middle" font-size="10" font-weight="bold">X2</text>
<text x="182" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="236,24 236,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="236.0,43.0 232.0,36.0 240.0,36.0" fill="#1a5fb4"/>
<rect x="210" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="236" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="236" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="226" y="104" text-anchor="middle" font-size="10" font-weight="bold">X3</text>
<text x="248" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="302,24 302,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="302.0,43.0 298.0,36.0 306.0,36.0" fill="#1a5fb4"/>
<rect x="276" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="302" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="302" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="292" y="104" text-anchor="middle" font-size="10" font-weight="bold">X4</text>
<text x="314" y="104" text-anchor="middle" font-size="10">CS</text>
<rect x="40" y="132" width="52" height="74" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="66" y="146" text-anchor="middle" font-size="10">Decoder</text>
<text x="4" y="166" text-anchor="start" font-size="10">IA4</text>
<polyline points="24,162 39,162" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="39.0,162.0 32.0,158.0 32.0,166.0" fill="#1a5fb4"/>
<text x="4" y="188" text-anchor="start" font-size="10">IA3</text>
<polyline points="24,184 39,184" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="39.0,184.0 32.0,180.0 32.0,188.0" fill="#1a5fb4"/>
<text x="50" y="166" text-anchor="middle" font-size="9">A1</text>
<text x="50" y="188" text-anchor="middle" font-size="9">A0</text>
<text x="82" y="161" text-anchor="middle" font-size="9">Q0</text>
<polyline points="92,158 116,158" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="116,158 116,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="116.0,111.0 120.0,118.0 112.0,118.0" fill="#1a5fb4"/>
<text x="82" y="174" text-anchor="middle" font-size="9">Q1</text>
<polyline points="92,171 182,171" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="182,171 182,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="182.0,111.0 186.0,118.0 178.0,118.0" fill="#1a5fb4"/>
<text x="82" y="187" text-anchor="middle" font-size="9">Q2</text>
<polyline points="92,184 248,184" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="248,184 248,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="248.0,111.0 252.0,118.0 244.0,118.0" fill="#1a5fb4"/>
<text x="82" y="200" text-anchor="middle" font-size="9">Q3</text>
<polyline points="92,197 314,197" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="314,197 314,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="314.0,111.0 318.0,118.0 310.0,118.0" fill="#1a5fb4"/>
</g>
</svg>

The input memory addresses (IA11–IA0), in decimal, for the starting locations (Addr=0) of each block (indicated as X1, X2, X3, X4 in the figure) are among the options given below. Which one of the following options is CORRECT?

- **(A)** (0, 1, 2, 3)
- **(B)** (0, 1024, 2048, 3072)
- **(C)** (0, 8, 16, 24)
- **(D)** (0, 0, 0, 0)

### 4. GATE CSE 2023 · Q43

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Consider a sequential digital circuit consisting of T flip-flops and D flip-flops as shown in the figure. CLKIN is the clock input to the circuit. At the beginning, Q1, Q2 and Q3 have values 0, 1 and 1, respectively.

<svg viewBox="0 0 385 165" width="385" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="70" y="24" width="58" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="80" y="46" font-size="13" text-anchor="middle" fill="#111">T</text><text x="119" y="65" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M70 92 L79 98 L70 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="97" y="102" font-size="11" text-anchor="middle" fill="#111">CLK</text><text x="140" y="83" font-size="12" text-anchor="middle" fill="#111">Q1</text><rect x="172" y="24" width="58" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="182" y="46" font-size="13" text-anchor="middle" fill="#111">D</text><text x="221" y="65" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M172 92 L181 98 L172 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="199" y="102" font-size="11" text-anchor="middle" fill="#111">CLK</text><text x="242" y="83" font-size="12" text-anchor="middle" fill="#111">Q2</text><rect x="262" y="24" width="58" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="272" y="46" font-size="13" text-anchor="middle" fill="#111">T</text><text x="311" y="65" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M262 92 L271 98 L262 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="289" y="102" font-size="11" text-anchor="middle" fill="#111">CLK</text><text x="330" y="83" font-size="12" text-anchor="middle" fill="#111">Q3</text><text x="24" y="92" font-size="11" text-anchor="middle" fill="#111">CLKIN</text><path d="M6 98 L70 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M58 98 L58 152 L247 152 L247 98 L262 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M158 152 L158 98 L172 98" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="58" cy="98" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="158" cy="152" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M128 60 L142 60 L142 42 L172 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 60 L244 60 L244 42 L262 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M320 60 L342 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M342 50 L360 60 L342 70 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="363.6" cy="60" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M367.2 60 L378 60 L378 10 L54 10 L54 42 L70 42" fill="none" stroke="#111" stroke-width="1.6"/></svg>

Which one of the given values of (Q1, Q2, Q3) can NEVER be obtained with this digital circuit?

- **(A)** (0, 0, 1)
- **(B)** (1, 0, 0)
- **(C)** (1, 0, 1)
- **(D)** (1, 1, 1)

### 5. GATE CSE 2023 · Q44

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

A Boolean digital circuit is composed using two 4-input multiplexers (M1 and M2) and one 2-input multiplexer (M3) as shown in the figure. X0–X7 are the inputs of the multiplexers M1 and M2 and could be connected to either 0 or 1. The select lines of the multiplexers are connected to Boolean variables A, B and C as shown.

<svg viewBox="0 0 340 345" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="90" y="22" width="62" height="100" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="121" y="15" font-size="12" text-anchor="middle" fill="#111">Multiplexer</text><text x="118" y="50" font-size="12" text-anchor="middle" fill="#111">M1</text><text x="20" y="39" font-size="12" text-anchor="middle" fill="#111">X0</text><circle cx="36" cy="35" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 35 L90 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="39" font-size="12" text-anchor="middle" fill="#111">0</text><text x="20" y="61" font-size="12" text-anchor="middle" fill="#111">X1</text><circle cx="36" cy="57" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 57 L90 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="61" font-size="12" text-anchor="middle" fill="#111">1</text><text x="20" y="83" font-size="12" text-anchor="middle" fill="#111">X2</text><circle cx="36" cy="79" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 79 L90 79" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="83" font-size="12" text-anchor="middle" fill="#111">2</text><text x="20" y="105" font-size="12" text-anchor="middle" fill="#111">X3</text><circle cx="36" cy="101" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 101 L90 101" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="105" font-size="12" text-anchor="middle" fill="#111">3</text><text x="145" y="73" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="117" y="118" font-size="11" text-anchor="middle" fill="#111">S1</text><text x="138" y="118" font-size="11" text-anchor="middle" fill="#111">S0</text><text x="22" y="135" font-size="12" text-anchor="middle" fill="#111">A</text><circle cx="36" cy="131" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 131 L117 131 L117 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="153" font-size="12" text-anchor="middle" fill="#111">C</text><circle cx="36" cy="149" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 149 L138 149 L138 122" fill="none" stroke="#111" stroke-width="1.6"/><rect x="90" y="182" width="62" height="100" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="121" y="175" font-size="12" text-anchor="middle" fill="#111">Multiplexer</text><text x="118" y="210" font-size="12" text-anchor="middle" fill="#111">M2</text><text x="20" y="199" font-size="12" text-anchor="middle" fill="#111">X4</text><circle cx="36" cy="195" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 195 L90 195" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="199" font-size="12" text-anchor="middle" fill="#111">0</text><text x="20" y="221" font-size="12" text-anchor="middle" fill="#111">X5</text><circle cx="36" cy="217" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 217 L90 217" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="221" font-size="12" text-anchor="middle" fill="#111">1</text><text x="20" y="243" font-size="12" text-anchor="middle" fill="#111">X6</text><circle cx="36" cy="239" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 239 L90 239" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="243" font-size="12" text-anchor="middle" fill="#111">2</text><text x="20" y="265" font-size="12" text-anchor="middle" fill="#111">X7</text><circle cx="36" cy="261" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 261 L90 261" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="265" font-size="12" text-anchor="middle" fill="#111">3</text><text x="145" y="233" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="117" y="278" font-size="11" text-anchor="middle" fill="#111">S1</text><text x="138" y="278" font-size="11" text-anchor="middle" fill="#111">S0</text><text x="22" y="295" font-size="12" text-anchor="middle" fill="#111">A</text><circle cx="36" cy="291" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 291 L117 291 L117 282" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="313" font-size="12" text-anchor="middle" fill="#111">C</text><circle cx="36" cy="309" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 309 L138 309 L138 282" fill="none" stroke="#111" stroke-width="1.6"/><rect x="215" y="110" width="62" height="104" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="246" y="102" font-size="12" text-anchor="middle" fill="#111">Multiplexer</text><text x="246" y="146" font-size="12" text-anchor="middle" fill="#111">M3</text><text x="224" y="130" font-size="12" text-anchor="middle" fill="#111">0</text><text x="224" y="202" font-size="12" text-anchor="middle" fill="#111">1</text><text x="269" y="166" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="250" y="209" font-size="12" text-anchor="middle" fill="#111">S</text><path d="M152 69 L190 69 L190 126 L215 126" fill="none" stroke="#111" stroke-width="1.6"/><path d="M152 229 L190 229 L190 198 L215 198" fill="none" stroke="#111" stroke-width="1.6"/><path d="M277 162 L325 162" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="325" cy="162" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><text x="22" y="335" font-size="12" text-anchor="middle" fill="#111">B</text><circle cx="36" cy="331" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 331 L250 331 L250 214" fill="none" stroke="#111" stroke-width="1.6"/></svg>

Which one of the following set of values of (X0, X1, X2, X3, X4, X5, X6, X7) will realise the Boolean function $\overline{A}+\overline{A}.\overline{C}+A.\overline{B}.C$?

- **(A)** (1, 1, 0, 0, 1, 1, 1, 0)
- **(B)** (1, 1, 0, 0, 1, 1, 0, 1)
- **(C)** (1, 1, 0, 1, 1, 1, 0, 0)
- **(D)** (0, 0, 1, 1, 0, 1, 1, 1)

### 6. GATE CSE 2023 · Q45

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider the IEEE-754 single precision floating point numbers P=`0xC1800000` and Q=`0x3F5C2EF4`.

Which one of the following corresponds to the product of these numbers (i.e., P × Q), represented in the IEEE-754 single precision format?

- **(A)** `0x404C2EF4`
- **(B)** `0x405C2EF4`
- **(C)** `0xC15C2EF4`
- **(D)** `0xC14C2EF4`

</details>

<details>
<summary><b>2022</b> · 3 questions</summary>

### 1. GATE CSE 2022 · Q18

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Let R1 and R2 be two 4-bit registers that store numbers in 2's complement form. For the operation R1+R2, which one of the following values of R1 and R2 gives an arithmetic overflow?

- **(A)** R1 = 1011 and R2 = 1110
- **(B)** R1 = 1100 and R2 = 1010
- **(C)** R1 = 0011 and R2 = 0100
- **(D)** R1 = 1001 and R2 = 1111

### 2. GATE CSE 2022 · Q40

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider a digital display system (DDS) shown in the figure that displays the contents of register X. A 16-bit code word is used to load a word in X, either from S or from R. S is a 1024-word memory segment and R is a 32-word register file. Based on the value of mode bit M, T selects an input word to load in X. P and Q interface with the corresponding bits in the code word to choose the addressed word. Which one of the following represents the functionality of P, Q, and T?

<svg viewBox="0 0 300 240" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="20" y="18" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="35.0" font-size="11">M</text>
<rect x="54" y="18" width="110" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="109.0" y="35.0" font-size="11">S-address</text>
<rect x="164" y="18" width="110" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="219.0" y="35.0" font-size="11">R-address</text>
<text x="147" y="12" text-anchor="middle" font-size="11">Code word</text>
<polyline points="109,44 109,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,61.0 105.0,54.0 113.0,54.0" fill="#1a5fb4"/>
<rect x="88" y="62" width="42" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="109.0" y="79.0" font-size="12">P</text>
<polyline points="219,44 219,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="219.0,61.0 215.0,54.0 223.0,54.0" fill="#1a5fb4"/>
<rect x="198" y="62" width="42" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="219.0" y="79.0" font-size="12">Q</text>
<polyline points="130,75 140,75" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="140,75 140,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,99.0 136.0,92.0 144.0,92.0" fill="#1a5fb4"/>
<rect x="118" y="100" width="44" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="123.0" font-size="12">S</text>
<polyline points="198,75 188,75" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="188,75 188,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="188.0,99.0 184.0,92.0 192.0,92.0" fill="#1a5fb4"/>
<rect x="166" y="100" width="44" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="188.0" y="123.0" font-size="12">R</text>
<polyline points="140,138 140,159" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,159.0 136.0,152.0 144.0,152.0" fill="#1a5fb4"/>
<polyline points="188,138 188,159" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="188.0,159.0 184.0,152.0 192.0,152.0" fill="#1a5fb4"/>
<rect x="118" y="160" width="92" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="164.0" y="177.0" font-size="12">T</text>
<polyline points="37,44 37,173" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="37,173 117,173" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,173.0 110.0,169.0 110.0,177.0" fill="#1a5fb4"/>
<polyline points="164,186 164,205" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="164.0,205.0 160.0,198.0 168.0,198.0" fill="#1a5fb4"/>
<rect x="124" y="206" width="60" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="154.0" y="223.0" font-size="12">X</text>
<rect x="184" y="206" width="60" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/><text x="214.0" y="223.0" font-size="11">DDS</text>
</g>
</svg>

- **(A)** P is 10:1 multiplexer; Q is 5:1 multiplexer; T is 2:1 multiplexer
- **(B)** P is 10:2<sup>10</sup> decoder; Q is 5:2<sup>5</sup> decoder; T is 2:1 encoder
- **(C)** P is 10:2<sup>10</sup> decoder; Q is 5:2<sup>5</sup> decoder; T is 2:1 multiplexer
- **(D)** P is 1:10 de-multiplexer; Q is 1:5 de-multiplexer; T is 2:1 multiplexer

### 3. GATE CSE 2022 · Q41

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider three floating point numbers $A$, $B$ and $C$ stored in registers R<sub>A</sub>, R<sub>B</sub> and R<sub>C</sub>, respectively as per IEEE-754 single precision floating point format. The 32-bit content stored in these registers (in hexadecimal form) are as follows.

- R<sub>A</sub> = 0xC1400000
- R<sub>B</sub> = 0x42100000
- R<sub>C</sub> = 0x41400000

Which one of the following is FALSE?

- **(A)** $A+C=0$
- **(B)** $C=A+B$
- **(C)** $B=3C$
- **(D)** $(B-C)>0$

</details>

<details>
<summary><b>2021</b> · 9 questions</summary>

### 1. GATE CSE 2021 Set 1 · Q6

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Let the representation of a number in base 3 be 210. What is the hexadecimal representation of the number?

- **(A)** 15
- **(B)** 21
- **(C)** D2
- **(D)** 528

### 2. GATE CSE 2021 Set 1 · Q24

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

Consider the following representation of a number in IEEE 754 single-precision floating point format with a bias of 127.

$S$ : 1

$E$ : 10000001

$F$ : 11110000000000000000000

Here $S$, $E$ and $F$ denote the sign, exponent and fraction components of the floating point representation.

The decimal value corresponding to the above representation (rounded to 2 decimal places) is \_\_\_\_\_\_.

### 3. GATE CSE 2021 Set 1 · Q28

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Consider a 3-bit counter, designed using T flip-flops, as shown below:

<svg viewBox="0 0 385 170" width="385" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="40" width="56" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="92" y="59" font-size="12" text-anchor="start" fill="#111">T</text><text x="100" y="63" font-size="9" text-anchor="start" fill="#111">P</text><text x="133" y="59" font-size="12" text-anchor="middle" fill="#111">P</text><text x="131" y="112" font-size="12" text-anchor="middle" fill="#111">P'</text><path d="M85 78 L94 84 L85 90" fill="none" stroke="#111" stroke-width="1.6"/><rect x="190" y="40" width="56" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="197" y="59" font-size="12" text-anchor="start" fill="#111">T</text><text x="205" y="63" font-size="9" text-anchor="start" fill="#111">Q</text><text x="238" y="59" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="236" y="112" font-size="12" text-anchor="middle" fill="#111">Q'</text><path d="M190 78 L199 84 L190 90" fill="none" stroke="#111" stroke-width="1.6"/><rect x="295" y="40" width="56" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="302" y="59" font-size="12" text-anchor="start" fill="#111">T</text><text x="310" y="63" font-size="9" text-anchor="start" fill="#111">R</text><text x="343" y="59" font-size="12" text-anchor="middle" fill="#111">R</text><text x="341" y="112" font-size="12" text-anchor="middle" fill="#111">R'</text><path d="M295 78 L304 84 L295 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M351 54 L372 54 L372 14 L68 14 L68 54 L85 54" fill="none" stroke="#111" stroke-width="1.6"/><text x="362" y="49" font-size="12" text-anchor="middle" fill="#111">R</text><path d="M141 54 L158 54 L158 30" fill="none" stroke="#111" stroke-width="1.6"/><text x="150" y="28" font-size="12" text-anchor="middle" fill="#111">P</text><path d="M246 54 L263 54 L263 30" fill="none" stroke="#111" stroke-width="1.6"/><text x="255" y="28" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M141 107 L168 107 L168 54 L190 54" fill="none" stroke="#111" stroke-width="1.6"/><path d="M246 107 L273 107 L273 54 L295 54" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="76" font-size="12" text-anchor="middle" fill="#111">Clock</text><text x="24" y="91" font-size="12" text-anchor="middle" fill="#111">Pulse</text><path d="M46 84 L85 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M75 84 L75 145 L283 145 L283 84 L295 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M178 145 L178 84 L190 84" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="75" cy="84" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="178" cy="145" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/></svg>

Assuming the initial state of the counter given by PQR as 000, what are the next three states?

- **(A)** 011, 101, 000
- **(B)** 001, 010, 111
- **(C)** 011, 101, 111
- **(D)** 001, 010, 000

### 4. GATE CSE 2021 Set 1 · Q42

**Topic:** Boolean Algebra (02.01)  
*MSQ, 2 marks*

Consider the following Boolean expression.

$$F=(X+Y+Z)(\overline{X}+Y)(\overline{Y}+Z)$$

Which of the following Boolean expressions is/are equivalent to $\overline{F}$ (complement of $F$)?

- **(A)** $(\overline{X}+\overline{Y}+\overline{Z})(X+\overline{Y})(Y+\overline{Z})$
- **(B)** $X\overline{Y}+\overline{Z}$
- **(C)** $(X+\overline{Z})(\overline{Y}+\overline{Z})$
- **(D)** $X\overline{Y}+Y\overline{Z}+\overline{X}\,\overline{Y}\,\overline{Z}$

### 5. GATE CSE 2021 Set 2 · Q4

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The format of the single-precision floating-point representation of a real number as per the IEEE 754 standard is as follows:

| sign | exponent | mantissa |
|:-:|:-:|:-:|

Which one of the following choices is correct with respect to the *smallest* normalized positive number represented using the standard?

- **(A)** exponent = 00000000 and mantissa = 00000000000000000000000
- **(B)** exponent = 00000000 and mantissa = 00000000000000000000001
- **(C)** exponent = 00000001 and mantissa = 00000000000000000000000
- **(D)** exponent = 00000001 and mantissa = 00000000000000000000001

### 6. GATE CSE 2021 Set 2 · Q5

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

Which one of the following circuits implements the Boolean function given below?

$f(x,y,z)=m_0+m_1+m_3+m_4+m_5+m_6$, where $m_i$ is the $i^{th}$ minterm.

- **(A)** <br><svg viewBox="0 0 200 150" width="200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="12" width="84" height="92" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="26" y="30" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 26 L60 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="30" font-size="12" text-anchor="middle" fill="#111">0</text><text x="26" y="52" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 48 L60 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="52" font-size="12" text-anchor="middle" fill="#111">1</text><text x="26" y="74" font-size="13" text-anchor="middle" fill="#111">x</text><path d="M36 70 L60 70" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="74" font-size="12" text-anchor="middle" fill="#111">2</text><text x="26" y="96" font-size="13" text-anchor="middle" fill="#111">x'</text><path d="M36 92 L60 92" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="96" font-size="12" text-anchor="middle" fill="#111">3</text><text x="108" y="50" font-size="13" text-anchor="middle" fill="#111">4x1</text><text x="108" y="66" font-size="13" text-anchor="middle" fill="#111">Mux</text><text x="96" y="97" font-size="11" text-anchor="middle" fill="#111">s₁</text><text x="122" y="97" font-size="11" text-anchor="middle" fill="#111">s₀</text><path d="M144 58 L168 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 58 L162.0 54.8 L162.0 61.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="62" font-size="14" text-anchor="middle" fill="#111">f</text><path d="M96 128 L96 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 104 L99.2 110.0 L92.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="96" y="142" font-size="13" text-anchor="middle" fill="#111">y</text><path d="M122 128 L122 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 104 L125.2 110.0 L118.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="122" y="142" font-size="13" text-anchor="middle" fill="#111">z</text></svg>
- **(B)** <br><svg viewBox="0 0 200 150" width="200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="12" width="84" height="92" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="26" y="30" font-size="13" text-anchor="middle" fill="#111">x</text><path d="M36 26 L60 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="30" font-size="12" text-anchor="middle" fill="#111">0</text><text x="26" y="52" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 48 L60 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="52" font-size="12" text-anchor="middle" fill="#111">1</text><text x="26" y="74" font-size="13" text-anchor="middle" fill="#111">x'</text><path d="M36 70 L60 70" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="74" font-size="12" text-anchor="middle" fill="#111">2</text><text x="26" y="96" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 92 L60 92" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="96" font-size="12" text-anchor="middle" fill="#111">3</text><text x="108" y="50" font-size="13" text-anchor="middle" fill="#111">4x1</text><text x="108" y="66" font-size="13" text-anchor="middle" fill="#111">Mux</text><text x="96" y="97" font-size="11" text-anchor="middle" fill="#111">s₁</text><text x="122" y="97" font-size="11" text-anchor="middle" fill="#111">s₀</text><path d="M144 58 L168 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 58 L162.0 54.8 L162.0 61.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="62" font-size="14" text-anchor="middle" fill="#111">f</text><path d="M96 128 L96 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 104 L99.2 110.0 L92.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="96" y="142" font-size="13" text-anchor="middle" fill="#111">y</text><path d="M122 128 L122 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 104 L125.2 110.0 L118.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="122" y="142" font-size="13" text-anchor="middle" fill="#111">z</text></svg>
- **(C)** <br><svg viewBox="0 0 200 150" width="200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="12" width="84" height="92" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="26" y="30" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 26 L60 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="30" font-size="12" text-anchor="middle" fill="#111">0</text><text x="26" y="52" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 48 L60 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="52" font-size="12" text-anchor="middle" fill="#111">1</text><text x="26" y="74" font-size="13" text-anchor="middle" fill="#111">x'</text><path d="M36 70 L60 70" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="74" font-size="12" text-anchor="middle" fill="#111">2</text><text x="26" y="96" font-size="13" text-anchor="middle" fill="#111">x</text><path d="M36 92 L60 92" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="96" font-size="12" text-anchor="middle" fill="#111">3</text><text x="108" y="50" font-size="13" text-anchor="middle" fill="#111">4x1</text><text x="108" y="66" font-size="13" text-anchor="middle" fill="#111">Mux</text><text x="96" y="97" font-size="11" text-anchor="middle" fill="#111">s₁</text><text x="122" y="97" font-size="11" text-anchor="middle" fill="#111">s₀</text><path d="M144 58 L168 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 58 L162.0 54.8 L162.0 61.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="62" font-size="14" text-anchor="middle" fill="#111">f</text><path d="M96 128 L96 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 104 L99.2 110.0 L92.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="96" y="142" font-size="13" text-anchor="middle" fill="#111">y</text><path d="M122 128 L122 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 104 L125.2 110.0 L118.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="122" y="142" font-size="13" text-anchor="middle" fill="#111">z</text></svg>
- **(D)** <br><svg viewBox="0 0 200 150" width="200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="12" width="84" height="92" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="26" y="30" font-size="13" text-anchor="middle" fill="#111">x'</text><path d="M36 26 L60 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="30" font-size="12" text-anchor="middle" fill="#111">0</text><text x="26" y="52" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 48 L60 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="52" font-size="12" text-anchor="middle" fill="#111">1</text><text x="26" y="74" font-size="13" text-anchor="middle" fill="#111">x</text><path d="M36 70 L60 70" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="74" font-size="12" text-anchor="middle" fill="#111">2</text><text x="26" y="96" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M36 92 L60 92" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="96" font-size="12" text-anchor="middle" fill="#111">3</text><text x="108" y="50" font-size="13" text-anchor="middle" fill="#111">4x1</text><text x="108" y="66" font-size="13" text-anchor="middle" fill="#111">Mux</text><text x="96" y="97" font-size="11" text-anchor="middle" fill="#111">s₁</text><text x="122" y="97" font-size="11" text-anchor="middle" fill="#111">s₀</text><path d="M144 58 L168 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 58 L162.0 54.8 L162.0 61.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="62" font-size="14" text-anchor="middle" fill="#111">f</text><path d="M96 128 L96 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 104 L99.2 110.0 L92.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="96" y="142" font-size="13" text-anchor="middle" fill="#111">y</text><path d="M122 128 L122 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 104 L125.2 110.0 L118.8 110.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="122" y="142" font-size="13" text-anchor="middle" fill="#111">z</text></svg>

### 7. GATE CSE 2021 Set 2 · Q18

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

If $x$ and $y$ are two decimal digits and $(0.1101)_2=(0.8xy5)_{10}$, the decimal value of $x+y$ is \_\_\_\_\_\_.

### 8. GATE CSE 2021 Set 2 · Q28

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Suppose we want to design a synchronous circuit that processes a string of 0's and 1's. Given a string, it produces another string by replacing the first 1 in any subsequence of consecutive 1's by a 0. Consider the following example.

Input sequence: 00100011000011100<br>
Output sequence: 00000001000001100

A *Mealy Machine* is a state machine where both the next state and the output are functions of the present state and the current input.

The above mentioned circuit can be designed as a two-state Mealy machine. The states in the Mealy machine can be represented using Boolean values 0 and 1. We denote the current state, the next state, the next incoming bit, and the output bit of the Mealy machine by the variables $s$, $t$, $b$ and $y$ respectively.

Assume the initial state of the Mealy machine is 0.

What are the Boolean expressions corresponding to $t$ and $y$ in terms of $s$ and $b$?

- **(A)** $t=s+b$<br>$y=sb$
- **(B)** $t=b$<br>$y=sb$
- **(C)** $t=b$<br>$y=s\overline{b}$
- **(D)** $t=s+b$<br>$y=s\overline{b}$

### 9. GATE CSE 2021 Set 2 · Q52

**Topic:** Minimization (02.02)  
*NAT, 2 marks*

Consider a Boolean function $f(w,x,y,z)$ such that

$f(w,0,0,z)=1$

$f(1,x,1,z)=x+z$

$f(w,1,y,z)=wz+y$

The number of literals in the minimal sum-of-products expression of $f$ is \_\_\_\_\_\_.

</details>

<details>
<summary><b>2020</b> · 5 questions</summary>

### 1. GATE CSE 2020 · Q19

**Topic:** Combinational Circuits (02.03)  
*NAT, 1 mark*

A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is \_\_\_\_\_\_.

### 2. GATE CSE 2020 · Q20

**Topic:** Combinational Circuits (02.03)  
*NAT, 1 mark*

If there are $m$ input lines and $n$ output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of $m+n$ is \_\_\_\_\_\_.

### 3. GATE CSE 2020 · Q28

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider the Boolean function $z(a,b,c)$.

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="14" y="22" font-size="14" text-anchor="middle" fill="#111">a</text><text x="14" y="59" font-size="14" text-anchor="middle" fill="#111">b</text><text x="14" y="99" font-size="14" text-anchor="middle" fill="#111">c</text><path d="M24 18 L236 18 L236 28 L246 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M24 55 L60 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 45 L78 55 L60 65 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="55" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 55 L110 55 L110 79 L130 79" fill="none" stroke="#111" stroke-width="1.6"/><path d="M24 95 L130 95" fill="none" stroke="#111" stroke-width="1.6"/><path d="M130 72 H148 A15 15 0 0 1 148 102 H130 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M163 87 L222 87 L222 44 L246 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 21 Q265 21 279 36 Q265 51 240 51 Q250 36 240 21 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M279 36 L302 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="314" y="40" font-size="14" text-anchor="middle" fill="#111">z</text></svg>

Which one of the following minterm lists represents the circuit given above?

- **(A)** $z=\sum(0,1,3,7)$
- **(B)** $z=\sum(1,4,5,6,7)$
- **(C)** $z=\sum(2,4,5,6,7)$
- **(D)** $z=\sum(2,3,5)$

### 4. GATE CSE 2020 · Q29

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider three registers R1, R2, and R3 that store numbers in IEEE-754 single precision floating point format. Assume that R1 and R2 contain the values (in hexadecimal notation) 0x42200000 and 0xC1200000, respectively.

If $R3=\dfrac{R1}{R2}$, what is the value stored in R3?

- **(A)** 0x40800000
- **(B)** 0xC0800000
- **(C)** 0x83400000
- **(D)** 0xC8500000

### 5. GATE CSE 2020 · Q48

**Topic:** C code on bits (outside the 2027 Digital Logic syllabus)  
*NAT, 2 marks*

Consider the following C functions.

```c
int tob(int b, int* arr){
   int i;
   for(i=0; b>0; i++){
      if(b%2) arr[i]=1;
      else    arr[i]=0;
      b = b/2;
   }
   return(i);
}
```

```c
int pp(int a,int b) {
   int arr[20];
   int i, tot = 1, ex, len;
   ex = a;
   len = tob(b,arr);
   for(i=0; i<len; i++){
      if(arr[i]==1)
         tot = tot * ex;
      ex = ex * ex;
   }
   return(tot);
}
```

The value returned by `pp(3,4)` is \_\_\_\_\_\_.

</details>

<details>
<summary><b>2019</b> · 8 questions</summary>

### 1. GATE CSE 2019 · Q2

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

The chip select logic for a certain DRAM chip in a memory system design is shown below. Assume that the memory system has 16 address lines denoted by $A_{15}$ to $A_0$. What is the range of addresses (in hexadecimal) of the memory system that can get enabled by the chip select (CS) signal?

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<path d="M130 14 L190 14 A52 52 0 0 1 190 118 L130 118 Z" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="242,66 290,66" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="296" y="70" text-anchor="start" font-size="12" font-weight="bold">CS</text>
<text x="56" y="30" text-anchor="end" font-size="11">A15</text>
<polyline points="62,26 130,26" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="56" y="50" text-anchor="end" font-size="11">A14</text>
<polyline points="62,46 130,46" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="56" y="70" text-anchor="end" font-size="11">A13</text>
<polyline points="62,66 118,66" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="124" cy="66" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="56" y="90" text-anchor="end" font-size="11">A12</text>
<polyline points="62,86 118,86" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="124" cy="86" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="56" y="110" text-anchor="end" font-size="11">A11</text>
<polyline points="62,106 130,106" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- **(A)** C800 to CFFF
- **(B)** CA00 to CAFF
- **(C)** C800 to C8FF
- **(D)** DA00 to DFFF

### 2. GATE CSE 2019 · Q4

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

In 16-bit 2's complement representation, the decimal number $-28$ is:

- **(A)** 1111 1111 0001 1100
- **(B)** 0000 0000 1110 0100
- **(C)** 1111 1111 1110 0100
- **(D)** 1000 0000 1110 0100

### 3. GATE CSE 2019 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Which one of the following is NOT a valid identity?

- **(A)** $(x\oplus y)\oplus z=x\oplus(y\oplus z)$
- **(B)** $(x+y)\oplus z=x\oplus(y+z)$
- **(C)** $x\oplus y=x+y$, if $xy=0$
- **(D)** $x\oplus y=(xy+x'y')'$

### 4. GATE CSE 2019 · Q8

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Consider Z = X – Y, where X, Y and Z are all in sign-magnitude form. X and Y are each represented in $n$ bits. To avoid overflow, the representation of Z would require a minimum of:

- **(A)** $n$ bits
- **(B)** $n-1$ bits
- **(C)** $n+1$ bits
- **(D)** $n+2$ bits

### 5. GATE CSE 2019 · Q22

**Topic:** Probability on 4-bit binary numbers (outside the 2027 Digital Logic syllabus)  
*NAT, 1 mark*

Two numbers are chosen independently and uniformly at random from the set $\{1,2,\ldots,13\}$. The probability (rounded off to 3 decimal places) that their 4-bit (unsigned) binary representations have the same most significant bit is \_\_\_\_\_\_.

### 6. GATE CSE 2019 · Q26

**Topic:** C code on bits (outside the 2027 Digital Logic syllabus)  
*MCQ, 2 marks*

Consider the following C function.

```c
void convert(int n){
   if(n<0)
      printf("%d",n);
   else {
      convert(n/2);
      printf("%d",n%2);
   }
}
```

Which one of the following will happen when the function `convert` is called with any positive integer `n` as argument?

- **(A)** It will print the binary representation of `n` and terminate
- **(B)** It will print the binary representation of `n` in the reverse order and terminate
- **(C)** It will print the binary representation of `n` but will not terminate
- **(D)** It will not print anything and will not terminate

### 7. GATE CSE 2019 · Q30

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider three 4-variable functions $f_1$, $f_2$, and $f_3$, which are expressed in sum-of-minterms as

$f_1=\Sigma(0,2,5,8,14)$

$f_2=\Sigma(2,3,6,8,14,15)$

$f_3=\Sigma(2,7,11,14)$

For the following circuit with one AND gate and one XOR gate, the output function f can be expressed as:

<svg viewBox="0 0 300 120" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="14" y="29" font-size="13" text-anchor="middle" fill="#111">f₁</text><text x="14" y="51" font-size="13" text-anchor="middle" fill="#111">f₂</text><path d="M28 25 L66 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M28 47 L66 47" fill="none" stroke="#111" stroke-width="1.6"/><path d="M66 12 H86 A24 24 0 0 1 86 60 H66 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="86" y="40" font-size="11" text-anchor="middle" fill="#111">AND</text><path d="M110 36 L148 36 L148 42 L162 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M156 28 Q190 28 212 52 Q190 76 156 76 Q172 52 156 28 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M149 28 Q165 52 149 76" fill="none" stroke="#111" stroke-width="1.6"/><text x="185" y="56" font-size="11" text-anchor="middle" fill="#111">XOR</text><text x="14" y="100" font-size="13" text-anchor="middle" fill="#111">f₃</text><path d="M28 96 L130 96 L130 62 L161 62" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 52 L255 52" fill="none" stroke="#111" stroke-width="1.6"/><text x="266" y="56" font-size="14" text-anchor="middle" fill="#111">f</text></svg>

- **(A)** $\Sigma(7,8,11)$
- **(B)** $\Sigma(2,7,8,11,14)$
- **(C)** $\Sigma(2,14)$
- **(D)** $\Sigma(0,2,3,5,6,7,8,11,14,15)$

### 8. GATE CSE 2019 · Q50

**Topic:** Minimization (02.02)  
*NAT, 2 marks*

What is the minimum number of 2-input NOR gates required to implement a 4-variable function expressed in sum-of-minterms form as $f=\Sigma(0,2,5,7,8,10,13,15)$? Assume that all the inputs and their complements are available. Answer: \_\_\_\_\_\_.

</details>

<details>
<summary><b>2018</b> · 4 questions</summary>

### 1. GATE CSE 2018 · Q4

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Let $\oplus$ and $\odot$ denote the Exclusive OR and Exclusive NOR operations, respectively. Which one of the following is NOT CORRECT?

- **(A)** $\overline{P\oplus Q}=P\odot Q$
- **(B)** $\overline{P}\oplus Q=P\odot Q$
- **(C)** $\overline{P}\oplus\overline{Q}=P\oplus Q$
- **(D)** $(P\oplus\overline{P})\oplus Q=(P\odot\overline{P})\odot\overline{Q}$

### 2. GATE CSE 2018 · Q22

**Topic:** Sequential Circuits (02.04)  
*NAT, 1 mark*

Consider the sequential circuit shown in the figure, where both flip-flops used are positive edge-triggered D flip-flops.

<svg viewBox="0 0 270 130" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="75" y="18" width="42" height="58" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="84" y="51" font-size="13" text-anchor="middle" fill="#111">D</text><text x="108" y="51" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M91 76 L96 68 L101 76" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 108 L96 76" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 76 L99.2 82.0 L92.8 82.0 Z" fill="#111" stroke="#111" stroke-width="1"/><rect x="150" y="18" width="42" height="58" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="159" y="51" font-size="13" text-anchor="middle" fill="#111">D</text><text x="183" y="51" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M166 76 L171 68 L176 76" fill="none" stroke="#111" stroke-width="1.6"/><path d="M171 108 L171 76" fill="none" stroke="#111" stroke-width="1.6"/><path d="M171 76 L174.2 82.0 L167.8 82.0 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M35 47 L75 47" fill="none" stroke="#111" stroke-width="1.6"/><path d="M75 47 L69.0 43.8 L69.0 50.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="20" y="44" font-size="13" text-anchor="middle" fill="#111">in</text><path d="M117 47 L150 47" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 47 L144.0 43.8 L144.0 50.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M192 47 L230 47" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 47 L224.0 43.8 L224.0 50.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="247" y="44" font-size="13" text-anchor="middle" fill="#111">out</text><text x="24" y="104" font-size="12" text-anchor="middle" fill="#111">clock</text><path d="M14 108 L171 108" fill="none" stroke="#111" stroke-width="1.6"/></svg>

The number of states in the state transition diagram of this circuit that have a transition back to the same state on some value of "in" is \_\_\_\_\_\_.

### 3. GATE CSE 2018 · Q33

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider the unsigned 8-bit fixed point binary number representation below,

$b_7\;b_6\;b_5\;b_4\;b_3\;.\;b_2\;b_1\;b_0$

where the position of the binary point is between $b_3$ and $b_2$. Assume $b_7$ is the most significant bit. Some of the decimal numbers listed below **cannot** be represented **exactly** in the above representation:

(i) 31.500 &nbsp; (ii) 0.875 &nbsp; (iii) 12.100 &nbsp; (iv) 3.001

Which one of the following statements is true?

- **(A)** None of (i), (ii), (iii), (iv) can be exactly represented
- **(B)** Only (ii) cannot be exactly represented
- **(C)** Only (iii) and (iv) cannot be exactly represented
- **(D)** Only (i) and (ii) cannot be exactly represented

### 4. GATE CSE 2018 · Q49

**Topic:** Minimization (02.02)  
*NAT, 2 marks*

Consider the minterm list form of a Boolean function $F$ given below.

$F(P,Q,R,S)=\sum m(0,2,5,7,9,11)$ $+\;d(3,8,10,12,14)$

Here, $m$ denotes a minterm and $d$ denotes a don't care term. The number of essential prime implicants of the function $F$ is \_\_\_\_\_\_.

</details>

<details>
<summary><b>2017</b> · 12 questions</summary>

### 1. GATE CSE 2017 Set 1 · Q7

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The $n$-bit fixed-point representation of an unsigned real number $X$ uses $f$ bits for the fraction part. Let $i=n-f$. The range of decimal values for $X$ in this representation is

- **(A)** $2^{-f}$ to $2^i$
- **(B)** $2^{-f}$ to $(2^i-2^{-f})$
- **(C)** 0 to $2^i$
- **(D)** 0 to $(2^i-2^{-f})$

### 2. GATE CSE 2017 Set 1 · Q9

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

When two 8-bit numbers $A_7\cdots A_0$ and $B_7\cdots B_0$ in 2's complement representation (with $A_0$ and $B_0$ as the least significant bits) are added using a **ripple-carry adder**, the sum bits obtained are $S_7\cdots S_0$ and the carry bits are $C_7\cdots C_0$. An overflow is said to have occurred if

- **(A)** the carry bit $C_7$ is 1
- **(B)** all the carry bits $(C_7,\cdots,C_0)$ are 1
- **(C)** $(A_7\cdot B_7\cdot\overline{S_7}+\overline{A_7}\cdot\overline{B_7}\cdot S_7)$ is 1
- **(D)** $(A_0\cdot B_0\cdot\overline{S_0}+\overline{A_0}\cdot\overline{B_0}\cdot S_0)$ is 1

### 3. GATE CSE 2017 Set 1 · Q21

**Topic:** Minimization (02.02)  
*NAT, 1 mark*

Consider the Karnaugh map given below, where X represents "*don't care*" and blank represents 0.

<svg viewBox="0 0 254 196" width="254" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M24 16 L58 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="52" y="26" font-size="13" text-anchor="middle" fill="#111">ba</text><text x="24" y="44" font-size="13" text-anchor="middle" fill="#111">dc</text><text x="81.0" y="42" font-size="12" text-anchor="middle" fill="#111">00</text><text x="40" y="72" font-size="12" text-anchor="middle" fill="#111">00</text><rect x="58" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="72" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="58" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="106" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="58" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="140" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="58" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="174" font-size="14" text-anchor="middle" fill="#111"> </text><text x="127.0" y="42" font-size="12" text-anchor="middle" fill="#111">01</text><text x="40" y="106" font-size="12" text-anchor="middle" fill="#111">01</text><rect x="104" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="72" font-size="14" text-anchor="middle" fill="#111">x</text><rect x="104" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="174" font-size="14" text-anchor="middle" fill="#111">x</text><text x="173.0" y="42" font-size="12" text-anchor="middle" fill="#111">11</text><text x="40" y="140" font-size="12" text-anchor="middle" fill="#111">11</text><rect x="150" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="72" font-size="14" text-anchor="middle" fill="#111">x</text><rect x="150" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="174" font-size="14" text-anchor="middle" fill="#111">x</text><text x="219.0" y="42" font-size="12" text-anchor="middle" fill="#111">10</text><text x="40" y="174" font-size="12" text-anchor="middle" fill="#111">10</text><rect x="196" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="72" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="196" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="106" font-size="14" text-anchor="middle" fill="#111">x</text><rect x="196" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="140" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="196" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="174" font-size="14" text-anchor="middle" fill="#111"> </text></svg>

Assume for all inputs $(a,b,c,d)$, the respective complements $(\overline{a},\overline{b},\overline{c},\overline{d})$ are also available. The above logic is implemented using 2-input NOR gates only. The minimum number of gates required is \_\_\_\_\_\_.

### 4. GATE CSE 2017 Set 1 · Q33

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Consider a combination of T and D flip-flops connected as shown below. The output of the D flip-flop is connected to the input of the T flip-flop and the output of the T flip-flop is connected to the input of the D flip-flop.

<svg viewBox="0 0 330 155" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="95" y="28" width="58" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="126" y="52" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">T</text><text x="126" y="70" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Flip-</text><text x="126" y="86" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Flop</text><path d="M95 58 L104 64 L95 70" fill="none" stroke="#111" stroke-width="1.6"/><rect x="225" y="28" width="58" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="256" y="52" font-size="14" text-anchor="middle" fill="#111" font-weight="bold">D</text><text x="256" y="70" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Flip-</text><text x="256" y="86" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Flop</text><path d="M225 58 L234 64 L225 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M283 42 L312 42 L312 12 L66 12 L66 42 L95 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M153 42 L225 42" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="58" font-size="13" text-anchor="middle" fill="#111">Q₁</text><text x="298" y="60" font-size="13" text-anchor="middle" fill="#111">Q₀</text><text x="28" y="139" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Clock</text><path d="M50 135 L198 135 L198 64 L225 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M66 135 L66 64 L95 64" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="66" cy="135" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/></svg>

Initially, both Q<sub>0</sub> and Q<sub>1</sub> are set to 1 (before the 1<sup>st</sup> clock cycle). The outputs

- **(A)** Q<sub>1</sub>Q<sub>0</sub> after the 3<sup>rd</sup> cycle are 11 and after the 4<sup>th</sup> cycle are 00 respectively
- **(B)** Q<sub>1</sub>Q<sub>0</sub> after the 3<sup>rd</sup> cycle are 11 and after the 4<sup>th</sup> cycle are 01 respectively
- **(C)** Q<sub>1</sub>Q<sub>0</sub> after the 3<sup>rd</sup> cycle are 00 and after the 4<sup>th</sup> cycle are 11 respectively
- **(D)** Q<sub>1</sub>Q<sub>0</sub> after the 3<sup>rd</sup> cycle are 01 and after the 4<sup>th</sup> cycle are 01 respectively

### 5. GATE CSE 2017 Set 1 · Q53

**Topic:** C code with unsigned numbers (outside the 2027 Digital Logic syllabus)  
*NAT, 2 marks*

Consider the following C program.

```c
#include <stdio.h>
#include <string.h>

void printlength(char *s,
                 char *t) {
   unsigned int c = 0;
   int len =
    ((strlen(s) - strlen(t))
        > c) ?
    strlen(s): strlen(t);
   printf("%d\n", len);
}

void main() {
   char *x = "abc";
   char *y = "defgh";
   printlength(x,y);
}
```

Recall that `strlen` is defined in `string.h` as returning a value of type `size_t`, which is an `unsigned int`. The output of the program is \_\_\_\_\_\_.

### 6. GATE CSE 2017 Set 1 · Q55

**Topic:** C code on bits (outside the 2027 Digital Logic syllabus)  
*NAT, 2 marks*

The output of executing the following C program is \_\_\_\_\_\_.

```c
#include <stdio.h>

int total(int v) {
   static int count = 0;
   while(v) {
      count += v&1;
      v >>= 1;
   }
   return count;
}

void main() {
   static int x = 0;
   int i = 5;
   for(; i > 0; i--) {
      x = x + total(i);
   }
   printf("%d\n", x);
}
```

### 7. GATE CSE 2017 Set 2 · Q1

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The representation of the value of a 16-bit unsigned integer $X$ in hexadecimal number system is BCA9. The representation of the value of $X$ in octal number system is

- **(A)** 571244
- **(B)** 736251
- **(C)** 571247
- **(D)** 136251

### 8. GATE CSE 2017 Set 2 · Q12

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Given the following binary number in 32-bit (single precision) IEEE-754 format:

0011111001101101<wbr>0000000000000000

The decimal value closest to this floating-point number is

- **(A)** $1.45\times10^{1}$
- **(B)** $1.45\times10^{-1}$
- **(C)** $2.27\times10^{-1}$
- **(D)** $2.27\times10^{1}$

### 9. GATE CSE 2017 Set 2 · Q24

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

Consider a quadratic equation $x^2-13x+36=0$ with coefficients in a base $b$. The solutions of this equation in the same base $b$ are $x=5$ and $x=6$. Then $b=$ \_\_\_\_\_\_.

### 10. GATE CSE 2017 Set 2 · Q27

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

If $w,x,y,z$ are Boolean variables, then which one of the following is INCORRECT?

- **(A)** $wx+w(x+y)+x(x+y)=x+wy$
- **(B)** $\overline{w\bar x(y+\bar z)}+\bar wx=\bar w+x+\bar yz$
- **(C)** $(w\bar x(y+x\bar z)+\bar w\bar x)y=x\bar y$
- **(D)** $(w+y)(wxy+wyz)=wxy+wyz$

### 11. GATE CSE 2017 Set 2 · Q28

**Topic:** Minimization (02.02)  
*MCQ, 2 marks*

Given $f(w,x,y,z)=\Sigma_m(0,1,2,3,7,8,10)$ $+\;\Sigma_d(5,6,11,15)$, where $d$ represents the *don't-care* condition in Karnaugh maps. Which of the following is a minimum product-of-sums (POS) form of $f(w,x,y,z)$?

- **(A)** $f=(\bar w+\bar z)(\bar x+z)$
- **(B)** $f=(\bar w+z)(x+z)$
- **(C)** $f=(w+z)(\bar x+z)$
- **(D)** $f=(w+\bar z)(\bar x+z)$

### 12. GATE CSE 2017 Set 2 · Q42

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

The next state table of a 2-bit saturating up-counter is given below.

| $Q_1$ | $Q_0$ | $Q_1^+$ | $Q_0^+$ |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 |

The counter is built as a synchronous sequential circuit using T flip-flops. The expressions for $T_1$ and $T_0$ are

- **(A)** $T_1=Q_1Q_0$, $\;T_0=\bar Q_1\bar Q_0$
- **(B)** $T_1=\bar Q_1Q_0$, $\;T_0=\bar Q_1+\bar Q_0$
- **(C)** $T_1=Q_1+Q_0$, $\;T_0=\bar Q_1+\bar Q_0$
- **(D)** $T_1=\bar Q_1Q_0$, $\;T_0=Q_1+Q_0$

</details>

<details>
<summary><b>2016</b> · 8 questions</summary>

### 1. GATE CSE 2016 Set 1 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Consider the Boolean operator # with the following properties:

$x\#0=x$, $x\#1=\bar x$, $x\#x=0$ and $x\#\bar x=1$. Then $x\#y$ is equivalent to

- **(A)** $x\bar y+\bar xy$
- **(B)** $x\bar y+\bar x\bar y$
- **(C)** $\bar xy+xy$
- **(D)** $xy+\bar x\bar y$

### 2. GATE CSE 2016 Set 1 · Q7

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

The 16-bit 2's complement representation of an integer is 1111 1111 1111 0101; its decimal representation is \_\_\_\_\_\_.

### 3. GATE CSE 2016 Set 1 · Q8

**Topic:** Sequential Circuits (02.04)  
*NAT, 1 mark*

We want to design a synchronous counter that counts the sequence 0-1-0-2-0-3 and then repeats. The minimum number of J-K flip-flops required to implement this counter is \_\_\_\_\_\_.

### 4. GATE CSE 2016 Set 1 · Q30

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider the two cascaded 2-to-1 multiplexers as shown in the figure.

<svg viewBox="0 0 340 165" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="48" width="84" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="108" y="72" font-size="13" text-anchor="middle" fill="#111">2-to-1</text><text x="108" y="89" font-size="13" text-anchor="middle" fill="#111">MUX</text><text x="102" y="108" font-size="12" text-anchor="middle" fill="#111">s</text><text x="69" y="71" font-size="12" text-anchor="middle" fill="#111">0</text><text x="69" y="97" font-size="12" text-anchor="middle" fill="#111">1</text><rect x="185" y="48" width="84" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="233" y="72" font-size="13" text-anchor="middle" fill="#111">2-to-1</text><text x="233" y="89" font-size="13" text-anchor="middle" fill="#111">MUX</text><text x="227" y="108" font-size="12" text-anchor="middle" fill="#111">s</text><text x="194" y="71" font-size="12" text-anchor="middle" fill="#111">0</text><text x="194" y="97" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M24 67 L60 67" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 67 L54.0 63.8 L54.0 70.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M24 93 L60 93" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 93 L54.0 89.8 L54.0 96.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="14" y="71" font-size="13" text-anchor="middle" fill="#111">0</text><text x="14" y="97" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M144 93 L185 93" fill="none" stroke="#111" stroke-width="1.6"/><path d="M185 93 L179.0 89.8 L179.0 96.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="165" y="22" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M160.5 9.5 L169.5 9.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M165 28 L165 67 L185 67" fill="none" stroke="#111" stroke-width="1.6"/><path d="M185 67 L179.0 63.8 L179.0 70.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M269 67 L312 67" fill="none" stroke="#111" stroke-width="1.6"/><path d="M312 67 L306.0 63.8 L306.0 70.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="324" y="71" font-size="14" text-anchor="middle" fill="#111">X</text><path d="M102 142 L102 114" fill="none" stroke="#111" stroke-width="1.6"/><path d="M102 114 L105.2 120.0 L98.8 120.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="102" y="158" font-size="13" text-anchor="middle" fill="#111">P</text><path d="M227 142 L227 114" fill="none" stroke="#111" stroke-width="1.6"/><path d="M227 114 L230.2 120.0 L223.8 120.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="227" y="158" font-size="13" text-anchor="middle" fill="#111">Q</text></svg>

The minimal sum of products form of the output $X$ is

- **(A)** $\bar P\bar Q+PQR$
- **(B)** $\bar PQ+QR$
- **(C)** $PQ+\bar P\bar QR$
- **(D)** $\bar Q\bar R+PQR$

### 5. GATE CSE 2016 Set 1 · Q33

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider a carry lookahead adder for adding two $n$-bit integers, built using gates of fan-in at most two. The time to perform addition using this adder is

- **(A)** $\Theta(1)$
- **(B)** $\Theta(\log(n))$
- **(C)** $\Theta(\sqrt n)$
- **(D)** $\Theta(n)$

### 6. GATE CSE 2016 Set 2 · Q7

**Topic:** Combinational Circuits (02.03)  
*NAT, 1 mark*

Consider an eight-bit ripple-carry adder for computing the sum of $A$ and $B$, where $A$ and $B$ are integers represented in 2's complement form. If the decimal value of $A$ is one, the decimal value of $B$ that leads to the longest latency for the sum to stabilize is \_\_\_\_\_\_.

### 7. GATE CSE 2016 Set 2 · Q8

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Let, $x_1\oplus x_2\oplus x_3\oplus x_4=0$ where $x_1,x_2,x_3,x_4$ are Boolean variables, and $\oplus$ is the XOR operator. Which one of the following must always be **TRUE**?

- **(A)** $x_1x_2x_3x_4=0$
- **(B)** $x_1x_3+x_2=0$
- **(C)** $\bar x_1\oplus\bar x_3=\bar x_2\oplus\bar x_4$
- **(D)** $x_1+x_2+x_3+x_4=0$

### 8. GATE CSE 2016 Set 2 · Q9

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

Let $X$ be the number of distinct 16-bit integers in 2's complement representation. Let $Y$ be the number of distinct 16-bit integers in sign magnitude representation. Then $X-Y$ is \_\_\_\_\_\_.

</details>

<details>
<summary><b>2015</b> · 12 questions</summary>

### 1. GATE CSE 2015 Set 1 · Q21

**Topic:** Sequential Circuits (02.04)  
*MCQ, 1 mark*

Consider a 4-bit Johnson counter with an initial value of 0000. The counting sequence of this counter is

- **(A)** 0, 1, 3, 7, 15, 14, 12, 8, 0
- **(B)** 0, 1, 3, 5, 7, 9, 11, 13, 15, 0
- **(C)** 0, 2, 4, 6, 8, 10, 12, 14, 0
- **(D)** 0, 8, 12, 14, 15, 7, 3, 1, 0

### 2. GATE CSE 2015 Set 1 · Q40

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

The binary operator $\neq$ is defined by the following truth table.

| $p$ | $q$ | $p\neq q$ |
|:-:|:-:|:-:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Which one of the following is true about the binary operator $\neq$?

- **(A)** Both commutative and associative
- **(B)** Commutative but not associative
- **(C)** Not commutative but associative
- **(D)** Neither commutative nor associative

### 3. GATE CSE 2015 Set 1 · Q43

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

Consider the operations

$f(X,Y,Z)=X'YZ+XY'+Y'Z'$ and

$g(X,Y,Z)=X'YZ+X'YZ'+XY$.

Which one of the following is correct?

- **(A)** Both $\{f\}$ and $\{g\}$ are functionally complete
- **(B)** Only $\{f\}$ is functionally complete
- **(C)** Only $\{g\}$ is functionally complete
- **(D)** Neither $\{f\}$ nor $\{g\}$ is functionally complete

### 4. GATE CSE 2015 Set 1 · Q53

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

A positive edge-triggered D flip-flop is connected to a positive edge-triggered JK flip-flop as follows. The $Q$ output of the D flip-flop is connected to both the J and K inputs of the JK flip-flop, while the $Q$ output of the JK flip-flop is connected to the input of the D flip-flop. Initially, the output of the D flip-flop is set to logic one and the output of the JK flip-flop is cleared. Which one of the following is the bit sequence (including the initial state) generated at the $Q$ output of the JK flip-flop when the flip-flops are connected to a free-running common clock? Assume that J = K = 1 is the toggle mode and J = K = 0 is the state-holding mode of the JK flip-flop. Both the flip-flops have non-zero propagation delays.

- **(A)** 0110110...
- **(B)** 0100100...
- **(C)** 011101110...
- **(D)** 011001100...

### 5. GATE CSE 2015 Set 2 · Q17

**Topic:** Sequential Circuits (02.04)  
*NAT, 1 mark*

The minimum number of JK flip-flops required to construct a synchronous counter with the count sequence (0,0,1,1,2,2,3,3,0,0,…) is \_\_\_\_\_\_.

### 6. GATE CSE 2015 Set 2 · Q55

**Topic:** Minimization (02.02)  
*NAT, 2 marks*

The number of min-terms after minimizing the following Boolean expression is \_\_\_\_\_\_.

$[D'+AB'+A'C+AC'D+A'C'D]'$

### 7. GATE CSE 2015 Set 2 · Q65

**Topic:** Combinational Circuits (02.03)  
*NAT, 2 marks*

A half adder is implemented with XOR and AND gates. A full adder is implemented with two half adders and one OR gate. The propagation delay of an XOR gate is twice that of an AND/OR gate. The propagation delay of an AND/OR gate is 1.2 microseconds. A 4-bit ripple-carry binary adder is implemented by using four full adders. The total propagation time of this 4-bit binary adder in microseconds is \_\_\_\_\_\_.

### 8. GATE CSE 2015 Set 3 · Q16

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Let # be a binary operator defined as

$X\#Y=X'+Y'$ where $X$ and $Y$ are Boolean variables.

Consider the following two statements.

(S1) $(P\#Q)\#R=P\#(Q\#R)$

(S2) $Q\#R=R\#Q$

Which of the following is/are true for the Boolean variables $P$, $Q$ and $R$?

- **(A)** Only S1 is true
- **(B)** Only S2 is true
- **(C)** Both S1 and S2 are true
- **(D)** Neither S1 nor S2 are true

### 9. GATE CSE 2015 Set 3 · Q40

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

Given the function $F=P'+QR$, where $F$ is a function in three Boolean variables $P$, $Q$ and $R$ and $P'=\,!P$, consider the following statements.

(S1) $F=\sum(4,5,6)$

(S2) $F=\sum(0,1,2,3,7)$

(S3) $F=\prod(4,5,6)$

(S4) $F=\prod(0,1,2,3,7)$

Which of the following is true?

- **(A)** (S1)- False, (S2)- True, (S3)- True, (S4)- False
- **(B)** (S1)- True, (S2)- False, (S3)- False, (S4)- True
- **(C)** (S1)- False, (S2)- False, (S3)- True, (S4)- True
- **(D)** (S1)- True, (S2)- True, (S3)- False, (S4)- False

### 10. GATE CSE 2015 Set 3 · Q59

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 2 marks*

Consider the equation $(43)_x=(y3)_8$ where $x$ and $y$ are unknown. The number of possible solutions is \_\_\_\_\_\_.

### 11. GATE CSE 2015 Set 3 · Q61

**Topic:** Probability with an XOR function (outside the 2027 Digital Logic syllabus)  
*NAT, 2 marks*

Suppose $X_i$ for $i=1,2,3$ are independent and identically distributed random variables whose probability mass functions are $\Pr[X_i=0]=\Pr[X_i=1]=1/2$ for $i=1,2,3$. Define another random variable $Y=X_1X_2\oplus X_3$, where $\oplus$ denotes XOR. Then

$\Pr[Y=0|X_3=0]=$ \_\_\_\_\_\_.

### 12. GATE CSE 2015 Set 3 · Q62

**Topic:** Minimization (02.02)  
*NAT, 2 marks*

The total number of prime implicants of the function $f(w,x,y,z)=\sum(0,2,4,5,6,10)$ is \_\_\_\_\_\_.

</details>

<details>
<summary><b>2014</b> · 16 questions</summary>

### 1. GATE CSE 2014 Set 1 · Q7

**Topic:** Minimization (02.02)  
*MCQ, 1 mark*

Consider the following Boolean expression for $F$:

$F(P,Q,R,S)=PQ+\bar PQR+\bar PQ\bar RS$

The minimal sum-of-products form of $F$ is

- **(A)** $PQ+QR+QS$
- **(B)** $P+Q+R+S$
- **(C)** $\bar P+\bar Q+\bar R+\bar S$
- **(D)** $\bar PR+\bar P\bar RS+P$

### 2. GATE CSE 2014 Set 1 · Q8

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

The base (or radix) of the number system such that the following equation holds is \_\_\_\_\_\_.

$$\frac{312}{20}=13.1$$

### 3. GATE CSE 2014 Set 1 · Q45

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Consider the 4-to-1 multiplexer with two select lines $S_1$ and $S_0$ given below.

<svg viewBox="0 0 300 235" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="18" width="120" height="130" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="78" font-size="13" text-anchor="middle" fill="#111">4-to-1</text><text x="152" y="96" font-size="13" text-anchor="middle" fill="#111">Multiplexer</text><path d="M40 38 L85 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 38 L79.0 34.8 L79.0 41.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="94" y="42" font-size="12" text-anchor="middle" fill="#111">0</text><text x="28" y="42" font-size="13" text-anchor="middle" fill="#111">0</text><path d="M40 64 L85 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 64 L79.0 60.8 L79.0 67.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="94" y="68" font-size="12" text-anchor="middle" fill="#111">1</text><text x="28" y="68" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M40 90 L85 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 90 L79.0 86.8 L79.0 93.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="94" y="94" font-size="12" text-anchor="middle" fill="#111">2</text><text x="28" y="94" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M40 116 L85 116" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 116 L79.0 112.8 L79.0 119.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="94" y="120" font-size="12" text-anchor="middle" fill="#111">3</text><text x="28" y="120" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M23.5 107.5 L32.5 107.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M205 80 L262 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M262 80 L256.0 76.8 L256.0 83.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="276" y="85" font-size="14" text-anchor="middle" fill="#111">F</text><text x="125" y="140" font-size="12" text-anchor="middle" fill="#111">S₁</text><text x="158" y="140" font-size="12" text-anchor="middle" fill="#111">S₀</text><path d="M125 200 L125 148" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 148 L128.2 154.0 L121.8 154.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="125" y="217" font-size="14" text-anchor="middle" fill="#111">P</text><path d="M158 200 L158 148" fill="none" stroke="#111" stroke-width="1.6"/><path d="M158 148 L161.2 154.0 L154.8 154.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="158" y="217" font-size="14" text-anchor="middle" fill="#111">Q</text></svg>

The minimal sum-of-products form of the Boolean expression for the output $F$ of the multiplexer is

- **(A)** $\bar PQ+Q\bar R+P\bar QR$
- **(B)** $\bar PQ+\bar PQ\bar R+PQ\bar R+P\bar QR$
- **(C)** $\bar PQR+\bar PQ\bar R+Q\bar R+P\bar QR$
- **(D)** $PQ\bar R$

### 4. GATE CSE 2014 Set 1 · Q50

**Topic:** Boolean Algebra (02.01)  
*NAT, 2 marks*

Let $S$ denote the set of all functions $f:\{0,1\}^4\to\{0,1\}$. Denote by $N$ the number of functions from $S$ to the set $\{0,1\}$. The value of $\log_2\log_2N$ is \_\_\_\_\_\_.

### 5. GATE CSE 2014 Set 2 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

The dual of a Boolean function $F(x_1,x_2,\ldots,x_n,+,\cdot,')$, written as $F^D$, is the same expression as that of $F$ with $+$ and $\cdot$ swapped. $F$ is said to be self-dual if $F=F^D$. The number of self-dual functions with $n$ Boolean variables is

- **(A)** $2^n$
- **(B)** $2^{n-1}$
- **(C)** $2^{2^n}$
- **(D)** $2^{2^{n-1}}$

### 6. GATE CSE 2014 Set 2 · Q7

**Topic:** Sequential Circuits (02.04)  
*MCQ, 1 mark*

Let $k=2^n$. A circuit is built by giving the output of an $n$-bit binary counter as input to an $n$-to-$2^n$ bit decoder. This circuit is equivalent to a

- **(A)** $k$-bit binary up counter.
- **(B)** $k$-bit binary down counter.
- **(C)** $k$-bit ring counter.
- **(D)** $k$-bit Johnson counter.

### 7. GATE CSE 2014 Set 2 · Q8

**Topic:** Number Representation and Arithmetic (02.05)  
*NAT, 1 mark*

Consider the equation $(123)_5=(x8)_y$ with $x$ and $y$ as unknown. The number of possible solutions is \_\_\_\_\_\_.

### 8. GATE CSE 2014 Set 2 · Q10

**Topic:** C code on bits (outside the 2027 Digital Logic syllabus)  
*NAT, 1 mark*

Consider the function `func` shown below:

```c
int func(int num) {
   int count = 0;
   while (num) {
      count++;
      num>>= 1;
   }
   return (count);
}
```

The value returned by `func(435)` is \_\_\_\_\_\_.

### 9. GATE CSE 2014 Set 2 · Q11

**Topic:** C code with unsigned numbers (outside the 2027 Digital Logic syllabus)  
*MCQ, 1 mark*

Suppose `n` and `p` are `unsigned int` variables in a C program. We wish to set `p` to <sup>n</sup>C<sub>3</sub>. If `n` is large, which one of the following statements is most likely to set `p` correctly?

- **(A)** `p = n * (n-1) * (n-2) / 6;`
- **(B)** `p = n * (n-1) / 2 * (n-2) / 3;`
- **(C)** `p = n * (n-1) / 3 * (n-2) / 2;`
- **(D)** `p = n * (n-1) * (n-2) / 6.0;`

### 10. GATE CSE 2014 Set 2 · Q45

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

The value of a *float* type variable is represented using the single-precision 32-bit floating point format of IEEE-754 standard that uses 1 bit for sign, 8 bits for biased exponent and 23 bits for mantissa. A *float* type variable $X$ is assigned the decimal value of $-14.25$. The representation of $X$ in hexadecimal notation is

- **(A)** C1640000H
- **(B)** 416C0000H
- **(C)** 41640000H
- **(D)** C16C0000H

### 11. GATE CSE 2014 Set 2 · Q53

**Topic:** Propositional logic with Boolean expressions (outside the 2027 Digital Logic syllabus)  
*MCQ, 2 marks*

Which one of the following Boolean expressions is NOT a tautology?

- **(A)** $((a\to b)\wedge(b\to c))\to(a\to c)$
- **(B)** $(a\leftrightarrow c)\to(\backsim b\to(a\wedge c))$
- **(C)** $(a\wedge b\wedge c)\to(c\vee a)$
- **(D)** $a\to(b\to a)$

### 12. GATE CSE 2014 Set 3 · Q7

**Topic:** Minimization (02.02)  
*MCQ, 1 mark*

Consider the following minterm expression for $F$:

$F(P,Q,R,S)=$ $\sum0,2,5,7,8,10,13,15$

The minterms 2, 7, 8 and 13 are 'do not care' terms. The minimal sum-of-products form for $F$ is

- **(A)** $Q\bar S+\bar QS$
- **(B)** $\bar Q\bar S+QS$
- **(C)** $\bar Q\bar R\bar S+\bar QR\bar S+Q\bar RS+QRS$
- **(D)** $\bar P\bar Q\bar S+\bar PQS+PQS+P\bar Q\bar S$

### 13. GATE CSE 2014 Set 3 · Q8

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

Consider the following combinational function block involving four Boolean variables `x`, `y`, `a`, `b` where `x`, `a`, `b` are inputs and `y` is the output.

```text
f (x, y, a, b)
{
    if (x is 1) y = a;
    else y = b;
}
```

Which one of the following digital logic blocks is the most suitable for implementing this function?

- **(A)** Full adder
- **(B)** Priority encoder
- **(C)** Multiplexor
- **(D)** Flip-flop

### 14. GATE CSE 2014 Set 3 · Q45

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

<svg viewBox="0 0 385 200" width="385" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="80" y="55" width="52" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="90" y="76" font-size="13" text-anchor="middle" fill="#111">J</text><text x="90" y="122" font-size="13" text-anchor="middle" fill="#111">K</text><text x="119" y="76" font-size="13" text-anchor="middle" fill="#111">Q₂</text><text x="119" y="122" font-size="13" text-anchor="middle" fill="#111">Q₂</text><path d="M111.5 109.5 L126.5 109.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M66 92 L80 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 92 L74.0 88.8 L74.0 95.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M80 86 L89 92 L80 98" fill="none" stroke="#111" stroke-width="1.6"/><text x="60" y="96" font-size="12" text-anchor="middle" fill="#111">C</text><rect x="190" y="55" width="52" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="200" y="76" font-size="13" text-anchor="middle" fill="#111">J</text><text x="200" y="122" font-size="13" text-anchor="middle" fill="#111">K</text><text x="229" y="76" font-size="13" text-anchor="middle" fill="#111">Q₁</text><text x="229" y="122" font-size="13" text-anchor="middle" fill="#111">Q₁</text><path d="M221.5 109.5 L236.5 109.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M176 92 L190 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 92 L184.0 88.8 L184.0 95.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M190 86 L199 92 L190 98" fill="none" stroke="#111" stroke-width="1.6"/><text x="170" y="96" font-size="12" text-anchor="middle" fill="#111">C</text><rect x="300" y="55" width="52" height="82" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="310" y="76" font-size="13" text-anchor="middle" fill="#111">J</text><text x="310" y="122" font-size="13" text-anchor="middle" fill="#111">K</text><text x="339" y="76" font-size="13" text-anchor="middle" fill="#111">Q₀</text><text x="339" y="122" font-size="13" text-anchor="middle" fill="#111">Q₀</text><path d="M331.5 109.5 L346.5 109.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M286 92 L300 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 92 L294.0 88.8 L294.0 95.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M300 86 L309 92 L300 98" fill="none" stroke="#111" stroke-width="1.6"/><text x="280" y="96" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M132 72 L190 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 72 L184.0 68.8 L184.0 75.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M132 118 L190 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 118 L184.0 114.8 L184.0 121.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M242 72 L300 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 72 L294.0 68.8 L294.0 75.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M352 72 L374 72 L374 20 L48 20 L48 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M48 20 L48 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M48 118 L80 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 118 L74.0 114.8 L74.0 121.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M242 118 L268 118 L268 178 L12 178 L12 72 L42 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 72 A6 6 0 0 1 54 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M54 72 L80 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 72 L74.0 68.8 L74.0 75.2 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M352 118 L370 118 L370 160 L284 160 L284 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M284 118 L300 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 118 L294.0 114.8 L294.0 121.2 Z" fill="#111" stroke="#111" stroke-width="1"/></svg>

The above synchronous sequential circuit built using JK flip-flops is initialized with $Q_2Q_1Q_0=000$. The state sequence for this circuit for the next 3 clock cycles is

- **(A)** 001, 010, 011
- **(B)** 111, 110, 101
- **(C)** 100, 110, 111
- **(D)** 100, 011, 001

### 15. GATE CSE 2014 Set 3 · Q55

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

Let $\oplus$ denote the Exclusive OR (XOR) operation. Let '1' and '0' denote the binary constants. Consider the following Boolean expression for $F$ over two variables $P$ and $Q$:

$F(P,Q)=((1\oplus P)\oplus(P\oplus Q))$ $\oplus\,((P\oplus Q)\oplus(Q\oplus0))$

The equivalent expression for $F$ is

- **(A)** $P+Q$
- **(B)** $\overline{P+Q}$
- **(C)** $P\oplus Q$
- **(D)** $\overline{P\oplus Q}$

### 16. GATE CSE 2014 Set 3 · Q10 (General Aptitude)

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

Consider the equation: $(7526)_8-(Y)_8=(4364)_8$, where $(X)_N$ stands for X to the base N. Find Y.

- **(A)** 1634
- **(B)** 1737
- **(C)** 3142
- **(D)** 3162

</details>

<details>
<summary><b>2013</b> · 4 questions</summary>

### 1. GATE CSE 2013 · Q4

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The smallest integer that can be represented by an 8-bit number in 2's complement form is

- **(A)** -256
- **(B)** -128
- **(C)** -127
- **(D)** 0

### 2. GATE CSE 2013 · Q5

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

In the following truth table, V = 1 if and only if the input is valid.

<table>
<thead>
<tr><th colspan="4">Inputs</th><th colspan="3">Outputs</th></tr>
<tr><th>D<sub>0</sub></th><th>D<sub>1</sub></th><th>D<sub>2</sub></th><th>D<sub>3</sub></th><th>X<sub>0</sub></th><th>X<sub>1</sub></th><th>V</th></tr>
</thead>
<tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>x</td><td>x</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>x</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>x</td><td>x</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>x</td><td>x</td><td>x</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
</tbody>
</table>

What function does the truth table represent?

- **(A)** Priority encoder
- **(B)** Decoder
- **(C)** Multiplexer
- **(D)** Demultiplexer

### 3. GATE CSE 2013 · Q21

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Which one of the following expressions does **NOT** represent exclusive NOR of $x$ and $y$?

- **(A)** $xy+x'y'$
- **(B)** $x\oplus y'$
- **(C)** $x'\oplus y$
- **(D)** $x'\oplus y'$

### 4. GATE CSE 2013 · Q46

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

A RAM chip has a capacity of 1024 words of 8 bits each (1K × 8). The number of 2 × 4 decoders with enable line needed to construct a 16K × 16 RAM from 1K × 8 RAM is

- **(A)** 4
- **(B)** 5
- **(C)** 6
- **(D)** 7

</details>

<details>
<summary><b>2012</b> · 4 questions</summary>

### 1. GATE CSE 2012 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

The truth table

| X | Y | f (X, Y) |
|:-:|:-:|:-:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

represents the Boolean function

- **(A)** X
- **(B)** X + Y
- **(C)** X $\oplus$ Y
- **(D)** Y

### 2. GATE CSE 2012 · Q7

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

The decimal value 0.5 in IEEE single precision floating point representation has

- **(A)** fraction bits of 000…000 and exponent value of 0
- **(B)** fraction bits of 000…000 and exponent value of −1
- **(C)** fraction bits of 100…000 and exponent value of 0
- **(D)** no exact representation

### 3. GATE CSE 2012 · Q19

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

The amount of ROM needed to implement a 4 bit multiplier is

- **(A)** 64 bits
- **(B)** 128 bits
- **(C)** 1 Kbits
- **(D)** 2 Kbits

### 4. GATE CSE 2012 · Q30

**Topic:** Minimization (02.02)  
*MCQ, 2 marks*

What is the minimal form of the Karnaugh map shown below? Assume that **X** denotes a don't care term.

<svg viewBox="0 0 254 196" width="254" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M24 16 L58 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="52" y="26" font-size="13" text-anchor="middle" fill="#111">ab</text><text x="24" y="44" font-size="13" text-anchor="middle" fill="#111">cd</text><text x="81.0" y="42" font-size="12" text-anchor="middle" fill="#111">00</text><text x="40" y="72" font-size="12" text-anchor="middle" fill="#111">00</text><rect x="58" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="58" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="106" font-size="14" text-anchor="middle" fill="#111">X</text><rect x="58" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="58" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="174" font-size="14" text-anchor="middle" fill="#111">1</text><text x="127.0" y="42" font-size="12" text-anchor="middle" fill="#111">01</text><text x="40" y="106" font-size="12" text-anchor="middle" fill="#111">01</text><rect x="104" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="72" font-size="14" text-anchor="middle" fill="#111">X</text><rect x="104" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="174" font-size="14" text-anchor="middle" fill="#111"> </text><text x="173.0" y="42" font-size="12" text-anchor="middle" fill="#111">11</text><text x="40" y="140" font-size="12" text-anchor="middle" fill="#111">11</text><rect x="150" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="72" font-size="14" text-anchor="middle" fill="#111">X</text><rect x="150" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="174" font-size="14" text-anchor="middle" fill="#111"> </text><text x="219.0" y="42" font-size="12" text-anchor="middle" fill="#111">10</text><text x="40" y="174" font-size="12" text-anchor="middle" fill="#111">10</text><rect x="196" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="196" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="106" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="196" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="196" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="174" font-size="14" text-anchor="middle" fill="#111">X</text></svg>

- **(A)** $\bar b\bar d$
- **(B)** $\bar b\bar d+\bar b\bar c$
- **(C)** $\bar b\bar d+a\bar b\bar cd$
- **(D)** $\bar b\bar d+\bar b\bar c+\bar c\bar d$

</details>

<details>
<summary><b>2011</b> · 7 questions</summary>

### 1. GATE CSE 2011 · Q13

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

Which one of the following circuits is **NOT** equivalent to a 2-input XNOR (exclusive NOR) gate?

<svg viewBox="0 0 382 235" width="382" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="14" y="22" font-size="13" text-anchor="middle" fill="#111">(A)</text><path d="M14 42 L35 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M14 58 L35 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M35 35 Q60 35 74 50 Q60 65 35 65 Q45 50 35 35 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M29 35 Q39 50 29 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M74 50 L88 50" fill="none" stroke="#111" stroke-width="1.6"/><path d="M88 40 L106 50 L88 60 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="109.6" cy="50" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M113.2 50 L130 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="22" font-size="13" text-anchor="middle" fill="#111">(B)</text><path d="M172 42 L188 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M188 32 L206 42 L188 52 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="209.6" cy="42" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M213.2 42 L228 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M172 64 L188 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M188 54 L206 64 L188 74 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="209.6" cy="64" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M213.2 64 L222 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M228 42 L228 45 L238 45" fill="none" stroke="#111" stroke-width="1.6"/><path d="M222 64 L228 64 L228 61 L238 61" fill="none" stroke="#111" stroke-width="1.6"/><path d="M237 38 Q262 38 276 53 Q262 68 237 68 Q247 53 237 38 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M231 38 Q241 53 231 68" fill="none" stroke="#111" stroke-width="1.6"/><path d="M276 53 L288 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M288 43 L306 53 L288 63 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="309.6" cy="53" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M313.2 53 L332 53" fill="none" stroke="#111" stroke-width="1.6"/><text x="14" y="112" font-size="13" text-anchor="middle" fill="#111">(C)</text><path d="M14 132 L30 132" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 122 L48 132 L30 142 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="51.6" cy="132" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M55.2 132 L72 132" fill="none" stroke="#111" stroke-width="1.6"/><path d="M14 148 L72 148" fill="none" stroke="#111" stroke-width="1.6"/><path d="M72 125 Q97 125 111 140 Q97 155 72 155 Q82 140 72 125 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M66 125 Q76 140 66 155" fill="none" stroke="#111" stroke-width="1.6"/><path d="M111 140 L130 140" fill="none" stroke="#111" stroke-width="1.6"/><text x="160" y="112" font-size="13" text-anchor="middle" fill="#111">(D)</text><path d="M150 132 L222 132" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="166" cy="132" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M166 132 L166 154" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 154 A6 6 0 0 0 166 166" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 166 L166 208 L220 208" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 160 L178 160" fill="none" stroke="#111" stroke-width="1.6"/><path d="M178 150 L196 160 L178 170 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="199.6" cy="160" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M203.2 160 L212 160" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="212" cy="160" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M212 148 L212 192" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 148 L222 148" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 192 L220 192" fill="none" stroke="#111" stroke-width="1.6"/><path d="M222 125 H240 A15 15 0 0 1 240 155 H222 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M255 140 L260 140" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 130 L278 140 L260 150 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="281.6" cy="140" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M285.2 140 L288 140 L288 162 L294 162" fill="none" stroke="#111" stroke-width="1.6"/><path d="M214 185 Q239 185 253 200 Q239 215 214 215 Q224 200 214 185 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M253 200 L288 200 L288 178 L294 178" fill="none" stroke="#111" stroke-width="1.6"/><path d="M294 155 H312 A15 15 0 0 1 312 185 H294 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M327 170 L338 170" fill="none" stroke="#111" stroke-width="1.6"/><path d="M338 160 L356 170 L338 180 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="359.6" cy="170" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M363.2 170 L379 170" fill="none" stroke="#111" stroke-width="1.6"/></svg>

- **(A)** Circuit (A) in the figure
- **(B)** Circuit (B) in the figure
- **(C)** Circuit (C) in the figure
- **(D)** Circuit (D) in the figure

### 2. GATE CSE 2011 · Q14

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

The simplified SOP (Sum of Product) form of the Boolean expression

$(P+\bar Q+\bar R).(P+\bar Q+R).(P+Q+\bar R)$ is

- **(A)** $(\bar P.Q+\bar R)$
- **(B)** $(P+\bar Q.\bar R)$
- **(C)** $(\bar P.Q+R)$
- **(D)** $(P.Q+R)$

### 3. GATE CSE 2011 · Q15

**Topic:** Sequential Circuits (02.04)  
*MCQ, 1 mark*

The minimum number of D flip-flops needed to design a mod-258 counter is

- **(A)** 9
- **(B)** 8
- **(C)** 512
- **(D)** 258

### 4. GATE CSE 2011 · Q48

**Topic:** C code on digits of a number in base r (outside the 2027 Digital Logic syllabus)  
*MCQ, 2 marks*

Consider the following recursive C function that takes two arguments.

```c
unsigned int foo(
   unsigned int n,
   unsigned int r) {
   if (n>0)
      return ((n%r)
              + foo(n/r, r));
   else return 0;
}
```

What is the return value of the function `foo` when it is called as `foo(345, 10)`?

- **(A)** 345
- **(B)** 12
- **(C)** 5
- **(D)** 3

### 5. GATE CSE 2011 · Q49

**Topic:** C code on digits of a number in base r (outside the 2027 Digital Logic syllabus)  
*MCQ, 2 marks*

*(Same function as in the previous question.)*

Consider the following recursive C function that takes two arguments.

```c
unsigned int foo(
   unsigned int n,
   unsigned int r) {
   if (n>0)
      return ((n%r)
              + foo(n/r, r));
   else return 0;
}
```

What is the return value of the function `foo` when it is called as `foo(513, 2)`?

- **(A)** 9
- **(B)** 8
- **(C)** 5
- **(D)** 2

### 6. GATE CSE 2011 · Q50

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Consider the following circuit involving three D-type flip-flops used in a certain type of counter configuration.

<svg viewBox="0 0 330 415" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="140" y="55" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="75" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="75" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="121" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 109.5 L194.5 109.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 99 L140 99" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 93 L149 99 L140 105" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="115" font-size="11" text-anchor="end" fill="#111">clock</text><rect x="140" y="180" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="200" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="200" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="246" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 234.5 L194.5 234.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 224 L140 224" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 218 L149 224 L140 230" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="240" font-size="11" text-anchor="end" fill="#111">clock</text><rect x="140" y="305" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="325" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="325" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="371" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 359.5 L194.5 359.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 349 L140 349" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 343 L149 349 L140 355" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="365" font-size="11" text-anchor="end" fill="#111">clock</text><text x="222" y="64" font-size="14" text-anchor="middle" fill="#111">P</text><text x="222" y="189" font-size="14" text-anchor="middle" fill="#111">Q</text><text x="222" y="314" font-size="14" text-anchor="middle" fill="#111">R</text><path d="M202 71 L235 71 L235 14 L20 14 L20 204 L74 204" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 321 L247 321" fill="none" stroke="#111" stroke-width="1.6"/><path d="M247 321 A6 6 0 0 1 259 321" fill="none" stroke="#111" stroke-width="1.6"/><path d="M259 321 L290 321 L290 30 L241 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M241 30 A6 6 0 0 0 229 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M229 30 L45 30 L45 188 L74 188" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="45" cy="71" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M45 71 L140 71" fill="none" stroke="#111" stroke-width="1.6"/><path d="M68 181 Q93 181 107 196 Q93 211 68 211 Q78 196 68 181 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="110.6" cy="196" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M114.2 196 L140 196" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 196 L253 196 L253 405 L20 405 L20 313 L74 313" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 365 L228 365 L228 392 L38 392 L38 329 L74 329" fill="none" stroke="#111" stroke-width="1.6"/><path d="M74 306 H92 A15 15 0 0 1 92 336 H74 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M107 321 L140 321" fill="none" stroke="#111" stroke-width="1.6"/></svg>

If at some instance prior to the occurrence of the clock edge, $P$, $Q$ and $R$ have a value 0, 1 and 0 respectively, what shall be the value of $PQR$ after the clock edge?

- **(A)** 000
- **(B)** 001
- **(C)** 010
- **(D)** 011

### 7. GATE CSE 2011 · Q51

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

*(Same circuit as in the previous question.)*

Consider the following circuit involving three D-type flip-flops used in a certain type of counter configuration.

<svg viewBox="0 0 330 415" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="140" y="55" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="75" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="75" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="121" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 109.5 L194.5 109.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 99 L140 99" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 93 L149 99 L140 105" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="115" font-size="11" text-anchor="end" fill="#111">clock</text><rect x="140" y="180" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="200" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="200" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="246" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 234.5 L194.5 234.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 224 L140 224" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 218 L149 224 L140 230" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="240" font-size="11" text-anchor="end" fill="#111">clock</text><rect x="140" y="305" width="62" height="74" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="152" y="325" font-size="12" text-anchor="middle" fill="#111">D</text><text x="190" y="325" font-size="12" text-anchor="middle" fill="#111">Q</text><text x="190" y="371" font-size="12" text-anchor="middle" fill="#111">Q</text><path d="M185.5 359.5 L194.5 359.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M130 349 L140 349" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 343 L149 349 L140 355" fill="none" stroke="#111" stroke-width="1.6"/><text x="126" y="365" font-size="11" text-anchor="end" fill="#111">clock</text><text x="222" y="64" font-size="14" text-anchor="middle" fill="#111">P</text><text x="222" y="189" font-size="14" text-anchor="middle" fill="#111">Q</text><text x="222" y="314" font-size="14" text-anchor="middle" fill="#111">R</text><path d="M202 71 L235 71 L235 14 L20 14 L20 204 L74 204" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 321 L247 321" fill="none" stroke="#111" stroke-width="1.6"/><path d="M247 321 A6 6 0 0 1 259 321" fill="none" stroke="#111" stroke-width="1.6"/><path d="M259 321 L290 321 L290 30 L241 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M241 30 A6 6 0 0 0 229 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M229 30 L45 30 L45 188 L74 188" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="45" cy="71" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M45 71 L140 71" fill="none" stroke="#111" stroke-width="1.6"/><path d="M68 181 Q93 181 107 196 Q93 211 68 211 Q78 196 68 181 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="110.6" cy="196" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M114.2 196 L140 196" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 196 L253 196 L253 405 L20 405 L20 313 L74 313" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 365 L228 365 L228 392 L38 392 L38 329 L74 329" fill="none" stroke="#111" stroke-width="1.6"/><path d="M74 306 H92 A15 15 0 0 1 92 336 H74 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M107 321 L140 321" fill="none" stroke="#111" stroke-width="1.6"/></svg>

If all the flip-flops were reset to 0 at power on, what is the total number of distinct outputs (states) represented by $PQR$ generated by the counter?

- **(A)** 3
- **(B)** 4
- **(C)** 5
- **(D)** 6

</details>

<details>
<summary><b>2010</b> · 6 questions</summary>

### 1. GATE CSE 2010 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

The minterm expansion of $f(P,Q,R)=PQ+Q\overline{R}+P\overline{R}$ is

- **(A)** $m_2+m_4+m_6+m_7$
- **(B)** $m_0+m_1+m_3+m_5$
- **(C)** $m_0+m_1+m_6+m_7$
- **(D)** $m_2+m_3+m_4+m_5$

### 2. GATE CSE 2010 · Q8

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

$P$ is a 16-bit signed integer. The 2's complement representation of $P$ is (F87B)<sub>16</sub>. The 2's complement representation of 8*$P$ is

- **(A)** (C3D8)<sub>16</sub>
- **(B)** (187B)<sub>16</sub>
- **(C)** (F878)<sub>16</sub>
- **(D)** (987B)<sub>16</sub>

### 3. GATE CSE 2010 · Q9

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

The Boolean expression for the output $f$ of the multiplexer shown below is

<svg viewBox="0 0 270 215" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M105 15 L185 42 V122 L105 150 Z" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><path d="M45 38 L105 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M105 38 L99.0 34.8 L99.0 41.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="113" y="42" font-size="12" text-anchor="middle" fill="#111">0</text><text x="34" y="42" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M45 64 L105 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M105 64 L99.0 60.8 L99.0 67.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="113" y="68" font-size="12" text-anchor="middle" fill="#111">1</text><text x="34" y="68" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M29.5 55.5 L38.5 55.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M45 90 L105 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M105 90 L99.0 86.8 L99.0 93.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="113" y="94" font-size="12" text-anchor="middle" fill="#111">2</text><text x="34" y="94" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M29.5 81.5 L38.5 81.5" fill="none" stroke="#111" stroke-width="1.1"/><path d="M45 116 L105 116" fill="none" stroke="#111" stroke-width="1.6"/><path d="M105 116 L99.0 112.8 L99.0 119.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="113" y="120" font-size="12" text-anchor="middle" fill="#111">3</text><text x="34" y="120" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M185 82 L235 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M235 82 L229.0 78.8 L229.0 85.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="247" y="86" font-size="14" text-anchor="middle" fill="#111">f</text><text x="135" y="128" font-size="12" text-anchor="middle" fill="#111">S₁</text><text x="166" y="118" font-size="12" text-anchor="middle" fill="#111">S₀</text><path d="M135 188 L135 140" fill="none" stroke="#111" stroke-width="1.6"/><path d="M135 140 L138.2 146.0 L131.8 146.0 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M166 188 L166 129" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 129 L169.2 135.0 L162.8 135.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="135" y="204" font-size="13" text-anchor="middle" fill="#111">P</text><text x="166" y="204" font-size="13" text-anchor="middle" fill="#111">Q</text></svg>

- **(A)** $\overline{P\oplus Q\oplus R}$
- **(B)** $P\oplus Q\oplus R$
- **(C)** $P+Q+R$
- **(D)** $\overline{P+Q+R}$

### 4. GATE CSE 2010 · Q31

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

What is the boolean expression for the output $f$ of the combinational logic circuit of NOR gates given below?

<svg viewBox="0 0 320 250" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="26" font-size="13" text-anchor="middle" fill="#111">P</text><text x="12" y="42" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M22 22 L48 22" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 38 L48 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 15 Q67 15 81 30 Q67 45 42 45 Q52 30 42 15 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="84.6" cy="30" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M88.2 30 L108 30 L108 52 L131 52" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="86" font-size="13" text-anchor="middle" fill="#111">Q</text><text x="12" y="102" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M22 82 L48 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 98 L48 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 75 Q67 75 81 90 Q67 105 42 105 Q52 90 42 75 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="84.6" cy="90" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M88.2 90 L108 90 L108 68 L131 68" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="156" font-size="13" text-anchor="middle" fill="#111">P</text><text x="12" y="172" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M22 152 L48 152" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 168 L48 168" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 145 Q67 145 81 160 Q67 175 42 175 Q52 160 42 145 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="84.6" cy="160" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M88.2 160 L108 160 L108 182 L131 182" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="216" font-size="13" text-anchor="middle" fill="#111">Q</text><text x="12" y="232" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M22 212 L48 212" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 228 L48 228" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 205 Q67 205 81 220 Q67 235 42 235 Q52 220 42 205 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="84.6" cy="220" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M88.2 220 L108 220 L108 198 L131 198" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 45 Q150 45 164 60 Q150 75 125 75 Q135 60 125 45 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="167.6" cy="60" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M171.2 60 L195 60 L195 117 L218 117" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 175 Q150 175 164 190 Q150 205 125 205 Q135 190 125 175 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="167.6" cy="190" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M171.2 190 L195 190 L195 133 L218 133" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 110 Q237 110 251 125 Q237 140 212 140 Q222 125 212 110 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="254.6" cy="125" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M258.2 125 L290 125" fill="none" stroke="#111" stroke-width="1.6"/><text x="302" y="129" font-size="14" text-anchor="middle" fill="#111">f</text></svg>

- **(A)** $\overline{Q+R}$
- **(B)** $\overline{P+Q}$
- **(C)** $\overline{P+R}$
- **(D)** $\overline{P+Q+R}$

### 5. GATE CSE 2010 · Q32

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

In the sequential circuit shown below, if the initial value of the output $Q_1Q_0$ is 00, what are the next four values of $Q_1Q_0$?

<svg viewBox="0 0 330 205" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="80" y="45" width="60" height="70" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="91" y="67" font-size="13" text-anchor="middle" fill="#111">T</text><text x="129" y="67" font-size="13" text-anchor="middle" fill="#111">Q</text><rect x="215" y="45" width="60" height="70" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="226" y="67" font-size="13" text-anchor="middle" fill="#111">T</text><text x="264" y="67" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M80 89 L89 95 L80 101" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 89 L224 95 L215 101" fill="none" stroke="#111" stroke-width="1.6"/><text x="33" y="67" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M42 63 L80 63" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="58" cy="63" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M58 63 L58 18 L195 18 L195 63 L215 63" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="99" font-size="12" text-anchor="middle" fill="#111">Clock</text><path d="M46 95 L80 95" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 63 L165 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M165 63 L165 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M165 175 L161.8 169.0 L168.2 169.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="165" y="192" font-size="13" text-anchor="middle" fill="#111">Q₀</text><circle cx="165" cy="95" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M165 95 L215 95" fill="none" stroke="#111" stroke-width="1.6"/><path d="M275 63 L300 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 63 L300 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 175 L296.8 169.0 L303.2 169.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="300" y="192" font-size="13" text-anchor="middle" fill="#111">Q₁</text></svg>

- **(A)** 11,10,01,00
- **(B)** 10,11,01,00
- **(C)** 10,00,01,11
- **(D)** 11,10,00,01

### 6. GATE CSE 2010 · Q61 (General Aptitude)

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 2 marks*

If 137 + 276 = 435 how much is 731 + 672?

- **(A)** 534
- **(B)** 1403
- **(C)** 1623
- **(D)** 1513

</details>

<details>
<summary><b>2009</b> · 3 questions</summary>

### 1. GATE CSE 2009 · Q5

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

$(1217)_8$ is equivalent to

- **(A)** $(1217)_{16}$
- **(B)** $(028F)_{16}$
- **(C)** $(2297)_{10}$
- **(D)** $(0B17)_{16}$

### 2. GATE CSE 2009 · Q6

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

What is the minimum number of gates required to implement the Boolean function (AB + C) if we have to use only 2-input NOR gates?

- **(A)** 2
- **(B)** 3
- **(C)** 4
- **(D)** 5

### 3. GATE CSE 2009 · Q27

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

Given the following state table of an FSM with two states A and B, one input and one output:

<table>
<thead>
<tr><th colspan="2">Present State</th><th>Input</th><th colspan="2">Next State</th><th>Output</th></tr>
<tr><th>A</th><th>B</th><th></th><th>A</th><th>B</th><th></th></tr>
</thead>
<tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
</tbody>
</table>

If the initial state is A = 0, B = 0, what is the minimum length of an input string which will take the machine to the state A = 0, B = 1 with Output = 1?

- **(A)** 3
- **(B)** 4
- **(C)** 5
- **(D)** 6

</details>

<details>
<summary><b>2008</b> · 5 questions</summary>

### 1. GATE CSE 2008 · Q4

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

In the IEEE floating point representation the hexadecimal value 0x00000000 corresponds to

- **(A)** the normalized value $2^{-127}$
- **(B)** the normalized value $2^{-126}$
- **(C)** the normalized value +0
- **(D)** the special value +0

### 2. GATE CSE 2008 · Q5

**Topic:** Minimization (02.02)  
*MCQ, 1 mark*

In the Karnaugh map shown below, X denotes a don't care term. What is the minimal form of the function represented by the Karnaugh map?

<svg viewBox="0 0 254 196" width="254" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M24 16 L58 50" fill="none" stroke="#111" stroke-width="1.6"/><text x="52" y="26" font-size="13" text-anchor="middle" fill="#111">ab</text><text x="24" y="44" font-size="13" text-anchor="middle" fill="#111">cd</text><text x="81.0" y="42" font-size="12" text-anchor="middle" fill="#111">00</text><text x="40" y="72" font-size="12" text-anchor="middle" fill="#111">00</text><rect x="58" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="58" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="106" font-size="14" text-anchor="middle" fill="#111">X</text><rect x="58" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="140" font-size="14" text-anchor="middle" fill="#111">X</text><rect x="58" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="81.0" y="174" font-size="14" text-anchor="middle" fill="#111">1</text><text x="127.0" y="42" font-size="12" text-anchor="middle" fill="#111">01</text><text x="40" y="106" font-size="12" text-anchor="middle" fill="#111">01</text><rect x="104" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="104" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="104" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="127.0" y="174" font-size="14" text-anchor="middle" fill="#111">1</text><text x="173.0" y="42" font-size="12" text-anchor="middle" fill="#111">11</text><text x="40" y="140" font-size="12" text-anchor="middle" fill="#111">11</text><rect x="150" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="72" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="150" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="173.0" y="174" font-size="14" text-anchor="middle" fill="#111"> </text><text x="219.0" y="42" font-size="12" text-anchor="middle" fill="#111">10</text><text x="40" y="174" font-size="12" text-anchor="middle" fill="#111">10</text><rect x="196" y="50" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="72" font-size="14" text-anchor="middle" fill="#111">1</text><rect x="196" y="84" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="106" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="196" y="118" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="140" font-size="14" text-anchor="middle" fill="#111"> </text><rect x="196" y="152" width="46" height="34" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="219.0" y="174" font-size="14" text-anchor="middle" fill="#111">X</text></svg>

- **(A)** $\bar b.\bar d+\bar a.\bar d$
- **(B)** $\bar a.\bar b+\bar b.\bar d+\bar a.b.\bar d$
- **(C)** $\bar b.\bar d+\bar a.b.\bar d$
- **(D)** $\bar a.\bar b+\bar b.\bar d+\bar a.\bar d$

### 3. GATE CSE 2008 · Q6

**Topic:** Number Representation and Arithmetic (02.05)  
*MCQ, 1 mark*

Let $r$ denote number system radix. The only value(s) of $r$ that satisfy the equation $\sqrt{121_r}=11_r$ is/are

- **(A)** decimal 10
- **(B)** decimal 11
- **(C)** decimal 10 and 11
- **(D)** any value > 2

### 4. GATE CSE 2008 · Q8

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

Given f<sub>1</sub>, f<sub>3</sub> and f in canonical sum of products form (in decimal) for the circuit

<svg viewBox="0 0 300 130" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="18" y="34" font-size="13" text-anchor="middle" fill="#111">f₁</text><text x="18" y="50" font-size="13" text-anchor="middle" fill="#111">f₂</text><path d="M30 30 L70 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 46 L70 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 23 H88 A15 15 0 0 1 88 53 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M103 38 L165 38 L165 54 L181 54" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="104" font-size="13" text-anchor="middle" fill="#111">f₃</text><path d="M30 100 L150 100 L150 70 L181 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M175 47 Q200 47 214 62 Q200 77 175 77 Q185 62 175 47 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M214 62 L255 62" fill="none" stroke="#111" stroke-width="1.6"/><text x="266" y="66" font-size="13" text-anchor="middle" fill="#111">f</text></svg>

$f_1=\Sigma m(4,5,6,7,8)$

$f_3=\Sigma m(1,6,15)$

$f=\Sigma m(1,6,8,15)$

then $f_2$ is

- **(A)** $\Sigma m(4,6)$
- **(B)** $\Sigma m(4,8)$
- **(C)** $\Sigma m(6,8)$
- **(D)** $\Sigma m(4,6,8)$

### 5. GATE CSE 2008 · Q26

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

If $P,Q,R$ are Boolean variables, then

$$(P+\bar Q)(P.\bar Q+P.R)(\bar P.\bar R+\bar Q)$$

simplifies to

- **(A)** $P.\bar Q$
- **(B)** $P.\bar R$
- **(C)** $P.\bar Q+R$
- **(D)** $P.\bar R+Q$

</details>

<details>
<summary><b>2007</b> · 8 questions</summary>

### 1. GATE CSE 2007 · Q3

**Topic:** Boolean Algebra (02.01)  
*MCQ, 1 mark*

What is the maximum number of different Boolean functions involving $n$ Boolean variables?

- **(A)** $n^2$
- **(B)** $2^n$
- **(C)** $2^{2^n}$
- **(D)** $2^{n^2}$

### 2. GATE CSE 2007 · Q8

**Topic:** Combinational Circuits (02.03)  
*MCQ, 1 mark*

How many 3-to-8 line decoders with an enable input are needed to construct a 6-to-64 line decoder without using any other logic gates?

- **(A)** 7
- **(B)** 8
- **(C)** 9
- **(D)** 10

### 3. GATE CSE 2007 · Q9

**Topic:** Minimization (02.02)  
*MCQ, 1 mark*

Consider the following Boolean function of four variables:

$f(w,x,y,z)=\sum(1,3,4,6,9,11,12,14)$

The function is

- **(A)** independent of one variable.
- **(B)** independent of two variables.
- **(C)** independent of three variables.
- **(D)** dependent on all the variables.

### 4. GATE CSE 2007 · Q32

**Topic:** Minimization (02.02)  
*MCQ, 2 marks*

Let $f(w,x,y,z)=\sum(0,4,5,7,8,9,13,15)$. Which of the following expressions are **NOT** equivalent to $f$?

(P) $x'y'z'+w'xy'+wy'z+xz$

(Q) $w'y'z'+wx'y'+xz$

(R) $w'y'z'+wx'y'+xyz+xy'z$

(S) $x'y'z'+wx'y'+w'y$

- **(A)** P only
- **(B)** Q and S
- **(C)** R and S
- **(D)** S only

### 5. GATE CSE 2007 · Q33

**Topic:** Boolean Algebra (02.01)  
*MCQ, 2 marks*

Define the connective \* for the Boolean variables $X$ and $Y$ as: $X*Y=XY+X'Y'$. Let $Z=X*Y$. Consider the following expressions $P$, $Q$ and $R$.

$P:\ X=Y*Z$

$Q:\ Y=X*Z$

$R:\ X*Y*Z=1$

Which of the following is **TRUE**?

- **(A)** Only $P$ and $Q$ are valid.
- **(B)** Only $Q$ and $R$ are valid.
- **(C)** Only $P$ and $R$ are valid.
- **(D)** All $P$, $Q$, $R$ are valid.

### 6. GATE CSE 2007 · Q34

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

Suppose only one multiplexer and one inverter are allowed to be used to implement any Boolean function of $n$ variables. What is the minimum size of the multiplexer needed?

- **(A)** $2^n$ line to 1 line
- **(B)** $2^{n+1}$ line to 1 line
- **(C)** $2^{n-1}$ line to 1 line
- **(D)** $2^{n-2}$ line to 1 line

### 7. GATE CSE 2007 · Q35

**Topic:** Combinational Circuits (02.03)  
*MCQ, 2 marks*

In a look-ahead carry generator, the carry generate function $G_i$ and the carry propagate function $P_i$ for inputs $A_i$ and $B_i$ are given by:

$P_i=A_i\oplus B_i$ and $G_i=A_iB_i$

The expressions for the sum bit $S_i$ and the carry bit $C_{i+1}$ of the look-ahead carry adder are given by:

$S_i=P_i\oplus C_i$ and $C_{i+1}=G_i+P_iC_i$, where $C_0$ is the input carry.

Consider a two-level logic implementation of the look-ahead carry generator. Assume that all $P_i$ and $G_i$ are available for the carry generator circuit and that the AND and OR gates can have any number of inputs. The number of AND gates and OR gates needed to implement the look-ahead carry generator for a 4-bit adder with $S_3,S_2,S_1,S_0$ and $C_4$ as its outputs are respectively:

- **(A)** 6, 3
- **(B)** 10, 4
- **(C)** 6, 4
- **(D)** 10, 5

### 8. GATE CSE 2007 · Q36

**Topic:** Sequential Circuits (02.04)  
*MCQ, 2 marks*

The control signal functions of a 4-bit binary counter are given below (where X is "don't care"):

<svg viewBox="0 0 330 160" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="8" y="8" width="54" height="28" fill="#f7e9e0" stroke="#111" stroke-width="1.6"/><text x="35.0" y="27" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Clear</text><rect x="62" y="8" width="54" height="28" fill="#f7e9e0" stroke="#111" stroke-width="1.6"/><text x="89.0" y="27" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Clock</text><rect x="116" y="8" width="50" height="28" fill="#f7e9e0" stroke="#111" stroke-width="1.6"/><text x="141.0" y="27" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Load</text><rect x="166" y="8" width="56" height="28" fill="#f7e9e0" stroke="#111" stroke-width="1.6"/><text x="194.0" y="27" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Count</text><rect x="222" y="8" width="100" height="28" fill="#f7e9e0" stroke="#111" stroke-width="1.6"/><text x="272.0" y="27" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Function</text><rect x="8" y="36" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="35.0" y="55" font-size="13" text-anchor="middle" fill="#111">1</text><rect x="62" y="36" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="89.0" y="55" font-size="13" text-anchor="middle" fill="#111">X</text><rect x="116" y="36" width="50" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="141.0" y="55" font-size="13" text-anchor="middle" fill="#111">X</text><rect x="166" y="36" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="194.0" y="55" font-size="13" text-anchor="middle" fill="#111">X</text><rect x="222" y="36" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="272.0" y="55" font-size="13" text-anchor="middle" fill="#111">Clear to 0</text><rect x="8" y="64" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="35.0" y="83" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="62" y="64" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="89.0" y="83" font-size="13" text-anchor="middle" fill="#111">X</text><rect x="116" y="64" width="50" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="141.0" y="83" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="166" y="64" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="194.0" y="83" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="222" y="64" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="272.0" y="83" font-size="13" text-anchor="middle" fill="#111">No change</text><rect x="8" y="92" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="35.0" y="111" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="62" y="92" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="89.0" y="111" font-size="13" text-anchor="middle" fill="#111">↑</text><rect x="116" y="92" width="50" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="141.0" y="111" font-size="13" text-anchor="middle" fill="#111">1</text><rect x="166" y="92" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="194.0" y="111" font-size="13" text-anchor="middle" fill="#111">X</text><rect x="222" y="92" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="272.0" y="111" font-size="13" text-anchor="middle" fill="#111">Load input</text><rect x="8" y="120" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="35.0" y="139" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="62" y="120" width="54" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="89.0" y="139" font-size="13" text-anchor="middle" fill="#111">↑</text><rect x="116" y="120" width="50" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="141.0" y="139" font-size="13" text-anchor="middle" fill="#111">0</text><rect x="166" y="120" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="194.0" y="139" font-size="13" text-anchor="middle" fill="#111">1</text><rect x="222" y="120" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="272.0" y="139" font-size="13" text-anchor="middle" fill="#111">Count next</text></svg>

The counter is connected as follows:

<svg viewBox="0 0 330 262" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="95" y="95" width="120" height="72" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="155" y="136" font-size="13" text-anchor="middle" fill="#111">4-bit counter</text><path d="M115 95 L115 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M115 28 L118.2 34.0 L111.8 34.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="115" y="20" font-size="12" text-anchor="middle" fill="#111">A4</text><path d="M143 95 L143 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M143 28 L146.2 34.0 L139.8 34.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="143" y="20" font-size="12" text-anchor="middle" fill="#111">A3</text><path d="M171 95 L171 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M171 28 L174.2 34.0 L167.8 34.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="171" y="20" font-size="12" text-anchor="middle" fill="#111">A2</text><path d="M199 95 L199 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M199 28 L202.2 34.0 L195.8 34.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="199" y="20" font-size="12" text-anchor="middle" fill="#111">A1</text><path d="M62 52 H48 A15 12 0 0 0 48 76 H62 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M62 58 L143 58" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="143" cy="58" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M62 70 L199 70" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="199" cy="70" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M34 64 L16 64 L16 131 L95 131" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 131 L89.0 127.8 L89.0 134.2 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="50" y="146" font-size="12" text-anchor="middle" fill="#111">Clear</text><path d="M262 108 L215 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 108 L221.0 111.2 L221.0 104.8 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="268" y="112" font-size="12" text-anchor="start" fill="#111">Count=1</text><path d="M262 131 L215 131" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 131 L221.0 134.2 L221.0 127.8 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="268" y="135" font-size="12" text-anchor="start" fill="#111">Load=0</text><path d="M262 154 L215 154" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 154 L221.0 157.2 L221.0 150.8 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="268" y="158" font-size="12" text-anchor="start" fill="#111">Clock</text><path d="M115 226 L115 167" fill="none" stroke="#111" stroke-width="1.6"/><path d="M115 167 L118.2 173.0 L111.8 173.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="115" y="243" font-size="13" text-anchor="middle" fill="#111">0</text><path d="M143 226 L143 167" fill="none" stroke="#111" stroke-width="1.6"/><path d="M143 167 L146.2 173.0 L139.8 173.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="143" y="243" font-size="13" text-anchor="middle" fill="#111">0</text><path d="M171 226 L171 167" fill="none" stroke="#111" stroke-width="1.6"/><path d="M171 167 L174.2 173.0 L167.8 173.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="171" y="243" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M199 226 L199 167" fill="none" stroke="#111" stroke-width="1.6"/><path d="M199 167 L202.2 173.0 L195.8 173.0 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="199" y="243" font-size="13" text-anchor="middle" fill="#111">1</text><text x="212" y="205" font-size="12" text-anchor="start" fill="#111">Inputs</text></svg>

Assume that the counter and gate delays are negligible. If the counter starts at 0, then it cycles through the following sequence:

- **(A)** 0, 3, 4
- **(B)** 0, 3, 4, 5
- **(C)** 0, 1, 2, 3, 4
- **(D)** 0, 1, 2, 3, 4, 5

</details>

---

## Questions per topic

| Topic | Questions |
|---|:-:|
| Boolean Algebra (02.01) | 28 |
| Minimization (02.02) | 17 |
| Combinational Circuits (02.03) | 29 |
| Sequential Circuits (02.04) | 23 |
| Number Representation and Arithmetic (02.05) | 41 |
| Outside the 2027 Digital Logic syllabus | 11 |
| **Total** | **149** |
