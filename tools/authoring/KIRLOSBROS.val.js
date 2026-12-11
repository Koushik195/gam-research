// KIRLOSBROS: write the derived multiples into assumptions.json. KIRLOSBROS.ctx.js derives the P/E multiple (one-year-forward P/E
// median on EPS before exceptionals since the Apr-2023 earnings break x the same-window move of the pump makers plus the BHEL.ctx.js
// capital-goods set, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple.
// The forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js KIRLOSBROS` carries them into the report.
// Usage: node tools/authoring/KIRLOSBROS.val.js (also run by KIRLOSBROS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KIRLOSBROS', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./KIRLOSBROS.ctx')];
  delete require.cache[require.resolve('./KIRLOSBROS.ctx2')];
  const X = require('./KIRLOSBROS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`KIRLOSBROS.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js KIRLOSBROS, then node tools/authoring/KIRLOSBROS.js.`);
  } else console.log(`KIRLOSBROS.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
