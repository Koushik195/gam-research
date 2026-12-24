// Pfizer Ltd: write the derived multiples into assumptions.json. PFIZER.ctx.js derives the P/E (Pfizer's median one-year-forward
// P/E since Apr-2021 on EPS before exceptional items, house sampling and median, no trough years; x the pharma sector factor of
// 1.082 for names outside the nine-company set (PLAYBOOK §7c, A21), nearest half-turn; bull/bear = 75th/25th percentile x the
// factor) and the EV/EBITDA cross-check multiple (own trailing EV/EBITDA on operating EBITDA with net cash deducted, x the
// EV/EBITDA factor of 1.075). The forward P/E history uses our FY27E-28E EPS, so re-run after any forecast change.
// Usage: node tools/authoring/PFIZER.mult.js, then node src/model.js PFIZER.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PFIZER', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  delete require.cache[require.resolve('./PFIZER.ctx')];
  const X = require('./PFIZER.ctx');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const n1 = X.n1;
  const peWhy = `How the street values Pfizer: P/E (ICICI Direct 28x FY28E EPS, 29-Jul-2026; Nirmal Bang 28x Jun-28E EPS, 28-Jul-2026; ICICI Securities does not disclose its method, ~27.6x FY28E implied). ${X.MULT.base}x = Pfizer's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 on EPS before exceptional items (the FY23 Upjohn gain, the FY25 Thane gain and the FY26 separation charge are material; house sampling and median; no trough years) times the pharma sector factor of ${X.k} (Pfizer is outside the nine-company set, so the median of all nine names' trailing P/E at the 30-Sep close vs their five-year medians: +${X.SET_FACTOR}%, PLAYBOOK §7c; our reproduction ${X.pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. The house forwardMedian on reported EPS is ${n1(X.FM.median)}x (sensitivity row). No blend with Pfizer's own de-rating (${X.pc1(X.ownDr)}) and no growth or returns adjustment (sensitivity rows only); the post-Apr-2023 window (${n1(X.post23.med)}x, after the Upjohn exit) is a flagged sensitivity. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net cash at face value and ignores other income. Pfizer's own trailing EV/EBITDA since Apr-2021 (market value less March cash and bank balances net of borrowings, after each August dividend, over operating EBITDA before other income) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA factor for names outside the set (+${X.SET_FACTOR_EV}%, PLAYBOOK §7c; our reproduction ${X.pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`PFIZER.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js PFIZER.`);
  } else console.log(`PFIZER.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
