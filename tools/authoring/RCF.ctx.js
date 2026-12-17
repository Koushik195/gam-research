// RCF initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: own forward P/E (forwardMedian, trough years left out),
// forward EV/EBITDA on the engine's net-debt basis, the fertiliser peers' move against their five-year medians,
// and the post-re-rating window as a sensitivity. Written as of 30-Sep-2026 (Q1FY27 basis).
// Peer set = the seven-name fertiliser set of the published Chambal / Paradeep reports, RCF itself taken out:
// CHAMBLFERT, COROMANDEL, PARADEEP, DEEPAKFERT, GSFC, GNFC, NFL. FACT is not in it (P/E above 3,000x).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RCF', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RCF.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RCF', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${n1(Math.abs(v))}%`;
const SRC = 'RCF annual reports and results filings; GAM Research';
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), FYS = SA.map(a => a.fy);
const ann = fy => SA.find(a => a.fy === fy);
const A26 = ann('FY26'), A25 = ann('FY25'), A24 = ann('FY24'), A23 = ann('FY23'), A22 = ann('FY22'), A21 = ann('FY21');
const Q1 = C.q1fy27, BS = C.balanceSheetMar26, b = A.labels.length - 1;
const ix = fy => A.labels.indexOf(fy);
const price = M.price.last, sh = F.shares, sharesActual = C.profile.shares / 1e7, mcap = price * sharesActual;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const yi = y => F.years.indexOf(y);
const sep28 = arr => (arr[1] + arr[2]) / 2;
const medOf = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const netDebt26 = A.borrowings[b] - A.cash[b] - A.investments[b]; // engine basis: Talcher stake (in investments) counted at book
const netDebtExTfl26 = BS.borrowings - BS.cash - BS.otherBank; // company basis: borrowings less cash and bank
const ndF = F.treasury.map(t => -t), ndSep28 = sep28(ndF);
const ttm = A.ttm, ttmEps = ttm.eps, peTtmReported = price / ttmEps;
const bvps26 = A.netWorth[b] / sharesActual, pbNow = price / bvps26;

// Own one-year-forward P/E since Apr-2021 (house rule) and context statistics
const FM = forwardMedian('RCF', M);
const fwdPe = forwardSeries('RCF', M, 'eps');
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwd21 = fwdPe.filter(x => x[0] >= '2021-04-01');
const fyList = [...new Set(fwd21.map(x => fyOf(x[0])))];
const peByFy = Object.fromEntries(fyList.map(fy => [`FY${String(fy).slice(2)}`, medOf(fwd21.filter(x => fyOf(x[0]) === fy).map(x => x[1]))]));
const fwdNow = price / F.eps[1];
// How the kept dates split: the FY23-forward dates (Apr-21 to Mar-22, boom EPS ahead) and the FY27-forward dates
// (Apr-25 to Mar-26). The median sits where the two groups meet, so we show what each group and each variant gives.
const keptFy = fy => FM.series.filter(x => fyOf(x[0]) === fy).map(x => x[1]);
const kept23 = keptFy(2023), kept27 = keptFy(2027), pts28 = fwd21.filter(x => fyOf(x[0]) === 2028).map(x => x[1]);
const medWith28 = medOf([...FM.series.map(x => x[1]), ...pts28]); // if FY28E were not a trough year
const medEx23 = medOf(FM.series.filter(x => fyOf(x[0]) !== 2023).map(x => x[1])); // without the pre-boom dates
const troughLine = 0.5 * Math.max(A.eps[b - 1], A.eps[b], F.eps[0]); // FY28E is a trough year if its EPS is below this
// Post-re-rating window (sensitivity only): dates from 1-Apr-2023, trough years still left out
const BREAK = '2023-04-01';
const FMB = forwardMedian('RCF', M, { from: BREAK });

