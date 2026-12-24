// Reliance Power: write the derived valuation inputs into assumptions.json. RPOWER.mult.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since 1-Apr-2021, FY24 trough excluded, × the ten Power names' five-year EV/EBITDA
// move −0.75%; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/B cross-check. Multiples do not change
// EBITDA, book or EPS, so one pass converges; the next `node src/model.js RPOWER` carries them in.
// Usage: node tools/authoring/RPOWER.val.js (also run by RPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RPOWER', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./RPOWER.mult')];
  const X = require('./RPOWER.mult');
  const { MULT, OWN, FAC, PBMULT, PBOWN, troughFys } = X;
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (EV = market value on the shares outstanding at each date + borrowings + minorities − cash − investments at the latest published March balance sheet, VIPL's debt removed once its EBITDA leaves the forward year; forward reported operating EBITDA; every weekly close; trough year ${troughFys.join(', ')} excluded): median ${f1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power names' EV/EBITDA move against their five-year medians (${pc1(FAC.ev)}; Reliance Power is outside the settled set) = ${f1(OWN.med * (1 + FAC.ev / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${f1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${f1(OWN.p25)}x × move).`;
  const op = as.valuation.parts.find(p => p.seg === 'power');
  op.multiple = { ...MULT }; op.note = why;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `GAM's method for private power producers (ADANIPOWER, NAVA): no broker has a current note on Reliance Power. Sep-28E operating EBITDA × ${MULT.base}x, less net debt at Sep-27E (including the defaulted Samalkot and CSP loans). ${why}`;
  const pb = M0.find(m => m.key === 'pb');
  pb.multiple = { ...PBMULT };
  pb.why = `Own P/B on forward book since 1-Apr-2021: median ${f2(PBOWN.med)}x, × the ten Power names' P/B move against their five-year medians (${pc1(FAC.pb)}; Screener's P/B series is rounded to 0.1x, cross-check only) = ${PBMULT.base}x Sep-28E book (bull ${PBMULT.bull}x, bear ${PBMULT.bear}x at the 75th/25th percentiles).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`RPOWER.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/B ${JSON.stringify(PBMULT)}. Re-run node src/model.js RPOWER, then node tools/authoring/RPOWER.js.`); }
  else console.log(`RPOWER.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/B ${JSON.stringify(PBMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
