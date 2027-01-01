# Content tracker

Shows what has been made from each source PDF. The PDFs themselves are never uploaded here.
Status: `done`, `next`, `todo`, `skip` (not in the 2027 syllabus). Page numbers are PDF page numbers.

## Coverage rules (every topic, every source)

1. Nothing in the source is dropped: text, tables, figures, notes, side boxes, and the method behind each solved question.
2. Look at every page as an image, not only as extracted text.
3. Write a checklist of points with page numbers, then check each point against the finished notes. Look again at any page without a point.
4. After writing, go through the pages a **second time** and add whatever is missing. Record points covered / total here.
5. Answer the source's own questions, also the ones it leaves open. Write the **full question** first (all data, options, figure or table), then the step-by-step solution in a `<details>` block. An answer without its question is useless to a reader who has only the site. The same holds for solved examples.
6. Content outside the 2027 syllabus goes in a short section "Background: outside the 2027 syllabus" at the end of the nearest topic. It gets no test questions.
7. Points missing from the PDF go under "Extra (not in PDF)". Correct the PDF's mistakes and record them here.
8. Another chat may push at the same time: keep both changes, and check with `git diff --stat origin/main HEAD` that only your own files change.

## 02 Digital Logic: Unacademy Digital Logic (199 pages)

One file per syllabus topic, so several PDF sections go into the same file.

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|:-:|:-:|:-:|:-:|:-:|---|
| 1 | 1.1 Logic gates, delay, ring oscillator | 1–20 | 02.01 | yes | yes | yes | done |
| 2 | 1.2 Boolean laws | 21–26 | 02.01 | yes | yes | yes | done |
| 3 | 1.3 Boolean function | 26–30 | 02.01 | yes | yes | yes | done |
| 4 | 1.4 Standard SOP and POS forms | 30–32 | 02.01 | yes | yes | yes | done |
| 5 | 1.5 Canonical form | 32–36 | 02.01 | yes | yes | yes | done |
| 6 | 1.6 Minimization: K-map, prime implicants, don't care, VEM, minimal POS | 37–51 | 02.02 | yes | yes | yes | done |
| 7 | 1.7 NAND and NOR, switch representation, chapter summary | 52–61 | 02.01 | yes | yes | yes | done |
| 8 | 2.1 Introduction, design procedure | 62 | 02.03 | yes | yes | yes | done |
| 9 | 2.2 Adders: half, full, parallel, carry look-ahead, BCD, 2's complement | 63–73 | 02.03 | yes | yes | yes | done |
| 10 | 2.3 Subtractors | 73–77 | 02.03 | yes | yes | yes | done |
| 11 | 2.4 Encoders, priority encoder | 77–82 | 02.03 | yes | yes | yes | done |
| 12 | 2.5 Decoders, ROM | 82–92 | 02.03 | yes | yes | yes | done |
| 13 | 2.6 Demultiplexer | 93–94 | 02.03 | yes | yes | yes | done |
| 14 | 2.7 Multiplexers | 94–100 | 02.03 | yes | yes | yes | done |
| 15 | 2.8 Comparators | 101–102 | 02.03 | yes | yes | yes | done |
| 16 | 2.9 Hazards (stuck-at faults, path sensitization), chapter summary | 102–104 | 02.03 | yes | yes | yes | done |
| 17 | 3.1 Basics of sequential circuits | 105–106 | 02.04 | yes | yes | yes | done |
| 18 | 3.2 Flip-flops, triggering, race around, conversions | 106–120 | 02.04 | yes | yes | yes | done |
| 19 | 3.3 Registers | 120–123 | 02.04 | yes | yes | yes | done |
| 20 | 3.4 Counters: ripple, synchronous, ring, Johnson; chapter summary | 123–138 | 02.04 | yes | yes | yes | done |
| 21 | 4.1–4.4 Number systems and base conversion | 139–145 | 02.05 | yes | yes | yes | done |
| 22 | 4.5–4.6 BCD, excess-3, Gray code | 146–154 | 02.05 | yes | yes | yes | done |
| 23 | 4.7 Complementary number system | 154–160 | 02.05 | yes | yes | yes | done |
| 24 | 4.8 Signed number representation, overflow | 161–172 | 02.05 | yes | yes | yes | done |
| 25 | 4.9 Arithmetic operations, Booth's algorithm | 172–190 | 02.05 | yes | yes | yes | done |
| 26 | 4.10 Floating-point numbers, IEEE 754, chapter summary | 190–199 | 02.05 | yes | yes | yes | done |

**Progress: 5 of 5 syllabus topics done (26 of 26 PDF sections). The subject is complete, all 199 pages are covered.**

### In the syllabus but missing from this PDF

All five syllabus topics have a chapter. These parts have none and go under "Extra (not in PDF)":

- 02.02: tabular (Quine–McCluskey) method. The PDF has only the prime implicant chart. Added to the notes.
- 02.04: general design of a sequential circuit as a state machine (Mealy and Moore, sequence detector). The PDF designs only counters. Added to the notes.

### Coverage of finished topics

| Topic | PDF pages | Points covered | Added (not in PDF) |
|---|:-:|:-:|---|
| 02.01 Boolean Algebra | 1–36, 52–61 | 126 / 126 (second reading done) | precedence, absorption, minterm count of a term, dual–complement link, logic polarity and dual, self-dual functions, more XOR rules, Post's completeness test |
| 02.02 Minimization | 37–51 | 80 / 80 (second reading done) | tabular (Quine–McCluskey) method, Petrick's method, worked 5-variable map, XOR worst case |
| 02.03 Combinational Circuits | 62–104 | 182 / 182 (second reading done) | gate-level ripple delay, overflow, active-low decoder, code converters, parity, comparator count, array multiplier, counting 1s, ROM/PLA/PAL, static and dynamic hazards. Stuck-at faults are in the Background section |
| 02.04 Sequential Circuits | 105–138 | 173 / 173 (second reading done) | NOR and NAND latch, setup and hold time, PISO and universal register, synchronous T counters, mod-N with clear, Mealy and Moore machines, sequence detector, equivalent states, repeated values in a counter |
| 02.05 Number Representation and Arithmetic | 139–199 | 284 / 284 (second reading done) | fixed-point fractions, shifts of signed numbers, subtraction overflow, restoring division, radix-4 Booth, IEEE limits and spacing, half and quadruple formats, floating-point addition, multiplication and rounding |

### Mistakes found in the PDF (corrected in the notes)

