// RVNL: write the derived multiples into assumptions.json. RVNL.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since Apr-2021 x the railway-PSU set's five-year move, nearest half-turn; bull = no move; bear = the lowest trailing
// P/E among the railway PSUs today) and the EV/EBITDA cross-check multiple (same rule; bear = the peers' median today).
// The multiples depend on our EPS and EBITDA, so run model -> val until it prints "unchanged".
// Usage: node tools/authoring/RVNL.val.js (also run by RVNL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RVNL', 'research', 'assumptions.json');

function syncMultiples() {
  ['./RVNL.ctx', './RVNL.ctx1', './RVNL.ctx2'].forEach(f => delete require.cache[require.resolve(f)]);
  const X = require('./RVNL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`RVNL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js RVNL, then node tools/authoring/RVNL.js.`);
  } else console.log(`RVNL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
