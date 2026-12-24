// INOX India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET (capital goods; matches BHEL.ctx.js, as AIAENG and JYOTICNC did) ===========================
// INOX has no listed close peer in our data: its rivals are Chart Industries (US), Linde Engineering, Wessington, Taylor-Wharton
//   and Chinese makers; Indian cryogenic fabricators (e.g. Cryogenic OGS) are SME-listed or unlisted. Brokers file it under
//   capital goods. BASE = the capital-goods set written by BHEL at the top of BHEL.ctx.js: CGPOWER, THERMAX, LT, CUMMINSIND, KPIL,
//   TRITURBINE (INOX is not in it, so all six count). Thin-peer rule (PLAYBOOK §7c) applied as in JYOTICNC.ctx.js.
// Sensitivity rows: the defence set written by HAL (HAL, BEL, BDL, MAZDOCK, GRSE, SOLARINDS, MIDHANI; space and defence orders
//   are a growing part of the book, but no broker uses defence multiples); engineering products (AIAENG, GRINDWELL, ELGIEQUIP);
//   all names together; the base set's five-year move. Excluded: TIMKEN, KIRLOSENG (as in JYOTICNC.ctx.js), JYOTICNC (own
//   regime break inside the window; single-name row only), LINDEINDIA (a gas producer, i.e. a customer type).
// ===========================================================================================================================
// OWN MULTIPLE (recently listed, PLAYBOOK §7c; RRKABEL/JYOTICNC precedent): INOX listed in December 2023 (first weekly close
// 22-Dec-2023, after an offer for sale), so there is no five-year history. Own one-year-forward P/E since 1-Apr-2024 (the IPO
// months Dec-2023 to Mar-2024 skipped), computed on EVERY weekly close plus the as-of close (forwardSeries keeps every 5th point:
// too few here), paired with the base peers' move against their own medians over the SAME window. The 12-month window and the
// since-listing window are sensitivity rows. One-year-forward EPS: reported FY25 (24.90) and FY26 (28.41), ours for FY27-28E.
// No trough years (forward EPS never below half the prior three-year high). Not a turnaround (profitable throughout).
// One-offs: exceptional items +Rs7.2 cr (FY25) and -Rs3.3 cr (FY26) are under Rs0.6 a share: reported EPS used.
// Regime note: the stock re-rated from ~40-45x forward (2024-25) to ~50-60x in Aug-Sep 2026 on the US space orders; we publish
// on the rule and show the post-break window (since 14-May-2026, the day after the Q4FY26 call that disclosed the first ~Rs200 cr
// US space order) with the peers' same-window move as a flagged sensitivity row, plus the 12-month window.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const SYM = 'INOXINDIA';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2023-12-22', WIN = '2024-04-01', R12 = '2025-10-01', BREAK = '2026-05-14', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
if (A.labels[b] !== 'FY26') throw new Error(`INOXINDIA base year ${A.labels[b]}`);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 0) Peer set must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelSet = JSON.parse((fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8').match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`INOXINDIA: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const DEF_SET = ['HAL', 'BEL', 'BDL', 'MAZDOCK', 'GRSE', 'SOLARINDS', 'MIDHANI'], ENG_SET = ['AIAENG', 'GRINDWELL', 'ELGIEQUIP'];

// 1) Build checks: verticals (total income) = model revenue + model other income; FY26 ties; other income build; share count
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], blSum = y => BL[y].ig + BL[y].lng + BL[y].csd + BL[y].oth;
YRS.forEach((y, i) => { const ti = F.sales[i] + F.otherIncome[i]; if (Math.abs(blSum(y) / ti - 1) > 0.004) throw new Error(`INOXINDIA businessLines ${y} ${blSum(y)} vs revenue + other income ${ti.toFixed(1)}`); });
if (blSum('FY26') !== SA.at(-1).ti || Math.abs(SA.at(-1).ti - (A.sales[b] + FY26.otherIncome)) > 1) throw new Error('INOXINDIA FY26 verticals do not tie to revenue + other income');
SQ.forEach(q => { if (Math.abs(q.ig + q.lng + q.csd + q.oth - q.ti) > 1 || Math.abs(q.exp + q.dom - q.ti) > 1) throw new Error(`INOXINDIA quarter ${q.q} does not sum`); });
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`INOXINDIA other income ${y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
if (Math.abs(shares - 9.08) > 0.01) throw new Error(`INOXINDIA shares ${shares}`); // 9.0764 cr: Rs18.15 cr paid-up / Rs2 face value
if (M.quarterly.labels.at(-1) !== 'Q1FY27') throw new Error(`INOXINDIA last quarter ${M.quarterly.labels.at(-1)}`);

// 2) Own one-year-forward P/E on every weekly close (next full fiscal year's EPS: reported to FY26, ours for FY27-28E)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PEW = stat(fwdPe, WIN), PE12 = stat(fwdPe, R12), PEL = stat(fwdPe, LISTED), PEB = stat(fwdPe, BREAK);
const house = fwdPe.filter(([d]) => d >= WIN);
const FMH = forwardMedian(SYM, M, { from: WIN }); // house function (every 5th week), shown for reference
const byFy = {}; house.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([kk, v]) => [`FY${String(kk).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const pxYr = px.find(([d]) => d >= '2025-09-30'), rise12 = (price / pxYr[1] - 1) * 100;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians over the same window (sector-factor.js method)
const ALLP = [...new Set([...EE_SET, ...DEF_SET, ...ENG_SET, 'JYOTICNC'])];
const PEERS = peersAsOf([SYM, ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mkDr = from => { const MED = Object.fromEntries([SYM, ...ALLP].map(s => [s, medFrom(s, from)])); return { MED, dr: Object.fromEntries(Object.keys(MED).map(s => [s, P[s]?.pe && MED[s] ? (P[s].pe / MED[s] - 1) * 100 : null])) }; };
const W = mkDr(WIN), Y5 = mkDr(FROM5), Y1 = mkDr(R12), YB = mkDr(BREAK);
const MEDW = W.MED, drW = W.dr, dr5 = Y5.dr, MED5 = Y5.MED;
const mvOf = (dr, set) => qmed(set.map(s => dr[s]));
const sector = mvOf(drW, EE_SET), k = 1 + sector / 100;
const SUB = { five: mvOf(dr5, EE_SET), r12: mvOf(Y1.dr, EE_SET), brk: mvOf(YB.dr, EE_SET), def: mvOf(drW, DEF_SET), eng: mvOf(drW, ENG_SET), all: mvOf(drW, [...EE_SET, ...DEF_SET, ...ENG_SET]) };
const own = drW[SYM], ownMed = MEDW[SYM];
const shortName = s => ({ INOXINDIA: 'INOX India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'GRSE', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', AIAENG: 'AIA Engineering', GRINDWELL: 'Grindwell Norton', ELGIEQUIP: 'Elgi Equipments', JYOTICNC: 'Jyoti CNC' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median since Apr-2024 x same-window sector move; bull = no move;
// bear = 25th percentile of the window x move
const MULT = { base: half(PEW.med * k), bull: half(PEW.med), bear: half(PEW.p25 * k) };
const ALT = { r12: half(PE12.med * (1 + SUB.r12 / 100)), brk: half(PEB.med * (1 + SUB.brk / 100)), five: half(PEW.med * (1 + SUB.five / 100)), listing: half(PEL.med * k), ownMove: half(PEW.med * (1 + own / 100)), house: half(FMH.median * k) };
for (const kk of ['def', 'eng', 'all']) ALT[kk] = half(PEW.med * (1 + SUB[kk] / 100));
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA median over the same window x the same move, restated to Sep-28E EBITDA
const evHist = ser(SYM, 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= WIN && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const ST = D.street?.brokers || [], latest = ST.filter(s => s.current && s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
const mncl = ST.find(s => s.current && /MNCL/.test(s.broker));

module.exports = { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, R12, BREAK, LISTED, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, BL, blSum,
  treas0, ttmOI, fyOf, fwdPe, house, PEW, PE12, PEL, PEB, FMH, medByFy, fwdNow, fwd27, sepNow, trailEps, trailPe, pxYr, rise12, own, ownMed, EE_SET, DEF_SET, ENG_SET, ALLP,
  PEERS, P, MEDW, drW, MED5, dr5, sector, SUB, k, shortName, MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, tpAt, ST, latest, medTp, mncl };

if (require.main === module) {
  console.log('treas0', treas0, 'OI', F.otherIncome.map(n1), 'ttmOI', ttmOI, 'TI', YRS.map((y, i) => `${blSum(y)} vs ${n1(F.sales[i] + F.otherIncome[i])}`).join(' | '));
  console.log('PEW', PEW, 'PE12', PE12, 'PEL', PEL, 'FMH', FMH.median, FMH.troughYears, 'byFy', medByFy, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), 'rise12', n1(rise12));
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MEDW[s] && MEDW[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'SUB', SUB, 'MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT);
  console.log('epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'F.eps', F.eps.map(n2));
}