| PDF page | Printed | Correct |
|:-:|---|---|
| 6 | Three inverters in cascade act as a buffer with delay 3tpd | They act as an **inverter** with delay 3tpd |
| 8, 9 | Table 1.4, Fig. 1.13 and Table 1.5 are captioned "NAND" | They show the **AND** gate |
| 32 | Q4: f2 "must be" Σm(6, 8) | Only minterm 8 is forced; 6 is optional. The chosen option is still right |
| 56 | NOT switch circuit has no series resistor | A resistor is needed, or the closed switch shorts the battery |
| 58 | Gate P' + Q is universal | True only if the constant 0 is available |
| 60 | Q13: the input edge is labelled t1 | It should be t0 |
| 37 | "The number of literals in a group must be a power of 2" | The number of **cells** must be a power of 2 |
| 37 | The equation must be in canonical form to draw the K-map | Not needed: a product term can be filled in directly |
| 45 | Table 1.27, third row is a b = 0 0 | It should be 1 0 |
| 46 | Q7: one minimal answer with 8 literals | There are two: x z' w' can be replaced by x y z' |
| 48 | Q8 chart: A'BC' is marked for minterm 5 only | It covers 4 and 5. The answer (3 minimal SOPs) is right |
| 51 | Q10: cell numbers are for rs as the high bits | f(p,q,r,s) has p as the high bit, so pq gives the high bits. The answer is still right |
| 51 | GATE 2003 answer (9, 10) | For the map as printed, a computer check gives (9, 8), which is not among the printed options |
| 65 | Fig. 2.7: half adder with 8 NOR gates | Correct, but 5 NOR gates are enough |
| 70 | Time of the carry generator = 3 × T(AND) | Only the AND part; the OR of the terms is not counted. Levels need a ceiling |
| 71 | BCD is already correct if the sum is "less than 9" | 9 or less |
| 77 | Fig. 2.20: full subtractor with 12 NOR gates | Correct, but 9 NOR gates are enough |
| 88–89 | Q2: "m×2^m from n×2^n" with levels log m / log n | That formula needs m, n = number of **outputs**. For m and n input bits, levels = ceil(m/n) |
| 90 | Q3: I3 goes directly to the enable of outputs 0–7 and inverted to 8–15 | The other way round |
| 98 | Q3: "t×1 MUX" | 8×1 MUX |
| 100 | PYQ options 3 and 4 are both 2^(n−1) | Misprint; the answer 2^(n−1) is right |
| 102 | Hazards "can be stuck at 0 or stuck at 1" | Hazards are short glitches; stuck-at is a permanent fault |
| 104 | Summary: full subtractor borrow A'B + (A⊕B)C | A'B + (A⊕B)'C, as on page 76 |
| 106 | Clock speed is "directly proportional" to the time of the memory element | The clock **period** grows with that time, so the frequency falls |
| 106 | Fig. 3.2(a) is called an edge-triggered SR flip-flop | The circuit drawn is level triggered (gated latch) |
| 107 | Fig. 3.3: the feedback wires are joined to the J and K lines | They must be a separate third input of each NAND gate |
| 121 | Fig. 3.15: the lower outputs of FF3 and FF4 are labelled Q3 and Q4 | They are the complements Q3' and Q4' |
| 128 | Fig. 3.19 is captioned "Ripple Up Counter" | It is the down counter |
| 132 | Q7 state table: 010 → 111 → 000 | 010 → 011 → 000. The answer 110 is right |
| 132 | Duty cycle is the "function" of one period | The **fraction** of one period |
| 134 | The ripple counter delay is named T(psyn) | It is the asynchronous delay |
| 137 | "Given mod-4 ring counter then 2N = 4" | Mod-4 **Johnson** counter |
| 138 | Summary: "unlocked" flip-flops | Unclocked |
| 145 | Q10 solution writes (2BAC) with base 2 | Base 16 |
| 147–148 | Q13, Q14, Q15: "n-bit number in base x", "32 bit decimal number", "10-bit number of base 8" | n-**digit**, 32-**digit**, 10-**digit**. Q14 stops at n ≥ 32 log2 10; the answer is 107 bits |
| 157, 158, 162 | The end-around carry "is discarded" | It is removed **and added** to the lowest digit, as the working shows |
| 160 | Radix complement: M + (b − N) = (M − N) + b, and the last line of the box | M + (b^n − N) = (M − N) + b^n; b^n − (b^n + M − N) = N − M |
| 161 | A number with integer and fraction part is "floating point" | It can also be stored in fixed point |
| 163 | Signed magnitude is a weighted code | Only its magnitude bits are; the sign bit has no weight |
| 166 | Q29: n − 1 ≥ 4.5, n ≥ 5.5 | log2 30 = 4.9, so n ≥ 5.9. The answer 6 is right |
| 169 | Overflow occurs when the sum of two n-digit numbers needs n + 1 digits | True only for unsigned numbers, as page 170 shows |
| 171 | Case 1: 1000 → 8 | 1000 is −8 in 4-bit 2's complement |
| 172 | GATE 2008, option 3 printed as A7B7S7 + A7'B7'S7 | A7B7**S7'** + A7'B7'S7 |
| 178 | Booth for 011110 needs "only 1 addition and 6 shift" | 1 addition, 1 **subtraction** and 6 shifts |
| 179–180 | Shifts counted as the sum of the exponents (15, 9, 9) | One shift per multiplier bit: 9, 8, 7 (as on page 184) |
| 180 | −57: 2 additions and 2 subtractions | 1 addition and 2 subtractions |
| 186 | Q33: 25 − 73 in octal = −48 | −46 (48 is not even an octal number) |
| 194 | Q39: exponent field 10000101, answer 0x37FF0000 | E = 134 = 10000110, answer 0x437F0000 |
| 199 | Summary: 8 and 11 bits labelled M, 23 and 52 bits labelled E | E has 8 or 11 bits, M has 23 or 52 bits |


### PYQs page (02.06)

149 questions from the 25 GATE CSE papers of 2007 to 2026 in the owner's Drive (3_GATE_2027 → Papers → CS; 2013: Code A only). **Solutions: not written yet.**

| 02.01 | 02.02 | 02.03 | 02.04 | 02.05 | Outside the syllabus |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 28 | 17 | 29 | 23 | 41 | 11 |

- **Outside the syllabus, kept with a label:** C code on bits, digits or unsigned numbers (2011 Q48 and Q49, 2014 Set 2 Q10 and Q11, 2017 Set 1 Q53 and Q55, 2019 Q26, 2020 Q48), probability (2015 Set 3 Q61, 2019 Q22), tautology (2014 Set 2 Q53).
- **General Aptitude questions on number bases, counted in 02.05:** 2010 Q61, 2014 Set 3 Q10.
- **Left for Discrete Mathematics (propositional logic):** 2008 Q31, 2009 Q24, 2014 Set 1 Q53, 2015 Set 1 Q19, 2016 Set 2 Q1, 2017 Set 1 Q1 and Q29, 2021 Set 1 Q7, 2021 Set 2 Q15.
- **Left for COA (already on its page):** RAM chips, DRAM refresh, cache multiplexer width, byte order, data path (2009 Q7, 2010 Q7, 2014 Set 2 Q44, 2018 Q23, 2021 Set 2 Q44, 2025 Set 1 Q27).
- **Left for Computer Networks:** Hamming code and Hamming distance (2017 Set 2 Q34, 2021 Set 1 Q29).
- **Left for C Programming:** 2018 Q32 (repeated halving of a 64-bit number).
- Digital Logic questions of 2025 and 2026 are on the page, so they are no longer unseen for mocks.

## 03 Computer Organization and Architecture: Unacademy COA (247 pages)

**Progress: 7 of 7 syllabus topics done.** Remaining work: solutions for the PYQs page (03.08), and full question text with solutions in 03.01, 03.02, 03.03, 03.04 and 03.07, which have only answer tables.

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|---|:-:|:-:|:-:|:-:|---|
| 1 | Instruction Set and Addressing Modes | 1–13, 25–32, 35–89 | 03.01 | yes | yes | yes | done |
| 2 | ALU Design | 91–92, 104–108 | 03.02 | yes | yes | yes | done |
| 3 | Control Unit Design | 33–35, 92–105, 108–125 | 03.03 | yes | yes | yes | done |
| 4 | Instruction Pipelining and Hazards | 126–161 | 03.07 | yes | yes | yes | done |
| 5 | Memory Interfacing and Hierarchy | 14–25, 162–174, 211 | 03.04 | yes | yes | yes | done |
| 6 | Cache Memory Mapping | 169, 175–211 | 03.05 | yes | yes | yes | done |
| 7 | IO Interface | 227–247 (disk: 212–227) | 03.06 | yes | yes | yes | done |

