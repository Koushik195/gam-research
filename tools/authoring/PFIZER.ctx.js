// Pfizer Ltd (PFIZER) initiation: shared context for the Part B files (research.js, part2-6) and PFIZER.mult.js. Loads the
// research JSONs and the built model and computes, once: the business-line build (products excluding Minipress XL, Minipress XL,
// services income from Pfizer group companies; checked against model revenue), the other-income build (treasury yield on opening
// net cash + recurring items, checked against the engine), the one-year-forward P/E history since Apr-2021 on EPS before
// exceptional items (A18 batch practice: the FY23 Upjohn gain, the FY25 Thane gain and the FY26 separation charge are material;
// house sampling and median) with the house forwardMedian on reported EPS as a sensitivity, the pharma sector factor
// (PLAYBOOK §7c A21: +8.2% P/E / +7.5% EV/EBITDA for names outside the nine-company set, reproduced per peer at the 30-Sep
// close), our own EV/EBITDA history (operating EBITDA; cash and bank less borrowings), the derived multiples, the street and
// the rating. PEER SET: the settled nine-name pharma set (PLAYBOOK §7c, 23-Nov-2026) with its six exclusions, as in GLAXO.ctx.js
// (the other MNC subsidiary outside the set); Pfizer is not in the set, so the all-nine factor applies. The MNC sub-set (Abbott
// India in the set; GSK India and AstraZeneca Pharma outside it) is a sensitivity row only; Sanofi India is not on file (Screener
// rate limit). As of 30-Sep-2026 (Q1FY27 basis): Screener series are cut at the as-of date, quarterly data at its release date.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PFIZER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PFIZER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PFIZER', 'screener.json'), 'utf8')); // always cut at ASOF
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Pfizer Ltd annual reports and results; Screener.in; broker notes; GAM Research';
const b = A.labels.length - 1; // FY26 index
const ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury, MP = C.minipress;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };

