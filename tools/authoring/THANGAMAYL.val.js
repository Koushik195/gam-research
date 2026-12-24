// Thangamayil Jewellery: write the derived multiples into assumptions.json. THANGAMAYL.ctx.js derives the P/E multiple (own
// forward P/E median since Apr-2021, house forwardMedian, x the jewellery-and-retail peers' five-year move, nearest half-turn;
// bull = no move, bear = 25th percentile x move) and the EV/EBITDA cross-check multiple; this script stores them in the valuation
// block so the engine and the Excel model carry the same target. EPS does not depend on the multiples, so one pass converges.
// Usage: node tools/authoring/THANGAMAYL.val.js (also run by THANGAMAYL.js); then node src/model.js THANGAMAYL.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'THANGAMAYL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./THANGAMAYL.ctx')];
  const X = require('./THANGAMAYL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`THANGAMAYL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js THANGAMAYL, then node tools/authoring/THANGAMAYL.js.`);
  } else console.log(`THANGAMAYL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  delete require.cache[require.resolve('./THANGAMAYL.ctx')];
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
