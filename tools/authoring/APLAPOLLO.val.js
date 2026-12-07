// APL Apollo Tubes: write the derived multiples into assumptions.json. APLAPOLLO.ctx.js derives the P/E multiple (own one-
// year-forward P/E median since Apr-2021, house forwardMedian, x the five-year move of the steel-pipes peer set, nearest
// half-turn; bull = the higher of base and the own median, bear = 25th percentile x the move) and the EV/EBITDA cross-check
// multiple. The own forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the
// next `node src/model.js APLAPOLLO` carries them into the report. Usage: node tools/authoring/APLAPOLLO.val.js (also run by APLAPOLLO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'APLAPOLLO', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./APLAPOLLO.ctx', './APLAPOLLO.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./APLAPOLLO.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  pe.why = 'How the street values APL Apollo: brokers that disclose a method use P/E on FY28E or Sep-27/Jun-28 EPS (see the street table). Multiple derived in APLAPOLLO.ctx.js: own one-year-forward P/E median since Apr-2021 (house forwardMedian; no trough years) x the five-year move of the steel-pipes peer set (WELCORP.ctx.js set, excl. APL Apollo and Jindal Saw), nearest half-turn.';
  ev.why = 'Cross-check: the stock\'s own one-year-forward EV/EBITDA median since Apr-2021 x the peers\' EV/EBITDA move (APLAPOLLO.ctx.js); net cash at the target date.';
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`APLAPOLLO.val: ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}${changed ? '. Re-run node src/model.js APLAPOLLO, then node tools/authoring/APLAPOLLO.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