// Own forward EV/EBITDA since Apr-2021: EV = market value + borrowings - cash - investments (engine basis)
const eb = {}; A.labels.forEach((l, i) => (eb[2000 + +l.slice(2)] = A.ebitda[i])); F.years.forEach((y, i) => (eb[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const nd = {}; A.labels.forEach((l, i) => { nd[2000 + +l.slice(2)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
const bsYr = d => { const dt = new Date(d); return dt.getMonth() >= 5 ? dt.getFullYear() : dt.getFullYear() - 1; };
const troughEv = fy => { const pk = Math.max(...[eb[fy - 1], eb[fy - 2], eb[fy - 3]].filter(v => v != null)); return !(eb[fy] > 0) || eb[fy] < 0.5 * pk; };
const evAll = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d < ASOF).map(([d, px]) => [d, Math.round((px * sharesActual + nd[bsYr(d)]) / eb[fyOf(d)] * 10) / 10, fyOf(d)]);
evAll.push([ASOF, Math.round((mcap + nd[2026]) / eb[2028] * 10) / 10, 2028]);
const evKept = evAll.filter(x => !troughEv(x[2]));
const evMed = medOf(evKept.map(x => x[1])), evMedAll = medOf(evAll.map(x => x[1]));
const evTroughYears = [...new Set(evAll.filter(x => troughEv(x[2])).map(x => `FY${String(x[2]).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evAll.map(x => x[2]))].map(fy => [`FY${String(fy).slice(2)}`, medOf(evAll.filter(x => x[2] === fy).map(x => x[1]))]));
const evNow = evAll[evAll.length - 1][1];

// Peers at the 30-Sep-2026 close vs their own five-year medians (same arithmetic as tools/authoring/sector-factor.js)
const FERT = D.peers.set, PEER_SYMS = ['RCF', ...FERT];
const PEERS = Object.fromEntries(peersAsOf(PEER_SYMS, ASOF).map(p => [p.symbol, p]));
const medWin = (sym, key, field, from) => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return medOf((X.charts?.[key]?.[field] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1])); };
const WIN5 = '2021-09-30';
for (const s of PEER_SYMS) { const p = PEERS[s]; p.pe5 = medWin(s, 'pe', 'Price to Earning', WIN5); p.ev5 = medWin(s, 'evEbitda', 'EV Multiple', WIN5); p.peVs = (p.pe / p.pe5 - 1) * 100; p.evVs = (p.evEbitda / p.ev5 - 1) * 100;
  p.peB = medWin(s, 'pe', 'Price to Earning', BREAK); p.peVsB = (p.pe / p.peB - 1) * 100; }
const sectorDrPe = medOf(FERT.map(s => PEERS[s].peVs)), sectorDrEv = medOf(FERT.map(s => PEERS[s].evVs));
const sectorDrPeExNfl = medOf(FERT.filter(s => s !== 'NFL').map(s => PEERS[s].peVs));
const sectorDrPeB = medOf(FERT.map(s => PEERS[s].peVsB));
const derivedPe = FM.median * (1 + sectorDrPe / 100), derivedEv = evMed * (1 + sectorDrEv / 100);
const derivedPeB = FMB.median * (1 + sectorDrPeB / 100), derivedPeExNfl = FM.median * (1 + sectorDrPeExNfl / 100);
const half = v => Math.round(v * 2) / 2;
if (Math.abs(half(derivedPe) - peMult) > 0.01) console.warn(`RCF.ctx: derived P/E ${n2(derivedPe)}x rounds to ${half(derivedPe)}x but assumptions use ${peMult}x`);
if (Math.abs(half(derivedEv) - evMult) > 0.01) console.warn(`RCF.ctx: derived EV/EBITDA ${n2(derivedEv)}x rounds to ${half(derivedEv)}x but assumptions use ${evMult}x`);
const SHORT = { RCF: 'RCF', CHAMBLFERT: 'Chambal Fertilisers', COROMANDEL: 'Coromandel', PARADEEP: 'Paradeep Phosphates', DEEPAKFERT: 'Deepak Fertilisers', GSFC: 'GSFC', GNFC: 'GNFC', NFL: 'National Fertilizers' };
const shortName = s => SHORT[s] || s;

// Rating from the house rule; unrounded target and what the price would be at other multiples
const rating = ratingFor(V.upside);
const tpRaw = epsSep28 * peMult, upRaw = (tpRaw / price - 1) * 100;
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const tpAt = x => epsSep28 * x;
const epsCagr = (Math.pow(epsSep28 / A.eps[b], 1 / 2.5) - 1) * 100;
const impliedPe = price / epsSep28;
const icPt = F.seg.ic.revenue[1] * 0.01 * (1 - AS.taxRate[1] / 100) / sh, fertPt = F.seg.fert.revenue[1] * 0.01 * (1 - AS.taxRate[1] / 100) / sh;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, SA, SQ, QL, FYS, ann, A26, A25, A24, A23, A22, A21, Q1, BS, b, ix,
  price, sh, sharesActual, mcap, BM, mv, epsSep28, peMult, evMult, ebitdaSep28, yi, sep28, medOf, netDebt26, netDebtExTfl26, ndF, ndSep28, ttm, ttmEps, peTtmReported, bvps26, pbNow,
  FM, fwdPe, fwd21, peByFy, fwdNow, kept23, kept27, pts28, medWith28, medEx23, troughLine, fyOf, BREAK, FMB, evAll, evKept, evMed, evMedAll, evTroughYears, evByFy, evNow,
  FERT, PEER_SYMS, PEERS, sectorDrPe, sectorDrEv, sectorDrPeExNfl, sectorDrPeB, derivedPe, derivedEv, derivedPeB, derivedPeExNfl, half, shortName,
  rating, tpRaw, upRaw, buyBelow, sellAbove, ruleText, tpAt, epsCagr, impliedPe, icPt, fertPt };

if (require.main === module) {
  console.log('TP', V.tp, n1(V.upside), rating, '| raw', n2(tpRaw), n1(upRaw), '| bull', SC.bull.tp, 'bear', SC.bear.tp, '| EPS', F.eps.map(n2).join(' '), 'Sep28', n2(epsSep28), 'EBITDA Sep28', n0(ebitdaSep28));
  console.log('fwd P/E median', FM.median, 'all', FM.medianAll, 'trough', FM.troughYears, 'byFy', JSON.stringify(Object.fromEntries(Object.entries(peByFy).map(([k, v]) => [k, +n1(v)]))), 'now', n1(fwdNow), '| post-break', FMB.median, FMB.medianAll, FMB.troughYears);
  console.log('kept23', kept23.length, n1(medOf(kept23)), Math.max(...kept23), 'kept27', kept27.length, n1(medOf(kept27)), Math.min(...kept27), 'pts28', pts28.length, 'medWith28', medWith28, 'medEx23', medEx23, 'troughLine', n2(troughLine));
  console.log('sector P/E', n2(sectorDrPe), 'exNFL', n2(sectorDrPeExNfl), 'post-break', n2(sectorDrPeB), '| EV', n2(sectorDrEv), '| derived P/E', n2(derivedPe), 'B', n2(derivedPeB), 'exNFL', n2(derivedPeExNfl));
  console.log('fwd EV/EBITDA med', evMed, 'all', evMedAll, 'trough', evTroughYears, JSON.stringify(evByFy), 'now', evNow, 'derived', n2(derivedEv), '| netDebt26', n0(netDebt26), 'exTfl', n0(netDebtExTfl26), 'ndSep28', n0(ndSep28));
  PEER_SYMS.forEach(s => { const p = PEERS[s]; console.log(s, p.pe, n1(p.pe5), n1(p.peVs), '|', p.evEbitda, n1(p.ev5), n1(p.evVs), '| B', n1(p.peB), n1(p.peVsB), '| pb', p.pb, 'mcap', p.mcap); });
  console.log('mcap', n0(mcap), 'ttm', JSON.stringify(ttm), 'pe ttm rep', n1(peTtmReported), 'bvps', n1(bvps26), 'pb', n2(pbNow), 'buy<', buyBelow, 'sell>', sellAbove);
}
