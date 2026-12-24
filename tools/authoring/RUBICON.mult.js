// Rubicon Research: write the derived multiples into assumptions.json. RUBICON.ctx.js derives the P/E (Rubicon's median
// one-year-forward P/E on every close from 1-Jan-2026 to 30-Sep-2026, x the nine pharma peers' same-window move, nearest
// half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check (median forward EV/EBITDA over the
// same closes x the peers' EV/EBITDA move). The forward history uses our FY27E/FY28E, so run this after every forecast change.
// Usage: TP_NOCHECK=1 node tools/authoring/RUBICON.mult.js ; then node src/model.js RUBICON (repeat until "unchanged").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RUBICON', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  delete require.cache[require.resolve('./RUBICON.ctx')];
  const X = require('./RUBICON.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const n1 = X.n1, f = X.k.toFixed(4), fe = X.kev.toFixed(4);
  const peWhy = `How the street values Rubicon: the only broker with a standing target (MOFSL, 15-Aug-2026) uses P/E (70x 12M forward). ${X.MULT.base}x = Rubicon's median one-year-forward P/E from 1-Jan-2026 to 30-Sep-2026 (listed 16-Oct-2025; the listing quarter skipped as in LGEINDIA; every close plus the 30-Sep close, ${X.HB.n} points; forward EPS = our FY27E/FY28E, no exceptional items) of ${n1(X.HB.med)}x x ${f} (nine pharma peers' trailing P/E at the 30-Sep close vs their medians over the same window, PLAYBOOK §7c, ${X.pc1(X.SECTOR)}) = ${n1(X.HB.med * X.k)}x, nearest half-turn. Bull ${X.MULT.bull}x / bear ${X.MULT.bear}x = 75th / 25th percentile (${n1(X.HB.p75)}x / ${n1(X.HB.p25)}x) x ${f}. Regime break: since 1-Jun-2026 the median is ${n1(X.HB_brk.med)}x (sensitivity, flagged). No own-move blend, no growth uplift. Written by RUBICON.mult.js.`;
  const evWhy = `Cross-check: Rubicon's median one-year-forward EV/EBITDA over the same closes (EV = market value + net debt; our next-year EBITDA, Screener basis) of ${n1(X.EVH.med)}x x ${fe} (the peers' EV/EBITDA move over the window, ${X.pc1(X.SECTOR_EV)}) = ${n1(X.EVH.med * X.kev)}x, nearest half-turn, on Sep-28E EBITDA less Sep-28E net debt. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x = 75th / 25th percentile x ${fe}.`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`RUBICON.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js RUBICON.`);
  } else console.log(`RUBICON.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
