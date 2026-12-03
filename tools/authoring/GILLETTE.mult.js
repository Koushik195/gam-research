// Gillette India: write the derived multiples into assumptions.json. GILLETTE.ctx.js / ctx2.js derive the P/E (Gillette's
// median one-year-forward P/E since Apr-2021 on the reporting year that applied on each date: July-June years before the
// financial-year change of 23-Jan-2025, April-March years after; every 5th weekly close; no trough years; x the FMCG sector
// factor of 0.726 (−27.4%, PLAYBOOK §7c, set 1-Dec-2026, excluding Gillette); nearest half-turn; bull/bear = 75th/25th
// percentile x the factor) and the EV/EBITDA cross-check (own trailing EV/EBITDA since Apr-2021 x the EV/EBITDA analogue,
// −26.4%). The forward history uses our FY27E-28E EPS, so re-run after any forecast change, then node src/model.js GILLETTE.
// Usage: node tools/authoring/GILLETTE.mult.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GILLETTE', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/GILLETTE\.ctx/.test(k)) delete require.cache[k];
  const X = require('./GILLETTE.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const { n1, n2, pc1, pc2 } = X;
  const minTrough = Math.round(Math.min(...X.troughRows.map(t => t.ratio)) * 100);
  const peWhy = `How the street values Gillette India: P/E. Coverage is thin; the two brokers that disclose a method both use it (YES Securities ~54x Mar-27E EPS, Feb-2025; Nirmal Bang 55x Sep-26E EPS, Nov-2024), and P/E is also the house default. ${X.MULT.base}x = Gillette's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (price ÷ EPS of the next full reporting year that applied on each date: the next July-June year before the financial-year change of 23-Jan-2025, the next April-March year after it; the June-2025 and June-2026 years, never reported as years, are rebuilt from four reported quarters at ₹${n2(X.JUN[2025])} and ₹${n2(X.JUN[2026])}; FY26 ₹${n2(X.MAR[2026])}; our FY27E-28E after that; reported EPS, because no exceptional items are shown in any year and the voluntary-retirement costs of the June-2024 year and FY26 are ~2-3% of profit; every 5th weekly close, ${X.HB.n} points; no trough years: forward EPS never fell below ${minTrough}% of its prior three-year peak) times the FMCG sector factor for Gillette, set excluding itself (median of the other ten set names' trailing P/E at the 30-Sep close vs their five-year medians: ${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. No blend with Gillette's own de-rating (${pc1(X.ownDr)} on Screener's trailing series) and no growth adjustment (sensitivity rows only). Regime break (margins and EPS stepped up from the Jun-2024 quarter): the base stays on the five-year rule; the post-break window (since 1-Apr-2024: ${n1(X.HBRK.med)}x x the peers' same-window move of ${X.FBRK}% = ${X.SENS.brk}x) is a sensitivity row. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value and is unaffected by the financial-year change (it uses trailing four quarters). Gillette's own trailing EV/EBITDA since Apr-2021 (market value less cash at the last balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${X.SET_FACTOR_EV}%, same ten peers; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash at Sep-2027. No EBITDA trough years in the window. It comes out above the P/E value because trailing multiples were paid while EBITDA was growing ~20% a year; they do not carry that growth forward the way a forward P/E on realised earnings does. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`GILLETTE.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js GILLETTE.`);
  } else console.log(`GILLETTE.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
