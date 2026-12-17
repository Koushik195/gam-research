// Jyothy Labs: write the derived multiples into assumptions.json. JYOTHYLAB.ctx.js derives the P/E multiple (own forward P/E median
// since Apr-2021 from forwardMedian x the FMCG five-year factor, nearest half-turn; bull = no move, bear = 25th percentile x factor)
// and the EV/EBITDA cross-check multiple; this script stores them in the valuation block so the engine and the Excel model carry
// the same target. EPS does not depend on the multiples, so one pass converges; the next node src/model.js JYOTHYLAB reproduces
// the target. Usage: node tools/authoring/JYOTHYLAB.val.js (also run by JYOTHYLAB.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JYOTHYLAB', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./JYOTHYLAB.ctx')];
  const X = require('./JYOTHYLAB.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`JYOTHYLAB.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js JYOTHYLAB, then node tools/authoring/JYOTHYLAB.js.`);
  } else console.log(`JYOTHYLAB.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
