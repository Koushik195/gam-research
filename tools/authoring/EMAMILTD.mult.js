// Emami: write the derived multiples into assumptions.json. EMAMILTD.ctx.js derives the P/E (Emami's median one-year-forward
// P/E since Apr-2021, house forwardMedian on reported EPS, every 5th week, no trough years, x the FMCG sector factor of
// 0.7195 (−28.05%, PLAYBOOK §7c, set 1-Dec-2026, excluding Emami), nearest half-turn; bull/bear = 75th/25th percentile x the
// factor) and the EV/EBITDA cross-check (Screener's trailing EV/EBITDA since Apr-2021 x the EV/EBITDA analogue, −28.5%).
// The forward P/E history uses our FY27E-28E EPS, so re-run after any forecast change, then node src/model.js EMAMILTD.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'EMAMILTD', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const key of Object.keys(require.cache)) if (/EMAMILTD\.ctx/.test(key)) delete require.cache[key];
  const X = require('./EMAMILTD.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values Emami: P/E on roughly Mar-28E to Jun-28E earnings (HDFC Securities 25x Jun-28E and PL 20x Jun-28E on reported EPS; Motilal Oswal 25x Mar-28E on EPS with brand amortisation added back; all 4/5-Aug-2026). Two of the three use reported EPS, so reported EPS (after brand amortisation, at the tax rate charged) is our basis for both the history and the forecasts. ${X.MULT.base}x = Emami's ${n1(X.HX.med)}x median one-year-forward P/E since Apr-2021 (house forwardMedian, every 5th weekly close, ${X.HX.n} points; exceptional items inside the forward window are ~1% of profit, not material, so reported EPS is used (before them the median is ${n1(X.HXB.med)}x, ${X.SENS.bei}x after the factor); no trough years: forward EPS never fell below ${Math.round(Math.min(...X.troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak, even with the FY27 tax reset) times the FMCG sector factor for Emami, set excluding itself (median of the other ten set names' trailing P/E at the 30-Sep close vs their five-year medians: ${pc2(X.SET_FACTOR)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. The history mixes years taxed at 6-10% (FY23-26) with forecasts taxed at ~26%: a regime break published on the rule as written; the post-break window (${X.SENS.post}x), a tax-normalised history (${X.SENS.norm}x) and the adjusted-EPS basis (${X.SENS.adj}x on adjusted EPS) are sensitivity rows. No blend with Emami's own de-rating (${pc1(X.ownDr)} on Screener's trailing series) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HX.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HX.p25)}x x factor).`;
  const evWhy = `Counts net treasury (with the MAT credit at present value) at face value. Screener's trailing EV/EBITDA for Emami since Apr-2021 has a median of ${n1(X.HEV.med)}x; times the EV/EBITDA analogue of the sector factor (${pc1(X.SET_FACTOR_EV)}, same ten peers; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net treasury at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor). EV/EBITDA is before tax, so it does not see the tax reset.`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`EMAMILTD.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js EMAMILTD.`);
  } else console.log(`EMAMILTD.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
