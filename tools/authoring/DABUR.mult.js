// Dabur: write the derived multiples into assumptions.json. DABUR.ctx.js derives the P/E (Dabur's median one-year-forward P/E
// since Apr-2021, house forwardMedian on reported EPS, every 5th week, no trough years, x the FMCG sector factor of 0.726
// (−27.4%, PLAYBOOK §7c, set 1-Dec-2026, excluding Dabur), nearest half-turn; bull/bear = 75th/25th percentile x the factor) and
// the EV/EBITDA cross-check (own trailing EV/EBITDA since Apr-2021 x the EV/EBITDA analogue, −26.4%). The forward P/E history
// uses our FY27E-28E EPS, so re-run after any forecast change, then node src/model.js DABUR.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'DABUR', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/DABUR\.ctx/.test(k)) delete require.cache[k];
  const X = require('./DABUR.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values Dabur: P/E (Anand Rathi 42x FY28E, PL 37x FY28E and BOBCAPS 40x Jun-28E, 29-Jul-2026; MNCL 36x FY28E and Emkay 35x Jun-28E, 30-Jul-2026; Motilal Oswal 35x Mar-28E, 7-May-2026). ${X.MULT.base}x = Dabur's ${n1(X.HX.med)}x median one-year-forward P/E since Apr-2021 (house forwardMedian, every 5th weekly close, ${X.HX.n} points; reported EPS, because the only exceptional item inside the forward window, FY26's ₹15.05 cr labour-code charge, is 0.8% of profit; EPS before exceptional items gives ${n1(X.HXB.med)}x; no trough years: forward EPS never fell below ${Math.round(Math.min(...X.troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak) times the FMCG sector factor for Dabur, set excluding itself (median of the other ten set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. No blend with Dabur's own de-rating (${pc1(X.ownDr)} on Screener's trailing series) and no growth adjustment (sensitivity rows only). Bull ${X.MULT.bull}x (75th percentile ${n1(X.HX.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HX.p25)}x x factor).`;
  const evWhy = `Counts net treasury at face value. Dabur's own trailing EV/EBITDA since Apr-2021 (market value less net treasury at the last March balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${X.SET_FACTOR_EV}%, same ten peers; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net treasury at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`DABUR.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js DABUR.`);
  } else console.log(`DABUR.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
