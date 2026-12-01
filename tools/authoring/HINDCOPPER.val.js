// Hindustan Copper: write the build-implied engine paths and the derived multiples into assumptions.json.
// 1) revenueGrowth / ebitdaMargin from the business-line build (HINDCOPPER.build.js), so the engine's revenue and EBITDA
//    equal MIC tonnes x LME x USD/INR x realisation factor less royalty and cash costs.
// 2) EV/EBITDA (primary) and P/E (cross-check) multiples derived in HINDCOPPER.ctx.js: own one-year-forward EV/EBITDA median
//    since Apr-2021 (trough years out) x the non-ferrous peers' EV/EBITDA move vs five-year medians, nearest half-turn.
// EBITDA does not depend on the multiples, so two passes converge (paths, then multiples); the next
// `node src/model.js HINDCOPPER` reproduces the target.
// Usage: node tools/authoring/HINDCOPPER.val.js (also run by HINDCOPPER.js)
const fs = require('fs');
const path = require('path');
const { enginePaths } = require('./HINDCOPPER.build');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'HINDCOPPER', 'research', 'assumptions.json');

function syncPaths() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HINDCOPPER', 'screener.json'), 'utf8'));
  const pl = S.tables['profit-loss'], baseSales = pl.rows.Sales[pl.periods.indexOf('Mar 2026')];
  const { growth, margin } = enginePaths(as.build, as.years, baseSales);
  const same = (a, c) => a.length === c.length && a.every((x, i) => Math.abs(x - c[i]) < 0.0005);
  if (same(as.revenueGrowth, growth) && same(as.ebitdaMargin, margin)) { console.log('HINDCOPPER.val: build paths unchanged'); return false; }
  as.revenueGrowth = growth; as.ebitdaMargin = margin;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`HINDCOPPER.val: build paths updated. growth ${growth.join(' / ')}, margin ${margin.join(' / ')}. Re-run node src/model.js HINDCOPPER.`);
  return true;
}

function syncMultiples() {
  delete require.cache[require.resolve('./HINDCOPPER.ctx')];
  const X = require('./HINDCOPPER.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  if (same(ev.multiple, X.MULT) && same(pe.multiple, X.peMULT)) { console.log(`HINDCOPPER.val: multiples unchanged. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`); return false; }
  ev.multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; pe.multiple = { base: X.peMULT.base, bull: X.peMULT.bull, bear: X.peMULT.bear };
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`HINDCOPPER.val: multiples updated. EV/EBITDA ${JSON.stringify(ev.multiple)}, P/E ${JSON.stringify(pe.multiple)}. Re-run node src/model.js HINDCOPPER, then node tools/authoring/HINDCOPPER.js.`);
  return true;
}

module.exports = { syncPaths, syncMultiples };
if (require.main === module) { const p = syncPaths(); if (!p && fs.existsSync(path.join(ROOT, 'data', 'models', 'HINDCOPPER.json'))) syncMultiples(); }
