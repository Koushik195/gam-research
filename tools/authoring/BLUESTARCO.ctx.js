// Blue Star initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// Peer set: the appliances and electricals set written at the top of tools/authoring/LGEINDIA.ctx.js
//     (HAVELLS, VOLTAS, BLUESTARCO, CROMPTON, WHIRLPOOL, POLYCAB; VOLTAS and CROMPTON excluded as distorted).
//     This report drops itself, so the sector move is the median of HAVELLS, WHIRLPOOL and POLYCAB: trailing P/E at the
//     30-Sep-2026 close vs each one's five-year median (from 30-Sep-2021). Sensitivities: all five names; without Whirlpool.
// Own multiple (PLAYBOOK §4, A18 batch practice): one-year-forward P/E median from 1-Apr-2021, every 5th weekly close (the
//     house forwardMedian sampling), on EPS BEFORE exceptional items: FY23 carried a Rs170.81 cr land-sale gain (Rs139 cr
//     after tax, Rs7.2 a share; Screener EPS Rs20.79 vs ~Rs13.6 before it) and FY26 a Rs38.8 cr Labour-Code charge. The
//     house forwardMedian on reported EPS is shown as a sensitivity. No trough years.
// Regime break (GAM Research decision 1-Dec-2026): forward P/E ran 21-30x in FY22-FY24 and 68-72x in FY25-FY26. We publish on
//     the rule (since Apr-2021) and show the post-break window (since 1-Apr-2024, with the peers' move over the same window)
//     as a sensitivity row, flagged in the report.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BLUESTARCO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BLUESTARCO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BLUESTARCO', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', BREAK = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medH = arr => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }; // forwardMedian's median
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, G = C.guidance;

// 1) Segment build (three segment EBITDAs less corporate cost = EBITDA) and other-income build
const SEG = F.seg, segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0); // engine basis: cash + investments − borrowings (incl. leases)
F.years.forEach((y, i) => {
  const rev = SEG.emp.revenue[i] + SEG.up.revenue[i] + SEG.pe.revenue[i], e = SEG.emp.adjEbitda[i] + SEG.up.adjEbitda[i] + SEG.pe.adjEbitda[i];
  if (Math.abs(rev - F.sales[i]) > 1) throw new Error(`BLUESTARCO segment revenue ${y}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`BLUESTARCO EBITDA build ${y}`);
  const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i];
  if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`BLUESTARCO other-income build ${y}: ${built} vs ${F.otherIncome[i]}`);
});
const qOI = M.quarterly.otherIncome.slice(-4), ttmOI = qOI.reduce((s, x) => s + x, 0), ttmOIex = ttmOI + 56.35 - 17.55; // Q3FY26 −56.35 cr estimate, Q4FY26 +17.55 cr true-up (Labour Codes) sit in Screener's other income
const segEbitFwd = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100); // EBITDA margins; EBIT ≈ EBITDA − segment depreciation

// 2) Own one-year-forward P/E: house forwardMedian (reported EPS) and the same sampling on EPS before exceptional items
const FY23ADJ = (400.69 - 139.29) / 400.69, FY26ADJ = (527.3 + 29.03) / 527.3; // post-tax one-offs (AR FY24 note 35 and tax note; Q4FY26 call)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsRep = {};
pl.periods.forEach((p, i) => { if (/Mar/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const epsAdj = { ...epsRep, 2023: epsRep[2023] * FY23ADJ, 2026: epsRep[2026] * FY26ADJ };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const fwd = (E, every5 = true) => pxAll.filter((_, i) => !every5 || i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / E[fyOf(d)] * 10) / 10]);
const FM = forwardMedian('BLUESTARCO', M); // reported EPS, house function
const fwdAdj = fwd(epsAdj), fwdAdjW = fwd(epsAdj, false), fwdRepW = fwd(epsRep, false);
const vals = s => s.map(x => x[1]);
const PE = { med: medH(vals(fwdAdj)), p25: pct(vals(fwdAdj), 0.25), p75: pct(vals(fwdAdj), 0.75), min: Math.min(...vals(fwdAdj)), max: Math.max(...vals(fwdAdj)), n: fwdAdj.length, medWeekly: medOf(vals(fwdAdjW)) };
const byYear = Object.entries(fwdAdjW.reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 2001).padStart(2, '0')}`; (o[k] = o[k] || []).push(v); return o; }, {})).map(([k, v]) => [k, medOf(v)]);
const PEB = medOf(vals(fwdAdjW.filter(x => x[0] >= BREAK))); // post-break window (weekly)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own five-year medians (and since 1-Apr-2024 for the
//    post-break sensitivity)
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf(['BLUESTARCO', ...PEER_SYMS, 'LGEINDIA'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mk = from => Object.fromEntries([...PEER_SYMS, 'BLUESTARCO'].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const MED5 = Object.fromEntries(PEER_SYMS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = mk(FROM5), drB = mk(BREAK);
const sector5 = medOf(USED.map(s => dr5[s])), sector5All = medOf(PEER_SYMS.map(s => dr5[s])), sector5xW = medOf(USED.filter(s => s !== 'WHIRLPOOL').map(s => dr5[s]));
const sectorB = medOf(USED.map(s => drB[s]));
const k = 1 + sector5 / 100;
const shortName = s => ({ BLUESTARCO: 'Blue Star', LGEINDIA: 'LG Electronics India', HAVELLS: 'Havells India', VOLTAS: 'Voltas', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (nearest half-turn): base = own forward median (EPS before one-offs) × sector move; bull = no move;
//    bear = own 25th percentile × the move. Sensitivities shown, never blended.
const MULT = { base: half(PE.med * k), bull: half(PE.med), bear: half(PE.p25 * k) };
const ALT = { reported: half(FM.median * k), allFive: half(PE.med * (1 + sector5All / 100)), exWhirl: half(PE.med * (1 + sector5xW / 100)), postBreak: half(PEB * (1 + sectorB / 100)), ownMove: half(PE.med * (1 + dr5.BLUESTARCO / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA median since Apr-2021 × the same move, restated to Sep-28E EBITDA
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;

// Street as it stood on 30-Sep-2026 (latest note per broker; post-Q1 notes are current)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, BREAK, n0, n1, n2, pc, pc1, half, pct, medOf, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, G,
  SEG, segM, treas0, ttmOI, ttmOIex, FY23ADJ, FY26ADJ, epsRep, epsAdj, fyOf, FM, fwdAdj, fwdAdjW, fwdRepW, PE, byYear, PEB, fwdNow, sepNow, fwd27, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, dr5, drB, sector5, sector5All, sector5xW, sectorB, k, shortName,
  MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps };

if (require.main === module) {
  console.log('seg margins', ['emp', 'up', 'pe'].map(s => segM(s).map(n1).join('/')).join(' | '), 'treas0', treas0, 'ttmOI', ttmOI, ttmOIex);
  console.log('PE', PE, 'FM', FM.median, FM.troughYears, 'PEB', PEB, 'byYear', byYear.map(x => x[0] + ' ' + n1(x[1])).join(', '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v?.toFixed(1)}`).join(', '), '| used', sector5.toFixed(2), 'all', sector5All.toFixed(2), 'exW', sector5xW.toFixed(2), '| break', sectorB.toFixed(2));
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove);
}
