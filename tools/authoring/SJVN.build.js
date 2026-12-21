// SJVN: builds behind single-line engine inputs, synced into assumptions.json and checked in SJVN.ctx.js.
//   revenueGrowth / ebitdaMargin = the business build (segBuild: legacy hydro and wind, SJVN's own GUVNL solar,
//                 Dhaulasidh, Buxar thermal, SJVN Green Energy, other), against Screener's FY26 sales (Rs4,528 cr).
//   otherIncome = sum of the oiBuild parts (AR FY26 note 2.36 items; the engine's treasury yield never applies because
//                 SJVN has net debt).
//   payout      = DPS (dpsBuild, at the government floor) / our EPS from the built model.
// Usage: node tools/authoring/SJVN.build.js  (prints the builds; sync() is called by SJVN.val.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SJVN', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'SJVN.json');
const FY26_SALES = 4528; // Screener FY26 Sales (= revenue from operations Rs4,528.29 cr)
const SEG_KEYS = ['hydro', 'solarSjvn', 'dhaulasidh', 'buxar', 'sgel', 'other'];
const SEG_LABELS = {
  hydro: 'Legacy hydro and wind (NJHPS, Rampur, Naitwar Mori, wind, small solar)', solarSjvn: 'SJVN\'s own GUVNL solar (850 MW)',
  dhaulasidh: 'Dhaulasidh hydro (69.5 MW)', buxar: 'Buxar thermal (2 x 660 MW, STPL)', sgel: 'SJVN Green Energy (solar, SGEL)', other: 'Trading, consultancy, REIA',
};
const OI_KEYS = ['depositInterest', 'otherInterest', 'grants', 'bidFees', 'misc', 'jv'];
const OI_LABELS = {
  depositInterest: 'Interest on bank deposits', otherInterest: 'Interest from employees, contractors and others',
  grants: 'Government grant (Bikaner VGF amortisation)', bidFees: 'Bid-processing fees (renewable-energy implementing agency)',
  misc: 'Scrap, LDs recovered, ICF and other receipts', jv: 'Share of JV (Cross Border Power Transmission)',
};
const OI_ACT = { // AR FY26 note 2.36 (consolidated) and statement of P&L; oneOffs = income-tax refund interest and LPS
  FY25: { depositInterest: 214.32, otherInterest: 12.93, grants: 0, bidFees: 8.54, misc: 37.65, jv: 5.70, oneOffs: 31.05 },
  FY26: { depositInterest: 137.96, otherInterest: 13.55, grants: 12.07, bidFees: 9.00, misc: 21.04, jv: -3.64, oneOffs: 0.90 },
};

const load = () => ({ as: JSON.parse(fs.readFileSync(FILE, 'utf8')), F: fs.existsSync(MFILE) ? JSON.parse(fs.readFileSync(MFILE, 'utf8')).forecast.F : null });

function segments(as) {
  const G = as.segBuild;
  return as.years.map((y, i) => {
    const rev = SEG_KEYS.reduce((s, k) => s + G[k].rev[i], 0), ebitda = SEG_KEYS.reduce((s, k) => s + G[k].ebitda[i], 0);
    return { y, rev, ebitda, margin: ebitda / rev * 100, parts: Object.fromEntries(SEG_KEYS.map(k => [k, { rev: G[k].rev[i], ebitda: G[k].ebitda[i] }])) };
  });
}

function otherIncome(as) {
  const O = as.oiBuild;
  return as.years.map((y, i) => ({ y, parts: Object.fromEntries(OI_KEYS.map(k => [k, O[k][i]])), total: OI_KEYS.reduce((s, k) => s + O[k][i], 0) }));
}

function sync() {
  const { as, F } = load();
  const before = JSON.stringify(as), S = segments(as), r2 = x => Math.round(x * 100) / 100;
  as.revenueGrowth = S.map((s, i) => r2((s.rev / (i ? S[i - 1].rev : FY26_SALES) - 1) * 100));
  as.ebitdaMargin = S.map(s => r2(s.margin));
  as.otherIncome = otherIncome(as).map(o => Math.round(o.total));
  if (F) as.payout = as.dpsBuild.dps.map((d, i) => Math.round(d / F.eps[i] * 1000) / 10);
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, as };
}

module.exports = { load, segments, otherIncome, sync, SEG_KEYS, SEG_LABELS, OI_KEYS, OI_LABELS, OI_ACT, FY26_SALES };
if (require.main === module) {
  const { as, F } = load();
  segments(as).forEach((s, i) => console.log('SEG', s.y, s.rev, s.ebitda, s.margin.toFixed(2), F ? `model ${Math.round(F.sales[i])} ${Math.round(F.ebitda[i])}` : ''));
  otherIncome(as).forEach((o, i) => console.log('OI', o.y, o.total, F ? `model ${Math.round(F.otherIncome[i])}` : ''));
  if (F) console.log('payout', as.dpsBuild.dps.map((d, i) => (d / F.eps[i] * 100).toFixed(1)), 'eps', F.eps.map(e => e.toFixed(2)));
}
