// COCHINSHIP: write the derived multiples into assumptions.json. COCHINSHIP.ctx.js derives the P/E multiple (own one-year-forward
// P/E median since Apr-2021, house forwardMedian, x the five-year move of the defence peer set from HAL.ctx.js (all seven; not in the set:
// COCHINSHIP), FY23 trough dates out, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple
// (own forward EV/EBITDA on the same dates, trough-year dates out, x the same five-year move). The own forward P/E uses our
// FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next `node src/model.js COCHINSHIP`
// carries them into the report. Usage: node tools/authoring/COCHINSHIP.val.js (also run by COCHINSHIP.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'COCHINSHIP', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./COCHINSHIP.ctx')];
  delete require.cache[require.resolve('./COCHINSHIP.ctx2')];
  const X = require('./COCHINSHIP.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`COCHINSHIP.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js COCHINSHIP, then node tools/authoring/COCHINSHIP.js.`);
  } else console.log(`COCHINSHIP.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
