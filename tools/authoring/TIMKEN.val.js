// TIMKEN: write the derived multiples into assumptions.json. TIMKEN.ctx.js derives the P/E multiple (own one-year-forward
// P/E median since 1-Apr-2021 on EPS before the FY25 one-off, computed suffix-safe on the house grid, x the five-year move of the
// bearing + capital-goods peer set (Schaeffler + BHEL.ctx.js six), nearest half-turn; bull / bear = own 75th / 25th percentile x
// the move) and the EV/EBITDA cross-check multiple. The forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples,
// so one pass converges; the next `node src/model.js TIMKEN` carries them into the report.
// Usage: node tools/authoring/TIMKEN.val.js (also run by TIMKEN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TIMKEN', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./TIMKEN.ctx')];
  delete require.cache[require.resolve('./TIMKEN.ctx2')];
  const X = require('./TIMKEN.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TIMKEN.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js TIMKEN, then node tools/authoring/TIMKEN.js.`);
  } else console.log(`TIMKEN.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
