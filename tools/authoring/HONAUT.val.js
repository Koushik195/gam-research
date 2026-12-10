// HONAUT: write the derived multiples into assumptions.json. HONAUT.ctx.js derives the P/E multiple (own one-year-forward
// P/E median since 1-Apr-2021 from the house forwardMedian x the capital-goods peers' five-year move from BHEL.ctx.js's set
// (HAIL is not in the set, so all six), nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA
// cross-check multiple. The forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js HONAUT` carries them into the report.
// Usage: node tools/authoring/HONAUT.val.js (also run by HONAUT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HONAUT', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./HONAUT.ctx')];
  delete require.cache[require.resolve('./HONAUT.ctx2')];
  const X = require('./HONAUT.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`HONAUT.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js HONAUT, then node tools/authoring/HONAUT.js.`);
  } else console.log(`HONAUT.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
