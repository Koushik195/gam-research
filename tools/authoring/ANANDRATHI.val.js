// Anand Rathi Wealth: (1) writes ebitdaMargin from the core-margin build in assumptions.json (revenue x core margin - ESOP charge),
// and (2) writes the derived P/E and P/B multiples (ANANDRATHI.ctx2.js MULT) with their 'why' text, so the target follows the rule and
// nothing is typed by hand. Usage: node tools/authoring/ANANDRATHI.val.js, then node src/model.js ANANDRATHI (repeat until it prints
// "already": forecast EPS feeds the own history).
process.env.ARW_NOCHECK = '1';
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ANANDRATHI', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'ANANDRATHI.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
const r2 = v => Math.round(v * 100) / 100, n1 = v => (Math.round(v * 10) / 10).toFixed(1);
let sales = M.annual.sales[M.annual.labels.length - 1];
const m = A.years.map((y, i) => { sales *= 1 + A.revenueGrowth[i] / 100; return r2(A.coreBuild.coreMarginPct[i] - A.coreBuild.esopCharge[i] / sales * 100); });
let changed = false;
if (JSON.stringify(A.ebitdaMargin) !== JSON.stringify(m)) { console.log('margin:', A.ebitdaMargin, '->', m); A.ebitdaMargin = m; changed = true; }
let X = null;
try { X = require('./ANANDRATHI.ctx'); } catch (e) { console.log('ctx not loadable yet:', e.message); }
if (X && !changed) for (const meth of A.valuation.blend.methods) {
  const d = X.MULT[meth.key]; if (!d) continue;
  const why = meth.key === 'pe'
    ? `Street method (MOSL: P/E on FY28E). Recently-listed rule: own one-year-forward P/E median from 14-Jun-2022 (six months after the Dec-2021 listing) ${n1(X.FM.median)}x (forwardMedian, ${X.HPE.n} points) x the broking-and-wealth set's move over the same window ${X.sectorPe >= 0 ? '+' : ''}${n1(X.sectorPe)}% (${X.BASE.map(s => `${s} ${X.drPe[s] >= 0 ? '+' : ''}${n1(X.drPe[s])}%`).join(', ')}; trailing P/E at 30-Sep-2026 vs own median since 14-Jun-2022) = ${n1(X.peAfter)}x, nearest half-turn ${d.base}x. Bull/bear: own 75th/25th percentile (${n1(X.HPE.p75)}x/${n1(X.HPE.p25)}x) x same move. On reported EPS after the ESOP charge.`
    : `Cross-check only (no broker uses P/B): own one-year-forward P/B median from 14-Jun-2022, every weekly close, no sector move, ${n1(X.HPB.med)}x -> ${d.base}x; bull/bear 75th/25th percentile ${n1(X.HPB.p75)}x/${n1(X.HPB.p25)}x.`;
  if (JSON.stringify(meth.multiple) !== JSON.stringify(d) || meth.why !== why) { console.log(`${meth.key}: ${JSON.stringify(meth.multiple)} -> ${JSON.stringify(d)}`); meth.multiple = d; meth.why = why; changed = true; }
}
if (changed) fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); else console.log('already derived:', X && JSON.stringify(X.MULT));
