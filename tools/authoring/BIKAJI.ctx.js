// Bikaji Foods initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the house FMCG set (PLAYBOOK 7c): HINDUNILVR, ITC, BRITANNIA, DABUR, MARICO, GODREJCP, COLPAL, TATACONSUM, EMAMILTD,
//   PGHH, GILLETTE used; NESTLEIND and JYOTHYLAB excluded by the playbook. Bikaji is not a member, so all 11 are used. Packaged-food
//   sub-set (BRITANNIA, TATACONSUM) = sensitivity row only: fewer than 3 usable names (GOPAL distorted, PRATAAP not on Screener).
// RECENT LISTING: listed 16-Nov-2022, so the own window starts 1-Dec-2022 (IPO weeks skipped; SYRMA / KAYNES practice), on EVERY
//   weekly close plus the as-of close, and the sector move is the peers' trailing P/E at the 30-Sep-2026 close vs their own
//   medians over the SAME window (A21 rule).
// TROUGH TEST: forward EPS FY24 10.61, FY25 8.01, FY26 10.30, then ours; none below half the prior three-year peak, so no trough
//   years. Not a turnaround. PLI (Rs51-93 cr a year, ends FY27) is in EBITDA in every year of the window, so reported EPS is used;
//   an ex-PLI series is a sensitivity row only.
// REGIME BREAK (1-Dec decision): own forward P/E fell from ~60-70x (FY24-26) to ~50x in FY27-to-date, close to the FMCG de-rating
//   over the same window, so no stock-specific break: published on the rule; the last-12-months window is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BIKAJI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIKAJI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BIKAJI', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-11-16', FROM = '2022-12-01', FIVE = '2021-09-30', L12 = '2025-10-01';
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
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, PLI = C.pli;

// 1) Category build reproduces model revenue
const BL = AJ.businessLines, LINES = ['ethnic', 'sweets', 'western', 'papad', 'retail', 'others'];
const build = F.years.map((y, i) => { const r = { y };
  for (const l of LINES) r[l] = BL.base[l] * BL.growth[l].slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1);
  r.grants = BL.grants[i]; // Rs cr, not growth: PLI Rs50 cr + other incentives and scrap in FY27E; ~Rs8 cr after PLI ends
  r.rev = [...LINES, 'grants'].reduce((s, l) => s + r[l], 0); return r; });
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`BIKAJI build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const exPli = { FY27: (F.ebitda[0] - PLI.byYear.FY27E) / F.sales[0] * 100, FY26: (FY26.ebitda - PLI.byYear.FY26) / FY26.revenue * 100 };

// 2) Own one-year-forward P/E since 1-Dec-2022 on every weekly close plus the as-of close (realised EPS, then ours)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
// ex-PLI EPS (sensitivity): PLI after tax at 25.2% (FY24-26) / our 26% (FY27E), per share
const pliBy = { 2024: 93.05, 2025: 59.84, 2026: 51.36, 2027: 50 }, epsXP = { ...epsRep };
Object.entries(pliBy).forEach(([y, v]) => { epsXP[y] = epsRep[y] - v * 0.74 / shares; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwdAll = series(weekly, epsRep), fwd = fwdAll.filter(x => x[0] >= FROM), fwdXP = series(weekly, epsXP).filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWN12 = stat(fwd, L12), OWNXP = stat(fwdXP, FROM), OWNLIST = stat(fwdAll, LISTED);
const FM = forwardMedian('BIKAJI', M, { from: FROM });
const byFY = fy => stat(fwdAll, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const trough = fy => { const prev = [epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2024, 2025, 2026, 2027, 2028].filter(trough);

// 3) Sector move: used peers' trailing P/E at the 30-Sep close vs their own medians over the same window (since 1-Dec-2022)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded), PF = D.peers.packagedFood;
const ALLS = ['BIKAJI', ...SET, 'NESTLEIND', 'GOPAL'];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || [];
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = from => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drL = mvFrom(FROM), dr5 = mvFrom(FIVE), dr12 = mvFrom(L12);
const medL = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM)]));
const sector = qmed(USED.map(s => drL[s])), k = 1 + sector / 100;
const subsets = { five: qmed(USED.map(s => dr5[s])), last12: qmed(USED.map(s => dr12[s])), food: qmed(PF.map(s => drL[s])),
  exPghh: qmed(USED.filter(s => s !== 'PGHH').map(s => drL[s])) };
const own = drL.BIKAJI;
const shortName = s => ({ BIKAJI: 'Bikaji Foods', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', GOPAL: 'Gopal Snacks', JYOTHYLAB: 'Jyothy Labs', PRATAAP: 'Prataap Snacks' }[s] || s);
const cagr = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables['profit-loss'];
  const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(['BIKAJI', ...SET, 'GOPAL'].map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since 1-Dec-2022 x same-window move; bull = no move; bear = p25 x move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = { last12: half(OWN12.med * (1 + subsets.last12 / 100)), five: half(OWN.med * (1 + subsets.five / 100)), house: half(FM.median * k),
  food: half(OWN.med * (1 + subsets.food / 100)), exPghh: half(OWN.med * (1 + subsets.exPghh / 100)), exPli: half(OWNXP.med * k), ownMove: half(OWN.med * (1 + own / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
// ex-PLI multiple applies to Sep-28E EPS, which has no PLI (it ends in FY27), so it is a like-for-like row
// EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Dec-2022 (EV = price x shares of the last reported year plus that
// year-end's net debt, leases counted as debt; ÷ next fiscal year's EBITDA, ours for FY27-29E), x the same move.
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
const ST = D.street.brokers, current = ST.filter(s => !s.stale && s.tp), medTp = medOf(current.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price); // the as-of close is the 52-week low

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, FIVE, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, OI26, PLI, BL, LINES, build, ttmOI, exPli, fyOf, epsRep, epsXP, fwd, fwdAll, fwdXP, OWN, OWN12, OWNXP, OWNLIST, FM, byFY, fwdNow, fwd27, sepNow, trailEps, trailPe, troughYears,
  SET, USED, EXCL, PF, PEERS, P, drL, dr5, dr12, medL, sector, k, subsets, own, shortName, CAGR, MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'ttmOI', ttmOI, 'exPli', exPli);
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, '12m', OWN12, 'xPLI', OWNXP, 'listing', OWNLIST.med, 'troughs', troughYears);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drL', Object.entries(drL).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
  console.log('CAGR', JSON.stringify(Object.fromEntries(Object.entries(CAGR).map(([a, v]) => [a, v && +v.toFixed(1)]))), 'P', PEERS.map(p => `${p.symbol}:${p.pe && p.pe.toFixed(1)}`).join(' '));
}
