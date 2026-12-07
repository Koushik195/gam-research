// DOMS: keep assumptions.json in sync with (1) the two-segment build, (2) the other-income build and (3) the derived multiples.
// They feed each other (our FY27E/FY28E EPS -> the forward P/E history -> the multiple), so sync() rebuilds the model and
// repeats until nothing moves.
// (1) segmentBuild (Stationery; Hygiene; inter-segment) -> revenueGrowth and ebitdaMargin, so model revenue and EBITDA = the
//     sum of the segments (checked in DOMS.ctx.js).
// (2) otherIncome = sourced parts outside the engine's yield (the engine earns its yield only on positive opening net treasury,
//     and DOMS is in net debt): interest on working cash and bank balances (yield x Rs61.8 cr, the Mar-26 level) + other
//     interest Rs1.27 cr + foreign-exchange gain at the FY26 level Rs8.34 cr + miscellaneous Rs1.09 cr (AR FY26 note 28).
// (3) DOMS.mult.js: own forward median since 1-Apr-2024 x the FMCG factor over the same window (thin-peer rule: only two usable
//     stationery names), nearest half-turn; bull/bear = 75th/25th percentile x factor.
// Usage: node tools/authoring/DOMS.val.js [--check]   (runs src/model.js internally; prints 'in sync' when converged)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'DOMS', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'DOMS.json');
const r4 = x => Math.round(x * 1e4) / 1e4, r1 = x => Math.round(x * 10) / 10;
const OI_PARTS = { cash: 61.8, otherInterest: 1.27, fx: 8.34, misc: 1.09 }; // Rs cr; AR FY26 note 28 and balance sheet

function segBuild(as, baseSales) {
  const B = as.segmentBuild; let st = B.stationery.base, hy = B.hygiene.base, prev = baseSales; const rows = [];
  if (Math.abs(st + hy + B.interSegment - baseSales) > 1) throw new Error(`DOMS segments: base ${st + hy + B.interSegment} vs FY26 revenue ${baseSales}`);
  as.years.forEach((y, i) => {
    st *= 1 + B.stationery.growth[i] / 100; hy *= 1 + B.hygiene.growth[i] / 100;
    const rev = st + hy + B.interSegment, stE = st * B.stationery.margin[i] / 100, hyE = hy * B.hygiene.margin[i] / 100;
    rows.push({ y, st, hy, rev, stE, hyE, ebitda: stE + hyE, margin: (stE + hyE) / rev * 100, hyShare: hy / rev * 100, growth: (rev / prev - 1) * 100 }); prev = rev;
  });
  return rows;
}

// Other-income parts on the model's treasury path (engine treasury = net of borrowings and leases)
function oiBuild(as, M) {
  const A = M.annual, F = M.forecast.F, b = A.labels.length - 1;
  const t0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (as.otherTreasury?.base || 0) - A.borrowings[b];
  const path0 = [t0, ...F.treasury];
  return as.years.map((_, i) => { const y = as.treasuryYield[i] / 100; const engine = y * Math.max(path0[i], 0), cash = y * OI_PARTS.cash;
    const extra = cash + OI_PARTS.otherInterest + OI_PARTS.fx + OI_PARTS.misc;
    return { open: path0[i], close: path0[i + 1], engine, cash, otherInterest: OI_PARTS.otherInterest, fx: OI_PARTS.fx, misc: OI_PARTS.misc, extra, total: engine + extra }; });
}

function once(check) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
  const SB = segBuild(as, M.annual.sales.at(-1));
  as.revenueGrowth = SB.map(r => r4(r.growth)); as.ebitdaMargin = SB.map(r => r4(r.margin));
  as.otherIncome = oiBuild(as, M).map(o => r1(o.extra));
  for (const key of Object.keys(require.cache)) if (/DOMS\.mult/.test(key)) delete require.cache[key];
  const X = require('./DOMS.mult'), n1 = v => v.toFixed(1), f = X.FACTOR;
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values DOMS: of the brokers with notes after the Q1FY27 results, PL Capital (50x FY28E EPS, 4-Aug-2026) and Axis Securities (55x Jun-28E EPS, 5-Aug-2026) use P/E on forward EPS; ICICI Securities uses a DCF (stating the implied P/E, 43x FY28E in its Mar-2026 note) and Antique a DCF (initiation, Dec-2025). ${X.MULT.pe.base}x Sep-28E EPS = DOMS's own median one-year-forward P/E since 1-Apr-2024 (listed 20-Dec-2023 at Rs790; the listing move had worked through by mid-March 2024, when the 90-day anchor lock-in ended and the stock was back at its Rs1,400 listing price; ${X.HB.n} weekly closes on attributable FY26 EPS Rs37.93, then our FY27-28E; no trough years), ${n1(X.HB.med)}x, x (1 ${f.pe < 0 ? '-' : '+'} ${Math.abs(f.pe).toFixed(2)}%), the move of the 11-name FMCG set against its own medians over the same window at the 30-Sep-2026 close = ${n1(X.HB.med * X.k(f.pe))}x, nearest half-turn. The FMCG set is used under the thin-peer rule: of the four listed stationery names, Kokuyo Camlin (loss quarters, P/E 90-220x) and Navneet (exceptional gains) are distorted, leaving Linc and Flair (${f.statPe.toFixed(1)}%, a sensitivity row). Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${n1(X.HB.p75)}x / ${n1(X.HB.p25)}x) x the same factor. Set by DOMS.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = DOMS's own ${n1(X.HEV.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 (DOMS.mult.js; EV after net debt incl. leases) x (1 - ${Math.abs(f.ev).toFixed(2)}%), the FMCG set's EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA less Sep-28E net debt. Set by DOMS.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  return { changed, as, X, SB };
}

function sync({ check = false, maxIter = 12 } = {}) {
  const { writeModel } = require('../../src/model');
  for (let i = 0; i < maxIter; i++) {
    const { changed, as, X } = once(check);
    console.log(`DOMS.val pass ${i + 1}: ${changed ? (check ? 'OUT OF SYNC' : 'updated') : 'in sync'} | growth ${as.revenueGrowth} | margin ${as.ebitdaMargin} | OI ${as.otherIncome} | P/E ${JSON.stringify(X.MULT.pe)} | EV ${JSON.stringify(X.MULT.ev)} | median ${X.HB.med}x EV ${X.HEV.med}x`);
    if (!changed || check) return !changed;
    writeModel('DOMS');
  }
  throw new Error('DOMS.val: did not converge');
}

module.exports = { sync, segBuild, oiBuild, OI_PARTS };
if (require.main === module) sync({ check: process.argv.includes('--check') });
