// RITES: write the derived multiples into assumptions.json. RITES.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since Apr-2021 x the railway-PSU set's five-year move, nearest half-turn; bull = no move; bear = the lowest trailing
// P/E among the railway PSUs today) and the EV/EBITDA cross-check multiple (same rule; bear = the lowest of the railway PSUs' trailing EV/EBITDA today).
// The multiples depend on our EPS and EBITDA, so run model -> val until it prints "unchanged".
// Usage: node tools/authoring/RITES.val.js (also run by RITES.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RITES', 'research', 'assumptions.json');

function syncMultiples() {
  ['./RITES.ctx', './RITES.ctx1', './RITES.ctx2'].forEach(f => delete require.cache[require.resolve(f)]);
  const X = require('./RITES.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`RITES.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js RITES, then node tools/authoring/RITES.js.`);
  } else console.log(`RITES.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
