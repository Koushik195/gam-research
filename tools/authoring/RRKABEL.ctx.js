// R R Kabel initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET (cables & electricals; matches KEI.ctx.js / APARINDS.ctx.js) ==============================
// BASE = the published cables and electricals set (KEI.ctx.js, APARINDS.ctx.js) with R R Kabel dropped and KEI kept:
//   POLYCAB, KEI, FINCABLES, APARINDS, HAVELLS, BLUESTARCO, WHIRLPOOL. Excluded: RRKABEL (self), VOLTAS (trough: FY26 EPS below
//   half of FY25), CROMPTON (FY26 loss), LGEINDIA (listed Oct-2025, no history over our window).
// Sensitivity rows: cables only (POLYCAB, KEI, FINCABLES, APARINDS); appliances and electricals (HAVELLS, BLUESTARCO, WHIRLPOOL);
//   the capital-goods / T&D set published by BHEL (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE); five-year peer move.
// ===========================================================================================================================
// OWN MULTIPLE (recently listed, PLAYBOOK §7c; MANKIND/HYUNDAI/HDBFS precedent): R R Kabel listed on 20-Sep-2023, so there is
// no five-year history. We use its own one-year-forward P/E since 1-Jan-2024 (the three IPO months skipped; ~2.75 years, the
// longest clean window available), computed on EVERY weekly close (forwardSeries keeps every 5th point: too few here), paired
// with the peers' move against their own medians over the SAME window. The 12-month window (since 1-Oct-2025) and the
// since-listing window are sensitivity rows. No trough years (forward EPS FY25-FY28 never below half the prior three-year
// high). One-offs: FY26 exceptional -Rs19.0 cr and Q1FY27 +Rs13.8 cr (labour codes) are ~Rs1.2-1.7 a share: too small to
// change the median; reported EPS used. Regime note: the stock re-rated from ~20x (Mar-2025) to ~35x forward (Aug-2026);
// the window includes both; we publish on the rule and show the 12-month window as a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RRKABEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RRKABEL.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2023-09-20', WIN = '2024-01-01', R12 = '2025-10-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27;

// 1) Build checks: segments sum to model revenue; EBITDA = segment EBIT + D&A - corp; other income = yield x net cash + other
const SEG = F.seg, KEYS = AS.segments.map(s => s.key);
const segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
F.years.forEach((y, i) => {
  const rev = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0), ebit = KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
  if (Math.abs(rev - F.sales[i]) > 1) throw new Error(`RRKABEL segment revenue ${y}: ${rev} vs ${F.sales[i]}`);
  if (Math.abs(ebit + F.dep[i] - AS.corpCost[i] - F.ebitda[i]) > 2) throw new Error(`RRKABEL EBITDA build ${y}: run node tools/authoring/RRKABEL.val.js`);
});
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`RRKABEL other income ${y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
if (Math.abs(shares - 11.31) > 0.02) throw new Error(`RRKABEL shares ${shares}`); // 11.31 cr shares: Rs56.5 cr paid-up / Rs5 face value

// 2) Own one-year-forward P/E on every weekly close (next full fiscal year's EPS: reported to FY26, ours for FY27-28E)
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RRKABEL', 'screener.json'), 'utf8'));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PEW = stat(fwdPe, WIN), PE12 = stat(fwdPe, R12), PEL = stat(fwdPe, LISTED);
const house = fwdPe.filter(([d]) => d >= WIN);
const FMH = forwardMedian('RRKABEL', M, { from: WIN }); // house function (every 5th week), shown for reference
const byFy = {}; house.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([kk, v]) => [`FY${String(kk).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians over the same window (since 1-Jan-2024)
const USED = D.peers.used, TND = D.peers.tnd, EXCL = D.peers.excluded, CAB = ['POLYCAB', 'KEI', 'FINCABLES', 'APARINDS'], APPL = ['HAVELLS', 'BLUESTARCO', 'WHIRLPOOL'];
const ALLP = [...new Set([...USED, ...TND, 'VOLTAS', 'CROMPTON', 'LGEINDIA'])];
const PEERS = peersAsOf(['RRKABEL', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mkDr = from => { const MED = Object.fromEntries(['RRKABEL', ...ALLP].map(s => [s, medFrom(s, s === 'LGEINDIA' ? '2026-01-01' : from)])); return { MED, dr: Object.fromEntries(Object.keys(MED).map(s => [s, P[s]?.pe && MED[s] ? (P[s].pe / MED[s] - 1) * 100 : null])) }; };
const W = mkDr(WIN), Y5 = mkDr(FROM5), Y1 = mkDr(R12);
const MEDW = W.MED, drW = W.dr, dr5 = Y5.dr, MED5 = Y5.MED;
const mvOf = (dr, set) => medOf(set.map(s => dr[s]));
const sector = mvOf(drW, USED), k = 1 + sector / 100;
const SUB = { five: mvOf(dr5, USED), r12: mvOf(Y1.dr, USED), cables: mvOf(drW, CAB), appl: mvOf(drW, APPL), tnd: mvOf(drW, TND), both: mvOf(drW, [...new Set([...USED, ...TND])]) };
const own = drW.RRKABEL, ownMed = MEDW.RRKABEL;
const shortName = s => ({ RRKABEL: 'R R Kabel', KEI: 'KEI Industries', POLYCAB: 'Polycab India', APARINDS: 'Apar Industries', FINCABLES: 'Finolex Cables', HAVELLS: 'Havells India', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool of India', VOLTAS: 'Voltas', CROMPTON: 'Crompton Greaves Consumer', LGEINDIA: 'LG Electronics India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median since Jan-2024 x same-window sector move; bull = no move;
// bear = 25th percentile of the window x move
const MULT = { base: half(PEW.med * k), bull: half(PEW.med), bear: half(PEW.p25 * k) };
const ALT = { r12: half(PE12.med * (1 + SUB.r12 / 100)), five: half(PEW.med * (1 + SUB.five / 100)), listing: half(PEL.med * k), ownMove: half(PEW.med * (1 + own / 100)), house: half(FMH.median * k) };
for (const kk of ['cables', 'appl', 'tnd', 'both']) ALT[kk] = half(PEW.med * (1 + SUB[kk] / 100));
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA median over the same window x the same move, restated to Sep-28E EBITDA
const evHist = ser('RRKABEL', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= WIN && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const ST = D.street?.brokers || [], latest = ST.filter(s => s.current && s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, R12, LISTED, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1,
  SEG, KEYS, segM, treas0, ttmOI, fyOf, fwdPe, house, PEW, PE12, PEL, FMH, medByFy, fwdNow, fwd27, sepNow, trailEps, trailPe, own, ownMed,
  USED, TND, CAB, APPL, EXCL, PEERS, P, MEDW, drW, MED5, dr5, sector, SUB, k, shortName, MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, tpAt, ST, latest, medTp };

if (require.main === module) {
  console.log('seg margins', KEYS.map(k2 => k2 + ' ' + segM(k2).map(n1).join('/')).join('; '), '| treas0', treas0, 'OI', F.otherIncome.map(n0), 'ttmOI', ttmOI);
  console.log('PEW', PEW, 'PE12', PE12, 'PEL', PEL, 'FMH', FMH.median, FMH.troughYears, 'byFy', medByFy, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MEDW[s] && MEDW[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'SUB', SUB, 'MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT);
  console.log('epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'F.eps', F.eps.map(n2));
}
