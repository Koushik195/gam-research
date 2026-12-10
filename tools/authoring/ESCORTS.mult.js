// Escorts Kubota: write the derived multiples into assumptions.json. ESCORTS.ctx.js derives the P/E
// (own one-year-forward P/E median since Apr-2021 on EPS before one-offs, company share basis, x the auto-OEM peers' move vs
// their five-year medians, nearest half-turn; bull = no move, bear = 25th pct x the move) and the EV/EBITDA cross-check.
// EPS does not depend on the multiples, so one pass converges; the next `node src/model.js ESCORTS` carries them through.
// Usage: node tools/authoring/ESCORTS.mult.js   (also run by ESCORTS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ESCORTS', 'research', 'assumptions.json');

function syncMult() {
  delete require.cache[require.resolve('./ESCORTS.ctx')];
  const X = require('./ESCORTS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ESCORTS.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js ESCORTS, then node tools/authoring/ESCORTS.js.`);
  } else console.log(`ESCORTS.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
