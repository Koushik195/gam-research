// Jyothy Labs initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). STANDALONE (no subsidiaries).
//
// PEER SET: the house FMCG set (PLAYBOOK 7c): HINDUNILVR, ITC, BRITANNIA, DABUR, MARICO, GODREJCP, COLPAL, TATACONSUM, EMAMILTD,
//   PGHH, GILLETTE. Jyothy Labs is outside the set, so all 11 are used: five-year factor P/E -28.3%, EV/EBITDA -27.9% (same
//   arithmetic as sector-factor.js, recomputed here and checked). NESTLEIND excluded by the playbook. Home-care sub-set (HUL,
//   Godrej Consumer, P&G Hygiene) = sensitivity row only.
// SCREENER: the consolidated page is stale (annual and quarterly tables stop at Mar-2025; TTM EPS frozen on 20-Aug-2025 at 9.97)
//   because the last subsidiary was sold and the company reports standalone only. screener.json is the standalone fetch: FY15-FY26,
//   quarters to Jun-2026 and a live EPS series (12-Aug-2026: 7.73 = sum of the last four reported quarters). Standalone and
//   consolidated EPS agree within Rs0.03 from FY23, the first forward year in the window, so the forward P/E needs no rebuild.
// TROUGH TEST: forward EPS FY23 6.52, FY24 10.07, FY25 10.11, FY26 9.07, FY27E ~6.6, FY28E ~9.5: none below half the prior
//   three-year peak (FY27E is 65% of 10.11), so no trough year and no turnaround.
// REGIME BREAK (1-Dec decision): the stock re-rated to 45-60x forward in FY25 and de-rated to ~20x; its own de-rating is larger
//   than the peers'. Published on the rule (since-Apr-2021 median x five-year factor); the last-12-month and since-Apr-2025
//   windows, each with the peers' move over the same window, are flagged sensitivity rows (HAVELLS / PGHH pattern).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JYOTHYLAB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JYOTHYLAB.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JYOTHYLAB', 'screener.json'), 'utf8'));
if (S.basis !== 'standalone') throw new Error('JYOTHYLAB: screener.json must be the standalone fetch');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', L12 = '2025-10-01', A25 = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, HK = C.henkel, TAX = C.taxNote;
if (A.labels[b] !== 'FY26' || Math.abs(shares - C.profile.shares) > 0.02) throw new Error(`JYOTHYLAB: model base ${A.labels[b]}, shares ${shares}`);

