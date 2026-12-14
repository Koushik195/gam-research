// JWL: write the derived multiples into assumptions.json. JWL.ctx.js derives the P/E multiple (house one-year-forward P/E median since
// Apr-2021, trough years out, x the railway set's move against its five-year medians, nearest half-turn; bull / bear = own 75th / 25th
// percentile x the move) and the EV/EBITDA cross-check. The forward P/E uses our FY27-28E EPS, which do not depend on the multiples.
// Usage: node tools/authoring/JWL.val.js (also run by JWL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JWL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./JWL.ctx')];
  delete require.cache[require.resolve('./JWL.ctx2')];
  const X = require('./JWL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`JWL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js JWL, then node tools/authoring/JWL.js.`);
  } else console.log(`JWL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
