// Tata Consumer Products: write the derived multiples into assumptions.json. TATACONSUM.ctx2.js derives the P/E (median
// one-year-forward P/E since Apr-2021 on Screener's rights-adjusted prices over EPS before exceptional items on the same
// post-rights basis, reported EPS incl. brand amortisation; house sampling and median; no trough years; x the FMCG sector
// factor for TATACONSUM, set excluding itself, -28.95% (PLAYBOOK §7c, 1-Dec-2026), nearest half-turn; bull/bear =
// 75th/25th percentile x the factor) and the EV/EBITDA cross-check multiple (Screener's trailing EV/EBITDA since Apr-2021
// x the EV/EBITDA factor of -30.0%). The forward P/E history uses our FY27E-28E EPS, so re-run after any forecast change.
// Usage: node tools/authoring/TATACONSUM.mult.js, then node src/model.js TATACONSUM.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATACONSUM', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./TATACONSUM.ctx', './TATACONSUM.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./TATACONSUM.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values Tata Consumer: P/E is the majority method among notes that disclose one (BOBCAPS 55x Jun-28E reported EPS, 26-Jul-2026; ICICI Direct 56x FY28E adjusted EPS, 27-Jul-2026; Systematix quotes 56x/48x FY27E/FY28E); Motilal Oswal alone uses a SOTP on segment EV/EBITDA. ${X.MULT.base}x = Tata Consumer's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; Screener prices, which are adjusted for the bonus element of the Aug-2024 rights issue, over EPS before exceptional items on the same post-rights basis, FY20-24 x ${X.RF}; reported EPS including Capital Foods/Organic India brand amortisation, the basis of our forecasts; no trough years) times the FMCG sector factor for TATACONSUM, set excluding itself (median of the ten other set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.pc2(X.SET_FACTOR)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. Reported-EPS (${n1(X.HR.med)}x) and amortisation-adjusted (${n1(X.HA.med)}x) medians are sensitivity rows. No blend with the stock's own de-rating (${pc1(X.ownDr)} on our forward basis, ${pc1(X.ownDrScr)} on Screener's trailing series) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value and ignores other income and the Starbucks JV. Screener's trailing EV/EBITDA for Tata Consumer since Apr-2021 has a median of ${n1(X.HEV.med)}x; times the FMCG EV/EBITDA factor for TATACONSUM (${X.pc1(X.SET_FACTOR_EV)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TATACONSUM.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js TATACONSUM.`);
  } else console.log(`TATACONSUM.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
