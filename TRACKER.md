# Content tracker

Shows what has been made from each source PDF. The PDFs themselves are never uploaded here.
Status: `done`, `next`, `todo`, `skip` (not in the 2027 syllabus). Page numbers are PDF page numbers.

## Coverage rules (every topic, every source)

1. Nothing in the source PDF is dropped: text, tables, figures, notes, and the method behind each solved question.
2. Look at every page as an image, not only as extracted text.
3. Write a checklist of points with page numbers, then check each point against the finished notes. Look again at any page without a point.
4. Content outside the 2027 syllabus goes in a short section "Background: outside the 2027 syllabus" at the end of the nearest topic. It gets no test questions.
5. Points missing from the PDF go under "Extra (not in PDF)". Correct the PDF's mistakes and record them here.

## 02 Digital Logic: Unacademy Digital Logic (199 pages)

One file per syllabus topic, so several PDF sections go into the same file.

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|:-:|:-:|:-:|:-:|:-:|---|
| 1 | 1.1 Logic gates, delay, ring oscillator | 1–20 | 02.01 | yes | yes | yes | done |
| 2 | 1.2 Boolean laws | 21–26 | 02.01 | yes | yes | yes | done |
| 3 | 1.3 Boolean function | 26–30 | 02.01 | yes | yes | yes | done |
| 4 | 1.4 Standard SOP and POS forms | 30–32 | 02.01 | yes | yes | yes | done |
| 5 | 1.5 Canonical form | 32–36 | 02.01 | yes | yes | yes | done |
| 6 | 1.6 Minimization: K-map, prime implicants, don't care, VEM, minimal POS | 37–51 | 02.02 | – | – | – | next |
| 7 | 1.7 NAND and NOR, switch representation, chapter summary | 52–61 | 02.01 | yes | yes | yes | done |
| 8 | 2.1 Introduction, design procedure | 62 | 02.03 | – | – | – | todo |
| 9 | 2.2 Adders: half, full, parallel, carry look-ahead, BCD, 2's complement | 63–73 | 02.03 | – | – | – | todo |
| 10 | 2.3 Subtractors | 73–77 | 02.03 | – | – | – | todo |
| 11 | 2.4 Encoders, priority encoder | 77–82 | 02.03 | – | – | – | todo |
| 12 | 2.5 Decoders, ROM | 82–92 | 02.03 | – | – | – | todo |
| 13 | 2.6 Demultiplexer | 93–94 | 02.03 | – | – | – | todo |
| 14 | 2.7 Multiplexers | 94–100 | 02.03 | – | – | – | todo |
| 15 | 2.8 Comparators | 101–102 | 02.03 | – | – | – | todo |
| 16 | 2.9 Hazards (stuck-at faults, path sensitization), chapter summary | 102–104 | 02.03 | – | – | – | todo (stuck-at faults are not named in the syllabus; decide then) |
| 17 | 3.1 Basics of sequential circuits | 105–106 | 02.04 | – | – | – | todo |
| 18 | 3.2 Flip-flops, triggering, race around, conversions | 106–120 | 02.04 | – | – | – | todo |
| 19 | 3.3 Registers | 120–123 | 02.04 | – | – | – | todo |
| 20 | 3.4 Counters: ripple, synchronous, ring, Johnson; chapter summary | 123–138 | 02.04 | – | – | – | todo |
| 21 | 4.1–4.4 Number systems and base conversion | 139–145 | 02.05 | – | – | – | todo |
| 22 | 4.5–4.6 BCD, excess-3, Gray code | 146–154 | 02.05 | – | – | – | todo |
| 23 | 4.7 Complementary number system | 154–160 | 02.05 | – | – | – | todo |
| 24 | 4.8 Signed number representation, overflow | 161–172 | 02.05 | – | – | – | todo |
| 25 | 4.9 Arithmetic operations, Booth's algorithm | 172–190 | 02.05 | – | – | – | todo |
| 26 | 4.10 Floating-point numbers, IEEE 754, chapter summary | 190–199 | 02.05 | – | – | – | todo |

