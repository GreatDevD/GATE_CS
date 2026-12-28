---
title: Combinational Circuits
---

A combinational circuit has no memory: its output depends only on the **present** inputs. This page covers the design steps and all the standard blocks: adders, subtractors, encoders, decoders, ROM, demultiplexers, multiplexers and comparators, and also hazards.

Here $\bar{A}$ and $A'$ both mean NOT $A$. $\oplus$ is XOR and $\odot$ is XNOR.

## 1. Design of a combinational circuit

<svg viewBox="0 0 320 90" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="95" y="15" width="130" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="160.0" y="42.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Combinational</text><text x="160.0" y="57.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">circuit</text><path d="M60 25 L95 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 25 L88 21 L88 29 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M225 25 L260 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 25 L253 21 L253 29 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M60 65 L95 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 65 L88 61 L88 69 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M225 65 L260 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 65 L253 61 L253 69 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="78" y="49" font-size="14" text-anchor="middle" fill="#111">⋮</text><text x="242" y="49" font-size="14" text-anchor="middle" fill="#111">⋮</text><text x="28" y="42" font-size="13" text-anchor="middle" fill="#111">n</text><text x="28" y="58" font-size="12" text-anchor="middle" fill="#111">inputs</text><text x="290" y="42" font-size="13" text-anchor="middle" fill="#111">m</text><text x="290" y="58" font-size="12" text-anchor="middle" fill="#111">outputs</text></svg>

It has $n$ input variables, $m$ output variables and only logic gates. Every output is a Boolean function of the inputs.

**Steps:**

1. From the problem, find the number of inputs and outputs and name them.
2. Write the truth table.
3. Simplify the function of each output (algebra, K-map or tabular method).
4. Draw the logic diagram.

**Two-level forms** used again and again:

- OR-AND = NOR-NOR. $(A+B)(C+D)$ needs 3 NOR gates: $\overline{\overline{A+B}+\overline{C+D}}$
- AND-OR = NAND-NAND. $AB+CD$ needs 3 NAND gates: $\overline{\overline{AB}\cdot\overline{CD}}$

## 2. Half adder

Adds **two** bits and gives a sum and a carry.

| $A$ | $B$ | Sum | Carry |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

$$\text{Sum}=A\bar{B}+\bar{A}B=A\oplus B$$

$$\text{Carry}=AB$$

<svg viewBox="0 0 220 110" width="220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="34" font-size="13" text-anchor="middle" fill="#111">A</text><text x="10" y="50" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M18 30 L75 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M18 46 L75 46" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="35" cy="30" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="50" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M77 23 Q102 23 116 38 Q102 53 77 53 Q87 38 77 23 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M71 23 Q81 38 71 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 38 L150 38" fill="none" stroke="#111" stroke-width="1.6"/><text x="155" y="42" font-size="12" text-anchor="start" fill="#111">Sum</text><path d="M35 30 L35 76 L80 76" fill="none" stroke="#111" stroke-width="1.6"/><path d="M50 46 L50 92 L80 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 69 H98 A15 15 0 0 1 98 99 H80 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M113 84 L150 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="155" y="88" font-size="12" text-anchor="start" fill="#111">Carry</text></svg>

### Half adder with NAND only: 5 gates

Four NAND gates make the XOR. The first of them gives $\overline{AB}$, so one more NAND used as an inverter gives the carry.

<svg viewBox="0 0 300 165" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L118 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L118 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="30" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M30 25 L30 57 L48 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 105 L30 73 L48 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M46 50 H64 A15 15 0 0 1 64 80 H46 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="82.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M86.2 65 L102 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="102" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M118 41 L102 41 L102 89 L118 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 18 H134 A15 15 0 0 1 134 48 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 33 L170 33 L170 57 L186 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 82 H134 A15 15 0 0 1 134 112 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 97 L170 97 L170 73 L186 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M184 50 H202 A15 15 0 0 1 202 80 H184 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="220.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M224.2 65 L232.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="235.2" y="69" font-size="12" text-anchor="start" fill="#111">Sum</text><text x="125" y="143" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><circle cx="102" cy="89" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M102 89 L102 142 L114 142" fill="none" stroke="#111" stroke-width="1.6"/><path d="M114 142 L114 135 L120 135" fill="none" stroke="#111" stroke-width="1.6"/><path d="M114 142 L114 149 L120 149" fill="none" stroke="#111" stroke-width="1.6"/><path d="M118 127 H136 A15 15 0 0 1 136 157 H118 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="154.6" cy="142" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M158.2 142 L172.2 142" fill="none" stroke="#111" stroke-width="1.6"/><text x="176.2" y="146" font-size="12" text-anchor="start" fill="#111">Carry = AB</text></svg>

Why it works: $A\cdot\overline{AB}=A\bar{B}$ and $B\cdot\overline{AB}=\bar{A}B$. The last three gates are NAND-NAND, which is AND-OR, so the output is $A\bar{B}+\bar{A}B$.

### Half adder with NOR only: 5 gates

<svg viewBox="0 0 310 140" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="24" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="74" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 20 L52 20" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 70 L52 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 20 L52 13 L62 13" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 20 L52 27 L62 27" fill="none" stroke="#111" stroke-width="1.6"/><path d="M57 5 Q82 5 96 20 Q82 35 57 35 Q67 20 57 5 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="20" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M52 70 L52 63 L62 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 70 L52 77 L62 77" fill="none" stroke="#111" stroke-width="1.6"/><path d="M57 55 Q82 55 96 70 Q82 85 57 85 Q67 70 57 55 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="70" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="26" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="38" cy="70" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M26 20 L26 128 L62 128" fill="none" stroke="#111" stroke-width="1.6"/><path d="M38 70 L38 112 L62 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M57 105 Q82 105 96 120 Q82 135 57 135 Q67 120 57 105 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="120" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M103 20 L116 20 L116 37 L130 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 70 L116 70 L116 53 L130 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 30 Q150 30 164 45 Q150 60 125 60 Q135 45 125 30 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="167.6" cy="45" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M171.2 45 L184 45 L184 75 L196 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 120 L184 120 L184 91 L196 91" fill="none" stroke="#111" stroke-width="1.6"/><path d="M191 68 Q216 68 230 83 Q216 98 191 98 Q201 83 191 68 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="233.6" cy="83" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M237.2 83 L243.2 83" fill="none" stroke="#111" stroke-width="1.6"/><text x="245.2" y="87" font-size="12" text-anchor="start" fill="#111">Sum</text><text x="130" y="160" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><circle cx="184" cy="45" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M184 45 L184 18 L200 18" fill="none" stroke="#111" stroke-width="1.6"/><text x="204" y="22" font-size="12" text-anchor="start" fill="#111">Carry = AB</text></svg>

$\overline{\bar{A}+\bar{B}}=AB$ is the carry. Then $\overline{AB+\overline{A+B}}=A\oplus B$ is the sum.

> [!NOTE]
> Another NOR circuit makes XNOR with 4 gates, inverts it, and builds the carry separately with 3 more gates. That works but uses 8 gates. The minimum is 5.

## 3. Full adder

Adds **three** bits: $A$, $B$ and the carry $C_{in}$ from the lower position.

| $A$ | $B$ | $C_{in}$ | $S$ | $C_{out}$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

$$S=A\oplus B\oplus C_{in}=\Sigma m(1,2,4,7)$$

$$C_{out}=AB+BC_{in}+AC_{in}$$

$$C_{out}=\Sigma m(3,5,6,7)$$

$$C_{out}=AB+C_{in}(A\oplus B)$$

- The K-map of $S$ is a checkerboard, so nothing can be grouped. $S$ is 1 for an **odd** number of 1s.
- $C_{out}$ is the **majority** function: 1 when at least two inputs are 1.
- Both are **neutral** functions: 4 minterms and 4 maxterms.

> [!TIP]
> In $C_{out}=AB+C_{in}(A\oplus B)$ the OR can be replaced by XOR, because the two terms are never 1 together.

### Full adder = 2 half adders + 1 OR gate

<svg viewBox="0 0 345 150" width="345" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="24" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="40" font-size="13" text-anchor="middle" fill="#111">B</text><text x="10" y="136" font-size="12" text-anchor="middle" fill="#111">Cin</text><path d="M16 20 L62 20" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 36 L62 36" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="45" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M64 13 Q89 13 103 28 Q89 43 64 43 Q74 28 64 13 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M58 13 Q68 28 58 43" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 28 L195 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="137" y="22" font-size="11" text-anchor="middle" fill="#111">A⊕B</text><path d="M30 20 L30 82 L65 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M45 36 L45 98 L65 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M65 75 H83 A15 15 0 0 1 83 105 H65 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M98 90 L130 90 L130 112 L232 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="114" y="84" font-size="11" text-anchor="middle" fill="#111">AB</text><path d="M24 132 L160 132 L160 44 L195 44" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="160" cy="82" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="145" cy="28" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M145 28 L145 66 L195 66" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 82 L195 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M197 21 Q222 21 236 36 Q222 51 197 51 Q207 36 197 21 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M191 21 Q201 36 191 51" fill="none" stroke="#111" stroke-width="1.6"/><path d="M236 36 L275 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="280" y="40" font-size="12" text-anchor="start" fill="#111">Sum</text><path d="M195 59 H213 A15 15 0 0 1 213 89 H195 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M228 74 L240 74 L240 96 L252 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M232 112 L252 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M247 89 Q272 89 286 104 Q272 119 247 119 Q257 104 247 89 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M286 104 L294 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="298" y="108" font-size="12" text-anchor="start" fill="#111">Cout</text></svg>

The first half adder adds $A$ and $B$. The second adds $C_{in}$ to that sum. The OR joins the two carries.

### Full adder with 9 NAND gates (or 9 NOR gates)

<svg viewBox="0 0 480 205" width="480" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L108 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L108 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="28" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="28" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M28 25 L28 57 L42 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M28 105 L28 73 L42 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 50 H58 A15 15 0 0 1 58 80 H40 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="76.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M80.2 65 L92 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="92" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M108 41 L92 41 L92 89 L108 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M106 18 H124 A15 15 0 0 1 124 48 H106 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="142.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M146.2 33 L156 33 L156 57 L168 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M106 82 H124 A15 15 0 0 1 124 112 H106 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="142.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M146.2 97 L156 97 L156 73 L168 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 50 H184 A15 15 0 0 1 184 80 H166 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="202.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M206.2 65 L222 65 L222 25 L226 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="214" y="58" font-size="11" text-anchor="middle" fill="#111">h</text><path d="M226 105 L216 105 L216 150 L16 150" fill="none" stroke="#111" stroke-width="1.6"/><text x="6" y="154" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M226 25 L318 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M226 105 L318 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="238" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="238" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M238 25 L238 57 L252 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M238 105 L238 73 L252 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M250 50 H268 A15 15 0 0 1 268 80 H250 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="286.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M290.2 65 L302 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="302" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M318 41 L302 41 L302 89 L318 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M316 18 H334 A15 15 0 0 1 334 48 H316 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="352.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M356.2 33 L366 33 L366 57 L378 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M316 82 H334 A15 15 0 0 1 334 112 H316 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="352.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M356.2 97 L366 97 L366 73 L378 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M376 50 H394 A15 15 0 0 1 394 80 H376 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="412.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M416.2 65 L426.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="430.2" y="69" font-size="13" text-anchor="start" fill="#111">S</text><path d="M92 89 L92 186 L400 186" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="92" cy="89" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="302" cy="89" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M302 89 L302 170 L400 170" fill="none" stroke="#111" stroke-width="1.6"/><path d="M398 163 H416 A15 15 0 0 1 416 193 H398 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="434.6" cy="178" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M438.2 178 L444.2 178" fill="none" stroke="#111" stroke-width="1.6"/><text x="447.2" y="182" font-size="12" text-anchor="start" fill="#111">Cout</text></svg>

Two 4-gate XOR blocks and one last gate: $C_{out}=\overline{\overline{AB}\cdot\overline{hC}}=AB+hC$ with $h=A\oplus B$. If **every** NAND is replaced by NOR, the same drawing is again a full adder with 9 NOR gates, because sum and carry are self-dual functions.

## 4. Parallel (ripple carry) adder

A parallel adder adds two $n$-bit numbers whose bits are all given at once. It is a chain of $n$ full adders: the carry-out of each one is the carry-in of the next higher one.

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="262" y="40" width="46" height="40" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="285.0" y="65.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA0</text><path d="M274 18 L274 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M274 40 L270 33 L278 33 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M296 18 L296 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M296 40 L292 33 L300 33 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="274" y="14" font-size="11" text-anchor="middle" fill="#111">A0</text><text x="296" y="14" font-size="11" text-anchor="middle" fill="#111">B0</text><path d="M285 80 L285 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M285 102 L281 95 L289 95 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="285" y="116" font-size="12" text-anchor="middle" fill="#111">S0</text><path d="M326 60 L308 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M308 60 L315 64 L315 56 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="321" y="54" font-size="10" text-anchor="middle" fill="#111">C0</text><rect x="190" y="40" width="46" height="40" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="213.0" y="65.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA1</text><path d="M202 18 L202 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M202 40 L198 33 L206 33 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M224 18 L224 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M224 40 L220 33 L228 33 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="202" y="14" font-size="11" text-anchor="middle" fill="#111">A1</text><text x="224" y="14" font-size="11" text-anchor="middle" fill="#111">B1</text><path d="M213 80 L213 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M213 102 L209 95 L217 95 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="213" y="116" font-size="12" text-anchor="middle" fill="#111">S1</text><path d="M262 60 L236 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M236 60 L243 64 L243 56 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="249" y="54" font-size="10" text-anchor="middle" fill="#111">C1</text><rect x="118" y="40" width="46" height="40" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="141.0" y="65.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA2</text><path d="M130 18 L130 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M130 40 L126 33 L134 33 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M152 18 L152 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M152 40 L148 33 L156 33 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="130" y="14" font-size="11" text-anchor="middle" fill="#111">A2</text><text x="152" y="14" font-size="11" text-anchor="middle" fill="#111">B2</text><path d="M141 80 L141 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M141 102 L137 95 L145 95 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="141" y="116" font-size="12" text-anchor="middle" fill="#111">S2</text><path d="M190 60 L164 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M164 60 L171 64 L171 56 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="54" font-size="10" text-anchor="middle" fill="#111">C2</text><rect x="46" y="40" width="46" height="40" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="65.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA3</text><path d="M58 18 L58 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M58 40 L54 33 L62 33 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M80 18 L80 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 40 L76 33 L84 33 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="58" y="14" font-size="11" text-anchor="middle" fill="#111">A3</text><text x="80" y="14" font-size="11" text-anchor="middle" fill="#111">B3</text><path d="M69 80 L69 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M69 102 L65 95 L73 95 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="69" y="116" font-size="12" text-anchor="middle" fill="#111">S3</text><path d="M118 60 L92 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M92 60 L99 64 L99 56 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="105" y="54" font-size="10" text-anchor="middle" fill="#111">C3</text><path d="M46 60 L22 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 60 L29 64 L29 56 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="12" y="64" font-size="11" text-anchor="middle" fill="#111">C4</text></svg>

Here the carry "ripples" from the right to the left, so it is called a **ripple carry adder**. More bits mean more time.

$$T=(n-1)\,t_c+\max(t_s,t_c)$$

$n$ = number of bits, $t_c$ = carry delay of one full adder, $t_s$ = sum delay of one full adder. All input bits arrive at time 0. The time grows as $O(n)$.

## 5. Carry look-ahead adder (CLA)

**Idea:** do not wait for the carries. Calculate every carry directly from the inputs and $C_0$.

