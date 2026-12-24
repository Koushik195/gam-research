// KEC: write the derived multiples and the finance-cost build into assumptions.json. KEC.ctx.js derives the P/E multiple
// (own one-year-forward P/E median since Apr-2021 with the FY23 trough year left out x the capital-goods set's five-year move,
// nearest half-turn; bull = no move; bear = own median since 1-Apr-2026 x the same-window move) and the EV/EBITDA cross-check
// multiple. Finance costs = _interestRate (9.5%) x the model's average net debt including acceptances and leases, rounded to
// Rs5 cr; they change profit and so the next year's debt, so run model -> val until it prints "unchanged" (two or three passes).
// Usage: node tools/authoring/KEC.val.js (also run by KEC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KEC', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./KEC.ctx')];
  delete require.cache[require.resolve('./KEC.ctx2')];
  const X = require('./KEC.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const sameInt = as.interest.every((v, i) => Math.abs(v - X.intBuild[i]) < 5.01);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || !sameInt;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; if (!sameInt) as.interest = [...X.intBuild];
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`KEC.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}. Re-run node src/model.js KEC, then node tools/authoring/KEC.js.`);
  } else console.log(`KEC.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${JSON.stringify(as.interest)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
