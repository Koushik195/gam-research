// United Breweries (UBL) initiation: shared context for Part A (UBL.js, UBL.partA2.js) and Part B (UBL.research.js,
// part2-6). Loads the research JSONs, the built model and UBL.mult.js (own forward multiples on EPS before exceptional
// items), and computes once: the premium/mainstream revenue split (checked against model revenue), the other-income build
// (sourced items, checked against the engine), the interest build (checked against UBL.val.js), the FMCG sector factor
// reproduced per peer at the 30-Sep close (PLAYBOOK §7c, 1-Dec-2026: -28.3% P/E / -27.9% EV/EBITDA for names outside the
// set), the street and the rating. As of 30-Sep-2026 (Q1FY27 basis). Screener series are cut at the as-of date.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const VAL = require('./UBL.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UBL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UBL.json'), 'utf8'));
const X = require('./UBL.mult');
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
const b = A.labels.length - 1, YRS = F.years, ix = fy => A.labels.indexOf(fy);
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, sq = q => SQ.find(r => r.q === q);
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27;

// 1) Premium / mainstream split of model revenue (premium share from the company; mainstream = the rest)
const BL = AS0.businessLines.premium;
let prem = BL.baseSharePct / 100 * A.sales[b], main = A.sales[b] - prem; const prem0 = prem, main0 = main;
const LINES = YRS.map((y, i) => { const pp = prem, mp = main; prem *= 1 + BL.growth[i] / 100; main = F.sales[i] - prem; return { y, prem, main, premG: (prem / pp - 1) * 100, mainG: (main / mp - 1) * 100, premShare: prem / F.sales[i] * 100 }; });
LINES.forEach(r => { if (r.main <= 0 || r.mainG < 0) throw new Error(`UBL lines ${r.y}: mainstream ${r.main}`); });
// 2) Other income = bank-deposit interest + other recurring items (FY26 note), FY27E adds Q1FY27 as reported
const OI_REC = [{ dep: 21, other: 17 }, { dep: 21, other: 17 }, { dep: 22, other: 18 }];
const OI = YRS.map((_, i) => i === 0 ? Q1.otherIncome + 0.75 * (OI_REC[0].dep + OI_REC[0].other) : OI_REC[i].dep + OI_REC[i].other);
YRS.forEach((y, i) => { if (Math.abs(Math.round(OI[i]) - F.otherIncome[i]) > 1) throw new Error(`UBL other-income build ${y}: ${OI[i]} vs ${F.otherIncome[i]}`); });
const depYield26 = FY26.oiDepositInterest / ((FY26.cash + FY26.otherBank + FY25.cash + FY25.otherBank) / 2) * 100;
// 3) Interest build (UBL.val.js)
const IB = VAL.interestBuild(M);
IB.forEach((r, i) => { if (Math.abs(r.interest - F.interest[i]) > 1.5) throw new Error(`UBL interest build ${YRS[i]}: ${r.interest} vs ${F.interest[i]}; run UBL.val.js`); });
const ND26 = VAL.ND26, ndEnd = F.treasury.map(t => -t);
// 4) Valuation outputs
const MULT = X.MULT.pe, EVM = X.MULT.ev, HB = X.HB;
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe');
if (!process.env.TP_NOCHECK && ['base', 'bull', 'bear'].some(k => PEM.multiple[k] !== MULT[k])) throw new Error('UBL: multiples differ from UBL.mult.js; run node tools/authoring/UBL.val.js');
const scenM = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: scenM('base', 'pe').metric, bull: scenM('bull', 'pe').metric, bear: scenM('bear', 'pe').metric };
const ebitdaSep = { base: scenM('base', 'ev').metric, bull: scenM('bull', 'ev').metric, bear: scenM('bear', 'ev').metric };
const val = m => Math.round(m * epsSep.base / 10) * 10;
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / epsSep.base, fwdNowVsMed = (peFY28 / HB.med - 1) * 100;
const evNow = (mcap + ND26) / F.ebitda[1];
const FM = forwardMedian('UBL', M); // house series: Screener prices, reported EPS
// 5) Sector factor reproduced per peer (sector-factor.js method)
const SET = D.peers.fmcgSet, ALCO = D.peers.alcobevSet, ALL = [...SET, ...ALCO, 'UBL'];
const PEERS = peersAsOf([...new Set([...ALL, ...D.peers.table])], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const rnd1 = v => Math.round(v * 10) / 10;
const derate = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].pe / MED5[s] - 1) * 100)])), derateEv = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].evEbitda / MED5EV[s] - 1) * 100)]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s])), alcoCalc = medI(ALCO.map(s => derate[s])), alcoEv = medI(ALCO.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factor.pe, SET_FACTOR_EV = D.peers.factor.ev;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05 || Math.abs(alcoCalc - D.peers.factor.alcoPe) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% / alcobev ${alcoCalc.toFixed(2)}% differs from the settled values`);
const shortName = s => ({ UNITDSPR: 'United Spirits', UBL: 'United Breweries', RADICO: 'Radico Khaitan', ABDL: 'Allied Blenders', TI: 'Tilaknagar', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', VBL: 'Varun Beverages' }[s] || s);
// 6) Street, rating
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const br = n => ST.find(s => s.broker.startsWith(n)), mosl = br('Motilal'), eqr = br('Equirus');
const jun28 = F.eps[1] * 0.75 + F.eps[2] * 0.25;
const epsOn = on => /Jun-28/.test(on) ? jun28 : /Mar-28|FY28/.test(on) ? F.eps[1] : null;
const atOurs = s => { const x = parseFloat(s.multiple), e = s.on && epsOn(s.on); return x && e ? Math.round(x * e / 10) * 10 : null; };
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const pre = X.pre, epsCagrFwd = cagr(pre[2026], F.eps[2], 3);
const SRC = 'United Breweries results, presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, M, X, F, V, A, AS, AS0, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, pc2, cagr, shortDate, medI, b, YRS, ix, price, SHARES, mcap, BM, mv, SA, SQ, sq, FY26, FY25, Q1,
  LINES, prem0, main0, OI, OI_REC, depYield26, IB, ND26, ndEnd, MULT, EVM, HB, epsSep, ebitdaSep, val, peFY27, peFY28, peSep28, fwdNowVsMed, evNow, FM,
  SET, ALCO, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName,
  rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, br, mosl, eqr, jun28, atOurs, divYield, fcfYield, pre, epsCagrFwd, SRC };

if (require.main === module) {
  console.log('lines', LINES.map(r => `${r.y} prem ${n0(r.prem)} (${n1(r.premShare)}%) main ${n0(r.main)} g ${n1(r.mainG)}%`).join(' | '));
  console.log('OI', OI.map(n0), 'model', F.otherIncome, 'depYield26', n1(depYield26), '| interest', IB.map(r => `${n0(r.gross)}:${r.interest}`), 'model', F.interest, '| ND end', ndEnd.map(n0));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'epsSep', JSON.stringify(epsSep), 'ev', n0(mv('ev').value), 'dcf', n0(mv('dcf').value), 'buy<', buyBelow, 'sell>', sellAbove);
  console.log('pe FY27/28/sep', n1(peFY27), n1(peFY28), n1(peSep28), 'vs med', n1(fwdNowVsMed), 'evNow', n1(evNow), 'FM house', FM.median, FM.medianAll, FM.troughYears);
  console.log('factor calc', sectorCalc.toFixed(2), sectorEv.toFixed(2), 'alco', alcoCalc.toFixed(2), alcoEv.toFixed(2), 'own scr', derate.UBL, derateEv.UBL, 'diff', FACTOR_DIFF);
  console.log('street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker}:${atOurs(s)}`).join(' '), 'jun28', n1(jun28), 'div yld', n1(divYield), 'fcf yld', n1(fcfYield), 'cagr', n1(epsCagrFwd));
}
