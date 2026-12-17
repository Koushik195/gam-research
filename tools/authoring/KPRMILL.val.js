// K.P.R. Mill: keep assumptions.json in step with the model. Two things are written here, never typed by hand:
// (1) revenueGrowth = growth of the product-line build (garments + yarn and fabric + sugar + ethanol + others on the FY26
//     base of Rs6,650 cr), so that model revenue equals the build in every forecast year.
// (2) the P/E and EV/EBITDA multiples derived in KPRMILL.ctx.js / KPRMILL.ctx2.js (own forward medians since Apr-2021 × the
//     textile peers' five-year move, excluding KPR Mill and distorted peers; nearest half-turn).
// Usage: node tools/authoring/KPRMILL.val.js (also run by KPRMILL.js). Re-run node src/model.js KPRMILL after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'KPRMILL', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'KPRMILL.json');
const r2 = x => Math.round(x * 100) / 100;

function syncGrowth() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const B = as.build, base = M.annual.sales[M.annual.labels.length - 1], KEYS = ['garments', 'yarnFabric', 'sugar', 'ethanol', 'others'];
  const cur = Object.fromEntries(KEYS.map(k => [k, B.base[k]]));
  if (Math.abs(KEYS.reduce((s, k) => s + cur[k], 0) - B.base.total) > 0.5) throw new Error('KPRMILL.val: build base lines do not sum to the base total');
  if (Math.abs(B.base.total - base) > 1) throw new Error('KPRMILL.val: build base total ' + B.base.total + ' differs from model FY26 revenue ' + base);
  let prev = base;
  const want = as.years.map((_, i) => {
    KEYS.forEach(k => { cur[k] *= 1 + B[k + 'Growth'][i] / 100; });
    const tot = KEYS.reduce((s, k) => s + cur[k], 0), g = (tot / prev - 1) * 100; prev = tot; return r2(g);
  });
  const changed = want.some((x, i) => Math.abs(x - as.revenueGrowth[i]) > 0.005);
  if (changed) { as.revenueGrowth = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`KPRMILL.val: revenueGrowth ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function syncMultiples() {
  for (const f of ['./KPRMILL.ctx', './KPRMILL.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./KPRMILL.ctx2');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`KPRMILL.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  if (syncGrowth()) { console.log('KPRMILL.val: rebuild the model (node src/model.js KPRMILL) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncGrowth, syncMultiples };
if (require.main === module) sync();
