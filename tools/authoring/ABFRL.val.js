// ABFRL: write the derived valuation inputs into assumptions.json. ABFRL.ctx.js derives (1) the present value of TMRW's losses
// from Oct-2027 to breakeven (the adjustment on the TMRW part of the sum of the parts; base, bull, bear) and (2) the whole-company
// EV/EBITDA cross-check multiple (own forward EV/EBITDA median since 1-Oct-2025 x the retail peers' same-window move, nearest
// half-turn; bull = no move, bear = 25th percentile x move) and (3) the segment multiples of the sum of the parts (broker
// anchor x the same sector move). This script stores them in the valuation block so the engine and
// the Excel model carry the same numbers. Segment forecasts do not depend on them, so one pass converges; the next
// `node src/model.js ABFRL` reproduces the target. Usage: node tools/authoring/ABFRL.val.js (also run by ABFRL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ABFRL', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./ABFRL.ctx')];
  const X = require('./ABFRL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), tm = as.valuation.parts.find(p => p.seg === 'tmrw');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const segs = as.valuation.parts.filter(p => p.broker);
  const changed = !same(ev.multiple, X.evMULT) || !same(tm.adj, X.TMRW_ADJ) || segs.some(p => !same(p.multiple, X.segMULT[p.seg]));
  if (changed) {
    ev.multiple = { ...X.evMULT }; tm.adj = { ...X.TMRW_ADJ }; segs.forEach(p => { p.multiple = { ...X.segMULT[p.seg] }; });
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ABFRL.val: updated. EV/EBITDA ${JSON.stringify(X.evMULT)}, TMRW loss PV ${JSON.stringify(X.TMRW_ADJ)}. Re-run node src/model.js ABFRL, then node tools/authoring/ABFRL.js.`);
  } else console.log(`ABFRL.val: unchanged. EV/EBITDA ${JSON.stringify(X.evMULT)}, TMRW loss PV ${JSON.stringify(X.TMRW_ADJ)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
