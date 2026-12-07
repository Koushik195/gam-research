// Crompton Greaves Consumer Electricals: keep assumptions.json in step with the model. Two things are written here, never typed:
// (1) `unallocated` = corporate cost before D&A (corpCash) - segment D&A (segDepShare x the engine's D&A forecast). Crompton's
//     segment results are after the segment's own depreciation only (39% of D&A in FY26), so EBITDA = segment EBIT + segment
//     D&A - corporate cost; the engine computes EBITDA as segments - unallocated. D&A does not depend on `unallocated`, so one
//     pass converges.
// (2) the P/E and EV/EBITDA multiples derived in CROMPTON.ctx.js (own forward P/E median since Apr-2021 on EPS before
//     exceptional items x the appliance and electrical peers' five-year move excluding Crompton and Voltas; nearest half-turn).
// Usage: node tools/authoring/CROMPTON.val.js (also run by CROMPTON.js). Re-run node src/model.js CROMPTON after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'CROMPTON', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'CROMPTON.json');

function syncUnallocated() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const dep = M.forecast.F.dep, want = as.corpCash.map((c, i) => Math.round((c - as.segDepShare * dep[i]) * 10) / 10);
  const changed = want.some((w, i) => Math.abs(w - as.unallocated[i]) > 0.5);
  if (changed) { as.unallocated = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`CROMPTON.val: unallocated ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)} (corpCash ${JSON.stringify(as.corpCash)} - ${as.segDepShare} x dep ${JSON.stringify(dep.map(Math.round))})`);
  return changed;
}

function syncMultiples() {
  delete require.cache[require.resolve('./CROMPTON.ctx')];
  const X = require('./CROMPTON.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`CROMPTON.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  const u = syncUnallocated();
  if (u) { console.log('CROMPTON.val: rebuild the model (node src/model.js CROMPTON) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncUnallocated, syncMultiples };
if (require.main === module) sync();
