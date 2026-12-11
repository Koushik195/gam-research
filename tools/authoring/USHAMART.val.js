// USHAMART: write the derived multiples into assumptions.json. USHAMART.ctx.js derives the P/E multiple (forward P/E median on EPS
// before exceptional items and discontinued operations since Apr-2021 x the five-year move of Bharat Wire Ropes plus the WELCORP.ctx.js steel-pipes set, nearest
// half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple. The forward P/E
// uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js USHAMART` carries them into the report.
// Usage: node tools/authoring/USHAMART.val.js (also run by USHAMART.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'USHAMART', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./USHAMART.ctx')];
  delete require.cache[require.resolve('./USHAMART.ctx2')];
  const X = require('./USHAMART.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`USHAMART.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js USHAMART, then node tools/authoring/USHAMART.js.`);
  } else console.log(`USHAMART.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
