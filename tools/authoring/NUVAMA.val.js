// Nuvama Wealth: (1) converts the deck-basis segment bridge in assumptions.json into Screener-basis revenue growth and EBITDA
// margin (deck PBT = segment revenue - deck costs + associates/JV; EBITDA = PBT + finance cost + depreciation - Screener other
// income; revenue = EBITDA + (deck costs - depreciation) + variable expenses netted in the deck), and (2) writes the derived P/E and
// P/B multiples (NUVAMA.ctx2.js MULT), so the target follows the rule and nothing is typed by hand.
// Usage: node tools/authoring/NUVAMA.val.js, then node src/model.js NUVAMA (repeat until it prints "already derived").
process.env.NUVAMA_NOCHECK = '1';
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NUVAMA', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'NUVAMA.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
const An = M.annual, b = An.labels.length - 1, B = A.bridge;
const r2 = v => Math.round(v * 100) / 100;
let sales = An.sales[b], gb = An.grossBlock[b];
const g = [], m = [];
A.years.forEach((y, i) => {
  const rev = B.nw[i] + B.np[i] + B.am[i] + B.as[i] + B.cm[i], costs = rev * B.costIncomePct[i] / 100, pbt = rev - costs + B.associates[i];
  const g0 = gb; gb += A.capex[i]; const dep = A.depRateOnGrossBlock / 100 * (g0 + gb) / 2;
  const ebitda = pbt + A.interest[i] + dep - A.otherIncome[i], s = ebitda + (costs - dep) + B.variablePct[i] / 100 * rev;
  g.push(r2((s / sales - 1) * 100)); m.push(r2(ebitda / s * 100)); sales = s;
});
let changed = false;
if (JSON.stringify(A.revenueGrowth) !== JSON.stringify(g) || JSON.stringify(A.ebitdaMargin) !== JSON.stringify(m)) { console.log('bridge:', g, m); A.revenueGrowth = g; A.ebitdaMargin = m; changed = true; }
let X = null;
try { X = require('./NUVAMA.ctx'); } catch (e) { console.log('ctx not loadable yet:', e.message); }
if (X && !changed) for (const meth of A.valuation.blend.methods) {
  const d = X.MULT[meth.key]; if (!d) continue;
  if (JSON.stringify(meth.multiple) !== JSON.stringify(d)) { console.log(`${meth.key}: ${JSON.stringify(meth.multiple)} -> ${JSON.stringify(d)}`); meth.multiple = d; changed = true; }
}
if (changed) fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); else console.log('already derived:', X && JSON.stringify(X.MULT));