// ---------------------------------------------------------------- 1) Business-line build (assumptions.businessLines) = model revenue
const BL = AS.businessLines, LINES = ['products', 'minipress', 'services'];
const LBL = { products: 'Products excluding Minipress XL', minipress: 'Minipress XL (discontinued 7-Sep-2026)', services: 'Services income from Pfizer group companies' };
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => LINES.reduce((s, k) => s + build[k][i], 0));
if (Math.abs(LINES.reduce((s, k) => s + BL.base[k], 0) - FY26.revenue) > 0.5) throw new Error('PFIZER business-line base != FY26 revenue');
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`PFIZER build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const mpShare = MP.iqviaMatJun26 * 0.72 / FY26.revenue * 100; // our estimate of Minipress XL in FY26 revenue
const growthExMp = [(build.products[0] + build.services[0]) / (BL.base.products + BL.base.services) - 1, ...[1, 2].map(i => (build.products[i] + build.services[i]) / (build.products[i - 1] + build.services[i - 1]) - 1)].map(x => x * 100);

// ---------------------------------------------------------------- 2) Other income: treasury yield x opening net cash + recurring items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const netCashCo = TR.mar26.cashEquivalents + TR.mar26.bankOther - TR.mar26.earmarked - FY26.leaseLiabilities - FY26.otherBorrowings;
if (Math.abs(netCash26 - netCashCo) > 2) throw new Error(`PFIZER opening net cash ${n0(netCash26)} != company ${n0(netCashCo)}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`PFIZER other-income build ${y}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, TI = TR.income;
const treas26 = TI.fy26.bankDeposits + TI.fy26.otherBalances, cb = Object.fromEntries(TR.rows.map(r => [r.fy, r.cashBank]));
const yieldOpen26 = treas26 / cb.FY25 * 100, yieldAvg26 = treas26 / ((cb.FY25 + cb.FY26) / 2) * 100, yieldAvg25 = (TI.fy25.bankDeposits + TI.fy25.otherBalances) / ((cb.FY24 + cb.FY25) / 2) * 100;
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0); // twelve months to Jun-26
const lumpSum = 131.38, lumpPs = lumpSum / SHARES; // Minipress lump sum (before tax), memo only

// ---------------------------------------------------------------- 3) One-year-forward P/E since Apr-2021: base on EPS before exceptional items, house on reported EPS
const EXR = C.exceptional.rows, epsBase = {}, epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; epsBase[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } }); // FY15-21: exceptional items ~nil in FY18-22
EXR.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.epsBefore; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBase[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM); // house sampling (forwardSeries)
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM);
const seriesOn = (by, pts, dropTroughs = true) => pts.filter(([d]) => !dropTroughs || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(epsBase, px5), sRep = seriesOn(epsRep, px5), sBaseWk = seriesOn(epsBase, pxWk);
const HB = statOf(sBase.map(x => x[1])), HR = statOf(sRep.map(x => x[1])), HBW = statOf(sBaseWk.map(x => x[1]));
const troughRows = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsBase[fy - 1], epsBase[fy - 2], epsBase[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, base: epsBase[fy], peak: pk, ratio: epsBase[fy] / pk }; });
const troughBase = troughRows.filter(t => t.ratio < 0.5).map(t => t.fy);
const FM = forwardMedian('PFIZER', M); // house: Screener reported EPS, trough years dropped
const byFwdFy = {}; sBase.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsBase[fy] }));
const post23 = statOf(sBase.filter(([d]) => d >= '2023-04-01').map(x => x[1])); // after the Upjohn exit (sensitivity)
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), ttmEpsBefore = SQ.slice(-4).reduce((s, q) => s + q.patBeforeOneOffs, 0) / SHARES, peTtm = price / ttmEps;
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;

// ---------------------------------------------------------------- 4) Sector factor (PLAYBOOK §7c A21): median of all nine set names (PFIZER is outside the set)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), MNC = D.peers.mnc, ALL = [...SET, ...EXCL, 'GLAXO', 'ASTRAZEN', 'PFIZER'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => pctl((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const derate = Object.fromEntries(ALL.map(s => [s, P[s].pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const derateEv = Object.fromEntries(ALL.map(s => [s, P[s].evEbitda && MED5EV[s] ? (P[s].evEbitda / MED5EV[s] - 1) * 100 : null]));
const sectorCalc = medOf(SET.map(s => derate[s])), sectorEv = medOf(SET.map(s => derateEv[s]));
const sectorAll = medOf([...SET, ...EXCL].map(s => derate[s]).filter(v => v != null)), sectorMnc = medOf(MNC.map(s => derate[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced pharma factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled +${SET_FACTOR}% / +${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const ownDr = derate.PFIZER, ownDrEv = derateEv.PFIZER;
const shortName = s => ({ SUNPHARMA: 'Sun Pharma', DIVISLAB: "Divi's Labs", TORNTPHARM: 'Torrent Pharma', ZYDUSLIFE: 'Zydus Lifesciences', CIPLA: 'Cipla', AUROPHARMA: 'Aurobindo Pharma', ALKEM: 'Alkem Labs', IPCALAB: 'Ipca Labs', ABBOTINDIA: 'Abbott India', LUPIN: 'Lupin', GLENMARK: 'Glenmark', BIOCON: 'Biocon', LAURUSLABS: 'Laurus Labs', DRREDDY: "Dr Reddy's", MANKIND: 'Mankind Pharma', GLAXO: 'GSK India', ASTRAZEN: 'AstraZeneca Pharma', PFIZER: 'Pfizer' }[s] || s);

// ---------------------------------------------------------------- 5) Derived P/E multiples (base = median on EPS before one-offs x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const epsCagrHist = cagr(epsBase[2021], epsBase[2026], 5), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const SENS = {
  house: half(FM.median * k), allWeeks: half(HBW.med * k), noFactor: half(HB.med), own: half(HB.med * (1 + ownDr / 100)), mid: half(HB.med * (1 + (SET_FACTOR + ownDr) / 2 / 100)),
  all15: half(HB.med * (1 + sectorAll / 100)), mnc: half(HB.med * (1 + sectorMnc / 100)), post23: half(post23.med * k), gordon: half(justPe), street: 28,
};

// ---------------------------------------------------------------- 6) Own EV/EBITDA history: (market value - net cash) / trailing operating EBITDA
const QS = S.charts.margins['Quarter Sales'], QO = Object.fromEntries(S.charts.margins.OPM.map(([d, v]) => [d, v]));
const QE = QS.filter(([d]) => QO[d] != null).map(([d, s]) => [d, s * QO[d] / 100]);
const bs = S.tables['balance-sheet'], NCY = {};
bs.periods.forEach((p, i) => { if (/^Mar 20(2[0-6])$/.test(p)) NCY[+p.slice(-4)] = cb[`FY${p.slice(-2)}`] - bs.rows.Borrowings[i]; }); // March cash and bank less leases/borrowings
const DIVPAID = { 2021: 35, 2022: 35, 2023: 70, 2024: 35, 2025: 165, 2026: 75 }; // dividend per share paid each August (previous year's)
const ncAt = d => { let v = null; for (const y of Object.keys(NCY).map(Number).sort()) { if (`${y}-05-30` <= d) v = NCY[y] - (`${y}-08-01` <= d ? (DIVPAID[y] || 0) * SHARES : 0); } return v; };
const ttmEbitdaAt = d => { const rel = QE.filter(([q]) => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, x) => s + x[1], 0); };
const evHist = PX.filter(([d]) => d >= FROM).map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * SHARES - nc) / e * 10) / 10] : null; }).filter(Boolean);
const HEV = statOf(evHist.map(x => x[1]));
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = statOf(scrEv.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - (netCash26 - FY26.dps * SHARES), evTtmNow = evNow / ttmEbitda;

// ---------------------------------------------------------------- 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`PFIZER: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/PFIZER.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`PFIZER ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 8) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, br = n => ST.find(s => s.broker.startsWith(n));
const isec = br('ICICI Securities'), idir = br('ICICI Direct'), nb = br('Nirmal Bang');
const withTp = ST.filter(s => s.tp), medTp = medOf(withTp.map(s => s.tp)), minTp = Math.min(...withTp.map(s => s.tp)), maxTp = Math.max(...withTp.map(s => s.tp));
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100, cashShare = netCashCo / mcap * 100;
const streetAtOurs = 28 * F.eps[1], streetSep = 28 * epsSep.base;
const PEAK = Math.max(...PXF.filter(([d]) => d >= '2025-01-01').map(x => x[1])), fromPeak = (price / PEAK - 1) * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, pc2, rup, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, TR, MP, YRS, sep, price, SHARES, mcap, BM, mv, fyOf,
  BL, LINES, LBL, build, buildTot, mpShare, growthExMp, netCash26, netCashCo, openCash, oiTreas, OIN, oi26, treas26, cb, yieldOpen26, yieldAvg26, yieldAvg25, ttmOi, lumpSum, lumpPs,
  EXR, epsBase, epsRep, trough, sBase, sRep, sBaseWk, HB, HR, HBW, troughRows, troughBase, FM, FWDFY, post23, peFY27, peFY28, peSep28, ttmEps, ttmEpsBefore, peTtm, fwdNowVsMed,
  SET, EXCL, MNC, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, sectorAll, sectorMnc, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrEv, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, SENS, QE, NCY, evHist, HEV, scrEv, HEVS, EVM, ttmEbitda, evNow, evTtmNow, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, isec, idir, nb, withTp, medTp, minTp, maxTp, divYield, fcfYield, cashShare, streetAtOurs, streetSep, PEAK, fromPeak };

if (require.main === module) {
  console.log('build', buildTot.map(n0), 'model', F.sales.map(n0), 'mpShare', mpShare.toFixed(1), 'growth ex MP', growthExMp.map(n1));
  console.log('net cash 26', n0(netCash26), n0(netCashCo), 'OI treas', oiTreas.map(n0), 'total', F.otherIncome.map(n0), '| treas26', treas26.toFixed(1), 'yield open/avg', yieldOpen26.toFixed(2), yieldAvg26.toFixed(2), yieldAvg25.toFixed(2), 'TTM OI', ttmOi);
  console.log('base', JSON.stringify(HB), '| rep', JSON.stringify(HR), '| base weekly', JSON.stringify(HBW), '| house', FM.median, FM.medianAll, FM.troughYears, '| post23', JSON.stringify(post23));
  console.log('troughs', troughBase, troughRows.map(t => `${t.fy} ${t.ratio.toFixed(2)}`).join(' '));
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x (${f.n})`).join(', '), '| now FY27', n1(peFY27), 'FY28', n1(peFY28), 'Sep-28E', n1(peSep28), 'TTM', n1(peTtm), ttmEps.toFixed(1), ttmEpsBefore.toFixed(1), 'vs med', n1(fwdNowVsMed));
  console.log('factor calc', sectorCalc.toFixed(3), 'EV', sectorEv.toFixed(3), 'all', sectorAll.toFixed(2), 'mnc', sectorMnc.toFixed(2), 'own', ownDr?.toFixed(2), 'ownEV', ownDrEv?.toFixed(2), 'pfizer pe', P.PFIZER.pe, MED5.PFIZER);
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'SENS', JSON.stringify(SENS), 'gordon', justPe.toFixed(1), 'eps cagr hist/fwd', epsCagrHist.toFixed(1), epsCagrFwd.toFixed(1));
  console.log('NCY', JSON.stringify(NCY), 'EV own', JSON.stringify(HEV), 'scr', JSON.stringify(HEVS), 'EVM', EVM, 'now ttm', n1(evTtmNow));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, BM.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'eps', F.eps.map(n1), 'sep', n1(epsSep.base), 'street med', medTp, 'peak', PEAK, n1(fromPeak));
}
