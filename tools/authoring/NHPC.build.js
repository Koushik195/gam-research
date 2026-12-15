// NHPC: builds behind two single-line engine inputs, synced into assumptions.json and checked in NHPC.ctx.js.
//   otherIncome = sum of the oiBuild parts (AR FY26 note 24.2 items, the net regulatory-deferral income that the
//                 company shows below PBT and Screener (and we) keep in other income, and the associate share; the
//                 engine's treasury yield never applies because NHPC has net debt).
//   taxRate     = tax plus minorities as a % of PBT: tax at taxBuild.etr on PBT (new regime, Sec 115BAA, from FY27;
//                 the associate share is too small to strip) plus the built minorities (NHDC 48.92%, CVPPL 41.84%,
//                 RHPCL 49%, others). The engine has no minority line; NHPC.patch.js puts Net Profit on the
//                 attributable basis, so the forecast must deduct minorities the same way.
// Usage: node tools/authoring/NHPC.build.js  (prints the builds; sync() is called by NHPC.val.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NHPC', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'NHPC.json');
const OI_KEYS = ['depositInterest', 'otherInterest', 'lps', 'dividends', 'grants', 'misc', 'transfers', 'rda', 'associates'];
const OI_LABELS = {
  depositInterest: 'Interest on bank deposits', otherInterest: 'Interest on loans (GoAP, employees, contractors) and bonds',
  lps: 'Late-payment surcharge', dividends: 'Dividend income', grants: 'Amortisation of government grants',
  misc: 'Provisions written back, exchange gains and other', transfers: 'Less: transferred to construction (CWIP)',
  rda: 'Regulatory deferral income (net)', associates: 'Share of associates and JVs',
};
const OI_ACT = { // AR FY26 note 24.2 (consolidated) and statement of P&L; FY25 restated. oneOffs = insurance claim
  // income and business-interruption realisation (Teesta-V, Parbati-II), matched by insurance losses in expenses; not forecast.
  FY25: { depositInterest: 239.03, otherInterest: 247.59, lps: 35.89, dividends: 9.36, grants: 72.99, misc: 161.57, transfers: -118.11, rda: 277.44, associates: 2.36, oneOffs: 586.43 },
  FY26: { depositInterest: 202.08, otherInterest: 196.61, lps: 27.39, dividends: 17.64, grants: 76.52, misc: 263.30, transfers: -154.47, rda: 983.36, associates: 2.48, oneOffs: 441.73 },
};
const MI_KEYS = ['nhdc', 'cvppl', 'others'];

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

function sync() {
  const { as, F } = load();
  const before = JSON.stringify(as);
  as.otherIncome = otherIncome(as).map(o => Math.round(o.total));
  as.taxRate = taxMi(as, F).map(t => Math.round(t.rate * 100) / 100);
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, as };
}

module.exports = { load, otherIncome, taxMi, sync, OI_KEYS, OI_LABELS, OI_ACT, MI_KEYS };
if (require.main === module) {
  const { as, F } = load();
  otherIncome(as).forEach(o => console.log('OI', o.y, Math.round(o.exRda), o.rda, Math.round(o.total), 'model', Math.round(F.otherIncome[as.years.indexOf(o.y)])));
  taxMi(as, F).forEach(t => console.log('TX', t.y, Math.round(t.pbt), Math.round(t.tax), t.mi, t.rate.toFixed(2), 'as', as.taxRate[as.years.indexOf(t.y)], 'pat', Math.round(t.pat), 'eps', (t.pat / 1004.5035).toFixed(2)));
}
