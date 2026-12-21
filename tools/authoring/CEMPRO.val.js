// CEMPRO: write the derived multiples and the finance-cost build into assumptions.json. CEMPRO.ctx.js derives the P/E multiple
// (base = own one-year-forward P/E median since Apr-2021 x the construction set's five-year move, nearest half-turn; bull = the
// since-control window, own median since 1-Jun-2025 x the same peers' same-window move; bear = the 25th percentile of the own
// since-2021 series) and the EV/EBITDA cross-check multiple. Finance costs = 1.0% of revenue + 10.5% of the model's average
// gross debt, rounded to Rs5 cr; they change profit and so the next year's debt, so run model -> val until it prints
// "unchanged" (two or three passes).
// Usage: node tools/authoring/CEMPRO.val.js (also run by CEMPRO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CEMPRO', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./CEMPRO.ctx')];
  delete require.cache[require.resolve('./CEMPRO.ctx1')];
  delete require.cache[require.resolve('./CEMPRO.ctx2')];
  const X = require('./CEMPRO.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const sameInt = as.interest.every((v, i) => Math.abs(v - X.intBuild[i]) < 5.01);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || !sameInt;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; if (!sameInt) as.interest = [...X.intBuild];
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CEMPRO.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}. Re-run node src/model.js CEMPRO, then node tools/authoring/CEMPRO.js.`);
  } else console.log(`CEMPRO.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
