// Voltas: keep assumptions.json in step with the model. (1) The reconciling line: segments are forecast on the company's
// EBIT basis, and Screener EBITDA also deducts the JV (Voltbek) loss, so unallocated = model other income - model
// depreciation - JV share (negative, so a loss adds) - unallocable net income. (2) The tax rate on reported PBT is set so that
// tax = 25.5% of PBT before the JV loss (the JV share is after tax and earns no credit). Both depend on the model, so the
// script iterates until stable. (3) The derived multiples from VOLTAS.ctx.js are stored in the valuation block so the engine
// and the Excel model carry the same target. Usage: node tools/authoring/VOLTAS.val.js (also run by VOLTAS.js).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'VOLTAS', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'VOLTAS.json');
const rebuild = () => execFileSync('node', [path.join(ROOT, 'src', 'model.js'), 'VOLTAS'], { cwd: ROOT, stdio: 'ignore' });
const r1 = v => Math.round(v * 10) / 10;
const rd = f => JSON.parse(fs.readFileSync(f, 'utf8'));

function syncLines() {
  let changed = false;
  for (let pass = 0; pass < 8; pass++) {
    const as = rd(FILE), F = rd(MODEL).forecast.F;
    const un = as.years.map((_, i) => r1(F.otherIncome[i] - F.dep[i] - as.jvShare[i] - as.unallocNet[i]));
    const tx = as.years.map((_, i) => r1(as.baseTaxOnPbtExJv * (F.pbt[i] - as.jvShare[i]) / F.pbt[i]));
    const same = un.every((v, i) => v === as.unallocated[i]) && tx.every((v, i) => v === as.taxRate[i]);
    if (same) break;
    as.unallocated = un; as.taxRate = tx; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); rebuild(); changed = true;
  }
  return changed;
}

function syncAll() {
  let changed = syncLines();
  delete require.cache[require.resolve('./VOLTAS.ctx')];
  const X = require('./VOLTAS.ctx');
  const as = rd(FILE);
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  if (!same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT)) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); rebuild(); changed = true;
  }
  const a2 = rd(FILE);
  console.log(`VOLTAS.val: ${changed ? 'updated' : 'unchanged'}. unallocated ${JSON.stringify(a2.unallocated)}, tax ${JSON.stringify(a2.taxRate)}, P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  delete require.cache[require.resolve('./VOLTAS.ctx')];
  return { changed };
}

module.exports = { syncAll, syncLines };
if (require.main === module) syncAll();
