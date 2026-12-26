# Repo rules: GATE CS 2027 website

Static study site for GATE CS 2027, served by GitHub Pages from `main`: https://greatdevd.github.io/GATE_CS/
Site content is in **English**. Replies to the owner are in Hinglish.

## Two kinds of chats

**Content chats** (notes, quick revision, tests) may add or edit only:

| What | Path | Format |
|---|---|---|
| Notes | `notes/<NN Subject>/<NN Topic>.md` | `NOTES_FORMAT.md` |
| Quick revision | `quick/<NN Subject>/<NN Topic>.md` | `NOTES_FORMAT.md` |
| Topic test | `tests/topic/<subject-slug>-<NN>-<topic-words>.json` | `FORMAT.md` |
| Full mock | `tests/mock/mock-<NN>.json` | `FORMAT.md` |
| Images | `notes/images/`, `quick/images/`, `tests/images/` | SVG preferred |

New files appear on the site by themselves after the push (about a minute). Content chats never touch `index.html`, `assets/`, `tools/`, `.github/`, `config.json`, `google-apps-script/`, `SYLLABUS.md` or the format files.

**The website chat** looks after everything else, and does not write notes or tests.

## Before you write content

1. Take the subject number, topic number and exact names from `SYLLABUS.md`. It is the official 2027 syllabus, which was revised. Do not add topics from memory or older syllabi.
2. Read `NOTES_FORMAT.md` or `FORMAT.md`.
3. Solve every question yourself before you set its answer. Mark a question as a PYQ (`source`) only if it really is one; never invent a year.

## Never

- Rename, renumber or move an existing note or test, or change a question's `no`. Reading status, attempts and the Mistake Book are stored by path and question number.
- Change a topic code or name in `SYLLABUS.md`.
- Commit `index.json` (it is built during deployment), tokens, passwords or the PIN.
- Force push, or push to `GreatDevD/uppcs_mock`.

## Check and push

```
node tools/validate.js                 # must report 0 errors for your files
git pull --rebase origin main
git add <your files>
git commit -m "Add notes: 02.03 Combinational Circuits"
git push origin main
```

If the push is rejected because another chat pushed first, pull with `--rebase` again and push again.

## For the website chat

- No build step and no framework. `index.html` loads:
  - `assets/core.js`: syllabus parsing, file-name rules, question format, scoring, maths splitting. Shared with `tools/`, so a rule is changed in one place.
  - `assets/calc.js`: calculator logic. `assets/app.js`: all screens. `assets/app.css`: design. `assets/vendor/`: marked, DOMPurify, KaTeX, highlight.js (do not edit).
- After changing anything in `assets/`, raise the `?v=` numbers in `index.html`, or browsers may keep the old file.
- `.github/workflows/deploy.yml` validates, builds `index.json` and publishes. If `index.json` is missing (Pages set to "Deploy from a branch"), the site asks the GitHub API for the file list.
- Scoring: MCQ wrong = −1/3 or −2/3 of a mark by marks; MSQ exact match only, no negative; NAT inside `[min, max]`, no negative. Marks are added in thirds to avoid rounding errors.
- **Progress is saved in the owner's Google Sheet** through `google-apps-script/Code.gs`; the web app URL is in `config.json` (setup: `SHEETS_SETUP.md`). Requests are POSTs with the PIN in the body. The PIN lives only in Apps Script properties and the browser: never in the repo or a chat.
  - Never rename or reorder the sheet's tabs or columns. New columns go at the end, in both `Code.gs` and `toSheet` / `fromSheet` in `assets/app.js`. After a change to `Code.gs` the owner must paste it and deploy a new version.
  - The sheet is the main copy. The browser holds a copy plus what is unsent. An attempt has one id and the script refuses a second row with the same id.
  - The Mistake Book is worked out from the responses (wrong opens a question, correct fixes it). Manual moves and notes are in NoteStatus, with `path` = `<test file>#<question no>`.
- Every localStorage key starts with `gate_`, because the owner's other sites share the same `github.io` storage. Keys: `gate_attempts`, `gate_marks`, `gate_pending` (unsent attempt ids), `gate_dirty` (unsent marks), `gate_live` (running test), `gate_pin`, `gate_last`, `gate_open`, `gate_files`. Do not rename them.
- A test named `…-sample.json` is shown as "Sample test". It exists only to check the site.
- Preview: `node tools/build-index.js && python3 -m http.server`, then open http://localhost:8000. Check one MCQ, MSQ and NAT, the scoring, maths, and a 360 px wide screen before pushing. Do not leave sample notes or tests in the repo.
