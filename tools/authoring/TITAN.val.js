// Titan: keep assumptions.json in step with the model. (1) The reconciling line: segments are forecast on the company's
// EBIT basis, so consolidated EBITDA = segment EBIT - corporate cost + depreciation - other income; `unallocated` is set to
// other income - model depreciation + corporate cost (depreciation does not depend on it, so one pass converges).
// (2) The derived multiples from TITAN.ctx.js (P/E: forward P/E median since Apr-2021 x sector move, nearest half-turn;
// EV/EBITDA cross-check) are stored in the valuation block so the engine and the Excel model carry the same target.
// Usage: node tools/authoring/TITAN.val.js (also run by TITAN.js). Rebuilds the model itself when something changed.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'TITAN', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'TITAN.json');
const rebuild = () => execFileSync('node', [path.join(ROOT, 'src', 'model.js'), 'TITAN'], { cwd: ROOT, stdio: 'ignore' });
const r1 = v => Math.round(v * 10) / 10;

function syncAll() {
  let changed = false;
  // 1) reconciling line
  let as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const F = JSON.parse(fs.readFileSync(MODEL, 'utf8')).forecast.F;
  const un = as.years.map((_, i) => r1(as.otherIncome[i] - F.dep[i] + as.corpCost[i]));
  if (un.some((v, i) => v !== as.unallocated[i])) {
    as.unallocated = un; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); rebuild(); changed = true;
    console.log(`TITAN.val: reconciling line set to ${JSON.stringify(un)}`);
  }
  // 2) multiples
  delete require.cache[require.resolve('./TITAN.ctx')];
  const X = require('./TITAN.ctx');
  as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  if (!same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT)) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); rebuild(); changed = true;
    console.log(`TITAN.val: multiples updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  }
  if (!changed) console.log(`TITAN.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  delete require.cache[require.resolve('./TITAN.ctx')];
  return { changed };
}

module.exports = { syncAll };
if (require.main === module) syncAll();
