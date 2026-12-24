// Ratnamani: write the derived multiples into assumptions.json. RATNAMANI.ctx.js derives the P/E multiple (house forwardMedian
// since Apr-2021 x the five-year move of the steel-pipes peer set, nearest half-turn; bull = the higher of base and the own median,
// bear = 25th percentile x the move) and the EV/EBITDA cross-check multiple. The own forward P/E uses our FY27E-FY29E EPS, which do
// not depend on the multiples, so one pass converges; the next `node src/model.js RATNAMANI` carries them into the report.
// Usage: node tools/authoring/RATNAMANI.val.js (also run by RATNAMANI.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RATNAMANI', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./RATNAMANI.ctx', './RATNAMANI.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./RATNAMANI.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  pe.why = 'How the street values Ratnamani: Sharekhan on a one-year-forward P/E band (~27x FY28E implied, Feb-2026); MNCL on the average of 30x P/E and 17x EV/EBITDA (Jun-28E, 10-Aug-2026). Multiple derived in RATNAMANI.ctx.js: own one-year-forward P/E median since Apr-2021 (house forwardMedian, no trough year) x the five-year move of the steel-pipes peer set (WELCORP.ctx.js set without Ratnamani and Jindal Saw), nearest half-turn.';
  ev.why = 'Cross-check: the stock\'s own one-year-forward EV/EBITDA median since Apr-2021 x the peers\' EV/EBITDA move (RATNAMANI.ctx.js); net cash at the target date. The engine value includes 100% of the RFSS and RTL EBITDA; the report also shows it after the minorities\' share.';
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`RATNAMANI.val: ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}${changed ? '. Re-run node src/model.js RATNAMANI, then node tools/authoring/RATNAMANI.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
