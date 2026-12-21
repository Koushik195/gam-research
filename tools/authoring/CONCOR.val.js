// CONCOR: write the derived multiples into assumptions.json. CONCOR.ctx.js derives the EV/EBITDA multiple (own one-year-forward
// EV/EBITDA median since Apr-2021 x the logistics set's five-year move, nearest half-turn; bull = no move; bear = 25th percentile
// x move) and the P/E cross-check multiple (same rule on forward P/E). The multiples depend on our EPS and EBITDA, so run
// model -> val until it prints "unchanged". Usage: node tools/authoring/CONCOR.val.js (also run by CONCOR.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CONCOR', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./CONCOR.ctx')];
  const X = require('./CONCOR.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CONCOR.val: updated. EV/EBITDA ${JSON.stringify(X.evMULT)}, P/E ${JSON.stringify(X.MULT)}. Re-run node src/model.js CONCOR, then node tools/authoring/CONCOR.js.`);
  } else console.log(`CONCOR.val: unchanged. EV/EBITDA ${JSON.stringify(X.evMULT)}, P/E ${JSON.stringify(X.MULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
