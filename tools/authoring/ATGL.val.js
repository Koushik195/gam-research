// Adani Total Gas: write the derived multiples into assumptions.json. ATGL.ctx.js derives the P/E multiple (own
// one-year-forward P/E median since Apr-2021 x the gas peers' P/E move vs their five-year medians, nearest half-turn;
// bull = no move, bear = own 25th percentile x move) and the EV/EBITDA cross-check the same way; this script stores them
// in the valuation block so the engine and the Excel model carry the same target. EPS does not depend on the multiples,
// so one pass converges; the next `node src/model.js ATGL` reproduces the target.
// Usage: node tools/authoring/ATGL.val.js (also run by ATGL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ATGL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./ATGL.ctx')];
  const X = require('./ATGL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; ev.multiple = { base: X.evMULT.base, bull: X.evMULT.bull, bear: X.evMULT.bear };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ATGL.val: updated. P/E ${JSON.stringify(pe.multiple)}, EV/EBITDA ${JSON.stringify(ev.multiple)}. Re-run node src/model.js ATGL, then node tools/authoring/ATGL.js.`);
  } else console.log(`ATGL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
