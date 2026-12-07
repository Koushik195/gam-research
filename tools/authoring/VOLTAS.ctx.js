// Voltas initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the segment
// build, and derives the P/E and EV/EBITDA multiples once (PLAYBOOK §4 and §7c). As of 30-Sep-2026 (Q1FY27 basis).
//
// APPLIANCES AND ELECTRICALS PEER SET: as set in LGEINDIA.ctx.js (first report in the sub-sector). Used for the sector move:
//   HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB. Excluded: CROMPTON (Q4FY26 net loss, no meaningful trailing P/E); VOLTAS is the
//   company itself; LGEINDIA (listed Oct-2025, no five-year median) is a sensitivity row only. Move = median of the four
//   peers' trailing P/E at the 30-Sep-2026 close vs their own five-year medians (Oct-2021 to Sep-2026, Screener 'Price to
//   Earning'). Sensitivity rows: with CROMPTON; without WHIRLPOOL (its P/E rose because profit fell).
//
// OWN MULTIPLE (trough rule applied carefully, as asked): one-year-forward P/E since Apr-2021, every 5th weekly close (as the
//   house forwardSeries), trough years left out (forward EPS a loss or below half the best of the previous three years).
//   Base = EPS BEFORE exceptional items (batch practice A18 / BRITANNIA / DABUR: material exceptional items are added back;
//   forecasts carry none). FY23's Rs243.8 cr provision on two terminated overseas contracts took reported EPS from Rs11.45 to
//   Rs4.08 (no tax credit; AR FY24). Before it, FY23 is NOT a trough year (Rs11.45 > half of FY21's Rs15.87), so the
//   Apr-2021 to Mar-2022 weeks (forward = FY23) stay in; FY24 (Rs7.62) and FY26 (Rs11.91 < half of FY25's Rs25.43) are troughs
//   either way. Sensitivity rows: the house forwardMedian on reported EPS (FY23 also a trough), the FY23 add-back after
//   Screener's tax figure (FY23 a trough), all years, and the window since Apr-2023 (after the 2021-22 consumer-durables peak).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VOLTAS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VOLTAS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'VOLTAS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), sa = fy => SA.find(r => r.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Segment build: Σ segment EBIT - unallocated = model EBITDA; unallocated = OI - dep - JV share - unallocable net income
const segKeys = ['ucp', 'emps', 'eps', 'oth'], SEG = F.seg;
const segTot = F.years.map((_, i) => segKeys.reduce((t, k) => t + SEG[k].adjEbitda[i], 0));
F.years.forEach((y, i) => {
  if (Math.abs(segKeys.reduce((t, k) => t + SEG[k].revenue[i], 0) - F.sales[i]) > 1) throw new Error(`VOLTAS segment revenue ${y}`);
  if (Math.abs(segTot[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`VOLTAS EBITDA build ${y}`);
  const un = F.otherIncome[i] - F.dep[i] - AJ.jvShare[i] - AJ.unallocNet[i];
  if (Math.abs(un - AS.unallocated[i]) > 0.6) throw new Error(`VOLTAS reconciling line ${y}: run node tools/authoring/VOLTAS.val.js`);
  const pbtCo = segTot[i] + AJ.unallocNet[i] + AJ.jvShare[i] - AS.interest[i];
  if (Math.abs(pbtCo - F.pbt[i]) > 1) throw new Error(`VOLTAS PBT ${y}: ${pbtCo} vs ${F.pbt[i]}`);
});
const segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const pbtExJv = F.years.map((_, i) => F.pbt[i] - AJ.jvShare[i]);
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);

// 2) Forward P/E history since Apr-2021 (every 5th weekly close, as forwardSeries)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('VOLTAS', M); // house function, reported EPS
const epsRep = {}, pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (epsRep[2000 + +y.slice(2, 4)] = F.eps[i]));
const epsUnd = { ...epsRep }; Object.entries(C.underlyingEps).forEach(([k, v]) => { if (/^FY\d\d$/.test(k)) epsUnd[2000 + +k.slice(2)] = v; });
const epsScrTax = { ...epsUnd, 2023: (135.0 + 108) / 33.09 }; // FY23 add-back after Screener's tax figure (sensitivity)
const trough = (by, fy) => { const pk = Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null)); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const series = (by, from = '2021-04-01', drop = true) => weekly.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10, fyOf(d)]).filter(x => x[1] > 0 && (!drop || !trough(by, x[2])));
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HS = series(epsUnd), HB = stat(HS); // base
const HR = stat(series(epsRep)), HT = stat(series(epsScrTax)), HALL = stat(series(epsRep, '2021-04-01', false)), H23 = stat(series(epsUnd, '2023-04-01'));
const troughU = [...new Set(series(epsUnd, '2021-04-01', false).filter(x => trough(epsUnd, x[2])).map(x => 'FY' + String(x[2]).slice(2)))];
const byFy = {}; HS.forEach(([, v, fy]) => (byFy[fy] ||= []).push(v));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own five-year medians, excluding VOLTAS
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf(['VOLTAS', ...PEER_SYMS, 'LGEINDIA'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = sym => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const v = (X.charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const MED5 = Object.fromEntries(['VOLTAS', ...PEER_SYMS].map(s => [s, med5(s)]));
const derate = Object.fromEntries(['VOLTAS', ...PEER_SYMS].map(s => [s, P[s]?.pe > 0 && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sectorDr = medOf(USED.map(s => derate[s]));
const sens = { exWhirl: medOf(USED.filter(s => s !== 'WHIRLPOOL').map(s => derate[s])) };
const k = 1 + sectorDr / 100;
const shortName = s => ({ VOLTAS: 'Voltas', HAVELLS: 'Havells India', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India', LGEINDIA: 'LG Electronics India' }[s] || s);

// 4) Multiples (derived, nearest half-turn): base = own median x sector move; bull = no move; bear = own 25th percentile x move
const MULT = { base: half(HB.med * k), bull: half(HB.med), bear: half(HB.p25 * k) };
const ALT = { reported: half(HR.med * k), scrTax: half(HT.med * k), all: half(HALL.med * k), since23: half(H23.med * k), exWhirl: half(HB.med * (1 + sens.exWhirl / 100)) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
// EV/EBITDA cross-check, built like the P/E: one-year-forward EV/EBITDA since Apr-2021 (EV = price x 33.09 cr shares less
// cash + investments - borrowings at the last March; EBITDA on Screener's basis, i.e. after the JV loss, of the next full
// year; our estimates for FY27-28E), same weekly sampling and the SAME forward years left out as on the P/E (FY24, FY26: the
// EBITDA test alone keeps them because the JV loss is in EBITDA and FY26 EBITDA was 52% of FY25), x the same sector move. Screener's
// trailing EV/EBITDA chart is shown only: trailing EBITDA collapsed in FY23-FY24 and FY26, which balloons it.
const ebitdaFy = {}, treasFy = {}; A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaFy[y] = A.ebitda[i]; treasFy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((y, i) => (ebitdaFy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const lastMar = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() : dt.getFullYear() - 1; };
const evSeries = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round((p * shares - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)] * 10) / 10, fyOf(d)]).filter(x => x[1] > 0 && !trough(epsUnd, x[2]));
const evHist = evSeries.map(x => x[1]), evMed = pct(evHist, 0.5), evP25 = pct(evHist, 0.25);
const evMedAll = pct((S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0).map(x => x[1]), 0.5);
const evTroughs = troughU, evEbitdaOnly = [...new Set(weekly.filter(([d]) => d >= '2021-04-01').map(([d]) => fyOf(d)).filter(fy => trough(ebitdaFy, fy)).map(fy => 'FY' + String(fy).slice(2)))];
const evByFy = {}; weekly.filter(([d]) => d >= '2021-04-01').forEach(([d, p]) => (evByFy[fyOf(d)] ||= []).push((p * shares - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)]));
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda);
const evMULT = { base: half(evMed * k), bull: half(evMed), bear: half(evP25 * k) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;

// Street as it stood on 30-Sep-2026 (latest note per broker)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, pct, medOf, SA, SQ, QL, sa, b, price, shares, mcap, sep, Q1, FY26,
  SEG, segKeys, segTot, segM, pbtExJv, ttmOI, treas0, fyOf, FM, epsRep, epsUnd, HS, HB, HR, HT, HALL, H23, troughU, byFy, fwdNow, sepNow, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, derate, sectorDr, sens, k, shortName,
  MULT, ALT, epsSep, evMed, evP25, evMedAll, evHist, evSeries, evTroughs, evByFy, evMULT, ttmEbitda, ebitdaSep28, BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, ST, latest, medTp, hi52, lo52 };

if (require.main === module) {
  console.log('segM', segKeys.map(k2 => k2 + ' ' + segM(k2).map(n1).join('/')).join(' | '), 'treas0', n0(treas0), 'ttmOI', ttmOI, 'pbtExJv', pbtExJv.map(n0));
  console.log('base', HB, 'troughU', troughU, '| house', FM.median, FM.troughYears, 'mine-rep', HR, '| scrTax', HT.med, '| all', HALL.med, '| since23', H23.med);
  console.log('byFy', Object.entries(byFy).map(([f, v]) => `${f}:${medOf(v).toFixed(1)}(${v.length})`).join(' '), 'fwdNow', n1(fwdNow), 'sepNow', n1(sepNow), 'trail', n1(trailPe));
  console.log('derate', Object.entries(derate).map(([s, v]) => `${s} ${P[s]?.pe}/${MED5[s]?.toFixed(1)} ${v?.toFixed(1)}`).join(', '), '| sector', sectorDr.toFixed(2), 'exWhirl', sens.exWhirl.toFixed(2), 'LGE pe', P.LGEINDIA?.pe);
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, evMedAll, evHist.length, evTroughs, evMULT, 'ebitdaSep28', n0(ebitdaSep28), 'epsSep', epsSep);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'hi/lo', hi52, lo52);
}
