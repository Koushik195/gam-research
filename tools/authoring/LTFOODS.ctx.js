// LT Foods (LTFOODS) initiation: shared context, part 1 (part 2 = LTFOODS.ctx2.js, which re-exports this). Loads the research
// JSONs and the built model and computes, once: the segment build check; the other-income build; the finance-cost build on
// the debt path (working-capital loans on the engine's own net-debt path, supplier funding / bill discounting on revenue,
// leases, other borrowing cost); opening net debt (engine vs company); and the one-year-forward P/E history since Apr-2021
// (house forwardMedian: Screener prices, Screener reported EPS, every 5th weekly close; plus every weekly close and an
// ex-exceptional series as sensitivities) and a forward EV/EBITDA history for the cross-check (EV = price x shares in issue
// + net debt from the last published balance sheet; EBITDA = the next full year's, before other income). As of 30-Sep-2026
// (Q1FY27 basis); data after the as-of date is never read.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTFOODS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTFOODS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'LTFOODS', 'screener.json'), 'utf8')); // unpatched; always cut at ASOF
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
const price = M.price.last, SHARES = F.shares, SH = 34.7253, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
if (price !== 400.4 || M.price.lastDate !== ASOF) throw new Error(`LTFOODS: price ${price} on ${M.price.lastDate}, expected the ₹400.40 NSE close on ${ASOF}`);