A carry leaves stage 0 in two cases: $A_0=B_0=1$, or exactly one of them is 1 and $C_0=1$. So

$$C_1=A_0B_0+C_0(A_0\oplus B_0)$$

and in the same way $C_2=A_1B_1+C_1(A_1\oplus B_1)$, $C_3=A_2B_2+C_2(A_2\oplus B_2)$, $C_4=A_3B_3+C_3(A_3\oplus B_3)$.

**Generate and propagate** for stage $i$:

$$G_i=A_iB_i\qquad P_i=A_i\oplus B_i$$

- $G_i=1$: stage $i$ makes a carry by itself.
- $P_i=1$: stage $i$ passes its incoming carry to stage $i+1$.

$$C_{i+1}=G_i+P_iC_i\qquad S_i=P_i\oplus C_i$$

Substitute each carry into the next one:

$$C_1=G_0+P_0C_0$$

$$C_2=G_1+P_1G_0+P_1P_0C_0$$

$$\begin{aligned}C_3=\;&G_2+P_2G_1\\&+P_2P_1G_0+P_2P_1P_0C_0\end{aligned}$$

$$\begin{aligned}C_4=\;&G_3+P_3G_2+P_3P_2G_1\\&+P_3P_2P_1G_0+P_3P_2P_1P_0C_0\end{aligned}$$

Every carry depends only on $G_i$, $P_i$ and $C_0$, so all of them are made in **parallel**.

**Gates in a two-level carry generator** ($P_i$, $G_i$ given, any fan-in allowed): $C_k$ needs $k$ AND gates and 1 OR gate.

$$\text{AND}=1+2+\dots+n=\frac{n(n+1)}{2}$$

$$\text{OR}=n$$

For $n=4$: 10 AND and 4 OR gates.

### Time when the fan-in is limited

Without big gates, the later carries take longer: $C_4$ has more and longer terms than $C_1$. The longest term of $C_4$, $C_0P_0P_1P_2P_3$, has 5 factors. With 2-input AND gates it needs 3 levels:

<svg viewBox="0 0 320 150" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M30 17 L62 17" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="21" font-size="12" text-anchor="middle" fill="#111">C0</text><path d="M30 33 L62 33" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="37" font-size="12" text-anchor="middle" fill="#111">P0</text><path d="M62 10 H80 A15 15 0 0 1 80 40 H62 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M95 25 L125 25 L125 42 L140 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 67 L62 67" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="71" font-size="12" text-anchor="middle" fill="#111">P1</text><path d="M30 83 L62 83" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="87" font-size="12" text-anchor="middle" fill="#111">P2</text><path d="M62 60 H80 A15 15 0 0 1 80 90 H62 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M95 75 L125 75 L125 58 L140 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 35 H158 A15 15 0 0 1 158 65 H140 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M173 50 L205 50 L205 72 L225 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 115 L205 115 L205 88 L225 88" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="119" font-size="12" text-anchor="middle" fill="#111">P3</text><path d="M225 65 H243 A15 15 0 0 1 243 95 H225 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M258 80 L270 80" fill="none" stroke="#111" stroke-width="1.6"/><text x="274" y="84" font-size="12" text-anchor="start" fill="#111">term</text><text x="78" y="142" font-size="12" text-anchor="middle" fill="#111">level 1</text><text x="156" y="142" font-size="12" text-anchor="middle" fill="#111">level 2</text><text x="241" y="142" font-size="12" text-anchor="middle" fill="#111">level 3</text></svg>

In general the longest term of $C_n$ has $n+1$ factors. With AND gates of fan-in $k$, the number of gates falls by a factor of $k$ at each level, about $\frac{n+1}{k},\frac{n+1}{k^2},\dots$, until one is left:

$$\text{levels}=\lceil\log_k(n+1)\rceil$$

$$T=\lceil\log_k(n+1)\rceil\times t_{AND}$$

$$T=\Theta(\log n)$$

> [!WARNING]
> This is only the AND part. $C_n$ also has $n+1$ terms to OR, which needs $\lceil\log_k(n+1)\rceil$ more levels of OR gates, plus the time for $P_i$, $G_i$ and the final XOR. The total is still $O(\log n)$, against $O(n)$ for the ripple adder.

## 6. BCD adder

In BCD each decimal digit has its own 4-bit group, and only 0000 to 1001 are valid.

**Adding two digits:**

1. Add the two 4-bit groups as normal binary numbers (with the carry-in).
2. If the result is **9 or less**, it is already correct.
3. If it is **more than 9**, add 6 (0110) and send a carry to the next digit.

Why 6: six of the 16 codes (1010 to 1111) are not used in BCD, and adding 6 skips them.

**Example:** $58+67$

- Units: $1000+0111=1111$ (15, not valid). Add 0110: $1\,0101$ → digit 5, carry 1.
- Tens: $0101+0110+1=1100$ (12, not valid). Add 0110: $1\,0010$ → digit 2, carry 1.
- Answer: $0001\;0010\;0101=125$.

The same method works on both sides of a decimal point, digit by digit from the right.

**When is a correction needed?** Let the first adder give carry $K$ and sum $Z_8Z_4Z_2Z_1$.

$$\text{Carry}=K+Z_8Z_4+Z_8Z_2$$

- $K=1$: the sum is 16 to 19.
- $Z_8Z_4$: covers 12 to 15.
- $Z_8Z_2$: covers 10, 11, 14, 15.

<svg viewBox="0 0 340 265" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="110" y="35" width="190" height="42" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="205.0" y="61.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">4-bit binary adder</text><path d="M155 12 L155 35" fill="none" stroke="#111" stroke-width="1.6"/><path d="M155 35 L151 28 L159 28 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="171" y="20" font-size="11" text-anchor="start" fill="#111">A (BCD)</text><path d="M255 12 L255 35" fill="none" stroke="#111" stroke-width="1.6"/><path d="M255 35 L251 28 L259 28 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="271" y="20" font-size="11" text-anchor="start" fill="#111">B (BCD)</text><path d="M335 56 L300 56" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 56 L307 60 L307 52 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="322" y="50" font-size="11" text-anchor="middle" fill="#111">Cin</text><path d="M170 77 L170 190" fill="none" stroke="#111" stroke-width="1.6"/><path d="M170 190 L166 183 L174 183 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="174" y="92" font-size="10" text-anchor="start" fill="#111">Z8</text><path d="M200 77 L200 190" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 190 L196 183 L204 183 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="204" y="92" font-size="10" text-anchor="start" fill="#111">Z4</text><path d="M230 77 L230 190" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 190 L226 183 L234 183 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="234" y="92" font-size="10" text-anchor="start" fill="#111">Z2</text><path d="M260 77 L260 190" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 190 L256 183 L264 183 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="264" y="92" font-size="10" text-anchor="start" fill="#111">Z1</text><path d="M110 56 L84 56 L84 98 L76 98" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="50" font-size="12" text-anchor="middle" fill="#111">K</text><path d="M170 106 L151 106" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 120 L151 120" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="170" cy="106" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="200" cy="120" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M151 99 H136 A14 14 0 0 0 136 127 H151 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M170 141 L151 141" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 155 L151 155" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="170" cy="141" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="230" cy="155" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M151 134 H136 A14 14 0 0 0 136 162 H151 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M122 113 L76 113" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 148 L100 148 L100 126 L76 126" fill="none" stroke="#111" stroke-width="1.6"/><path d="M79 90 Q56 90 42 112 Q56 134 79 134 Q70 112 79 90 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M42 112 L24 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M24 112 L24 240" fill="none" stroke="#111" stroke-width="1.6"/><text x="14" y="256" font-size="12" text-anchor="start" fill="#111">Carry</text><circle cx="24" cy="212" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="110" y="190" width="190" height="42" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="205.0" y="216.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">4-bit binary adder</text><path d="M24 212 L110 212" fill="none" stroke="#111" stroke-width="1.6"/><path d="M110 212 L103 208 L103 216 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="66" y="205" font-size="11" text-anchor="middle" fill="#111">add 0110</text><text x="66" y="226" font-size="10" text-anchor="middle" fill="#111">if carry = 1</text><path d="M170 232 L170 244" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 232 L200 244" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 232 L230 244" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 232 L260 244" fill="none" stroke="#111" stroke-width="1.6"/><text x="215" y="259" font-size="12" text-anchor="middle" fill="#111">BCD digit</text></svg>

A one-digit BCD adder needs two 4-bit adders, two AND gates and one OR gate. The second adder adds 0110 when the carry is 1 and 0000 otherwise.

## 7. Adder–subtractor (2's complement)

With negative numbers in 2's complement form, subtraction becomes addition:

$$A-B=A+\bar{B}+1$$

<svg viewBox="0 0 350 190" width="350" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M20 22 L328 22" fill="none" stroke="#111" stroke-width="1.6"/><text x="338" y="27" font-size="13" text-anchor="middle" fill="#111">M</text><circle cx="304" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M304 22 L304 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M290 30 L290 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="284" y="36" font-size="10" text-anchor="end" fill="#111">B0</text><path d="M284 44 Q297 52 310 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M284 49 Q297 57 310 49 Q309 66 297 74 Q285 66 284 49 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M297 74 L297 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M297 100 L293 93 L301 93 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M272 78 L272 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M272 100 L268 93 L276 93 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="272" y="73" font-size="10" text-anchor="middle" fill="#111">A0</text><rect x="262" y="100" width="46" height="38" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="285.0" y="124.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA</text><path d="M285 138 L285 160" fill="none" stroke="#111" stroke-width="1.6"/><path d="M285 160 L281 153 L289 153 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="285" y="175" font-size="12" text-anchor="middle" fill="#111">S0</text><circle cx="232" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M232 22 L232 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M218 30 L218 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="212" y="36" font-size="10" text-anchor="end" fill="#111">B1</text><path d="M212 44 Q225 52 238 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 49 Q225 57 238 49 Q237 66 225 74 Q213 66 212 49 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M225 74 L225 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M225 100 L221 93 L229 93 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M200 78 L200 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 100 L196 93 L204 93 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="73" font-size="10" text-anchor="middle" fill="#111">A1</text><rect x="190" y="100" width="46" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="213.0" y="124.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA</text><path d="M213 138 L213 160" fill="none" stroke="#111" stroke-width="1.6"/><path d="M213 160 L209 153 L217 153 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="213" y="175" font-size="12" text-anchor="middle" fill="#111">S1</text><path d="M262 119 L236 119" fill="none" stroke="#111" stroke-width="1.6"/><path d="M236 119 L243 123 L243 115 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="249" y="113" font-size="10" text-anchor="middle" fill="#111">C1</text><circle cx="160" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M160 22 L160 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M146 30 L146 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="36" font-size="10" text-anchor="end" fill="#111">B2</text><path d="M140 44 Q153 52 166 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M140 49 Q153 57 166 49 Q165 66 153 74 Q141 66 140 49 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M153 74 L153 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M153 100 L149 93 L157 93 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M128 78 L128 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M128 100 L124 93 L132 93 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="128" y="73" font-size="10" text-anchor="middle" fill="#111">A2</text><rect x="118" y="100" width="46" height="38" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="141.0" y="124.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA</text><path d="M141 138 L141 160" fill="none" stroke="#111" stroke-width="1.6"/><path d="M141 160 L137 153 L145 153 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="141" y="175" font-size="12" text-anchor="middle" fill="#111">S2</text><path d="M190 119 L164 119" fill="none" stroke="#111" stroke-width="1.6"/><path d="M164 119 L171 123 L171 115 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="177" y="113" font-size="10" text-anchor="middle" fill="#111">C2</text><circle cx="88" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M88 22 L88 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M74 30 L74 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="68" y="36" font-size="10" text-anchor="end" fill="#111">B3</text><path d="M68 44 Q81 52 94 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M68 49 Q81 57 94 49 Q93 66 81 74 Q69 66 68 49 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M81 74 L81 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M81 100 L77 93 L85 93 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M56 78 L56 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M56 100 L52 93 L60 93 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="56" y="73" font-size="10" text-anchor="middle" fill="#111">A3</text><rect x="46" y="100" width="46" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="124.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FA</text><path d="M69 138 L69 160" fill="none" stroke="#111" stroke-width="1.6"/><path d="M69 160 L65 153 L73 153 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="69" y="175" font-size="12" text-anchor="middle" fill="#111">S3</text><path d="M118 119 L92 119" fill="none" stroke="#111" stroke-width="1.6"/><path d="M92 119 L99 123 L99 115 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="105" y="113" font-size="10" text-anchor="middle" fill="#111">C3</text><circle cx="322" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M322 22 L322 119 L308 119" fill="none" stroke="#111" stroke-width="1.6"/><path d="M308 119 L315 123 L315 115 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M46 119 L22 119" fill="none" stroke="#111" stroke-width="1.6"/><path d="M22 119 L29 123 L29 115 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="12" y="123" font-size="11" text-anchor="middle" fill="#111">C4</text></svg>

$M$ is the control signal. It goes to one input of every XOR and also to $C_0$.

| $M$ | XOR output | $C_0$ | Result |
|:-:|:-:|:-:|:-:|
| 0 | $B$ | 0 | $A+B$ |
| 1 | $\bar{B}$ | 1 | $A+\bar{B}+1=A-B$ |

**Parallel subtractor:** if only subtraction is needed, replace the XOR gates by NOT gates and fix $C_{in}=1$. The inverters give the 1's complement of $B$, and the carry-in adds the 1 that makes it the 2's complement.

## 8. Half subtractor

Computes $A-B$ for one bit. It gives a difference $D$ and a borrow $B_0$. It can be used only for the least significant bits, because it has no borrow input.

| $A$ | $B$ | $D$ | $B_0$ |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

$$D=A\bar{B}+\bar{A}B=A\oplus B$$

$$B_0=\bar{A}B$$

The borrow is 0 whenever $A\ge B$. It is 1 only for $A=0,B=1$.

<svg viewBox="0 0 235 115" width="235" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="34" font-size="13" text-anchor="middle" fill="#111">A</text><text x="10" y="50" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M18 30 L75 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M18 46 L75 46" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="35" cy="30" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="50" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M77 23 Q102 23 116 38 Q102 53 77 53 Q87 38 77 23 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M71 23 Q81 38 71 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 38 L150 38" fill="none" stroke="#111" stroke-width="1.6"/><text x="155" y="42" font-size="12" text-anchor="start" fill="#111">D</text><path d="M35 30 L35 78 L58 78" fill="none" stroke="#111" stroke-width="1.6"/><path d="M58 68 L76 78 L58 88 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="79.6" cy="78" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M83.2 78 L100 78" fill="none" stroke="#111" stroke-width="1.6"/><path d="M50 46 L50 94 L100 94" fill="none" stroke="#111" stroke-width="1.6"/><path d="M100 71 H118 A15 15 0 0 1 118 101 H100 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M133 86 L150 86" fill="none" stroke="#111" stroke-width="1.6"/><text x="155" y="90" font-size="12" text-anchor="start" fill="#111">B0 = A'B</text></svg>

Another form uses two AND gates for $\bar{A}B$ and $A\bar{B}$ and an OR gate for $D$. The gate for $\bar{A}B$ is then shared with the borrow.

**NAND only, 5 gates.** The lower middle gate gives $\overline{B\cdot\overline{AB}}=\overline{\bar{A}B}$. One inverter gives the borrow.

