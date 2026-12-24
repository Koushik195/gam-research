// VEDL: write derived inputs into assumptions.json. (1) syncBuilds: Zinc India = our published HINDZINC model (EBITDA
// exactly; revenue x 39,057/40,844 to the segment definition); Zinc International = mined kt x EBITDA US$/t x INR/USD
// (ziBuild). (2) syncTax: the tax line = 26% tax + minorities (39.29% of HZL's PAT in the HINDZINC model + 26% of
// Black Mountain/Gamsberg), as % of the model's PBT (needs data/models/VEDL.json built). (3) syncVal (--val): the
// multiples, net debt and the holding-company discount derived in VEDL.ctx.js.
// Usage: node tools/authoring/VEDL.val.js [--val]  (repeat with node src/model.js VEDL until "unchanged").
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'VEDL', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;
const TAX = 26;

function builds(as) {
  const Z = as.zincBuild, B = as.ziBuild, seg = k => as.segments.find(s => s.key === k);
  const zRev = Z.hzlSales.map(s => s * Z.revRatio), zE = Z.hzlEbitda;
  const ziRev = B.kt.map((k, i) => k * B.lmeRatio * B.lme[i] * B.fx[i] / 1e4), ziE = B.kt.map((k, i) => k * B.usdT[i] * B.fx[i] / 1e4);
  const ziPat = ziE.map(e => Math.max(0, (e - B.fixedCost) * 0.73));
  const nci = Z.hzlPat.map((p, i) => p * Z.nciPct / 100 + ziPat[i] * B.nciPct / 100);
  const g = (base, arr) => arr.map((x, i) => r4((x / (i ? arr[i - 1] : base) - 1) * 100));
  return { zRev, zE, ziRev, ziE, ziPat, nci,
    zinc_: { g: g(seg('zinc').base, zRev), m: zE.map((e, i) => r4(e / zRev[i] * 100)) },
    zi_: { g: g(seg('zi').base, ziRev), m: ziE.map((e, i) => r4(e / ziRev[i] * 100)) } };
}

function syncBuilds() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as);
  const HZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDZINC.json'), 'utf8')).forecast.F, Z = as.zincBuild;
  Z.hzlSales = HZ.sales.map(Math.round); Z.hzlEbitda = HZ.ebitda.map(Math.round); Z.hzlPat = HZ.pat.map(Math.round); Z.hzlCapex = HZ.capex.map(Math.round);
  const B = builds(as);
  for (const s of as.segments) { const b = B[s.key + '_']; if (b) { s.growth = b.g; s.marginPct = b.m; } }
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`VEDL.val builds: ${changed ? 'updated' : 'unchanged'}. Zinc India rev ${B.zRev.map(Math.round).join('/')}, EBITDA ${B.zE.join('/')}; ZI rev ${B.ziRev.map(Math.round).join('/')}, EBITDA ${B.ziE.map(Math.round).join('/')}; NCI ${B.nci.map(Math.round).join('/')}`);
  return { changed, B };
}

function syncTax() {
  const MF = path.join(ROOT, 'data', 'models', 'VEDL.json'); if (!fs.existsSync(MF)) return { changed: false };
  const F = JSON.parse(fs.readFileSync(MF, 'utf8')).forecast.F, as = JSON.parse(fs.readFileSync(FILE, 'utf8')), B = builds(as);
  const rate = F.pbt.map((p, i) => r4(TAX + B.nci[i] / p * 100));
  const changed = JSON.stringify(rate) !== JSON.stringify(as.taxRate);
  if (changed) { as.taxRate = rate; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`VEDL.val tax+NCI: ${changed ? 'updated' : 'unchanged'} ${rate.join('/')} on PBT ${F.pbt.map(Math.round).join('/')}${changed ? '. Re-run node src/model.js VEDL.' : ''}`);
  return { changed };
}

function syncVal() {
  delete require.cache[require.resolve('./VEDL.ctx')];
  const X = require('./VEDL.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, M0 = as.valuation.blend.methods, find = re => P.find(p => re.test(p.name));
  const hz = find(/^Hindustan Zinc/); hz.adj = { base: X.HZV, bull: X.HZV, bear: X.HZV }; hz.metricLabel = X.WHY.hzLabel; hz.note = X.WHY.hz;
  const zi = P.find(p => p.seg === 'zi'); zi.multiple = Object.fromEntries(Object.entries(X.MULT.zi).map(([k, v]) => [k, r4(v * X.OWN_ZI)])); zi.note = X.WHY.zi;
  for (const k of ['cu', 'oth']) { const p = P.find(q => q.seg === k); p.multiple = { ...X.MULT[k] }; p.note = X.WHY[k]; }
  const u = P.find(p => p.unalloc); u.multiple = { ...X.MULT.oth }; u.note = X.WHY.unalloc;
  const nd = find(/net debt/); nd.adj = { base: -X.NDX, bull: -X.NDX, bear: -X.NDX }; nd.metricLabel = X.WHY.ndLabel; nd.note = X.WHY.nd;
  const dc = find(/discount/); dc.adj = { ...X.DISC_ADJ }; dc.metricLabel = X.WHY.discLabel; dc.note = X.WHY.disc;
  M0.find(mm => mm.key === 'sotp').why = X.WHY.sotp;
  const pe = M0.find(mm => mm.key === 'pe'); pe.multiple = { ...X.PEMULT }; pe.why = X.WHY.pe;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`VEDL.val valuation: ${changed ? 'updated' : 'unchanged'}. discount ${JSON.stringify(X.DISC)}, adj ${JSON.stringify(X.DISC_ADJ)}, P/E ${JSON.stringify(X.PEMULT)}${changed ? '. Re-run node src/model.js VEDL.' : `; target ₹${X.V.tp}`}`);
  return { changed };
}

module.exports = { builds, syncBuilds, syncTax, syncVal, TAX };
if (require.main === module) { syncBuilds(); syncTax(); if (process.argv.includes('--val') && fs.existsSync(path.join(__dirname, 'VEDL.ctx.js'))) syncVal(); }