### PYQs page (03.08)

177 questions from the 25 GATE CSE papers of 2007 to 2026 in the owner's Drive (3_GATE_2027 → Papers → CS). **Solutions: not written yet.**

| 03.01 | 03.02 | 03.03 | 03.04 | 03.05 | 03.06 | 03.07 | Magnetic disk | Minimum registers |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 26 | 12 | 5 | 24 | 39 | 15 | 37 | 13 | 6 |

Left for other subjects: paging, TLB and disk scheduling (Operating Systems, except 2013 Q52 and 2018 Q53, which are on the page), number systems and floating point, plain decoders, multiplexers and counters (Digital Logic). COA questions of 2025 and 2026 are on the page, so they are no longer unseen for mocks.

### In the PDF but outside the 2027 syllabus

| PDF pages | Content | Where it goes |
|---|---|---|
| 1–10, 35 | Architecture and organisation, Von Neumann and Harvard, Flynn's classification, SMP | Background section of 03.01 (done) |
| 212–227, disk part of 246 | Magnetic disk: structure, capacity, access time, addressing | Background section of 03.06 (done) |

### Syllabus points missing from the PDF

- **03.02 ALU Design:** the PDF has only the role of the ALU and its bus connections. The design of the unit (bit slice, arithmetic unit, adder-subtractor, logic unit, shifter, flags, carry look-ahead, multiply and divide hardware) was added under "Extra (not in PDF)".
- No other 03.xx topic is missing.

### 03.01 record

- Rechecked on 26 Dec 2026, every page viewed as an image. Points in the checklist: 146. Covered: 146. Pages 9, 62–64, 75, 79 and 83 have only practice questions. All 41 questions on this topic's pages are answered in the notes.
- CPU time, CPI, MIPS and Amdahl's law (pp. 70–80) are not named in the syllabus. They are kept in 03.01 as supporting material because pipelining and memory performance use them.
- Extra points added: stack code from postfix, reach of a branch offset, struct member access.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 1 | In Von Neumann architecture an instruction takes 2 clock cycles | It needs at least two memory cycles if it uses data in memory; the clock count depends on the machine |
| 11 | A 32-bit number, "each occupying 8 bits"; 0 to 2^k − 1 represents k values | One 32-bit number or four 8-bit characters; it represents 2^k values |
| 28 | Q15: content written big endian and read little endian is always different | It is the same if the byte sequence is a palindrome, so "may be the same or different" |
| 50 | `char a[10]`, then reads `a[10]` | Valid indexes are 0 to 9 |
| 51 | Post-increment example ends with r1 = a[1] | r1 = a[0]; r0 then points to a[1] |
| 51 | Fig. 2.25 is captioned post-increment | Post-decrement |
| 60 | Position-independent code is best supported by base register mode | PC-relative mode |
| 61 | The value 400 is stored in an 8-bit address field | 8 bits hold at most 255; the method is unaffected |
| 66 | Q12 heading gives 20 | −20, as in its own working |
| 73–74 | Amdahl's F is a fraction of instructions | A fraction of execution time; equal only if all instructions take the same time. Q17 rounds to 1.154, not 1.153 |
| 77–78 | Q20 rounds the clock to 0.22 ns: 0.9821 ns, 1018 MIPS, 1374.94 ns | 0.992 ns, 1008 MIPS, 1388.9 ns |
| 79–80 | Q22: program time 1.24 ns | 1.24 ns is the average for one instruction; the program takes 335000 × 0.5 ns = 167.5 µs |
| 84 | CMP stores its result in the accumulator | CMP only sets flags |

### 03.02 record

- Every page viewed as an image. Points in the checklist: 60. Covered: 60. These pages have no question on this topic; Q1 to Q3 (pp. 103–104) and the GATE 2013 question (p. 105) are about micro-operations and belong to 03.03.
- The control unit part of pp. 92 and the fetch cycle on p. 108 are only touched here and must be covered in full in 03.03.
- Extra points added: everything on the inside of the ALU (see above), Y and Z registers, cycle counts for one, two and three buses.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 92 | A result longer than the register sets overflow to 1 | For unsigned numbers this is the carry flag; overflow is for signed results |
| 107 | Fig. 3.17: the MUX at ALU input P is wired to bus Q | It takes bus P; otherwise both ALU inputs would get the same operand |
| 107 | Fig. 3.17: the MDR line to memory points only outward | It works in both directions, since MDR also receives data in a read |
| 125 | Units must be "converted" in some organized way | Connected (as on p. 106) |

### 03.03 record

- Every page viewed as an image. Points in the checklist: 143. Covered: 143. All 13 questions on these pages (Q1 to Q10 and 3 PYQs) are answered in the notes.
- Extra points added: sources of the next micro-address, opcode mapping, address formats, nanoprogramming, hardwired against microprogrammed table.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 33 | Outputs of 7 registers and the memory go to the bus | Six registers (AR, PC, DR, AC, IR, TR) and the memory, as the PDF's own figure on p. 34 shows |
| 35 | INPR loads the bus and takes data from the bus | INPR takes data from the input device and passes it to AC through the adder and logic circuit |
| 95 | The fetch micro-program has four micro-instructions | Four micro-operations in three micro-instructions |
| 96 | Figs. 3.6 and 3.7: MBR and IR hold the same bits as MAR | MAR holds an address; MBR and IR hold the instruction read from it |
| 98 | Fig. 3.9: the operand goes from MBR to IR | It goes to AC, as in the micro-program below the figure |
| 113 | The hardwired CPU question is labelled GATE CS 2005 | GATE IT 2005 |
| 114 | Fig. 3.21: the left block is labelled "Control Memory" | Sequencing logic |
| 116 | Next-address field: log2(cache size) | log2(number of words in the control memory) |
| 124 | Q10: 32 signals at once in horizontal format | 5 control bits give 5 signals; 32 is the number of codes in vertical format |

### 03.07 record

- Every page viewed as an image. Points in the checklist: 110. Covered: 110. All 20 questions on these pages are answered in the notes. From this chapter on, the number printed on a page is one higher than the PDF page number.
- Extra points added: stages that take several cycles, 2-bit predictor, collisions in a non-linear pipeline, best number of stages, load-use stall table.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 131 | Q3 is marked (c) 40% increase | (a) 100% increase, as in its own working |
| 132 | Q4: speedup written as ET(non-pipeline) / ET(non-pipeline) | The denominator is ET(pipeline) |
| 134 | Q6 divides the 40 ns cycle by 5 and ignores CPI 5.4 | One instruction takes 216 ns; 5 is the maximum speedup for 5 stages |
| 135 | Q7 table: the first cells of S1 and S2 show I2 | They belong to I1. The total of 13 cycles is right |
| 137–138 | Splitting memory into code and data memory is called "renaming" | Separate instruction and data memories; register renaming is for WAR and WAW |
| 140 | Only neighbouring RAW dependencies are "true" dependencies | Every RAW dependency is a true dependency |
| 143 | The branch penalty of a RISC pipeline is always 1 | Only if the target is known in stage 2; EX gives 2, MEM gives 3 |
| 143 | Branch prediction buffer, branch target buffer and loop buffer are one thing | Three different buffers |
| 146 | Third box reads "WAR (write-after-write)" | WAW |
| 149, 161 | WAR is expanded as write-after-write | Write after read |
| 150 | I4 may run before I2 in the scheduling example | Only with renaming: I3 writes R4, which I2 reads, and I4 writes R3, which I2 also writes |
| 153–154 | Q14: 4, 8, 2 | 6, 8, 2; the RAW pairs I2–I0 (A) and I3–I1 (B) are left out |
| 154 | Q15: the question gives 3 cycles to the third stage, the table to the fourth (MA) | The answer, 14, is the same in both cases |

