// RADICO: keep assumptions.json in sync with (1) the business-line revenue build, (2) the IMFL / Non-IMFL margin build and
// (3) the derived multiples.
// (1) businessLines (P&A and Regular IMFL: volume x realisation; other IMFL; Non-IMFL; reconciliation) -> revenueGrowth, so
//     model revenue = the sum of the lines exactly (checked again in RADICO.ctx.js).
// (2) segMargins (IMFL margin on P&A + Regular + other IMFL revenue; Non-IMFL margin; the reconciliation line at zero)
//     -> ebitdaMargin.
// (3) RADICO.mult.js derives the multiples (own forward median since Apr-2021 x the FMCG factor for names outside the set,
//     nearest half-turn; bull/bear = 75th/25th percentile x factor). The forward history uses our FY27E/FY28E EPS and
//     EBITDA, so after a forecast change run: node src/model.js RADICO; node tools/authoring/RADICO.val.js (until 'in sync').
// Usage: node tools/authoring/RADICO.val.js [--check]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'RADICO', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'RADICO.json');
const r4 = x => Math.round(x * 1e4) / 1e4;

function lineBuild(as, baseSales) {
  const L = as.businessLines, G = as.segMargins;
  const pa = { v: L.pa.baseVolumeMn, r: L.pa.baseRevenue }, rg = { v: L.reg.baseVolumeMn, r: L.reg.baseRevenue };
  let oth = L.otherImfl.baseRevenue, non = L.nonImfl.baseRevenue, prev = baseSales; const rec = L.recon.baseRevenue, rows = [];
  const base = pa.r + rg.r + oth + non + rec;
  if (Math.abs(base - baseSales) > 1) throw new Error(`RADICO lines: base ${base.toFixed(1)} vs FY26 revenue ${baseSales}`);
  as.years.forEach((y, i) => {
    pa.v *= 1 + L.pa.volumeGrowth[i] / 100; pa.r *= (1 + L.pa.volumeGrowth[i] / 100) * (1 + L.pa.realisationGrowth[i] / 100);
    rg.v *= 1 + L.reg.volumeGrowth[i] / 100; rg.r *= (1 + L.reg.volumeGrowth[i] / 100) * (1 + L.reg.realisationGrowth[i] / 100);
    oth *= 1 + L.otherImfl.growth[i] / 100; non *= 1 + L.nonImfl.growth[i] / 100;
    const imfl = pa.r + rg.r + oth, rev = imfl + non + rec;
    const eImfl = imfl * G.imfl[i] / 100, eNon = non * G.nonImfl[i] / 100;
    rows.push({ y, paVol: pa.v, paRev: pa.r, paReal: pa.r / pa.v * 10, regVol: rg.v, regRev: rg.r, regReal: rg.r / rg.v * 10, other: oth, imfl, non, rec, rev,
      vol: pa.v + rg.v, paShareVol: pa.v / (pa.v + rg.v) * 100, paShareImfl: pa.r / imfl * 100, imflShare: imfl / rev * 100,
      eImfl, eNon, ebitda: eImfl + eNon, margin: (eImfl + eNon) / rev * 100, growth: (rev / prev - 1) * 100 });
    prev = rev;
  });
  return rows;
}

function sync({ check = false } = {}) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8')), baseSales = M.annual.sales.at(-1);
  const rows = lineBuild(as, baseSales);
  as.revenueGrowth = rows.map(r => r4(r.growth)); as.ebitdaMargin = rows.map(r => r4(r.margin));
  const linesChanged = JSON.stringify(as) !== before;
  for (const k of Object.keys(require.cache)) if (/RADICO\.mult/.test(k)) delete require.cache[k];
  const X = require('./RADICO.mult');
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.name = "P/E"; ev.name = "EV/EBITDA";
  pe.why = `How most brokers that disclose a method value Radico: P/E on one-year-forward EPS (Motilal Oswal and ICICI Securities 60x FY28E, Jefferies 60x Jun-28E, Antique 55x H1FY29E, Systematix P/E on Sep-27E at initiation; Choice uses a DCF). ${X.MULT.pe.base}x = Radico's own ${X.HB.med.toFixed(1)}x median one-year-forward P/E since Apr-2021 (house forwardMedian: every 5th weekly close, ${X.HB.n} points; reported EPS, exceptional items immaterial; no trough years) x (1 - 28.3%), the FMCG set's median move against its five-year medians at 30-Sep-2026 (the alcobev set excluding Radico is only UNITDSPR and UBL, below three, so the FMCG factor for names outside the set applies), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${X.HB.p75}x / ${X.HB.p25}x) x the same factor. Set by RADICO.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Radico's own ${X.HEV.med.toFixed(1)}x median one-year-forward EV/EBITDA since Apr-2021 (RADICO.mult.js) x (1 - 27.9%), nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA plus Sep-28E net cash (after leases and acceptances). Set by RADICO.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  const msg = changed ? (check ? 'OUT OF SYNC' : `updated${linesChanged ? ' (lines/margins changed: rebuild and run again)' : ''}: rebuild with node src/model.js RADICO`) : 'in sync';
  console.log(`RADICO.val: ${msg}. growth ${as.revenueGrowth} margin ${as.ebitdaMargin} | P/E ${JSON.stringify(X.MULT.pe)} | EV ${JSON.stringify(X.MULT.ev)} | median ${X.HB.med}x EV ${X.HEV.med}x`);
  return { changed, rows };
}

module.exports = { sync, lineBuild };
if (require.main === module) sync({ check: process.argv.includes('--check') });