// ---------------------------------------------------------------- 1) Segment build check (segments − other income inside them = model EBITDA)
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg, SNAME = { bsr: 'Basmati & specialty rice', ofi: 'Organic foods & ingredients', rth: 'Ready-to-heat & ready-to-cook' };
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25');
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100, segEb = i => SK.reduce((t, k) => t + SEGF[k].adjEbitda[i], 0);
if (!process.env.TP_NOCHECK) {
  YRS.forEach((y, i) => {
    const r = SK.reduce((t, k) => t + SEGF[k].revenue[i], 0), e = segEb(i) - AS.unallocated[i];
    if (Math.abs(r / F.sales[i] - 1) > 0.002 || Math.abs(e / F.ebitda[i] - 1) > 0.002) throw new Error(`LTFOODS segment build ${y}: ${n0(r)}/${n0(e)} vs model ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
  });
  if (Math.abs(fy26.totRev - A.sales[b]) > 1) throw new Error(`LTFOODS FY26 segment revenue ${fy26.totRev} != ${A.sales[b]}`);
  SEGS.forEach(s => { if (Math.abs(s.base - fy26[s.hist.revenue]) > 0.01) throw new Error(`LTFOODS segment base ${s.key} != segments.json FY26`); });
}

// ---------------------------------------------------------------- 2) Other income = sourced parts; unallocated = the part inside segment EBITDA
const OIB = AS.otherIncomeBuild, oiSum = i => Object.values(OIB).reduce((t, a) => t + a[i], 0), oiExJv = i => oiSum(i) - OIB.jvAssociates[i];
YRS.forEach((y, i) => {
  if (Math.abs(oiSum(i) - AS.otherIncome[i]) > 0.05 || Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 0.5) throw new Error(`LTFOODS other-income build ${y}: ${oiSum(i)} vs ${AS.otherIncome[i]} vs ${F.otherIncome[i]}`);
  if (Math.abs(oiExJv(i) - AS.unallocated[i]) > 0.05) throw new Error(`LTFOODS unallocated ${y} ${AS.unallocated[i]} != other income ex JV ${oiExJv(i)}`);
});
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25;
const oiOneOff26 = oi26.gsRemeasurement + oi26.ppeSale + oi26.writeBacks, oiGsFees26 = oi26.inventoryMgmtFees, oiRecurring26 = oi26.total - oiOneOff26 - oiGsFees26;
const oiOneOff25 = oi25.ppeSale + oi25.writeBacks, oiRecurring25 = oi25.total - oiOneOff25 - oi25.inventoryMgmtFees;
const QOI = OIN.quarterlyScreener, ttmOi = QOI.Q2FY26 + QOI.Q3FY26 + QOI.Q4FY26 + QOI.Q1FY27;

// ---------------------------------------------------------------- 3) Net debt: engine (incl. leases, net of all cash and investments) vs company
const ND = C.netDebt.rows, nd26 = ND.find(r => r.at === 'Mar-26'), nd25 = ND.find(r => r.at === 'Mar-25');
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) - A.borrowings[b]; // engine treasury at Mar-26 (negative = net debt)
const engineNd26 = nd26.companyNetDebt + nd26.leases - nd26.otherBank - nd26.investments;
if (Math.abs(-netCash26 - engineNd26) > 3) throw new Error(`LTFOODS opening net debt ${n0(-netCash26)} != company ${nd26.companyNetDebt} + leases − other bank − investments (${n0(engineNd26)})`);
const CASH_HELD = (A.cash[b] || 0) + (A.investments[b] || 0), LEASES = nd26.leases; // held at the Mar-26 level in the debt path

// ---------------------------------------------------------------- 4) Finance cost on the debt path (LTFOODS.mult.js writes it into assumptions.json)
const FC6 = C.financeCostNote.fy26, FC5 = C.financeCostNote.fy25;
const wcDebt26 = nd26.borrowings, wcDebt25 = nd25.borrowings, wcRate26 = (FC6.wcLoans + FC6.termLoans) / ((wcDebt25 + wcDebt26) / 2) * 100;
const leaseRate26 = FC6.leaseInterest / ((nd25.leases + nd26.leases) / 2) * 100;
const IB = { wcRate: 8.0, sfPctSales: 0.35, leaseRate: 5.1, other: 9.0 }; // assumptions for the build (see _interestWhy)
const wcDebtPath = tr => tr.map(t => CASH_HELD - t - LEASES); // gross borrowings excluding leases implied by the engine's net-debt path
function interestBuild(tr, sales) {
  const wd = wcDebtPath(tr);
  return tr.map((_, i) => {
    const open = i ? wd[i - 1] : wcDebt26, avg = (open + wd[i]) / 2;
    const wc = IB.wcRate / 100 * avg, sf = IB.sfPctSales / 100 * sales[i], ls = IB.leaseRate / 100 * LEASES, ot = IB.other;
    return { wcDebt: wd[i], avg, wc, sf, ls, ot, total: wc + sf + ls + ot };
  });
}
const INT = interestBuild(F.treasury, F.sales);
if (!process.env.TP_NOCHECK) YRS.forEach((y, i) => { if (Math.abs(INT[i].total - AS.interest[i]) > 1.5) throw new Error(`LTFOODS interest ${y}: build ${n1(INT[i].total)} vs assumptions ${AS.interest[i]}; run node tools/authoring/LTFOODS.mult.js`); });
const netDebtSep28 = -(F.treasury[1] + F.treasury[2]) / 2;

// ---------------------------------------------------------------- 5) Forward P/E since Apr-2021 (house forwardMedian = base) and sensitivities
const pl = S.tables['profit-loss'], epsRep = {}, epsEx = {};
const pfe = S.schedules['profit-loss']['Net Profit']['Profit for EPS'], exAT = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i]; epsRep[y] = e; epsEx[y] = pfe[p] ? e * (pfe[p] - (exAT[p] || 0)) / pfe[p] : e; } });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsRep[fy] = epsEx[fy] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const FM = forwardMedian('LTFOODS', M, { from: FROM }); // house: every 5th weekly close, Screener reported EPS, troughs dropped
const HB = statOf(FM.series.map(x => x[1]));
if (HB.med !== FM.median) throw new Error(`LTFOODS: house median ${FM.median} != series median ${HB.med}`);
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF), PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const peOn = (by, pts, from) => pts.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sWk = peOn(epsRep, PX, FROM), sEx = peOn(epsEx, PXF.filter((_, i) => i % 5 === 0), FROM);
const HBW = statOf(sWk.map(x => x[1])), HEX = statOf(sEx.map(x => x[1]));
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
const shAt = d => (d < '2022-12-01' ? 31.97 : SH); // SALIC preferential issue (2.74 cr shares) completed Nov/Dec-2022
const ebBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) ebBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
YRS.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const sEv = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).filter(([d]) => !trough(ebBy, fyOf(d))).map(([d, p]) => [d, Math.round((p * shAt(d) + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const HEV = statOf(sEv.map(x => x[1]));
const evNow = mcap - netCash26, evFY27 = evNow / F.ebitda[0], evFY28 = evNow / F.ebitda[1], evSep28 = evNow / sep(F.ebitda), evFY26 = evNow / A.ebitda[b];

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medI, pctl, statOf, b, SA, SQ, PL6, PL5, Q1, YRS, sep, price, SHARES, SH, mcap, BM, mv, fyOf,
  SEGS, SK, SEGF, SNAME, fy26, fy25, segShare, segEb, OIB, oiSum, oiExJv, OIN, oi26, oi25, oiOneOff26, oiGsFees26, oiRecurring26, oiOneOff25, oiRecurring25, ttmOi,
  ND, nd26, nd25, netCash26, engineNd26, CASH_HELD, LEASES, FC6, FC5, wcDebt26, wcDebt25, wcRate26, leaseRate26, IB, interestBuild, INT, netDebtSep28,
  epsRep, epsEx, trough, pk3, FM, HB, PX, sWk, sEx, HBW, HEX, troughRows, FWDFY, winOf, peFY26, peFY27, peFY28, peSep28, fwdNowVsMed, NDH, ndAt, ebBy, sEv, HEV, evNow, evFY26, evFY27, evFY28, evSep28 };
