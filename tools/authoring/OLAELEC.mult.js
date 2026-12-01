// Ola Electric: write the derived multiples into assumptions.json. OLAELEC.ctx.js derives the EV/Sales multiple
// (own one-year-forward EV/Sales median over the 12 months to 30-Sep-2026 x the auto-OEM sector's move against
// the same-window P/E medians, nearest half-turn; bull = no sector move, bear = 25th percentile x the move). The
// relative cross-check is EV/Sales at the multiple our house rule gives Ather Energy (read from its published
// assumptions.json). Forward sales do not depend on the multiples, so one pass converges; the next
// `node src/model.js OLAELEC` carries them into the report and the Excel model.
// Usage: node tools/authoring/OLAELEC.mult.js (also run by OLAELEC.js)
const fs = require('fs');
const path = require('path');
const RAW = path.join(__dirname, '..', '..', 'data', 'raw');
const FILE = path.join(RAW, 'OLAELEC', 'research', 'assumptions.json');

function syncMult() {
  delete require.cache[require.resolve('./OLAELEC.ctx')];
  const X = require('./OLAELEC.ctx');
  const ath = JSON.parse(fs.readFileSync(path.join(RAW, 'ATHERENERG', 'research', 'assumptions.json'), 'utf8')).valuation.blend.methods.find(m => m.key === 'evs').multiple;
  const athMULT = { base: ath.base, bull: ath.bull, bear: ath.bear };
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const evs = as.valuation.blend.methods.find(m => m.key === 'evs'), am = as.valuation.blend.methods.find(m => m.key === 'ath');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(evs.multiple, X.MULT) || !same(am.multiple, athMULT);
  if (changed) {
    evs.multiple = { ...X.MULT }; am.multiple = { ...athMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`OLAELEC.mult: updated. EV/Sales ${JSON.stringify(X.MULT)}, Ather multiple ${JSON.stringify(athMULT)}. Re-run node src/model.js OLAELEC, then node tools/authoring/OLAELEC.js.`);
  } else console.log(`OLAELEC.mult: unchanged. EV/Sales ${JSON.stringify(X.MULT)}, Ather multiple ${JSON.stringify(athMULT)}`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
