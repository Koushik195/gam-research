// Emami (EMAMILTD) initiation: shared context for the Part B files and EMAMILTD.mult.js. Loads the research JSONs and the
// built model and computes, once: the business-line build (core domestic / strategic investments / international, revenue
// and EBITDA, checked against the engine), the other-income build (yield on opening GROSS earning treasury + recurring items
// − FY27 acquisition timing, checked against the engine), and the one-year-forward P/E history since Apr-2021. EPS BASIS:
// reported EPS (after brand amortisation, at the tax rate actually charged) is the base, because two of the three brokers
// that disclose a basis use it and the forecasts are on it; the house forwardMedian is therefore the base. Sensitivities:
// history restated to a 26% tax rate, the company's adjusted (cash) EPS, the post-tax-break window (from 1-Apr-2025, when
// the forward year first carries the full tax rate) with the peers' same-window move, and the last 12 months.
// Part 2 (EMAMILTD.ctx2.js) adds the FMCG sector factor (PLAYBOOK §7c: −28.05% P/E, −28.5% EV/EBITDA excluding Emami),
// the derived multiples, checks, rating and street. As of 30-Sep-2026: Screener series are cut at the as-of date.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const PATCH = require('./EMAMILTD.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMAMILTD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMAMILTD.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'EMAMILTD', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', POST_FROM = D.peers.postFrom;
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
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Emami annual report, presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// 1) Business-line build = model revenue and EBITDA
const BL = AS.businessLines, LK = Object.keys(BL.base);
const build = Object.fromEntries(LK.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
if (Math.abs(LK.reduce((t, k) => t + BL.base[k], 0) - FY26.revenue) > 0.5) throw new Error('EMAMILTD business-line base != FY26 revenue');
const buildRev = YRS.map((_, i) => LK.reduce((t, k) => t + build[k][i], 0));
const coreRev = YRS.map((_, i) => build.coreDom[i] + build.intl[i]);
const buildEbitda = YRS.map((_, i) => coreRev[i] * BL.margin.core[i] / 100 + build.strategic[i] * BL.margin.strategic[i] / 100 + BL.margin.associates[i]);
YRS.forEach((y, i) => { if (Math.abs(buildRev[i] / F.sales[i] - 1) > 0.002) throw new Error(`EMAMILTD revenue build ${y}: ${n0(buildRev[i])} vs engine ${n0(F.sales[i])}`); if (Math.abs(buildEbitda[i] / F.ebitda[i] - 1) > 0.006) throw new Error(`EMAMILTD EBITDA build ${y}: ${n0(buildEbitda[i])} vs engine ${n0(F.ebitda[i])}`); });
const share = (k, i) => build[k][i] / buildRev[i] * 100, share26 = k => BL.base[k] / FY26.revenue * 100;
const coreEbitda26 = FY26.ebitda + 60 + FY26.axiomImpairment, coreMargin26 = coreEbitda26 / (BL.base.coreDom + BL.base.intl) * 100; // before ~₹60 cr of start-up operating losses (net losses ₹69 cr) and the Axiom impairment

// 2) Other income: yield x opening GROSS earning treasury + recurring items − FY27 acquisition timing (engine: yield x net treasury + add-back)
const ACQ = 521, RECUR = 10.9, MAT_USE = PATCH.MAT_USE.slice(0, 3), ACQ_LOST_BASE = 100 * 1 + 100 * 0.75 + 321 * 10 / 12; // ₹442.5 cr-years of lost balance in FY27
const engNet26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(engNet26 - (PATCH.GROSS_TREASURY + PATCH.MAT_PV - PATCH.DEBT)) > 2) throw new Error(`EMAMILTD opening net treasury ${n1(engNet26)} != build`);
const matOpen = YRS.map((_, i) => PATCH.MAT_PV - MAT_USE.slice(0, i).reduce((s, v) => s + v, 0)); // unused MAT credit inside engine treasury (no yield)
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet26)), openGross = openNet.map((x, i) => x + PATCH.DEBT - matOpen[i]);
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openGross[i]), acqLost = YRS.map((_, i) => (i ? 0 : AS.treasuryYield[0] / 100 * ACQ_LOST_BASE));
YRS.forEach((y, i) => { const want = RECUR + AS.treasuryYield[i] / 100 * (PATCH.DEBT - matOpen[i]) - acqLost[i]; if (Math.abs(want - AS.otherIncome[i]) > 0.3) throw new Error(`EMAMILTD other-income add-back ${y}: build ${n2(want)} vs assumptions ${AS.otherIncome[i]}`); if (Math.abs(oiTreas[i] + RECUR - acqLost[i] - F.otherIncome[i]) > 1) throw new Error(`EMAMILTD other-income build ${y}`); });
YRS.forEach((y, i) => { if (Math.abs(MAT_USE[i] - 0.25 * F.tax[i]) > 12) throw new Error(`EMAMILTD MAT use ${y}: ${MAT_USE[i]} vs a quarter of tax ${n1(0.25 * F.tax[i])}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25;
const treas26 = oi26.interestLoansDeposits + oi26.commercialPaper + oi26.otherInterest + oi26.mfAifGains, treas25 = oi25.interestLoansDeposits + oi25.commercialPaper + oi25.otherInterest + oi25.mfAifGains;
const yieldOpen26 = treas26 / TR.mar25.earningTotal * 100, yieldAvg26 = treas26 / ((TR.mar25.earningTotal + TR.mar26.earningTotal) / 2) * 100;
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0);

// 3) One-year-forward P/E since Apr-2021. Base = house forwardMedian on reported EPS; other bases are sensitivities.
const FM = forwardMedian('EMAMILTD', M), HX = statOf(FM.series.map(x => x[1]));
const epsRep = {}, epsNorm = {}, epsAdj = {}, NORM_TAX = 26;
C.eps.rows.forEach(r => { const y = 2000 + +r.fy.slice(2); epsRep[y] = r.reported; epsNorm[y] = r.reported * (1 - NORM_TAX / 100) / (1 - r.etrPct / 100); epsAdj[y] = r.adjusted; });
const amortPs = C.eps.amortisationFwd.map(a => a / SHARES);
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsRep[fy] = F.eps[i]; epsNorm[fy] = F.eps[i]; epsAdj[fy] = F.eps[i] + amortPs[i]; });
const epsEx = { ...epsRep }; C.exceptional.rows.filter(r => r.fy !== 'FY22').forEach(r => { epsEx[2000 + +r.fy.slice(2)] -= r.afterTax / SHARES; }); // EPS before exceptional items (FY24, FY26 charges added back)
const PXA = S.charts.price.Price.filter(([d]) => d <= ASOF), px5 = PXA.filter((_, i) => i % 5 === 0).filter(([d]) => d >= '2021-04-01');
const PX = PXA.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts, from = '2021-04-01') => pts.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sRep = fwdOn(epsRep, px5), sNorm = fwdOn(epsNorm, px5), sAdj = fwdOn(epsAdj, px5), sPost = fwdOn(epsRep, px5, POST_FROM), s12 = fwdOn(epsRep, px5, '2025-10-01'), sAllWk = fwdOn(epsRep, PX.filter(([d]) => d >= '2021-04-01'));
const HXB = statOf(fwdOn(epsEx, px5).map(x => x[1]));
const HN = statOf(sNorm.map(x => x[1])), HA = statOf(sAdj.map(x => x[1])), HP = statOf(sPost.map(x => x[1])), H12 = statOf(s12.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1]));
if (Math.abs(HX.med - statOf(sRep.map(x => x[1])).med) > 0.15) throw new Error(`EMAMILTD house forwardMedian ${HX.med} does not reproduce (${statOf(sRep.map(x => x[1])).med})`);
const byFwdFy = {}; FM.series.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsRep[fy] }));
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HX.med - 1) * 100;
const troughCheck = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: epsRep[fy], peak3: pk, ratio: epsRep[fy] / pk }; });
const troughYears = troughCheck.filter(t => !(t.eps > 0) || t.ratio < 0.5).map(t => t.fy);
const epsSepAdj = sep(YRS.map((_, i) => F.eps[i] + amortPs[i]));

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, PATCH, ASOF, ASOF_TXT, POST_FROM, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, FY25, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf,
  BL, LK, build, buildRev, coreRev, buildEbitda, share, share26, coreEbitda26, coreMargin26, ACQ, RECUR, MAT_USE, engNet26, matOpen, openNet, openGross, oiTreas, acqLost, OIN, oi26, oi25, treas26, treas25, yieldOpen26, yieldAvg26, ttmOi,
  FM, HX, HXB, epsRep, epsEx, epsNorm, epsAdj, NORM_TAX, amortPs, PX, sRep, sNorm, sAdj, sPost, s12, sAllWk, HN, HA, HP, H12, HW, FWDFY, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, troughYears, epsSepAdj };
Object.assign(module.exports, require('./EMAMILTD.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText, forwardSeries }));
