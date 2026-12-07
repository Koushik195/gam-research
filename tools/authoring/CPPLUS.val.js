// Aditya Infotech: write the derived multiples into assumptions.json. CPPLUS.ctx.js derives the P/E multiple (own one-year-
// forward P/E median on every weekly close from 1-Oct-2025 x the same-window move of the widened EMS + appliances peer set,
// nearest half-turn; bull = no sector move, bear = 25th percentile x the move) and the EV/EBITDA cross-check multiple. The own
// forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js CPPLUS` carries them into the report. Usage: node tools/authoring/CPPLUS.val.js (also run by CPPLUS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CPPLUS', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./CPPLUS.ctx', './CPPLUS.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./CPPLUS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CPPLUS.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js CPPLUS, then node tools/authoring/CPPLUS.js.`);
  } else console.log(`CPPLUS.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