<svg viewBox="0 0 300 165" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L118 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L118 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="30" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M30 25 L30 57 L48 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 105 L30 73 L48 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M46 50 H64 A15 15 0 0 1 64 80 H46 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="82.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M86.2 65 L102 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="102" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M118 41 L102 41 L102 89 L118 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 18 H134 A15 15 0 0 1 134 48 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 33 L170 33 L170 57 L186 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 82 H134 A15 15 0 0 1 134 112 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 97 L170 97 L170 73 L186 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M184 50 H202 A15 15 0 0 1 202 80 H184 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="220.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M224.2 65 L232.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="235.2" y="69" font-size="12" text-anchor="start" fill="#111">D</text><text x="125" y="143" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><circle cx="170" cy="97" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M170 97 L170 142 L182 142" fill="none" stroke="#111" stroke-width="1.6"/><path d="M182 142 L182 135 L188 135" fill="none" stroke="#111" stroke-width="1.6"/><path d="M182 142 L182 149 L188 149" fill="none" stroke="#111" stroke-width="1.6"/><path d="M186 127 H204 A15 15 0 0 1 204 157 H186 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="222.6" cy="142" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M226.2 142 L234.2 142" fill="none" stroke="#111" stroke-width="1.6"/><text x="238.2" y="146" font-size="12" text-anchor="start" fill="#111">A'B</text><text x="238.2" y="160" font-size="11" text-anchor="start" fill="#111">borrow</text></svg>

**NOR only, 5 gates.** The upper middle gate gives $\overline{A+\overline{A+B}}=\bar{A}B$, which is the borrow. The last gate inverts XNOR to get $D$.

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L118 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L118 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="30" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M30 25 L30 57 L48 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 105 L30 73 L48 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M43 50 Q68 50 82 65 Q68 80 43 80 Q53 65 43 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="85.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M89.2 65 L102 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="102" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M118 41 L102 41 L102 89 L118 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M113 18 Q138 18 152 33 Q138 48 113 48 Q123 33 113 18 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="155.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M159.2 33 L170 33 L170 57 L186 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M113 82 Q138 82 152 97 Q138 112 113 112 Q123 97 113 82 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="155.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M159.2 97 L170 97 L170 73 L186 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M181 50 Q206 50 220 65 Q206 80 181 80 Q191 65 181 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="223.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M227.2 65 L235.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="238.2" y="69" font-size="12" text-anchor="start" fill="#111"></text><text x="125" y="143" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><circle cx="170" cy="33" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M170 33 L170 14 L250 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="254" y="18" font-size="12" text-anchor="start" fill="#111">A'B = borrow</text><path d="M227 65 L240 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 65 L240 58 L249 58" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 65 L240 72 L249 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M243 50 Q268 50 282 65 Q268 80 243 80 Q253 65 243 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="285.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M289.2 65 L297.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="302.2" y="69" font-size="12" text-anchor="start" fill="#111">D</text></svg>

## 9. Full subtractor

Computes $A-B-b_i$, where $b_i$ is the borrow taken by the lower position. If a position needs a borrow, it is passed to the next higher position.

| $A$ | $B$ | $b_i$ | $D$ | $B_0$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

$$D=\bar{A}\bar{B}b_i+\bar{A}B\bar{b_i}+A\bar{B}\bar{b_i}+ABb_i$$

$$D=b_i(\overline{A\oplus B})+\bar{b_i}(A\oplus B)$$

$$D=A\oplus B\oplus b_i$$

$$B_0=\bar{A}B+(\overline{A\oplus B})\,b_i$$

$$B_0=\bar{A}B+\bar{A}b_i+Bb_i$$

$$B_0=\Sigma m(1,2,3,7)$$

<svg viewBox="0 0 345 165" width="345" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="24" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="40" font-size="13" text-anchor="middle" fill="#111">B</text><text x="8" y="150" font-size="12" text-anchor="middle" fill="#111">bi</text><path d="M16 20 L62 20" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 36 L62 36" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="45" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M64 13 Q89 13 103 28 Q89 43 64 43 Q74 28 64 13 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M58 13 Q68 28 58 43" fill="none" stroke="#111" stroke-width="1.6"/><path d="M103 28 L195 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="137" y="22" font-size="11" text-anchor="middle" fill="#111">A⊕B</text><path d="M30 20 L30 92 L52 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 82 L70 92 L52 102 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="73.6" cy="92" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M77.2 92 L95 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M45 36 L45 108 L95 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 85 H113 A15 15 0 0 1 113 115 H95 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M128 100 L140 100 L140 122 L252 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="134" y="94" font-size="11" text-anchor="middle" fill="#111">A'B</text><path d="M20 146 L160 146 L160 44 L195 44" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="160" cy="90" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="145" cy="28" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M145 28 L145 72 L168 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 62 L186 72 L168 82 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="189.6" cy="72" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M193.2 72 L208 72 L208 74" fill="none" stroke="#111" stroke-width="1.6"/><path d="M160 90 L208 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M197 21 Q222 21 236 36 Q222 51 197 51 Q207 36 197 21 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M191 21 Q201 36 191 51" fill="none" stroke="#111" stroke-width="1.6"/><path d="M236 36 L275 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="280" y="40" font-size="12" text-anchor="start" fill="#111">D</text><path d="M208 67 H226 A15 15 0 0 1 226 97 H208 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M241 82 L246 82 L246 106 L252 106" fill="none" stroke="#111" stroke-width="1.6"/><path d="M247 99 Q272 99 286 114 Q272 129 247 129 Q257 114 247 99 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M286 114 L294 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="298" y="118" font-size="12" text-anchor="start" fill="#111">B0</text></svg>

It is two half subtractors and one OR gate.

**9 NAND gates.** The same drawing with every NAND replaced by NOR is the 9-gate NOR version.

<svg viewBox="0 0 480 205" width="480" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L108 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L108 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="28" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="28" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M28 25 L28 57 L42 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M28 105 L28 73 L42 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 50 H58 A15 15 0 0 1 58 80 H40 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="76.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M80.2 65 L92 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="92" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M108 41 L92 41 L92 89 L108 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M106 18 H124 A15 15 0 0 1 124 48 H106 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="142.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M146.2 33 L156 33 L156 57 L168 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M106 82 H124 A15 15 0 0 1 124 112 H106 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="142.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M146.2 97 L156 97 L156 73 L168 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 50 H184 A15 15 0 0 1 184 80 H166 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="202.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M206.2 65 L222 65 L222 25 L226 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="214" y="58" font-size="11" text-anchor="middle" fill="#111">h</text><path d="M226 105 L216 105 L216 150 L16 150" fill="none" stroke="#111" stroke-width="1.6"/><text x="6" y="154" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M226 25 L318 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M226 105 L318 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="238" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="238" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M238 25 L238 57 L252 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M238 105 L238 73 L252 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M250 50 H268 A15 15 0 0 1 268 80 H250 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="286.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M290.2 65 L302 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="302" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M318 41 L302 41 L302 89 L318 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M316 18 H334 A15 15 0 0 1 334 48 H316 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="352.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M356.2 33 L366 33 L366 57 L378 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M316 82 H334 A15 15 0 0 1 334 112 H316 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="352.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M356.2 97 L366 97 L366 73 L378 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M376 50 H394 A15 15 0 0 1 394 80 H376 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="412.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M416.2 65 L426.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="430.2" y="69" font-size="13" text-anchor="start" fill="#111">D</text><path d="M156 97 L156 186 L400 186" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="156" cy="97" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="366" cy="97" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M366 97 L366 170 L400 170" fill="none" stroke="#111" stroke-width="1.6"/><path d="M398 163 H416 A15 15 0 0 1 416 193 H398 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="434.6" cy="178" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M438.2 178 L444.2 178" fill="none" stroke="#111" stroke-width="1.6"/><text x="447.2" y="182" font-size="12" text-anchor="start" fill="#111">B</text></svg>

> [!WARNING]
> The difference is the same as the sum of a full adder. Only the last output differs: the full **adder** takes the first gate of each block (carry), the full **subtractor** takes the lower gate of each block (borrow). In the borrow, the XOR is **complemented**: $\overline{A\oplus B}$.

## 10. Encoder

An encoder has $M$ input lines, of which only **one is active at a time**, and gives the $N$-bit code of that input. For $M$ inputs, $N=\lceil\log_2 M\rceil$.

### Octal to binary (8 to 3)

$D_i=1$ gives the binary code of $i$ on $A_2A_1A_0$.

| Active input | $A_2$ | $A_1$ | $A_0$ |
|:-:|:-:|:-:|:-:|
| $D_0$ | 0 | 0 | 0 |
| $D_1$ | 0 | 0 | 1 |
| $D_2$ | 0 | 1 | 0 |
| $D_3$ | 0 | 1 | 1 |
| $D_4$ | 1 | 0 | 0 |
| $D_5$ | 1 | 0 | 1 |
| $D_6$ | 1 | 1 | 0 |
| $D_7$ | 1 | 1 | 1 |

$$A_2=D_4+D_5+D_6+D_7$$

$$A_1=D_2+D_3+D_6+D_7$$

$$A_0=D_1+D_3+D_5+D_7$$

<svg viewBox="0 0 300 170" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M97 6 Q125 6 143 30 Q125 54 97 54 Q109 30 97 6 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M60 12 L102 12" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="16" font-size="11" text-anchor="middle" fill="#111">D4</text><path d="M60 24 L102 24" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="28" font-size="11" text-anchor="middle" fill="#111">D5</text><path d="M60 36 L102 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="40" font-size="11" text-anchor="middle" fill="#111">D6</text><path d="M60 48 L102 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="52" font-size="11" text-anchor="middle" fill="#111">D7</text><path d="M143 30 L170 30" fill="none" stroke="#111" stroke-width="1.6"/><text x="176" y="34" font-size="13" text-anchor="start" fill="#111">A2</text><path d="M97 61 Q125 61 143 85 Q125 109 97 109 Q109 85 97 61 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M60 67 L102 67" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="71" font-size="11" text-anchor="middle" fill="#111">D2</text><path d="M60 79 L102 79" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="83" font-size="11" text-anchor="middle" fill="#111">D3</text><path d="M60 91 L102 91" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="95" font-size="11" text-anchor="middle" fill="#111">D6</text><path d="M60 103 L102 103" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="107" font-size="11" text-anchor="middle" fill="#111">D7</text><path d="M143 85 L170 85" fill="none" stroke="#111" stroke-width="1.6"/><text x="176" y="89" font-size="13" text-anchor="start" fill="#111">A1</text><path d="M97 116 Q125 116 143 140 Q125 164 97 164 Q109 140 97 116 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M60 122 L102 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="126" font-size="11" text-anchor="middle" fill="#111">D1</text><path d="M60 134 L102 134" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="138" font-size="11" text-anchor="middle" fill="#111">D3</text><path d="M60 146 L102 146" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="150" font-size="11" text-anchor="middle" fill="#111">D5</text><path d="M60 158 L102 158" fill="none" stroke="#111" stroke-width="1.6"/><text x="50" y="162" font-size="11" text-anchor="middle" fill="#111">D7</text><path d="M143 140 L170 140" fill="none" stroke="#111" stroke-width="1.6"/><text x="176" y="144" font-size="13" text-anchor="start" fill="#111">A0</text></svg>

