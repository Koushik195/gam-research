// NCC: write the derived multiples and the finance-cost build into assumptions.json. NCC.ctx.js derives the P/E multiple
// (own one-year-forward P/E median since Apr-2021 x the construction set's five-year move, nearest half-turn; bull = no move;
// bear = the 25th percentile of the own series) and the EV/EBITDA cross-check multiple. Finance costs = 2.45% of revenue +
// 11% of the model's average gross debt, rounded to Rs5 cr; they change profit and so the next year's debt, so run
// model -> val until it prints "unchanged" (two or three passes).
// Usage: node tools/authoring/NCC.val.js (also run by NCC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NCC', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./NCC.ctx')];
  delete require.cache[require.resolve('./NCC.ctx1')];
  delete require.cache[require.resolve('./NCC.ctx2')];
  const X = require('./NCC.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const sameInt = as.interest.every((v, i) => Math.abs(v - X.intBuild[i]) < 5.01);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || !sameInt;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; if (!sameInt) as.interest = [...X.intBuild];
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`NCC.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}. Re-run node src/model.js NCC, then node tools/authoring/NCC.js.`);
  } else console.log(`NCC.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
