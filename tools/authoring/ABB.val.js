// ABB: write the derived multiples into assumptions.json. ABB.ctx.js derives the P/E multiple (own one-year-forward P/E median
// since 1-Apr-2021 on EPS before exceptional items, every 5th weekly close, x the capital-goods peers' five-year move, P/E -2.45%
// from BHEL.ctx.js's set (ABB outside it), nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the
// EV/EBITDA cross-check multiple (x -4.15%). The forward P/E uses our CY26E-CY28E EPS, which do not depend on the multiples, so
// one pass converges; the next `node src/model.js ABB` carries them into the report.
// Usage: node tools/authoring/ABB.val.js (also run by ABB.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ABB', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./ABB.ctx')];
  delete require.cache[require.resolve('./ABB.ctx2')];
  const X = require('./ABB.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ABB.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js ABB, then node tools/authoring/ABB.js.`);
  } else console.log(`ABB.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
