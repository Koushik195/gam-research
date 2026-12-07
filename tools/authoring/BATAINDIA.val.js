// Bata India: write the derived multiples into assumptions.json. BATAINDIA.ctx.js derives the P/E multiple (forward P/E median
// since Apr-2021 on EPS before exceptional items x the retail-sector move ex-Bata, nearest half-turn; bull = no move, bear = 25th
// percentile x move) and the EV/EBITDA cross-check multiple; this script stores them in the valuation block so the engine and the
// Excel model carry the same target. EPS does not depend on the multiples, so one pass converges; the next
// `node src/model.js BATAINDIA` reproduces the target. Usage: node tools/authoring/BATAINDIA.val.js (also run by BATAINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BATAINDIA', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BATAINDIA.ctx')];
  const X = require('./BATAINDIA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BATAINDIA.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BATAINDIA, then node tools/authoring/BATAINDIA.js.`);
  } else console.log(`BATAINDIA.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
