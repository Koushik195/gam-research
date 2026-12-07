// GVT&D: write the derived multiples into assumptions.json. GVT&D.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since the 1-Apr-2024 turnaround break x the electrical-equipment / capital-goods peers' move over the same window,
// set per BHEL.ctx.js, nearest half-turn; bull = own median, bear = own 25th percentile x the move) and the EV/EBITDA
// cross-check multiple. The forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass
// converges; the next `node src/model.js GVT&D` carries them into the report.
// Usage: node tools/authoring/GVT&D.val.js (also run by GVT&D.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GVT&D', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./GVT&D.ctx')];
  delete require.cache[require.resolve('./GVT&D.ctx2')];
  const X = require('./GVT&D.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`GVT&D.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js GVT&D, then node tools/authoring/GVT&D.js.`);
  } else console.log(`GVT&D.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
