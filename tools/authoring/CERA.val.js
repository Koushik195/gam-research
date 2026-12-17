// Cera Sanitaryware: keep assumptions.json in step with the model. Two things are written here, never typed by hand:
// (1) revenueGrowth = growth of the product-line build (sanitaryware + faucetware + tiles + wellness on the comparable,
//     new-presentation FY26 base of Rs1,988 cr) expressed on the model's FY26 revenue (Screener Rs2,050 cr, old presentation),
//     so that model revenue equals the build in every forecast year.
// (2) the P/E and EV/EBITDA multiples derived in CERA.ctx.js / CERA.ctx2.js (own forward medians since Apr-2021 × the
//     building-materials peers' five-year move, excluding Cera and distorted peers; nearest half-turn).
// Usage: node tools/authoring/CERA.val.js (also run by CERA.js). Re-run node src/model.js CERA after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'CERA', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'CERA.json');
const r2 = x => Math.round(x * 100) / 100;

function syncGrowth() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const B = as.build, base = M.annual.sales[M.annual.labels.length - 1];
  let sw = B.base.sanitaryware, fw = B.base.faucetware, t = B.base.tiles, w = B.base.wellness, prev = base;
  if (Math.abs(sw + fw + t + w - B.base.total) > 0.5) throw new Error('CERA.val: build base lines do not sum to the base total');
  const want = as.years.map((_, i) => {
    sw *= 1 + B.sanitarywareGrowth[i] / 100; fw *= 1 + B.faucetwareGrowth[i] / 100; t *= 1 + B.tilesGrowth[i] / 100; w *= 1 + B.wellnessGrowth[i] / 100;
    const tot = sw + fw + t + w, g = (tot / prev - 1) * 100; prev = tot; return r2(g);
  });
  const changed = want.some((x, i) => Math.abs(x - as.revenueGrowth[i]) > 0.005);
  if (changed) { as.revenueGrowth = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`CERA.val: revenueGrowth ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function syncMultiples() {
  for (const f of ['./CERA.ctx', './CERA.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./CERA.ctx2');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`CERA.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  if (syncGrowth()) { console.log('CERA.val: rebuild the model (node src/model.js CERA) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncGrowth, syncMultiples };
if (require.main === module) sync();
