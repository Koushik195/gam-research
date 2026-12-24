// VAML: write derived inputs into assumptions.json. (1) syncBuilds: segment growth and margins from the tonnes x US$/t x
// INR/USD build (alBuild). Segment 'va' carries ALL consolidated revenue (Screener basis: metal tonnes x revenue per tonne)
// and Vedanta Aluminium's own EBITDA (Jharsuguda smelter, Lanjigarh refinery, mines: Jharsuguda tonnes x US$/t); segment
// 'balco' is BALCO's EBITDA only (its revenue sits inside the consolidated line; driver = EBITDA, revenue 0%, margin 100%),
// because the company discloses EBITDA by entity but not revenue. (2) syncVal: the EV/EBITDA multiples derived in
// VAML.ctx.js (house rule, PLAYBOOK §4 and §7c). Usage: node tools/authoring/VAML.val.js (repeat until "unchanged").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'VAML', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function builds(as) {
  const B = as.alBuild, seg = k => as.segments.find(s => s.key === k);
  const kt = B.jsgKt.map((j, i) => j + B.balcoKt[i]);
  const rev = kt.map((k, i) => k * B.revUsdT[i] * B.fx[i] / 1e4);
  const va = B.jsgKt.map((k, i) => k * B.vaUsdT[i] * B.fx[i] / 1e4), balco = B.balcoKt.map((k, i) => k * B.balcoUsdT[i] * B.fx[i] / 1e4);
  const g = (base, arr) => arr.map((x, i) => r4((x / (i ? arr[i - 1] : base) - 1) * 100));
  return { kt, rev, va, balco,
    va_: { g: g(seg('va').base, rev), m: va.map((e, i) => r4(e / rev[i] * 100)) },
    balco_: { g: g(seg('balco').base, balco), m: [100, 100, 100] } };
}

function syncBuilds() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), B = builds(as), before = JSON.stringify(as.segments);
  for (const s of as.segments) { const b = B[s.key + '_']; if (b) { s.growth = b.g; s.marginPct = b.m; } }
  const changed = JSON.stringify(as.segments) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`VAML.val builds: ${changed ? 'updated' : 'unchanged'}. kt ${B.kt.join('/')}; revenue ${B.rev.map(Math.round).join('/')}; EBITDA VA ${B.va.map(Math.round).join('/')}, BALCO ${B.balco.map(Math.round).join('/')}`);
  return { changed };
}

function syncVal() {
  delete require.cache[require.resolve('./VAML.ctx')];
  const X = require('./VAML.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, M0 = as.valuation.blend.methods;
  const m = X.MULT, bal = c => r4(m[c] * X.OWN_BALCO);
  P.find(p => p.seg === 'va').multiple = { ...m }; P.find(p => p.seg === 'va').note = X.WHY.va;
  P.find(p => p.seg === 'balco').multiple = { base: bal('base'), bull: bal('bull'), bear: bal('bear') }; P.find(p => p.seg === 'balco').note = X.WHY.balco;
  P.find(p => p.unalloc).multiple = { ...m }; P.find(p => p.unalloc).note = X.WHY.unalloc;
  const adj = P.find(p => /minorit/i.test(p.name)); adj.adj = { base: X.MI_ADJ, bull: X.MI_ADJ, bear: X.MI_ADJ }; adj.note = X.WHY.mi;
  M0.find(mm => mm.key === 'sotp').why = X.WHY.sotp;
  const pe = M0.find(mm => mm.key === 'pe'); if (pe) { pe.multiple = { ...X.PEMULT }; pe.why = X.WHY.pe; }
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`VAML.val multiples: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(m)}, P/E ${JSON.stringify(X.PEMULT)}, MI adj ${X.MI_ADJ}${changed ? '. Re-run node src/model.js VAML.' : `; target ₹${X.V.tp}`}`);
  return { changed };
}

module.exports = { builds, syncBuilds, syncVal };
if (require.main === module) { syncBuilds(); if (process.argv.includes('--val') && fs.existsSync(path.join(__dirname, 'VAML.ctx.js'))) syncVal(); }
