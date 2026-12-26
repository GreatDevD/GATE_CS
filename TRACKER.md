# Content tracker

Shows what has been made from each source PDF. The PDFs themselves are never uploaded here.
Status: `done`, `next`, `todo`, `skip` (not in the 2027 syllabus). Page numbers are PDF page numbers.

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
