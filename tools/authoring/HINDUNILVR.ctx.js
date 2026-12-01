// Hindustan Unilever (HINDUNILVR) initiation: shared context for the Part B files (research.js, part2-6) and
// HINDUNILVR.mult.js. Loads the research JSONs and the built model and computes, once: the segment build (checked against
// model revenue and EBITDA), the other-income build (treasury yield on opening net cash + recurring items, checked
// against the engine), the one-year-forward P/E history since Apr-2021 on a CONSISTENT basis across the 1-Dec-2025
// ice-cream demerger (prices before the 5-Dec-2025 record date restated to ex-ice-cream; EPS before exceptional items,
// continuing operations where restated) with the house forwardMedian and other sensitivities, the FMCG sector factor
// (PLAYBOOK §7c, 1-Dec-2026: -28.95% P/E / -30.0% EV/EBITDA for HINDUNILVR, set excluding itself; reproduced per peer at
// the 30-Sep close), our own EV/EBITDA history, the derived multiples, the street and the rating. As of 30-Sep-2026
// (Q1FY27 basis). Data after 30-Sep-2026 is never read: Screener series are cut at the as-of date and quarterly data at
// its release date.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const PATCH = require('./HINDUNILVR.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDUNILVR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDUNILVR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HINDUNILVR', 'screener.json'), 'utf8')); // unpatched; always cut at ASOF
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
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'HUL annual reports, results decks and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const ix = fy => A.labels.indexOf(fy);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), FY26 = C.fy26, Q1 = C.q1fy27, TR = C.treasury;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };

