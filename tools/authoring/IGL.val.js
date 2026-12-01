// Indraprastha Gas: sync assumptions.json with the builds. (1) revenue growth and EBITDA margin from the volume build
// (volume × realisation; volume × EBITDA per scm); (2) the tax rate from the tax build (25.17% on profit before the
// associates' share, plus tax on dividends received from associates), using the last model build's PBT; (3) the derived
// P/E and EV/EBITDA multiples from IGL.ctx.js (own forward median since Apr-2021 × the gas peers' move, nearest
// half-turn). Run `node src/model.js IGL` after any change; a second pass converges (the tax rate moves PBT only a little).
// Usage: node tools/authoring/IGL.val.js (also run by IGL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'IGL', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'IGL.json');

// Other-income build (₹ cr): associates' share and recurring other items; treasury income is the engine's yield.
const OIB = { assoc: [230, 290, 320], other: [60, 60, 60], assocDiv: [110, 110, 110], statutory: 25.168 };

const r2 = x => Math.round(x * 100) / 100, r1 = x => Math.round(x * 10) / 10;
function drivers(as) {
  const B = as.build, rg = [], em = [];
  let vol = B.base.volume, real = B.base.revenue * 10 / B.base.volume, rev0 = B.base.revenue;
  as.years.forEach((y, i) => {
    vol *= 1 + B.volumeGrowth[i] / 100; real *= 1 + B.realisationGrowth[i] / 100;
    const rev = vol * real / 10; rg.push(r2((rev / rev0 - 1) * 100)); em.push(r2(B.ebitdaPerScm[i] / real * 100)); rev0 = rev;
  });
  return { rg, em };
}
function taxFrom(M) { // effective rate on total PBT
  const F = M.forecast.F;
  return F.years.map((y, i) => r1(OIB.statutory * (F.pbt[i] - OIB.assoc[i] + OIB.assocDiv[i]) / F.pbt[i]));
}

function syncMultiples() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const same = (a, c) => a.length === c.length && a.every((x, i) => x === c[i]);
  const log = [];
  const { rg, em } = drivers(as);
  if (!same(as.revenueGrowth, rg) || !same(as.ebitdaMargin, em)) { as.revenueGrowth = rg; as.ebitdaMargin = em; log.push(`drivers ${rg} / ${em}`); }
  const oi = OIB.assoc.map((x, i) => x + OIB.other[i]);
  if (!same(as.otherIncome, oi)) { as.otherIncome = oi; log.push(`otherIncome ${oi}`); }
  if (fs.existsSync(MODEL)) {
    const M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
    const tx = taxFrom(M);
    if (!same(as.taxRate, tx)) { as.taxRate = tx; log.push(`tax ${tx}`); }
    if (!log.length) { // multiples only once the drivers are settled (they need EPS from a converged build)
      delete require.cache[require.resolve('./IGL.ctx')];
      const X = require('./IGL.ctx');
      const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
      const eq = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
      if (!eq(pe.multiple, X.MULT) || !eq(ev.multiple, X.evMULT)) {
        pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
        log.push(`P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
      }
    }
  }
  if (log.length) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`IGL.val: updated (${log.join('; ')}). Re-run node src/model.js IGL, then node tools/authoring/IGL.js.`); }
  else console.log('IGL.val: unchanged (drivers, tax and multiples in sync).');
  return { changed: log.length > 0 };
}

module.exports = { syncMultiples, OIB, drivers, taxFrom };
if (require.main === module) syncMultiples();