### 03.04 record

- Every page viewed as an image. Points in the checklist: 156. Covered: 156. All 17 questions on these pages are answered in the notes.
- Left for 03.05: the part of the chapter summary on page 211 about mapping, types of misses, hit latency and coherence. Byte order on page 25 is in 03.01.
- Extra points added: chip-select logic and address range, partial decoding, decoder trees, SRAM/DRAM/ROM, DRAM refresh, interleaving, transfers over a narrow bus, CPI with memory stalls, inclusive and exclusive caches.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 15 | MSBs 10 select the "2nd" RAM chip | The third chip (chip 2), as in the list on page 14 |
| 163 | Average memory access time is divided by the number of instructions | Divide by the number of memory accesses |
| 165–166 | Q2: hit ratio of L1 is 0.75 in the table, 0.95 in the solution | 41 ns belongs to 0.95. With 0.75 the answer is 85 ns, not among the options |
| 168 | Q4: "70 + 40H1 + 320 − 320H1" | 70 = 40H1 + 320 − 320H1; the result 0.89 is right |
| 169 | GATE 2004: "use hierarchy memory access time", answer 12.6 | 12.6 comes from the simultaneous formula (search time ignored); the hierarchical one gives 13.0. The question is from the IT paper |
| 169 | Cache is the smallest component between CPU and main memory; cache size is the data it can "add" | Registers are smaller, but inside the CPU; the data it can hold |
| 171 | L1 is always a subset of L2 | Only for inclusive caches |
| 174 | Box: (Miss penalty)L2 = (Hit time)L2 + … | The left side is the miss penalty of L1 |
| 174 | Q7: written as hit time + miss rate × penalty | The numbers use total times weighted by hit ratios; the result 8 ns is right |
| 211 | Blocks go "from lower level to higher level" | From the slower level (larger number) to the faster one, as on page 164 |

### 03.05 record

- Every page viewed as an image (169, 175–211). Points in the checklist: 108. Covered: 108. All 21 questions of these pages are written in full with solutions. The question on p. 169 is with 03.04.
- Extra points added: FIFO, random and exact LRU bits, cyclic access with LRU, array loops, VIPT cache and page colours, the exact test for capacity and conflict misses, the fast tag formula.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 178 | The block number is labelled "Tag, 3 bits" | The block number has 3 bits; the tag has 1 bit, as on p. 179 |
| 182 | GATE 2005: answer (c) 15, 17 | (a) 10, 17; the index is the line number |
| 184 | 512-line question labelled GATE 2005 | GATE CSE 2017 Set 2 |
| 189–191 | Q13: 14 conflict misses, 47.25%, option (c) | 12 conflict misses, 18/32 = 56.25%; no option has both. "27" is 2^7 and "165" is "1, 65" |
| 196 | Fully associative 16 KB question labelled GATE 2016 Set 2 | GATE CSE 2019 |
| 201–202 | Q17: 3 conflict, 4 capacity | 1 conflict, 6 capacity by the standard method; the PDF's split is also shown |
| 208 | Q20: Max(20 ns, 2502) | max(20, 250/2) = 125 ns |
| 209 | Exclusion: L1 content is "not necessarily" in L2 | That is non-inclusive; exclusive means never in both |

### 03.06 record

- Every page viewed as an image (212–247). Points in the checklist: 142. Covered: 142. All 21 questions of the chapter are written in full with solutions, including the 9 disk questions.
- Extra points added: when a DMA request is granted, one interrupt per DMA block, CPU fraction for polling and interrupts, nested interrupts, synchronous and asynchronous I/O calls, handshaking, blocked time when the device keeps preparing data.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 215 | Note: capacity = surfaces × tracks × sector capacity | Also multiply by sectors per track |
| 219 | Q3: transfer rate of all 32 surfaces together; latency 8.4 ms | One head at a time gives 0.437 MB/s; 3200 rpm gives 9.375 ms. The option (d) is kept |
| 226 | Q5 says "Q3" and 3250 | Q4 and 4250 |
| 227 | GATE 2009 and 2013: addresses missing | ⟨400,16,29⟩ and ⟨1200,9,40⟩, from the original papers |
| 228 | Scanner listed as an output device | Input device |
| 231–233 | Q6, Q8: "synchronous" with start and stop bits | Asynchronous |
| 237 | Software interrupt as the example of non-vectored | Not a rule; often vectored |
| 241 | The CPU gives address and count after HOLD | Normally before the transfer starts |
| 242 | GATE 2005: "one byte word" | One 4 byte word |
| 243–244 | Q13: one machine cycle moves 64 words, 1.024 ms | One word per cycle gives 65.536 ms; both are shown |

## 08 Operating System: Unacademy Operating Systems (258 pages)

**Progress: 6 of 9 syllabus topics done.** Up to page 75 the printed page number equals the PDF page number; from page 76 it is one higher, and near the end two higher (PDF p. 249 is printed 251).

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|---|:-:|:-:|:-:|:-:|---|
| 1 | System Calls, Processes and Threads | 1–35, 66–75 | 08.01 | yes | yes | yes | done |
| 2 | CPU Scheduling (queues, schedulers, dispatcher, algorithms) | 35–66, scheduling part of 74–75 | 08.05 | yes | yes | yes | done |
| 3 | Inter-Process Communication | 76–80 | 08.02 | yes | yes | yes | done |
| 4 | Concurrency and Synchronization | 81–121 | 08.03 | yes | yes | yes | done |
| 5 | Deadlock | 122–151 | 08.04 | yes | yes | yes | done |
| 6 | Memory Management | 152–204, formulas and summary 226–228 | 08.07 | yes | yes | yes | done |
| 7 | Virtual Memory | 204–225, formulas and summary 226–228 | 08.08 | no | no | no | next |
| 8 | File Systems | 229–249, formulas and summary 257–258 | 08.09 | no | no | no | todo |
| 9 | IO Scheduling (disk structure and disk scheduling) | 249–256, summary 258 | 08.06 | no | no | no | todo |

Every syllabus topic has pages in this PDF. Missing points inside a topic are listed when that topic is made.

### 08.01 record

