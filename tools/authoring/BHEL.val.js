// BHEL: write the derived multiples into assumptions.json. BHEL.ctx.js derives the P/E multiple (turnaround rule: own
// one-year-forward P/E median since the 1-Apr-2024 break, house grid, x the electrical/capital-goods peers' move over the same
// window, nearest half-turn; bull = no move, bear = own 25th percentile x the move) and the EV/EBITDA cross-check multiple. EPS
// does not depend on the multiples, so one pass converges; the next `node src/model.js BHEL` carries them into the report.
// Usage: node tools/authoring/BHEL.val.js (also run by BHEL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BHEL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BHEL.ctx')];
  delete require.cache[require.resolve('./BHEL.ctx2')];
  const X = require('./BHEL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BHEL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BHEL, then node tools/authoring/BHEL.js.`);
  } else console.log(`BHEL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
