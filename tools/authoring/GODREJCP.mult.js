// Godrej Consumer Products: write the derived multiples into assumptions.json. GODREJCP.ctx.js derives the P/E (GCPL's
// median one-year-forward P/E since Apr-2021 on EPS before exceptional items; house sampling and median; no trough years on
// that basis; x the FMCG sector factor for GODREJCP, set excluding itself, -27.4% (PLAYBOOK §7c, 1-Dec-2026), nearest
// half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check multiple (own trailing EV/EBITDA
// history, x the EV/EBITDA factor of -26.4%). The forward P/E history uses our FY27E-28E EPS, so re-run after any forecast
// change. Usage: node tools/authoring/GODREJCP.mult.js, then node src/model.js GODREJCP.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GODREJCP', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  delete require.cache[require.resolve('./GODREJCP.ctx')];
  const X = require('./GODREJCP.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values GCPL: P/E (Motilal Oswal 35x Sep-28E, 2-Sep-2026; HDFC Securities 37x Sep-27E, 3-Sep-2026; Emkay 43x Sep-28E, 31-Aug-2026; HSBC 40x and CLSA 32x, 12-Aug-2026; JM Financial 45x FY28E, 3-Jul-2026; no house we found uses another method). ${X.MULT.base}x = GCPL's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; EPS before exceptional items, because FY24 reported EPS (−₹5.5) carried ₹2,477 cr of Africa impairments and East Africa sale losses with no tax relief; no trough years on this basis) times the FMCG sector factor for GODREJCP, set excluding itself (median of the ten other set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. The reported-EPS median (FY24 dropped as a trough year) is a sensitivity row (house forwardMedian ${n1(X.FM.median)}x). No blend with GCPL's own de-rating (${pc1(X.ownDr)} on our forward basis, ${pc1(X.ownDrScr)} on Screener's trailing series) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net debt at face value and ignores other income. GCPL's own trailing EV/EBITDA since Apr-2021 (market value plus net debt, over trailing EBITDA) has a median of ${n1(X.HEV.med)}x (Screener's series ${n1(X.HEVS.med)}x); times the FMCG EV/EBITDA factor for GODREJCP (${X.SET_FACTOR_EV}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) less net debt at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`GODREJCP.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js GODREJCP.`);
  } else console.log(`GODREJCP.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
