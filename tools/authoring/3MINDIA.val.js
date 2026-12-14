// 3MINDIA: write the derived multiples into assumptions.json. 3MINDIA.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since 1-Apr-2021 on EPS before one-offs x the five-year P/E move of Grindwell, Pidilite, Honeywell Automation and Schaeffler,
// nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple. Our FY27-29E EPS do
// not depend on the multiples, so one pass converges; the next src/model.js run carries them into the report.
// Usage: node tools/authoring/3MINDIA.val.js (also run by 3MINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', '3MINDIA', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./3MINDIA.ctx')];
  delete require.cache[require.resolve('./3MINDIA.ctx2')];
  const X = require('./3MINDIA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`3MINDIA.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js 3MINDIA, then node tools/authoring/3MINDIA.js.`);
  } else console.log(`3MINDIA.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
