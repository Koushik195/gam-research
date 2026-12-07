// CGPOWER: write the derived multiples into assumptions.json. CGPOWER.ctx.js derives the P/E multiple (own one-year-forward
// P/E median on EPS before exceptional items since 1-Apr-2022, the turnaround window, x the electrical-equipment peers' move
// over the same window from BHEL.ctx.js's set excluding CG Power, nearest half-turn; bull / bear = own 75th / 25th percentile
// x the move) and the EV/EBITDA cross-check multiple. The forward P/E uses our FY27E-FY29E EPS, which do not depend on the
// multiples, so one pass converges; the next `node src/model.js CGPOWER` carries them into the report.
// Usage: node tools/authoring/CGPOWER.val.js (also run by CGPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CGPOWER', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./CGPOWER.ctx')];
  delete require.cache[require.resolve('./CGPOWER.ctx2')];
  const X = require('./CGPOWER.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CGPOWER.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js CGPOWER, then node tools/authoring/CGPOWER.js.`);
  } else console.log(`CGPOWER.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
