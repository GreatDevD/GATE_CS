// Shared logic: syllabus parsing, file names, question format, scoring, Markdown/maths splitting.
// Used by the site (window.GateCore) and by tools/*.js (require). No DOM code here.
(function (root, make) {
  const m = make();
  if (typeof module === 'object' && module.exports) module.exports = m; else root.GateCore = m;
})(globalThis, function () {
  const LET = 'ABCD';
  const TYPES = ['MCQ', 'MSQ', 'NAT'];

  // ----- SYLLABUS.md → [{no, name, slug, short, topics:[{code, no, name, scope}]}] -----
  function parseSyllabus(md) {
    const out = []; let s = null;
    for (const l of md.split(/\r?\n/)) {
      let m;
      if ((m = l.match(/^## (\d\d) (.+?)\s*$/))) { s = { no: m[1], name: m[2], slug: '', short: m[1], topics: [] }; out.push(s); }
      else if (/^## /.test(l)) s = null;
      else if (s && (m = l.match(/^Test slug: `([a-z0-9-]+)` · Short name: `([^`]+)`/))) { s.slug = m[1]; s.short = m[2]; }
      else if (s && (m = l.match(/^\|\s*(\d\d)\.(\d\d)\s*\|\s*(.+?)\s*\|\s*(.*?)\s*\|\s*$/)) && m[1] === s.no)
        s.topics.push({ code: m[1] + '.' + m[2], no: m[2], name: m[3], scope: m[4], subject: s });
    }
    return out;
  }
  const findTopic = (syl, code) => { for (const s of syl) for (const t of s.topics) if (t.code === code) return t; return null; };

  // ----- File names -----
  // notes|quick/<NN Subject>/<NN Topic>.md
  function pageInfo(path) {
    const m = path.match(/^(notes|quick)\/(\d\d) ([^/]+)\/(\d\d) ([^/]+)\.md$/);
    return m ? { root: m[1], code: m[2] + '.' + m[4], subject: m[3], topic: m[5] } : null;
  }
  // tests/topic/<subject-slug>-<NN>[-words][-set-N].json, tests/mock/mock-<NN>.json
  function testInfo(path, syl) {
    let m = path.match(/^tests\/mock\/mock-(\d\d)\.json$/);
    if (m) return { kind: 'mock', num: +m[1], code: null, name: 'Full Mock ' + (+m[1]) };
    m = path.match(/^tests\/topic\/([^/]+)\.json$/);
    if (!m) return null;
    const s = syl.filter(x => x.slug && m[1].startsWith(x.slug + '-')).sort((a, b) => b.slug.length - a.slug.length)[0];
    const r = s && m[1].slice(s.slug.length + 1).match(/^(\d\d)((?:-[a-z0-9]+)*)$/);
    if (!r) return null;
    const set = (r[2].match(/-set-(\d+)$/) || [])[1], code = s.no + '.' + r[1], t = findTopic(syl, code);
    return { kind: 'topic', num: +(set || 1), code, set: +(set || 1), name: /-sample$/.test(r[2]) ? 'Sample test' : (t ? t.name : code) + (set ? ' · Set ' + (+set) : '') };
  }

  // ----- Questions -----
  const isNum = x => typeof x === 'number' && Number.isFinite(x);
  // Returns {q, errs}. q is null when the question cannot be used.
  function normQuestion(r, defTopic) {
    const errs = [];
    if (!r || typeof r !== 'object' || Array.isArray(r)) return { q: null, errs: ['question is not an object'] };
    const type = r.type, str = k => typeof r[k] === 'string' && r[k].trim() !== '';
    if (!Number.isInteger(r.no) || r.no < 1) errs.push('"no" must be a positive whole number');
    if (!TYPES.includes(type)) errs.push('"type" must be "MCQ", "MSQ" or "NAT"');
    if (r.marks !== 1 && r.marks !== 2) errs.push('"marks" must be 1 or 2');
    if (!str('question')) errs.push('"question" is missing');
    let ans = null;
    if (type === 'MCQ' || type === 'MSQ') {
      if (!Array.isArray(r.options) || r.options.length !== 4 || r.options.some(o => typeof o !== 'string' || !o.trim())) errs.push('"options" must be exactly 4 non-empty strings');
      else if (new Set(r.options.map(o => o.trim())).size !== 4) errs.push('two options are identical');
    }
    if (type === 'MCQ') { if (typeof r.answer === 'string' && /^[ABCD]$/.test(r.answer)) ans = r.answer; else errs.push('MCQ "answer" must be "A", "B", "C" or "D"'); }
    if (type === 'MSQ') {
      if (Array.isArray(r.answer) && r.answer.length && r.answer.every(a => typeof a === 'string' && /^[ABCD]$/.test(a)) && new Set(r.answer).size === r.answer.length) ans = [...r.answer].sort();
      else errs.push('MSQ "answer" must be a list of letters, e.g. ["A", "C"]');
    }
    if (type === 'NAT') {
      const a = r.answer;
      if (a && isNum(a.min) && isNum(a.max) && a.min <= a.max) ans = { min: a.min, max: a.max }; else errs.push('NAT "answer" must be {"min": number, "max": number} with min ≤ max');
      if (r.options !== undefined) errs.push('NAT must not have "options"');
    }
    const topic = r.topic || defTopic;
    if (!/^\d\d\.\d\d$/.test(topic || '')) errs.push('"topic" must be a syllabus code such as "02.03"');
    if (errs.length) return { q: null, errs };
    return { q: { no: r.no, type, marks: r.marks, topic, question: r.question, options: type === 'NAT' ? null : r.options, ans, solution: str('solution') ? r.solution : '', source: str('source') ? r.source : '' }, errs };
  }

  // A typed NAT answer → number, or null when it is not a complete number.
  function parseNat(s) {
    s = String(s == null ? '' : s).trim().replace(/[\u2212\u2013]/g, '-');
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : null;
  }
  function answered(q, a) {
    if (a == null) return false;
    return q.type === 'NAT' ? parseNat(a) !== null : q.type === 'MSQ' ? Array.isArray(a) && a.length > 0 : true;
  }
  // Marks are counted in thirds so that -1/3 and -2/3 add up exactly.
  function grade(q, a) {
    if (!answered(q, a)) return { st: 'skipped', m3: 0 };
    let ok;
    if (q.type === 'MCQ') ok = a === q.ans;
    else if (q.type === 'MSQ') ok = [...a].sort().join() === q.ans.join();
    else { const v = parseNat(a); ok = v >= q.ans.min - 1e-9 && v <= q.ans.max + 1e-9; }
    return ok ? { st: 'correct', m3: q.marks * 3 } : { st: 'wrong', m3: q.type === 'MCQ' ? -q.marks : 0 };
  }
  const ansText = q => q.type === 'NAT' ? (q.ans.min === q.ans.max ? String(q.ans.min) : q.ans.min + ' to ' + q.ans.max) : [].concat(q.ans).join(', ');

  // ----- Markdown: take maths and inline SVG out before the Markdown parser sees them -----
  const TOK = new RegExp([
    '(^|\\n)([ \\t>]*(?:[-*+] |\\d+[.)] )?[ \\t]*)(`{3,}|~{3,})[^\\n]*(?:\\n[\\s\\S]*?)??(?:\\n[ \\t>]*\\3[`~]*[ \\t]*(?=\\n|$)|$(?![\\s\\S]))', // 1-3 fenced code
    '(`+)(?!`)[\\s\\S]*?[^`]\\4(?!`)',                // 4 inline code
    '(<svg\\b[\\s\\S]*?<\\/svg>)',                    // 5 inline SVG
    '\\\\\\$',                                          // escaped dollar
    '\\$\\$([\\s\\S]+?)\\$\\$', '\\\\\\[([\\s\\S]+?)\\\\\\]',   // 6, 7 display maths
    '\\\\\\(([\\s\\S]+?)\\\\\\)',                        // 8 inline maths
    '\\$(?![\\s$])((?:\\\\[^\\n]|[^$\\\\\\n])*?[^\\s$\\\\]|(?:\\\\[^\\n]|[^$\\\\\\n])*?\\\\[^\\n])\\$(?!\\d)' // 9 inline maths
  ].join('|'), 'gi');
  function splitMath(md) {
    const parts = [];
    const text = md.replace(TOK, (all, a, b, c, d, svg, d1, d2, i1, i2) => {
      if (c !== undefined || d !== undefined) return all;
      if (svg === undefined && d1 === undefined && d2 === undefined && i1 === undefined && i2 === undefined) return all;
      const p = svg !== undefined ? { kind: 'svg', src: svg } : { kind: 'math', display: d1 !== undefined || d2 !== undefined, src: (d1 ?? d2 ?? i1 ?? i2).replace(/\n[ \t]*>[ \t]?/g, '\n').trim() };
      parts.push(p);
      return '\uE000' + (parts.length - 1) + '\uE001';
    });
    return { text, parts };
  }
  function frontMatter(text) {
    const meta = {}; text = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    const m = text.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
    if (m) { m[1].split('\n').forEach(l => { const k = l.match(/^\s*([\w-]+)\s*:\s*(.*)$/); if (k) meta[k[1].toLowerCase()] = k[2].trim().replace(/^"(.*)"$/, '$1'); }); text = text.slice(m[0].length); }
    return { meta, body: text };
  }
  return { LET, TYPES, parseSyllabus, findTopic, pageInfo, testInfo, normQuestion, parseNat, answered, grade, ansText, splitMath, frontMatter };
});
