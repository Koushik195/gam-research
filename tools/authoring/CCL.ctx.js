// CCL Products (CCL) initiation: shared context, part 1 (part 2 = CCL.ctx2.js, which re-exports this). Loads the research JSONs
// and the built model and computes, once: the volume build check (B2B revenue and EBITDA from volume, realisation and EBITDA per
// kg); the other-income build; the finance-cost build on the debt path (interest on borrowings incl. leases on the engine's own
// net-debt path, cash held at the Mar-26 level, plus other borrowing costs); opening net debt (engine vs company); the one-year-
// forward P/E history since Apr-2021 (house forwardMedian: Screener prices and reported EPS, every 5th weekly close; plus every
// weekly close as a sensitivity) and a forward EV/EBITDA history for the cross-check (EV = price x shares + net debt from the
// last published balance sheet; EBITDA = the next full year's, before other income). As of 30-Sep-2026; later data never read.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CCL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CCL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CCL', 'screener.json'), 'utf8')); // always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const b = A.labels.length - 1; // FY26 index
const SA = SG.annual, SQ = SG.quarterly, PL6 = C.pl.fy26, PL5 = C.pl.fy25, Q1 = C.q1fy27;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, SH = 13.3528, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
if (price !== 1019.5 || M.price.lastDate !== ASOF) throw new Error(`CCL: price ${price} on ${M.price.lastDate}, expected the ₹1,019.50 NSE close on ${ASOF}`);

// ---------------------------------------------------------------- 1) Volume build (B2B) and segment check
const VB = AS.volumeBuild, SEGS = AS.segments, SEGF = F.seg, fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25');
function volBuild(vb = VB) {
  let rev = fy26.b2bRev, eb = vb.fy26B2bEbitda, idx = 1;
  return YRS.map((y, i) => {
    const vg = vb.volumeGrowth[i], rg = vb.realisationChange[i], kg = vb.ebitdaPerKgChange[i];
    idx *= 1 + vg / 100; rev *= (1 + vg / 100) * (1 + rg / 100); eb *= (1 + vg / 100) * (1 + kg / 100);
    return { y, vg, rg, kg, volIdx: idx, rev, eb, growth: ((1 + vg / 100) * (1 + rg / 100) - 1) * 100, margin: eb / rev * 100 };
  });
}
const VBR = volBuild();
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100;
if (!process.env.TP_NOCHECK) {
  VBR.forEach((r, i) => {
    if (Math.abs(SEGF.b2b.revenue[i] / r.rev - 1) > 0.002 || Math.abs(SEGF.b2b.adjEbitda[i] / r.eb - 1) > 0.003) throw new Error(`CCL volume build ${r.y}: B2B ${n0(SEGF.b2b.revenue[i])}/${n0(SEGF.b2b.adjEbitda[i])} vs build ${n0(r.rev)}/${n0(r.eb)}; run node tools/authoring/CCL.mult.js`);
    const tr = SEGF.b2b.revenue[i] + SEGF.b2c.revenue[i], te = SEGF.b2b.adjEbitda[i] + SEGF.b2c.adjEbitda[i];
    if (Math.abs(tr / F.sales[i] - 1) > 0.002 || Math.abs(te / F.ebitda[i] - 1) > 0.002) throw new Error(`CCL segment sum ${r.y}`);
  });
  if (Math.abs(fy26.totRev - A.sales[b]) > 1.5 || Math.abs(fy26.b2bEbitda + fy26.b2cEbitda - A.ebitda[b]) > 1.5) throw new Error('CCL FY26 segments do not add to Screener');
  SEGS.forEach(s => { if (Math.abs(s.base - fy26[s.hist.revenue]) > 0.01) throw new Error(`CCL segment base ${s.key} != segments.json FY26`); });
}
const fx26 = PL6.fxGain, ebExFx26 = A.ebitda[b] - fx26; // FX gain inside other expenses (AR note 2.24)

// ---------------------------------------------------------------- 2) Other income = sourced parts
const OIB = AS.otherIncomeBuild, oiSum = i => Object.values(OIB).reduce((t, a) => t + a[i], 0);
YRS.forEach((y, i) => { if (Math.abs(oiSum(i) - AS.otherIncome[i]) > 0.05 || Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 0.5) throw new Error(`CCL other-income build ${y}: ${oiSum(i)} vs ${AS.otherIncome[i]} vs ${F.otherIncome[i]}`); });
const qOI = S.tables.quarters, oiQ = p => qOI.rows['Other Income'][qOI.periods.indexOf(p)];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((t, p) => t + oiQ(p), 0);

// ---------------------------------------------------------------- 3) Net debt: engine (incl. leases, net of cash and investments) vs company
const ND = C.netDebt.rows, nd26 = ND.find(r => r.at === 'Mar-26'), ndJun = ND.find(r => r.at === 'Jun-26');
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) - A.borrowings[b]; // engine treasury at Mar-26 (negative = net debt)
const engineNd26 = nd26.net + nd26.leases - C.bs.mar26.investments;
if (Math.abs(-netCash26 - engineNd26) > 3) throw new Error(`CCL opening net debt ${n0(-netCash26)} != company ${nd26.net} + leases − investments (${n0(engineNd26)})`);
const CASH_HELD = (A.cash[b] || 0) + (A.investments[b] || 0); // held at the Mar-26 level in the debt path

