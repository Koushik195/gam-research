// Jubilant Ingrevia: write the derived multiples into assumptions.json. JUBLINGREA.ctx.js derives the P/E multiple (own one-year-
// forward P/E median since Apr-2021 excluding the FY24 trough, house forwardMedian, x the five-year move of the specialty-chemicals
// peer set, nearest half-turn; bull = the higher of base and the own median, bear = 25th percentile x the move) and the EV/EBITDA
// cross-check multiple. The own forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js JUBLINGREA` carries them into the report. Usage: node tools/authoring/JUBLINGREA.val.js (also run by JUBLINGREA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JUBLINGREA', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./JUBLINGREA.ctx')];
  delete require.cache[require.resolve('./JUBLINGREA.ctx2')];
  const X = require('./JUBLINGREA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`JUBLINGREA.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js JUBLINGREA, then node tools/authoring/JUBLINGREA.js.`);
  } else console.log(`JUBLINGREA.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
