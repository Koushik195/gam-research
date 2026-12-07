// Amber Enterprises: write the derived multiples into assumptions.json. AMBER.ctx.js derives the P/E multiple (own
// one-year-forward P/E median since Apr-2021 on EPS before one-offs x the five-year move of the widened EMS + appliances
// peer set, nearest half-turn; bull = no sector move, bear = 25th percentile x the move) and the EV/EBITDA cross-check
// multiple. The own forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the
// next `node src/model.js AMBER` carries them into the report. Usage: node tools/authoring/AMBER.val.js (also run by AMBER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AMBER', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AMBER.ctx')];
  const X = require('./AMBER.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AMBER.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js AMBER, then node tools/authoring/AMBER.js.`);
  } else console.log(`AMBER.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
