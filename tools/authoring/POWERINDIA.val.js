// POWERINDIA: write the derived multiples into assumptions.json. POWERINDIA.ctx.js derives the P/E multiple (turnaround rule:
// own one-year-forward P/E median since the 1-Apr-2024 break, house grid, x the electrical/capital-goods peers' move over the
// same window, nearest half-turn; bull = no move, bear = own 25th percentile x the move) and the EV/EBITDA cross-check multiple
// (same window, x the peers' EV/EBITDA move). Forward P/E history uses our FY27-28E EPS for 2025-26 dates, so a change in
// forecasts can move the multiple; EPS does not depend on the multiples, so one pass converges.
// Usage: node tools/authoring/POWERINDIA.val.js (also run by POWERINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERINDIA', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./POWERINDIA.ctx')];
  delete require.cache[require.resolve('./POWERINDIA.ctx2')];
  const X = require('./POWERINDIA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`POWERINDIA.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js POWERINDIA, then node tools/authoring/POWERINDIA.js.`);
  } else console.log(`POWERINDIA.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
