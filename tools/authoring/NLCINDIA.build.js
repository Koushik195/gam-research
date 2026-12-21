// NLCINDIA: builds behind single-line engine inputs, synced into assumptions.json and checked in NLCINDIA.ctx.js.
//   otherIncome = sum of the oiBuild parts (AR FY26 note 29 recurring items; regulatory-deferral income, which Screener
//                 and the engine carry inside other income, is an exceptional item and is not forecast).
//   taxRate     = tax plus minorities as a % of PBT: tax at taxBuild.etr plus the built minorities (UPRVUNL's 49% of NUPPL,
//                 TNPGCL's 11% of NTPL, NIRL's JV partners). The engine has no minority line.
//   nirl()      = NIRL (NLC India Renewables) for the SOTP: Sep-28E EBITDA, net debt at Sep-27E and book (reBuild).
// Usage: node tools/authoring/NLCINDIA.build.js  (prints the builds; sync() is called by NLCINDIA.val.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NLCINDIA', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'NLCINDIA.json');
const OI_KEYS = ['deposits', 'mineClosure', 'otherInterest', 'miscIncome', 'writeBacks', 'transfers', 'q1Actual', 'rda'];
const OI_LABELS = {
  deposits: 'Interest on bank deposits, employee loans, mutual funds', mineClosure: 'Interest on mine-closure escrow deposits',
  otherInterest: 'Other interest, late-payment surcharge, unwinding', miscIncome: 'Rent, scrap, insurance, grants, miscellaneous',
  writeBacks: 'Provision write-backs and asset sales (recurring part)', transfers: 'Less: transferred to CWIP and mine-closure liability',
  q1Actual: 'Q1FY27 actual above the recurring run-rate', rda: 'Regulatory-deferral income (exceptional; not forecast)',
};
// FY26 actuals (AR FY26 note 29 and note 36; Rs cr): recurring parts, then the one-offs we strip out
const OI_ACT = {
  FY26: { deposits: 38.57, mineClosure: 47.03, otherInterest: 64.68, miscIncome: 208.62, writeBacks: 28.84, transfers: -48.31, q1Actual: 0, rda: 909.48 },
  oneOffs: { tariffArrearsInterest: 322.37, eclWriteBack: 152.60, otherProvisionReversals: 67.26, tps1PartSale: 89.34, ntplOldPayables: 6.36 },
  reported: 977.36, screener: 1917,
};
const MI_KEYS = ['nuppl', 'ntpl', 'others'];

const load = () => ({ as: JSON.parse(fs.readFileSync(FILE, 'utf8')), F: JSON.parse(fs.readFileSync(MFILE, 'utf8')).forecast.F });

function otherIncome(as) {
  const O = as.oiBuild;
  return as.years.map((y, i) => {
    const parts = Object.fromEntries(OI_KEYS.map(k => [k, O[k][i]]));
    const total = OI_KEYS.reduce((s, k) => s + O[k][i], 0);
    return { y, parts, exRda: total - O.rda[i], rda: O.rda[i], total };
  });
}

function taxMi(as, F) {
  const T = as.taxBuild;
  return as.years.map((y, i) => {
    const pbt = F.pbt[i], tax = pbt * T.etr[i] / 100;
    const miParts = Object.fromEntries(MI_KEYS.map(k => [k, T.mi[k][i]])), mi = MI_KEYS.reduce((s, k) => s + T.mi[k][i], 0);
    return { y, pbt, etr: T.etr[i], tax, miParts, mi, rate: (tax + mi) / pbt * 100, pat: pbt - tax - mi };
  });
}

// NIRL: capacity at Sep-27 / Sep-28 = mid-points of the year-ends; Sep-28E EBITDA on the average MW of the 12 months to
// Sep-2028; net debt at Sep-27E = Mar-26 net debt + capex on capacity added to Sep-27 - equity put in - PAT - depreciation.
// Book at Sep-28E (taken out of the consolidated book before the core is valued) = Mar-26 book + equity + PAT.
function nirl(as) {
  const R = as.reBuild, mw = R.mwEnd, half = (a, b) => (a + b) / 2;
  const mwSep27 = half(mw[0], mw[1]), mwSep28 = half(mw[1], mw[2]), avgMw = half(mwSep27, mwSep28);
  const ebitda = avgMw * R.ebitdaPerMw;
  const netDebtMar26 = R.otherLiabMar26 - R.dtlMar26;
  const capex = (mwSep27 - R.mwMar26) * R.capexPerMw;
  const equityIn = R.equityIn[0] + R.equityIn[1] / 2, pat = R.pat[0] + R.pat[1] / 2;
  const grossMar26 = R.mwMar26 * R.capexPerMw; // replacement-cost proxy for the depreciating block
  const dep = R.depPct / 100 * (grossMar26 + capex / 2) * 1.5; // 18 months to Sep-27
  const netDebt = netDebtMar26 + capex - equityIn - pat - dep;
  const bookSep27 = R.bookMar26 + equityIn + pat;
  const bookSep28 = R.bookMar26 + R.equityIn[0] + R.equityIn[1] + R.equityIn[2] / 2 + R.pat[0] + R.pat[1] + R.pat[2] / 2;
  return { mwSep27, mwSep28, avgMw, ebitda, netDebtMar26, capex, equityIn, pat, dep, netDebt, bookSep27, bookSep28 };
}

function sync() {
  const { as, F } = load();
  const before = JSON.stringify(as);
  as.otherIncome = otherIncome(as).map(o => Math.round(o.total));
  as.taxRate = taxMi(as, F).map(t => Math.round(t.rate * 100) / 100);
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, as };
}

module.exports = { load, otherIncome, taxMi, nirl, sync, OI_KEYS, OI_LABELS, OI_ACT, MI_KEYS };
if (require.main === module) {
  const { as, F } = load();
  otherIncome(as).forEach(o => console.log('OI', o.y, Math.round(o.exRda), o.rda, Math.round(o.total), 'model', Math.round(F.otherIncome[as.years.indexOf(o.y)])));
  taxMi(as, F).forEach(t => console.log('TX', t.y, Math.round(t.pbt), Math.round(t.tax), t.mi, t.rate.toFixed(2), 'as', as.taxRate[as.years.indexOf(t.y)], 'pat', Math.round(t.pat)));
  const act = OI_ACT.FY26, rec = Object.entries(act).filter(([k]) => k !== 'rda').reduce((s, [, v]) => s + v, 0);
  console.log('FY26 recurring', rec.toFixed(2), '+ one-offs', Object.values(OI_ACT.oneOffs).reduce((s, v) => s + v, 0).toFixed(2), '= reported', OI_ACT.reported);
  console.log('NIRL', JSON.stringify(nirl(as), (k, v) => (typeof v === 'number' ? Math.round(v) : v)));
}
