// Clean Science: write the derived multiples into assumptions.json.
// CLEAN.ctx.js derives the P/E multiple (own one-year-forward P/E median since 1-Jan-2022, IPO months skipped, x the specialty-chemical
// peers' move against their medians over the same window, nearest half-turn; bull = no move, bear = 25th percentile x the move) and
// the EV/EBITDA cross-check multiple. One pass converges only if our EPS does not move; rerun after model builds.
// Usage: node tools/authoring/CLEAN.val.js   (also run by CLEAN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CLEAN', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./CLEAN.ctx', './CLEAN.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./CLEAN.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CLEAN.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js CLEAN, then node tools/authoring/CLEAN.js.`);
  } else console.log(`CLEAN.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
