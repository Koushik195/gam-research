// Astral: keep assumptions.json in step with the model. Two things are written here, never typed by hand:
// (1) revenueGrowth = growth of the business-line build (plumbing volume × realisation, plus paints & adhesives) on the model's
//     FY26 revenue base (Screener ₹6,569 cr = company ₹6,568.6 cr: plumbing ₹4,678.7 cr + paints & adhesives ₹1,889.9 cr).
// (2) the P/E and EV/EBITDA multiples derived in ASTRAL.ctx.js (own forward medians since Apr-2021 × the building-materials
//     peers' five-year move, excluding Astral itself and distorted peers; nearest half-turn).
// Usage: node tools/authoring/ASTRAL.val.js (also run by ASTRAL.js). Re-run node src/model.js ASTRAL after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'ASTRAL', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'ASTRAL.json');
const r2 = x => Math.round(x * 100) / 100;

// Business-line build: per-year plumbing tonnes, ₹/kg, plumbing revenue, paints & adhesives revenue and the total (₹ crore)
function build(as) {
  const B = as.build;
  let v = B.base.plVol, r = B.base.plReal, pa = B.base.paRev;
  return as.years.map((_, i) => {
    v *= 1 + B.plVolGrowth[i] / 100; r *= 1 + B.plRealGrowth[i] / 100; pa *= 1 + B.paGrowth[i] / 100;
    const pl = v * r / 1e4; // tonnes × ₹/kg × 1,000 kg ÷ 1e7
    return { plVol: v, plReal: r, pl, pa, total: pl + pa };
  });
}

function syncGrowth() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  let prev = M.annual.sales[M.annual.labels.length - 1];
  const want = build(as).map(r => { const g = r2((r.total / prev - 1) * 100); prev = r.total; return g; });
  const changed = want.some((w, i) => Math.abs(w - as.revenueGrowth[i]) > 0.005);
  if (changed) { as.revenueGrowth = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`ASTRAL.val: revenueGrowth ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function syncMultiples() {
  delete require.cache[require.resolve('./ASTRAL.ctx')];
  const X = require('./ASTRAL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`ASTRAL.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  if (syncGrowth()) { console.log('ASTRAL.val: rebuild the model (node src/model.js ASTRAL) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, build, syncGrowth, syncMultiples };
if (require.main === module) sync();
