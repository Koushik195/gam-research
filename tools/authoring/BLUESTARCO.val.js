// Blue Star: write the derived multiples into assumptions.json.
// BLUESTARCO.ctx.js derives the P/E multiple (own one-year-forward P/E median since Apr-2021 on EPS before exceptional items x the
// appliance and electrical peers' move against their five-year medians, nearest half-turn; bull = no move, bear = 25th percentile x
// the move) and the EV/EBITDA cross-check multiple. One pass converges only if our EPS does not move; rerun after model builds.
// Usage: node tools/authoring/BLUESTARCO.val.js   (also run by BLUESTARCO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BLUESTARCO', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./BLUESTARCO.ctx')];
  const X = require('./BLUESTARCO.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`BLUESTARCO.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js BLUESTARCO, then node tools/authoring/BLUESTARCO.js.`);
  } else console.log(`BLUESTARCO.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
