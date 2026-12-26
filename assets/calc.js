// Scientific calculator logic (same key set as the GATE on-screen calculator). No DOM, no eval.
(function (root, make) {
  const m = make();
  if (typeof module === 'object' && module.exports) module.exports = m; else root.GateCalc = m;
})(globalThis, function () {
  const PREC = { '+': 1, '−': 1, '×': 2, '÷': 2, mod: 2, '^': 3, 'yroot': 3, 'logy': 3 };
  const RIGHT = { '^': 1 };
  const BIN = {
    '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => b === 0 ? NaN : a / b, mod: (a, b) => b === 0 ? NaN : a % b,
    '^': (a, b) => Math.pow(a, b), logy: (a, b) => Math.log(a) / Math.log(b),
    yroot: (a, b) => a < 0 && Math.abs(b % 2) === 1 ? -Math.pow(-a, 1 / b) : Math.pow(a, 1 / b)
  };
  const snap = x => Math.abs(x) < 1e-14 ? 0 : x;
  function fact(n) { if (n < 0 || n > 170 || Math.floor(n) !== n) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
  const tan = r => Math.abs(Math.cos(r)) < 1e-14 ? NaN : snap(Math.tan(r));
  // Unary keys: f(value, toRadians, fromRadians)
  const UN = {
    sin: (x, r) => snap(Math.sin(r(x))), cos: (x, r) => snap(Math.cos(r(x))), tan: (x, r) => tan(r(x)),
    asin: (x, r, d) => d(Math.asin(x)), acos: (x, r, d) => d(Math.acos(x)), atan: (x, r, d) => d(Math.atan(x)),
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
    ln: x => x <= 0 ? NaN : Math.log(x), log: x => x <= 0 ? NaN : Math.log10(x), log2: x => x <= 0 ? NaN : Math.log2(x),
    exp: Math.exp, pow10: x => Math.pow(10, x), sqrt: Math.sqrt, cbrt: Math.cbrt, sq: x => x * x, cube: x => x * x * x,
    inv: x => x === 0 ? NaN : 1 / x, fact, abs: Math.abs, pct: x => x / 100
  };
  const fmt = x => String(+x.toPrecision(12));
  function evaluate(tokens) { // numbers, operators and brackets → value
    const v = [], o = [];
    const top = () => { const b = v.pop(), a = v.pop(); v.push(BIN[o.pop()](a, b)); };
    for (const t of tokens) {
      if (typeof t === 'number') v.push(t);
      else if (t === '(') o.push(t);
      else if (t === ')') { while (o.length && o[o.length - 1] !== '(') top(); o.pop(); }
      else { while (o.length && o[o.length - 1] !== '(' && (PREC[o[o.length - 1]] > PREC[t] || (PREC[o[o.length - 1]] === PREC[t] && !RIGHT[t]))) top(); o.push(t); }
    }
    while (o.length) { if (o[o.length - 1] === '(') o.pop(); else top(); }
    return v.pop();
  }
  class Calc {
    constructor() { this.mem = 0; this.deg = true; this.clear(); }
    clear() { this.tok = []; this.cur = '0'; this.val = 0; this.typing = false; this.has = false; this.done = false; this.err = false; this.line = ''; }
    set(x) { if (typeof x !== 'number' || !Number.isFinite(x)) { this.clear(); this.err = true; this.cur = 'Error'; return; } this.val = x; this.cur = fmt(x); this.typing = false; this.has = true; }
    get value() { return this.typing ? Number(this.cur) || 0 : this.val; }
    get expr() { return this.line || this.tok.map(t => typeof t === 'number' ? fmt(t) : t === 'logy' ? 'log base' : t).join(' '); }
    get depth() { return this.tok.reduce((d, t) => d + (t === '(' ? 1 : t === ')' ? -1 : 0), 0); }
    press(k) {
      if (this.err && k !== 'C') this.clear();
      const last = this.tok[this.tok.length - 1];
      if (/^[0-9.]$/.test(k) || k === 'pi' || k === 'e') {
        if (this.done || last === ')') { this.tok = []; this.done = false; }
        this.line = '';
        if (k === 'pi') return this.set(Math.PI);
        if (k === 'e') return this.set(Math.E);
        if (!this.typing) { this.cur = '0'; this.typing = true; this.has = true; }
        if (/e[+-]\d*$/.test(this.cur)) { if (k !== '.') this.cur = this.cur.replace(/(e[+-])0?(\d*)$/, (m, a, b) => a + (b + k).slice(0, 3)); return; }
        if (k === '.') { if (!this.cur.includes('.')) this.cur += '.'; return; }
        if (this.cur.replace(/[-.]/g, '').length >= 16) return;
        this.cur = this.cur === '0' ? k : this.cur === '-0' ? '-' + k : this.cur + k; return;
      }
      if (k === 'EXP') { if (!/e/.test(this.cur)) { if (!this.typing && !this.has) this.cur = '1'; this.cur += 'e+0'; this.typing = true; this.has = true; this.done = false; this.line = ''; } return; }
      if (k === 'neg') {
        if (this.typing) { if (/e[+-]/.test(this.cur)) this.cur = this.cur.replace(/e([+-])/, (m, s) => 'e' + (s === '+' ? '-' : '+')); else this.cur = this.cur[0] === '-' ? this.cur.slice(1) : '-' + this.cur; }
        else this.set(-this.val);
        return;
      }
      if (k === 'back') { if (this.typing) { this.cur = /e[+-]\d$/.test(this.cur) ? this.cur.replace(/e.*$/, '') : this.cur.slice(0, -1); if (this.cur === '' || this.cur === '-') this.cur = '0'; } return; }
      if (k === 'C') return this.clear();
      if (k === 'MC') { this.mem = 0; return; }
      if (k === 'MR') { if (this.done) { this.tok = []; this.done = false; } this.line = ''; return this.set(this.mem); }
      if (k === 'MS') { this.mem = this.value; return this.set(this.value); }
      if (k === 'M+' || k === 'M-') { this.mem += (k === 'M+' ? 1 : -1) * this.value; return this.set(this.value); }
      if (k === 'deg') { this.deg = true; return; }
      if (k === 'rad') { this.deg = false; return; }
      if (UN[k]) {
        const r = x => this.deg ? x * Math.PI / 180 : x, d = x => this.deg ? x * 180 / Math.PI : x, x = this.value, y = UN[k](x, r, d);
        this.done = false; this.set(y); if (!this.err && !this.tok.length) this.line = k + '(' + fmt(x) + ')';
        return;
      }
      if (k === '(') { if (this.done) this.clear(); else if (this.has) { this.tok.push(this.value, '×'); } this.tok.push('('); this.cur = '0'; this.val = 0; this.typing = false; this.has = false; this.line = ''; return; }
      if (k === ')') {
        if (!this.depth) return;
        this.tok.push(this.value); const i = this.tok.lastIndexOf('('), x = evaluate(this.tok.slice(i + 1)); this.tok = this.tok.slice(0, i); return this.set(x);
      }
      if (k === '=') {
        if (this.done || !this.tok.length) { this.set(this.value); this.done = true; return; }
        const t = [...this.tok, this.value], x = evaluate(t); let n = this.depth; this.tok = t; this.line = this.expr + ' )'.repeat(n) + ' ='; this.tok = []; this.set(x); this.done = true; return;
      }
      if (PREC[k]) {
        this.line = '';
        if (!this.has && last !== undefined && PREC[last]) { this.tok[this.tok.length - 1] = k; return; }
        this.tok.push(this.value, k); this.val = this.value; this.typing = false; this.has = false; this.done = false;
      }
    }
  }
  return { Calc, evaluate };
});
