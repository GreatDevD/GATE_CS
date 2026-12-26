# Notes and quick revision format

One Markdown file per syllabus topic.

```
notes/02 Digital Logic/03 Combinational Circuits.md     full concept notes
quick/02 Digital Logic/03 Combinational Circuits.md     short revision page of the same topic
```

- Copy the numbers and names **exactly** from `SYLLABUS.md` (topic `02.03` → folder `02 Digital Logic`, file `03 Combinational Circuits.md`).
- The site links a topic's notes, quick revision page and tests to each other by the topic number. No links are needed.
- Write in English. Do not rename a file after it is pushed.

## What goes in

**Notes**: build the concept from zero, then a worked example, then how GATE asks it. Suggested sections: the idea, details with tables and diagrams, worked examples, common mistakes, PYQ patterns, summary.

**Quick revision**: readable in 3–5 minutes. Only formulas, facts, comparison tables and traps.

## Page layout

````markdown
---
title: Combinational Circuits
---

One or two lines that say what this topic is about.

## Multiplexer

A $2^n \times 1$ MUX has $n$ select lines. For a 4×1 MUX:

$$
Y = \bar{S_1}\bar{S_0}I_0 + \bar{S_1}S_0I_1 + S_1\bar{S_0}I_2 + S_1S_0I_3
$$

| $S_1$ | $S_0$ | $Y$ |
|:-:|:-:|:-:|
| 0 | 0 | $I_0$ |
| 0 | 1 | $I_1$ |

```c
int mux2(int s, int a, int b) { return s ? b : a; }
```

<svg viewBox="0 0 220 90" width="220" xmlns="http://www.w3.org/2000/svg">
  <path d="M70 10 L130 25 L130 65 L70 80 Z" fill="none" stroke="#111" stroke-width="2"/>
  <text x="88" y="50" font-size="14">MUX</text>
</svg>

> [!IMPORTANT]
> How GATE asks this.

> [!WARNING]
> A trap that costs marks.

> [!TIP]
> A memory trick.

> [!NOTE]
> A side note.
````

- `title` is optional; without it the topic name is the heading. Do not add a `# ` heading. Start sections with `## `.
- **Maths**: `$…$` inline, `$$…$$` on its own lines. Write a plain dollar as `\$`. Inside a table, write `\mid` or `\lvert x \rvert` rather than `|` if a cell looks broken. The renderer is KaTeX.
- **Code**: name the language after the backticks (`c`, `cpp`, `sql`, `python`, `x86asm`, or `text`).
- **Images**: save in `notes/images/` or `quick/images/` and write `![Caption](../images/file.svg)`.
- **SVG** may also be pasted into the page as above. Always give a `viewBox`; use dark lines, because diagrams sit on a white background in both themes. Not allowed inside: `<style>`, `<script>`, `<use>`, `<foreignObject>`, `<image>`, `<a>`. LaTeX does not work inside SVG text.

## Check

```
node tools/validate.js "notes/02 Digital Logic/03 Combinational Circuits.md"
```

It must report 0 errors.
