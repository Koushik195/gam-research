// INOX India: keep assumptions.json in step with the derived multiples. The P/E and EV/EBITDA multiples derived in
// INOXINDIA.ctx.js (own one-year-forward P/E median since 1-Apr-2024 (recently listed; IPO months skipped) x the capital-goods
// peers' same-window move; nearest half-turn) are written here, never typed by hand. The own forward P/E uses our FY27E/FY28E
// EPS, which do not depend on the multiples, so one pass converges.
// Usage: node tools/authoring/INOXINDIA.val.js (also run by INOXINDIA.js). Re-run node src/model.js INOXINDIA after a change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INOXINDIA', 'research', 'assumptions.json');

function sync() {
  delete require.cache[require.resolve('./INOXINDIA.ctx')];
  const X = require('./INOXINDIA.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`INOXINDIA.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { sync };
if (require.main === module) sync();
