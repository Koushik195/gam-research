// United Spirits (UNITDSPR) initiation: shared context for Part A (UNITDSPR.js) and Part B (research.js, part2-6). Loads the
// research JSONs, the built model and UNITDSPR.mult.js (own forward multiples on a consistent core basis), and computes once:
// the business-line build (checked against model revenue), the other-income build (treasury yield on opening net cash +
// sourced items, checked against the engine), the RCB value, the FMCG sector factor reproduced per peer at the 30-Sep close
// (PLAYBOOK §7c, 1-Dec-2026: -28.3% P/E / -27.9% EV/EBITDA for names outside the set), the street and the rating.
// As of 30-Sep-2026 (Q1FY27 basis). Screener series are cut at the as-of date.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const PATCH = require('./UNITDSPR.patch');
const { lineBuild } = require('./UNITDSPR.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UNITDSPR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UNITDSPR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'UNITDSPR', 'screener.json'), 'utf8')); // unpatched; cut at ASOF where used
const X = require('./UNITDSPR.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const b = A.labels.length - 1, YRS = F.years, sep = a => (a[1] + a[2]) / 2;
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, Q1S = Q1.standalone, Q1C = Q1.consolidated;

// 1) Business-line build = model revenue and volume
const LINES = lineBuild(AS0, A.sales[b]);
LINES.forEach((r, i) => {
  if (Math.abs(r.rev - F.sales[i]) > 1.5) throw new Error(`UNITDSPR lines ${r.y}: ${r.rev.toFixed(0)} vs model ${F.sales[i]}`);
  if (Math.abs(r.vol * 1e6 - F.volume[i]) > 2e3) throw new Error(`UNITDSPR volume ${r.y}`);
});
const paShare = i => LINES[i].paRev / LINES[i].rev * 100;
// 2) Other income = treasury yield x opening net cash (ex RCB) + sourced items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(netCash26 - PATCH.NET_CASH) > 1) throw new Error(`UNITDSPR opening net cash ${n0(netCash26)} != company ${PATCH.NET_CASH}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`UNITDSPR other-income build ${y}`); });
const treas26 = FY26.oiTreasuryInterest + FY26.oiFundGains + FY26.oiFairValue, yield26 = treas26 / C.netCashHistory['2025'] * 100;
const oiCore26 = FY26.otherIncome - FY26.oiTaxRefundInterest - FY26.oiAssetSaleGain;
// 3) RCB
const RCB_PS = X.RCB_PS, RCB_NET = X.RCB_NET, rcbTax = X.rcbTax, RCB_PS_ECON = RCB_NET / (FY26.sharesIssued - FY26.trustShares);
// 4) Valuation outputs (P/E core + RCB; composite multiple in the engine)
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
const epsSep = { base: mv('pe').metric, bull: SC.bull.blend.methods.find(m => m.key === 'pe').metric, bear: SC.bear.blend.methods.find(m => m.key === 'pe').metric };
const ebitdaSep = { base: mv('ev').metric, bull: SC.bull.blend.methods.find(m => m.key === 'ev').metric, bear: SC.bear.blend.methods.find(m => m.key === 'ev').metric };
const coreVal = k => MULT[k] * epsSep[k], val = m => Math.round((m * epsSep.base + RCB_PS) / 10) * 10;
const dcfCore = mv('dcf').value, dcfPlus = dcfCore + RCB_PS, evPlus = mv('ev').value;
if (!process.env.TP_NOCHECK) {
  for (const k of ['base', 'bull', 'bear']) {
    if (PEM.core?.[k] !== MULT[k] || EVA.core?.[k] !== EVM[k]) throw new Error(`UNITDSPR: core multiples differ from UNITDSPR.mult.js; run node tools/authoring/UNITDSPR.val.js`);
    if (Math.abs(PEM.multiple[k] - (MULT[k] + RCB_PS / epsSep[k])) > 0.002) throw new Error(`UNITDSPR ${k}: composite P/E stale; run UNITDSPR.val.js`);
  }
  [['base', V.tp], ['bull', SC.bull.tp], ['bear', SC.bear.tp]].forEach(([k, tp]) => { if (Math.abs(tp - Math.round((coreVal(k) + RCB_PS) / 10) * 10) > 0.5) throw new Error(`UNITDSPR ${k} target ${tp} != core ${coreVal(k).toFixed(0)} + RCB ${RCB_PS.toFixed(0)}`); });
}
const peCore = i => (price - RCB_PS) / F.eps[i], peSep28 = (price - RCB_PS) / epsSep.base, peFY27 = peCore(0), peFY28 = peCore(1);
const fwdNowVsMed = (peFY28 / X.HB.med - 1) * 100;
const FM = forwardMedian('UNITDSPR', M); // house series: Screener prices, reported EPS (RCB and exceptional items inside)
// 5) Sector factor reproduced per peer (sector-factor.js method)
const SET = D.peers.fmcgSet, ALCO = D.peers.alcobevSet, ALL = [...SET, ...ALCO, 'UNITDSPR'];
const PEERS = peersAsOf([...new Set([...ALL, ...D.peers.table])], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const rnd1 = v => Math.round(v * 10) / 10;
const derate = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].pe / MED5[s] - 1) * 100)])), derateEv = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].evEbitda / MED5EV[s] - 1) * 100)]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s])), alcoCalc = medI(ALCO.map(s => derate[s])), alcoEv = medI(ALCO.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factor.pe, SET_FACTOR_EV = D.peers.factor.ev;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const shortName = s => ({ UNITDSPR: 'United Spirits', UBL: 'United Breweries', RADICO: 'Radico Khaitan', ABDL: 'Allied Blenders', TI: 'Tilaknagar', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', VBL: 'Varun Beverages' }[s] || s);
// 6) Street, rating
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const br = n => ST.find(s => s.broker.startsWith(n)), nb = br('Nirmal'), jm = br('JM'), mosl = br('Motilal'), kie = br('Kotak');
const jun28 = F.eps[1] * 0.75 + F.eps[2] * 0.25, atOurs = s => { const x = parseFloat(s.multiple); return x && /Jun-28/.test(s.on) ? Math.round((x * jun28 + (s.rcbPs || 0)) / 10) * 10 : null; };
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const core26 = X.core[2026], core25 = X.core[2025], und26 = X.coreUnd[2026];
const epsCagrHist = cagr(X.core[2023], core26, 3), epsCagrFwd = cagr(und26, F.eps[2], 3);
const SRC = 'United Spirits annual reports, results releases and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, X, F, V, A, AS, AS0, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, pc2, cagr, shortDate, medI, b, YRS, sep, price, SHARES, mcap, BM, mv, SA, SQ, sa, sq, FY26, FY25, Q1, Q1S, Q1C, PATCH,
  LINES, paShare, netCash26, openCash, oiTreas, treas26, yield26, oiCore26, RCB_PS, RCB_NET, rcbTax, RCB_PS_ECON, PEM, EVA, MULT, EVM, epsSep, ebitdaSep, coreVal, val, dcfCore, dcfPlus, evPlus,
  peCore, peSep28, peFY27, peFY28, fwdNowVsMed, FM, SET, ALCO, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName,
  rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, br, nb, jm, mosl, kie, jun28, atOurs, divYield, fcfYield, core26, core25, und26, epsCagrHist, epsCagrFwd, SRC };

if (require.main === module) {
  console.log('lines', LINES.map(r => `${r.y} P&A ${n1(r.paVol)}mn ${n0(r.paRev)} pop ${n1(r.popVol)} ${n0(r.popRev)} oth ${n0(r.other)} = ${n0(r.rev)}`).join(' | '));
  console.log('net cash 26', n0(netCash26), 'OI treas', oiTreas.map(n0), 'total', F.otherIncome, 'treas26', treas26, 'yield26', n1(yield26), 'oiCore26', oiCore26);
  console.log('RCB tax', n0(rcbTax), 'net', n0(RCB_NET), 'ps', n1(RCB_PS), 'econ', n1(RCB_PS_ECON), '| epsSep', JSON.stringify(epsSep), 'core val', n0(coreVal('base')));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ev+', n0(evPlus), 'dcf core', n0(dcfCore), 'dcf+', n0(dcfPlus), 'buy<', buyBelow, 'sell>', sellAbove);
  console.log('peCore FY27/28/sep', n1(peFY27), n1(peFY28), n1(peSep28), 'vs med', n1(fwdNowVsMed), 'FM house', FM.median, FM.medianAll, FM.troughYears);
  console.log('factor calc', sectorCalc.toFixed(2), sectorEv.toFixed(2), 'alco', alcoCalc.toFixed(2), alcoEv.toFixed(2), 'own scr', derate.UNITDSPR, derateEv.UNITDSPR, 'diff', FACTOR_DIFF);
  console.log('street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker}:${atOurs(s)}`).join(' '), 'jun28', n1(jun28), 'core26', n1(core26), 'und26', n1(und26), 'cagr', n1(epsCagrHist), n1(epsCagrFwd));
}
