// HFCL: write the derived multiples into assumptions.json. HFCL.ctx.js derives the P/E multiple (own one-year-
// forward P/E median since Apr-2021, house forwardMedian, x the five-year move of the widened telecom-equipment + cables peer set, nearest
// half-turn; bull = the higher of base and the own median, bear = 25th percentile x the move) and the EV/EBITDA cross-check multiple. The own forward
// P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next `node src/model.js HFCL`
// carries them into the report. Usage: node tools/authoring/HFCL.val.js (also run by HFCL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HFCL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./HFCL.ctx')];
  const X = require('./HFCL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`HFCL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js HFCL, then node tools/authoring/HFCL.js.`);
  } else console.log(`HFCL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