- Every page viewed as an image (1–35, 66–75). Points in the checklist: 280. Covered: 280. Page 25 is only the chapter summary; its points are on pages 1–24. The second reading added the term "supervisory call" (p. 21).
- All 16 questions of these pages are written in full with solutions, including 6 open "Rack Your Brain" questions and GATE CS 2005 (p. 35), for which the PDF prints no answer.
- Left for 08.05: section 2.2 from page 35, the end of the multilevel feedback queue question on page 66, and schedulers, dispatcher, goals and algorithms in the summary on pages 74–75.
- Background section: Von Neumann and Harvard (pp. 2–4, also in 03.01), history (pp. 4–5), batch, real-time, distributed and multiprocessor OS (pp. 8–13), booting (pp. 14–15, 26).
- Extra points added: exec in detail, zombie and orphan, fork with && and \|\|, buffered output, shared file offset, mode switch against context switch, trap/exception/interrupt, list of privileged instructions, number of processes per state.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 5 | No OS until 1970; Unix and multiprogramming start in 1980–1990 | Batch monitors in the 1950s, multiprogramming in the 1960s, Unix in the early 1970s |
| 8 | "Logical address (disk address)" | A logical address is the one the CPU generates, not a disk address |
| 8 | Needing I/O is listed as a case of preemption | The process gives up the CPU by itself; that is blocking |
| 8 | Windows 3.0 is the first version of Windows | Windows 1.0 (1985) was the first |
| 15 | The JUMP instruction comes "from a CPU register" | The PC is set to a fixed address in ROM, where the JUMP is |
| 21 | The ISR changes the mode bit, and a second supervisory call changes it back | The hardware sets it to 0 at the trap; a privileged return instruction sets it to 1 |
| 22 | The CPU first completes the execution of process P1, then runs "next process P1 + 1" | It completes the current **instruction**, and later continues with the next instruction of P1 |
| 24 | Q5: "simultaneously" on one processor | Concurrently, by turns. The answer (b) is right |
| 27, 74 | Process image: data and text at the top, heap at address 0 | Text at 0, then data, heap, free space, stack at the top (as in the PDF's own Fig. 2.7) |
| 28 | Scheduling changes the state from ready to blocked | Only a running process can become blocked |
| 32 | The system call that creates a process "is known as a child process"; fork returns the child's ID | The new **process** is the child; the ID goes to the parent only, the child gets 0 |
| 34 | Only a write by the child triggers the copy | A write by either process does |
| 34 | The number of prints equals the number of processes created | It equals the total number of processes: 8, of which 7 are created |
| 67 | Multithreading "decreases the responsiveness" | It increases it |

### 08.05 record

- Every page viewed as an image (35–66, 74–75). Points in the checklist: 165. Covered: 165. Page 60 holds only the rest of the solution of Q12 (p. 59). The second reading added "equal" time slices in round robin (p. 55).
- All 17 questions of these pages are written in full with solutions: solved Q3 to Q15, GATE CS 1998, two of GATE CS 2006, and one open "Rack Your Brain" (p. 58). Every schedule was recomputed with a simulator.
- Extra points added: why SJF is optimal, FCFS and SJF as priority algorithms, response time = waiting time without preemption, equal finishing time of all algorithms, efficiency when bursts are shorter than the quantum, quantum and turnaround time, counting switches, utilisation 1 − p^n, EDF.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 38 | After leaving the CPU a process always goes from waiting to ready | After a time slice or preemption it goes from running to ready |
| 41 | Non-preemptive: the process must finish before another one runs | It also gives up the CPU when it waits for an event (as the PDF says above the table) |
| 43 | The I/O part of the time line is marked as waiting time | I/O time is not waiting time (the PDF's own formula subtracts it) |
| 46 | Q4: context switch overhead of "111 unit"; answer (c) | 1 unit; answer (d): 33.3% overhead, 0% idle, 66.67% efficiency |
| 49 | Q5: average waiting time divided by 3 | Divided by 6; the result 4.33 is right |
| 52 | Q8: the past bursts are sorted because of SRTF, answer 7.5 | Use them in the given order; the next prediction is 11 |
| 55 | Flow chart: the "quantum expires" line has an arrow into the box "execute until TQ" | It goes from that box back to the ready state |
| 57 | GATE CS "2066"; "Consider a process" | GATE CS 1998; "Consider n processes" |
| 58 | HRRN minimises the average turnaround time | Not in general; SRTF does |
| 59–60 | Q12: TAT of P1 is 0; P3 has burst 5 in its ratio | TAT is 4; the burst is 2. The answer (b) is right |
| 61–62 | Q13: average waiting time 10.66 | 17.33: the wait before the first burst (P2: 8, P3: 12) was left out |
| 62 | Non-preemptive priority chart: P2 runs from 4 to 10 | P5 runs from 4 to 10 |
| 63 | GATE 2006: priority of P3 is "2 (highest)"; answer (d) | Priority 1; answer (b): 10, 15, 9 |

### 08.02 record

- Every page viewed as an image (76–80). Points in the checklist: 48. Covered: 48. The second reading found nothing missing.
- Both solved questions of these pages (Q1, Q2) are written in full with solutions; the printed answers are right.
- Extra points added, because the PDF has only the two basic models: pipes and named pipes, signals, shared memory calls in Unix, circular buffer of producer and consumer, rendezvous, symmetric and asymmetric naming, number of links. Some test questions use pipes and the circular buffer.
- Race conditions start on page 81 and belong to 08.03.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 78 | Indirect communication: `Send(Process_name, message)` and `Receive(Process_name, message)` | The first argument is the port: `send(A, message)`, `receive(A, message)` |
| 79 | Unbounded capacity: "it never gets blocked" | It is the **sender** that never waits; a blocking receiver still waits if the queue is empty |

### 08.03 record

- Every page viewed as an image (81–121). Points in the checklist: 177. Covered: 177. Pages 120–121 are the chapter summary; its points are on pages 76–112.
- All 19 questions are written in full with solutions: solved Q3 to Q12, GATE CS 2001, 2004, 2006, 2015, 2016, and four open "Rack Your Brain" questions. The protocols were tested with a small model checker that tries every interleaving.
- Q5 (p. 98) has no question text and no options in the PDF; they were taken from its solution. Option (c) of GATE CS 2004 (p. 99) is unreadable in the PDF and was checked on the web.
- Extra points added: minimum of a shared counter, test_and_set as a function, bounded waiting with a hardware lock, flags without turn, order in Peterson's entry section, mutex against binary semaphore, spin or block, while with condition variables, priority inheritance, barrier, livelock, number of philosophers who can eat.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 96 | A FIFO **or LIFO** queue ensures bounded waiting | Only FIFO (strong semaphore); with LIFO a process can starve |
| 96 | A positive value is the number of successful down operations | It is the number of down operations that can still succeed |
| 105 | `chopstick[i+1] % 5` | `chopstick[(i+1) % 5]` |
| 105 | A philosopher may pick up if both of her hands are free | If both chopsticks are free |
| 106 | Philosophers with states: `S[N] = {1}` | `S[N]` must be 0 at the start; with 1, neighbours can eat together |
| 113 | Q7 (c): progress fails because the producer can be preempted before `signal(B)` | Progress fails because of strict alternation. The answer (c), (d) is kept |
| 116 | Q9: `P(db)` after the critical section of the reader; `s` falls to 1 | `P(m)`; `s` falls to 165. The answer (c) is right |
| 117 | Q10: answer (c), deadlock | Answer (a): mutual exclusion and **no** deadlock |
| 119 | Q12: mutual exclusion is guaranteed; answer (b), (c), (d) | It can fail if X is preempted between `temp = 1` and `wakeup(Y)`; (a) is true as well |
| 119 | Q12: process Y calls `wakeup(Y)` | `wakeup(X)` is meant |

### 08.04 record

- Every page viewed as an image (122–151). Points in the checklist: 147. Covered: 147. Page 151 is the chapter summary; its points are on pages 122–144. The second reading added "buffers" to the preemptable resources (p. 124).
- All 16 questions are written in full with solutions: solved Q1 to Q11, GATE CS 2007, 2010, 2018, and two open "Rack Your Brain" questions (p. 143). Every table was recomputed with a program.
- Extra points added: different maxima, sum of the maxima below m + n, largest number of processes, Need against Request, counting safe sequences, lock order in code, deadlock against starvation and livelock, weak points of Banker's algorithm.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 133 | The sequence 3, 9, 10, 11, 12, 15, 8, 3 is said to fail when 3 is requested again | It fails already at 8, because 8 is below 15 |
| 134 | Safe state: no possible sequence of future requests could lead to a deadlock | A safe state only means that a safe sequence exists; careless granting can still lead to an unsafe state |
| 135 | Safe sequence: the needs are met by the currently available resources | By the available resources **plus** those released by the earlier processes |
| 135 | On a request the claim edge becomes an "assignment edge P→R" | It becomes a request edge P→R; the assignment edge R→P follows when it is granted |
| 135 | Note 4 ends with "will never enter" | "… an unsafe state" |
| 137 | Compares the sum of the values in Request with the sums in Need and Available | Compare type by type |
| 137 | GATE CS 2007: option (c) is "P3" | P2; there is no P3 |
| 139 | GATE CS 2010: the odd branch requests R(n−1) | R(n−i) |
| 143–144 | Ignoring the deadlock is listed as a way of recovery and as "the most effective way" | It recovers nothing; it is used because deadlocks are rare and the other methods are costly |
| 145 | Q8: statement (a) is true, answer (b), (c), (d) | The processor is preemptible, so (a) is also incorrect: (a), (b), (c), (d) |
| 148 | Q10: the middle columns of the table after REQ 1 are headed "Max" | They are the Need values. The answer (c) is right |
| 149 | Q11: five processes P0 to P4 | The table has four, P1 to P4. The answer (b) is right |

### 08.07 record

- Every page viewed as an image (152–204, 226–227). Points in the checklist: 229. Covered: 229. The second reading added three of them: low energy use of SRAM (p. 154), work of the compiler with the OS memory manager (p. 160), loading in pages (p. 174).
- All 18 questions are written in full with solutions: solved Q1 to Q16, GATE CS 2003, and one open "Rack Your Brain" (p. 172). All numbers were recomputed with a program.
- Background section: registers, cache, RAM and disk (pp. 152–155), which belong to Computer Organization.
- Left for 08.08: virtual memory from the second half of page 204, and its part of the summary on pages 227–228.
- Extra points added: base and limit check, bits of a page table entry, TLB reach, ASID, cached page tables, shared pages, memory saved by two levels, buddy system, 50-percent rule.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 154 | SRAM keeps its data when the power is off | SRAM is volatile too; it only needs no refresh |
| 155 | Main memory is "at least six times faster" than secondary memory | The difference is far larger: thousands of times and more |
| 158 | Static linking is done at compile time; a new library needs recompiling | The linker does it after compilation; linking again is enough |
| 161 | Load-time binding is completed after loading | It is done while loading |
| 167, 169 | The OS can be in low or high memory, but is "always" in the first partition | Usually the first; it depends on the interrupt vector |
| 167 | Contiguous allocation suffers from both kinds of fragmentation | Fixed partitions: internal; variable: external |
| 169 | Fig. 5.10 marks internal fragmentation only for P1 and P2 | P3 (1 MB) and P4 (5 MB) have it too |
| 170 | With x partitions the number of processes y = x "must be met" | y ≤ x |
| 172 | Segmentation resolves external fragmentation | Paging does; segmentation itself suffers from it |
| 173 | Non-contiguous allocation "eventually leads to internal and external fragmentation" | It removes or reduces external fragmentation |
| 173 | Q2: partition II is 150 KB in two figures | 240 KB. The answer 101 is right |
| 175 | PA is the number of bits that identify each frame | Each byte (word); the frame needs PA − offset bits |
| 177 | The page table has as many entries as the logical address space | As many as there are **pages** in it |
| 179 | Q5: the solution writes dirty bits in place of reference bits; VAS = 2^36 "bit" | Reference bits; 2^36 bytes. The answer 24 is right |
| 182 | Q6: "memory access time 280 ns" | It is meant as the access time of paging without a TLB (2m) |
| 189 | No match in the inverted table gives a segmentation fault | Normally a page fault; an error only if the address is illegal |
| 190 | The limitations of paging are overcome by segmented paging | The text goes on with **segmentation** |
| 191–192, 195–196 | The offset is valid if it is ≤ the limit | It must be < the limit |
| 192 | (1, 350) gives 2000 + 350 | Base 2000 is segment **3**; (1, 350) would be 3350 |
| 194 | The segment offset is drawn with 12 bits (11–0), but the address has page number 29–12 and offset 11–0 | The segment offset is page number and page offset together |
| 195 | Two figures have the number 5.12 (pp. 178 and 195) | – |
| 198 | Q9: answer in "ms" | ns |
| 200–201 | Q13: 67 ns; the miss part uses cache rates 0.80 and 0.20 | 68 ns with 0.75 and 0.25 |
| 202 | Q15: page size "2n" bytes | 2^n bytes |

## 10 Computer Networks: Unacademy Computer Networks (193 pages)

**Progress: 7 of 9 syllabus topics done.** The table uses PDF page numbers. The number printed on a page is the same up to page 21, one higher from page 22, two higher from page 85 and three higher from page 150. Page 193 is blank.

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|:-:|:-:|:-:|:-:|:-:|---|
| 1 | 1.1–1.2 Data communication, media, topologies, network types | 1–11 | 10.01 (Background) | yes | yes | – | done |
| 2 | OSI and TCP/IP models, layering, encapsulation, chapter summary | 12–21 | 10.01 | yes | yes | yes | done |
| 3 | Chapter 2: bandwidth, throughput, latency; encoding, noise, Nyquist and Shannon (Background) | 22–29 | 10.02 | yes | yes | yes | done |
| 4 | Switching: circuit, packet, datagram, virtual circuit, chapter summary | 29–35 | 10.02 | yes | yes | yes | done |
| 5 | Framing: character, byte and bit stuffing | 36–39, 46 (PYQ) | 10.03 (Background) | yes | yes | – | done |
| 6 | Error control: parity, Hamming distance, CRC, checksum, Hamming code (Background) | 39–45 | 10.03 | yes | yes | yes | done |
| 7 | Delays in a network | 46 | 10.02 | yes | yes | yes | done |
| 8 | Flow control: stop and wait, Go Back N, selective repeat, comparison table | 46–65, 83–84 (summary) | 10.07 | yes | yes | yes | done |
| 9 | Medium access: ALOHA, CSMA, CSMA/CD, polling, token, TDMA, FDMA | 65–75 | 10.04 | yes | yes | yes | done |
| 10 | Ethernet, connecting devices, chapter summary | 76–84 | 10.04 | yes | yes | yes | done |
| 11 | IP addressing: classful, CIDR, subnetting, supernetting | 85–99, 105–107 | 10.06 | yes | yes | yes | done |
| 12 | Network address translation | 100–102 | 10.06 | yes | yes | yes | done |
| 13 | IPv6 addresses and header | 102–105, 119 | 10.06 (Background) | yes | – | – | done |
| 14 | IPv4 datagram, fragmentation, reassembly | 107–122 | 10.06 | yes | yes | yes | done |
| 15 | ARP, RARP, BOOTP, ICMP | 122–129 | 10.06 (Background) | yes | – | – | done |
| 16 | Flooding, static and dynamic routing, distance vector, link state, chapter summary | 130–149 | 10.05 | yes | yes | yes | done |
| 17 | Transport layer, ports, socket address | 150–152 | 10.08 | | | | next |
| 18 | TCP: segment, connection, flow and congestion control | 153–169 | 10.07 | yes | yes | yes | done |
| 19 | UDP | 170–171 | 10.07 (Background) | yes | – | – | done |
| 20 | Congestion graphs, TCP timers, leaky and token bucket, chapter summary | 171–179 | 10.07 (traffic shaping: Background) | yes | yes | yes | done |
| 21 | DNS | 180–185 | 10.09 | | | | todo |
| 22 | HTTP | 185–187 | 10.09 | | | | todo |
| 23 | FTP, e-mail (SMTP, POP3, IMAP4), chapter summary | 188–192 | 10.09 (Background) | | | | todo |

Page ranges of rows 17 and 21 to 23 come from the first pass over the text. Confirm them when the topic is read page by page. Sliding window protocols are not named in the data link part of the 2027 syllabus; they go to 10.07 because TCP flow control is built on them.

### Syllabus points missing from the PDF

- **10.08 Socket API:** the PDF has only the socket address (pp. 151–152). The calls (`socket`, `bind`, `listen`, `accept`, `connect`, `send`, `recv`, `close`) must be added under "Extra (not in PDF)".

### 10.01 record

- Every page viewed as an image (1–21). Points in the checklist: 212. Covered: 212 (checked by script). All 5 practice questions, the PYQ, the "Rack Your Brain" boxes and the questions in the text are written in full with solutions.
- Extra points added: SDU and PDU, SAP, types of service, end-to-end and hop-by-hop, ARP/ICMP/BGP in the layers, counting layer visits, header overhead, PYQs of 2004, 2007, 2012 and 2013.
- One layering question of GATE CSE 2025 Set 1 is left out on purpose, because the 2025 and 2026 papers are kept for mocks.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 3 | RJ-45 is "also known as CAT 5" | RJ-45 is the connector; CAT 5 is the cable category |
| 4 | Coaxial cable: more length, more bandwidth | A longer cable has less usable bandwidth |
| 4 | Fibre figure: the outer circle is labelled cladding, the inner one jacket | Core, then cladding, then jacket outside |
| 5 | Multimode expected for 1400 m at 1 Gb/s | Right by the PDF's table; 1000BASE-SX reaches only about 550 m, so single-mode in practice |
| 13 | Unit of the session layer: "SDPU" | SPDU |
| 14 | The MAC address takes the frame to the destination network | To the next node on the same link; the IP address is for other networks |
| 19 | The payload of layer k comes from layer k − 1 | From layer k + 1 (the layer above), as page 13 says |
| 20 | Byte stream: "packets considered as a single unit" | A byte stream has no message boundaries |
| 20 | Q4, Q5: "layer K i" | The sign is missing: layer k ± i |
| 20 | PYQ option (d): "end to end sharing" | End-to-end process communication (GATE CSE 2014 Set 3) |
| 21 | "Twisted air cable" | Twisted pair cable |

### 10.02 record

- Pages 22–35 and 46 viewed as images. Points in the checklist: 144. Covered: 144 (checked by script). All practice questions, exercises, "Rack Your Brain" boxes and the PYQ are written in full with solutions.
- Moved from page 46: the bit stuffing PYQ to 10.03; the definition of flow control to 10.07.
- Extra points added: message switching, links with different bandwidths, best packet size, circuit against packet time, bandwidth-delay product, FDM/TDM/statistical multiplexing, VCI table, PYQs of 2005, 2012, 2014 Set 2 and 2015 Set 3.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 22 | Figure 2.2: "Multiplier" | Multiplexer |
| 24 | Latency: "when the first bit is sent out" | From the first bit leaving the source until the whole message has arrived |
| 26 | Differential Manchester is used in IEEE 802.3 | 802.3 uses Manchester; differential Manchester is used in 802.5 (token ring) |
| 26 | Figure 2.7 shows the packet switching chart, and the rule for 0 and 1 is missing | 0 = transition at the start of the bit, 1 = none; there is always one in the middle |
| 31 | "fixed or variable sized networks", "controlled information" | Packets of fixed or variable size; control information |
| 33 | Q1: 108 ms, because 2 ms is also used for the 1000 data bits | 3(25 + 2) + (25 + 1) = 107 ms |
| 33 | Q2: end-to-end address in the data phase of a virtual circuit | Not needed; the local VCI is used (page 34 says the same) |
| 34 | A virtual circuit always has reserved resources | Reservation is optional, as page 32 says |
| 35 | The transmission mode is a mechanical characteristic | Mechanical means cables and connectors; the mode is a separate property |
| 46 | v is the "transmission speed" | Propagation speed of the signal |

### 10.03 record

- Pages 36–45 and the PYQ on page 46 viewed as images. Points in the checklist: 120. Covered: 120 (checked by script). All questions, exercises, the "Rack Your Brain" box and the 3 PYQs are written in full with solutions.
- Framing and Hamming code are in "Background", because the 2027 syllabus names only error detection. The test has no questions on them. Hamming code was asked in GATE CSE 2021 Set 1.
- Extra points added: two-dimensional parity, error polynomial, long bursts, number of missed patterns, weak points of the checksum, error probability, detecting and correcting together, PYQs of 2007, 2009, 2021 Set 1 and 2021 Set 2.
- One CRC question of GATE CSE 2026 Set 2 is left out on purpose, because the 2025 and 2026 papers are kept for mocks.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 38 | The flag is (1111110) in binary | 01111110 = 0x7E |
| 39 | "error connection"; correcting codes start with "In error detection" | Error correction |
| 39 | Burst error: 2 or more bits change | True, but the length counts from the first to the last wrong bit |
| 40 | d_min is the number of bits changed during the transmission | Smallest distance between any two valid codewords |
| 41 | Rule 1 detects all bursts of length equal to the length of the polynomial | All bursts of length up to the degree r; a burst of length r + 1 equal to G is missed |
| 42 | CRC detects double errors | Only if G(x) does not divide x^k + 1 for the distance k |
| 43 | Q2: the CRC is 010 | 001, as in the division and the codeword 1101001 |
| 45 | "t2 and t3" | t2 and t4 |

### 10.04 record

- Pages 65–84 viewed as images. Points in the checklist: 205. Covered: 205 (checked by script). All solved examples, exercises, "Rack Your Brain" boxes and the 5 PYQs are written in full with solutions.
- Moved: the comparison table of the ARQ protocols (p. 65) and the flow control lines of the chapter summary (pp. 83–84) go to 10.07. The framing, parity, CRC and checksum lines of the summary are covered in 10.03.
- Extra points added: derivation of the ALOHA formulas, stations with different probabilities, limits of the backoff, length or type field, full duplex Ethernet, CSMA/CA, counting collision and broadcast domains, learning steps of a bridge, PYQs of 2004, 2005, 2007, 2013, 2015 Set 1, 2015 Set 3, 2016 Set 2 (two) and 2018.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 67 | Q7: 250 × 0.152 = 38 frames succeed | 0.152 is per frame time of 1 ms, so 152 frames per second succeed. The GATE 2021 question on p. 73 uses the correct method |
| 69 | A restriction on the frame size prevents the collision | It only makes sure that the sender detects the collision |
| 71 | K is chosen from 0 to 2^n − 1 for every n | The range stops growing at n = 10 (1023), and the frame is given up after 16 collisions |
| 78 | Address 5A:40:20:31:2O:2A | The letter O must be the digit 0 |
| 79 | "ATM uses interactive methods" | The bank machine sends short interactive messages, which do not suit CSMA/CD |
| 79 | "etwork layer" | Network layer |
| 84 | Transmission delay "must be twice" the propagation delay | At least twice |

### 10.05 record

- Pages 130–149 viewed as images. Points in the checklist: 140. Covered: 140 (checked by script). All tables of the worked example were recalculated by simulation. The questions in the text and the "Rack Your Brain" box are written in full with solutions. The PDF has no PYQ on this topic.
- Moved to 10.06: the figure of router solicitation at the top of p. 130 (it belongs to ICMP, pp. 126–129) and the lines on IP addressing, IPv4, IPv6, fragmentation, ARP, RARP and ICMP in the chapter summary (p. 149).
- Path vector routing and BGP are in "Background", because the 2027 syllabus names only distance vector and link state.
- Extra points added: facts about RIP and OSPF, worse news from the next hop, limits of split horizon, number of rounds, cost of flooding an LSP, PYQs of 2010 (two), 2011 (two), 2014 Set 1, 2014 Set 2, 2017 Set 2 and 2022.
- One OSPF question of GATE CSE 2023 was found but not added, because its full text could not be checked against a source.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 132 | Dynamic routes "don't change based on topology and traffic" | They do change; only static routes do not |
| 137, 138 | R2 and R4 calculate with 5 as the cost to each other | The direct link costs 8; Bellman-Ford adds the link cost. The results are the same here |
| 140 | One column of the routing table has no name | Flags |
| 140 | Next-hop address: "the network where the router will route next" | The address of the next router |
| 144 | Split horizon always advertises infinity | Split horizon advertises nothing; infinity is poison reverse |
| 145 | The LSP of R4 has only R1 and R3 | R5 with cost 8 is missing |
| 146 | The distance lists at the routers are labelled LSP | They are the final distances, not link state packets |
| 147 | Distance vector chooses the least number of hops | Only RIP does; in general it uses the least cost, as in the PDF's own example |
| 148 | Path vector is an intradomain routing | Interdomain; in the figure the label at DVR and LSR must be "intradomain" |
| 149 | Classful addressing divides the address space into blocks of variable length | Classless addressing does (to be used in 10.06) |

### 10.06 record

- Pages 85–129, the router solicitation figure of p. 130 and the addressing lines of p. 149 viewed as images. Points in the checklist: 279. Covered: 279 (checked by script). All practice questions, Concept Building Exercises, examples, "Rack Your Brain" boxes and the 4 PYQs are written in full with solutions.
- In "Background" without test questions, because the 2027 syllabus does not name them: ARP, RARP, BOOTP, DHCP, ICMP and IPv6.
- Extra points added: longest prefix match, same-network test with the own mask, VLSM steps, changes made by NAT, smallest covering block, PYQs of 2012, 2014 Set 3 (two), 2015 Set 3, 2016 Set 1, 2018, 2024 Set 1 and 2024 Set 2.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 87 | 0.0.0.0 is reserved for broadcasting | It means "this host"; the broadcast is 255.255.255.255 |
| 90 | Classes A, B, C are for reserved addresses | Unicast addresses |
| 92 | Q4: "1.122.10.5"; Q5: "power of 10" | 122.10.5; power of 2 (2^10) |
| 93 | "Signal network" | Single network |
| 96 | ICANA | ICANN |
| 98 | Mask 255.255.192.0.0 | 255.255.192.0 |
| 102 | NAT table, Q10: the answer arrives with the private destination | Outside it has the public address and port 4000; NAT changes it to 192.168.22.1, port 2456 |
| 103 | IPv6: "8 octets", "hexagonal" | 8 groups of 2 bytes, hexadecimal |
| 106 | 255.255.255.128 has 6 host bits | 7 host bits, 126 hosts |
| 108 | Largest datagram 65,536 | 65,535 |
| 109 | HLEN 2 means a header of 8 bytes | Invalid, the minimum is 5 (20 bytes) |
| 110 | HLEN 7: 1 byte of options; routers reassemble | 8 bytes of options; only the destination reassembles |
| 112 | Fields changed by every router: TTL, offset, lengths, options | Always TTL and checksum; length, MF and offset only when fragmenting |
| 113 | Address must not change until the packet reaches the source | Until the destination (without NAT) |
| 113 | M = 0 can be a first, last or middle fragment | The last or the only one |
| 114 | MF = 0 and offset = 0 is invalid | A datagram that is not fragmented |
| 114 | PYQ 2013 option (c): 2750 | 2759 |
| 117 | Third fragment: total length 500 | 60 (40 + 20) |
| 118 | Fragments I and II have 500 data bytes, last pieces 148 | 480 data bytes, last pieces 128 |
| 119 | IPv6 header figure is called IPv4 header | IPv6 header |
| 120, 122 | Original datagram has offset 875 | 0 |
| 121 | Last data = 7000 − 4 × 1480 = 1040 | 6980 − 4 × 1480 = 1060 |
| 124 | ARP reply figure: MAC starts with yz | zy:wx:uv:st:qr:op, as in the text |
| 125 | DHCP needs no relay agent | It needs one if the server is in another network |
| 126 | ICMP figure has the caption of ARP | ICMP error messages |

### 10.07 record

- Pages 46–65, 83–84 and 153–179 viewed as images. Points in the checklist: 222. Covered: 222 (checked by script). All practice questions, examples, Concept Building Exercises, "Rack Your Brain" boxes and the PYQs of this topic are written in full with solutions.
- PYQs on these pages that belong to other topics are already there: bit stuffing (p. 46) in 10.03, bridge and router (p. 83) in 10.04, IPv4 fragment (p. 170) in 10.06.
- In "Background" without test questions, because the 2027 syllabus does not name them: UDP, leaky bucket, token bucket.
- Extra points added: throughput and bandwidth-delay product, window scale, Tahoe and Reno, sawtooth, SACK, Nagle and Clark, PYQs of 2009 (two linked), 2012, 2014 Set 1 (two), 2015 Set 1, 2015 Set 2, 2015 Set 3, 2016 Set 1 (two), 2018 (two), 2021 Set 1, 2021 Set 2, 2022, 2023, 2024 Set 1 and 2024 Set 2.
- GATE 2009, second linked question: published solutions say 18 ms, the strict calculation with piggybacking gives 20 ms. The official key was not checked; the note says so.

Corrections to the PDF:

| Page | In the PDF | Correct |
|:-:|---|---|
| 56 | The window slides after sending packet 0 | After its ACK |
| 58, 84 | "Maximum sequence number" ≥ N + 1 | Number of sequence numbers; the largest one is N |
| 58 | Bits = log2(N + 1) | Rounded up |
| 59 | "Packets which need to retransmit are 16" | 16 transmissions in total, 8 of them repeated |
| 59, 61, 65 | Efficiency N/(1 + 2a) | At most 1 |
| 63, 64 | After a duplicate frame the receiver sends a NAK | It discards the frame and sends its ACK again |
| 155 | PSH in the figure: "urgent pointer is valid" | Push the data to the application |
| 156 | Bits = log2(180 × B) with B in MBps | B must be in bytes/s: log2(180 × 10^6 × B) |
| 157 | The data "fails in CRC integrity" | TCP uses a checksum, not a CRC |
| 157 | Connection-oriented means that the path is reserved | Only the end hosts keep the connection |
| 158 | Window 10000 in the first figure | 29200, as in the text |
| 160 | Third segment: seq = 11 | 12, because the SYN used 11 |
| 162, 163 | ACK of the server: seq = 71 | 72 |
| 164 | Last ACK: seq = 23 | 24, because the FIN used 23 |
| 168 | Congestion avoidance: +1 MSS after every ACK | +1 MSS per RTT |
| 171 | Graph label "MSS = 14 KB" | cwnd = 14 KB |
| 172 | Additive increase goes on up to the MSS | Up to rwnd or a loss |
| 176 | Karn: the timeout need not be found | The RTT of repeated segments is not used, the timeout is doubled |
| 178 | "There are 50 tokens" | 50 tokens per unit of time |
