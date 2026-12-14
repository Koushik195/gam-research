// NTPC: builds behind three single-line engine inputs, synced into assumptions.json and checked in NTPC.ctx.js.
//   otherIncome = sum of the oiBuild parts (AR FY26 note 43 items plus the share of JV profit; the engine's treasury
//                 yield never applies because NTPC has net debt).
//   taxRate     = tax plus minorities as a % of PBT including the JV share: tax at etrExJv on PBT less the JV share
//                 (which is already after tax), plus the built minorities (THDC, BRBCL, PVUNL, NGEL 10.99%, others).
//   NGEL minorities follow ngelBuild.pat x (100 - 89.01)%.
// Usage: node tools/authoring/NTPC.build.js  (prints the builds; sync() is called by NTPC.val.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NTPC', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'NTPC.json');
const OI_KEYS = ['depositInterest', 'otherInterest', 'taxRefunds', 'lps', 'scrapMisc', 'transfers', 'jvShare'];
const MI_KEYS = ['thdc', 'brbcl', 'pvunl', 'ngel', 'others'];

const load = () => ({ as: JSON.parse(fs.readFileSync(FILE, 'utf8')), F: JSON.parse(fs.readFileSync(MFILE, 'utf8')).forecast.F });

function otherIncome(as) {
  const O = as.oiBuild;
  return as.years.map((y, i) => {
    const parts = Object.fromEntries(OI_KEYS.map(k => [k, O[k][i]]));
    const total = OI_KEYS.reduce((s, k) => s + O[k][i], 0);
    return { y, parts, nonJv: total - O.jvShare[i], jv: O.jvShare[i], total };
  });
}

function ngelMi(as) { const N = as.ngelBuild; return N.pat.map(p => Math.round(p * (100 - N.stakePct) / 100)); }

function taxMi(as, F) {
  const T = as.taxBuild, O = as.oiBuild;
  return as.years.map((y, i) => {
    const pbt = F.pbt[i], exJv = pbt - O.jvShare[i], tax = exJv * T.etrExJv[i] / 100;
    const miParts = Object.fromEntries(MI_KEYS.map(k => [k, T.mi[k][i]])), mi = MI_KEYS.reduce((s, k) => s + T.mi[k][i], 0);
    return { y, pbt, exJv, etr: T.etrExJv[i], tax, miParts, mi, rate: (tax + mi) / pbt * 100, pat: pbt - tax - mi };
  });
}

function sync() {
  const { as, F } = load();
  const before = JSON.stringify(as);
  as.taxBuild.mi.ngel = ngelMi(as);
  as.otherIncome = otherIncome(as).map(o => Math.round(o.total));
  as.taxRate = taxMi(as, F).map(t => Math.round(t.rate * 100) / 100);
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, as };
}

module.exports = { load, otherIncome, taxMi, ngelMi, sync, OI_KEYS, MI_KEYS };
if (require.main === module) {
  const { as, F } = load();
  otherIncome(as).forEach(o => console.log('OI', o.y, Math.round(o.nonJv), o.jv, Math.round(o.total), 'model', Math.round(F.otherIncome[as.years.indexOf(o.y)])));
  taxMi(as, F).forEach(t => console.log('TX', t.y, Math.round(t.pbt), Math.round(t.tax), t.mi, t.rate.toFixed(2), 'as', as.taxRate[as.years.indexOf(t.y)], 'pat', Math.round(t.pat)));
  console.log('NGEL MI', ngelMi(as));
}
