// Hindustan Unilever: write the derived multiples into assumptions.json. HINDUNILVR.ctx.js derives the P/E (HUL's median
// one-year-forward P/E since Apr-2021 on a consistent basis across the Dec-2025 ice-cream demerger: prices before the
// 5-Dec-2025 record date restated to ex-ice-cream, EPS before exceptional items; house sampling and median; no trough
// years; x the FMCG sector factor for HINDUNILVR, set excluding itself, -28.95% (PLAYBOOK §7c, 1-Dec-2026), nearest
// half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check multiple (own trailing EV/EBITDA
// history on the same price basis, x the EV/EBITDA factor of -30.0%). EPS does not depend on the multiples, but the
// forward P/E history uses our FY27E-28E EPS, so re-run after any forecast change.
// Usage: node tools/authoring/HINDUNILVR.mult.js, then node src/model.js HINDUNILVR.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDUNILVR', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  delete require.cache[require.resolve('./HINDUNILVR.ctx')];
  const X = require('./HINDUNILVR.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values HUL: P/E (Motilal Oswal 40x Sep-28E, 6-Sep-2026; JM Financial 45x Jun-28E, BOB Capital 50x Jun-28E and Emkay 43x Jun-28E, Jul-2026; ICICI Direct 41x FY28E, 29-Jul-2026; Prabhudas Lilladher alone uses DCF). ${X.MULT.base}x = HUL's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; prices before the 5-Dec-2025 demerger record date restated to ex-ice-cream: Screener's rescaled prices x ${X.PXADJ.toFixed(4)}; EPS before exceptional items, because FY26 reported EPS of ₹64.0 includes the ₹4,611 cr demerger gain and FY25 the Pureit sale; no trough years) times the FMCG sector factor for HUL, set excluding itself (median of the ten other set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. Reported-EPS medians are sensitivity rows (house forwardMedian ${n1(X.FM.median)}x). No blend with HUL's own de-rating (${pc1(X.ownDr)} on our forward basis, ${pc1(X.ownDrScr)} on Screener's trailing series) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value and ignores other income. HUL's own trailing EV/EBITDA since Apr-2021 (ex-ice-cream market value less net cash, over trailing EBITDA) has a median of ${n1(X.HEV.med)}x (Screener's series ${n1(X.HEVS.med)}x); times the FMCG EV/EBITDA factor for HUL (${X.SET_FACTOR_EV}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`HINDUNILVR.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js HINDUNILVR.`);
  } else console.log(`HINDUNILVR.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
