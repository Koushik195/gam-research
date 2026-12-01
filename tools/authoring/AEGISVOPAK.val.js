// Aegis Vopak Terminals: write the derived multiples into assumptions.json. AEGISVOPAK.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median on every weekly close since the 2-Jun-2025 listing x the terminals/gas-infrastructure
// peers' EV/EBITDA move against their medians over the same window, nearest half-turn; bull = no sector move, bear = 25th
// percentile x the move) and the P/E cross-check multiple. The own forward multiples use our FY27E/FY28E EBITDA and EPS, which do
// not depend on the multiples, so one pass converges; the next `node src/model.js AEGISVOPAK` carries them into the report and Excel.
// Usage: node tools/authoring/AEGISVOPAK.val.js   (also run by AEGISVOPAK.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISVOPAK', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AEGISVOPAK.ctx')];
  const X = require('./AEGISVOPAK.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(ev.multiple, X.MULT) || !same(pe.multiple, X.peMULT);
  if (changed) {
    ev.multiple = { ...X.MULT }; pe.multiple = { ...X.peMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AEGISVOPAK.val: updated. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}. Re-run node src/model.js AEGISVOPAK, then node tools/authoring/AEGISVOPAK.js.`);
  } else console.log(`AEGISVOPAK.val: unchanged. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
