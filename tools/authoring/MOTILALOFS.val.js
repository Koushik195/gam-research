// Motilal Oswal Financial Services: (1) converts the operating build in assumptions.json (segment operating PAT on the company's
// deck basis + treasury return on its book) into Screener-basis lines: PBT = operating PBT + treasury PBT; EBITDA = PBT + finance
// cost + depreciation - Screener other income; revenue = EBITDA + expenses (deck costs + commission and other items netted in the
// deck, at the Q1FY27 ratio); tax and payout follow. (2) Writes the sum-of-the-parts values (adj, Rs cr) and derived multiples from
// MOTILALOFS.ctx2.js (MULT / SOTP), so nothing in the target is typed by hand.
// Usage: node tools/authoring/MOTILALOFS.val.js, then node src/model.js MOTILALOFS (repeat until it prints "already").
process.env.MOFSL_NOCHECK = '1';
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MOTILALOFS', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'MOTILALOFS.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const M = fs.existsSync(MODEL) ? JSON.parse(fs.readFileSync(MODEL, 'utf8')) : null;
const r2 = v => Math.round(v * 100) / 100;

function build(A, segDelta = 0) {
  const B = A.build, n = A.years.length, out = { opPat: [], opPatExHfc: [], hfcPat: [], opPbt: [], netRev: [], trPat: [], trPbt: [], trBookEnd: [], pbt: [], pat: [], hfcBookEnd: [] };
  let book = B.treasury.bookJun26, hb = B.hfc.netWorthMar26;
  for (let i = 0; i < n; i++) {
    const k = 1 + segDelta / 100;
    const exH = (B.segPat.apwm[i] + B.segPat.wm[i] + B.segPat.cm[i]) * k + B.segPat.interco[i];
    const hfc = B.segPat.hfc[i], op = exH + hfc, opPbt = op / (1 - B.opTaxPct / 100), netRev = opPbt / (1 - B.costIncomePct[i] / 100);
    const yrs = i === 0 ? 0.75 : 1, tr = (i === 0 ? B.treasury.q1Pat : 0) + book * (Math.pow(1 + B.treasury.postTaxReturnPct / 100, yrs) - 1);
    book += tr - (i === 0 ? B.treasury.q1Pat : 0); hb += hfc;
    const trPbt = tr / (1 - B.treasury.taxPct / 100);
    Object.entries({ opPat: op, opPatExHfc: exH, hfcPat: hfc, opPbt, netRev, trPat: tr, trPbt, trBookEnd: book, pbt: opPbt + trPbt, pat: op + tr, hfcBookEnd: hb }).forEach(([key, v]) => out[key].push(v));
  }
  return out;
}

module.exports = { build };
if (require.main === module) {
  const b = build(A), An = M?.annual, last = An ? An.labels.length - 1 : null;
  let changed = false;
  if (An) {
    let sales = An.sales[last], gb = An.grossBlock[last];
    const g = [], m = [], tax = [], pay = [];
    A.years.forEach((y, i) => {
      const g0 = gb; gb += A.capex[i]; const dep = A.depRateOnGrossBlock / 100 * (g0 + gb) / 2;
      const ebitda = b.pbt[i] + A.interest[i] + dep - A.otherIncome[i], s = ebitda + b.netRev[i] * A.build.expenseToNetRev;
      g.push(r2((s / sales - 1) * 100)); m.push(r2(ebitda / s * 100)); sales = s;
      tax.push(r2((1 - b.pat[i] / b.pbt[i]) * 100)); pay.push(r2(A.build.payoutOfOpPatPct * b.opPat[i] / b.pat[i]));
    });
    const set = (k, v) => { if (JSON.stringify(A[k]) !== JSON.stringify(v)) { console.log(k, JSON.stringify(A[k]), '->', JSON.stringify(v)); A[k] = v; changed = true; } };
    set('revenueGrowth', g); set('ebitdaMargin', m); set('taxRate', tax); set('payout', pay);
  }
  let X = null;
  if (!changed && M?.forecast) { try { X = require('./MOTILALOFS.ctx'); } catch (e) { console.log('ctx not loadable yet:', e.message); } }
  if (X) {
    for (const meth of A.valuation.blend.methods) {
      const d = X.MULT[meth.key]; if (!d) continue;
      if (JSON.stringify(meth.multiple) !== JSON.stringify(d)) { console.log(`${meth.key}: ${JSON.stringify(meth.multiple)} -> ${JSON.stringify(d)}`); meth.multiple = d; changed = true; }
    }
    A.valuation.parts.forEach((p, i) => {
      const want = X.SOTP.parts[i];
      if (!want || want.name !== p.name) throw new Error(`part ${i} name mismatch: ${p.name} vs ${want && want.name}`);
      if (JSON.stringify(p.adj) !== JSON.stringify(want.adj) || p.metricLabel !== want.metricLabel) { console.log(`part ${p.name}: ${JSON.stringify(p.adj)} -> ${JSON.stringify(want.adj)}`); p.adj = want.adj; p.metricLabel = want.metricLabel; changed = true; }
    });
  }
  if (changed) fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); else console.log('already derived:', X && JSON.stringify(X.MULT));
}
