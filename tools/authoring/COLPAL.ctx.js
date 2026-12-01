// Colgate-Palmolive (India) initiation: shared context for the Part B files (research.js, part2-6) and COLPAL.mult.js. Loads the
// research JSONs and the built model and computes, once: the business-line build (domestic volume x price/mix + exports and
// services, checked against model revenue), the other-income build (yield on opening net treasury + recurring items, checked
// against the engine), the one-year-forward P/E history since Apr-2021 (base on EPS before one-offs: exceptional items and
// interest on income-tax refunds, PLAYBOOK §7c batch practice; house forwardMedian on reported EPS as a sensitivity), the
// trough check, the 12-month window (sensitivity). Part 2 (COLPAL.ctx2.js) adds the FMCG sector factor (PLAYBOOK §7c, set
// 1-Dec-2026: COLPAL excluding self −28.95% P/E, −30.0% EV/EBITDA), own EV/EBITDA history, derived multiples, sensitivities,
// checks, rating and street. As of 30-Sep-2026 (Q1FY27 basis): Screener series are cut at the as-of date; Q2FY27 is never read.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COLPAL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COLPAL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'COLPAL', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, b, y) => (Math.pow(b / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Colgate-Palmolive (India) annual reports, Investor Day and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = C.promoters.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };
if (Math.abs(F.shares / SHARES - 1) > 0.001) throw new Error(`COLPAL engine shares ${F.shares} vs ${SHARES} cr in issue`);

// 1) Business-line build (assumptions.businessLines) = model revenue: domestic (volume x price/mix) + exports and services
const BL = AS.businessLines, LINES = ['domestic', 'exportSvc'];
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => build.domestic[i] + build.exportSvc[i]);
if (Math.abs(BL.base.domestic + BL.base.exportSvc - A.sales[b]) > 1) throw new Error('COLPAL business-line base != FY26 revenue');
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.002) throw new Error(`COLPAL build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`);
  if (Math.abs((1 + BL.volume[i] / 100) * (1 + BL.priceMix[i] / 100) - 1 - BL.growth.domestic[i] / 100) > 0.0002) throw new Error(`COLPAL domestic growth ${y} != volume x price/mix`); });

// 2) Other income: yield x opening net treasury + recurring non-treasury items (no tax-refund interest)
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(engNet26 - TR.mar26.net) > 2) throw new Error(`COLPAL opening net treasury ${n1(engNet26)} != company ${TR.mar26.net}`);
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openNet[i]), RECUR = AS.otherIncome;
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + RECUR[i] - F.otherIncome[i]) > 1) throw new Error(`COLPAL other-income build ${y}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25;
const yld = { FY24: TR.interest.FY24 / TR.mar23.engineNet * 100, FY25: TR.interest.FY25 / TR.mar24.engineNet * 100, FY26: TR.interest.FY26 / TR.mar25.engineNet * 100 };
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0), ttmOiEx = ttmOi - oi26.taxRefundInterest;
const oi26Ex = oi26.total - oi26.taxRefundInterest, netTreasInc = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]);

// 3) One-year-forward P/E since Apr-2021: base on EPS before one-offs; house forwardMedian (reported EPS) as a sensitivity
const FM = forwardMedian('COLPAL', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'], EXC = C.exceptional, T = 1 - EXC.taxRate / 100;
const oneOff = {}; EXC.rows.filter(r => /^FY/.test(r.fy)).forEach(r => (oneOff[2000 + +r.fy.slice(2)] = (oneOff[2000 + +r.fy.slice(2)] || 0) + r.pretax * T));
EXC.taxRefundInterest.forEach(r => (oneOff[2000 + +r.fy.slice(2)] = (oneOff[2000 + +r.fy.slice(2)] || 0) + r.pretax * T));
const epsRep = {}, epsEx = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i]; epsRep[y] = e; epsEx[y] = e - (oneOff[y] || 0) / SHARES; } });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts, from = '2021-04-01') => pts.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const sEx = fwdOn(epsEx, every5), sAllWk = fwdOn(epsEx, PX), sRepWk = fwdOn(epsRep, PX), s12 = fwdOn(epsEx, PX, '2025-10-01');
const HX = statOf(sEx.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1])), H12 = statOf(s12.map(x => x[1]));
if (Math.abs(HR.med - statOf(fwdOn(epsRep, every5).map(x => x[1])).med) > 0.05) throw new Error('COLPAL house forwardMedian does not reproduce');
const byFwdFy = {}; sEx.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsEx[fy] }));
const fwdPe = forwardSeries('COLPAL', M, 'eps').filter(x => x[0] >= '2016-04-01');
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HX.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsEx[fy - 1], epsEx[fy - 2], epsEx[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: epsEx[fy], peak3: pk, ratio: epsEx[fy] / pk }; });
const troughYears = troughCheck.filter(t => !(t.eps > 0) || t.ratio < 0.5).map(t => t.fy);
if (troughYears.length || FM.troughYears.length) throw new Error(`COLPAL trough years found: ${troughYears} / ${FM.troughYears}; revisit the derivation`);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, FY25, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy,
  BL, LINES, build, buildTot, engNet26, openNet, oiTreas, RECUR, OIN, oi26, oi25, yld, ttmOi, ttmOiEx, oi26Ex, netTreasInc,
  FM, HR, oneOff, epsRep, epsEx, PX, sEx, sAllWk, sRepWk, s12, HX, HW, H12, FWDFY, fwdPe, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, troughYears };
Object.assign(module.exports, require('./COLPAL.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
