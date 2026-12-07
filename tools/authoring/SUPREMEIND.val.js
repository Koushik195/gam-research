// Supreme Industries: keep assumptions.json in step with the model. Three things are written here, never typed by hand:
// (1) revenueGrowth = growth of the business-line build (volume × realisation for piping, packaging, industrial and consumer
//     products, plus 'others') on the model's FY26 revenue base (Screener ₹11,218 cr = audited ₹11,217.67 cr).
// (2) otherIncome (non-treasury) = Supreme Petrochem profit × 30.78% ÷ (1 − tax) + misc. income: the associate share is booked
//     after tax, but the engine taxes all other income, so it is grossed up to land the right consolidated profit.
// (3) the P/E and EV/EBITDA multiples derived in SUPREMEIND.ctx.js (own forward medians since Apr-2021 × the building-materials
//     peers' five-year move, excluding Supreme itself and distorted peers; nearest half-turn).
// Usage: node tools/authoring/SUPREMEIND.val.js (also run by SUPREMEIND.js). Re-run node src/model.js SUPREMEIND after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'SUPREMEIND', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'SUPREMEIND.json');
const r2 = x => Math.round(x * 100) / 100;
const LINES = ['piping', 'packaging', 'industrial', 'consumer'];

// Business-line build: returns per-year revenue by line and the total
function build(as) {
  const B = as.build, st = {};
  LINES.forEach(l => { st[l] = { v: B.base[l + 'Vol'], r: B.base[l + 'Real'] }; });
  let oth = B.base.others;
  return as.years.map((_, i) => {
    const row = {};
    LINES.forEach(l => {
      st[l].v *= 1 + B[l + 'VolGrowth'][i] / 100; st[l].r *= 1 + B[l + 'RealGrowth'][i] / 100;
      row[l + 'Vol'] = st[l].v; row[l + 'Real'] = st[l].r; row[l] = st[l].v * st[l].r / 1e4; // tonnes × ₹/kg × 1,000 kg ÷ 1e7
    });
    oth *= 1 + B.othersGrowth[i] / 100; row.others = oth;
    row.total = LINES.reduce((s, l) => s + row[l], 0) + oth;
    row.vol = LINES.reduce((s, l) => s + row[l + 'Vol'], 0);
    return row;
  });
}

function syncGrowth() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  let prev = M.annual.sales[M.annual.labels.length - 1];
  const want = build(as).map(r => { const g = r2((r.total / prev - 1) * 100); prev = r.total; return g; });
  const changed = want.some((w, i) => Math.abs(w - as.revenueGrowth[i]) > 0.005);
  if (changed) { as.revenueGrowth = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`SUPREMEIND.val: revenueGrowth ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function assocShare(as) { return as.associate.splPat.map(p => p * as.associate.stake / 100); }
function syncOtherIncome() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const want = assocShare(as).map((s, i) => r2(s / (1 - as.taxRate[i] / 100) + as.associate.misc));
  const changed = want.some((w, i) => Math.abs(w - as.otherIncome[i]) > 0.005);
  if (changed) { as.otherIncome = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`SUPREMEIND.val: otherIncome ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)} (associate share ${assocShare(as).map(x => x.toFixed(1)).join(' / ')})`);
  return changed;
}

function syncMultiples() {
  delete require.cache[require.resolve('./SUPREMEIND.ctx')];
  const X = require('./SUPREMEIND.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) { pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`SUPREMEIND.val: multiples ${changed ? 'updated' : 'unchanged'}. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  const g = syncGrowth(), o = syncOtherIncome();
  if (g || o) { console.log('SUPREMEIND.val: rebuild the model (node src/model.js SUPREMEIND) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, build, assocShare, syncGrowth, syncOtherIncome, syncMultiples, LINES };
if (require.main === module) sync();
