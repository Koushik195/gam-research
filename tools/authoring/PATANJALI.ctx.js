// Patanjali Foods (PATANJALI) initiation: shared context, part 1 (part 2 = PATANJALI.ctx2.js, which re-exports this). Loads
// the research JSONs and the built model and computes, once: the segment build and the FMCG business-line build (checked
// against model revenue and EBITDA), the other-income build (checked against the engine), and the one-year-forward P/E
// history since Apr-2021 on ONE share basis: Screener's prices and EPS are both on the post-bonus basis (2:1 bonus, record
// date 11-Sep-2025; Screener divides pre-bonus prices and EPS by 3, checked against NSE closes), the 30-Sep-2026 NSE close
// (₹363) is post-bonus, and EPS before one-offs removes the FY26 exceptional items (₹199 cr) and the ₹788 cr tax credit for
// earlier years. Sensitivities: reported EPS, all weekly closes, the house forwardMedian (consolidated file, FY20-24 missing),
// the post-FPO, post-HPC and last-12-month windows. As of 30-Sep-2026 (Q1FY27 basis); data after the as-of date is never read.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const PATCH = require('./PATANJALI.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PATANJALI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PATANJALI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PATANJALI', 'screener.json'), 'utf8')); // unpatched consolidated; cut at ASOF
const SS = rd('screener-standalone.json'); // standalone history (EV/EBITDA and P/E charts); cut at ASOF
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Patanjali Foods annual reports, results filings and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const SA = SG.annual, SQ = SG.quarterly, FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, TR = C.treasury, BL = C.businessLinesFy26;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
if (price !== 363 || M.price.lastDate !== ASOF) throw new Error(`PATANJALI: price ${price} on ${M.price.lastDate}, expected the ₹363 NSE close on ${ASOF}`);