// 1) Segment build reproduces model revenue
const BL = AJ.businessLines, LINES = ['fabric', 'home', 'personal'], LBL = { fabric: 'Fabric Care', home: 'Home Care excl. Pril', personal: 'Personal Care excl. Fa', prilFa: 'Pril and Fa' };
const build = F.years.map((y, i) => { const r = { y };
  for (const l of LINES) r[l] = BL.base[l] * BL.growth[l].slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1);
  r.prilFa = BL.prilFa[i]; r.rev = LINES.reduce((s, l) => s + r[l], 0) + r.prilFa; r.core = r.rev - r.prilFa; return r; });
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`JYOTHYLAB build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const core26 = FY26.revenue - BL.base.prilFa, coreGrowth = build.map((r, i) => (r.core / (i ? build[i - 1].core : core26) - 1) * 100);
// 2) Other income = yield x opening net cash + recurring items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
if (Math.abs((A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - BS.treasury) > 3) throw new Error(`JYOTHYLAB treasury ${netCash26} vs company ${BS.treasury}`);
const openCash = F.years.map((_, i) => (i ? F.treasury[i - 1] : netCash26)), oiTreas = F.years.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
F.years.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`JYOTHYLAB other-income build ${y}: ${oiTreas[i] + AS.otherIncome[i]} vs ${F.otherIncome[i]}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 3) Own one-year-forward P/E since Apr-2021: house function (every 5th weekly close) = base; every weekly close = check
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF); if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdAll = weekly.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = fwdAll.filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FM = forwardMedian('JYOTHYLAB', M, { from: FROM }), HB = stat(FM.series, FROM); // house series (kept points)
if (FM.troughYears.length) throw new Error(`JYOTHYLAB trough years ${FM.troughYears}: revisit the derivation`);
const OWN = stat(fwd, FROM), OWN12 = stat(fwd, L12), OWN25 = stat(fwd, A25), byFY = fy => stat(fwdAll, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians (five-year base; same-window rows for the sensitivities)
const SET = D.peers.set, USED = D.peers.used, HC = D.peers.homeCare, EXCL = Object.keys(D.peers.excluded);
const ALLS = ['JYOTHYLAB', ...SET, 'NESTLEIND'];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[k[0]]?.[k[1]] || [];
const KPE = ['pe', 'Price to Earning'], KEV = ['evEbitda', 'EV Multiple'];
const medFrom = (sym, from, k = KPE) => { const v = ser(sym, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = (from, k = KPE, f = 'pe') => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, k); return [s, P[s]?.[f] > 0 && m ? (P[s][f] / m - 1) * 100 : null]; }));
const dr5 = mvFrom(FIVE), dr12 = mvFrom(L12), dr25 = mvFrom(A25), drEv = mvFrom(FIVE, KEV, 'evEbitda');
const med5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), k = 1 + sector / 100, sectorEv = qmed(USED.map(s => drEv[s])), kEv = 1 + sectorEv / 100;
if (Math.abs(sector + 28.3) > 0.06 || Math.abs(sectorEv + 27.9) > 0.06) throw new Error(`JYOTHYLAB sector factor ${sector.toFixed(2)} / ${sectorEv.toFixed(2)} != playbook -28.3 / -27.9`);
const subsets = { last12: qmed(USED.map(s => dr12[s])), a25: qmed(USED.map(s => dr25[s])), home: qmed(HC.map(s => dr5[s])), exPghh: qmed(USED.filter(s => s !== 'PGHH').map(s => dr5[s])) };
const own = dr5.JYOTHYLAB; // Jyothy's own trailing P/E vs its five-year median (standalone Screener series)
const shortName = s => ({ JYOTHYLAB: 'Jyothy Labs', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India' }[s] || s);

// 5) Multiples (nearest half-turn): base = house median x five-year factor; bull = no move; bear = 25th percentile x factor
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(HB.p25 * k) };
const ALT = { weekly: half(OWN.med * k), last12: half(OWN12.med * (1 + subsets.last12 / 100)), a25: half(OWN25.med * (1 + subsets.a25 / 100)), home: half(FM.median * (1 + subsets.home / 100)), exPghh: half(FM.median * (1 + subsets.exPghh / 100)), ownMove: half(FM.median * (1 + own / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
// EV/EBITDA cross-check: EV = price x shares + net debt at the last reported year-end (company "cash position" incl. fixed deposits and
// mutual funds: Mar-22 net cash Rs85 cr, Mar-23 Rs285 cr, Mar-24 Rs619 cr, Mar-25 Rs757 cr, Mar-26 Rs997 cr; Q4FY24-Q4FY26 presentations;
// lease liabilities from Screener counted as debt; Mar-21 from Screener) ÷ next fiscal year's EBITDA (ours for FY27-29E).
const lease = y => S.schedules['balance-sheet'].Borrowings['Lease Liabilities'][`Mar ${y}`] || 0;
const ndBy = { 2021: A.borrowings[ix('FY21')] - A.cash[ix('FY21')] - A.investments[ix('FY21')], 2022: -85, 2023: -285 + lease(2023), 2024: -619 + lease(2024), 2025: -757 + lease(2025), 2026: -BS.treasury + lease(2026) };
const ebBy = {}; A.labels.forEach((l, i) => { ebBy[2000 + +l.slice(2)] = A.ebitda[i]; }); F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.filter(([d]) => d >= FROM).filter((_, i) => i % 5 === 0).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM), evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.stale && s.tp), medTp = medOf(current.map(s => s.tp)), medAll = medOf(ST.map(s => s.tp));
const pxYr = weekly.filter(([d]) => d >= '2025-09-30').map(x => x[1]), hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);
const peak = weekly.reduce((a, c) => (c[1] > a[1] ? c : a)), offPeak = (price / peak[1] - 1) * 100;

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, L12, A25, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, ix, price, shares, mcap, sep,
  Q1, FY26, BS, OI26, HK, TAX, BL, LINES, LBL, build, core26, coreGrowth, netCash26, openCash, oiTreas, ttmOI, fyOf, epsRep, weekly, fwd, fwdAll, FM, HB, OWN, OWN12, OWN25, byFY, fwdNow, fwd27, sepNow, trailEps, trailPe,
  SET, USED, HC, EXCL, PEERS, P, dr5, dr12, dr25, drEv, med5, sector, k, sectorEv, kEv, subsets, own, shortName, MULT, ALT, epsSep, tpAt, ndBy, fwdEv, EVS, evMULT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, medAll, hi52, lo52, peak, offPeak };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)} core ${n0(r.core)}`).join(' | '), 'coreGrowth', coreGrowth.map(n1).join('/'), 'ttmOI', ttmOI, 'oi', oiTreas.map(n1).join('/'), 'netCash26', n1(netCash26));
  console.log('house', FM.median, FM.medianAll, FM.troughYears, HB, '| weekly', OWN, '| 12m', OWN12, '| A25', OWN25);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `fwdFY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps), 'scrPE', P.JYOTHYLAB.pe);
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))), 'own', own.toFixed(1), 'own12', dr12.JYOTHYLAB.toFixed(1), 'own25', dr25.JYOTHYLAB.toFixed(1));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medAll, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52, 'peak', peak, n1(offPeak));
}
