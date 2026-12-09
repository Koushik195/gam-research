// Force Motors: write the derived multiples into assumptions.json. FORCEMOT.ctx.js derives the P/E
// (turnaround rule: own one-year-forward P/E median since the Apr-2024 break on EPS before exceptional items, x the
// auto-OEM peers' move vs their medians over the same window, nearest half-turn; bull = no move, bear = 25th pct x the move) and
// the EV/EBITDA cross-check multiple. EPS does not depend on the multiples, so one pass converges; the next
// `node src/model.js FORCEMOT` carries them into the report and the Excel model.
// Usage: node tools/authoring/FORCEMOT.mult.js   (also run by FORCEMOT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'FORCEMOT', 'research', 'assumptions.json');

function syncMult() {
  delete require.cache[require.resolve('./FORCEMOT.ctx')];
  const X = require('./FORCEMOT.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`FORCEMOT.mult: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js FORCEMOT, then node tools/authoring/FORCEMOT.js.`);
  } else console.log(`FORCEMOT.mult: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
