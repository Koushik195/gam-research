// Havells India: keep assumptions.json in step with the model. Two things are written here, never typed by hand:
// (1) `unallocated` = corporate cost (corpCost, before depreciation) - the engine's depreciation forecast. Havells reports
//     segment results after depreciation, so EBITDA = segment EBIT + D&A - corporate cost; the engine computes EBITDA as
//     segments - unallocated. Depreciation does not depend on `unallocated`, so one pass converges.
// (2) the P/E and EV/EBITDA multiples derived in HAVELLS.ctx.js (own forward P/E median since Apr-2021 on EPS before
//     one-offs x the appliance and electrical peers' five-year move excluding Havells; nearest half-turn). The own forward
//     P/E uses our FY27E/FY28E EPS, which do not depend on the multiples.
// Usage: node tools/authoring/HAVELLS.val.js (also run by HAVELLS.js). Re-run node src/model.js HAVELLS after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'HAVELLS', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'HAVELLS.json');

function syncUnallocated() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const dep = M.forecast.F.dep, want = as.corpCost.map((c, i) => Math.round((c - dep[i]) * 10) / 10);
  const changed = want.some((w, i) => Math.abs(w - as.unallocated[i]) > 0.5);
  if (changed) { as.unallocated = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`HAVELLS.val: unallocated ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)} (corp ${JSON.stringify(as.corpCost)} - dep ${JSON.stringify(dep.map(Math.round))})`);
  return changed;
}

function syncMultiples() {
  delete require.cache[require.resolve('./HAVELLS.ctx')];
  const X = require('./HAVELLS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`HAVELLS.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  const u = syncUnallocated();
  if (u) { console.log('HAVELLS.val: rebuild the model (node src/model.js HAVELLS) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncUnallocated, syncMultiples };
if (require.main === module) sync();
