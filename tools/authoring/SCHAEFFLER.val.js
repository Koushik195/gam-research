// SCHAEFFLER: write the derived multiples into assumptions.json. SCHAEFFLER.ctx.js derives the P/E multiple (house forward P/E
// median since 1-Apr-2021, next full calendar year's EPS, x the five-year move of the Timken + BHEL.ctx.js capital-goods set with
// Timken on its standalone series, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA
// cross-check multiple. The forward P/E uses our CY26E-CY28E EPS, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js SCHAEFFLER` carries them into the report.
// Usage: node tools/authoring/SCHAEFFLER.val.js (also run by SCHAEFFLER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SCHAEFFLER', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./SCHAEFFLER.ctx')];
  delete require.cache[require.resolve('./SCHAEFFLER.ctx2')];
  const X = require('./SCHAEFFLER.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`SCHAEFFLER.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js SCHAEFFLER, then node tools/authoring/SCHAEFFLER.js.`);
  } else console.log(`SCHAEFFLER.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
