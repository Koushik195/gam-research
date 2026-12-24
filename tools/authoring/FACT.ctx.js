// FACT initiation: shared context for the Part B files (research.js, part2-5). Loads the research JSONs and the
// built model and computes the valuation inputs once: own forward P/E (forwardMedian, trough years left out), own
// forward EV/EBITDA, the fertiliser peers' move against their five-year medians, and the "what you would have to
// believe" sensitivities (Government loan restructured, land at the 2019 sale price). As of 30-Sep-2026 (Q1FY27).
// PEER SET: the eight-name fertiliser set of the published Chambal / Paradeep / RCF reports (RCF.ctx.js set plus RCF):
// CHAMBLFERT, COROMANDEL, PARADEEP, DEEPAKFERT, GSFC, GNFC, NFL, RCF. FACT is outside that set (RCF excluded it as
// distorted), so all eight are used, as for a name outside the pharma set. None excluded (no loss year, no P/E > 100x).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FACT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FACT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FACT', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${n1(Math.abs(v))}%`;
const SA = SG.annual, ann = fy => SA.find(a => a.fy === fy);
const A26 = ann('FY26'), A25 = ann('FY25'), A24 = ann('FY24'), A23 = ann('FY23'), A22 = ann('FY22');
const Q1 = C.q1fy27, BS = C.balanceSheetMar26, GOI = C.goiLoan, b = A.labels.length - 1, ix = fy => A.labels.indexOf(fy);
const price = M.price.last, sh = F.shares, sharesActual = C.profile.shares / 1e7, mcap = M.meta.marketCap; // engine market value at the 30-Sep close (same figure as the cover)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const sep28 = arr => (arr[1] + arr[2]) / 2;
const medOf = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const netDebt26 = A.borrowings[b] - A.cash[b] - (A.investments[b] || 0);
const netDebtCo26 = BS.borrowings - BS.cash - BS.otherBank;
const ndSep28 = sep28(F.treasury.map(t => -t));
const ttmEps = A.ttm.eps, bvps26 = BS.equity / sharesActual, pbNow = price / bvps26;
const segSum = a => a.fertRev + a.petroRev + a.othRev;

// Own one-year-forward P/E since Apr-2021 (house rule). Loss years (FY26, FY27E forward) have no P/E and drop out.
const FM = forwardMedian('FACT', M);
const fwdPe = forwardSeries('FACT', M, 'eps').filter(x => x[0] >= '2016-04-01');
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const keptFy = fy => FM.series.filter(x => fyOf(x[0]) === fy).map(x => x[1]);
const kept23 = keptFy(2023), kept28 = keptFy(2028);
const fwdNow = price / F.eps[1];

