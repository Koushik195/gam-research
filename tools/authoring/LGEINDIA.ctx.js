// LG Electronics India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== APPLIANCES AND ELECTRICALS PEER SET (set here; HAVELLS, VOLTAS and others match it) ==============
// Full set (six names, all with five years of P/E history on Screener; fetched 2-Dec-2026):
//     HAVELLS, VOLTAS, BLUESTARCO, CROMPTON, WHIRLPOOL, POLYCAB
// Used for the sector move (four names):      HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB
// Excluded as distorted (say so in the report):
//     VOLTAS   - trough earnings: FY26 EPS Rs11.4 is below half of FY25's Rs25.4 (the house trough test, PLAYBOOK §4), so its
//                trailing P/E (76-90x) reflects collapsed profit. A report ON Voltas excludes itself anyway.
//     CROMPTON - Rs531 cr net loss in Q4FY26 (FY26 EPS -Rs3.8): no meaningful trailing P/E inside the window.
// Not peers: LGEINDIA itself (listed Oct-2025, no five-year history: sensitivity only in other reports); contract
//     manufacturers DIXON, AMBER, PGEL, KAYNES, SYRMA (their own set).
// Method (PLAYBOOK §7c): median of the used peers' trailing P/E at the 30-Sep-2026 close vs each peer's own median over
//     the window, EXCLUDING the company being valued. Five-year window (from 30-Sep-2021): four-name median -24.3%; all
//     six -17.6%. A report on HAVELLS, BLUESTARCO, WHIRLPOOL or POLYCAB drops itself and takes the median of the rest.
//     Sensitivity rows: all six names; the four without Whirlpool (its P/E rose because profit fell).
// LG Electronics India is recently listed (14-Oct-2025), so it uses the SAME peers against their medians over ITS OWN
// window (1-Jan-2026 to 30-Sep-2026), not the five-year figure (HYUNDAI / BAJAJHFL / ANTHEM precedent).
// =========================================================================================================================
//
// This file loads the research JSONs and the built model, checks the segment and other-income builds, and derives the P/E
// and EV/EBITDA multiples once. Own window: the listing quarter (14-Oct to 31-Dec-2025) is skipped as IPO premium (the stock
// listed 50% above the Rs1,140 issue price and its forward P/E in those weeks sat above every later month); the window is
// 1-Jan-2026 to 30-Sep-2026, nine months of daily closes. Twelve months do not exist yet.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LGEINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LGEINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'LGEINDIA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-10-14', WIN = '2026-01-01', ISSUE = 1140;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, RP = C.relatedParty, FY26 = C.fy26;

// 1) Segment build (H&A + HE = model revenue; results less corporate cost = EBITDA) and other-income build
const SEG = F.seg, segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0); // engine basis: cash net of lease liabilities (no loans)
F.years.forEach((y, i) => {
  if (Math.abs(SEG.ha.revenue[i] + SEG.he.revenue[i] - F.sales[i]) > 1) throw new Error(`LGEINDIA segment revenue ${y}`);
  if (Math.abs(SEG.ha.adjEbitda[i] + SEG.he.adjEbitda[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`LGEINDIA EBITDA build ${y}`);
  const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i];
  if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`LGEINDIA other-income build ${y}: ${built} vs ${F.otherIncome[i]}`);
});
if (Math.abs(treas0 - (FY26.cash - FY26.leaseLiabilities)) > 1) throw new Error(`LGEINDIA treasury base ${treas0} vs cash less leases ${FY26.cash - FY26.leaseLiabilities}`);
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const royaltyOfEbitda = RP.royaltyFy26 / A.ebitda[b] * 100, royaltyOfPbt = RP.royaltyFy26 / A.pbt[b] * 100;

