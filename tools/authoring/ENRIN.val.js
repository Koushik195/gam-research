// ENRIN: write the derived multiples into assumptions.json. ENRIN.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since 1-Jul-2025 (listed 19-Jun-2025; listing month skipped) x the electrical-equipment / capital-goods
// peers' move over the same window, set per BHEL.ctx.js, nearest half-turn; bull = own median, bear = own 25th percentile x the move) and the EV/EBITDA
// cross-check multiple. The forward P/E uses our FY26E-FY28E EPS, which do not depend on the multiples, so one pass
// converges; the next `node src/model.js ENRIN` carries them into the report.
// Usage: node tools/authoring/ENRIN.val.js (also run by ENRIN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ENRIN', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./ENRIN.ctx')];
  delete require.cache[require.resolve('./ENRIN.ctx2')];
  const X = require('./ENRIN.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ENRIN.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js ENRIN, then node tools/authoring/ENRIN.js.`);
  } else console.log(`ENRIN.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
