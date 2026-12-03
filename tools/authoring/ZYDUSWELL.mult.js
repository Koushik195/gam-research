// Zydus Wellness: write the derived multiples into assumptions.json. ZYDUSWELL.ctx2/ctx3.js derive the P/E (median
// one-year-forward P/E since Apr-2021 on Screener's split-adjusted prices over EPS before exceptional items on 31.816 cr
// post-split shares, reported basis: after brand amortisation and at the tax rate booked; house sampling and median; no
// trough years; x the FMCG sector factor for a name outside the set, -28.3% (PLAYBOOK §7c, 1-Dec-2026); nearest
// half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check multiple (Screener's trailing
// EV/EBITDA since Apr-2021 x the EV/EBITDA factor of -27.9%). The forward P/E history uses our FY27E-28E EPS, so re-run
// after any forecast change. Usage: node tools/authoring/ZYDUSWELL.mult.js, then node src/model.js ZYDUSWELL.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ZYDUSWELL', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./ZYDUSWELL.ctx', './ZYDUSWELL.ctx2', './ZYDUSWELL.ctx3']) delete require.cache[require.resolve(m)];
  const X = require('./ZYDUSWELL.ctx3');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2, SENS } = X;
  const peWhy = `How the street values Zydus Wellness: P/E is the yardstick of two of the four brokers that disclose a method (Anand Rathi 30x FY28E reported EPS, 4-Feb-2026; Sharekhan a one-year-forward P/E band on reported EPS, 11-Nov-2025); Motilal Oswal uses a sum of the parts on EV/EBITDA and states it as 30x FY28E P/E (4-Aug-2026); ICICI Securities uses a DCF. ${X.MULT.base}x = Zydus Wellness' ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; Screener prices, already divided by 5 before the 18-Sep-2025 record date of the 1:5 share sub-division, over EPS before exceptional items on the same 31.816 cr post-split shares; reported EPS, after amortisation of acquired brands and at the tax rate booked, in history and forecasts alike; no trough years) times the FMCG sector factor for a name outside the eleven-name set (median of the eleven names' trailing P/E at the 30-Sep close vs their five-year medians: ${pc1(X.SET_FACTOR)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. Sensitivity rows, not in the base: reported EPS incl. exceptional items ${SENS.rep.mult}x; adjusted EPS before brand amortisation ${SENS.adj.mult}x on ₹${n1(SENS.adj.eps)} = ₹${SENS.adj.value}; EPS at a normal 25% tax rate in every year ${SENS.tax.mult}x = ₹${SENS.tax.value}; both ${SENS.norm.mult}x on ₹${n1(SENS.norm.eps)} = ₹${SENS.norm.value}; the window since the Comfort Click deal ${SENS.post.mult}x = ₹${SENS.post.value}. No blend with the stock's own move (${pc1(X.ownDr)} on our forward basis) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `The yardstick of Motilal Oswal's sum of the parts (30x India, 20x Comfort Click on FY28E EBITDA); free of the amortisation and tax-rate distortions in EPS. Screener's trailing EV/EBITDA for Zydus Wellness since Apr-2021 has a median of ${n1(X.HEV.med)}x; times the FMCG EV/EBITDA factor for names outside the set (${pc1(X.SET_FACTOR_EV)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) less net debt at that date (incl. leases and the Comfort Click deferred consideration). Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ZYDUSWELL.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js ZYDUSWELL.`);
  } else console.log(`ZYDUSWELL.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
