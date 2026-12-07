// Kajaria Ceramics: keep assumptions.json in step with the model. Three things are written here, never typed by hand:
// (1) revenueGrowth = growth of the business-line build (tile volume × realisation + bathware + adhesives) on the model's
//     FY26 revenue base (Screener ₹4,830 cr; the build base ₹4,830.36 cr is the audited figure).
// (2) FY27E payout = ordinary 45% + (₹296.7 cr buyback + ₹50 cr Kajaria Bathware minority buyout) / FY27E profit: the engine has
//     no buyback or minority-purchase line, so both cash outflows are booked as FY27 distributions. FY27E profit does not
//     depend on the FY27 payout (other income uses opening cash), so one pass converges.
// (3) the P/E and EV/EBITDA multiples derived in KAJARIACER.ctx.js (own forward medians since Apr-2021 on EPS before
//     one-offs × the building-materials peers' five-year move, excluding Kajaria and distorted peers; nearest half-turn).
// Usage: node tools/authoring/KAJARIACER.val.js (also run by KAJARIACER.js). Re-run node src/model.js KAJARIACER after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'KAJARIACER', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'KAJARIACER.json');
const r2 = x => Math.round(x * 100) / 100;
const ORDINARY = 45;

function syncGrowth() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const B = as.build, base = M.annual.sales[M.annual.labels.length - 1];
  let v = B.base.tileVolume, r = B.base.tileRealisation, bt = B.base.bath, ad = B.base.adhesives, prev = base;
  const want = as.years.map((_, i) => {
    v *= 1 + B.tileVolumeGrowth[i] / 100; r *= 1 + B.tileRealisationGrowth[i] / 100; bt *= 1 + B.bathGrowth[i] / 100; ad *= 1 + B.adhesivesGrowth[i] / 100;
    const tot = v * r / 10 + bt + ad, g = (tot / prev - 1) * 100; prev = tot; return r2(g);
  });
  const changed = want.some((w, i) => Math.abs(w - as.revenueGrowth[i]) > 0.005);
  if (changed) { as.revenueGrowth = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`KAJARIACER.val: revenueGrowth ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function syncPayout() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KAJARIACER', 'research', 'company.json'), 'utf8'));
  const dist = C.buyback.amount + C.kbplBuyout.amount, want = Math.round((ORDINARY + dist / M.forecast.F.pat[0] * 100) * 10) / 10;
  const changed = Math.abs(want - as.payout[0]) > 0.05 || as.payout[1] !== ORDINARY || as.payout[2] !== ORDINARY;
  if (changed) { as.payout = [want, ORDINARY, ORDINARY]; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`KAJARIACER.val: payout ${changed ? 'updated' : 'unchanged'} [${want}, ${ORDINARY}, ${ORDINARY}] (FY27E distributions incl. ₹${dist} cr buyback + bathware buyout)`);
  return changed;
}

function syncMultiples() {
  delete require.cache[require.resolve('./KAJARIACER.ctx')];
  const X = require('./KAJARIACER.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`KAJARIACER.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  if (syncGrowth()) { console.log('KAJARIACER.val: rebuild the model (node src/model.js KAJARIACER) and run again.'); return { changed: true }; }
  if (syncPayout()) { console.log('KAJARIACER.val: rebuild the model (node src/model.js KAJARIACER) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncGrowth, syncPayout, syncMultiples };
if (require.main === module) sync();
