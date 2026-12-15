// Eris Lifesciences: write the derived inputs into assumptions.json, from ERIS.ctx.js / ERIS.val.js:
//   (1) revenueGrowth and ebitdaMargin from the business-line build, (2) interest from our net-debt path (8.1% on average gross
//   debt), (3) the P/E multiples: Eris's median one-year-forward P/E since Apr-2021 on EPS to shareholders before one-off items
//   (FY26 ex the ₹150 cr DTL credit and the labour-code charge) x the pharma factor 1.082 (names outside the nine-peer set,
//   PLAYBOOK §7c A21), nearest half-turn; bull/bear = 75th/25th percentile x the factor; translated into the engine's multiple
//   on its pre-minority EPS; (4) the EV/EBITDA cross-check multiples (trailing EV/EBITDA median since Apr-2021 x 1.075).
// Run, then rebuild the model; repeat (mult → model) until it prints "unchanged" (interest and the FY27-28E EPS in the
// P/E history depend on the model).   Usage: node tools/authoring/ERIS.mult.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ERIS', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./ERIS.ctx', './ERIS.val']) delete require.cache[require.resolve(m)];
  const X = require('./ERIS.val');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c, tol = 0) => ['base', 'bull', 'bear'].every(key => Math.abs((a?.[key] ?? -99) - c[key]) <= tol);
  const sameArr = (a, c, tol) => a.length === c.length && a.every((v, i) => Math.abs(v - c[i]) <= tol);
  const changed = !same(pe.multiple, X.ENGINE, 0.005) || !same(ev.multiple, X.EVM) || !sameArr(as.revenueGrowth, X.growthFromBuild, 0.05) || !sameArr(as.ebitdaMargin, X.marginFromBuild, 0.05) || !sameArr(as.interest, X.intBuild, 1.5);
  pe.why = `How the street values Eris: two of the three notes standing on 30-Sep-2026 use P/E (BOBCAPS 28x Jun-28E EPS, Motilal Oswal 25x 12-month-forward EPS; PL uses 17x FY28E EV/EBITDA). ${X.MULT.base}x Sep-28E EPS to shareholders = Eris's ${X.n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 on EPS before one-off items (FY26 excludes the ₹150 cr deferred-tax credit and the ₹17 cr labour-code charge; PLAYBOOK §4; no trough years) x the pharma sector factor of ${X.k} (nine-peer set's trailing P/E at the 30-Sep close vs five-year medians: +8.2% for names outside the set, §7c A21) = ${X.n1(X.HB.med * X.k)}x, nearest half-turn. Bull ${X.MULT.bull}x / bear ${X.MULT.bear}x = 75th / 25th percentile (${X.n1(X.HB.p75)}x / ${X.n1(X.HB.p25)}x) x the factor. The engine values its EPS before minorities, so the multiple here is the equivalent on engine EPS (${X.MULT.base}x x owners' ÷ engine Sep-28E EPS = ${X.ENGINE.base}x). Checked in ERIS.val.js; written by ERIS.mult.js.`;
  ev.why = `Cross-check (PL's method). Eris's median trailing EV/EBITDA since Apr-2021 is ${X.n1(X.HEV.med)}x (Screener); x the EV/EBITDA analogue of the sector factor (+7.5%, §7c A21) = ${X.n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) less net debt at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x = 75th / 25th percentile x the factor.`;
  if (changed) { pe.multiple = { ...X.ENGINE }; ev.multiple = { ...X.EVM }; as.revenueGrowth = X.growthFromBuild.slice(); as.ebitdaMargin = X.marginFromBuild.slice(); as.interest = X.intBuild.slice(); }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ERIS.mult: ${changed ? 'updated' : 'unchanged'}. growth ${as.revenueGrowth} margin ${as.ebitdaMargin} interest ${as.interest} | P/E ${JSON.stringify(X.MULT)} → engine ${JSON.stringify(X.ENGINE)} | EV ${JSON.stringify(X.EVM)}.${changed ? ' Re-run node src/model.js ERIS.' : ''}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
