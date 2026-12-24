// CMPDI: write the derived multiples into assumptions.json. CMPDI.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since 1-Apr-2026 on daily closes x the government-owned consultants' same-window move, nearest half-turn; bull = no move;
// bear = own 25th percentile x the move) and the EV/EBITDA cross-check multiple (same rule).
// The multiples depend on our EPS and EBITDA, so run model -> val until it prints "unchanged".
// Usage: node tools/authoring/CMPDI.val.js (also run by CMPDI.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CMPDI', 'research', 'assumptions.json');

function syncMultiples() {
  ['./CMPDI.ctx', './CMPDI.ctx2'].forEach(f => delete require.cache[require.resolve(f)]);
  const X = require('./CMPDI.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CMPDI.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js CMPDI, then node tools/authoring/CMPDI.js.`);
  } else console.log(`CMPDI.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