// 2) Own one-year-forward P/E on EVERY daily close since listing (forwardSeries keeps every 5th point: too few for an
//    11-month history); next full fiscal year's EPS (FY27E to Mar-2026, FY28E from Apr-2026: ours).
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PEW = stat(fwdPe, WIN), PEL = stat(fwdPe, LISTED), PEIPO = stat(fwdPe, LISTED, '2025-12-31'), PEA = stat(fwdPe, '2026-04-01');
const FM = forwardMedian('LGEINDIA', M, { from: WIN }); // house function (every 5th point), shown as a check
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const avgPx = (from, to) => { const v = px.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]); return v.reduce((s, x) => s + x, 0) / v.length; };
const pxIpo = avgPx(LISTED, '2025-12-31'), pxWin = avgPx(WIN, ASOF);

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians over the same window (primary) and vs
//    five-year medians (shown only)
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf(['LGEINDIA', ...PEER_SYMS], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mk = from => Object.fromEntries(PEER_SYMS.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const MEDW = Object.fromEntries(PEER_SYMS.map(s => [s, medFrom(s, WIN)])), MED5 = Object.fromEntries(PEER_SYMS.map(s => [s, medFrom(s, '2021-09-30')]));
const drW = mk(WIN), dr5 = mk('2021-09-30'), drL = mk(LISTED);
const sectorW = medOf(USED.map(s => drW[s])), sectorWAll = medOf(PEER_SYMS.map(s => drW[s])), sectorWxW = medOf(USED.filter(s => s !== 'WHIRLPOOL').map(s => drW[s]));
const sector5 = medOf(USED.map(s => dr5[s])), sector5All = medOf(PEER_SYMS.map(s => dr5[s])), sectorL = medOf(USED.map(s => drL[s]));
const k = 1 + sectorW / 100;
const shortName = s => ({ LGEINDIA: 'LG Electronics India', HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (derived, nearest half-turn): base = own forward median over the window x same-window sector move;
//    bull = no sector move; bear = own 25th percentile x the move. Sensitivities are shown, never blended.
const MULT = { base: half(PEW.med * k), bull: half(PEW.med), bear: half(PEW.p25 * k) };
const ALT = { listing: half(PEL.med * (1 + sectorL / 100)), allSix: half(PEW.med * (1 + sectorWAll / 100)), exWhirl: half(PEW.med * (1 + sectorWxW / 100)), fy28only: half(PEA.med * k) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA median over the same window x the same move, restated from trailing
// (year to Jun-26) to Sep-28E EBITDA
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= WIN && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, epsCagr2 = (Math.pow(F.eps[1] / A.eps[b], 1 / 2) - 1) * 100;

// Street as it stood on 30-Sep-2026 (latest note per broker)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
const streetMults = latest.map(s => parseFloat(s.multiple)).filter(x => x > 0), medStreetMult = streetMults.length ? medOf(streetMults) : null;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, ISSUE, n0, n1, n2, pc, pc1, half, pct, medOf, SA, SQ, QL, b, price, shares, mcap, sep, Q1, RP, FY26,
  SEG, segM, treas0, ttmOI, royaltyOfEbitda, royaltyOfPbt, fyOf, epsBy, fwdPe, PEW, PEL, PEIPO, PEA, FM, fwdNow, sepNow, trailEps, trailPe, pxIpo, pxWin,
  PEER_SYMS, EXCL, USED, PEERS, P, MEDW, MED5, drW, dr5, drL, sectorW, sectorWAll, sectorWxW, sector5, sector5All, sectorL, k, shortName,
  MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, epsCagr2, ST, latest, medTp, withEps, medStreetMult };

if (require.main === module) {
  console.log('seg margins', segM('ha').map(n1), segM('he').map(n1), 'treas0', treas0, 'ttmOI', ttmOI, 'royalty/ebitda', n1(royaltyOfEbitda));
  console.log('PEW', PEW, 'PEL', PEL, 'PEIPO', PEIPO, 'PEA', PEA, 'FM', FM.median, FM.series.length, 'now', n1(fwdNow), n1(sepNow), n1(trailPe), 'px', n0(pxIpo), n0(pxWin));
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v.toFixed(1)}`).join(', '), '| used', sectorW.toFixed(2), 'all', sectorWAll.toFixed(2), 'exWhirl', sectorWxW.toFixed(2), '| 5y', sector5.toFixed(2), sector5All.toFixed(2), '| listing', sectorL.toFixed(2));
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medStreetMult, 'buy<', buyBelow, 'sell>', sellAbove);
}
