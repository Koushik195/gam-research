// AFCONS: write the derived multiples and the finance-cost build into assumptions.json. AFCONS.ctx.js derives the P/E multiple
// (own one-year-forward P/E median on every weekly close since 1-Feb-2025, FY26 EPS before the labour-code item, x the
// construction set's move over the same window, nearest half-turn; bull = no move; bear = own median since 1-Apr-2026 x the
// same-window move) and the EV/EBITDA cross-check multiple. Finance costs = 8.5% of the model's average gross debt + interest on
// client advances + bank guarantee commission at 1.2% of revenue + other items, rounded to Rs5 cr; they change profit and so
// next year's debt and our own FY27-28E EPS (which feed the forward P/E), so run model -> val until it prints "unchanged".
// Usage: node tools/authoring/AFCONS.val.js (also run by AFCONS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AFCONS', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AFCONS.ctx')];
  delete require.cache[require.resolve('./AFCONS.ctx2')];
  const X = require('./AFCONS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const sameInt = as.interest.every((v, i) => Math.abs(v - X.intBuild[i]) < 5.01);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || !sameInt;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; if (!sameInt) as.interest = [...X.intBuild];
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AFCONS.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}. Re-run node src/model.js AFCONS, then node tools/authoring/AFCONS.js.`);
  } else console.log(`AFCONS.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
