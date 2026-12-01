// Varun Beverages initiation: shared context for the Part B files (research.js, part2-7). Loads the research JSONs, the built
// model and VBL.mult.js (own forward multiples, CY year mapping), checks the India/International build against the engine,
// and computes peers, street and rating once. As of 30-Sep-2026; results basis Q2CY26 (Apr-Jun 2026).
// VBL reports January-December: the engine labels actual years Dec21...Dec25 and quarters in Indian-FY terms (Jun-2026 =
// "Q1FY27"); report text and our own exhibits use CY21...CY25 and VBL's own quarter names (Q2CY26).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VBL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VBL.json'), 'utf8'));
const X = require('./VBL.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const cy = l => String(l).replace(/^Dec(\d\d)$/, 'CY$1');
const L = M.fin.labels.map(cy), nA = M.fin.nActual, b = A.labels.length - 1, YRS = F.years;
const fin = (k, from = 'CY19') => { const i0 = L.indexOf(from); return { x: L.slice(i0), v: M.fin[k].slice(i0) }; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), Q2 = C.q2cy26, H1 = Q2.h1, Y25 = C.cy25;
const price = M.price.last, shares = F.shares, mcap = price * shares;

// 1) India/International build = engine volume and revenue (assumptions.businessLines)
const BLD = (() => { const out = []; const st = {};
  for (const k of ['india', 'intl']) { const s = AS.businessLines[k]; st[k] = { v: s.baseVolumeMn, r: s.baseRevenue / s.baseVolumeMn * 10 }; }
  YRS.forEach((y, i) => { const row = { y };
    for (const k of ['india', 'intl']) { const s = AS.businessLines[k]; st[k].v *= 1 + s.volumeGrowth[i] / 100; st[k].r *= 1 + s.realisationGrowth[i] / 100; row[k] = { vol: st[k].v, real: st[k].r, rev: st[k].v * st[k].r / 10 }; }
    row.vol = row.india.vol + row.intl.vol; row.rev = row.india.rev + row.intl.rev;
    if (Math.abs(row.rev - F.sales[i]) > 3) throw new Error(`VBL business-line revenue ${y}: ${row.rev.toFixed(0)} vs model ${F.sales[i]}`);
    if (Math.abs(row.vol * 1e6 - F.volume[i]) > 0.3e6) throw new Error(`VBL business-line volume ${y}`);
    out.push(row); });
  return out; })();
const real = (rev, vol) => rev / vol * 10;
// 2) Other income build reconciles to assumptions (CY26E: H1 actual + H2 treasury + misc - associates)
const OB = AS.otherIncomeBuild, ob26 = OB['CY26E'];
if (Math.abs(ob26.h1Actual + ob26.h2IndiaSurplus + ob26.h2Misc + ob26.associates - AS.otherIncome[0]) > 0.6) throw new Error('VBL other income build CY26E');
const Y25oi = OB.CY25; if (Math.abs(Y25oi.treasury + Y25oi.otherInterest + Y25oi.misc + Y25oi.forex - Y25oi.total) > 0.2) throw new Error('VBL CY25 other income parts');
const h2 = (k, a) => a - (H1[k] ?? 0); // H2CY26E implied by our CY26E and reported H1
const H2E = { rev: F.sales[0] - H1.netRevenue, ebitda: F.ebitda[0] - H1.ebitda, eps: F.eps[0] - H1.patOwners / shares };
const H2A = { rev: 4896.65 + 4204.4, ebitda: 1147.38 + 639.3, epsOwners: (739.6 + 252) / 338.1 }; // H2CY25 as reported

// 3) Peers at the 30-Sep-2026 close; move vs each one's five-year median trailing P/E (same method as sector-factor.js)
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const medOf = X.medOf;
const med5 = (s, ch, key) => { const v = (scr(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= '2021-09-30' && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const PEER_SYMS = D.peers.table, PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const MOVE = Object.fromEntries(PEER_SYMS.map(s => { const m = med5(s, 'pe', 'Price to Earning'); return [s, P[s].pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const shortName = s => ({ VBL: 'Varun Beverages', HINDUNILVR: 'Hindustan Unilever', NESTLEIND: 'Nestle India', BRITANNIA: 'Britannia', TATACONSUM: 'Tata Consumer', DABUR: 'Dabur', MARICO: 'Marico', UNITDSPR: 'United Spirits', UBL: 'United Breweries', RADICO: 'Radico Khaitan', ITC: 'ITC', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India' }[s] || s);
// VBL's own row (asof-peers only reads March years)
P.VBL = { ...P.VBL, mcapCr: Math.round(price * 338.23), fy: 'CY25', revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = 1/4 CY27E + 3/4 CY28E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).filter(Boolean), medTp = medOf(tps);
const PE_BROKERS = ST.filter(s => s.method === 'P/E'), nBuy = ST.filter(s => /Buy|Overweight|Accumulate/i.test(s.rating)).length;
const mosl = ST.find(s => /Motilal/.test(s.broker)), emkay = ST.find(s => /Emkay/.test(s.broker)), kotak = ST.find(s => /Kotak/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 4], 1 / 4) - 1) * 100; // CY21-25
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // CY25-28E
const netDebt25 = A.borrowings[b] - A.cash[b] - A.investments[b];

module.exports = { ROOT, RD, C, D, SG, M, X, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, cy, L, nA, b, YRS, fin, SA, SQ, sa, Q2, H1, Y25, price, shares, mcap,
  BLD, real, OB, H2E, H2A, PEER_SYMS, PEERS, P, MOVE, shortName, BM, mv, sep, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow,
  rating, buyBelow, sellAbove, ST, medTp, PE_BROKERS, nBuy, mosl, emkay, kotak, epsCagrHist, epsCagrFwd, netDebt25, medOf };

if (require.main === module) {
  console.log('build', BLD.map(r => [r.y, n1(r.india.vol), n1(r.india.real), n0(r.india.rev), n1(r.intl.vol), n1(r.intl.real), n0(r.intl.rev), n0(r.rev)].join(' ')).join(' | '));
  console.log('H2E', JSON.stringify(H2E), 'H2A', JSON.stringify(H2A));
  console.log('move', JSON.stringify(Object.fromEntries(Object.entries(MOVE).map(([k, v]) => [k, v && +v.toFixed(1)]))));
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps, 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street median', medTp, 'n', tps.length, 'nBuy', nBuy, 'fwdNow', n1(fwdNow), 'peSepNow', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'dcf', V.intrinsicTp, n1(V.ke));
}
