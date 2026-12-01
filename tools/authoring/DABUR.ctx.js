// Dabur India initiation: shared context for the Part B files (research.js, part2-6) and DABUR.mult.js. Loads the research
// JSONs and the built model and computes, once: the vertical build (India HPC / Healthcare / F&B / Badshah / International /
// other, mapped onto the reported Consumer Care, Food and Retail & others segments and checked against the engine), the
// other-income build (yield on opening GROSS earning treasury + recurring items, checked against the engine), the one-year-
// forward P/E history since Apr-2021 (base on EPS before exceptional items: FY22 Hobi goodwill impairment ₹85 cr, FY26 labour-
// code charge ₹15.05 cr; house forwardMedian on reported EPS as a sensitivity), the trough check, and the 12-month window used
// as a sensitivity. Part 2 (DABUR.ctx2.js) adds the FMCG sector factor (PLAYBOOK §7c, set 1-Dec-2026: DABUR excluding self
// −27.4% P/E, −26.4% EV/EBITDA), own EV/EBITDA history, derived multiples, sensitivities, checks, rating and street.
// As of 30-Sep-2026 (Q1FY27 basis): Screener series are cut at the as-of date; the Sep-2026 quarter is never read.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DABUR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DABUR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DABUR', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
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
const SRC = 'Dabur annual reports, presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };

// 1) Vertical build (assumptions.businessLines) mapped onto the engine's segments; segments sum to model revenue and EBITDA
const BL = AS.businessLines, LK = Object.keys(BL.base), SK = AS.segments.map(s => s.key), SEGF = F.seg;
const build = Object.fromEntries(LK.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
if (Math.abs(LK.reduce((t, k) => t + BL.base[k], 0) - A.sales[b]) > 1) throw new Error('DABUR vertical base != FY26 revenue');
SK.forEach(s => YRS.forEach((y, i) => { const r = BL.map[s].reduce((t, k) => t + build[k][i], 0); if (Math.abs(r / SEGF[s].revenue[i] - 1) > 0.003) throw new Error(`DABUR build ${s} ${y}: ${n0(r)} vs engine ${n0(SEGF[s].revenue[i])}`); }));
YRS.forEach((y, i) => { const r = SK.reduce((t, k) => t + SEGF[k].revenue[i], 0); if (Math.abs(r / F.sales[i] - 1) > 0.002) throw new Error(`DABUR segment revenue ${y}`); });
const intl = YRS.map((_, i) => build.intlCcb[i] + build.intlFood[i]), intl26 = BL.base.intlCcb + BL.base.intlFood;
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100, segMargin = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;
const fy26s = SA.find(a => a.fy === 'FY26'), fy25s = SA.find(a => a.fy === 'FY25'), fy24s = SA.find(a => a.fy === 'FY24');
const unalloc = SA.map(a => A.ebitda[ix(a.fy)] - a.segEbitda);

// 2) Other income: yield x opening GROSS earning treasury + recurring items (engine: yield x net treasury + add-back)
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(engNet26 - TR.mar26.net) > 2) throw new Error(`DABUR opening net treasury ${n1(engNet26)} != company ${TR.mar26.net}`);
const addBase = TR.mar26.borrowings + TR.mar26.leases, gross26 = engNet26 + addBase;
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26)), openGross = openNet.map(x => x + addBase);
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openGross[i]), RECUR = YRS.map((_, i) => AS.otherIncome[i] - AS.treasuryYield[i] / 100 * addBase);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + RECUR[i] - F.otherIncome[i]) > 1.5) throw new Error(`DABUR other-income build ${y}`); if (Math.abs(RECUR[i] - 25) > 1.5) throw new Error(`DABUR recurring other income ${y}: ${n1(RECUR[i])}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26;
const treas26 = oi26.interestFvoci + oi26.interestAmortised + oi26.gainFvtplSale + oi26.gainAmortisedSale + oi26.gainFvociSale + oi26.fvtplNet;
const yieldOpen26 = treas26 / TR.mar25.earningTotal * 100, yieldAvg26 = treas26 / ((TR.mar25.earningTotal + TR.mar26.earningTotal) / 2) * 100;
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0);
const netTreasInc = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]);

// 3) One-year-forward P/E since Apr-2021: base on EPS before exceptional items; house forwardMedian (reported EPS) as a sensitivity
const FM = forwardMedian('DABUR', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'], nps = S.schedules['profit-loss']['Net Profit'];
const epsRep = {}, epsEx = {}, EXC = Object.fromEntries(C.exceptional.rows.filter(r => r.fy !== 'FY23').map(r => [2000 + +r.fy.slice(2), r.afterTax]));
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], sh = nps['Profit for EPS'][p] / e; epsRep[y] = e; epsEx[y] = e - (EXC[y] || 0) / sh; } });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts, from = '2021-04-01') => pts.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
// Forward years in the window are FY23-FY28E (house fyOf: a date in Apr-2021 maps to FY23), so the FY22 Hobi impairment is outside
// it; the only exceptional item inside is FY26's ₹15.05 cr labour-code charge (0.8% of profit, offset by a ₹16.38 cr property gain in
// other income): not material, so the base is the house forwardMedian on reported EPS and the before-exceptional median a check.
const sEx = fwdOn(epsEx, every5), sAllWk = fwdOn(epsRep, PX), s12 = fwdOn(epsRep, PX, '2025-10-01');
const HX = HR, HXB = statOf(sEx.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1])), H12 = statOf(s12.map(x => x[1]));
if (Math.abs(HX.med - statOf(fwdOn(epsRep, every5).map(x => x[1])).med) > 0.05) throw new Error('DABUR house forwardMedian does not reproduce');
const byFwdFy = {}; FM.series.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsRep[fy] }));
const fwdPe = forwardSeries('DABUR', M, 'eps').filter(x => x[0] >= '2016-04-01');
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HX.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: epsRep[fy], peak3: pk, ratio: epsRep[fy] / pk }; });
const troughYears = troughCheck.filter(t => !(t.eps > 0) || t.ratio < 0.5).map(t => t.fy);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, FY25, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy,
  BL, LK, SK, SEGF, build, intl, intl26, segShare, segMargin, fy26s, fy25s, fy24s, unalloc, engNet26, addBase, gross26, openNet, openGross, oiTreas, RECUR, OIN, oi26, treas26, yieldOpen26, yieldAvg26, ttmOi, netTreasInc,
  FM, HR, epsRep, epsEx, EXC, PX, sEx, sAllWk, s12, HX, HXB, HW, H12, FWDFY, fwdPe, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, troughYears };
Object.assign(module.exports, require('./DABUR.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
