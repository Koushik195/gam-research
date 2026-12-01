// Aegis Logistics: write the derived multiples into assumptions.json. AEGISLOG.ctx.js derives the P/E multiple (own
// one-year-forward P/E median since Apr-2021 x the gas and infrastructure peers' P/E move vs their five-year medians, nearest half-turn;
// bull = no move, bear = own 25th percentile x move) and the EV/EBITDA cross-check the same way; this script stores them
// in the valuation block so the engine and the Excel model carry the same target. EPS does not depend on the multiples,
// so one pass converges; the next `node src/model.js AEGISLOG` reproduces the target.
// Usage: node tools/authoring/AEGISLOG.val.js (also run by AEGISLOG.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISLOG', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AEGISLOG.ctx')];
  const X = require('./AEGISLOG.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; ev.multiple = { base: X.evMULT.base, bull: X.evMULT.bull, bear: X.evMULT.bear };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AEGISLOG.val: updated. P/E ${JSON.stringify(pe.multiple)}, EV/EBITDA ${JSON.stringify(ev.multiple)}. Re-run node src/model.js AEGISLOG, then node tools/authoring/AEGISLOG.js.`);
  } else console.log(`AEGISLOG.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
