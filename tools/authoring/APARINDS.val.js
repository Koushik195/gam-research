// Apar Industries: keep the derived multiples in assumptions.json in step with APARINDS.ctx.js (never typed by hand):
// P/E = own one-year-forward P/E median since Apr-2021 x the cables peers' five-year move excluding Apar (nearest half-turn);
// bull = no move; bear = 25th percentile of the post-break window (since 1-Apr-2023) x the move. EV/EBITDA = own trailing
// five-year median x the same move, restated to Sep-28E EBITDA. The own forward P/E uses our FY27E/FY28E EPS, so a forecast
// change can move the multiple: run this, rebuild (node src/model.js APARINDS) and run again until it reports 'unchanged'.
// Usage: node tools/authoring/APARINDS.val.js (also run by APARINDS.js).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'APARINDS', 'research', 'assumptions.json');

function sync() {
  delete require.cache[require.resolve('./APARINDS.ctx')];
  const X = require('./APARINDS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`APARINDS.val: multiples ${changed ? 'updated: rebuild the model and run again' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { sync };
if (require.main === module) sync();
