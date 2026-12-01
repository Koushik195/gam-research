// Godfrey Phillips initiation: shared context for the Part B files (research.js, part2-6) and GODFRYPHLP.mult.js. Loads the
// research JSONs and the built model and computes, once: the business-line build (domestic cigarettes = volume x net realisation
// per stick, leaf tobacco and exports, others; checked against model revenue), the other-income build (yield on gross earning
// treasury + recurring receipts + the 24.8% share of Philip Morris India Trading; checked against the engine), the tax line (25.17%
// on profit before the post-tax associates' share), the forward P/E history (house forwardMedian on reported EPS; base on EPS
// from continuing operations, i.e. before the discontinued 24Seven retail losses), and the post-break windows. Context part 2
// (GODFRYPHLP.ctx2.js) adds the sector factor, multiples, EV/EBITDA history, checks, rating and street. As of 30-Sep-2026
// (Q1FY27 basis): Screener series are cut at the as-of date and quarters at their release date (Q2FY27 is never read).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODFRYPHLP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODFRYPHLP.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GODFRYPHLP', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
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
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Godfrey Phillips annual reports, results and presentations; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), q = k => SQ.find(z => z.q === k), sa = fy => SA.find(z => z.fy === fy);
const Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury, MB = C.marlboro, VOL = C.volumes;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };
if (Math.abs(price - 1891.8) > 0.01) throw new Error(`GODFRYPHLP: model price ${price} is not the 30-Sep-2026 NSE close (post-bonus) ₹1,891.8`);

