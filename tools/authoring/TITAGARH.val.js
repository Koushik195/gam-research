// TITAGARH: write the derived multiples into assumptions.json. TITAGARH.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since 1-Apr-2023 (turnaround rule) on EPS before the Firema exit items, x the railway set's move over the same window,
// nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check (own forward EV/EBITDA on the
// same dates x the same move). The own forward P/E uses our FY27E-FY28E EPS, which do not depend on the multiples, so one pass
// converges; the next `node src/model.js TITAGARH` carries them into the report.
// Usage: node tools/authoring/TITAGARH.val.js (also run by TITAGARH.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TITAGARH', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./TITAGARH.ctx')];
  delete require.cache[require.resolve('./TITAGARH.ctx2')];
  const X = require('./TITAGARH.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TITAGARH.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js TITAGARH, then node tools/authoring/TITAGARH.js.`);
  } else console.log(`TITAGARH.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
