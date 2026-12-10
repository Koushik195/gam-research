// GRSE: write the derived multiples into assumptions.json. GRSE.ctx.js derives the P/E multiple (own one-year-forward P/E median
// since Apr-2021, house forwardMedian, no trough years, x the five-year move of the defence peer set from HAL.ctx.js excluding GRSE,
// nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple (own forward
// EV/EBITDA since Apr-2023 x the same-window move). The own forward P/E uses our FY27E-FY29E EPS, which do not depend on the
// multiples, so one pass converges; the next `node src/model.js GRSE` carries them into the report.
// Usage: node tools/authoring/GRSE.val.js (also run by GRSE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GRSE', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./GRSE.ctx')];
  delete require.cache[require.resolve('./GRSE.ctx2')];
  const X = require('./GRSE.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`GRSE.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js GRSE, then node tools/authoring/GRSE.js.`);
  } else console.log(`GRSE.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
