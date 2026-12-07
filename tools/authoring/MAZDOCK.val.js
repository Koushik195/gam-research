// MAZDOCK: write the derived multiples into assumptions.json. MAZDOCK.ctx.js derives the P/E multiple (own one-year-forward
// P/E median since Apr-2021, house forwardMedian, x the five-year move of the defence peer set from HAL.ctx.js excluding
// MAZDOCK, nearest half-turn; bull / bear = own 75th / 25th percentile x the move) and the EV/EBITDA cross-check multiple
// (own forward EV/EBITDA since 1-Apr-2023, when EV turned positive, x the same-window peer move). The own forward P/E uses our
// FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next `node src/model.js MAZDOCK`
// carries them into the report. Usage: node tools/authoring/MAZDOCK.val.js (also run by MAZDOCK.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MAZDOCK', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./MAZDOCK.ctx')];
  delete require.cache[require.resolve('./MAZDOCK.ctx2')];
  const X = require('./MAZDOCK.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`MAZDOCK.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js MAZDOCK, then node tools/authoring/MAZDOCK.js.`);
  } else console.log(`MAZDOCK.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