// ---------------------------------------------------------------- 1) Segment build = model revenue and EBITDA
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg;
const SNAME = { hc: 'Home Care', bw: 'Beauty & Wellbeing', pc: 'Personal Care', fd: 'Foods', ot: 'Others' };
YRS.forEach((y, i) => {
  const r = SK.reduce((t, k) => t + SEGF[k].revenue[i], 0), e = SK.reduce((t, k) => t + SEGF[k].adjEbitda[i], 0);
  if (Math.abs(r / F.sales[i] - 1) > 0.002 || Math.abs(e / F.ebitda[i] - 1) > 0.002) throw new Error(`HINDUNILVR segment build ${y}: ${n0(r)}/${n0(e)} vs model ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
});
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25'), fy24 = SA.find(a => a.fy === 'FY24');
if (Math.abs(SK.reduce((t, k) => t + fy26[`${k}Rev`], 0) - A.sales[b]) > 1) throw new Error('HINDUNILVR FY26 segment revenue does not sum to Screener revenue');
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100, segMargin = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;
const segCagr = k => cagr(fy26[`${k}Rev`], SEGF[k].revenue[2], 3);

// ---------------------------------------------------------------- 2) Other income: treasury yield x opening net cash + recurring items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(netCash26 - (PATCH.COMPANY_TREASURY - PATCH.LEASES)) > 2) throw new Error(`HINDUNILVR opening net cash ${n0(netCash26)} != company ${PATCH.COMPANY_TREASURY} - leases ${PATCH.LEASES}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`HINDUNILVR other-income build ${y}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25, oi24 = OIN.fy24;
const treasOf = o => o.bankInterest + o.investmentInterest + o.fvGains + o.dividends;
const treas26 = treasOf(oi26), treas25 = treasOf(oi25), treas24 = treasOf(oi24);
const yieldAdj26 = treas26 / (TR.mar25.net - C.portfolio.minimalistPaid) * 100, yieldOpen26 = treas26 / TR.mar25.net * 100;
const yieldGross = { FY25: treas25 / ((TR.mar24.gross + TR.mar25.gross) / 2) * 100, FY26: treas26 / ((TR.mar25.gross + TR.mar26.gross) / 2) * 100 };
const OIQ = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0); // twelve months to Jun-26, before exceptional items
const netCashCo = PATCH.COMPANY_TREASURY - PATCH.LEASES;
const debtLike = PATCH.NONWC.acqLiability + PATCH.NONWC.provisions, debtLikePs = debtLike / SHARES; // Minimalist buy-out + indirect-tax/legal provisions

// ---------------------------------------------------------------- 3) Forward P/E since Apr-2021 on a consistent basis across the demerger
// Screener rescales every price before the 5-Dec-2025 record date by 0.95707 (NSE closes: 2,399.10 on 1-Apr-2021, 2,264.35 on
// 28-Mar-2024 and 2,466.60 on 28-Nov-2025 vs Screener 2,296.11 / 2,167.14 / 2,360.71). The exchanges' special pre-open session on
// 5-Dec-2025 valued HUL ex-ice-cream at ₹2,424 vs the ₹2,462.15 close on 4-Dec (ice cream ₹38.15 a share, 1.55%). Ex-ice-cream
// price = actual close x 0.984505 = Screener price x PXADJ. EPS: before exceptional items, attributable; continuing operations
// for FY25-26 (ice cream earned ₹29 cr before tax in FY25 and lost ₹135 cr in eight months of FY26); FY20-24 include ice cream,
// whose profit was immaterial (FY25 segment result ₹43 cr, 0.3% of group).
const SCR_F = C.demerger.screenerFactor, ICE_F = C.demerger.preOpenPrice / C.demerger.closeBeforeRecord, PXADJ = ICE_F / SCR_F, RECORD = C.demerger.recordDate;
const EXR = C.exceptional.rows, epsBase = {}, epsRep = {};
EXR.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.epsBei; epsRep[y] = r.epsReported; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBase[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const adjPx = ([d, p]) => [d, d < RECORD ? p * PXADJ : p], actPx = ([d, p]) => [d, d < RECORD ? p / SCR_F : p];
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM); // house sampling (forwardSeries)
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM);
const seriesOn = (by, pts, dropTroughs = true) => pts.filter(([d]) => !dropTroughs || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(epsBase, px5.map(adjPx)), sBaseWk = seriesOn(epsBase, pxWk.map(adjPx));
const sScr = seriesOn(epsBase, px5), sAct = seriesOn(epsBase, px5.map(actPx)), sRepAll = seriesOn(epsRep, px5.map(adjPx), false), sRep = seriesOn(epsRep, px5.map(adjPx));
const HB = statOf(sBase.map(x => x[1])), HBW = statOf(sBaseWk.map(x => x[1])), HSCR = statOf(sScr.map(x => x[1])), HACT = statOf(sAct.map(x => x[1])), HRA = statOf(sRepAll.map(x => x[1])), HR = statOf(sRep.map(x => x[1]));
const FYS = [2023, 2024, 2025, 2026, 2027, 2028];
const troughBase = FYS.filter(fy => trough(epsBase, fy)).map(fy => `FY${String(fy).slice(2)}`), troughRep = FYS.filter(fy => trough(epsRep, fy)).map(fy => `FY${String(fy).slice(2)}`);
const troughRows = FYS.map(fy => { const pk = by => Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, base: epsBase[fy], basePeak: pk(epsBase), baseRatio: epsBase[fy] / pk(epsBase), rep: epsRep[fy], repRatio: epsRep[fy] / pk(epsRep) }; });
const FM = forwardMedian('HINDUNILVR', M); // house: Screener prices (rescaled before Dec-2025) and reported EPS (FY26 incl. the ₹4,611 cr demerger gain)
const byFwdFy = {}; sBase.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsBase[fy] }));
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEpsBei = C.q1fy27.ttmEpsBei, peTtm = price / ttmEpsBei;
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;

// ---------------------------------------------------------------- 4) Sector factor (PLAYBOOK §7c, FMCG set of 1-Dec-2026, HINDUNILVR excluded from its own factor)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), ALL = ['HINDUNILVR', ...SET, ...EXCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const derate = Object.fromEntries(ALL.map(s => [s, P[s].pe && MED5[s] ? rnd1((P[s].pe / MED5[s] - 1) * 100) : null]));
const derateEv = Object.fromEntries(ALL.map(s => [s, P[s].evEbitda && MED5EV[s] ? rnd1((P[s].evEbitda / MED5EV[s] - 1) * 100) : null]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s]));
const sectorAll = medI(['HINDUNILVR', ...SET].map(s => derate[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet; // -28.95% / -30.0%, PLAYBOOK §7c
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const ownDrScr = derate.HINDUNILVR, ownDr = fwdNowVsMed; // own move: Screener trailing series (distorted) and our consistent forward basis
const LARGE = [...SET].sort((a, c) => P[c].mcapCr - P[a].mcapCr).slice(0, 5), sectorLarge = medI(LARGE.map(s => derate[s])); // five largest set names by market value
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', JYOTHYLAB: 'Jyothy Labs' }[s] || s);

// ---------------------------------------------------------------- 5) Derived P/E multiples (base = median x factor; bull/bear = 75th/25th percentile x factor)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const derived = HB.med * k;
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const epsCagrHist = cagr(epsBase[2021], epsBase[2026], 5), epsCagrFwd = cagr(epsBase[2026], F.eps[2], 3);
const keV = V.ke, roeSus = F.roe[2], gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
const fwdGrowthWin = cagr(epsBase[2023], epsBase[2028], 5); // EPS growth the window's forward years delivered (FY23 to FY28E)
const SENS = {
  house: half(FM.median * k), scr: half(HSCR.med * k), act: half(HACT.med * k), repAll: half(HRA.med * k), allWeeks: half(HBW.med * k), noFactor: half(HB.med),
  ownScr: half(HB.med * (1 + ownDrScr / 100)), own: half(HB.med * (1 + ownDr / 100)), mid: half(HB.med * (1 + (SET_FACTOR + ownDrScr) / 2 / 100)),
  all11: half(HB.med * (1 + sectorAll / 100)), large: half(HB.med * (1 + sectorLarge / 100)), gordon: half(justPe),
};

// ---------------------------------------------------------------- 6) Own EV/EBITDA history: (ex-ice-cream market value - net cash) / trailing EBITDA
const QS = S.charts.margins['Quarter Sales'], QO = Object.fromEntries(S.charts.margins.OPM.map(([d, v]) => [d, v]));
const QE = QS.filter(([d]) => QO[d] != null).map(([d, s]) => [d, s * QO[d] / 100]);
const NCY = C.netCashHistory; // Mar-20..Mar-24 Screener cash + investments - borrowings; Mar-25/26 company basis
const ncAt = d => { let v = null; for (const y of Object.keys(NCY).map(Number).sort()) if (`${y}-05-15` <= d) v = NCY[y]; return v; };
const ttmEbitdaAt = d => { const rel = QE.filter(([q]) => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, x) => s + x[1], 0); };
const evHist = PX.filter(([d]) => d >= FROM).map(adjPx).map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * SHARES - nc) / e * 10) / 10] : null; }).filter(Boolean);
const HEV = statOf(evHist.map(x => x[1]));
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = statOf(scrEv.map(x => x[1]));
const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
const EVM_PEK = half(HEV.med * k), EVM_SCR = half(HEVS.med * kev);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - netCash26, evTtmNow = evNow / ttmEbitda, evFy28 = (mcap - F.treasury[0]) / F.ebitda[1];

// ---------------------------------------------------------------- 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
if (!process.env.TP_NOCHECK) {
  if (!multOk || !evOk) throw new Error(`HINDUNILVR: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/HINDUNILVR.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`HINDUNILVR ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// ---------------------------------------------------------------- 8) Rating (house rule, never typed), street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, br = n => ST.find(s => s.broker === n);
const mosl = br('Motilal Oswal'), jm = br('JM Financial'), emkay = br('Emkay Global'), bob = br('BOB Capital Markets'), idir = br('ICICI Securities (ICICI Direct)'), pl = br('Prabhudas Lilladher');
const withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const peStreet = ST.filter(s => s.method === 'P/E'), CONS = D.street.consensus;
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const atOurs = s => { const x = parseFloat(s.multiple), on = s.on || ''; const e = /Sep-28/.test(on) ? sep(F.eps) : /Jun-28/.test(on) ? F.eps[1] * 0.75 + F.eps[2] * 0.25 : /FY28/.test(on) ? F.eps[1] : null; return x && e ? Math.round(x * e / 10) * 10 : null; };

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, pc2, rup, half, cagr, shortDate, medI, pctl, statOf, SRC, b, ix, SA, SQ, QL, Q1, FY26, TR, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, PATCH,
  SEGS, SK, SEGF, SNAME, fy26, fy25, fy24, segShare, segMargin, segCagr, netCash26, netCashCo, openCash, oiTreas, OIN, oi26, oi25, oi24, treas26, treas25, treas24, yieldAdj26, yieldOpen26, yieldGross, ttmOi, debtLike, debtLikePs,
  SCR_F, ICE_F, PXADJ, RECORD, EXR, epsBase, epsRep, trough, sBase, sBaseWk, sScr, sAct, sRepAll, HB, HBW, HSCR, HACT, HRA, HR, troughBase, troughRep, troughRows, FM, FWDFY, peFY27, peFY28, peSep28, ttmEpsBei, peTtm, fwdNowVsMed,
  SET, EXCL, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, sectorAll, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, LARGE, sectorLarge, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, fwdGrowthWin, SENS,
  QE, NCY, evHist, HEV, scrEv, HEVS, EVM, EVM_PEK, EVM_SCR, ttmEbitda, evNow, evTtmNow, evFy28, multOk, evOk,
  rating, ruleText, buyBelow, sellAbove, ST, br, mosl, jm, emkay, bob, idir, pl, withTp, medTp, peStreet, CONS, divYield, fcfYield, atOurs };

if (require.main === module) {
  console.log('seg FY27-29 shares', SK.map(k2 => `${k2} ${YRS.map((_, i) => segShare(k2, i).toFixed(1)).join('/')} m ${YRS.map((_, i) => segMargin(k2, i).toFixed(1)).join('/')}`).join(' | '));
  console.log('net cash 26', n0(netCash26), 'OI treas', oiTreas.map(n0), 'total', F.otherIncome.map(n0), '| treas26', treas26, 'treas25', treas25, 'yield adj/open', yieldAdj26.toFixed(2), yieldOpen26.toFixed(2), JSON.stringify(yieldGross), 'TTM OI', ttmOi, 'debt-like/sh', debtLikePs.toFixed(1));
  console.log('PXADJ', PXADJ.toFixed(5), 'base', JSON.stringify(HB), '| weekly', HBW.med, '| scr', HSCR.med, '| actual', HACT.med, '| rep all', HRA.med, 'rep ex', HR.med, '| house', FM.median, FM.medianAll, FM.troughYears);
  console.log('troughs base', troughBase, 'rep', troughRep, troughRows.map(t => `${t.fy} ${t.baseRatio.toFixed(2)}/${t.repRatio.toFixed(2)}`).join(' '));
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x (${f.n}, eps ${n1(f.eps)})`).join(', '), '| now FY27', n1(peFY27), 'FY28', n1(peFY28), 'Sep-28E', n1(peSep28), 'TTM bei', n1(peTtm), 'vs med', n1(fwdNowVsMed));
  console.log('factor calc', sectorCalc.toFixed(3), 'set', SET_FACTOR, 'EV', sectorEv.toFixed(3), 'set', SET_FACTOR_EV, 'all11', sectorAll.toFixed(2), 'large', sectorLarge.toFixed(2), 'own scr', ownDrScr, 'own fwd', ownDr.toFixed(1));
  console.log('MULT', MULT, 'derived', derived.toFixed(2), 'SENS', JSON.stringify(SENS), 'gordon', justPe.toFixed(1), 'fwd growth win', fwdGrowthWin.toFixed(1), 'eps cagr hist/fwd', epsCagrHist.toFixed(1), epsCagrFwd.toFixed(1));
  console.log('EV own', JSON.stringify(HEV), 'scr', JSON.stringify(HEVS), 'EVM', EVM, 'alt', EVM_PEK, EVM_SCR, 'now ttm', n1(evTtmNow), 'fy28', n1(evFy28));
  console.log('TP', V.tp, 'upside', V.upside.toFixed(1), rating, BM.map(m => `${m.key} ${m.mult} ${Math.round(m.value)}`).join(' | '), 'scen', SC.bull.tp, SC.bear.tp, 'ok', multOk, evOk, 'eps', F.eps.map(n1), 'sep', n1(epsSep.base), 'medTp', medTp);
}
