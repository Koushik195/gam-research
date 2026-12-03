// ABDL: keep assumptions.json in sync with (1) the business-line revenue build, (2) the interest build on the model's own
// debt path and (3) the derived multiples. The three feed each other (interest -> profit -> debt path -> interest; our
// FY27E/FY28E EPS -> the forward P/E history -> the multiple), so sync() rebuilds the model and repeats until nothing moves.
// (1) businessLines (P&A and Mass Premium & Others: volume x realisation; other operating revenue) -> revenueGrowth, so
//     model revenue = the sum of the lines (checked again in ABDL.ctx.js).
// (2) debtBuild: interest = all-in cost x average gross debt, gross debt = the model's net debt + Rs150 cr of cash.
// (3) ABDL.mult.js: own forward median since 1-Nov-2024 (EPS before one-offs) x the three-name alcobev factor over the same
//     window, nearest half-turn; bull/bear = 75th/25th percentile x factor.
// Usage: node tools/authoring/ABDL.val.js [--check]   (runs src/model.js internally; prints 'in sync' when converged)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'ABDL', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'ABDL.json');
const r4 = x => Math.round(x * 1e4) / 1e4;

function lineBuild(as, baseSales) {
  const L = as.businessLines;
  const pa = { v: L.pa.baseVolumeMn, r: L.pa.baseRevenue }, mp = { v: L.mp.baseVolumeMn, r: L.mp.baseRevenue };
  let oth = L.other.baseRevenue, prev = baseSales; const rows = [];
  const base = pa.r + mp.r + oth;
  if (Math.abs(base - baseSales) > 1) throw new Error(`ABDL lines: base ${base.toFixed(1)} vs FY26 revenue ${baseSales}`);
  as.years.forEach((y, i) => {
    pa.v *= 1 + L.pa.volumeGrowth[i] / 100; pa.r *= (1 + L.pa.volumeGrowth[i] / 100) * (1 + L.pa.realisationGrowth[i] / 100);
    mp.v *= 1 + L.mp.volumeGrowth[i] / 100; mp.r *= (1 + L.mp.volumeGrowth[i] / 100) * (1 + L.mp.realisationGrowth[i] / 100);
    oth *= 1 + L.other.growth[i] / 100;
    const rev = pa.r + mp.r + oth;
    rows.push({ y, paVol: pa.v, paRev: pa.r, paReal: pa.r / pa.v * 10, mpVol: mp.v, mpRev: mp.r, mpReal: mp.r / mp.v * 10, other: oth, rev, vol: pa.v + mp.v,
      paShareVol: pa.v / (pa.v + mp.v) * 100, paShareValue: pa.r / (pa.r + mp.r) * 100, growth: (rev / prev - 1) * 100 });
    prev = rev;
  });
  return rows;
}

// Debt path on the engine's net debt (borrowings incl. leases - cash) and the interest it implies
function debtBuild(as, M) {
  const A = M.annual, F = M.forecast.F, b = A.labels.length - 1, D = as.debtBuild;
  const nd0 = A.borrowings[b] - (A.cash[b] || 0) - (A.investments[b] || 0), gross0 = A.borrowings[b];
  const nd = [nd0, ...F.treasury.map(t => -t)], gross = [gross0, ...F.treasury.map(t => -t + D.cash)];
  const avg = as.years.map((_, i) => (gross[i] + gross[i + 1]) / 2), interest = avg.map((g, i) => D.costOfDebt[i] / 100 * g);
  return { nd, gross, avg, interest };
}

function once(check) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
  const rows = lineBuild(as, M.annual.sales.at(-1));
  as.revenueGrowth = rows.map(r => r4(r.growth));
  const DB = debtBuild(as, M);
  as.interest = DB.interest.map(v => Math.round(v));
  for (const key of Object.keys(require.cache)) if (/ABDL\.mult/.test(key)) delete require.cache[key];
  const X = require('./ABDL.mult'), n1 = v => v.toFixed(1);
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values ABD: of the brokers that disclose a method, ICICI Direct (42x FY28E EPS, 25-Jul-2026), Bajaj Broking (40x FY28E, May-2026) and Jefferies (44x Sep-27E EPS at its Sep-2025 initiation) use P/E on one-year-forward EPS; Choice uses a DCF. ${X.MULT.pe.base}x Sep-28E EPS = ABD's own median one-year-forward P/E since 1-Nov-2024 (listed 2-Jul-2024; the four post-listing months are skipped and the window starts at the first weekly close after Q2FY25, the first quarter of sustained post-IPO profit; ${X.HB.n} weekly closes; FY26 EPS before the Rs45.45 cr earlier-year tax charge and the labour-code item = Rs${X.EPS26_BASE.toFixed(2)}, then our FY27-28E; no trough years), ${n1(X.HB.med)}x, x (1 - 12.6%), the move of the three alcobev peers (United Spirits, UBL, Radico) against their own medians over the same window at the 30-Sep-2026 close = ${n1(X.HB.med * X.k(X.FACTOR.pe))}x, nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${n1(X.HB.p75)}x / ${n1(X.HB.p25)}x) x the same factor. On reported FY26 EPS the median is ${n1(X.HR.med)}x (sensitivity). Set by ABDL.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = ABD's own ${n1(X.HEV.med)}x median one-year-forward EV/EBITDA since 1-Nov-2024 (ABDL.mult.js) x (1 - 8.0%), the three alcobev peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA less Sep-28E net debt. Set by ABDL.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  return { changed, as, X, DB };
}

function sync({ check = false, maxIter = 12 } = {}) {
  const { writeModel } = require('../../src/model');
  for (let i = 0; i < maxIter; i++) {
    const { changed, as, X } = once(check);
    console.log(`ABDL.val pass ${i + 1}: ${changed ? (check ? 'OUT OF SYNC' : 'updated') : 'in sync'} | growth ${as.revenueGrowth} | interest ${as.interest} | P/E ${JSON.stringify(X.MULT.pe)} | EV ${JSON.stringify(X.MULT.ev)} | median ${X.HB.med}x EV ${X.HEV.med}x`);
    if (!changed || check) return !changed;
    writeModel('ABDL');
  }
  throw new Error('ABDL.val: did not converge');
}

module.exports = { sync, lineBuild, debtBuild };
if (require.main === module) sync({ check: process.argv.includes('--check') });
