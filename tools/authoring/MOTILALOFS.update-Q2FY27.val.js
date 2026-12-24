// MOTILALOFS Q2FY27 results update (30-Oct-2026): derives the Screener-basis drivers and the sum-of-the-parts values from the
// revised operating build, replacing MOTILALOFS.val.js for the update (val.js / ctx1 are the 30-Sep initiation's and stay
// untouched: ctx1 is pinned to the 30-Sep close). Differences from val.js: FY27E treasury profit = H1FY27 actual (assumptions
// build.treasury.h1Pat) + the Sep-2026 book (bookSep26) at the same 8% a year for H2; the treasury part of the SOTP rolls the
// Sep-26 book to 30-Sep-2027 (the initiation rolled the Jun-26 book to the same date). Multiples are the initiation's (12x / 18x /
// 5.5x operating P/E ex-HFC, HFC 1.2x book, treasury 1.0x): not re-derived, as the quarter does not change that evidence.
// Usage: node src/model.js MOTILALOFS && node tools/authoring/MOTILALOFS.update-Q2FY27.val.js (repeat until "already").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MOTILALOFS', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'MOTILALOFS.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
const r2 = v => Math.round(v * 100) / 100;
const MULT = { base: 12, bull: 18, bear: 5.5 }, HFC_PB = 1.2;

function build(A, segDelta = 0) {
  const B = A.build, T = B.treasury, n = A.years.length, out = { opPat: [], opPatExHfc: [], hfcPat: [], opPbt: [], netRev: [], trPat: [], pbt: [], pat: [], hfcBookEnd: [], trBookEnd: [] };
  let book = T.bookSep26, hb = B.hfc.netWorthMar26;
  const g = T.postTaxReturnPct / 100;
  for (let i = 0; i < n; i++) {
    const k = 1 + segDelta / 100;
    const exH = (B.segPat.apwm[i] + B.segPat.wm[i] + B.segPat.cm[i]) * k + B.segPat.interco[i];
    const hfc = B.segPat.hfc[i], op = exH + hfc, opPbt = op / (1 - B.opTaxPct / 100), netRev = opPbt / (1 - B.costIncomePct[i] / 100);
    const yrs = i === 0 ? 0.5 : 1, gain = book * (Math.pow(1 + g, yrs) - 1), tr = (i === 0 ? T.h1Pat : 0) + gain;
    book += gain; hb += hfc;
    const trPbt = tr / (1 - T.taxPct / 100);
    Object.entries({ opPat: op, opPatExHfc: exH, hfcPat: hfc, opPbt, netRev, trPat: tr, pbt: opPbt + trPbt, pat: op + tr, hfcBookEnd: hb, trBookEnd: book }).forEach(([key, v]) => out[key].push(v));
  }
  return out;
}
const sep = a => (a[1] + a[2]) / 2;
module.exports = { build, MULT, HFC_PB, sep };

if (require.main === module) {
  const b = build(A), An = M.annual, last = An.labels.length - 1;
  let changed = false, sales = An.sales[last], gb = An.grossBlock[last];
  const g = [], m = [], tax = [], pay = [];
  A.years.forEach((y, i) => {
    const g0 = gb; gb += A.capex[i]; const dep = A.depRateOnGrossBlock / 100 * (g0 + gb) / 2;
    const ebitda = b.pbt[i] + A.interest[i] + dep - A.otherIncome[i], s = ebitda + b.netRev[i] * A.build.expenseToNetRev;
    g.push(r2((s / sales - 1) * 100)); m.push(r2(ebitda / s * 100)); sales = s;
    tax.push(r2((1 - b.pat[i] / b.pbt[i]) * 100)); pay.push(r2(A.build.payoutOfOpPatPct * b.opPat[i] / b.pat[i]));
  });
  const set = (k, v) => { if (JSON.stringify(A[k]) !== JSON.stringify(v)) { console.log(k, JSON.stringify(A[k]), '->', JSON.stringify(v)); A[k] = v; changed = true; } };
  set('revenueGrowth', g); set('ebitdaMargin', m); set('taxRate', tax); set('payout', pay);
  const bu = build(A, 10), bd = build(A, -15), T = A.build.treasury;
  const op = sep(b.opPatExHfc), opB = sep(bu.opPatExHfc), opD = sep(bd.opPatExHfc), hfcBook = sep(b.hfcBookEnd), tr = T.bookSep26 * (1 + T.postTaxReturnPct / 100);
  const f = v => Math.round(v).toLocaleString('en-IN');
  const want = [
    { adj: { base: Math.round(MULT.base * op), bull: Math.round(MULT.bull * opB), bear: Math.round(MULT.bear * opD) }, metricLabel: `Sep-28E operating PAT ex-HFC Rs${f(op)} cr x ${MULT.base}x (bull Rs${f(opB)} cr x ${MULT.bull}x; bear Rs${f(opD)} cr x ${MULT.bear}x)` },
    { adj: { base: Math.round(HFC_PB * hfcBook), bull: Math.round(HFC_PB * hfcBook), bear: Math.round(HFC_PB * hfcBook) }, metricLabel: `Sep-28E book Rs${f(hfcBook)} cr x ${HFC_PB}x` },
    { adj: { base: Math.round(tr), bull: Math.round(tr), bear: Math.round(tr * 0.85) }, metricLabel: `Sep-26 book Rs${f(T.bookSep26)} cr grown at ${T.postTaxReturnPct}% to Sep-27 = Rs${f(tr)} cr x 1.0 (bear: 15% lower)` },
  ];
  A.valuation.parts.forEach((p, i) => {
    if (JSON.stringify(p.adj) !== JSON.stringify(want[i].adj) || p.metricLabel !== want[i].metricLabel) { console.log(p.name, JSON.stringify(p.adj), '->', JSON.stringify(want[i].adj)); p.adj = want[i].adj; p.metricLabel = want[i].metricLabel; changed = true; }
  });
  if (A.valuation.parts[2].name.includes('(30-Sep-2027E)') === false) throw new Error('treasury part renamed?');
  if (changed) fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); else console.log('already derived; PAT', b.pat.map(Math.round), 'opPat', b.opPat.map(Math.round));
}
