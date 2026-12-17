// Vedant Fashions (Manyavar) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the house retail set from DMART.ctx.js (as BATAINDIA and TRENT applied it): DMART, TRENT, METROBRAND, BATAINDIA,
//   PAGEIND used; ABFRL (losses, 2025 demerger), SHOPERSTOP (FY25 Rs11 cr profit, FY26 loss) and VMM (listed Dec-2024) excluded.
//   Vedant is not a member, so all five are used. Apparel sub-set (TRENT, PAGEIND, GOCOLORS; ARVINDFASN excluded for loss
//   quarters) = sensitivity row only. Team B fetched GOCOLORS and ARVINDFASN screener.json.
// RECENT LISTING: listed 16-Feb-2022, so the own window is since listing with the IPO months skipped (from 1-Jun-2022, the
//   SYRMA / KAYNES / DATAPATTNS practice), on EVERY weekly close plus the as-of close (forwardSeries keeps every 5th point), and
//   the sector move is the peers' trailing P/E at the 30-Sep-2026 close vs their own medians over the SAME window (A21 rule).
// TROUGH TEST: forward EPS FY23 17.42, FY24 17.05, FY25 15.99, FY26 15.46, then ours; none below half the prior three-year
//   peak, so no trough years. No exceptional items in FY22-26, so reported EPS is used. Not a turnaround.
// REGIME BREAK (1-Dec decision): forward P/E was 60-90x in FY23-25 and fell to ~20-35x from early 2025 as growth stalled, a
//   stock-specific de-rating (own move ~-50% vs peers ~-28%: the HAVELLS / BATAINDIA / KAYNES pattern). Published on the rule;
//   post-break (since 1-Apr-2025) and last-12-months windows with the same-window peer moves are sensitivity rows; flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANYAVAR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANYAVAR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MANYAVAR', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-02-16', FROM = '2022-06-01', FIVE = '2021-09-30', L12 = '2025-10-01', BRK = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, CF = C.cashflow;

// 1) Customer-sales build reproduces model revenue
const BL = AJ.build;
const build = (() => { let cs = BL.base.customerSales;
  return F.years.map((y, i) => { cs *= 1 + BL.customerSalesGrowth[i] / 100; return { y, cs, conv: BL.conversionPct[i], rev: cs * BL.conversionPct[i] / 100 }; }); })();
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`MANYAVAR build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const cashMar26 = BS.cash + BS.investmentsNonCurrent + BS.investmentsCurrent;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;

// 2) Own one-year-forward P/E since listing on every weekly close plus the as-of close (realised EPS, then ours)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwdAll = series(weekly, epsRep), fwd = fwdAll.filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWN12 = stat(fwd, L12), POST = stat(fwd, BRK), PRE = stat(fwd, FROM, '2025-03-31'), OWNLIST = stat(fwdAll, LISTED);
const FM = forwardMedian('MANYAVAR', M, { from: FROM });
const byFY = fy => stat(fwdAll, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const trough = fy => { const prev = [epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(trough);

// 3) Sector move: used peers' trailing P/E at the 30-Sep close vs their own medians over the same window (base: since 1-Jun-2022)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded), APP = D.peers.apparel, APPU = APP.filter(s => s !== 'ARVINDFASN');
const ALLS = ['MANYAVAR', ...SET, ...APP.filter(s => !SET.includes(s))];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || [];
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = from => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drL = mvFrom(FROM), dr5 = mvFrom(FIVE), dr12 = mvFrom(L12), drB = mvFrom(BRK);
const medL = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM)]));
const sector = qmed(USED.map(s => drL[s])), k = 1 + sector / 100;
const subsets = { five: qmed(USED.map(s => dr5[s])), last12: qmed(USED.map(s => dr12[s])), post: qmed(USED.map(s => drB[s])),
  withVmm: qmed([...USED, 'VMM'].map(s => drL[s])), apparel: qmed(APPU.map(s => drL[s])), exTrent: qmed(USED.filter(s => s !== 'TRENT').map(s => drL[s])) };
const own = drL.MANYAVAR;
const shortName = s => ({ MANYAVAR: 'Vedant Fashions', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart', GOCOLORS: 'Go Fashion', ARVINDFASN: 'Arvind Fashions' }[s] || s);
// Revenue CAGR FY23-26 from each Screener file (industry table)
const cagr = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables['profit-loss'];
  const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(['MANYAVAR', 'TRENT', 'PAGEIND', 'GOCOLORS', 'METROBRAND', 'ARVINDFASN', 'BATAINDIA', 'DMART'].map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since 1-Jun-2022 x same-window move; bull = no move; bear = p25 x move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = { last12: half(OWN12.med * (1 + subsets.last12 / 100)), post: half(POST.med * (1 + subsets.post / 100)), five: half(OWN.med * (1 + subsets.five / 100)),
  house: half(FM.median * k), withVmm: half(OWN.med * (1 + subsets.withVmm / 100)), apparel: half(OWN.med * (1 + subsets.apparel / 100)),
  exTrent: half(OWN.med * (1 + subsets.exTrent / 100)), ownMove: half(OWN.med * (1 + own / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

// EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Jun-2022 (EV = price x shares of the last reported year plus that
// year-end's net debt, lease liabilities counted as debt; ÷ next fiscal year's EBITDA, ours for FY27-29E), x the same move.
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM);
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp)), mo = current[0];
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, FIVE, L12, BRK, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, OI26, CF, BL, build, ttmOI, cashMar26, fcfAfterLeases, fyOf, epsRep, fwd, fwdAll, OWN, OWN12, POST, PRE, OWNLIST, FM, byFY, fwdNow, fwd27, sepNow, trailEps, trailPe, troughYears,
  SET, USED, EXCL, APP, APPU, PEERS, P, drL, dr5, dr12, drB, medL, sector, k, subsets, own, shortName, CAGR, MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, mo, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} cs ${n0(r.cs)} rev ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'ttmOI', ttmOI, 'cash', cashMar26);
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, '12m', OWN12, 'post', POST, 'pre', PRE, 'listing', OWNLIST.med, 'troughs', troughYears);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drL', Object.entries(drL).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52, 'CAGR', JSON.stringify(Object.fromEntries(Object.entries(CAGR).map(([a, v]) => [a, v && +v.toFixed(1)]))));
}
