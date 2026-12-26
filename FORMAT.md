# Test format

One JSON file per test. New files appear on the site automatically.

| Test | File |
|---|---|
| Topic test | `tests/topic/<subject-slug>-<NN>-<topic-words>.json`, e.g. `digital-logic-03-combinational-circuits.json` |
| More tests on one topic | the same name with `-set-2`, `-set-3` at the end |
| Full mock | `tests/mock/mock-01.json`, `mock-02.json`, … |

Subject slugs and topic numbers are in `SYLLABUS.md`. File names are lower case. Never rename a file or renumber its questions after it is pushed: attempts and the Mistake Book depend on them.

## Test fields

| Field | Required | Meaning |
|---|---|---|
| `title` | yes | For people reading the file. The site shows the name from the syllabus, or "Full Mock N". |
| `topic` | topic tests | Syllabus code, e.g. `"02.03"`. Must match the file name. Mocks leave it out. |
| `durationMinutes` | no | Default: 1.8 minutes per mark for topic tests, 180 for mocks. |
| `instructions` | no | Shown before the test starts. |
| `questions` | yes | The list of questions. |

## Question fields

| Field | Required | Meaning |
|---|---|---|
| `no` | yes | 1, 2, 3 … Unique in the file. |
| `type` | yes | `"MCQ"`, `"MSQ"` or `"NAT"`. |
| `marks` | yes | `1` or `2`. |
| `topic` | mocks | Syllabus code. In a topic test, only for a question that belongs to another topic. |
| `question` | yes | Markdown text. |
| `options` | MCQ, MSQ | Exactly 4 strings. They are A, B, C, D in order; do not write the letters. |
| `answer` | yes | See below. |
| `solution` | yes | Full worked solution. For MCQ and MSQ, also say why the wrong options are wrong. |
| `source` | no | Only for a real previous year question, e.g. `"GATE CSE 2023"`. |

## Marking (done by the site; never written in the file)

| Type | `answer` | Correct | Wrong |
|---|---|---|---|
| MCQ | one letter: `"B"` | full marks | −1/3 (1 mark), −2/3 (2 marks) |
| MSQ | list of one or more letters: `["A", "C"]` | full marks only if exactly these are chosen | 0, no partial marks |
| NAT | range: `{"min": 2.4, "max": 2.6}`; for an exact value both are equal | full marks inside the range | 0 |

## Example: one MCQ, one MSQ, one NAT

```json
{
  "title": "Combinational Circuits",
  "topic": "02.03",
  "durationMinutes": 10,
  "questions": [
    {
      "no": 1,
      "type": "MCQ",
      "marks": 1,
      "question": "A $4 \\times 1$ multiplexer has select lines $S_1 = A$ and $S_0 = B$, with inputs $I_0 = 0$, $I_1 = 1$, $I_2 = 1$ and $I_3 = 0$. Which function does it realise?",
      "options": ["$A \\cdot B$", "$A + B$", "$A \\oplus B$", "$\\overline{A \\oplus B}$"],
      "answer": "C",
      "solution": "The output is 1 for $AB = 01$ and $AB = 10$, so\n\n$$F = \\bar{A}B + A\\bar{B} = A \\oplus B$$\n\nAND is 1 only for 11, OR is also 1 for 11, and XNOR is the complement."
    },
    {
      "no": 2,
      "type": "MSQ",
      "marks": 2,
      "question": "Consider this C function, where `a` and `b` are 0 or 1:\n\n```c\nint f(int a, int b) {\n    return !(a && b);\n}\n```\n\nWhich of the following can be built using only copies of the gate that `f` describes?",
      "options": ["A half adder", "A $2 \\times 1$ multiplexer", "An XOR gate", "A NOT gate"],
      "answer": ["A", "B", "C", "D"],
      "solution": "`f` is NAND, which is functionally complete, so every combinational circuit can be built from it.\n\n| Circuit | 2-input NAND gates |\n|---|:-:|\n| NOT | 1 |\n| XOR | 4 |\n| $2 \\times 1$ MUX | 4 |\n| Half adder | 5 |"
    },
    {
      "no": 3,
      "type": "NAT",
      "marks": 2,
      "question": "In a 4-bit ripple carry adder built from full adders, each full adder produces its carry in 2.5 ns and its sum in 3 ns after its inputs are ready. All input bits are applied at $t = 0$. The time after which all outputs are stable is ______ ns. (Round off to one decimal place.)\n\n<svg viewBox=\"0 0 340 70\" width=\"340\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#111\" stroke-width=\"2\"><rect x=\"20\" y=\"15\" width=\"55\" height=\"40\"/><rect x=\"105\" y=\"15\" width=\"55\" height=\"40\"/><rect x=\"190\" y=\"15\" width=\"55\" height=\"40\"/><rect x=\"275\" y=\"15\" width=\"55\" height=\"40\"/><path d=\"M105 35H75M190 35H160M275 35H245\"/></g><g font-size=\"14\" text-anchor=\"middle\"><text x=\"47\" y=\"40\">FA3</text><text x=\"132\" y=\"40\">FA2</text><text x=\"217\" y=\"40\">FA1</text><text x=\"302\" y=\"40\">FA0</text></g></svg>",
      "answer": {"min": 10.5, "max": 10.5},
      "solution": "The carry into FA3 is ready after three carry delays: $3 \\times 2.5 = 7.5$ ns. FA3 then needs 3 ns for its sum and 2.5 ns for its carry, so the last output is stable at\n\n$$7.5 + \\max(3, 2.5) = 10.5 \\text{ ns}$$"
    }
  ]
}
```

## Writing JSON safely

- **Double every LaTeX backslash**: `$\\frac{1}{2}$`, `$\\times$`, `$\\neq$`. A single backslash silently turns into another character.
- A new line inside a string is `\n`; a blank line is `\n\n`. A double quote is `\"`.
- In questions, options and solutions everything from `NOTES_FORMAT.md` works: maths, code blocks, tables, SVG. Images go in `tests/images/`, written as `![Caption](../images/file.svg)`.
- For long files, build the object in a script and save it with a JSON library instead of typing escapes by hand.

## Full mocks

65 questions, 100 marks, 180 minutes. Questions 1–10 are General Aptitude (topics `11.xx`: five of 1 mark, then five of 2 marks). Questions 11–65 are Engineering Mathematics and the CS subjects (25 of 1 mark, 30 of 2 marks). Give every question its `topic`; weak topics are worked out from it.

## Check

```
node tools/validate.js tests/topic/digital-logic-03-combinational-circuits.json
```

It must report 0 errors.
