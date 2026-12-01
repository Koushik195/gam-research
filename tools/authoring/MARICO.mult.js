// Marico: write the derived inputs into assumptions.json, then rebuild until stable.
// (a) otherIncome add-backs: engine other income = yield x max(net treasury, 0) + add-back; the add-back makes it equal
//     yield x actual opening gross cash and investments + ₹10 cr recurring receipts (built in MARICO.ctx.js).
// (b) multiples: P/E = Marico's house forward median since Apr-2021 (reported EPS, no trough years) x the FMCG sector factor
//     0.7105 (−28.95%, PLAYBOOK §7c, set 1-Dec-2026, excluding Marico), nearest half-turn; bull/bear = 75th/25th percentile x
//     the factor. EV/EBITDA cross-check = own trailing EV/EBITDA median since Apr-2021 x the EV analogue (−30.0%).
// The forward P/E history uses our FY27E-28E EPS, so this re-runs after any forecast change. Usage: node tools/authoring/MARICO.mult.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'MARICO', 'research', 'assumptions.json');

function loadCtx() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/MARICO\.ctx/.test(k)) delete require.cache[k];
  const X = require('./MARICO.ctx');
  delete process.env.TP_NOCHECK;
  return X;
}

function syncOnce() {
  const X = loadCtx();
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, n0, pc1, pc2 } = X;
  const oi = X.oiAddBack.map(v => Math.round(v * 10) / 10);
  const oiWhy = `Built, not plugged (MARICO.ctx.js). Treasury income = yield x actual opening gross cash and investments: ₹${n0(X.openGross[0])} cr for FY27E (Mar-26 ₹2,576 cr less ₹262 cr paid for Skinetiq on 2-Apr-2026), then engine net treasury less Skinetiq plus borrowings (₹${n0(X.D0)} cr) and the remaining obligations and NCI (₹${n0(X.OBL0 - X.PAID27)} cr after the ₹1,108 cr current obligation is paid in FY27): ₹${X.openGross.slice(1).map(n0).join(' / ')} cr. Plus recurring receipts ₹10 cr (rental ₹1 cr + other ₹8 cr in FY26). Because the engine applies the yield only to positive net treasury (which carries the obligations as debt), the add-back = treasury income + ₹10 cr − yield x max(engine net treasury, 0) = ₹${oi.join(' / ')} cr. Total ₹${X.F.otherIncome.map(n0).join(' / ')} cr vs ₹204 cr in FY26 (incl. ₹26 cr FX gains and ₹2 cr asset-sale gains we leave out) and ₹${X.ttmOi} cr in the twelve months to Jun-26.`;
  const peWhy = `How the street values Marico: P/E (Motilal Oswal 50x Mar-28E EPS and PL 46x Jun-28E, 4-Aug-2026; ICICI Securities 47x FY28E, 6-May-2026, target kept on 5-Aug-2026). ${X.MULT.base}x = Marico's ${n1(X.FM.median)}x median one-year-forward P/E since Apr-2021 (house forwardMedian on reported EPS, every 5th week, ${X.FM.series.length} points; no trough years: forward EPS never fell below ${Math.round(Math.min(...X.troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak; exceptional items are immaterial, at most ${n1(Math.max(X.excMax, X.oneOff25))}% of a year's profit, so EPS before them (${n1(X.HX.med)}x) is a sensitivity row) times the FMCG sector factor of ${X.k.toFixed(4)} (median of the other ten FMCG-set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. No blend with Marico's own move (${pc1(X.ownDr)}: it has not de-rated) and no growth adjustment (sensitivity rows only). Bull ${X.MULT.bull}x (75th percentile ${n1(X.HR.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HR.p25)}x x factor).`;
  const evWhy = `Marico's own trailing EV/EBITDA since Apr-2021 (market value less net cash at the last March balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${X.SET_FACTOR_EV}%, same ten peers; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus engine net treasury at Sep-2027, which deducts the ₹2,055 cr buy-out obligation and NCI. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const oiSame = as.otherIncome.every((v, i) => Math.abs(v - oi[i]) < 0.15);
  const changed = !oiSame || !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy || as._otherIncomeWhy !== oiWhy;
  if (changed) {
    as.otherIncome = oi; as._otherIncomeWhy = oiWhy; pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  }
  return { changed, numbersChanged: !oiSame || !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM), X };
}

function syncMult() {
  let any = false, r;
  for (let i = 0; i < 5; i++) {
    r = syncOnce();
    if (!r.changed) break;
    any = true;
    execSync('node src/model.js MARICO', { cwd: ROOT, stdio: 'inherit' });
  }
  console.log(`MARICO.mult: ${any ? 'updated' : 'unchanged'}. otherIncome ${JSON.stringify(r.X.oiAddBack.map(v => Math.round(v * 10) / 10))}, P/E ${JSON.stringify(r.X.MULT)}, EV/EBITDA ${JSON.stringify(r.X.EVM)}`);
  return { changed: false }; // model already rebuilt inside the loop
}

module.exports = { syncMult };
if (require.main === module) syncMult();
