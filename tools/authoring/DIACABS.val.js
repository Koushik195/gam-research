// Diamond Power: keep assumptions.json in step with the model. Writes the P/E and EV/EBITDA multiples derived in DIACABS.ctx.js
// (own one-year-forward P/E median since 1-Apr-2026 (turnaround rule) x the cables and electricals peers' same-window move; bear =
// 25th percentile x move; bull = no move; nearest half-turn), never typed by hand. The own forward P/E uses our FY27E/FY28E EPS,
// which do not depend on the multiples, so one pass converges. No segment `unallocated` step (single reportable segment).
// Usage: node tools/authoring/DIACABS.val.js (also run by DIACABS.js). Re-run node src/model.js DIACABS after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'DIACABS', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./DIACABS.ctx')];
  const X = require('./DIACABS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`DIACABS.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() { const changed = syncMultiples(); if (changed) console.log('DIACABS.val: rebuild the model (node src/model.js DIACABS) and run again.'); return { changed }; }

module.exports = { sync, syncMultiples };
if (require.main === module) sync();