// Own forward EV/EBITDA since Apr-2021 (EV = market value + borrowings - cash - investments), loss/trough years out
const eb = {}; A.labels.forEach((l, i) => (eb[2000 + +l.slice(2)] = A.ebitda[i])); F.years.forEach((y, i) => (eb[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const nd = {}; A.labels.forEach((l, i) => { nd[2000 + +l.slice(2)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
const bsYr = d => { const dt = new Date(d); return dt.getMonth() >= 5 ? dt.getFullYear() : dt.getFullYear() - 1; };
const troughEv = fy => { const pk = Math.max(...[eb[fy - 1], eb[fy - 2], eb[fy - 3]].filter(v => v != null)); return !(eb[fy] > 0) || eb[fy] < 0.5 * pk; };
const evAll = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d < ASOF).map(([d, px]) => [d, Math.round((px * sharesActual + nd[bsYr(d)]) / eb[fyOf(d)] * 10) / 10, fyOf(d)]).filter(x => Number.isFinite(x[1]));
evAll.push([ASOF, Math.round((mcap + nd[2026]) / eb[2028] * 10) / 10, 2028]);
const evKept = evAll.filter(x => !troughEv(x[2])), evMed = medOf(evKept.map(x => x[1])), evMedAll = medOf(evAll.filter(x => x[1] > 0).map(x => x[1]));
const evTroughYears = [...new Set(evAll.filter(x => troughEv(x[2])).map(x => `FY${String(x[2]).slice(2)}`))];
const evNow = evAll[evAll.length - 1][1];

// Fertiliser peers at the 30-Sep-2026 close vs their own five-year medians (sector-factor.js arithmetic)
const FERT = D.peers.set, PEER_SYMS = ['FACT', ...FERT];
const PEERS = Object.fromEntries(peersAsOf(PEER_SYMS, ASOF).map(p => [p.symbol, p]));
const medWin = (sym, key, field, from) => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return medOf((X.charts?.[key]?.[field] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1])); };
const WIN5 = '2021-09-30';
for (const s of PEER_SYMS) { const p = PEERS[s]; p.pe5 = medWin(s, 'pe', 'Price to Earning', WIN5); p.ev5 = medWin(s, 'evEbitda', 'EV Multiple', WIN5); p.peVs = (p.pe / p.pe5 - 1) * 100; p.evVs = (p.evEbitda / p.ev5 - 1) * 100; }
const sectorDrPe = medOf(FERT.map(s => PEERS[s].peVs)), sectorDrEv = medOf(FERT.map(s => PEERS[s].evVs));
const PSU = ['RCF', 'NFL', 'GSFC', 'GNFC'], sectorDrPePsu = medOf(PSU.map(s => PEERS[s].peVs));
const derivedPe = FM.median * (1 + sectorDrPe / 100), derivedEv = evMed * (1 + sectorDrEv / 100), derivedPePsu = FM.median * (1 + sectorDrPePsu / 100);
const half = v => Math.round(v * 2) / 2;
if (Math.abs(half(derivedPe) - peMult) > 0.01) console.warn(`FACT.ctx: derived P/E ${n2(derivedPe)}x rounds to ${half(derivedPe)}x but assumptions use ${peMult}x`);
if (Math.abs(half(derivedEv) - evMult) > 0.01) console.warn(`FACT.ctx: derived EV/EBITDA ${n2(derivedEv)}x rounds to ${half(derivedEv)}x but assumptions use ${evMult}x`);
const SHORT = { FACT: 'FACT', RCF: 'RCF', CHAMBLFERT: 'Chambal Fertilisers', COROMANDEL: 'Coromandel', PARADEEP: 'Paradeep Phosphates', DEEPAKFERT: 'Deepak Fertilisers', GSFC: 'GSFC', GNFC: 'GNFC', NFL: 'National Fertilizers' };
const shortName = s => SHORT[s] || s;

// Rating and target
const rating = ratingFor(V.upside);
const tpRaw = epsSep28 * peMult, upRaw = (tpRaw / price - 1) * 100;
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const tpAt = x => epsSep28 * x;
const impliedPe = price / epsSep28;

// "What you would have to believe": Government loan restructured (interest stops; ~Rs239 cr a year of finance
// cost goes) and the whole 1,499.73-acre land bank valued at the 2019 Kerala prices. Sensitivity only.
const goiInt = Math.round(GOI ? BS.goiLoan * 0.135 : 239); // 13.5% simple interest on Rs1,770.49 cr
const taxR = AS.taxRate[1] / 100;
const epsUpliftRestr = goiInt * (1 - taxR) / sh;
const epsRestr = epsSep28 + epsUpliftRestr;
const landAvg = 970 / 481.79, landTop = 2.4758, acres = C.profile.landAcres;
const landValAvg = acres * landAvg, landValTop = acres * landTop;
const landPs = v => v * (1 - 0.25) / sharesActual; // after 25% tax on the gain (book value of land ~Rs534 cr ignored: conservative-generous)
const bestCase = epsRestr * peMult + landPs(landValTop); // loan restructured at our multiple, plus all land at the 2019 top rate (write-off of accrued interest adds book, not earnings)
const holdPe = price * 0.95 / epsSep28;
const peAtFy24Margin = null;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SA, ann, A26, A25, A24, A23, A22, Q1, BS, GOI, b, ix,
  price, sh, sharesActual, mcap, BM, mv, epsSep28, peMult, evMult, ebitdaSep28, sep28, medOf, netDebt26, netDebtCo26, ndSep28, ttmEps, bvps26, pbNow, segSum,
  FM, fwdPe, fwdNow, kept23, kept28, fyOf, evAll, evKept, evMed, evMedAll, evTroughYears, evNow,
  FERT, PEER_SYMS, PEERS, sectorDrPe, sectorDrEv, PSU, sectorDrPePsu, derivedPe, derivedEv, derivedPePsu, half, shortName,
  rating, tpRaw, upRaw, buyBelow, sellAbove, ruleText, tpAt, impliedPe, goiInt, epsUpliftRestr, epsRestr, landAvg, landTop, acres, landValAvg, landValTop, landPs, bestCase, holdPe };

if (require.main === module) {
  console.log('TP', V.tp, n1(V.upside), rating, '| raw', n2(tpRaw), n1(upRaw), '| bull', SC.bull.tp, SC.bull.eps.map(n2).join('/'), 'bear', SC.bear.tp, SC.bear.eps.map(n2).join('/'), '| EPS', F.eps.map(n2).join(' '), 'Sep28', n2(epsSep28), 'EBITDA Sep28', n0(ebitdaSep28));
  console.log('fwd P/E median', FM.median, 'all', FM.medianAll, 'trough', FM.troughYears, 'kept23', kept23.length, n1(medOf(kept23)), 'kept28', kept28.length, n1(medOf(kept28) || 0), 'now', n1(fwdNow));
  console.log('sector P/E', n2(sectorDrPe), 'PSU', n2(sectorDrPePsu), '| EV', n2(sectorDrEv), '| derived P/E', n2(derivedPe), 'PSU', n2(derivedPePsu), '| fwd EV/EBITDA med', evMed, 'all', evMedAll, 'trough', evTroughYears, 'now', evNow, 'derived', n2(derivedEv));
  PEER_SYMS.forEach(s => { const p = PEERS[s]; console.log(s, p.pe, n1(p.pe5), n1(p.peVs), '|', p.evEbitda, n1(p.ev5), n1(p.evVs), 'mcap', p.mcapCr); });
  console.log('mcap', n0(mcap), 'nd26', n0(netDebt26), 'ndCo', n0(netDebtCo26), 'ndSep28', n0(ndSep28), 'bvps', n2(bvps26), 'pb', n1(pbNow), 'buy<', buyBelow, 'sell>', sellAbove, 'holdPe', n1(holdPe));
  console.log('restr int', goiInt, 'eps+', n2(epsUpliftRestr), 'epsRestr', n2(epsRestr), 'land avg/top', n0(landValAvg), n0(landValTop), 'per sh', n1(landPs(landValAvg)), n1(landPs(landValTop)), 'bestCase', n0(bestCase));
  console.log('seg sum FY26', n1(segSum(A26)), 'screener', A.sales[b], '| DCF', mv('dcf').value, 'EV', mv('ev').value);
}
