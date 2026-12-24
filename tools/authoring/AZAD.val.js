// AZAD: write the derived multiples into assumptions.json (P/E target and EV/EBITDA cross-check, from AZAD.ctx.js / ctx2.js:
// own one-year-forward median since 1-Apr-2024 x the capital-goods set's move over the same window, nearest half-turn;
// bull / bear = own 75th / 25th percentile x the move). Run `node src/model.js AZAD` after any change.
// Usage: node tools/authoring/AZAD.val.js (also run by AZAD.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AZAD', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AZAD.ctx')]; delete require.cache[require.resolve('./AZAD.ctx2')];
  const X = require('./AZAD.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AZAD.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js AZAD, then node tools/authoring/AZAD.js.`);
  } else console.log(`AZAD.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
