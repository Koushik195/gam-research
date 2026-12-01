// Mahanagar Gas: sync assumptions.json with the builds. (1) revenue growth and EBITDA margin from the volume build
// (volume × realisation; volume × EBITDA per scm); (2) interest from the interest build (lease interest plus a cost of
// debt on average net debt in any year the engine's net treasury turns negative), using the last model build's treasury;
// (3) the recurring non-treasury other income; (4) the derived P/E and EV/EBITDA multiples from MGL.ctx.js (own forward
// median since Apr-2021 × the gas peers' move, nearest half-turn). Run `node src/model.js MGL` after any change; a
// second pass converges. Usage: node tools/authoring/MGL.val.js (also run by MGL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MGL', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'MGL.json');

// Other-income and interest builds (₹ cr). Treasury income is the engine's yield on net treasury.
const OIB = { other: [37, 38, 40], lease: [24, 24, 24], debtCost: 7.5, tre0: 1039 };

const r2 = x => Math.round(x * 100) / 100;
function drivers(as) {
  const B = as.build, rg = [], em = [];
  let vol = B.base.volume, real = B.base.revenue * 10 / B.base.volume, rev0 = B.base.revenue;
  as.years.forEach((y, i) => {
    vol *= 1 + B.volumeGrowth[i] / 100; real *= 1 + B.realisationGrowth[i] / 100;
    const rev = vol * real / 10; rg.push(r2((rev / rev0 - 1) * 100)); em.push(r2(B.ebitdaPerScm[i] / real * 100)); rev0 = rev;
  });
  return { rg, em };
}
function interestFrom(M) { // lease interest + debt cost on average net debt (negative net treasury)
  const T = M.forecast.F.treasury;
  return T.map((t, i) => { const open = i ? T[i - 1] : OIB.tre0, nd = Math.max(0, -(open + t) / 2); return Math.round(OIB.lease[i] + OIB.debtCost / 100 * nd); });
}

function syncMultiples() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const same = (a, c) => a.length === c.length && a.every((x, i) => x === c[i]);
  const log = [];
  const { rg, em } = drivers(as);
  if (!same(as.revenueGrowth, rg) || !same(as.ebitdaMargin, em)) { as.revenueGrowth = rg; as.ebitdaMargin = em; log.push(`drivers ${rg} / ${em}`); }
  if (!same(as.otherIncome, OIB.other)) { as.otherIncome = [...OIB.other]; log.push(`otherIncome ${OIB.other}`); }
  if (fs.existsSync(MODEL)) {
    const M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
    const it = interestFrom(M);
    if (!same(as.interest, it)) { as.interest = it; log.push(`interest ${it}`); }
    if (!log.length) { // multiples only once the drivers are settled (they need EPS from a converged build)
      delete require.cache[require.resolve('./MGL.ctx')];
      const X = require('./MGL.ctx');
      const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
      const eq = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
      if (!eq(pe.multiple, X.MULT) || !eq(ev.multiple, X.evMULT)) {
        pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
        log.push(`P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
      }
    }
  }
  if (log.length) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`MGL.val: updated (${log.join('; ')}). Re-run node src/model.js MGL, then node tools/authoring/MGL.js.`); }
  else console.log('MGL.val: unchanged (drivers, interest and multiples in sync).');
  return { changed: log.length > 0 };
}

module.exports = { syncMultiples, OIB, drivers, interestFrom };
if (require.main === module) syncMultiples();