// 1) Business-line build (assumptions.businessLines) = model revenue
const BL = AS.businessLines;
const volIdx = [1], realIdx = [1]; YRS.forEach((_, i) => { volIdx.push(volIdx[i] * (1 + BL.volumeGrowth[i] / 100)); realIdx.push(realIdx[i] * (1 + BL.realisationGrowth[i] / 100)); });
const build = { domCig: YRS.map((_, i) => BL.base.domCig * volIdx[i + 1] * realIdx[i + 1]) };
for (const k of ['leaf', 'other']) { let v = BL.base[k]; build[k] = YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100)); }
const buildTot = YRS.map((_, i) => build.domCig[i] + build.leaf[i] + build.other[i]);
const base26 = BL.base.domCig + BL.base.leaf + BL.base.other;
if (Math.abs(base26 - A.sales[b]) > 1) throw new Error(`GODFRYPHLP business-line base ${n1(base26)} != FY26 revenue ${A.sales[b]}`);
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`GODFRYPHLP build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const VOL26 = VOL.annual.FY26, volF = YRS.map((_, i) => VOL26 * volIdx[i + 1]), REAL26 = sa('FY26').realisation, realF = YRS.map((_, i) => REAL26 * realIdx[i + 1]);
const leafShare = i => build.leaf[i] / buildTot[i] * 100;

// 2) Other income: yield x opening GROSS earning treasury + recurring receipts + associates' share (engine: yield x net + add-back)
const T26 = TR.mar26, debt26 = A.borrowings[b], nonEarning = T26.nonEarning;
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - debt26;
const gross26 = engNet26 + debt26 - nonEarning; // = earning treasury (MFs, bonds, cash)
if (Math.abs(gross26 - T26.earningTotal) > 3) throw new Error(`GODFRYPHLP earning treasury ${n0(gross26)} != company ${T26.earningTotal}`);
const addBase = debt26 - nonEarning, RECUR = 13.4, ASSOC = AS.associates, STAT = 25.168;
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26)), openGross = openNet.map(x => x + addBase);
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openGross[i]);
const oiExAssoc = YRS.map((_, i) => oiTreas[i] + RECUR);
const oiAddBack = YRS.map((_, i) => AS.treasuryYield[i] / 100 * addBase + RECUR + ASSOC[i]);
const taxDerived = YRS.map((_, i) => STAT * (F.pbt[i] - ASSOC[i]) / F.pbt[i]);
if (!process.env.TP_NOCHECK) YRS.forEach((y, i) => {
  if (Math.abs(oiTreas[i] + RECUR + ASSOC[i] - F.otherIncome[i]) > 1.5) throw new Error(`GODFRYPHLP other-income build ${y}: ${n1(oiTreas[i] + RECUR + ASSOC[i])} vs ${F.otherIncome[i]}; run GODFRYPHLP.mult.js`);
  if (Math.abs(AS.taxRate[i] - taxDerived[i]) > 0.06) throw new Error(`GODFRYPHLP tax ${y}: ${AS.taxRate[i]} vs derived ${n2(taxDerived[i])}; run GODFRYPHLP.mult.js`);
});
const OIQ = S.schedules.quarters['Other Income'];
const ttmOiScr = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ['Other income normal'][p] || 0) + (OIQ['Exceptional items'][p] || 0), 0);
const ttmOiExAssoc = FY26.otherIncome - q('Q1FY26').otherIncomeExAssoc + Q1.otherIncome, ttmAssoc = FY26.associates - q('Q1FY26').associates + Q1.associates;
const tax26 = FY26.tax / FY26.pbtCont * 100;

// 3) One-year-forward P/E since Apr-2021: house median (reported EPS) and the base on EPS from continuing operations
const FM = forwardMedian('GODFRYPHLP', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'];
const epsRep = {}, epsCont = {}, RETAIL = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); epsRep[y] = pl.rows['EPS in Rs'][i]; epsCont[y] = epsRep[y]; } });
SA.forEach(a => { const y = 2000 + +a.fy.slice(2); epsCont[y] = a.epsCont; RETAIL[y] = a.epsCont - a.eps; });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsCont[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const trough = (E, fy) => { const pk = Math.max(...[1, 2, 3].map(j => E[fy - j]).filter(v => v != null)); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
const fwdOn = (by, pts, from = '2021-04-01') => pts.filter(([d]) => d >= from).filter(([d]) => by[fyOf(d)] != null && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const sEx = fwdOn(epsCont, every5), sAllWk = fwdOn(epsCont, PX), sRepWk = fwdOn(epsRep, PX);
const HX = statOf(sEx.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1]));
const BREAK = '2024-04-01', BREAK2 = '2023-04-01';
const HPB = statOf(fwdOn(epsCont, every5, BREAK).map(x => x[1])), HPB2 = statOf(fwdOn(epsCont, every5, BREAK2).map(x => x[1]));
const byFwdFy = {}; sEx.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsCont[fy] }));
const byCal = {}; sAllWk.forEach(([d, x]) => (byCal[d.slice(0, 4)] ||= []).push(x));
const CALYR = Object.keys(byCal).sort().map(y => ({ y, med: pctl(byCal[y], 0.5) }));
const fwdPe = forwardSeries('GODFRYPHLP', M, 'eps').filter(x => x[0] >= '2016-04-01');
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HX.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsCont[fy - 1], epsCont[fy - 2], epsCont[fy - 3]); return { fy: `FY${String(fy).slice(2)}`, eps: epsCont[fy], peak3: pk, ratio: epsCont[fy] / pk }; });
const retailMax = Math.max(...Object.entries(RETAIL).map(([y, v]) => v / epsRep[y] * 100));

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, q, sa, Q1, FY26, TR, MB, VOL, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy,
  BL, volIdx, realIdx, build, buildTot, VOL26, volF, REAL26, realF, leafShare, T26, debt26, nonEarning, engNet26, gross26, addBase, RECUR, ASSOC, STAT, openNet, openGross, oiTreas, oiExAssoc, oiAddBack, taxDerived, ttmOiScr, ttmOiExAssoc, ttmAssoc, tax26,
  FM, HR, epsRep, epsCont, RETAIL, retailMax, PX, sEx, sAllWk, sRepWk, HX, HW, BREAK, BREAK2, HPB, HPB2, FWDFY, CALYR, fwdPe, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck };
Object.assign(module.exports, require('./GODFRYPHLP.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
