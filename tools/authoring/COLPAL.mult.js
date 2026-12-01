// Colgate-Palmolive (India): write the derived multiples into assumptions.json. COLPAL.ctx.js derives the P/E (Colgate's median
// one-year-forward P/E since Apr-2021 on EPS before one-offs, every 5th week, no trough years, x the FMCG sector factor of
// 0.7105 (−28.95%, PLAYBOOK §7c, set 1-Dec-2026, excluding Colgate), nearest half-turn; bull/bear = 75th/25th percentile x the
// factor) and the EV/EBITDA cross-check (own trailing EV/EBITDA since Apr-2021 x the EV/EBITDA analogue, −30.0%). The forward
// P/E history uses our FY27E-28E EPS, so re-run after any forecast change, then node src/model.js COLPAL.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'COLPAL', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/COLPAL\.ctx/.test(k)) delete require.cache[k];
  const X = require('./COLPAL.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, n2, pc1, pc2 } = X;
  const minTrough = Math.round(Math.min(...X.troughCheck.map(t => t.ratio)) * 100);
  const peWhy = `How the street values Colgate: P/E (Motilal Oswal 40x, PL 38x Mar-28E, Emkay 35x Jun-28E and MNCL 40x FY28E, all 29-Jul-2026; Axis, ICICI Securities, DRChoksey and CLSA do not disclose a method in what we could read). ${X.MULT.base}x = Colgate's ${n1(X.HX.med)}x median one-year-forward P/E since Apr-2021 on EPS before one-offs (exceptional severance and labour-code charges in FY23, FY24 and FY26, and interest on income-tax refunds in FY25-26, each after tax: FY23 ₹${n2(X.epsEx[2023])}, FY24 ₹${n2(X.epsEx[2024])}, FY25 ₹${n2(X.epsEx[2025])}, FY26 ₹${n2(X.epsEx[2026])}; every 5th weekly close, ${X.HX.n} points; the reported-EPS house forwardMedian is ${n1(X.HR.med)}x, a sensitivity row; no trough years: forward EPS never fell below ${minTrough}% of its prior three-year peak) times the FMCG sector factor for Colgate, set excluding itself (median of the other ten set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. No blend with Colgate's own de-rating (${pc1(X.ownDr)} on Screener's trailing series) and no growth adjustment (sensitivity rows only). Bull ${X.MULT.bull}x (75th percentile ${n1(X.HX.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HX.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value. Colgate's own trailing EV/EBITDA since Apr-2021 (market value less net cash at the last March balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${X.SET_FACTOR_EV}%, same ten peers; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net treasury at Sep-2027. No EBITDA trough years in the window. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`COLPAL.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js COLPAL.`);
  } else console.log(`COLPAL.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
