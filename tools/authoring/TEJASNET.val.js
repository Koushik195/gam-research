// Tejas: write the derived multiples into assumptions.json. TEJASNET.ctx.js derives the EV/Sales multiple (own one-year-
// forward EV/Sales median since Apr-2021 x the five-year move of the telecom-equipment/cables peer set, nearest half-turn;
// bull = the higher of base and the own median, bear = 25th percentile x the move) and the peer EV/Sales cross-check. The own
// history uses our FY27E/FY28E revenue, which does not depend on the multiples, so one pass converges; the next
// `node src/model.js TEJASNET` carries them into the report. Usage: node tools/authoring/TEJASNET.val.js (also run by TEJASNET.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TEJASNET', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./TEJASNET.ctx')];
  delete require.cache[require.resolve('./TEJASNET.ctx2')];
  const X = require('./TEJASNET.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const evs = as.valuation.blend.methods.find(m => m.key === 'evs'), peer = as.valuation.blend.methods.find(m => m.key === 'peer');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(evs.multiple, X.MULT) || !same(peer.multiple, X.PEERM);
  if (changed) {
    evs.multiple = { ...X.MULT }; peer.multiple = { ...X.PEERM };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TEJASNET.val: updated. EV/Sales ${JSON.stringify(X.MULT)}, peer ${JSON.stringify(X.PEERM)}. Re-run node src/model.js TEJASNET, then node tools/authoring/TEJASNET.js.`);
  } else console.log(`TEJASNET.val: unchanged. EV/Sales ${JSON.stringify(X.MULT)}, peer ${JSON.stringify(X.PEERM)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
