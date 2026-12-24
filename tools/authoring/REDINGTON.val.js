// Redington: write the derived multiples into assumptions.json. REDINGTON.mult.js derives the P/E multiple (own forward P/E median
// since Apr-2021 on EPS before exceptional items x the IT set's five-year move, nearest half-turn; bull/bear = 75th/25th percentile
// x the same move) and the EV/EBITDA cross-check multiple; this script stores them in the valuation block so the engine and the
// Excel model carry the same target. Run node src/model.js REDINGTON afterwards. Usage: node tools/authoring/REDINGTON.val.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'REDINGTON', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./REDINGTON.mult')];
  const X = require('./REDINGTON.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT.pe) || !same(ev.multiple, X.MULT.ev);
  if (changed) {
    pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`REDINGTON.val: updated. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}. Re-run node src/model.js REDINGTON, then node tools/authoring/REDINGTON.js.`);
  } else console.log(`REDINGTON.val: unchanged. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
