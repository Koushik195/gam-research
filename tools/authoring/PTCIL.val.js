// PTCIL: write the derived multiples into assumptions.json, and keep the interest line consistent with the model's net debt.
// PTCIL.ctx.js / ctx2.js derive the P/E multiple (own one-year-forward P/E median since Apr-2021, house forwardMedian, x the
// five-year move of the HAL defence peer set, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the
// EV/EBITDA cross-check multiple. Interest = 8.5% of the model's average net debt each year (the engine takes interest as an
// input; PTC's growth is debt-funded until the post-as-of QIP). Run `node src/model.js PTCIL` after any change.
// Usage: node tools/authoring/PTCIL.val.js (also run by PTCIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PTCIL', 'research', 'assumptions.json');
const COST_OF_DEBT = 8.5;

function syncMultiples() {
  delete require.cache[require.resolve('./PTCIL.ctx')]; delete require.cache[require.resolve('./PTCIL.ctx2')];
  const X = require('./PTCIL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  // Interest on the model's average net debt (opening FY27 = FY26 borrowings less cash and investments)
  const A = X.A, b = X.b, F = X.F;
  const nd = [(A.borrowings[b] || 0) - (A.cash[b] || 0) - (A.investments[b] || 0), ...F.treasury.map(t => -t)];
  const interest = F.years.map((_, i) => Math.round(Math.max((nd[i] + nd[i + 1]) / 2, 0) * COST_OF_DEBT / 100));
  const intChanged = interest.some((v, i) => v !== as.interest[i]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || intChanged;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; as.interest = interest;
    as._interestWhy = `${COST_OF_DEBT}% on the model's average net debt (FY26 Rs ${Math.round(nd[0])} cr, then Rs ${nd.slice(1).map(Math.round).join(' / ')} cr at FY27E-FY29E year-ends): working capital (~112% of revenue in FY26) and capex are funded with borrowings in the model, because the Rs 1,800 cr raise approved in Jun-2026 had not been launched by 30-Sep-2026. FY26 finance cost was Rs 8.64 cr (part capitalised); Q1FY27 Rs 4 cr. Set by PTCIL.val.js.`;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`PTCIL.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${interest}. Re-run node src/model.js PTCIL, then node tools/authoring/PTCIL.js.`);
  } else console.log(`PTCIL.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, interest ${interest}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
