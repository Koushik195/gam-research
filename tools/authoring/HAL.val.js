// HAL: write the derived multiples into assumptions.json. HAL.ctx.js / ctx2.js derive the P/E multiple (own one-year-forward
// P/E median since Apr-2021, house forwardMedian, x the five-year move of the defence peer set, nearest half-turn; bull / bear =
// own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple. The own forward P/E uses our FY27E-FY29E EPS,
// which do not depend on the multiples, so one pass converges; the next `node src/model.js HAL` carries them into the report.
// Usage: node tools/authoring/HAL.val.js (also run by HAL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HAL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./HAL.ctx')];
  const X = require('./HAL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`HAL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js HAL, then node tools/authoring/HAL.js.`);
  } else console.log(`HAL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
