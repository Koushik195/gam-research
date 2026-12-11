// BEML: write the derived multiples into assumptions.json. BEML.ctx.js derives the P/E multiple (own one-year-forward P/E median
// since Apr-2021, house forwardMedian with the FY26 trough year left out, x the five-year move of the full defence peer set from
// HAL.ctx.js (BEML is not in it), nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check
// multiple (own forward EV/EBITDA on the same dates x the same move). The own forward P/E uses our FY27E-FY29E EPS, which do not
// depend on the multiples, so one pass converges; the next `node src/model.js BEML` carries them into the report.
// Usage: node tools/authoring/BEML.val.js (also run by BEML.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BEML', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BEML.ctx')];
  delete require.cache[require.resolve('./BEML.ctx2')];
  const X = require('./BEML.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BEML.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BEML, then node tools/authoring/BEML.js.`);
  } else console.log(`BEML.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
