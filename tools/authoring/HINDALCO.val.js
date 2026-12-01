// Hindalco: write derived inputs into assumptions.json. (1) syncBuilds: segment growth and margins from the volume x
// price builds (novBuild: kt x US$/t x INR/USD; indiaBuild: kt x Rs/t for revenue, kt x US$ EBITDA/t x INR/USD for
// EBITDA; the elimination moves with upstream revenue). (2) syncVal: the SOTP multiples and listed-stake adjustment
// derived in HINDALCO.ctx.js (house rule, PLAYBOOK §4 and §7c). Multiples do not change EPS, but the implied Novelis
// multiple uses our forward EBITDA, so run until "unchanged". Usage: node tools/authoring/HINDALCO.val.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDALCO', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function builds(as) {
  const N = as.novBuild, I = as.indiaBuild, out = {};
  const run = (base, rev, eb) => { let prev = base; const g = [], m = []; rev.forEach((r, i) => { g.push(r4((r / prev - 1) * 100)); m.push(r4(eb[i] / r * 100)); prev = r; }); return { g, m, rev, eb }; };
  const seg = k => as.segments.find(s => s.key === k);
  out.nov = run(seg('nov').base, N.kt.map((k, i) => k * N.revUsdT[i] * N.fx[i] / 1e4), N.kt.map((k, i) => k * N.ebitdaUsdT[i] * N.fx[i] / 1e4));
  for (const k of ['up', 'dn', 'cu']) out[k] = run(seg(k).base, I[k + 'Kt'].map((v, i) => v * I[k + 'RevK'][i] / 10), I[k + 'Kt'].map((v, i) => v * I[k + 'UsdT'][i] * I.fx[i] / 1e4));
  out.elim = { g: out.up.g.slice(), m: [0, 0, 0] };
  return out;
}

function syncBuilds() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), B = builds(as), before = JSON.stringify(as.segments);
  for (const s of as.segments) { s.growth = B[s.key].g; s.marginPct = B[s.key].m; }
  const changed = JSON.stringify(as.segments) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`HINDALCO.val builds: ${changed ? 'updated' : 'unchanged'}. EBITDA ${['nov', 'up', 'dn', 'cu'].map(k => `${k} ${B[k].eb.map(Math.round).join('/')}`).join('; ')}`);
  return { changed };
}

function syncVal() {
  delete require.cache[require.resolve('./HINDALCO.ctx')];
  const X = require('./HINDALCO.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, M0 = as.valuation.blend.methods;
  const nov = P.find(p => p.seg === 'nov');
  nov.multiple = { ...X.MULT.nov }; nov.note = X.WHY.nov;
  for (const p of P.filter(p => ['up', 'dn', 'cu'].includes(p.seg) || p.unalloc)) { p.multiple = { ...X.MULT.ind }; p.note = X.WHY.ind; }
  const st = P.find(p => /Listed group stakes/.test(p.name));
  st.adj = Object.fromEntries(Object.entries(X.reval).map(([c, v]) => [c, Math.round(v)]));
  st.metricLabel = X.WHY.stakesLabel; st.note = X.WHY.stakes;
  const ev = M0.find(m => m.key === 'ev'); ev.multiple = { ...X.MULT.ev }; ev.why = X.WHY.ev;
  M0.find(m => m.key === 'sotp').why = X.WHY.sotp;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`HINDALCO.val multiples: ${changed ? 'updated' : 'unchanged'}. Novelis ${JSON.stringify(X.MULT.nov)}, India ${JSON.stringify(X.MULT.ind)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}, stakes ${JSON.stringify(st.adj)}${changed ? '. Re-run node src/model.js HINDALCO, then node tools/authoring/HINDALCO.js.' : `; SOTP ₹${X.V.tp}`}`);
  return { changed };
}

module.exports = { builds, syncBuilds, syncVal };
if (require.main === module) { syncBuilds(); if (fs.existsSync(path.join(__dirname, 'HINDALCO.ctx.js'))) syncVal(); }
