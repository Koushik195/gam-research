// NBCC: write the derived multiples into assumptions.json. NBCC.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since Apr-2021 on EPS before exceptional items x the construction set's five-year move, nearest half-turn; bull = no move; bear = the median trailing
// P/E of the construction peers today) and the EV/EBITDA cross-check multiple (same rule; bear = the peers' median today).
// The multiples depend on our EPS and EBITDA, so run model -> val until it prints "unchanged".
// Usage: node tools/authoring/NBCC.val.js (also run by NBCC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NBCC', 'research', 'assumptions.json');

function syncMultiples() {
  ['./NBCC.ctx', './NBCC.ctx1', './NBCC.ctx2'].forEach(f => delete require.cache[require.resolve(f)]);
  const X = require('./NBCC.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`NBCC.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js NBCC, then node tools/authoring/NBCC.js.`);
  } else console.log(`NBCC.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