// ---------------------------------------------------------------- 1) Segment build = model revenue and EBITDA; FMCG line build = FMCG segment
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg, SNAME = { eo: 'Edible oils', fmcg: 'FMCG', wind: 'Wind power', el: 'Eliminations' };
YRS.forEach((y, i) => {
  const r = SK.reduce((t, k) => t + SEGF[k].revenue[i], 0), e = SK.reduce((t, k) => t + SEGF[k].adjEbitda[i], 0) - AS.unallocated[i];
  if (Math.abs(r / F.sales[i] - 1) > 0.002 || Math.abs(e / F.ebitda[i] - 1) > 0.002) throw new Error(`PATANJALI segment build ${y}: ${n0(r)}/${n0(e)} vs model ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
});
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25'), fy24 = SA.find(a => a.fy === 'FY24'), fy23 = SA.find(a => a.fy === 'FY23'), fy22 = SA.find(a => a.fy === 'FY22');
if (Math.abs(fy26.totRev - A.sales[b]) > 1 || Math.abs(fy26.segEbitda - fy26.unallocModel - A.ebitda[b]) > 1) throw new Error('PATANJALI FY26 segment data do not tie to Screener revenue/EBITDA');
const FB = AS.fmcgBuild.lines, FBK = FB.map(l => l.key);
const FBR = Object.fromEntries(FB.map(l => { let v = l.base; return [l.key, l.growth.map(g => (v *= 1 + g / 100))]; }));
const FBE = Object.fromEntries(FB.map(l => [l.key, FBR[l.key].map((r, i) => r * l.margin[i] / 100)]));
const fbRev = YRS.map((_, i) => FBK.reduce((t, k) => t + FBR[k][i], 0)), fbEbitda = YRS.map((_, i) => FBK.reduce((t, k) => t + FBE[k][i], 0));
if (Math.abs(FB.reduce((t, l) => t + l.base, 0) - fy26.fmcgRev) > 1) throw new Error('PATANJALI FMCG build base != segment');
YRS.forEach((y, i) => { if (Math.abs(fbRev[i] / SEGF.fmcg.revenue[i] - 1) > 0.002 || Math.abs(fbEbitda[i] / SEGF.fmcg.adjEbitda[i] - 1) > 0.003) throw new Error(`PATANJALI FMCG build ${y}: ${n0(fbRev[i])}/${n0(fbEbitda[i])} vs segment ${n0(SEGF.fmcg.revenue[i])}/${n0(SEGF.fmcg.adjEbitda[i])}`); });
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100, segMargin = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;
const segEbitdaShare = (k, i) => SEGF[k].adjEbitda[i] / (SEGF.eo.adjEbitda[i] + SEGF.fmcg.adjEbitda[i] + SEGF.wind.adjEbitda[i]) * 100;
const hpcShare = i => FBR.hpc[i] / fbRev[i] * 100;

// ---------------------------------------------------------------- 2) Other income = sourced recurring items (treasury yield zero: net debt); opening net debt
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(netCash26 + TR.mar26.netDebtAll) > 3) throw new Error(`PATANJALI opening net cash ${n0(netCash26)} != -${TR.mar26.netDebtAll}`);
YRS.forEach((y, i) => { if (Math.abs(AS.treasuryYield[i] / 100 * (i ? F.treasury[i - 1] : netCash26) + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`PATANJALI other-income build ${y}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25;
const oiRecurring26 = oi26.fdInterest + oi26.otherInterest + oi26.customerInterest + oi26.leaseRent + oi26.misc;
const oiOneOff26 = oi26.taxRefundInterest + oi26.mfGains + oi26.fxGain + oi26.writeBacks;
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0); // twelve months to Jun-26, before exceptional items
const netDebtSep27 = -(F.treasury[0] + F.treasury[1]) / 2;

// ---------------------------------------------------------------- 3) Forward P/E since Apr-2021 on one (post-bonus) basis, EPS before one-offs
const epsBase = {}, epsRep = {};
C.eps.rows.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.beforeOneOffs; epsRep[y] = r.reported; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBase[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; });
const fy26Bei = FY26.pbtBei * (1 - 0.25168) / C.shares.weightedFy26;
if (Math.abs(fy26Bei - epsBase[2026]) > 0.02) throw new Error(`PATANJALI FY26 EPS before one-offs ${fy26Bei.toFixed(2)} vs ${epsBase[2026]}`);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM); // house sampling (forwardSeries)
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM);
const seriesOn = (by, pts, dropTroughs = true) => pts.filter(([d]) => !dropTroughs || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(epsBase, px5), sBaseWk = seriesOn(epsBase, pxWk), sRep = seriesOn(epsRep, px5), sRepAll = seriesOn(epsRep, px5, false);
const WIN = { fpo: '2022-04-08', hpc: '2024-11-01', ltm: '2025-10-01' };
const sWin = from => sBaseWk.filter(([d]) => d >= from);
const HB = statOf(sBase.map(x => x[1])), HBW = statOf(sBaseWk.map(x => x[1])), HR = statOf(sRep.map(x => x[1])), HRA = statOf(sRepAll.map(x => x[1]));
const HW = Object.fromEntries(Object.entries(WIN).map(([k, f]) => [k, statOf(sWin(f).map(x => x[1]))]));
const FYS = [2023, 2024, 2025, 2026, 2027, 2028];
const troughBase = FYS.filter(fy => trough(epsBase, fy)), troughRep = FYS.filter(fy => trough(epsRep, fy));
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const troughRows = FYS.map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, base: epsBase[fy], baseRatio: epsBase[fy] / pk3(epsBase, fy), rep: epsRep[fy], repRatio: epsRep[fy] / pk3(epsRep, fy) }));
let FM = null; try { FM = forwardMedian('PATANJALI', M); } catch (e) { FM = { median: null, troughYears: [], err: e.message }; } // house: consolidated file (FY20-24 EPS missing)
const byFwdFy = {}; sBaseWk.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsBase[fy] }));
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peFY26b = price / epsBase[2026], peFY26r = price / epsRep[2026];
const ttmQ = ['Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], ttmEpsRep = SQ.filter(q => ttmQ.includes(q.q)).reduce((t, q) => t + q.eps, 0);
const ttmPbtBei = SQ.filter(q => ttmQ.includes(q.q)).reduce((t, q) => t + q.pbt - q.exceptional, 0), ttmEpsBei = ttmPbtBei * (1 - 0.25168) / SHARES;
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, SS, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medI, pctl, statOf, SRC, b, SA, SQ, FY26, FY25, Q1, TR, BL, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, PATCH,
  SEGS, SK, SEGF, SNAME, fy26, fy25, fy24, fy23, fy22, FB, FBK, FBR, FBE, fbRev, fbEbitda, segShare, segMargin, segEbitdaShare, hpcShare, netCash26, netDebtSep27, OIN, oi26, oi25, oiRecurring26, oiOneOff26, ttmOi,
  epsBase, epsRep, fy26Bei, trough, PX, sBase, sBaseWk, sRep, WIN, sWin, HB, HBW, HR, HRA, HW, troughBase, troughRep, troughRows, FM, FWDFY, peFY27, peFY28, peSep28, peFY26b, peFY26r, ttmEpsRep, ttmEpsBei, fwdNowVsMed };
