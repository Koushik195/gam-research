// HONASA: keep assumptions.json in sync with (1) the brand-group revenue build, (2) the other-income build on the model's
// own treasury path and (3) the derived multiples. They feed each other (other income -> profit -> cash -> other income; our
// FY27E/FY28E EPS -> the forward P/E history -> the multiple), so sync() rebuilds the model and repeats until nothing moves.
// (1) brandBuild (Mamaearth; younger brands) -> revenueGrowth, so model revenue = the sum of the groups (checked in ctx).
// (2) otherIncome = treasuryYield x lease liabilities (the engine nets leases off treasury) + treasuryYield x half the year's
//     change in net treasury (in-year accrual) + recurring non-treasury items (Rs4 cr; AR FY26 note 24).
// (3) HONASA.mult.js: own forward median since 1-Apr-2024 x the FMCG factor over the same window, nearest half-turn;
//     bull/bear = 75th/25th percentile x factor.
// Usage: node tools/authoring/HONASA.val.js [--check]   (runs src/model.js internally; prints 'in sync' when converged)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'HONASA', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'HONASA.json');
const r4 = x => Math.round(x * 1e4) / 1e4, r1 = x => Math.round(x * 10) / 10;
const LEASES = 135, MISC = 4; // lease liabilities at Mar-26 (Screener borrowings = AR note 5); recurring non-treasury other income

function brandBuild(as, baseSales) {
  const B = as.brandBuild; let me = B.mamaearth.base, yb = B.younger.base, prev = baseSales; const rows = [];
  if (Math.abs(me + yb - baseSales) > 1) throw new Error(`HONASA brands: base ${me + yb} vs FY26 revenue ${baseSales}`);
  as.years.forEach((y, i) => {
    me *= 1 + B.mamaearth.growth[i] / 100; yb *= 1 + B.younger.growth[i] / 100;
    const rev = me + yb; rows.push({ y, me, yb, rev, meShare: me / rev * 100, growth: (rev / prev - 1) * 100 }); prev = rev;
  });
  return rows;
}

// Other income parts on the model's treasury path (engine treasury = net of leases; opening balance earns the engine yield)
function oiBuild(as, M) {
  const A = M.annual, F = M.forecast.F, b = A.labels.length - 1;
  const t0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (as.otherTreasury?.base || 0) - A.borrowings[b];
  const path0 = [t0, ...F.treasury];
  return as.years.map((_, i) => { const y = as.treasuryYield[i] / 100; const engine = y * Math.max(path0[i], 0), lease = y * LEASES, accrual = y * 0.5 * (path0[i + 1] - path0[i]);
    return { open: path0[i], close: path0[i + 1], engine, lease, accrual, misc: MISC, total: engine + lease + accrual + MISC }; });
}

function once(check) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
  as.revenueGrowth = brandBuild(as, M.annual.sales.at(-1)).map(r => r4(r.growth));
  const OI = oiBuild(as, M);
  as.otherIncome = OI.map(o => r1(o.lease + o.accrual + o.misc));
  for (const key of Object.keys(require.cache)) if (/HONASA\.mult/.test(key)) delete require.cache[key];
  const X = require('./HONASA.mult'), n1 = v => v.toFixed(1), f = X.FACTOR;
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values Honasa: of the brokers whose method is in our sources, Kotak Institutional Equities (50x Sep-28E EPS; one-pager dated 30-Sep-2026) and Emkay (50x Jun-28E EPS, 14-Aug-2026) use P/E on forward EPS; HDFC Securities uses 5x Sep-27E EV/sales (and quotes the implied ~49x P/E) and JM Financial a DCF (May-2026). ${X.MULT.pe.base}x Sep-28E EPS = Honasa's own median one-year-forward P/E since 1-Apr-2024 (listed 7-Nov-2023 at Rs324; the listing rally to Rs486 had worked through by late March 2024; ${X.HB.n} weekly closes on reported FY26 EPS Rs6.15, then our FY27-28E; no trough years), ${n1(X.HB.med)}x, x (1 ${f.pe < 0 ? '-' : '+'} ${Math.abs(f.pe).toFixed(1)}%), the move of the 11-name FMCG set against its own medians over the same window at the 30-Sep-2026 close = ${n1(X.HB.med * X.k(f.pe))}x, nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${n1(X.HB.p75)}x / ${n1(X.HB.p25)}x) x the same factor. Post-break window (since 22-Nov-2024) ${n1(X.HBRK.med)}x x (1 - ${Math.abs(f.brkPe).toFixed(1)}%) = ${X.SENS.postBreak}x is a sensitivity row. Set by HONASA.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Honasa's own ${n1(X.HEV.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 (HONASA.mult.js; EV after net treasury and leases) x (1 - ${Math.abs(f.ev).toFixed(1)}%), the FMCG set's EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA plus Sep-28E net treasury. Set by HONASA.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  return { changed, as, X, OI };
}

function sync({ check = false, maxIter = 12 } = {}) {
  const { writeModel } = require('../../src/model');
  for (let i = 0; i < maxIter; i++) {
    const { changed, as, X } = once(check);
    console.log(`HONASA.val pass ${i + 1}: ${changed ? (check ? 'OUT OF SYNC' : 'updated') : 'in sync'} | growth ${as.revenueGrowth} | OI extra ${as.otherIncome} | P/E ${JSON.stringify(X.MULT.pe)} | EV ${JSON.stringify(X.MULT.ev)} | median ${X.HB.med}x EV ${X.HEV.med}x`);
    if (!changed || check) return !changed;
    writeModel('HONASA');
  }
  throw new Error('HONASA.val: did not converge');
}

module.exports = { sync, brandBuild, oiBuild, LEASES, MISC };
if (require.main === module) sync({ check: process.argv.includes('--check') });
