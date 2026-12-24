// Delhivery: write the derived EV/EBITDA multiples into assumptions.json. DELHIVERY.ctx.js derives them (own one-year-forward EV/EBITDA
// median since 1-Apr-2025, the turnaround-rule window, x the logistics peers' EV/EBITDA move against their medians over the same window;
// nearest half-turn; bull = no move, bear = 25th percentile x move). This script stores them so the engine and the Excel model carry the
// same target. EBITDA does not depend on the multiple, so one pass converges; the next `node src/model.js DELHIVERY` reproduces the target.
// Usage: node tools/authoring/DELHIVERY.val.js (also run by DELHIVERY.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'DELHIVERY', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./DELHIVERY.ctx')];
  const X = require('./DELHIVERY.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const changed = !['base', 'bull', 'bear'].every(k => ev.multiple?.[k] === X.evMULT[k]);
  if (changed) {
    ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`DELHIVERY.val: updated. EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js DELHIVERY, then node tools/authoring/DELHIVERY.js.`);
  } else console.log(`DELHIVERY.val: unchanged. EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
