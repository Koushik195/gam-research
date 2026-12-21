// KPIL: write the derived multiples into assumptions.json. KPIL.ctx.js / ctx2.js derive the P/E multiple (own one-year-forward
// P/E median since Apr-2021 x the capital-goods set's five-year move, set without KPIL, nearest half-turn; bull / bear = the
// upper / lower quartile of the own series x the same move) and the EV/EBITDA cross-check multiple the same way.
// Finance costs are a fixed input (1.2% of revenue, the company's run-rate) and are not touched here.
// Usage: node tools/authoring/KPIL.val.js (also run by KPIL.js); run model -> val until it prints "unchanged".
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KPIL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./KPIL.ctx')];
  delete require.cache[require.resolve('./KPIL.ctx2')];
  const X = require('./KPIL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`KPIL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js KPIL, then node tools/authoring/KPIL.js.`);
  } else console.log(`KPIL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
