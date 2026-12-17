// Blue Dart Express: write the derived multiples into assumptions.json. BLUEDART.ctx.js derives the EV/EBITDA multiple (primary; own forward EV/EBITDA median since Apr-2021 x the logistics peers' five-year EV/EBITDA move) and the P/E cross-check multiple (own forward P/E median
// since Apr-2021 on EPS before exceptional items x the peers' P/E move), nearest half-turn; bull = no move, bear = 25th percentile x
// move); this script stores them in the valuation block so the engine and the
// Excel model carry the same target. EPS does not depend on the multiples, so one pass converges; the next
// `node src/model.js BLUEDART` reproduces the target. Usage: node tools/authoring/BLUEDART.val.js (also run by BLUEDART.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BLUEDART', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BLUEDART.ctx')];
  const X = require('./BLUEDART.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BLUEDART.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BLUEDART, then node tools/authoring/BLUEDART.js.`);
  } else console.log(`BLUEDART.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
