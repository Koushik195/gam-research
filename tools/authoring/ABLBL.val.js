// ABLBL: write the derived multiples into assumptions.json. ABLBL.ctx.js derives the EV/EBITDA multiple (own forward EV/EBITDA median
// since 1-Oct-2025 x the retail peers' same-window move, nearest half-turn; bull = no move, bear = 25th percentile x
// move) and the P/E cross-check multiple; this script stores them in the valuation block so the engine and the
// Excel model carry the same target. EPS does not depend on the multiples, so one pass converges; the next
// `node src/model.js ABLBL` reproduces the target. Usage: node tools/authoring/ABLBL.val.js (also run by ABLBL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ABLBL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./ABLBL.ctx')];
  const X = require('./ABLBL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ABLBL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js ABLBL, then node tools/authoring/ABLBL.js.`);
  } else console.log(`ABLBL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
