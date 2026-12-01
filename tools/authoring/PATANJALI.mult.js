// Patanjali Foods: write the derived multiples into assumptions.json. PATANJALI.ctx2.js derives the P/E (median one-year-forward
// P/E since Apr-2021 on the post-bonus basis, over EPS before one-offs (FY26 exceptional items and the ₹788 cr earlier-year tax
// credit removed); house sampling and median; no trough years; x the FMCG sector factor for names outside the set, -28.3%
// (PLAYBOOK §7c, 1-Dec-2026), nearest half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA cross-check
// multiple (Screener's trailing EV/EBITDA since Apr-2021, standalone series, x the EV/EBITDA factor of -27.9%). The forward P/E
// history uses our FY27E-28E EPS, so re-run after any forecast change.
// Usage: node tools/authoring/PATANJALI.mult.js, then node src/model.js PATANJALI.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PATANJALI', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./PATANJALI.ctx', './PATANJALI.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./PATANJALI.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2 } = X;
  const peWhy = `How the street values Patanjali Foods: P/E is the method of the dated note that discloses one (Systematix 36x Dec-27E EPS, 18-Mar-2026; an unnamed Jan-2026 Buy also used 38x Sep-27E EPS); Jefferies (Buy ₹560, 3-Jun-2026) uses a SOTP. ${X.MULT.base}x = Patanjali's ${n1(X.HB.med)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; Screener prices and EPS, both on the post-bonus basis (2:1, Sep-2025); EPS before one-offs, i.e. FY26 without the ₹199 cr exceptional items and the ₹788 cr tax credit for earlier years; no trough years) times the FMCG sector factor for names outside the set (median of the eleven set names' trailing P/E at the 30-Sep close vs their five-year medians: ${pc2(X.SET_FACTOR)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. The reported-EPS median (${n1(X.HR.med)}x) and the post-FPO (${n1(X.HW.fpo.med)}x), post-HPC (${n1(X.HW.hpc.med)}x) and last-12-month (${n1(X.HW.ltm.med)}x) windows with the peers' same-window moves are sensitivity rows. No blend with the stock's own de-rating (${pc1(X.ownDr)} on our forward basis) and no growth adjustment. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HB.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HB.p25)}x x factor).`;
  const evWhy = `Counts net debt at face value and ignores other income. Screener's trailing EV/EBITDA for Patanjali since Apr-2021 (standalone series; the consolidated one is blank for FY20-24) has a median of ${n1(X.HEV.med)}x; times the FMCG EV/EBITDA factor for names outside the set (${pc1(X.SET_FACTOR_EV)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) less net debt. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`PATANJALI.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}. Re-run node src/model.js PATANJALI.`);
  } else console.log(`PATANJALI.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.EVM)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
