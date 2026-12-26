/**
 * GATE CS 2027: Google Sheets storage.
 *
 * Paste this whole file into Extensions → Apps Script of your GATE sheet. Setup steps: SHEETS_SETUP.md.
 *
 * PIN: Project Settings (gear icon) → Script Properties → Add script property,
 * name PIN, value = your PIN (6 or more characters). Without it nothing is read or written.
 *
 * Tabs (created by the script; do not rename them or their header row):
 *   Attempts   – one row per attempt
 *   Responses  – one row per question of every attempt
 *   NoteStatus – one row per notes page (read / revise later) and per Mistake Book question you edited by hand
 */

var ATTEMPTS = 'Attempts';
var RESPONSES = 'Responses';
var NOTES = 'NoteStatus';
var ATT_HEAD = ['submittedOn', 'id', 'testId', 'title', 'kind', 'subject', 'topic', 'topicCode', 'attemptNo', 'score', 'max', 'accuracy', 'correct', 'wrong', 'skipped', 'total', 'negativeMarks', 'timeSec', 'durationMin', 'autoSubmitted', 'startedAt', 'submittedAt'];
var RES_HEAD = ['submittedOn', 'attemptId', 'testId', 'file', 'no', 'type', 'marks', 'subject', 'topic', 'topicCode', 'selected', 'correctAnswer', 'status', 'marksAwarded', 'markedForReview', 'timeSpentSec'];
var NOTE_HEAD = ['updatedOn', 'path', 'read', 'revise', 'mistake', 'mistakeAt', 'note', 'updatedAt'];
// Kept as plain text, so "1.50", "-3" or "02.03" are not turned into numbers or dates.
var TEXT_COLS = ['id', 'testId', 'title', 'kind', 'subject', 'topic', 'topicCode', 'attemptId', 'file', 'type', 'selected', 'correctAnswer', 'status', 'path', 'mistake', 'note'];

// ===== Sheet helpers =====
function sheet_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.setFrozenRows(1);
    return sh;
  }
  // Older sheet: add missing columns at the end.
  var have = header_(sh);
  var missing = head.filter(function (h) { return have.indexOf(h) < 0; });
  if (missing.length) {
    var need = have.length + missing.length - sh.getMaxColumns();
    if (need > 0) sh.insertColumnsAfter(sh.getMaxColumns(), need);
    sh.getRange(1, have.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
  }
  return sh;
}

function header_(sh) {
  return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
}

function rows_(sh) {
  var v = sh.getDataRange().getValues();
  var head = v.shift().map(String);
  return v.map(function (r) {
    var o = {};
    head.forEach(function (k, i) { o[k] = r[i]; });
    return o;
  });
}

// Writes objects starting at a row. Text columns are formatted as text before the values go in.
function write_(sh, row, list) {
  if (!list.length) return;
  var head = header_(sh);
  var need = row + list.length - 1 - sh.getMaxRows();
  if (need > 0) sh.insertRowsAfter(sh.getMaxRows(), need);
  head.forEach(function (h, i) {
    if (TEXT_COLS.indexOf(h) >= 0) sh.getRange(row, i + 1, list.length, 1).setNumberFormat('@');
  });
  sh.getRange(row, 1, list.length, head.length).setValues(list.map(function (o) {
    return head.map(function (k) { return o[k] == null ? '' : TEXT_COLS.indexOf(k) >= 0 ? String(o[k]) : o[k]; });
  }));
}

function append_(sh, list) { write_(sh, sh.getLastRow() + 1, list); }

function when_(ms) {
  return Utilities.formatDate(new Date(Number(ms) || Date.now()), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
}

function bool_(v) { return v === true || String(v).toLowerCase() === 'true'; }

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function locked_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var r = fn();
    SpreadsheetApp.flush();
    return r;
  } finally {
    lock.releaseLock();
  }
}

// ===== PIN check =====
// After 15 wrong PINs within 15 minutes, all requests are refused for 15 minutes.
function checkPin_(pin) {
  var real = String(PropertiesService.getScriptProperties().getProperty('PIN') || '').trim();
  if (!real) return { ok: false, code: 'no_pin', error: 'No PIN is set in Apps Script yet (Project Settings → Script Properties → PIN).' };
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get('pin_fails') || 0);
  if (fails >= 15) return { ok: false, code: 'locked', error: 'Too many wrong PINs. Try again in 15 minutes.' };
  if (String(pin || '').trim() !== real) {
    cache.put('pin_fails', String(fails + 1), 900);
    return { ok: false, code: 'bad_pin', error: 'Wrong PIN.' };
  }
  return null;
}

// ===== Actions =====
function ping_() {
  return locked_(function () {
    sheet_(ATTEMPTS, ATT_HEAD);
    sheet_(RESPONSES, RES_HEAD);
    sheet_(NOTES, NOTE_HEAD);
    return { ok: true, app: 'gate-cs', sheet: SpreadsheetApp.getActiveSpreadsheet().getName() };
  });
}

