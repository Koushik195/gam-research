// Page Industries initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the house retail set from DMART.ctx.js as used by the published DMART, TRENT, BATAINDIA and MANYAVAR reports:
//   DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND (ABFRL: losses and the 2025 demerger; SHOPERSTOP: FY25 Rs11 cr profit, FY26 loss;
//   VMM: listed Dec-2024, all excluded there). Page is a member, so it is excluded from its own factor: the sector move is the
//   median of DMART, TRENT, METROBRAND and BATAINDIA (trailing P/E at the 30-Sep-2026 close vs each one's five-year median,
//   Oct-2021 to Sep-2026, Screener series). Four usable names (thin-peer rule needs three), so the set is not widened.
//   Sensitivity rows only: with VMM; with TITAN and GOCOLORS (branded consumer names brokers compare Page with); without TRENT.
// OWN MULTIPLE (PLAYBOOK §4/§7c): median one-year-forward P/E, Apr-2021 to 30-Sep-2026, from the house forwardMedian (reported
//   EPS). Trough test: FY22 481, FY23 512, FY24 510, FY25 654, FY26 685, then ours; none below half the prior three-year peak, so
//   no trough years. One exceptional item: FY26 Rs35.0 cr (new labour codes), 3.4% of EPS (Rs708.3 before it): not material, so
//   reported EPS is the base and the before-exceptional median is a sensitivity row. Not a turnaround (EPS never near zero).
// REGIME BREAK (1-Dec decision): forward P/E was ~60-100x in FY22-25 and ~44-50x over the last 12 months as growth slowed to
//   single digits. Published on the rule; the last-12-months window x the same peers' 12-month move is a sensitivity row; flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PAGEIND', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAGEIND.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PAGEIND', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', W12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, CF = C.cashflow;

// 1) Volume x realisation build reproduces model revenue
const BL = AJ.build;
const build = (() => { let v = BL.base.volumeMn, r = BL.base.revenue * 10 / BL.base.volumeMn;
  return F.years.map((y, i) => { v *= 1 + BL.volumeGrowth[i] / 100; r *= 1 + BL.realisationGrowth[i] / 100; return { y, vol: v, real: r, rev: v * r / 10 }; }); })();
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`PAGEIND build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0) + FY26.exceptional; // before the Q3FY26 exceptional charge
const cashMar26 = BS.cash + BS.bankDeposits;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;

// 2) Own one-year-forward P/E since Apr-2021: house series (reported EPS, every 5th week), plus all-weeks and before-exceptional views
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('PAGEIND', M);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const fwd = FM.series, OWN = { ...stat(fwd), med: FM.median };
const epsRep = {}; const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const epsAdj = { ...epsRep, 2026: sa('FY26').epsBeforeExceptional };
const weekly = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const ser = by => weekly.map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const ALLW = stat(ser(epsRep)), ADJ = stat(ser(epsAdj)), OWN12 = stat(ser(epsRep).filter(x => x[0] >= W12)), PRE12 = stat(ser(epsRep).filter(x => x[0] < W12));
const byFy = {}; fwd.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const trough = fy => { const prev = [epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(trough);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: retail peers ex-Page, trailing P/E at the 30-Sep close vs five-year medians
const USED = D.peers.used, EXCL = Object.keys(D.peers.excluded), EXTRA = D.peers.sensitivity;
const ALLS = ['PAGEIND', ...D.peers.set, ...EXTRA];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const chart = (sym, c, k2) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[c]?.[k2] || [];
const medFrom = (sym, from, c = 'pe', k2 = 'Price to Earning') => { const v = chart(sym, c, k2).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const dr12 = Object.fromEntries(ALLS.map(s => { const m12 = medFrom(s, W12); return [s, P[s]?.pe && m12 ? (P[s].pe / m12 - 1) * 100 : null]; }));
const sector = medOf(USED.map(s => dr5[s])), k = 1 + sector / 100, sector12 = medOf(USED.map(s => dr12[s]));
const sens = { withVmm: medOf([...USED, 'VMM'].map(s => dr5[s])), branded: medOf([...USED, ...EXTRA].map(s => dr5[s])), exTrent: medOf(USED.filter(s => s !== 'TRENT').map(s => dr5[s])), withPage: medOf(['PAGEIND', ...USED].map(s => dr5[s])) };
const own5 = dr5.PAGEIND;
const shortName = s => ({ PAGEIND: 'Page Industries', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart', TITAN: 'Titan', GOCOLORS: 'Go Fashion' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median x sector move; bull = no move; bear = 25th percentile x move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = { last12: half(OWN12.med * (1 + sector12 / 100)), allWeeks: half(ALLW.med * k), adj: half(ADJ.med * k), withVmm: half(OWN.med * (1 + sens.withVmm / 100)), branded: half(OWN.med * (1 + sens.branded / 100)),
  exTrent: half(OWN.med * (1 + sens.exTrent / 100)), ownMove: half(OWN.med * (1 + own5 / 100)) };
const peM = bl => bl.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 50) * 50;

// EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV = price x shares plus the last reported year-end's net
// debt, lease liabilities counted as debt; ÷ next fiscal year's EBITDA, ours for FY27-28E), x the same sector move.
const ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv);
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 50) * 50, sellAbove = Math.round(sellAt(V.tp) / 50) * 50;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const EM = ST.find(s => s.broker === 'Emkay'), JM = ST.find(s => s.broker === 'JM Financial');
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);
const revCagr = (a, z, y) => (Math.pow(sa(z).revenue / sa(a).revenue, 1 / y) - 1) * 100;

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep, Q1, FY26, BS, OI26, CF,
  BL, build, ttmOI, cashMar26, fcfAfterLeases, fyOf, epsRep, FM, fwd, OWN, ALLW, ADJ, OWN12, PRE12, medByFy, troughYears, fwdNow, fwd27, sepNow, trailEps, trailPe,
  USED, EXCL, EXTRA, PEERS, P, MED5, dr5, dr12, sector, k, sector12, sens, own5, shortName, MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, EM, JM, hi52, lo52, revCagr };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} vol ${n1(r.vol)} real ${n1(r.real)} rev ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'ttmOI', ttmOI, 'cash', cashMar26);
  console.log('OWN', OWN, 'allW', ALLW.med, 'adj', ADJ.med, '12m', OWN12, 'pre12', PRE12.med, 'byFy', medByFy, 'troughs', troughYears, FM.troughYears, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([a, v]) => [a, +v.toFixed(2)]))), 'sector12', sector12.toFixed(2), 'dr12', JSON.stringify(Object.fromEntries(USED.map(s => [s, +dr12[s].toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52, 'buy/sell', buyBelow, sellAbove);
}
