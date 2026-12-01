// Hindustan Zinc: write the build-derived revenue growth and EBITDA margin, and the derived multiples, into assumptions.json.
// 1) syncPaths: HINDZINC.build.js turns the business-line build (volumes x LME x premium x INR/USD, royalty, net cash cost)
//    into the engine's revenueGrowth / ebitdaMargin paths (FY26 base = Screener revenue).
// 2) syncMultiples: HINDZINC.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021 x the
//    non-ferrous peers' EV/EBITDA move vs five-year medians, nearest half-turn; bull = own median, bear = 25th percentile x
//    move) and the P/E cross-check; they are stored so the engine and the Excel model carry the same target.
// The forward EV/EBITDA series uses our FY27E/FY28E EBITDA for recent dates, so run until both report 'unchanged':
//   node tools/authoring/HINDZINC.val.js && node src/model.js HINDZINC   (HINDZINC.js runs both syncs)
const fs = require('fs');
const path = require('path');
const { paths } = require('./HINDZINC.build');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDZINC', 'research', 'assumptions.json');
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-6);

function syncPaths() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const P = paths(as.build, as.build.base.revenue), g = P.map(p => p.g), m = P.map(p => p.m);
  const changed = !same(as.revenueGrowth, g) || !same(as.ebitdaMargin, m);
  if (changed) { as.revenueGrowth = g; as.ebitdaMargin = m; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`HINDZINC.val paths: ${changed ? 'updated' : 'unchanged'}. growth ${g.join(' / ')}, margin ${m.join(' / ')}; EBITDA ${P.map(p => Math.round(p.r.ebitda)).join(' / ')}`);
  return { changed };
}

function syncMultiples() {
  delete require.cache[require.resolve('./HINDZINC.ctx')];
  const X = require('./HINDZINC.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(x => x.key === 'ev'), pe = as.valuation.blend.methods.find(x => x.key === 'pe');
  const eq = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
  const changed = !eq(ev.multiple, X.MULT) || !eq(pe.multiple, X.peMULT);
  if (changed) {
    ev.multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; pe.multiple = { base: X.peMULT.base, bull: X.peMULT.bull, bear: X.peMULT.bear };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  }
  console.log(`HINDZINC.val multiples: ${changed ? 'updated (re-run node src/model.js HINDZINC)' : 'unchanged'}. EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncPaths, syncMultiples };
if (require.main === module) { const a = syncPaths(); if (!a.changed && fs.existsSync(path.join(__dirname, 'HINDZINC.ctx.js'))) syncMultiples(); }