$D_0$ is in no equation, so it need not be connected (treated as don't care).

### Decimal to BCD (10 to 4)

Inputs $D_0$ to $D_9$, output $A_3A_2A_1A_0$ = the BCD code (0000 for $D_0$ up to 1001 for $D_9$).

$$A_3=D_8+D_9$$

$$A_2=D_4+D_5+D_6+D_7$$

$$A_1=D_2+D_3+D_6+D_7$$

$$A_0=D_1+D_3+D_5+D_7+D_9$$

### Hexadecimal to binary (16 to 4)

The base is 16 with digits 0 to F, so $\log_2 16=4$ output bits are needed. Writing the digit for its input line:

- $B_3=8+9+A+B+C+D+E+F$
- $B_2=4+5+6+7+C+D+E+F$
- $B_1=2+3+6+7+A+B+E+F$
- $B_0=1+3+5+7+9+B+D+F$

**Pattern for all encoders:** output bit $j$ is the OR of all inputs whose number has a 1 in bit $j$.

### Priority encoder

A simple encoder fails if two inputs are 1 together. For example, $D_1$ and $D_2$ together give 011, the code of 3. A **priority encoder** encodes only the active input with the highest priority, usually the one with the largest number.

4 to 2, with $I_3$ highest:

| $I_3$ | $I_2$ | $I_1$ | $I_0$ | $Y_1$ | $Y_0$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | X | X |
| 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | X | 0 | 1 |
| 0 | 1 | X | X | 1 | 0 |
| 1 | X | X | X | 1 | 1 |

X in the input columns means "any value". From the K-maps:

$$Y_1=I_3+I_2$$

$$Y_0=I_3+\bar{I_2}I_1$$

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="14" y="24" font-size="13" text-anchor="middle" fill="#111">I3</text><text x="14" y="40" font-size="13" text-anchor="middle" fill="#111">I2</text><text x="14" y="100" font-size="13" text-anchor="middle" fill="#111">I1</text><path d="M24 20 L190 20" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="130" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="50" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M24 36 L190 36" fill="none" stroke="#111" stroke-width="1.6"/><path d="M185 13 Q210 13 224 28 Q210 43 185 43 Q195 28 185 13 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M224 28 L236 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="240" y="32" font-size="12" text-anchor="start" fill="#111">Y1 = I3+I2</text><path d="M50 36 L50 80 L60 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 70 L78 80 L60 90 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="80" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 80 L105 80" fill="none" stroke="#111" stroke-width="1.6"/><path d="M24 96 L105 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M105 73 H123 A15 15 0 0 1 123 103 H105 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M138 88 L190 88" fill="none" stroke="#111" stroke-width="1.6"/><path d="M130 20 L130 72 L190 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M185 65 Q210 65 224 80 Q210 95 185 95 Q195 80 185 65 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M224 80 L236 80" fill="none" stroke="#111" stroke-width="1.6"/><text x="240" y="84" font-size="12" text-anchor="start" fill="#111">Y0 = I3+I2'I1</text></svg>

> [!NOTE]
> The output is the same (00) for "only $I_0$ is active" and may be the same for "nothing is active". So real priority encoders have one more output, the **valid** bit $V=I_3+I_2+I_1+I_0$.

## 11. Decoder

A decoder turns an $N$-bit input into $M$ output lines, with $M\le 2^N$. For each input code exactly **one** output is active.

Output $i$ is the minterm $m_i$ of the inputs.

<svg viewBox="0 0 270 130" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="90" y="15" width="80" height="100" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="130.0" y="62.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">2×4</text><text x="130.0" y="77.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">decoder</text><path d="M55 40 L90 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 40 L83 36 L83 44 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="44" y="44" font-size="12" text-anchor="middle" fill="#111">A1</text><path d="M55 65 L90 65" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 65 L83 61 L83 69 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="44" y="69" font-size="12" text-anchor="middle" fill="#111">A0</text><path d="M55 98 L90 98" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 98 L83 94 L83 102 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="44" y="102" font-size="12" text-anchor="middle" fill="#111">E</text><path d="M170 30 L195 30" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 30 L188 26 L188 34 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="34" font-size="12" text-anchor="start" fill="#111">E A1'A0'</text><path d="M170 54 L195 54" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 54 L188 50 L188 58 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="58" font-size="12" text-anchor="start" fill="#111">E A1'A0</text><path d="M170 78 L195 78" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 78 L188 74 L188 82 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="82" font-size="12" text-anchor="start" fill="#111">E A1 A0'</text><path d="M170 102 L195 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M195 102 L188 98 L188 106 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="200" y="106" font-size="12" text-anchor="start" fill="#111">E A1 A0</text></svg>

**Enable $E$:** if $E=0$, all outputs are 0. For a 1×2 decoder with enable, output 0 is $E\bar{A}$ and output 1 is $EA$.

### BCD to seven-segment decoder

It takes a BCD digit and lights the segments $a$ to $g$ of a display. Each segment gives light when a current passes through it.

<svg viewBox="0 0 330 150" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="80" y="15" width="80" height="120" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="120.0" y="65.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">BCD to</text><text x="120.0" y="80.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">7-segment</text><text x="120.0" y="95.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">decoder</text><path d="M48 36 L80 36" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 36 L73 32 L73 40 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="38" y="40" font-size="12" text-anchor="middle" fill="#111">A3</text><path d="M48 62 L80 62" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 62 L73 58 L73 66 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="38" y="66" font-size="12" text-anchor="middle" fill="#111">A2</text><path d="M48 88 L80 88" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 88 L73 84 L73 92 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="38" y="92" font-size="12" text-anchor="middle" fill="#111">A1</text><path d="M48 114 L80 114" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 114 L73 110 L73 118 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="38" y="118" font-size="12" text-anchor="middle" fill="#111">A0</text><path d="M160 75 L212 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M212 75 L205 71 L205 79 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="186" y="68" font-size="11" text-anchor="middle" fill="#111">a to g</text><path d="M232 30 H276" fill="none" stroke="#d93025" stroke-width="6"/><text x="254" y="24" font-size="12" text-anchor="middle" fill="#111">a</text><path d="M280 34 V70" fill="none" stroke="#d93025" stroke-width="6"/><text x="291" y="56" font-size="12" text-anchor="middle" fill="#111">b</text><path d="M280 80 V116" fill="none" stroke="#d93025" stroke-width="6"/><text x="291" y="102" font-size="12" text-anchor="middle" fill="#111">c</text><path d="M232 120 H276" fill="none" stroke="#d93025" stroke-width="6"/><text x="254" y="138" font-size="12" text-anchor="middle" fill="#111">d</text><path d="M228 80 V116" fill="none" stroke="#d93025" stroke-width="6"/><text x="217" y="102" font-size="12" text-anchor="middle" fill="#111">e</text><path d="M228 34 V70" fill="none" stroke="#d93025" stroke-width="6"/><text x="217" y="56" font-size="12" text-anchor="middle" fill="#111">f</text><path d="M232 75 H276" fill="none" stroke="#d93025" stroke-width="6"/><text x="254" y="70" font-size="12" text-anchor="middle" fill="#111">g</text></svg>

| Digit | $A_3A_2A_1A_0$ | $abcdefg$ |
|:-:|:-:|:-:|
| 0 | 0000 | 1111110 |
| 1 | 0001 | 0110000 |
| 2 | 0010 | 1101101 |
| 3 | 0011 | 1111001 |
| 4 | 0100 | 0110011 |
| 5 | 0101 | 1011011 |
| 6 | 0110 | 1011111 |
| 7 | 0111 | 1110000 |
| 8 | 1000 | 1111111 |
| 9 | 1001 | 1111011 |

Each segment is one function of $A_3A_2A_1A_0$. Codes 10 to 15 never occur, so they are don't cares. The minimal functions are:

- $a=A_3+A_1+A_2A_0+\bar{A_2}\bar{A_0}$
- $b=\bar{A_2}+\bar{A_1}\bar{A_0}+A_1A_0$
- $c=A_2+\bar{A_1}+A_0$
- $d=A_3+\bar{A_2}\bar{A_0}+\bar{A_2}A_1+A_1\bar{A_0}+A_2\bar{A_1}A_0$
- $e=\bar{A_2}\bar{A_0}+A_1\bar{A_0}$
- $f=A_3+\bar{A_1}\bar{A_0}+A_2\bar{A_1}+A_2\bar{A_0}$
- $g=A_3+\bar{A_2}A_1+A_1\bar{A_0}+A_2\bar{A_1}$

### Any function with a decoder

A decoder already makes all minterms. OR the ones you need. One $n\times2^n$ decoder and one OR gate for each function are enough for any set of functions of $n$ variables.

<svg viewBox="0 0 270 130" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="10" width="70" height="96" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="85.0" y="55.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×4</text><text x="85.0" y="70.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">DEC</text><path d="M120 25 L234 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="29" font-size="10" text-anchor="end" fill="#333">0</text><path d="M120 47 L234 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="51" font-size="10" text-anchor="end" fill="#333">1</text><path d="M120 69 L234 69" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="73" font-size="10" text-anchor="end" fill="#333">2</text><path d="M120 91 L234 91" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="95" font-size="10" text-anchor="end" fill="#333">3</text><path d="M142 10 L142 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="126" font-size="12" text-anchor="middle" fill="#111">f</text><path d="M172 10 L172 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="126" font-size="12" text-anchor="middle" fill="#111">g</text><path d="M202 10 L202 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="202" y="126" font-size="12" text-anchor="middle" fill="#111">h</text><circle cx="142" cy="25" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="142" cy="69" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="172" cy="47" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="172" cy="91" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="202" cy="47" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M28 42.0 L50 42.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="46.0" font-size="12" text-anchor="end" fill="#111">A</text><path d="M28 74.0 L50 74.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="78.0" font-size="12" text-anchor="end" fill="#111">B</text></svg>

Each vertical line is one function, so the number of vertical lines is the number of functions. A dot means "connected". Here $f=\Sigma m(0,2)$, $g=\Sigma m(1,3)$, $h=\Sigma m(1)$.

### Bigger decoders from smaller ones

**3×8 from 1×2 decoders:** the first level uses $I_2$, the second $I_1$, the third $I_0$. Each output enables one decoder of the next level. Total $1+2+4=7$ decoders in 3 levels.

<svg viewBox="0 0 340 250" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="105" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70.0" y="127.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M40 113 L50 113" fill="none" stroke="#111" stroke-width="1.6"/><text x="37" y="117" font-size="10" text-anchor="end" fill="#111">I2</text><path d="M36 131 L50 131" fill="none" stroke="#111" stroke-width="1.6"/><text x="33" y="135" font-size="10" text-anchor="end" fill="#111">E</text><rect x="145" y="45" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.0" y="67.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M135 53 L145 53" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="57" font-size="10" text-anchor="end" fill="#111">I1</text><path d="M90 113 L112 113 L112 71 L145 71" fill="none" stroke="#111" stroke-width="1.6"/><rect x="240" y="18" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="40.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 26 L240 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="30" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 53 L207 53 L207 44 L240 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 26 L300 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="30" font-size="11" text-anchor="start" fill="#111">O0</text><path d="M280 44 L300 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="48" font-size="11" text-anchor="start" fill="#111">O1</text><rect x="240" y="78" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="100.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 86 L240 86" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="90" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 71 L207 71 L207 104 L240 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 86 L300 86" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="90" font-size="11" text-anchor="start" fill="#111">O2</text><path d="M280 104 L300 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="108" font-size="11" text-anchor="start" fill="#111">O3</text><rect x="145" y="165" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.0" y="187.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M135 173 L145 173" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="177" font-size="10" text-anchor="end" fill="#111">I1</text><path d="M90 131 L112 131 L112 191 L145 191" fill="none" stroke="#111" stroke-width="1.6"/><rect x="240" y="138" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="160.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 146 L240 146" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="150" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 173 L207 173 L207 164 L240 164" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 146 L300 146" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="150" font-size="11" text-anchor="start" fill="#111">O4</text><path d="M280 164 L300 164" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="168" font-size="11" text-anchor="start" fill="#111">O5</text><rect x="240" y="198" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="220.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 206 L240 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="210" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 191 L207 191 L207 224 L240 224" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 206 L300 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="210" font-size="11" text-anchor="start" fill="#111">O6</text><path d="M280 224 L300 224" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="228" font-size="11" text-anchor="start" fill="#111">O7</text></svg>

**General rule.** Build $M$ outputs from decoders with $N$ outputs each. The last level needs $\lceil M/N\rceil$ decoders. Each of them needs an enable line, and these are made by the level before it, and so on:

$$\text{levels } K=\lceil\log_N M\rceil$$

$$\left\lceil\frac{M}{N}\right\rceil+\left\lceil\frac{M}{N^2}\right\rceil+\dots+1\text{ decoders}$$

For $m\times2^m$ from $n\times2^n$: put $M=2^m$ and $N=2^n$, so $K=\lceil m/n\rceil$. Example: 6×64 from 3×8 needs $8+1=9$ decoders in 2 levels.

**4×16 from two 3×8:** $I_2I_1I_0$ go to both. The MSB $I_3$ selects one of them through the enable, and one NOT gate is needed.

<svg viewBox="0 0 300 210" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="120" y="15" width="70" height="80" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="155.0" y="60.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">3×8</text><path d="M100 29 L120 29" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="33" font-size="11" text-anchor="end" fill="#111">I2</text><path d="M100 45 L120 45" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="49" font-size="11" text-anchor="end" fill="#111">I1</text><path d="M100 61 L120 61" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="65" font-size="11" text-anchor="end" fill="#111">I0</text><text x="126" y="87" font-size="11" text-anchor="start" fill="#111">E</text><path d="M190 55 L215 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 55 L208 51 L208 59 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="220" y="59" font-size="12" text-anchor="start" fill="#111">O0 – O7</text><rect x="120" y="115" width="70" height="80" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="155.0" y="160.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">3×8</text><path d="M100 129 L120 129" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="133" font-size="11" text-anchor="end" fill="#111">I2</text><path d="M100 145 L120 145" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="149" font-size="11" text-anchor="end" fill="#111">I1</text><path d="M100 161 L120 161" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="165" font-size="11" text-anchor="end" fill="#111">I0</text><text x="126" y="187" font-size="11" text-anchor="start" fill="#111">E</text><path d="M190 155 L215 155" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 155 L208 151 L208 159 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="220" y="159" font-size="12" text-anchor="start" fill="#111">O8 – O15</text><text x="12" y="120" font-size="13" text-anchor="middle" fill="#111">I3</text><path d="M22 116 L40 116" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="116" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M40 116 L40 83 L60 83" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 73 L78 83 L60 93 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="83" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 83 L120 83" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 116 L40 183 L120 183" fill="none" stroke="#111" stroke-width="1.6"/></svg>

- $I_3=0$ → upper decoder on → outputs 0 to 7
- $I_3=1$ → lower decoder on → outputs 8 to 15

> [!WARNING]
> The inverter belongs to the decoder of the **lower** half (0 to 7). Without it, codes 0000 to 0111 would switch on outputs 8 to 15.

### Address decoding

A chip is enabled only for some addresses. Count the ways for each independent part and multiply.

Example: 6 address bits, Enable $=(A_5+A_4)\cdot(A_3\oplus A_2)\cdot\overline{A_1+A_0}$.

- $A_5+A_4=1$: 3 ways
- $A_3\oplus A_2=1$: 2 ways
- $\overline{A_1+A_0}=1$: 1 way

The chip answers to $3\times2\times1=6$ addresses.

## 12. ROM as a combinational circuit

A ROM stores a fixed word at each address. If the address bits are the inputs and the word is the output, a ROM realises any truth table directly, without minimization.

**ROM = decoder + matrix.** The decoder makes one row line for every address. Each output bit is a column line. A **link** (dot) at a crossing stores a 1.

This ROM is a half adder: $S$ is linked to rows 1 and 2, $C$ to row 3.

<svg viewBox="0 0 240 130" width="240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="10" width="70" height="96" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="85.0" y="55.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×4</text><text x="85.0" y="70.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">DEC</text><path d="M120 25 L204 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="29" font-size="10" text-anchor="end" fill="#333">0</text><path d="M120 47 L204 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="51" font-size="10" text-anchor="end" fill="#333">1</text><path d="M120 69 L204 69" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="73" font-size="10" text-anchor="end" fill="#333">2</text><path d="M120 91 L204 91" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="95" font-size="10" text-anchor="end" fill="#333">3</text><path d="M142 10 L142 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="126" font-size="12" text-anchor="middle" fill="#111">S</text><path d="M172 10 L172 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="126" font-size="12" text-anchor="middle" fill="#111">C</text><circle cx="142" cy="47" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="142" cy="69" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="172" cy="91" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M28 42.0 L50 42.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="46.0" font-size="12" text-anchor="end" fill="#111">A</text><path d="M28 74.0 L50 74.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="78.0" font-size="12" text-anchor="end" fill="#111">B</text></svg>

- Lines that enter or leave the matrix are called **connections**: rows + columns.
- Row–column crossings are called **links**: rows × columns.

$$\text{ROM size}=2^n\times m\text{ bits}$$

$n$ = number of inputs (address bits), $m$ = number of outputs (bits in a word).

### Decoder + multiplexer: fewer connections

Take $F(A,B,C)=\Sigma m(0,1,5,7)$.

- **One 3×8 decoder:** 8 rows + 1 column = 9 connections, $8\times1=8$ links.
- **2×4 decoder + 2×1 MUX:** $A,B$ choose a row. One column holds the values for $C=0$ and the other for $C=1$, and $C$ chooses the column. $4+2=6$ connections, $4\times2=8$ links.

<svg viewBox="0 0 300 190" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="10" width="70" height="96" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="85.0" y="55.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×4</text><text x="85.0" y="70.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">DEC</text><path d="M120 25 L212 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="29" font-size="10" text-anchor="end" fill="#333">0</text><path d="M120 47 L212 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="51" font-size="10" text-anchor="end" fill="#333">1</text><path d="M120 69 L212 69" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="73" font-size="10" text-anchor="end" fill="#333">2</text><path d="M120 91 L212 91" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="95" font-size="10" text-anchor="end" fill="#333">3</text><path d="M142 10 L142 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="126" font-size="12" text-anchor="middle" fill="#111"></text><path d="M176 10 L176 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="176" y="126" font-size="12" text-anchor="middle" fill="#111"></text><circle cx="142" cy="25" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="176" cy="25" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="176" cy="69" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="176" cy="91" r="4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M28 42.0 L50 42.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="46.0" font-size="12" text-anchor="end" fill="#111">A</text><path d="M28 74.0 L50 74.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="78.0" font-size="12" text-anchor="end" fill="#111">B</text><path d="M142 112 L142 128" fill="none" stroke="#111" stroke-width="1.6"/><path d="M176 112 L176 128" fill="none" stroke="#111" stroke-width="1.6"/><rect x="122" y="128" width="74" height="32" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="159.0" y="149.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1 MUX</text><text x="142" y="125" font-size="9" text-anchor="end" fill="#111">0</text><text x="172" y="125" font-size="9" text-anchor="end" fill="#111">1</text><path d="M100 144 L122 144" fill="none" stroke="#111" stroke-width="1.6"/><text x="92" y="148" font-size="13" text-anchor="middle" fill="#111">C</text><path d="M159 160 L159 180" fill="none" stroke="#111" stroke-width="1.6"/><path d="M159 180 L155 173 L163 173 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="168" y="178" font-size="13" text-anchor="start" fill="#111">F</text></svg>

Row 0 ($\bar{A}\bar{B}$) has both dots because $m_0$ and $m_1$ are 1. Rows 2 and 3 have a dot only for $C=1$ ($m_5$, $m_7$).

For $n$ variables with $d$ of them on the decoder and $n-d$ on the MUX:

$$\text{connections}=2^d+2^{n-d}$$

$$\text{links}=2^n$$

| Decoder bits | MUX bits | Connections ($n=10$) | Links |
|:-:|:-:|:-:|:-:|
| 10 | 0 | $1024+1=1025$ | 1024 |
| 5 | 5 | $32+32=64$ | 1024 |
| 4 | 6 | $16+64=80$ | 1024 |
| 3 | 7 | $8+128=136$ | 1024 |

The links never change. The connections are fewest when the bits are split **equally**, and grow again on both sides of that point.

### Expanding a ROM

<svg viewBox="0 0 330 330" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="165" y="14" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">More words: 8 × 8 from two 4 × 8</text><rect x="130" y="28" width="78" height="54" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="169.0" y="60.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">ROM 4×8</text><path d="M104 42 L130 42" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="46" font-size="11" text-anchor="end" fill="#111">A1A0</text><text x="135" y="76" font-size="10" text-anchor="start" fill="#111">E</text><path d="M208 55 L245 55" fill="none" stroke="#111" stroke-width="1.6"/><rect x="130" y="98" width="78" height="54" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="169.0" y="130.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">ROM 4×8</text><path d="M104 112 L130 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="116" font-size="11" text-anchor="end" fill="#111">A1A0</text><text x="135" y="146" font-size="10" text-anchor="start" fill="#111">E</text><path d="M208 125 L245 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M245 55 L245 125" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="245" cy="90" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M245 90 L278 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M278 90 L271 86 L271 94 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="284" y="94" font-size="12" text-anchor="start" fill="#111">8 bits</text><text x="12" y="94" font-size="13" text-anchor="middle" fill="#111">A2</text><path d="M22 90 L40 90" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="90" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M40 90 L40 72 L70 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 62 L88 72 L70 82 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="91.6" cy="72" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M95.2 72 L130 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 90 L40 142 L130 142" fill="none" stroke="#111" stroke-width="1.6"/><text x="165" y="190" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Wider words: 4 × 16 from two 4 × 8</text><rect x="130" y="204" width="78" height="54" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="169.0" y="236.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">ROM 4×8</text><path d="M104 218 L130 218" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="222" font-size="11" text-anchor="end" fill="#111">A1A0</text><path d="M104 246 L130 246" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="250" font-size="11" text-anchor="end" fill="#111">E = 1</text><path d="M208 231 L240 231" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 231 L233 227 L233 235 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="246" y="235" font-size="12" text-anchor="start" fill="#111">bits 15–8</text><rect x="130" y="266" width="78" height="54" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="169.0" y="298.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">ROM 4×8</text><path d="M104 280 L130 280" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="284" font-size="11" text-anchor="end" fill="#111">A1A0</text><path d="M104 308 L130 308" fill="none" stroke="#111" stroke-width="1.6"/><text x="98" y="312" font-size="11" text-anchor="end" fill="#111">E = 1</text><path d="M208 293 L240 293" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 293 L233 289 L233 297 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="246" y="297" font-size="12" text-anchor="start" fill="#111">bits 7–0</text></svg>

- **More words (address expansion):** 8×8 from two 4×8. The new address bit $A_2$ goes to the enables, inverted for the lower half. The data lines are shared. The word size stays 8 bits.
- **Wider words (word expansion):** 4×16 from two 4×8. Both chips get the same address and are both enabled. Each gives half of the word. The number of words stays 4. For address 00, the first row of **both** chips is read.

$$\text{chips}=\frac{W}{w}\times\frac{B}{b}$$

$W$, $B$ = words and bits per word that are wanted; $w$, $b$ = words and bits per word of one chip.

## 13. Demultiplexer (DEMUX)

A demultiplexer is a **distributor**: one data input is sent to one of many outputs. The select lines choose which one, like a rotary switch with many positions. It does the reverse of a multiplexer.

A $1\times2^n$ DEMUX has 1 data input, $2^n$ outputs and $n$ select lines. For 1×4:

| $S_1$ | $S_0$ | $O_0$ | $O_1$ | $O_2$ | $O_3$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | $I$ | 0 | 0 | 0 |
| 0 | 1 | 0 | $I$ | 0 | 0 |
| 1 | 0 | 0 | 0 | $I$ | 0 |
| 1 | 1 | 0 | 0 | 0 | $I$ |

$$O_0=I\bar{S_1}\bar{S_0}\qquad O_1=I\bar{S_1}S_0$$

$$O_2=IS_1\bar{S_0}\qquad O_3=IS_1S_0$$

<svg viewBox="0 0 240 200" width="240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M70 8 H88 A17 17 0 0 1 88 42 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 14 L70 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="18" font-size="11" text-anchor="end" fill="#111">I</text><path d="M52 25 L70 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="29" font-size="11" text-anchor="end" fill="#111">S1'</text><path d="M52 36 L70 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="40" font-size="11" text-anchor="end" fill="#111">S0'</text><path d="M105 25 L127 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="29" font-size="12" text-anchor="start" fill="#111">O0 = I S1' S0'</text><path d="M70 56 H88 A17 17 0 0 1 88 90 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 62 L70 62" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="66" font-size="11" text-anchor="end" fill="#111">I</text><path d="M52 73 L70 73" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="77" font-size="11" text-anchor="end" fill="#111">S1'</text><path d="M52 84 L70 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="88" font-size="11" text-anchor="end" fill="#111">S0</text><path d="M105 73 L127 73" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="77" font-size="12" text-anchor="start" fill="#111">O1 = I S1' S0</text><path d="M70 104 H88 A17 17 0 0 1 88 138 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 110 L70 110" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="114" font-size="11" text-anchor="end" fill="#111">I</text><path d="M52 121 L70 121" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="125" font-size="11" text-anchor="end" fill="#111">S1</text><path d="M52 132 L70 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="136" font-size="11" text-anchor="end" fill="#111">S0'</text><path d="M105 121 L127 121" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="125" font-size="12" text-anchor="start" fill="#111">O2 = I S1 S0'</text><path d="M70 152 H88 A17 17 0 0 1 88 186 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 158 L70 158" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="162" font-size="11" text-anchor="end" fill="#111">I</text><path d="M52 169 L70 169" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="173" font-size="11" text-anchor="end" fill="#111">S1</text><path d="M52 180 L70 180" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="184" font-size="11" text-anchor="end" fill="#111">S0</text><path d="M105 169 L127 169" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="173" font-size="12" text-anchor="start" fill="#111">O3 = I S1 S0</text></svg>

> [!TIP]
> A DEMUX and a **decoder with enable** are the same circuit. Use the enable as the data input $I$ and the decoder inputs as the select lines.

## 14. Multiplexer (MUX)

Multiplexing means **sharing**. For example, several devices share one bus to talk to a computer. A MUX takes many data inputs and passes **one** of them to its single output. The select lines choose which one.

A $2^n\times1$ MUX has $2^n$ data inputs, $n$ select lines and 1 output.

**4×1 MUX:** output is $D_0,D_1,D_2,D_3$ for $S_1S_0=00,01,10,11$.

$$\begin{aligned}Z=\;&\bar{S_1}\bar{S_0}D_0+\bar{S_1}S_0D_1\\&+S_1\bar{S_0}D_2+S_1S_0D_3\end{aligned}$$

<svg viewBox="0 0 290 200" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M70 8 H88 A17 17 0 0 1 88 42 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 14 L70 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="18" font-size="11" text-anchor="end" fill="#111">D0</text><path d="M52 25 L70 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="29" font-size="11" text-anchor="end" fill="#111">S1'</text><path d="M52 36 L70 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="40" font-size="11" text-anchor="end" fill="#111">S0'</text><path d="M105 25 L150 25 L150 79 L186 79" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 56 H88 A17 17 0 0 1 88 90 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 62 L70 62" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="66" font-size="11" text-anchor="end" fill="#111">D1</text><path d="M52 73 L70 73" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="77" font-size="11" text-anchor="end" fill="#111">S1'</text><path d="M52 84 L70 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="88" font-size="11" text-anchor="end" fill="#111">S0</text><path d="M105 73 L132 73 L132 92 L186 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 104 H88 A17 17 0 0 1 88 138 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 110 L70 110" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="114" font-size="11" text-anchor="end" fill="#111">D2</text><path d="M52 121 L70 121" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="125" font-size="11" text-anchor="end" fill="#111">S1</text><path d="M52 132 L70 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="136" font-size="11" text-anchor="end" fill="#111">S0'</text><path d="M105 121 L132 121 L132 105 L186 105" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 152 H88 A17 17 0 0 1 88 186 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 158 L70 158" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="162" font-size="11" text-anchor="end" fill="#111">D3</text><path d="M52 169 L70 169" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="173" font-size="11" text-anchor="end" fill="#111">S1</text><path d="M52 180 L70 180" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="184" font-size="11" text-anchor="end" fill="#111">S0</text><path d="M105 169 L150 169 L150 118 L186 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M177 70 Q210 70 230 98 Q210 126 177 126 Q190 98 177 70 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M230 98 L255 98" fill="none" stroke="#111" stroke-width="1.6"/><text x="262" y="102" font-size="13" text-anchor="middle" fill="#111">Z</text></svg>

The select code enables exactly one AND gate. Its data passes through the OR gate, and the other AND gates give 0. With an enable, the whole expression is multiplied by $E$.

### MUX as a universal block

2×1 MUX: $Y=\bar{S}I_0+SI_1$. With constants 0 and 1 it can make every gate:

| Gate | $S$ | $I_0$ | $I_1$ | 2×1 MUXes |
|---|:-:|:-:|:-:|:-:|
| NOT $\bar{A}$ | $A$ | 1 | 0 | 1 |
| AND $AB$ | $A$ | 0 | $B$ | 1 |
| OR $A+B$ | $A$ | $B$ | 1 | 1 |
| NAND | $A$ | 1 | $\bar{B}$ | 2 |
| NOR | $A$ | $\bar{B}$ | 0 | 2 |
| XOR | $A$ | $B$ | $\bar{B}$ | 2 |
| XNOR | $A$ | $\bar{B}$ | $B$ | 2 |

The gates with 2 need one extra MUX as an inverter to make $\bar{B}$.

**NAND:** if $x=0$ the output is 1; if $x=1$ it is $\bar{y}$.

<svg viewBox="0 0 285 115" width="285" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="55" y="18" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="80.0" y="53.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M39 34.0 L55 34.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="38.0" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="38.0" font-size="9" text-anchor="start" fill="#555">0</text><path d="M39 62.0 L55 62.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="66.0" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="66.0" font-size="9" text-anchor="start" fill="#555">1</text><path d="M80.0 78 L80.0 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="80.0" y="103" font-size="12" text-anchor="middle" fill="#111">y</text><path d="M105 48 L135 48 L135 62 L160 62" fill="none" stroke="#111" stroke-width="1.6"/><rect x="160" y="18" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="185.0" y="53.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M144 34.0 L160 34.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="38.0" font-size="12" text-anchor="end" fill="#111">1</text><text x="164" y="38.0" font-size="9" text-anchor="start" fill="#555">0</text><text x="164" y="66.0" font-size="9" text-anchor="start" fill="#555">1</text><path d="M185.0 78 L185.0 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="185.0" y="103" font-size="12" text-anchor="middle" fill="#111">x</text><text x="120" y="42" font-size="11" text-anchor="middle" fill="#111">y'</text><path d="M210 48 L232 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M232 48 L225 44 L225 52 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="238" y="52" font-size="12" text-anchor="start" fill="#111">NAND</text></svg>

**NOR:** if $x=0$ the output is $\bar{y}$; if $x=1$ it is 0.

<svg viewBox="0 0 285 115" width="285" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="55" y="18" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="80.0" y="53.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M39 34.0 L55 34.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="38.0" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="38.0" font-size="9" text-anchor="start" fill="#555">0</text><path d="M39 62.0 L55 62.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="66.0" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="66.0" font-size="9" text-anchor="start" fill="#555">1</text><path d="M80.0 78 L80.0 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="80.0" y="103" font-size="12" text-anchor="middle" fill="#111">y</text><path d="M105 48 L125 48 L125 34 L160 34" fill="none" stroke="#111" stroke-width="1.6"/><rect x="160" y="18" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="185.0" y="53.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><text x="164" y="38.0" font-size="9" text-anchor="start" fill="#555">0</text><path d="M144 62.0 L160 62.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="66.0" font-size="12" text-anchor="end" fill="#111">0</text><text x="164" y="66.0" font-size="9" text-anchor="start" fill="#555">1</text><path d="M185.0 78 L185.0 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="185.0" y="103" font-size="12" text-anchor="middle" fill="#111">x</text><text x="120" y="42" font-size="11" text-anchor="middle" fill="#111">y'</text><path d="M210 48 L232 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M232 48 L225 44 L225 52 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="238" y="52" font-size="12" text-anchor="start" fill="#111">NOR</text></svg>

### Bigger MUX from smaller ones

**8×1 from 2×1:** $S_0$ controls the first level, $S_1$ the second, $S_2$ the last. Total $4+2+1=7$.

<svg viewBox="0 0 340 285" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="48" y="8" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="32.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M32 17.0 L48 17.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="21.0" font-size="12" text-anchor="end" fill="#111">I0</text><path d="M32 37.0 L48 37.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="41.0" font-size="12" text-anchor="end" fill="#111">I1</text><path d="M69.0 46 L69.0 58" fill="none" stroke="#111" stroke-width="1.6"/><text x="69.0" y="71" font-size="12" text-anchor="middle" fill="#111">S0</text><rect x="48" y="76" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="100.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M32 85.0 L48 85.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="89.0" font-size="12" text-anchor="end" fill="#111">I2</text><path d="M32 105.0 L48 105.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="109.0" font-size="12" text-anchor="end" fill="#111">I3</text><path d="M69.0 114 L69.0 126" fill="none" stroke="#111" stroke-width="1.6"/><text x="69.0" y="139" font-size="12" text-anchor="middle" fill="#111">S0</text><rect x="48" y="144" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="168.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M32 153.0 L48 153.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="157.0" font-size="12" text-anchor="end" fill="#111">I4</text><path d="M32 173.0 L48 173.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="177.0" font-size="12" text-anchor="end" fill="#111">I5</text><path d="M69.0 182 L69.0 194" fill="none" stroke="#111" stroke-width="1.6"/><text x="69.0" y="207" font-size="12" text-anchor="middle" fill="#111">S0</text><rect x="48" y="212" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="69.0" y="236.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M32 221.0 L48 221.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="225.0" font-size="12" text-anchor="end" fill="#111">I6</text><path d="M32 241.0 L48 241.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="28" y="245.0" font-size="12" text-anchor="end" fill="#111">I7</text><path d="M69.0 250 L69.0 262" fill="none" stroke="#111" stroke-width="1.6"/><text x="69.0" y="275" font-size="12" text-anchor="middle" fill="#111">S0</text><rect x="150" y="42" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="171.0" y="66.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M171 80 L171 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="171" y="103" font-size="12" text-anchor="middle" fill="#111">S1</text><path d="M90 27 L120 27 L120 53 L150 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 95 L120 95 L120 69 L150 69" fill="none" stroke="#111" stroke-width="1.6"/><path d="M192 61 L222 61 L222 118 L250 118" fill="none" stroke="#111" stroke-width="1.6"/><rect x="150" y="178" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="171.0" y="202.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M171 216 L171 226" fill="none" stroke="#111" stroke-width="1.6"/><text x="171" y="239" font-size="12" text-anchor="middle" fill="#111">S1</text><path d="M90 163 L120 163 L120 189 L150 189" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 231 L120 231 L120 205 L150 205" fill="none" stroke="#111" stroke-width="1.6"/><path d="M192 197 L222 197 L222 134 L250 134" fill="none" stroke="#111" stroke-width="1.6"/><rect x="250" y="107" width="42" height="38" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="271.0" y="131.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2×1</text><path d="M271 145 L271 155" fill="none" stroke="#111" stroke-width="1.6"/><text x="271" y="168" font-size="12" text-anchor="middle" fill="#111">S2</text><path d="M292 126 L314 126" fill="none" stroke="#111" stroke-width="1.6"/><path d="M314 126 L307 122 L307 130 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="326" y="130" font-size="13" text-anchor="middle" fill="#111">Z</text></svg>

Check $S_2S_1S_0=011$: the first level passes $I_1,I_3,I_5,I_7$; the second passes $I_3$ and $I_7$; the last passes $I_3$. Correct, because $011=3$.

**General rule** for $M\times1$ from $N\times1$. $M$ lines need $\lceil M/N\rceil$ devices, their outputs need $\lceil M/N^2\rceil$, and so on until one is left:

$$\text{levels }K=\lceil\log_N M\rceil$$

$$\text{devices}=\sum_{k=1}^{K}\left\lceil\frac{M}{N^k}\right\rceil$$

### MUX as a logic function generator

**Method 1: all $n$ variables on the select lines** ($2^n\times1$ MUX). Data input $D_i$ = the value of $F$ in row $i$. For $F=A\oplus B\oplus C$: $D_1=D_2=D_4=D_7=1$ and $D_0=D_3=D_5=D_6=0$.

**Method 2: $n-1$ variables on the select lines** ($2^{n-1}\times1$ MUX). Each data input is 0, 1, or the last variable $X$ or $\bar{X}$.

<svg viewBox="0 0 330 235" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="55" y="12" width="70" height="176" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="90.0" y="105.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">8×1</text><path d="M39 28.0 L55 28.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="32.0" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="32.0" font-size="9" text-anchor="start" fill="#555">0</text><path d="M39 48.57142857142857 L55 48.57142857142857" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="52.57142857142857" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="52.57142857142857" font-size="9" text-anchor="start" fill="#555">1</text><path d="M39 69.14285714285714 L55 69.14285714285714" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="73.14285714285714" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="73.14285714285714" font-size="9" text-anchor="start" fill="#555">2</text><path d="M39 89.71428571428572 L55 89.71428571428572" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="93.71428571428572" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="93.71428571428572" font-size="9" text-anchor="start" fill="#555">3</text><path d="M39 110.28571428571429 L55 110.28571428571429" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="114.28571428571429" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="114.28571428571429" font-size="9" text-anchor="start" fill="#555">4</text><path d="M39 130.85714285714286 L55 130.85714285714286" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="134.85714285714286" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="134.85714285714286" font-size="9" text-anchor="start" fill="#555">5</text><path d="M39 151.42857142857144 L55 151.42857142857144" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="155.42857142857144" font-size="12" text-anchor="end" fill="#111">0</text><text x="59" y="155.42857142857144" font-size="9" text-anchor="start" fill="#555">6</text><path d="M39 172.0 L55 172.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="35" y="176.0" font-size="12" text-anchor="end" fill="#111">1</text><text x="59" y="176.0" font-size="9" text-anchor="start" fill="#555">7</text><path d="M72.5 188 L72.5 200" fill="none" stroke="#111" stroke-width="1.6"/><text x="72.5" y="213" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M90.0 188 L90.0 200" fill="none" stroke="#111" stroke-width="1.6"/><text x="90.0" y="213" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M107.5 188 L107.5 200" fill="none" stroke="#111" stroke-width="1.6"/><text x="107.5" y="213" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M125 100 L145 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M145 100 L138 96 L138 104 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="150" y="104" font-size="12" text-anchor="start" fill="#111">F</text><text x="90" y="231" font-size="11" text-anchor="middle" fill="#111">8×1: truth table column</text><rect x="225" y="50" width="60" height="100" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="255.0" y="105.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">4×1</text><path d="M209 66.0 L225 66.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="205" y="70.0" font-size="12" text-anchor="end" fill="#111">C</text><text x="229" y="70.0" font-size="9" text-anchor="start" fill="#555">0</text><path d="M209 88.66666666666667 L225 88.66666666666667" fill="none" stroke="#111" stroke-width="1.6"/><text x="205" y="92.66666666666667" font-size="12" text-anchor="end" fill="#111">C'</text><text x="229" y="92.66666666666667" font-size="9" text-anchor="start" fill="#555">1</text><path d="M209 111.33333333333334 L225 111.33333333333334" fill="none" stroke="#111" stroke-width="1.6"/><text x="205" y="115.33333333333334" font-size="12" text-anchor="end" fill="#111">C'</text><text x="229" y="115.33333333333334" font-size="9" text-anchor="start" fill="#555">2</text><path d="M209 134.0 L225 134.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="205" y="138.0" font-size="12" text-anchor="end" fill="#111">C</text><text x="229" y="138.0" font-size="9" text-anchor="start" fill="#555">3</text><path d="M245.0 150 L245.0 162" fill="none" stroke="#111" stroke-width="1.6"/><text x="245.0" y="175" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M265.0 150 L265.0 162" fill="none" stroke="#111" stroke-width="1.6"/><text x="265.0" y="175" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M285 100 L303 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M303 100 L296 96 L296 104 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="308" y="104" font-size="12" text-anchor="start" fill="#111">F</text><text x="258" y="196" font-size="11" text-anchor="middle" fill="#111">4×1: C on data</text></svg>

**How to find the data inputs.** Example: $F(A,B,C)=\Sigma m(0,3,4,5)$ with $S_1=B$, $S_0=C$ and $A$ on the data side.

| $BC$ | Minterm for $A=0$ | Minterm for $A=1$ | Data input |
|:-:|:-:|:-:|:-:|
| 00 | **0** | **4** | $I_0=1$ |
| 01 | 1 | **5** | $I_1=A$ |
| 10 | 2 | 6 | $I_2=0$ |
| 11 | **3** | 7 | $I_3=\bar{A}$ |

Bold numbers are in $F$. Both → 1, none → 0, only the $A=1$ one → $A$, only the $A=0$ one → $\bar{A}$.

> [!IMPORTANT]
> Any function of $n$ variables can be made with **one $2^{n-1}\times1$ MUX and one inverter**.

## 15. Comparator

A comparator compares the size of two binary numbers. A simple one tells only whether they are equal. A full one has three outputs: $A>B$, $A=B$, $A<B$.

For one bit, XNOR is a comparator: it gives 1 when both bits are equal.

**2-bit comparator** for $A=A_1A_0$ and $B=B_1B_0$ ($A_1,B_1$ are the MSBs). Let $x_i=A_i\odot B_i$.

- **Equal:** both pairs of bits are equal.

$$(A=B)=x_1x_0$$

- **Greater:** the MSB decides; if the MSBs are equal, the LSB decides.

$$(A>B)=A_1\bar{B_1}+x_1A_0\bar{B_0}$$

- **Less:**

$$(A<B)=\bar{A_1}B_1+x_1\bar{A_0}B_0$$

<svg viewBox="0 0 340 250" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M28 17 L56 17" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="21" font-size="11" text-anchor="end" fill="#111">A1</text><path d="M28 33 L56 33" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="37" font-size="11" text-anchor="end" fill="#111">B1</text><path d="M57 10 Q82 10 96 25 Q82 40 57 40 Q67 25 57 10 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 10 Q61 25 51 40" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="25" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M103.2 25 L130 25 L130 37 L150 37" fill="none" stroke="#111" stroke-width="1.6"/><text x="118" y="20" font-size="11" text-anchor="middle" fill="#111">x1</text><path d="M28 57 L56 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="61" font-size="11" text-anchor="end" fill="#111">A0</text><path d="M28 73 L56 73" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="77" font-size="11" text-anchor="end" fill="#111">B0</text><path d="M57 50 Q82 50 96 65 Q82 80 57 80 Q67 65 57 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 50 Q61 65 51 80" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M103.2 65 L130 65 L130 53 L150 53" fill="none" stroke="#111" stroke-width="1.6"/><text x="118" y="60" font-size="11" text-anchor="middle" fill="#111">x0</text><path d="M150 30 H168 A15 15 0 0 1 168 60 H150 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M183 45 L203 45" fill="none" stroke="#111" stroke-width="1.6"/><text x="208" y="49" font-size="12" text-anchor="start" fill="#111">A = B</text><path d="M44 92 L70 92" fill="none" stroke="#111" stroke-width="1.6"/><text x="40" y="96" font-size="11" text-anchor="end" fill="#111">A1</text><path d="M44 108 L70 108" fill="none" stroke="#111" stroke-width="1.6"/><text x="40" y="112" font-size="11" text-anchor="end" fill="#111">B1'</text><path d="M70 85 H88 A15 15 0 0 1 88 115 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M103 100 L150 100 L150 111 L182 111" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 122 H88 A17 17 0 0 1 88 156 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 128 L70 128" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="132" font-size="11" text-anchor="end" fill="#111">x1</text><path d="M52 139 L70 139" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="143" font-size="11" text-anchor="end" fill="#111">A0</text><path d="M52 150 L70 150" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="154" font-size="11" text-anchor="end" fill="#111">B0'</text><path d="M105 139 L150 139 L150 127 L182 127" fill="none" stroke="#111" stroke-width="1.6"/><path d="M177 104 Q202 104 216 119 Q202 134 177 134 Q187 119 177 104 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M216 119 L231 119" fill="none" stroke="#111" stroke-width="1.6"/><text x="236" y="123" font-size="12" text-anchor="start" fill="#111">A > B</text><path d="M44 182 L70 182" fill="none" stroke="#111" stroke-width="1.6"/><text x="40" y="186" font-size="11" text-anchor="end" fill="#111">A1'</text><path d="M44 198 L70 198" fill="none" stroke="#111" stroke-width="1.6"/><text x="40" y="202" font-size="11" text-anchor="end" fill="#111">B1</text><path d="M70 175 H88 A15 15 0 0 1 88 205 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M103 190 L150 190 L150 201 L182 201" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 212 H88 A17 17 0 0 1 88 246 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 218 L70 218" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="222" font-size="11" text-anchor="end" fill="#111">x1</text><path d="M52 229 L70 229" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="233" font-size="11" text-anchor="end" fill="#111">A0'</text><path d="M52 240 L70 240" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="244" font-size="11" text-anchor="end" fill="#111">B0</text><path d="M105 229 L150 229 L150 217 L182 217" fill="none" stroke="#111" stroke-width="1.6"/><path d="M177 194 Q202 194 216 209 Q202 224 177 224 Q187 209 177 194 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M216 209 L231 209" fill="none" stroke="#111" stroke-width="1.6"/><text x="236" y="213" font-size="12" text-anchor="start" fill="#111">A &lt; B</text></svg>

For more bits, continue the same way: $A_2\bar{B_2}+x_2A_1\bar{B_1}+x_2x_1A_0\bar{B_0}$.

## 16. Hazards

A **hazard** is a possible unwanted short pulse at the output. It comes from different delays on different paths. The pulse itself is called a **glitch**, spurious spike or switching transient. Hazards occur in combinational and in sequential circuits.

**Example:** $F=AB+\bar{A}C$ with $B=C=1$. Logically $F=A+\bar{A}=1$. When $A$ falls, $AB$ goes to 0 at once, but $\bar{A}C$ rises later because of the inverter. For a short time both are 0.

<svg viewBox="0 0 330 235" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="26" font-size="13" text-anchor="middle" fill="#111">A</text><text x="12" y="42" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M20 22 L100 22" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 38 L100 38" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="22" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M100 15 H118 A15 15 0 0 1 118 45 H100 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M133 30 L170 30 L170 46 L192 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 22 L40 72 L58 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M58 62 L76 72 L58 82 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="79.6" cy="72" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M83.2 72 L100 72 L100 74" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 90 L100 90" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="94" font-size="13" text-anchor="middle" fill="#111">C</text><path d="M100 67 H118 A15 15 0 0 1 118 97 H100 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M133 82 L170 82 L170 62 L192 62" fill="none" stroke="#111" stroke-width="1.6"/><path d="M187 39 Q212 39 226 54 Q212 69 187 69 Q197 54 187 39 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M226 54 L241 54" fill="none" stroke="#111" stroke-width="1.6"/><text x="246" y="58" font-size="13" text-anchor="start" fill="#111">F</text><path d="M70 140 L300 140" fill="none" stroke="#111" stroke-width="0.8"/><path d="M70 122 L142 122 L142 140 L300 140" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="136" font-size="12" text-anchor="end" fill="#111">A</text><path d="M70 172 L300 172" fill="none" stroke="#111" stroke-width="0.8"/><path d="M70 154 L164 154 L164 172 L300 172" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="168" font-size="12" text-anchor="end" fill="#111">AB</text><path d="M70 204 L300 204" fill="none" stroke="#111" stroke-width="0.8"/><path d="M70 204 L186 204 L186 186 L300 186" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="200" font-size="12" text-anchor="end" fill="#111">A'C</text><path d="M164 112 L164 226" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><path d="M186 112 L186 226" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><text x="175.0" y="232" font-size="11" text-anchor="middle" fill="#b3261e">both 0: glitch</text></svg>

| Type | Output should | Output does |
|---|---|---|
| Static-1 | stay 1 | $1\to0\to1$ |
| Static-0 | stay 0 | $0\to1\to0$ |
| Dynamic | change once | changes three or more times |

**Finding a static-1 hazard in an AND-OR circuit:** on the K-map, look for two adjacent 1s that are not inside a **common** group. **Removing it:** add a group that covers both. Here that is the consensus term $BC$:

$$F=AB+\bar{A}C+BC$$

This term is redundant for the logic but needed for a clean output.

## 17. Extra (not in PDF)

### Delay of a ripple adder built from gates

If the full adder is made of 2 half adders and an OR gate, with delays $t_X$ (XOR), $t_A$ (AND), $t_O$ (OR):

- First carry: $t_X+t_A+t_O$
- Every later stage adds only $t_A+t_O$, because $A_i\oplus B_i$ is already ready.
- Last sum: $C_{n-1}$ plus one $t_X$.

$$C_n:\;t_X+n(t_A+t_O)$$

$$S_{n-1}:\;2t_X+(n-1)(t_A+t_O)$$

These hold when $t_X\ge t_A$. The adder time is the larger of the two.

### Overflow in the adder–subtractor

For signed numbers, overflow $=C_n\oplus C_{n-1}$, the XOR of the last two carries. For unsigned addition, overflow is $C_n=1$. For unsigned subtraction, $C_n=0$ means a borrow, so $A<B$.

### Active-low decoder

Many decoders have active-**low** outputs: the chosen output is 0 and all others are 1, so output $i$ is $\overline{m_i}=M_i$.

- NAND of the chosen outputs = OR of those minterms.
- AND of the chosen outputs = product of those maxterms.

### Code converters

- Binary to Gray: $G_{n-1}=B_{n-1}$, $G_i=B_{i+1}\oplus B_i$. It needs $n-1$ XOR gates, one XOR delay.
- Gray to binary: $B_{n-1}=G_{n-1}$, $B_i=B_{i+1}\oplus G_i$. It needs $n-1$ XOR gates in a chain.

### Parity

- Even parity bit of $n$ data bits: $P=D_1\oplus D_2\oplus\dots\oplus D_n$, so the total number of 1s becomes even.
- The checker XORs all received bits including $P$. Output 1 means an error. An even number of wrong bits is not detected.

### Comparator count

Of the $2^{2n}$ input pairs of an $n$-bit comparator, $2^n$ are equal and the rest divide equally:

$$\frac{2^{2n}-2^n}{2}=2^{n-1}(2^n-1)\text{ pairs}$$

### Array multiplier

$m\times n$ bits: $mn$ AND gates make the partial product bits, and $(n-1)$ adders of $m$ bits add them. A ROM for the same job needs $2^{m+n}\times(m+n)$ bits.

### Counting 1s with full adders

A full adder turns 3 lines of equal weight into a 2-bit number, so it reduces the number of lines by 1. To count the 1s among $2^k-1$ inputs with full adders only, $2^k-1-k$ full adders are needed. For 7 inputs that is 4.

### ROM, PLA, PAL

| | AND part (decoder) | OR part |
|---|---|---|
| ROM | fixed, all $2^n$ minterms | programmable |
| PAL | programmable | fixed |
| PLA | programmable | programmable |

## 18. Solved examples

### Example 1 (easy): number of decoders

**Question:** How many 2×4 decoders with enable make one 4×16 decoder, without other gates?

**Solution:** Last level: $16/4=4$. They need 4 enables, so $4/4=1$ more. Total **5**, in 2 levels.

### Example 2 (GATE level): read a MUX circuit

**Question:** A 4×1 MUX has $S_1=P$, $S_0=Q$, $I_0=R$, $I_1=\bar{R}$, $I_2=\bar{R}$, $I_3=R$. Find $F$.

**Solution:**

$$F=\bar{P}\bar{Q}R+\bar{P}Q\bar{R}+P\bar{Q}\bar{R}+PQR$$

This is 1 for 001, 010, 100, 111, so $F=P\oplus Q\oplus R$.

### Example 3 (GATE level): ripple adder timing

**Question:** A 4-bit ripple adder has full adders with carry delay 6 ns and sum delay 8 ns. When is the result ready?

**Solution:** The carry into the last stage is ready at $3\times6=18$ ns. The last sum needs 8 ns and the last carry 6 ns, so $T=18+8=26$ ns.

### Example 4 (GATE level): enable as an input

**Question:** Two 1×2 decoders. The first has input $A$ and $E=1$. Its output 0 drives the **enable** of the second, whose input is $B$. Find output 1 of the second decoder.

**Solution:** Output 0 of the first is $\bar{A}$. Output 1 of the second is $E\cdot B=\bar{A}B$. This is the borrow of $A-B$.

### Example 5 (GATE level): remove a hazard

**Question:** $F=\bar{X}Z+XY$. Which single-variable change can make a glitch?

**Solution:** The 1s of $\bar{X}Z$ are 001, 011 and of $XY$ are 110, 111. Adjacent 1s in different groups: 011 and 111, with $Y=Z=1$ and $X$ changing. Add the term $YZ$.

## Questions from the PDF, with solutions

Every question of the PDF is here, in its own order where possible. Try it first, then open the solution. Page numbers are PDF page numbers.

**Question 1** · PDF p. 71 · GATE CSE 2007

In a look-ahead carry generator, for the inputs $A_i$, $B_i$:

- carry propagate $P_i=A_i\oplus B_i$, carry generate $G_i=A_iB_i$
- sum $S_i=P_i\oplus C_i$, carry $C_{i+1}=G_i+P_iC_i$, with input carry $C_0$

The generator is a two-level circuit. All $P_i$ and $G_i$ are already available. How many AND gates and OR gates does it need for a 4-bit adder with the outputs $S_3,S_2,S_1,S_0$ and $C_4$?

Options:

- (1) 6, 3
- (2) 10, 4
- (3) 6, 4
- (4) 10, 5

<details>
<summary><b>Show solution</b></summary>

Open every carry fully:

- $C_1=G_0+P_0C_0$ → 1 AND, 1 OR
- $C_2=G_1+P_1G_0+P_1P_0C_0$ → 2 AND, 1 OR
- $C_3=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0$ → 3 AND, 1 OR
- $C_4$ in the same way → 4 AND, 1 OR

AND: $1+2+3+4=10$. OR: 4. **Option 2: 10 AND and 4 OR.**

</details>

---

**Question 2** · PDF p. 72 · Q1

Add in 8421 (BCD) code: (a) $25+13$ (b) $679.6+536.8$

<details>
<summary><b>Show solution</b></summary>

**(a)** $0010\,0101+0001\,0011=0011\,1000$. Both digit sums are at most 9 and there is no carry, so nothing is corrected: **38**.

**(b)** Digit sums without correction, each with the carry from the right:

- $6+8=14>9$ → add 6: digit 4, carry 1
- $9+6+1=16>9$ → digit 6, carry 1
- $7+3+1=11>9$ → digit 1, carry 1
- $6+5+1=12>9$ → digit 2, carry 1

Result $0001\,0010\,0001\,0110.0100=$ **1216.4**

</details>

---

**Question 3** · PDF p. 87 · Rack Your Brain

A function of $n$ variables is made with one big decoder. If a part of the variables is moved from the decoder to a multiplexer, the number of connections becomes smaller. Does adding a decoder and a MUX **always** decrease the number of connections?

<details>
<summary><b>Show solution</b></summary>

**No.** With $d$ variables on the decoder and $n-d$ on the MUX:

$$\text{connections}=2^d+2^{n-d}$$

This is smallest for an equal split, $d=n/2$, and then grows again. For $n=10$: $d=10$ gives 1025, $d=5$ gives 64, but $d=3$ gives 136.

</details>

---

**Question 4** · PDF p. 87 · Rack Your Brain

Two 1×2 decoders with enable are connected as shown. Find the Boolean expression of $F$.

<svg viewBox="0 0 320 135" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="50" width="62" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="91.0" y="85.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><text x="65" y="68" font-size="10" text-anchor="start" fill="#111">I</text><text x="65" y="100" font-size="10" text-anchor="start" fill="#111">E</text><text x="117" y="68" font-size="10" text-anchor="end" fill="#111">O0</text><text x="117" y="100" font-size="10" text-anchor="end" fill="#111">O1</text><rect x="160" y="50" width="62" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="191.0" y="85.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><text x="165" y="68" font-size="10" text-anchor="start" fill="#111">I</text><text x="165" y="100" font-size="10" text-anchor="start" fill="#111">E</text><text x="217" y="68" font-size="10" text-anchor="end" fill="#111">O0</text><text x="217" y="100" font-size="10" text-anchor="end" fill="#111">O1</text><text x="12" y="68" font-size="13" text-anchor="middle" fill="#111">X</text><path d="M20 64 L60 64" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="38" cy="64" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M38 64 L38 20 L248 20" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="100" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M20 96 L60 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 64 L160 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M122 96 L160 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M222 64 L236 64 L236 36 L248 36" fill="none" stroke="#111" stroke-width="1.6"/><path d="M222 96 L236 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M242 13 Q267 13 281 28 Q267 43 242 43 Q252 28 242 13 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M281 28 L300 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="309" y="32" font-size="13" text-anchor="middle" fill="#111">F</text></svg>

<details>
<summary><b>Show solution</b></summary>

Outputs of a 1×2 decoder with input $I$: $O_0=\bar{I}E$ and $O_1=IE$.

- First decoder ($I=X$, $E=1$): $O_0=\bar{X}$, $O_1=X$
- Second decoder ($I=\bar{X}$, $E=X$): $O_0=\overline{\bar{X}}\cdot X=X$

$F=X+X$, so **$F=X$**.

</details>

---

**Question 5** · PDF p. 88 · Q1

Build a 3×8 decoder from 1×2 decoders with enable. How many are needed?

<details>
<summary><b>Show solution</b></summary>

<svg viewBox="0 0 340 250" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="105" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70.0" y="127.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M40 113 L50 113" fill="none" stroke="#111" stroke-width="1.6"/><text x="37" y="117" font-size="10" text-anchor="end" fill="#111">I2</text><path d="M36 131 L50 131" fill="none" stroke="#111" stroke-width="1.6"/><text x="33" y="135" font-size="10" text-anchor="end" fill="#111">E</text><rect x="145" y="45" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.0" y="67.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M135 53 L145 53" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="57" font-size="10" text-anchor="end" fill="#111">I1</text><path d="M90 113 L112 113 L112 71 L145 71" fill="none" stroke="#111" stroke-width="1.6"/><rect x="240" y="18" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="40.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 26 L240 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="30" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 53 L207 53 L207 44 L240 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 26 L300 26" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="30" font-size="11" text-anchor="start" fill="#111">O0</text><path d="M280 44 L300 44" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="48" font-size="11" text-anchor="start" fill="#111">O1</text><rect x="240" y="78" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="100.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 86 L240 86" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="90" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 71 L207 71 L207 104 L240 104" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 86 L300 86" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="90" font-size="11" text-anchor="start" fill="#111">O2</text><path d="M280 104 L300 104" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="108" font-size="11" text-anchor="start" fill="#111">O3</text><rect x="145" y="165" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.0" y="187.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M135 173 L145 173" fill="none" stroke="#111" stroke-width="1.6"/><text x="132" y="177" font-size="10" text-anchor="end" fill="#111">I1</text><path d="M90 131 L112 131 L112 191 L145 191" fill="none" stroke="#111" stroke-width="1.6"/><rect x="240" y="138" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="160.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 146 L240 146" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="150" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 173 L207 173 L207 164 L240 164" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 146 L300 146" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="150" font-size="11" text-anchor="start" fill="#111">O4</text><path d="M280 164 L300 164" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="168" font-size="11" text-anchor="start" fill="#111">O5</text><rect x="240" y="198" width="40" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="260.0" y="220.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">1×2</text><path d="M230 206 L240 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="227" y="210" font-size="10" text-anchor="end" fill="#111">I0</text><path d="M185 191 L207 191 L207 224 L240 224" fill="none" stroke="#111" stroke-width="1.6"/><path d="M280 206 L300 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="210" font-size="11" text-anchor="start" fill="#111">O6</text><path d="M280 224 L300 224" fill="none" stroke="#111" stroke-width="1.6"/><text x="304" y="228" font-size="11" text-anchor="start" fill="#111">O7</text></svg>

$I_2$ (MSB) goes to the first level, $I_1$ to the second and $I_0$ to the third. The outputs of a level drive the enables of the next one.

**Answer:** **$1+2+4=7$ decoders in 3 levels.**

</details>

---

**Question 6** · PDF p. 88 · Q2

Build an $m\times2^m$ decoder from $n\times2^n$ decoders with enable. How many levels and how many decoders are needed?

<details>
<summary><b>Show solution</b></summary>

Count from the output side. The big decoder has $M=2^m$ outputs, the small one $N=2^n$.

- Last level: $M/N$ decoders. Each needs one enable line.
- Level before: $M/N^2$ decoders for these lines, and so on until one decoder is left.

$$\text{levels }k=\left\lceil\frac{m}{n}\right\rceil$$

$$\text{decoders}=\sum_{i=1}^{k}\left\lceil\frac{M}{N^i}\right\rceil$$

Example, 4×16 from 2×4: $16/4+4/4=4+1=5$ decoders in 2 levels.

</details>

---

**Question 7** · PDF p. 89 · Rack Your Brain

How many levels are needed to build a 7×128 decoder from 1×2 decoders? How many decoders are needed in total?

<details>
<summary><b>Show solution</b></summary>

Levels: $\log_2128=7$.

Decoders: $64+32+16+8+4+2+1=127$.

**7 levels, 127 decoders.**

</details>

---

**Question 8** · PDF p. 90 · Q3

Build a 4×16 decoder from two 3×8 decoders with enable.

<details>
<summary><b>Show solution</b></summary>

<svg viewBox="0 0 300 210" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="120" y="15" width="70" height="80" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="155.0" y="60.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">3×8</text><path d="M100 29 L120 29" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="33" font-size="11" text-anchor="end" fill="#111">I2</text><path d="M100 45 L120 45" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="49" font-size="11" text-anchor="end" fill="#111">I1</text><path d="M100 61 L120 61" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="65" font-size="11" text-anchor="end" fill="#111">I0</text><text x="126" y="87" font-size="11" text-anchor="start" fill="#111">E</text><path d="M190 55 L215 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 55 L208 51 L208 59 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="220" y="59" font-size="12" text-anchor="start" fill="#111">O0 – O7</text><rect x="120" y="115" width="70" height="80" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="155.0" y="160.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">3×8</text><path d="M100 129 L120 129" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="133" font-size="11" text-anchor="end" fill="#111">I2</text><path d="M100 145 L120 145" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="149" font-size="11" text-anchor="end" fill="#111">I1</text><path d="M100 161 L120 161" fill="none" stroke="#111" stroke-width="1.6"/><text x="96" y="165" font-size="11" text-anchor="end" fill="#111">I0</text><text x="126" y="187" font-size="11" text-anchor="start" fill="#111">E</text><path d="M190 155 L215 155" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 155 L208 151 L208 159 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="220" y="159" font-size="12" text-anchor="start" fill="#111">O8 – O15</text><text x="12" y="120" font-size="13" text-anchor="middle" fill="#111">I3</text><path d="M22 116 L40 116" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="116" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M40 116 L40 83 L60 83" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 73 L78 83 L60 93 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="83" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 83 L120 83" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 116 L40 183 L120 183" fill="none" stroke="#111" stroke-width="1.6"/></svg>

$I_2,I_1,I_0$ go to both decoders. The MSB $I_3$ chooses one of them:

- $I_3=0$: the decoder with outputs 0–7 must be on, so its enable is $\bar{I_3}$ (inverter).
- $I_3=1$: the decoder with outputs 8–15 is on, so its enable is $I_3$.

(The figure in the PDF has the inverter on the wrong one.)

</details>

---

**Question 9** · PDF p. 92 · Q1

A device is enabled by 8 address bits as shown. For how many addresses is the device enabled?

<svg viewBox="0 0 320 235" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M36 24 L63 24" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="28" font-size="12" text-anchor="end" fill="#111">A7</text><path d="M36 40 L63 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="44" font-size="12" text-anchor="end" fill="#111">A6</text><path d="M57 17 Q82 17 96 32 Q82 47 57 47 Q67 32 57 17 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M96 32 L135 32 L135 86 L170 86" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 78 L63 78" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="82" font-size="12" text-anchor="end" fill="#111">A5</text><path d="M36 94 L63 94" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="98" font-size="12" text-anchor="end" fill="#111">A4</text><path d="M57 71 Q82 71 96 86 Q82 101 57 101 Q67 86 57 71 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="86" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M103.2 86 L122 86 L122 100 L170 100" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 132 L56 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="136" font-size="12" text-anchor="end" fill="#111">A3</text><path d="M36 148 L56 148" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="152" font-size="12" text-anchor="end" fill="#111">A2</text><path d="M57 125 Q82 125 96 140 Q82 155 57 155 Q67 140 57 125 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 125 Q61 140 51 155" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 140 L122 140 L122 118 L170 118" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 186 L56 186" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="190" font-size="12" text-anchor="end" fill="#111">A1</text><path d="M36 202 L56 202" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="206" font-size="12" text-anchor="end" fill="#111">A0</text><path d="M57 179 Q82 179 96 194 Q82 209 57 209 Q67 194 57 179 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 179 Q61 194 51 209" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="99.6" cy="194" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M103.2 194 L135 194 L135 132 L170 132" fill="none" stroke="#111" stroke-width="1.6"/><path d="M170 74 H190 A35 35 0 0 1 190 144 H170 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M225 109 L250 109" fill="none" stroke="#111" stroke-width="1.6"/><rect x="250" y="84" width="58" height="50" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="279.0" y="114.0" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Device</text></svg>

<details>
<summary><b>Show solution</b></summary>

All four gates must give 1:

- $A_7+A_6=1$: 3 ways
- $\overline{A_5+A_4}=1$: 1 way (00)
- $A_3\oplus A_2=1$: 2 ways
- $A_1\odot A_0=1$: 2 ways

**Answer:** **$3\times1\times2\times2=12$ addresses.**

</details>

---

**Question 10** · PDF p. 97 · Q1

A 4×1 MUX with enable is connected like this:

- $I_0=I_1=X$, $I_2=Y$, $I_3=\bar{Y}$
- $S_1=\bar{Y}$, $S_0=Z$, $E=\bar{Z}$

<svg viewBox="0 0 300 185" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="120" y="14" width="80" height="118" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="160.0" y="70.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">4×1</text><text x="160.0" y="85.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">MUX</text><path d="M90 30 L120 30" fill="none" stroke="#111" stroke-width="1.6"/><text x="84" y="34" font-size="12" text-anchor="end" fill="#111">X</text><text x="125" y="34" font-size="10" text-anchor="start" fill="#111">I0</text><path d="M90 52 L120 52" fill="none" stroke="#111" stroke-width="1.6"/><text x="84" y="56" font-size="12" text-anchor="end" fill="#111">X</text><text x="125" y="56" font-size="10" text-anchor="start" fill="#111">I1</text><path d="M90 74 L120 74" fill="none" stroke="#111" stroke-width="1.6"/><text x="84" y="78" font-size="12" text-anchor="end" fill="#111">Y</text><text x="125" y="78" font-size="10" text-anchor="start" fill="#111">I2</text><path d="M90 96 L120 96" fill="none" stroke="#111" stroke-width="1.6"/><text x="84" y="100" font-size="12" text-anchor="end" fill="#111">Y'</text><text x="125" y="100" font-size="10" text-anchor="start" fill="#111">I3</text><path d="M90 118 L120 118" fill="none" stroke="#111" stroke-width="1.6"/><text x="84" y="122" font-size="12" text-anchor="end" fill="#111">Z'</text><text x="125" y="122" font-size="10" text-anchor="start" fill="#111">E</text><path d="M200 70 L245 70" fill="none" stroke="#111" stroke-width="1.6"/><text x="256" y="74" font-size="13" text-anchor="middle" fill="#111">f</text><path d="M160 132 L160 155" fill="none" stroke="#111" stroke-width="1.6"/><text x="160" y="170" font-size="12" text-anchor="middle" fill="#111">Y'</text><text x="160" y="127" font-size="10" text-anchor="middle" fill="#111">S1</text><path d="M185 132 L185 155" fill="none" stroke="#111" stroke-width="1.6"/><text x="185" y="170" font-size="12" text-anchor="middle" fill="#111">Z</text><text x="185" y="127" font-size="10" text-anchor="middle" fill="#111">S0</text></svg>

Find the output $f$.

<details>
<summary><b>Show solution</b></summary>

$f=E(\bar{S_1}\bar{S_0}I_0+\bar{S_1}S_0I_1$ $+S_1\bar{S_0}I_2+S_1S_0I_3)$

Put in the values ($\bar{S_1}=Y$):

- $Y\bar{Z}X+YZX=XY$
- $\bar{Y}\bar{Z}Y=0$
- $\bar{Y}Z\bar{Y}=\bar{Y}Z$

$f=\bar{Z}(XY+\bar{Y}Z)$, and $\bar{Z}Z=0$. **$f=XY\bar{Z}$**

</details>

---

**Question 11** · PDF p. 97 · Q2

Implement $F(A,B,C)=\Sigma m(2,3,5,6,7)$ with one 4×1 MUX, with $S_1=B$ and $S_0=C$.

<details>
<summary><b>Show solution</b></summary>

For each value of $BC$ look at $A=0$ and $A=1$:

| $BC$ | Minterms ($A=0$, $A=1$) | In $F$? | Input |
|:-:|:-:|:-:|:-:|
| 00 | 0, 4 | no, no | $I_0=0$ |
| 01 | 1, 5 | no, yes | $I_1=A$ |
| 10 | 2, 6 | yes, yes | $I_2=1$ |
| 11 | 3, 7 | yes, yes | $I_3=1$ |

</details>

---

**Question 12** · PDF p. 98 · Rack Your Brain

Three 2×1 MUXes are connected as shown. The select lines are $X_1$, $X_2$ and $X_1$. Find $f$.

<svg viewBox="0 0 330 135" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="40" y="14" width="44" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="62.0" y="51.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="44" y="32" font-size="10" text-anchor="start" fill="#111">I0</text><text x="44" y="68" font-size="10" text-anchor="start" fill="#111">I1</text><rect x="130" y="14" width="44" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="152.0" y="51.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="134" y="32" font-size="10" text-anchor="start" fill="#111">I0</text><text x="134" y="68" font-size="10" text-anchor="start" fill="#111">I1</text><rect x="220" y="14" width="44" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="242.0" y="51.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="224" y="32" font-size="10" text-anchor="start" fill="#111">I0</text><text x="224" y="68" font-size="10" text-anchor="start" fill="#111">I1</text><text x="10" y="32" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M17 28 L40 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="10" y="68" font-size="13" text-anchor="middle" fill="#111">0</text><path d="M17 64 L40 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M84 28 L130 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M174 28 L220 28" fill="none" stroke="#111" stroke-width="1.6"/><path d="M264 46 L300 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="310" y="50" font-size="13" text-anchor="middle" fill="#111">f</text><path d="M62 78 L62 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="62" y="127" font-size="12" text-anchor="middle" fill="#111">X1</text><path d="M152 78 L152 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="152" y="127" font-size="12" text-anchor="middle" fill="#111">X2</text><path d="M242 78 L242 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="242" y="127" font-size="12" text-anchor="middle" fill="#111">X1</text><circle cx="62" cy="96" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M62 96 L112 96 L112 64 L130 64" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="152" cy="96" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M152 96 L202 96 L202 64 L220 64" fill="none" stroke="#111" stroke-width="1.6"/></svg>

<details>
<summary><b>Show solution</b></summary>

- First MUX ($I_0=1$, $I_1=0$, select $X_1$): $\bar{X_1}$
- Second MUX ($I_0=\bar{X_1}$, $I_1=X_1$, select $X_2$): $\bar{X_2}\bar{X_1}+X_2X_1=X_1\odot X_2$
- Third MUX ($I_0=X_1\odot X_2$, $I_1=X_2$, select $X_1$): $\bar{X_1}(X_1\odot X_2)+X_1X_2$

For $X_1=0$, $X_1\odot X_2=\bar{X_2}$. So

**Answer:** **$f=\bar{X_1}\bar{X_2}+X_1X_2=X_1\odot X_2$**

</details>

---

**Question 13** · PDF p. 98 · Q3

Build an 8×1 MUX from 2×1 MUXes. How many are needed, and which input is chosen for $S_2S_1S_0=011$?

<details>
<summary><b>Show solution</b></summary>

- Level 1: 4 MUXes with select $S_0$ for the pairs $I_0I_1$, $I_2I_3$, $I_4I_5$, $I_6I_7$
- Level 2: 2 MUXes with select $S_1$
- Level 3: 1 MUX with select $S_2$

**Answer:** **$4+2+1=7$ MUXes in 3 levels.**

For 011: $S_0=1$ passes $I_1,I_3,I_5,I_7$. $S_1=1$ passes $I_3$ and $I_7$. $S_2=0$ passes **$I_3$**.

</details>

---

**Question 14** · PDF p. 99 · Q1

Implement $F=A\oplus B\oplus C$ with a multiplexer.

<details>
<summary><b>Show solution</b></summary>

Take an 8×1 MUX with $S_2S_1S_0=ABC$. The data input $D_i$ is the value of $F$ in row $i$.

$F=1$ for an odd number of 1s: 001, 010, 100, 111.

**Answer:** **$D_1=D_2=D_4=D_7=1$ and $D_0=D_3=D_5=D_6=0$.**

</details>

---

**Question 15** · PDF p. 100 · GATE CSE 2007

Only one multiplexer and one inverter may be used to implement **any** Boolean function of $n$ variables. What is the minimum size of the multiplexer?

Options:

- (1) $2^n$ to 1
- (2) $2^{n+1}$ to 1
- (3) $2^{n-1}$ to 1
- (4) $2^{n-2}$ to 1

<details>
<summary><b>Show solution</b></summary>

Put $n-1$ variables on the select lines. For each of their $2^{n-1}$ combinations, $F$ depends only on the last variable $x$. It is one of $0,\ 1,\ x,\ \bar{x}$.

The inverter makes $\bar{x}$ once for all inputs. **Option 3: $2^{n-1}$ to 1.**

A $2^{n-2}$ to 1 MUX would need functions of two variables at its inputs, which one inverter cannot make in general.

</details>

---

**Question 16** · PDF p. 102 · Rack Your Brain

Two 2×1 MUXes are connected as shown. Write $F(A,B,C)$ in canonical SOP form.

<svg viewBox="0 0 290 135" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="45" y="14" width="44" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="67.0" y="51.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="49" y="32" font-size="10" text-anchor="start" fill="#111">I0</text><text x="49" y="68" font-size="10" text-anchor="start" fill="#111">I1</text><rect x="150" y="14" width="44" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="172.0" y="51.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="154" y="32" font-size="10" text-anchor="start" fill="#111">I0</text><text x="154" y="68" font-size="10" text-anchor="start" fill="#111">I1</text><text x="12" y="32" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M20 28 L45 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="68" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M20 64 L45 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M89 28 L150 28" fill="none" stroke="#111" stroke-width="1.6"/><text x="118" y="22" font-size="11" text-anchor="middle" fill="#111">g</text><path d="M194 46 L235 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="246" y="50" font-size="13" text-anchor="middle" fill="#111">F</text><path d="M67 78 L67 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="67" y="127" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M172 78 L172 112" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="127" font-size="12" text-anchor="middle" fill="#111">C</text><circle cx="67" cy="96" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M67 96 L125 96 L125 64 L150 64" fill="none" stroke="#111" stroke-width="1.6"/></svg>

<details>
<summary><b>Show solution</b></summary>

- First MUX ($I_0=A$, $I_1=1$, select $B$): $g=\bar{B}A+B=A+B$
- Second MUX ($I_0=g$, $I_1=B$, select $C$): $F=\bar{C}(A+B)+CB$

Rows with $C=0$ and $A+B=1$: 2, 4, 6. Rows with $C=1$ and $B=1$: 3, 7.

**Answer:** **$F=\Sigma m(2,3,4,6,7)$**, in minimal form $B+A\bar{C}$.

</details>

---

**Question 17** · PDF p. 103 · Q1

In the circuit $f=AB+C$ the line $C$ may be stuck at 0 (s-a-0). Which test inputs show this fault?

<svg viewBox="0 0 290 115" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M36 27 L60 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="31" font-size="12" text-anchor="end" fill="#111">A</text><path d="M36 43 L60 43" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="47" font-size="12" text-anchor="end" fill="#111">B</text><path d="M60 20 H78 A15 15 0 0 1 78 50 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M93 35 L130 35 L130 52 L158 52" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 85 L130 85 L130 68 L158 68" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="89" font-size="12" text-anchor="end" fill="#111">C</text><text x="80" y="90" font-size="14" text-anchor="middle" fill="#c5221f">✕</text><text x="80" y="106" font-size="11" text-anchor="middle" fill="#c5221f">s-a-0 ?</text><path d="M152 45 Q177 45 191 60 Q177 75 152 75 Q162 60 152 45 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M191 60 L230 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="240" y="64" font-size="13" text-anchor="middle" fill="#111">f</text></svg>

<details>
<summary><b>Show solution</b></summary>

- To see $C$ at the output, the other input of the OR gate must be 0: $AB=0$.
- To see "stuck at 0", put the opposite value on the line: $C=1$.

**Test vectors: $ABC=001,\ 011,\ 101$.**

Good circuit: $f=1$. If $C$ is stuck at 0: $f=0$. One of these vectors is enough.

</details>

---

## 19. Common mistakes

> [!WARNING]
> - Using $n\,t_c$ for the last **sum** of a ripple adder. It is $(n-1)t_c+t_s$.
> - Writing the borrow as $\bar{A}B+(A\oplus B)b_i$. It needs $\overline{A\oplus B}$.
> - BCD: correcting only when the sum is 10 to 15 and forgetting 16 to 19 (carry $K=1$).
> - Forgetting that $C_0=1$ is needed for subtraction.
> - Mixing up MSB and LSB on the select lines. Check which variable is $S_1$.
> - Counting only the last level of a decoder or MUX tree.
> - Calling an ordinary encoder correct when two inputs can be 1 together.
> - Confusing ROM word size with the number of words.
> - Counting $m\times n$ decoder notation wrongly: 3×8 means 3 inputs and 8 outputs, but 8×1 MUX means 8 data inputs, 1 output and 3 selects.

## 20. How GATE asks it

> [!IMPORTANT]
> Verified previous year questions and what they test:
>
> | Paper | Idea |
> |---|---|
> | GATE CSE 2003 | Function done by an ALU made of an adder and control lines |
> | GATE CSE 2007 | Gate count of the look-ahead carry generator |
> | GATE CSE 2007 | Smallest MUX for any $n$-variable function |
> | GATE CSE 2010 | Expression of a MUX output |
> | GATE CSE 2013 | Recognise a priority encoder from its truth table |
> | GATE CSE 2014 Set 3 | Which block does `if (x) y = a; else y = b;` (a MUX) |
> | GATE CSE 2020 | Select lines for choosing one of 32 registers |
> | GATE CSE 2020 | Decoder size for a memory |
> | GATE CSE 2024 Set 1 | Behaviour of a circuit whose gates have delays |

Fast methods:

- **MUX circuit:** make a row for each select code and write the output. Do not expand the algebra first.
- **Decoder + OR/NAND:** read it as a minterm list.
- **Trees:** divide by $N$ until 1, then add.
- **Delay:** write the ready time on every wire, starting from the inputs.

## Summary

- Half adder: $S=A\oplus B$, $C=AB$. Full adder: $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$.
- Half subtractor: $D=A\oplus B$, borrow $\bar{A}B$. Full subtractor: borrow $\bar{A}B+(\overline{A\oplus B})b_i$.
- Half adder or subtractor: 5 NAND or 5 NOR. Full adder or subtractor: 9 NAND or 9 NOR.
- Ripple adder: $O(n)$. CLA: $O(\log n)$, $C_{i+1}=G_i+P_iC_i$.
- BCD: add 6 when $K+Z_8Z_4+Z_8Z_2=1$.
- $A-B=A+\bar{B}+1$: XOR gates and $C_0=1$.
- Encoder: many lines to a code. Decoder: a code to one line, all minterms. MUX: many to one. DEMUX: one to many = decoder with enable.
- Trees: $\sum\lceil M/N^k\rceil$ devices, $\lceil\log_N M\rceil$ levels.
- One $2^{n-1}\times1$ MUX + inverter makes any $n$-variable function.
- Hazard: adjacent 1s with no common group. Add the consensus term.

## Background: outside the 2027 syllabus

### Permanent faults: stuck-at-0 and stuck-at-1

A broken (open) or shorted wire is a **permanent** fault, unlike a glitch, which is short. In the simplest model the wire keeps one value: **stuck-at-0 (s-a-0)** or **stuck-at-1 (s-a-1)**.

A **test vector** is an input that gives different outputs for the good and the faulty circuit. For a single fault it is found by **path sensitization**:

1. Open one path from the tested wire to the output. Set all other inputs of the gates on the path so that they do not block it: **1 for AND and NAND, 0 for OR and NOR**.
2. Apply the **opposite** of the suspected value to the tested wire: 1 for s-a-0, 0 for s-a-1.
3. The input combinations that satisfy both are the test vectors.

**Example:** $f=AB+C$, is $C$ stuck at 0? The OR gate needs $AB=0$, and $C$ must be 1. So $ABC=001$, $011$ or $101$. If the output is 1, $C$ is not stuck at 0. If it is 0, it is.