// Saves one attempt. The same id is never saved twice, even if the site sends it again.
function save_(a) {
  if (!a || !a.id || !a.testId || !Array.isArray(a.responses) || !a.responses.length) return { ok: false, error: 'Invalid attempt' };
  return locked_(function () {
    var att = sheet_(ATTEMPTS, ATT_HEAD);
    var old = rows_(att);
    var dup = old.filter(function (r) { return String(r.id) === String(a.id); })[0];
    if (dup) return { ok: true, attemptNo: Number(dup.attemptNo), duplicate: true };

    var on = when_(a.submittedAt);
    // Responses go first and the attempt row last, so an attempt row always has its responses.
    // If an earlier try stopped in between, its responses are already there and are not added again.
    var res = sheet_(RESPONSES, RES_HEAD);
    var there = rows_(res).some(function (r) { return String(r.attemptId) === String(a.id); });
    if (!there) {
      append_(res, a.responses.map(function (r) {
        var o = {};
        RES_HEAD.forEach(function (k) { o[k] = r[k]; });
        o.submittedOn = on; o.attemptId = a.id; o.testId = a.testId;
        return o;
      }));
    }
    var rec = {};
    ATT_HEAD.forEach(function (k) { rec[k] = a[k]; });
    rec.submittedOn = on;
    rec.attemptNo = old.filter(function (r) { return String(r.testId) === String(a.testId); }).length + 1;
    append_(att, [rec]);
    return { ok: true, attemptNo: rec.attemptNo };
  });
}

// Saves read / revise marks, and Mistake Book notes and moves. An older change never replaces a newer one.
function marks_(list) {
  if (!Array.isArray(list)) return { ok: false, error: 'Invalid list' };
  return locked_(function () {
    var sh = sheet_(NOTES, NOTE_HEAD);
    var at = {};
    rows_(sh).forEach(function (r, i) { at[String(r.path)] = { row: i + 2, t: Number(r.updatedAt) || 0 }; });
    var add = {};
    list.forEach(function (m) {
      if (!m || !m.path) return;
      var rec = { updatedOn: when_(m.updatedAt), path: String(m.path), read: !!m.read, revise: !!m.revise, mistake: m.mistake || '', mistakeAt: Number(m.mistakeAt) || '', note: String(m.note || '').slice(0, 5000), updatedAt: Number(m.updatedAt) || Date.now() };
      var old = at[rec.path];
      if (!old) add[rec.path] = rec;
      else if (rec.updatedAt >= old.t) write_(sh, old.row, [rec]);
    });
    append_(sh, Object.keys(add).map(function (k) { return add[k]; }));
    return { ok: true };
  });
}

// Everything the site shows. Attempts the device already has ("have") come back only as id and number.
function load_(have) {
  return locked_(function () {
    var known = {}, fresh = {}, ids = [], attempts = [];
    (Array.isArray(have) ? have : []).forEach(function (id) { known[id] = 1; });
    rows_(sheet_(ATTEMPTS, ATT_HEAD)).forEach(function (r) {
      var id = String(r.id);
      if (!id) return;
      ids.push([id, Number(r.attemptNo) || 1]);
      if (known[id]) return;
      var a = {
        id: id, testId: String(r.testId), title: String(r.title), kind: String(r.kind), score: Number(r.score), max: Number(r.max),
        correct: Number(r.correct), wrong: Number(r.wrong), skipped: Number(r.skipped), timeSec: Number(r.timeSec), durationMin: Number(r.durationMin) || 0,
        autoSubmitted: bool_(r.autoSubmitted), startedAt: Number(r.startedAt), submittedAt: Number(r.submittedAt), responses: []
      };
      fresh[id] = a;
      attempts.push(a);
    });
    if (attempts.length) {
      rows_(sheet_(RESPONSES, RES_HEAD)).forEach(function (r) {
        var a = fresh[String(r.attemptId)];
        if (a) a.responses.push({
          file: String(r.file), no: Number(r.no), type: String(r.type), marks: Number(r.marks), topicCode: String(r.topicCode),
          selected: String(r.selected), correctAnswer: String(r.correctAnswer), status: String(r.status), marksAwarded: Number(r.marksAwarded) || 0,
          markedForReview: bool_(r.markedForReview), timeSpentSec: Number(r.timeSpentSec) || 0
        });
      });
    }
    var marks = rows_(sheet_(NOTES, NOTE_HEAD)).filter(function (r) { return String(r.path); }).map(function (r) {
      return { path: String(r.path), read: bool_(r.read), revise: bool_(r.revise), mistake: String(r.mistake || ''), mistakeAt: Number(r.mistakeAt) || 0, note: String(r.note || ''), updatedAt: Number(r.updatedAt) || 0 };
    });
    return { ok: true, ids: ids, attempts: attempts, marks: marks };
  });
}

// Requests come only as POST, so the PIN never appears in a web address.
function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents);
    var bad = checkPin_(b.pin);
    if (bad) return json_(bad);
    if (b.action === 'ping') return json_(ping_());
    if (b.action === 'save') return json_(save_(b.attempt));
    if (b.action === 'marks') return json_(marks_(b.marks));
    if (b.action === 'load') return json_(load_(b.have));
    return json_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: false, code: 'use_post', error: 'This web app only answers the GATE CS 2027 site.' });
}
