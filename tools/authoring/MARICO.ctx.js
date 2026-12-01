// Marico initiation: shared context for the Part B files (research.js, part2-6) and MARICO.mult.js. Loads the research JSONs
// and the built model and computes, once: the segment build check (India + International − unallocated = model EBITDA),
// the other-income build (yield on actual gross cash and investments + recurring receipts, checked against the engine),
// the forward P/E median (house forwardMedian on reported EPS = the base; EPS before exceptional items and all weekly closes
// are sensitivities), the FMCG sector factor (PLAYBOOK §7c, set 1-Dec-2026: MARICO excluding self −28.95% P/E, −30.0%
// EV/EBITDA; reproduced per peer), our own trailing EV/EBITDA history, the derived multiples, street and rating.
// As of 30-Sep-2026 (Q1FY27 basis): Screener series are cut at the as-of date (the Sep-2026 quarter is never read).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { patchRaw } = require('./MARICO.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MARICO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MARICO.json'), 'utf8'));
const S = patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MARICO', 'screener.json'), 'utf8'))); // always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, b, y) => (Math.pow(b / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Marico annual reports, information updates and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };

// 1) Segment build: India + International − unallocated corporate costs = model EBITDA; bases = FY26 restated revenue
const SEGS = AS.segments, segK = { in: 'India', intl: 'International' };
if (Math.abs(SEGS.reduce((s, x) => s + x.base, 0) - A.sales[b]) > 1) throw new Error('MARICO segment bases != FY26 restated revenue');
const segRev = k => F.seg[k].revenue, segE = k => F.seg[k].adjEbitda, segM = k => segRev(k).map((r, i) => segE(k)[i] / r * 100);
YRS.forEach((y, i) => { const tot = segE('in')[i] + segE('intl')[i] - AS.unallocated[i]; if (Math.abs(tot - F.ebitda[i]) > 1) throw new Error(`MARICO segment EBITDA ${y}`);
  if (Math.abs(AS.unallocated[i] / F.sales[i] * 100 - 2.1) > 0.05) throw new Error(`MARICO unallocated ${y} is not 2.1% of revenue (${n1(AS.unallocated[i] / F.sales[i] * 100)}%)`); });
const fy26 = SA.find(r => r.fy === 'FY26'), fy25 = SA.find(r => r.fy === 'FY25'), fy24 = SA.find(r => r.fy === 'FY24');
if (Math.abs(fy26.inEbitda + fy26.intlEbitda - fy26.unalloc - A.ebitda[b]) > 2) throw new Error('MARICO FY26 segment EBITDA does not tie to Screener');
const intlShare = i => segRev('intl')[i] / F.sales[i] * 100;

// 2) Other income: yield x actual opening gross cash and investments + recurring receipts. Engine: yield x max(net treasury, 0)
//    + add-back (net treasury carries the ₹2,055 cr buy-out obligation and ₹284 cr NCI as debt). Gross cash falls in FY27 by
//    Skinetiq (₹262 cr, 2-Apr-2026) and the ₹1,108 cr current obligation; the ₹947 cr non-current part is held to FY29E.
const T26 = TR.mar26, RECUR = 10, SKIN = 262, D0 = A.borrowings[b], OBL0 = T26.obligationTotal + T26.nci, PAID27 = T26.obligationCurrent;
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - D0;
if (Math.abs(engNet26 + D0 + OBL0 - T26.total) > 3) throw new Error(`MARICO opening treasury ${n0(engNet26)} does not reconcile to cash+investments ${T26.total}`);
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26));
const oblOpen = YRS.map((_, i) => (i ? OBL0 - PAID27 : OBL0));
const openGross = YRS.map((_, i) => (i ? openNet[i] - SKIN + D0 + oblOpen[i] : T26.total - SKIN));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openGross[i]);
const oiAddBack = YRS.map((_, i) => oiTreas[i] + RECUR - AS.treasuryYield[i] / 100 * Math.max(openNet[i], 0));
const OI_OK = YRS.every((y, i) => Math.abs(oiTreas[i] + RECUR - F.otherIncome[i]) <= 1.5);
if (!OI_OK && !process.env.TP_NOCHECK) throw new Error(`MARICO other-income build differs from the engine (${YRS.map((y, i) => n1(oiTreas[i] + RECUR) + ' vs ' + n1(F.otherIncome[i])).join('; ')}); run node tools/authoring/MARICO.mult.js`);
const OIN = C.otherIncomeNote, netTreasInc = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]);
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0);

// 3) One-year-forward P/E since Apr-2021: house median on reported EPS (base); EPS before exceptional items (sensitivity)
const FM = forwardMedian('MARICO', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'], nps = S.schedules['profit-loss']['Net Profit'];
const epsRep = {}, epsEx = {}, EXC = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], sh = nps['Profit for EPS'][p] / e; epsRep[y] = e; EXC[y] = nps['Exceptional items AT'][p] || 0; epsEx[y] = e - EXC[y] / sh; } });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts) => pts.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const sEx = fwdOn(epsEx, every5), sAllWk = fwdOn(epsRep, PX), sExWk = fwdOn(epsEx, PX);
const HX = statOf(sEx.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1]));
const byFwdFy = {}; FM.series.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsRep[fy] }));
const fwdPe = forwardSeries('MARICO', M, 'eps').filter(x => x[0] >= '2016-04-01');
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HR.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]); return { fy: `FY${String(fy).slice(2)}`, eps: epsRep[fy], peak3: pk, ratio: epsRep[fy] / pk }; });
const excMax = Math.max(...[2022, 2023, 2024, 2025, 2026].map(y => Math.abs(EXC[y]) / (epsRep[y] * nps['Profit for EPS'][`Mar ${y}`] / epsRep[y]) * 100));
const oneOff25 = 42 * (1 - 0.25) / A.pat[ix('FY25')] * 100; // company one-offs ~₹42 cr pre-tax in FY25, ~25% tax

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy,
  SEGS, segK, segRev, segE, segM, fy24, fy25, fy26, intlShare, T26, RECUR, SKIN, D0, OBL0, PAID27, engNet26, openNet, oblOpen, openGross, oiTreas, oiAddBack, OI_OK, OIN, netTreasInc, ttmOi,
  FM, HR, epsRep, epsEx, EXC, PX, sEx, sAllWk, sExWk, HX, HW, FWDFY, fwdPe, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, excMax, oneOff25 };
Object.assign(module.exports, require('./MARICO.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
