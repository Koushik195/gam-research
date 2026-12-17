// Cello World: write the derived multiples into assumptions.json. CELLO.mult.js derives the P/E multiple (own forward P/E median
// since 1-Dec-2023 on restated EPS x the housewares / writing / furniture peers' same-window move, nearest half-turn; bull =
// 75th percentile x move, bear = 25th percentile x move) and the EV/EBITDA cross-check multiple; this script stores them in the
// valuation block so the engine and the Excel model carry the same target. The history uses our FY27E-28E EPS, which does not depend
// on the multiples, so one pass converges. Usage: node tools/authoring/CELLO.val.js (also run by CELLO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CELLO', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./CELLO.mult')];
  const X = require('./CELLO.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT.pe) || !same(ev.multiple, X.MULT.ev);
  if (changed) {
    pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CELLO.val: updated. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}. Re-run node src/model.js CELLO, then node tools/authoring/CELLO.js.`);
  } else console.log(`CELLO.val: unchanged. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
