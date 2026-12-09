// THERMAX: write the derived multiples into assumptions.json. THERMAX.ctx.js derives the P/E multiple (house one-year-forward
// P/E median since Apr-2021 x the capital-goods peers' five-year move from BHEL.ctx.js's set excluding Thermax, nearest
// half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple. The forward P/E
// uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js THERMAX` carries them into the report.
// Usage: node tools/authoring/THERMAX.val.js (also run by THERMAX.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'THERMAX', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./THERMAX.ctx')];
  delete require.cache[require.resolve('./THERMAX.ctx2')];
  const X = require('./THERMAX.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`THERMAX.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js THERMAX, then node tools/authoring/THERMAX.js.`);
  } else console.log(`THERMAX.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
