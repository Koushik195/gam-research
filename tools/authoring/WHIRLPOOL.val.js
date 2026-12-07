// Whirlpool of India: write the derived multiples into assumptions.json.
// WHIRLPOOL.ctx.js derives the P/E multiple (own one-year-forward P/E median since Apr-2021 on EPS before exceptional items, trough years left out, x the
// appliance and electrical peers' move against their five-year medians, nearest half-turn; bull = no move, bear = 25th percentile x
// the move) and the EV/EBITDA cross-check multiple. One pass converges only if our EPS does not move; rerun after model builds.
// Usage: node tools/authoring/WHIRLPOOL.val.js   (also run by WHIRLPOOL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'WHIRLPOOL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./WHIRLPOOL.ctx')];
  const X = require('./WHIRLPOOL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`WHIRLPOOL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js WHIRLPOOL, then node tools/authoring/WHIRLPOOL.js.`);
  } else console.log(`WHIRLPOOL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
