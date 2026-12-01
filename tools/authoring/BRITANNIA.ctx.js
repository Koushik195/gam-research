// Britannia initiation: shared context for the Part B files (research.js, part2-6) and BRITANNIA.mult.js. Loads the research
// JSONs and the built model and computes, once: the domestic/international build (checked against model revenue), the
// other-income build (yield on gross earning treasury + recurring items, checked against the engine), the forward P/E
// median (house forwardMedian on reported EPS; base on EPS before exceptional items, PLAYBOOK §7c A18 practice), the FMCG
// sector factor (PLAYBOOK §7c, set 1-Dec-2026: BRITANNIA excluding self −28.95% P/E, −30.0% EV/EBITDA; reproduced per
// peer), our own trailing EV/EBITDA history, the derived multiples, street and rating. As of 30-Sep-2026 (Q1FY27 basis):
// Screener series are cut at the as-of date and quarters at their release date (the Sep-2026 quarter is never read).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BRITANNIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BRITANNIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BRITANNIA', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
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
const SRC = 'Britannia annual reports, presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };

// 1) Domestic / international build (assumptions.businessLines) = model revenue
const BL = AS.businessLines, LINES = ['domestic', 'international'];
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => build.domestic[i] + build.international[i]);
if (Math.abs(BL.base.domestic + BL.base.international - A.sales[b]) > 1) throw new Error('BRITANNIA business-line base != FY26 revenue');
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`BRITANNIA build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const intlShare = i => build.international[i] / buildTot[i] * 100;

// 2) Other income: yield x opening GROSS earning treasury + recurring items (engine: yield x net treasury + add-back)
const T26 = TR.mar26, nonEarning = T26.jvAndAssociates + T26.equityInvestments + T26.earmarked, debt26 = A.borrowings[b];
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - debt26;
const gross26 = engNet26 + debt26 - nonEarning; // = company earning treasury
if (Math.abs(gross26 - T26.earningTotal) > 3) throw new Error(`BRITANNIA earning treasury ${n0(gross26)} != company ${T26.earningTotal}`);
const addBase = debt26 - nonEarning, RECUR = 10;
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26)), openGross = openNet.map(x => x + addBase);
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openGross[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + RECUR - F.otherIncome[i]) > 1.5) throw new Error(`BRITANNIA other-income build ${y}: ${n1(oiTreas[i] + RECUR)} vs ${F.otherIncome[i]}`);
  if (Math.abs(AS.otherIncome[i] - (AS.treasuryYield[i] / 100 * addBase + RECUR)) > 1) throw new Error(`BRITANNIA otherIncome add-back ${y}`); });
const OIN = C.otherIncomeNote, netTreasInc = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]);
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0);

// 3) One-year-forward P/E since Apr-2021: house median (reported EPS) and the base on EPS before exceptional items
const FM = forwardMedian('BRITANNIA', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'], nps = S.schedules['profit-loss']['Net Profit'];
const epsRep = {}, epsEx = {}, EXC = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], sh = nps['Profit for EPS'][p] / e; epsRep[y] = e; EXC[y] = nps['Exceptional items AT'][p] || 0; epsEx[y] = e - EXC[y] / sh; } });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts) => pts.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const sEx = fwdOn(epsEx, every5), sAllWk = fwdOn(epsEx, PX), sRepWk = fwdOn(epsRep, PX);
const HX = statOf(sEx.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1]));
const byFwdFy = {}; sEx.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsEx[fy] }));
const fwdPe = forwardSeries('BRITANNIA', M, 'eps').filter(x => x[0] >= '2016-04-01');
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HX.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsEx[fy - 1], epsEx[fy - 2], epsEx[fy - 3]); return { fy: `FY${String(fy).slice(2)}`, eps: epsEx[fy], peak3: pk, ratio: epsEx[fy] / pk }; });
const exc23 = EXC[2023], exc25 = EXC[2025];

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy,
  BL, LINES, build, buildTot, intlShare, T26, nonEarning, debt26, engNet26, gross26, addBase, RECUR, openNet, openGross, oiTreas, OIN, netTreasInc, ttmOi,
  FM, HR, epsRep, epsEx, EXC, PX, sEx, sAllWk, sRepWk, HX, HW, FWDFY, fwdPe, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, exc23, exc25 };
Object.assign(module.exports, require('./BRITANNIA.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