// ---------------------------------------------------------------- 4) Finance cost on the debt path (CCL.mult.js writes it into assumptions.json)
const debt26 = A.borrowings[b], debt25 = A.borrowings[b - 1];
const rate26 = PL6.interestOnBorrowings / ((debt25 + debt26) / 2) * 100; // FY26 interest on borrowings ÷ average borrowings incl. leases
const IB = { rate: 8.0, other: 6.5 }; // see _interestWhy
const debtPath = tr => tr.map(t => CASH_HELD - t); // borrowings incl. leases implied by the engine's net-debt path
function interestBuild(tr) {
  const dp = debtPath(tr);
  return tr.map((_, i) => { const open = i ? dp[i - 1] : debt26, avg = (open + dp[i]) / 2, int = IB.rate / 100 * avg; return { debt: dp[i], avg, int, other: IB.other, total: int + IB.other }; });
}
const INT = interestBuild(F.treasury);
if (!process.env.TP_NOCHECK) YRS.forEach((y, i) => { if (Math.abs(INT[i].total - AS.interest[i]) > 1.5) throw new Error(`CCL interest ${y}: build ${n1(INT[i].total)} vs assumptions ${AS.interest[i]}; run node tools/authoring/CCL.mult.js`); });
const netDebtSep28 = -(F.treasury[1] + F.treasury[2]) / 2;

// ---------------------------------------------------------------- 5) Forward P/E since Apr-2021 (house forwardMedian = base) and sensitivities
const pl = S.tables['profit-loss'], epsRep = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const FM = forwardMedian('CCL', M, { from: FROM }); // house: every 5th weekly close, Screener reported EPS, troughs dropped
const HB = statOf(FM.series.map(x => x[1]));
if (HB.med !== FM.median) throw new Error(`CCL: house median ${FM.median} != series median ${HB.med}`);
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF), PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const peOn = (by, pts, from) => pts.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sWk = peOn(epsRep, PX, FROM), HBW = statOf(sWk.map(x => x[1]));
const FYS = [2022, 2023, 2024, 2025, 2026, 2027, 2028];
const troughRows = FYS.map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: epsRep[fy], ratio: epsRep[fy] / pk3(epsRep, fy), trough: trough(epsRep, fy) }));
const byFwd = {}; FM.series.forEach(([d, x]) => (byFwd[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwd).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwd[fy], 0.5), min: Math.min(...byFwd[fy]), max: Math.max(...byFwd[fy]), n: byFwd[fy].length, eps: epsRep[fy] }));
const winOf = (from, to = ASOF) => statOf(FM.series.filter(([d]) => d >= from && d <= to).map(x => x[1])); // own median over a sub-window (house points)
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peFY26 = price / epsRep[2026];
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;

// ---------------------------------------------------------------- 6) Forward EV/EBITDA history (EV cross-check): Screener balance sheets, EBITDA before other income
const bsT = S.tables['balance-sheet'], cashSch = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const NDH = {}; bsT.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) NDH[+p.slice(-4)] = bsT.rows.Borrowings[i] - (cashSch[p] || 0) - bsT.rows.Investments[i]; });
const ndAt = d => { const t = new Date(d), y = t.getMonth() >= 4 ? t.getFullYear() : t.getFullYear() - 1; return NDH[Math.min(y, 2026)]; }; // new balance sheet from 1-May
const ebBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) ebBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
YRS.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const sEv = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).filter(([d]) => !trough(ebBy, fyOf(d))).map(([d, p]) => [d, Math.round((p * SH + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const HEV = statOf(sEv.map(x => x[1]));
const evNow = mcap - netCash26, evFY27 = evNow / F.ebitda[0], evFY28 = evNow / F.ebitda[1], evSep28 = evNow / sep(F.ebitda), evFY26 = evNow / A.ebitda[b];

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medI, pctl, statOf, b, SA, SQ, PL6, PL5, Q1, YRS, sep, price, SHARES, SH, mcap, BM, mv, fyOf,
  VB, VBR, volBuild, SEGS, SEGF, fy26, fy25, segShare, fx26, ebExFx26, OIB, oiSum, ttmOi, ND, nd26, ndJun, netCash26, engineNd26, CASH_HELD, debt26, debt25, rate26, IB, interestBuild, INT, netDebtSep28,
  epsRep, trough, pk3, FM, HB, PX, sWk, HBW, troughRows, FWDFY, winOf, peFY26, peFY27, peFY28, peSep28, fwdNowVsMed, NDH, ndAt, ebBy, sEv, HEV, evNow, evFY26, evFY27, evFY28, evSep28 };