**Progress: 1 of 5 syllabus topics done (6 of 26 PDF sections).** Next: 02.02 Minimization, PDF pages 37–51.

### In the syllabus but missing from this PDF

All five syllabus topics have a chapter. These parts have none and go under "Extra (not in PDF)":

- 02.02: tabular (Quine–McCluskey) method. The PDF has only the prime implicant chart.
- 02.04: general design of a sequential circuit as a state machine (Mealy and Moore, sequence detector). The PDF designs only counters.

### Coverage of finished topics

| Topic | PDF pages | Points covered | Added (not in PDF) |
|---|:-:|:-:|---|
| 02.01 Boolean Algebra | 1–36, 52–61 | 104 / 104 | precedence, absorption, minterm count of a term, dual–complement link, logic polarity and dual, self-dual functions, more XOR rules, Post's completeness test |

### Mistakes found in the PDF (corrected in the notes)

| PDF page | Printed | Correct |
|:-:|---|---|
| 6 | Three inverters in cascade act as a buffer with delay 3tpd | They act as an **inverter** with delay 3tpd |
| 8, 9 | Table 1.4, Fig. 1.13 and Table 1.5 are captioned "NAND" | They show the **AND** gate |
| 32 | Q4: f2 "must be" Σm(6, 8) | Only minterm 8 is forced; 6 is optional. The chosen option is still right |
| 56 | NOT switch circuit has no series resistor | A resistor is needed, or the closed switch shorts the battery |
| 58 | Gate P' + Q is universal | True only if the constant 0 is available |
| 60 | Q13: the input edge is labelled t1 | It should be t0 |

## 03 Computer Organization and Architecture: Unacademy COA (247 pages)

**Progress: 1 of 7 syllabus topics done.** Next: 03.02 ALU Design, PDF pages 91–92 and 106–108.

| PDF order | Topic | PDF pages | Syllabus number | Notes | Quick | Questions | Status |
|:-:|---|---|:-:|:-:|:-:|:-:|---|
| 1 | Instruction Set and Addressing Modes | 1–13, 25–32, 35–89 | 03.01 | yes | yes | yes | done |
| 2 | ALU Design | 91–92, 106–108 | 03.02 | – | – | – | next (thin in the PDF, see below) |
| 3 | Control Unit Design | 33–35, 92–125 | 03.03 | – | – | – | todo |
| 4 | Instruction Pipelining and Hazards | 126–161 | 03.07 | – | – | – | todo |
| 5 | Memory Interfacing and Hierarchy | 14–25, 162–174, 211 | 03.04 | – | – | – | todo |
| 6 | Cache Memory Mapping | 169, 175–211 | 03.05 | – | – | – | todo |
| 7 | IO Interface | 227–247 | 03.06 | – | – | – | todo |

The page ranges of rows 2 to 7 come from the section headings. Confirm them when the topic is read.

### In the PDF but outside the 2027 syllabus

| PDF pages | Content | Where it goes |
|---|---|---|
| 1–10, 35 | Architecture and organisation, Von Neumann and Harvard, Flynn's classification, SMP | Background section of 03.01 (done) |
| 212–227, disk part of 246 | Magnetic disk: structure, capacity, access time, addressing | Background section of 03.06 (todo) |

### Syllabus points missing from the PDF

- **03.02 ALU Design:** only the role of the ALU and its bus connections are covered. The design of the unit itself (adder, subtractor, logic and shift stages) is absent, so it must be added under "Extra (not in PDF)".
- No other 03.xx topic is missing.

### 03.01 record

- Rechecked on 26 Dec 2026, every page viewed as an image. Points in the checklist: 146. Covered: 146. Pages 9, 62–64, 75, 79 and 83 have only practice questions; their methods are covered.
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
