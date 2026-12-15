// POWERGRID: the other-income build behind the engine's single otherIncome line, synced into assumptions.json and checked
// in POWERGRID.ctx.js. otherIncome = sum of the oiBuild parts (AR FY26 consolidated note 36 items plus the share of joint-
// venture profit). The engine's treasury yield never applies because Power Grid has net debt. No tax build: there are no
// minorities (every subsidiary is wholly owned), so taxRate is a plain effective rate with its own _taxWhy.
// Usage: node tools/authoring/POWERGRID.build.js  (prints the build; sync() is called by POWERGRID.val.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERGRID', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'POWERGRID.json');
const OI_KEYS = ['bankInterest', 'invit', 'otherInterest', 'dividends', 'financeLease', 'lps', 'miscWriteBacks', 'transfers', 'jvShare'];
const OI_LABELS = { bankInterest: 'Interest on bank deposits', invit: 'PGInvIT interest and distributions (15% of units)', otherInterest: 'Other interest (contractor advances, JV loans, others)',
  dividends: 'Other dividends', financeLease: 'Finance-lease income', lps: 'Late-payment surcharge', miscWriteBacks: 'Write-backs, fair-value gains, asset sales, miscellaneous', transfers: 'Less: transferred to construction', jvShare: 'Share of joint-venture profit' };
// FY25 and FY26 actuals by part (AR FY26 consolidated note 36 and statement of profit and loss; Rs cr). Totals tie to other
// income less the joint-venture loss: FY25 1,667.06 - 110.26 = 1,556.80; FY26 951.56 - 132.34 = 819.22 (= the patched line).
const OI_ACT = {
  FY25: { bankInterest: 407.43, invit: 104.01 + 30.17, otherInterest: 4.91 + 83.68 + 102.51 + 29.13, dividends: 29.47 + 9.36, financeLease: 93.79, lps: 129.68,
    miscWriteBacks: 6.41 + 245.60 + 17.97 + 302.93 + 49.16 + 140.50, transfers: -119.65, jvShare: -110.26 },
  FY26: { bankInterest: 258.91, invit: 96.78 + 31.53, otherInterest: 2.03 + 54.97 + 100.72 + 5.90, dividends: 3.63 + 17.64, financeLease: 140.15, lps: 55.63,
    miscWriteBacks: 23.87 + 2.77 + 55.04 + 72.42 + 173.10, transfers: -143.53, jvShare: -132.34 },
};

const load = () => ({ as: JSON.parse(fs.readFileSync(FILE, 'utf8')), F: JSON.parse(fs.readFileSync(MFILE, 'utf8')).forecast.F });

function otherIncome(as) {
  const O = as.oiBuild;
  return as.years.map((y, i) => {
    const parts = Object.fromEntries(OI_KEYS.map(k => [k, O[k][i]]));
    const total = OI_KEYS.reduce((s, k) => s + O[k][i], 0);
    return { y, parts, nonJv: total - O.jvShare[i], jv: O.jvShare[i], total };
  });
}
const actTotal = y => OI_KEYS.reduce((s, k) => s + OI_ACT[y][k], 0);

function sync() {
  const { as } = load();
  const before = JSON.stringify(as);
  as.otherIncome = otherIncome(as).map(o => Math.round(o.total));
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, as };
}

module.exports = { load, otherIncome, sync, OI_KEYS, OI_LABELS, OI_ACT, actTotal };
if (require.main === module) {
  const { as, F } = load();
  console.log('actual FY25', actTotal('FY25').toFixed(2), '(AR other income 1,667.06 - JV 110.26 = 1,556.80)', 'FY26', actTotal('FY26').toFixed(2), '(951.56 - 132.34 = 819.22)');
  otherIncome(as).forEach(o => console.log('OI', o.y, Math.round(o.nonJv), o.jv, Math.round(o.total), 'model', Math.round(F.otherIncome[as.years.indexOf(o.y)])));
}
