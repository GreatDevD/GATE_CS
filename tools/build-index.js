#!/usr/bin/env node
// Lists every note and test in index.json. The deploy workflow runs this; run it by hand only to preview locally.
// index.json is git-ignored on purpose: never commit it.
const fs = require('fs'), path = require('path');
const C = require('../assets/core.js');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const walk = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]) : [];
const files = ['notes', 'quick', 'tests'].flatMap(walk).filter(f => /\.(md|json)$/.test(f)).sort();
const tests = {};
for (const f of files.filter(f => f.endsWith('.json'))) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')), mock = f.startsWith('tests/mock/');
    const q = j.questions.map(r => C.normQuestion(r, j.topic).q).filter(Boolean), marks = q.reduce((s, x) => s + x.marks, 0);
    tests[f] = { n: q.length, marks, dur: j.durationMinutes > 0 ? j.durationMinutes : mock ? 180 : Math.max(5, Math.round(marks * 1.8)) };
  } catch (e) { console.warn('Skipped details of ' + f + ': ' + e.message); }
}
fs.writeFileSync(path.join(ROOT, 'index.json'), JSON.stringify({ files, tests }));
console.log(`index.json: ${files.length} files`);
