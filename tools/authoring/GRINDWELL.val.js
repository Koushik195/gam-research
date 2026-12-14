// GRINDWELL: write the derived multiples into assumptions.json. GRINDWELL.ctx.js derives the P/E multiple (own forward P/E median since
// Apr-2021 x the capital-goods six's five-year move, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the
// EV/EBITDA cross-check multiple. EPS forecasts do not depend on the multiples, so one pass converges; the next
// `node src/model.js GRINDWELL` carries them into the report. Usage: node tools/authoring/GRINDWELL.val.js (also run by GRINDWELL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GRINDWELL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./GRINDWELL.ctx')];
  delete require.cache[require.resolve('./GRINDWELL.ctx2')];
  const X = require('./GRINDWELL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`GRINDWELL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js GRINDWELL, then node tools/authoring/GRINDWELL.js.`);
  } else console.log(`GRINDWELL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
