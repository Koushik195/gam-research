// NALCO: write the build-implied engine paths and the derived multiples into assumptions.json.
// 1) revenueGrowth / ebitdaMargin from the business-line build (NATIONALUM.build.js), so the engine's revenue and EBITDA
//    equal alumina tonnes x $/t + metal tonnes x LME x (1 + premium) (x USD/INR) less cash costs.
// 2) EV/EBITDA (primary) and P/E (cross-check) multiples derived in NATIONALUM.ctx.js: own one-year-forward EV/EBITDA median
//    since Apr-2021 (trough years out) x the non-ferrous peers' EV/EBITDA move vs five-year medians, nearest half-turn.
// EBITDA does not depend on the multiples, so two passes converge (paths, then multiples); the next
// `node src/model.js NATIONALUM` reproduces the target.
// Usage: node tools/authoring/NATIONALUM.val.js (also run by NATIONALUM.js)
const fs = require('fs');
const path = require('path');
const { enginePaths } = require('./NATIONALUM.build');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'NATIONALUM', 'research', 'assumptions.json');

function syncPaths() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NATIONALUM', 'screener.json'), 'utf8'));
  const pl = S.tables['profit-loss'], baseSales = pl.rows.Sales[pl.periods.indexOf('Mar 2026')];
  const { growth, margin } = enginePaths(as.build, as.years, baseSales);
  const same = (a, c) => a.length === c.length && a.every((x, i) => Math.abs(x - c[i]) < 0.0005);
  if (same(as.revenueGrowth, growth) && same(as.ebitdaMargin, margin)) { console.log('NATIONALUM.val: build paths unchanged'); return false; }
  as.revenueGrowth = growth; as.ebitdaMargin = margin;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NATIONALUM.val: build paths updated. growth ${growth.join(' / ')}, margin ${margin.join(' / ')}. Re-run node src/model.js NATIONALUM.`);
  return true;
}

function syncMultiples() {
  delete require.cache[require.resolve('./NATIONALUM.ctx')];
  const X = require('./NATIONALUM.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  if (same(ev.multiple, X.MULT) && same(pe.multiple, X.peMULT)) { console.log(`NATIONALUM.val: multiples unchanged. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`); return false; }
  ev.multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; pe.multiple = { base: X.peMULT.base, bull: X.peMULT.bull, bear: X.peMULT.bear };
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NATIONALUM.val: multiples updated. EV/EBITDA ${JSON.stringify(ev.multiple)}, P/E ${JSON.stringify(pe.multiple)}. Re-run node src/model.js NATIONALUM, then node tools/authoring/NATIONALUM.js.`);
  return true;
}

module.exports = { syncPaths, syncMultiples };
if (require.main === module) { const p = syncPaths(); if (!p && fs.existsSync(path.join(ROOT, 'data', 'models', 'NATIONALUM.json'))) syncMultiples(); }
