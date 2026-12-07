// LG Electronics India: write the derived multiples into assumptions.json. LGEINDIA.ctx.js derives the P/E multiple
// (own one-year-forward P/E median on every daily close from 1-Jan-2026, after the listing-premium quarter, to 30-Sep-2026 x the
// appliance and electrical peers' move against their medians over the same window, nearest half-turn; bull = no sector move,
// bear = 25th percentile x the move) and the EV/EBITDA cross-check multiple. The own forward P/E uses our FY27E/FY28E EPS, which
// does not depend on the multiples, so one pass converges; the next `node src/model.js LGEINDIA` carries them into the report.
// Usage: node tools/authoring/LGEINDIA.val.js   (also run by LGEINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LGEINDIA', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./LGEINDIA.ctx')];
  const X = require('./LGEINDIA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`LGEINDIA.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js LGEINDIA, then node tools/authoring/LGEINDIA.js.`);
  } else console.log(`LGEINDIA.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
