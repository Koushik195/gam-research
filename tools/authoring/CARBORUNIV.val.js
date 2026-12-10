// CARBORUNIV: write the derived multiples into assumptions.json. CARBORUNIV.ctx.js derives the P/E multiple (forward P/E median on EPS
// before exceptional items since Apr-2021 x the five-year move of Grindwell Norton plus the BHEL.ctx.js capital-goods set, nearest
// half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple. The forward P/E
// uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js CARBORUNIV` carries them into the report.
// Usage: node tools/authoring/CARBORUNIV.val.js (also run by CARBORUNIV.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CARBORUNIV', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./CARBORUNIV.ctx')];
  delete require.cache[require.resolve('./CARBORUNIV.ctx2')];
  const X = require('./CARBORUNIV.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CARBORUNIV.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js CARBORUNIV, then node tools/authoring/CARBORUNIV.js.`);
  } else console.log(`CARBORUNIV.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
