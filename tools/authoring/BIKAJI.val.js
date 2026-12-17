// Bikaji Foods: write the derived multiples into assumptions.json. BIKAJI.ctx.js derives the P/E multiple (own forward P/E median
// since 1-Dec-2022 on reported EPS x the FMCG peers' same-window move, nearest half-turn; bull = no move, bear = 25th percentile x
// move) and the EV/EBITDA cross-check multiple; this script stores them in the valuation block so the engine and the
// Excel model carry the same target. EPS does not depend on the multiples, so one pass converges; the next
// `node src/model.js BIKAJI` reproduces the target. Usage: node tools/authoring/BIKAJI.val.js (also run by BIKAJI.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BIKAJI', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BIKAJI.ctx')];
  const X = require('./BIKAJI.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BIKAJI.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BIKAJI, then node tools/authoring/BIKAJI.js.`);
  } else console.log(`BIKAJI.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
