#!/usr/bin/env node
// Checks notes, quick revision pages and tests. No installation needed (Node 18+).
//   node tools/validate.js                      check everything
//   node tools/validate.js "tests/topic/x.json" check only these files
const fs = require('fs'), path = require('path');
const C = require('../assets/core.js'), katex = require('../assets/vendor/katex/katex.min.js');
const ROOT = path.join(__dirname, '..');
const syl = C.parseSyllabus(fs.readFileSync(path.join(ROOT, 'SYLLABUS.md'), 'utf8'));
let errors = 0, warnings = 0;
const gh = !!process.env.GITHUB_ACTIONS;
const say = (lvl, f, m) => { lvl === 'error' ? errors++ : warnings++; console.log(gh ? `::${lvl} file=${f}::${m.replace(/\r?\n/g, ' ')}` : `${lvl.toUpperCase()}  ${f}: ${m}`); };
const error = (f, m) => say('error', f, m), warn = (f, m) => say('warning', f, m);
const walk = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]) : [];

// Markdown shared by notes, questions, options and solutions
function checkMd(f, where, text) {
  const at = where ? where + ': ' : '';
  if (/[\u0900-\u097F]/.test(text)) error(f, at + 'site content must be in English (Devanagari text found)');
  if ((text.match(/^[ \t>]*(?:[-*+] |\d+[.)] )?[ \t]*(```|~~~)/gm) || []).length % 2) error(f, at + 'a code block is not closed');
  const { text: rest, parts } = C.splitMath(text);
  for (const p of parts) {
    if (p.kind === 'math') { try { katex.renderToString(p.src, { displayMode: p.display, throwOnError: true, strict: 'ignore' }); } catch (e) { error(f, `${at}LaTeX error in "${p.src.slice(0, 60)}": ${e.message.replace('KaTeX parse error: ', '')}`); } }
    else {
      const s = p.src;
      if (!/<svg[^>]*\sviewBox=/.test(s)) error(f, at + 'inline SVG needs a viewBox');
      if (/<(script|style|foreignObject|use|a|image)\b/i.test(s)) error(f, at + 'inline SVG must not use <script>, <style>, <foreignObject>, <use>, <a> or <image>');
      if (/\$[^$]+\$/.test(s)) warn(f, at + 'LaTeX does not render inside SVG text');
      checkTags(f, at, s);
    }
  }
  const plain = rest.replace(/^[ \t>]*(```|~~~)[\s\S]*?^[ \t>]*\1/gm, '').replace(/`+[^`]*`+/g, '').replace(/\\\$/g, '');
  if (/\$\$/.test(plain)) error(f, at + 'a $$ block is not closed');
  else if (/\$[^\s\d][^$\n]*\\[a-zA-Z]/.test(plain) || /(?<![$\\])\\(frac|le|ge|lt|times|sum|log|theta|Theta|Omega|cup|cap|to|in|cdot|sqrt)\b/.test(plain)) error(f, at + 'LaTeX found outside $…$');
  for (const m of plain.matchAll(/!\[([^\]]*)\]\(\s*<?([^)>]+?)>?(?:\s+"[^"]*")?\s*\)/g)) {
    if (!m[1].trim()) warn(f, at + 'image without a caption');
    if (/^https?:/i.test(m[2])) { warn(f, at + 'image is loaded from another site: ' + m[2]); continue; }
    if (!fs.existsSync(path.join(ROOT, path.dirname(f), decodeURIComponent(m[2])))) error(f, at + 'image not found: ' + m[2]);
  }
}
function checkTags(f, at, s) { // every SVG tag is closed
  const st = [];
  for (const m of s.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-zA-Z][\w:-]*)(?:"[^"]*"|'[^']*'|[^>"'])*?(\/?)>/g)) {
    if (m[3]) continue; if (!m[1]) st.push(m[2]); else if (st.pop() !== m[2]) return error(f, `${at}SVG tag </${m[2]}> does not match`);
  }
  if (st.length) error(f, `${at}SVG tag <${st.pop()}> is not closed`);
}

function checkPage(f) {
  if (/(^|\/)images\//.test(f)) return error(f, 'only images belong in an images folder');
  const p = C.pageInfo(f);
  if (!p) return error(f, 'path must be ' + f.split('/')[0] + '/<NN Subject>/<NN Topic>.md');
  const t = C.findTopic(syl, p.code);
  if (!t) return error(f, `topic ${p.code} is not in SYLLABUS.md`);
  if (p.subject !== t.subject.name || p.topic !== t.name) error(f, `names must match SYLLABUS.md: "${p.root}/${t.subject.no} ${t.subject.name}/${t.no} ${t.name}.md"`);
  const raw = fs.readFileSync(path.join(ROOT, f), 'utf8'), { meta, body } = C.frontMatter(raw);
  if (/^---/.test(raw) && body === raw) error(f, 'front matter is not closed with ---');
  for (const k of Object.keys(meta)) if (k !== 'title') warn(f, `front matter field "${k}" is not used`);
  if (body.trim().length < 200) error(f, 'the page is almost empty');
  if (!/^## /m.test(body)) warn(f, 'no "## " sections');
  checkMd(f, '', body);
}

function checkTest(f) {
  const info = C.testInfo(f, syl);
  if (!info) return error(f, 'name must be tests/topic/<subject-slug>-<NN>[-words][-set-<N>].json (lower case) or tests/mock/mock-<NN>.json');
  let j; try { j = JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch (e) { return error(f, 'not valid JSON: ' + e.message); }
  if (!j || !Array.isArray(j.questions) || !j.questions.length) return error(f, '"questions" is missing or empty');
  const known = ['title', 'topic', 'durationMinutes', 'instructions', 'questions'];
  for (const k of Object.keys(j)) if (!known.includes(k)) warn(f, `unknown field "${k}"`);
  if (typeof j.title !== 'string' || !j.title.trim()) error(f, '"title" is missing');
  if (j.durationMinutes !== undefined && !(j.durationMinutes > 0)) error(f, '"durationMinutes" must be a positive number');
  if (info.kind === 'topic') {
    if (!C.findTopic(syl, info.code)) error(f, `topic ${info.code} is not in SYLLABUS.md`);
    if (j.topic !== info.code) error(f, `"topic" must be "${info.code}" to match the file name`);
  } else if (j.topic) error(f, 'a mock has no top-level "topic"; set it on every question');
  if (j.instructions) checkMd(f, 'instructions', j.instructions);
  const seen = new Set(), qs = [];
  j.questions.forEach((r, i) => {
    const at = 'Q' + (r && r.no || `(item ${i + 1})`), { q, errs } = C.normQuestion(r, j.topic);
    errs.forEach(e => error(f, at + ': ' + e));
    if (!r || typeof r !== 'object') return;
    if (seen.has(r.no)) error(f, at + ': number is used twice'); seen.add(r.no);
    for (const k of Object.keys(r)) if (!['no', 'type', 'marks', 'topic', 'question', 'options', 'answer', 'solution', 'source'].includes(k)) warn(f, `${at}: unknown field "${k}"`);
    if (typeof r.solution !== 'string' || r.solution.trim().length < 15) error(f, at + ': "solution" is missing or too short');
    if (r.topic && !C.findTopic(syl, r.topic)) error(f, `${at}: topic ${r.topic} is not in SYLLABUS.md`);
    if (r.type === 'MCQ' && /^(all|none) of (the )?above|both [a-d] and [a-d]/im.test((r.options || []).join('\n'))) warn(f, at + ': avoid "All/None of the above" options');
    const texts = [['question', r.question], ['solution', r.solution], ...(Array.isArray(r.options) ? r.options : []).map((o, k) => ['option ' + 'ABCD'[k], o])];
    for (const [n, t] of texts) if (typeof t === 'string') {
      if (/[\u0000-\u0008\u000b-\u001f]/.test(t) || (/\t/.test(t) && /\t(imes|heta|ext|o\b|an|au|riangle|op)/.test(t))) error(f, `${at} ${n}: a LaTeX backslash is not doubled. Write \\\\frac, \\\\times, \\\\beta in JSON`);
      for (const m of C.splitMath(t).parts) if (m.kind === 'math' && /\n(eq|e|u|ot|otin|abla|leq|geq|mid|i|ewline)\b/.test(m.src)) error(f, `${at} ${n}: a LaTeX backslash is not doubled. Write \\\\neq, \\\\nu in JSON`);
      if (/\$[^$\n]*\n(eq|e|u|ot|otin|abla|leq|geq|mid|i)\b[^$\n]*\$/.test(t)) error(f, `${at} ${n}: a LaTeX backslash is not doubled. Write \\\\neq, \\\\nu in JSON`);
      checkMd(f, at + ' ' + n, t);
    }
    if (q) qs.push(q);
  });
  if (info.kind === 'mock') {
    const ga = qs.filter(q => q.topic.startsWith('11.')), m = l => l.reduce((s, q) => s + q.marks, 0), one = l => l.filter(q => q.marks === 1).length;
    if (qs.length !== 65 || m(qs) !== 100) error(f, `a full mock has 65 questions and 100 marks (found ${qs.length} and ${m(qs)})`);
    if (ga.length !== 10 || one(ga) !== 5) error(f, `General Aptitude must be 5 × 1 mark + 5 × 2 marks (found ${one(ga)} + ${ga.length - one(ga)})`);
    if (j.durationMinutes !== undefined && j.durationMinutes !== 180) error(f, 'a full mock lasts 180 minutes');
    const first = qs.findIndex(q => !q.topic.startsWith('11.')); if (first >= 0 && qs.slice(first).some(q => q.topic.startsWith('11.'))) error(f, 'put all General Aptitude questions first');
  }
}

let list = process.argv.slice(2).map(f => path.relative(ROOT, path.resolve(f)).split(path.sep).join('/'));
const all = ['notes', 'quick', 'tests'].flatMap(walk).filter(f => !/\/\.gitkeep$/.test(f));
for (const f of list) if (!all.includes(f)) error(f, 'file not found in notes/, quick/ or tests/');
if (!list.length) {
  list = all;
  if (syl.length !== 11 || syl.some(s => !s.slug || !s.topics.length)) error('SYLLABUS.md', 'headings or tables are damaged');
}
const codes = {};
for (const f of all) { const p = C.pageInfo(f); if (p) { const k = p.root + p.code; if (codes[k] && (list.includes(f) || list.includes(codes[k]))) error(f, 'same topic number as ' + codes[k]); codes[k] = f; } }
let n = 0;
for (const f of list.filter(f => all.includes(f))) {
  n++;
  if (/^(notes|quick)\/.*\.md$/.test(f)) checkPage(f);
  else if (/^tests\/.*\.json$/.test(f)) checkTest(f);
  else if (/\/images\/[^/]+\.(svg|png|jpe?g|webp|gif)$/i.test(f)) { if (/\.svg$/i.test(f)) checkTags(f, '', fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>/g, '')); }
  else error(f, 'unexpected file: notes are .md, tests are .json, images go in an images/ folder');
}
console.log(`${n} file(s) checked: ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors ? 1 : 0);
