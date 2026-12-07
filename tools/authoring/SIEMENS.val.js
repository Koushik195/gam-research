// SIEMENS: write the derived multiples and the FY27E blended tax rate into assumptions.json.
// SIEMENS.ctx.js derives the P/E multiple (own one-year-forward P/E median since the 7-Apr-2025 demerger, all weekly closes,
// x the electrical/capital-goods peers' move over the same window, nearest half-turn; bull / bear = own 75th / 25th percentile x
// the move) and the EV/EBITDA cross-check multiple. FY27E tax = 25.2% on recurring PBT + the ~Rs308 cr actually charged on the
// Rs2,108 cr LVM gain (Q1FY27), as one blended rate. Converges in one or two passes; then rebuild the model and the report.
// Usage: node tools/authoring/SIEMENS.val.js (also run by SIEMENS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SIEMENS', 'research', 'assumptions.json');

function syncMultiples() {
  for (const f of ['./SIEMENS.ctx', './SIEMENS.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./SIEMENS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const pbt = X.F.pbt[0], recTax = as.taxRate[1];
  const tax27 = Math.round((recTax / 100 * (pbt - X.GAIN_PBT) + X.GAIN_TAX) / pbt * 1000) / 10;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || as.taxRate[0] !== tax27;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; as.taxRate[0] = tax27;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`SIEMENS.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, FY27E tax ${tax27}%. Re-run node src/model.js SIEMENS, then node tools/authoring/SIEMENS.js.`);
  } else console.log(`SIEMENS.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}, FY27E tax ${tax27}%`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
