// Whirlpool of India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the appliances and electricals set written at the top of tools/authoring/LGEINDIA.ctx.js (HAVELLS, VOLTAS,
//     BLUESTARCO, CROMPTON, WHIRLPOOL, POLYCAB; VOLTAS excluded as a trough, CROMPTON for its FY26 loss). This report drops
//     itself, so the sector move is the median of HAVELLS, BLUESTARCO and POLYCAB: trailing P/E at the 30-Sep-2026 close
//     vs each one's five-year median (from 30-Sep-2021, Screener 'Price to Earning'), as BLUESTARCO.ctx.js and
//     HAVELLS.ctx.js do. LGEINDIA (listed Oct-2025) is a sensitivity row only. Sensitivity rows: all five other names.
// OWN MULTIPLE (PLAYBOOK §4, VOLTAS.ctx.js method): one-year-forward P/E from 1-Apr-2021, every 5th weekly close (the house
//     forwardSeries sampling), trough years left out (forward EPS a loss or below half the best of the previous three
//     years). Base = EPS BEFORE exceptional items (A18 batch practice; forecasts carry none): FY22 reported EPS Rs44.64
//     carries a Rs325 cr exceptional gain (Rs280 cr after tax); FY24, FY25 and FY26 carry small items (Screener's
//     after-tax exceptional schedule, checked against the annual reports). On EPS before them FY23 (Rs17.26) is a trough
//     (below half of FY20's Rs38.6); FY24 (~Rs18.1) is not (above half of FY21's ~Rs27.8). On reported EPS (the house
//     forwardMedian, sensitivity) FY23 and FY24 are both troughs (below half of FY22's Rs44.64).
// REGIME BREAK (GAM Research decision 1-Dec-2026): the parent's sell-down plan (Feb-2024 block; Jan-2025 statement that it
//     would cut to ~20%) turned a 75%-held, thinly traded stock into a free-float one, and the forward P/E fell from
//     50-90x to ~30x. We publish on the rule (since Apr-2021) and show the post-break window (since BREAK, with the peers'
//     move over the same window) and the last 12 months as sensitivity rows, flagged in the report.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WHIRLPOOL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WHIRLPOOL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'WHIRLPOOL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', BREAK = '2025-02-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medH = arr => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }; // forwardMedian's median
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, G = C.guidance;

// 1) Other-income build: treasury yield on opening net cash (cash and deposits less lease liabilities) + other items
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => {
  const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + (AS.otherIncome[i] || 0);
  if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`WHIRLPOOL other-income build ${y}: ${built} vs ${F.otherIncome[i]}`);
});
const qOI = M.quarterly.otherIncome.slice(-4), ttmOI = qOI.reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E. EPS before exceptional items = reported EPS x (profit for EPS - exceptional after tax) /
//    profit for EPS, from Screener's schedules (FY22 gain Rs280 cr after tax; FY24 -13, FY25 +5, FY26 -19)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], npS = S.schedules['profit-loss']['Net Profit'], epsRep = {}, excAT = {}, pfe = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}/.test(p)) { const y = +p.slice(4, 8), k = `Mar ${y}`; epsRep[y] = pl.rows['EPS in Rs'][i]; excAT[y] = npS['Exceptional items AT'][k] || 0; pfe[y] = npS['Profit for EPS'][k]; } });
const epsAdj = {};
Object.keys(epsRep).forEach(y => { epsAdj[y] = epsRep[y] * (pfe[y] - excAT[y]) / pfe[y]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = (by, fy) => { const pk = Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null)); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const weekly5 = pxAll.filter((_, i) => i % 5 === 0);
const series = (by, from = FROM, drop = true, rows = weekly5) => rows.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10, fyOf(d)]).filter(x => x[1] > 0 && (!drop || !trough(by, x[2])));
const troughAdj = [...new Set(series(epsAdj, FROM, false).filter(x => trough(epsAdj, x[2])).map(x => 'FY' + String(x[2]).slice(2)))];
const fwdAdj = series(epsAdj), fwdAdjW = series(epsAdj, FROM, false, pxAll), fwdAll = series(epsAdj, FROM, false);
const vals = s => s.map(x => x[1]);
const PE = { med: medH(vals(fwdAdj)), p25: pct(vals(fwdAdj), 0.25), p75: pct(vals(fwdAdj), 0.75), min: Math.min(...vals(fwdAdj)), max: Math.max(...vals(fwdAdj)), n: fwdAdj.length, medAll: medH(vals(fwdAll)) };
const FM = forwardMedian('WHIRLPOOL', M); // reported EPS, house function
const byYear = Object.entries(fwdAdjW.reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 2001).padStart(2, '0')}`; (o[k] = o[k] || []).push(v); return o; }, {})).map(([k, v]) => [k, medOf(v)]);
const PEB = medH(vals(series(epsAdj, BREAK))), PEL = medH(vals(series(epsAdj, L12, true, pxAll)));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five years; and the break / 12-month windows)
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf(['WHIRLPOOL', ...PEER_SYMS, 'LGEINDIA'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mk = from => Object.fromEntries([...PEER_SYMS, 'WHIRLPOOL', 'LGEINDIA'].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const MED5 = Object.fromEntries([...PEER_SYMS, 'WHIRLPOOL'].map(s => [s, medFrom(s, FROM5)]));
const dr5 = mk(FROM5), drB = mk(BREAK), drL = mk(L12);
const sector5 = medOf(USED.map(s => dr5[s])), sector5All = medOf(PEER_SYMS.map(s => dr5[s])), sector5Lg = medOf([...USED, 'LGEINDIA'].map(s => dr5[s] ?? drL[s]));
const sectorB = medOf(USED.map(s => drB[s])), sectorL = medOf(USED.map(s => drL[s]));
const k = 1 + sector5 / 100;
const shortName = s => ({ WHIRLPOOL: 'Whirlpool of India', LGEINDIA: 'LG Electronics India', HAVELLS: 'Havells India', VOLTAS: 'Voltas', CROMPTON: 'Crompton Greaves Consumer', BLUESTARCO: 'Blue Star', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (nearest half-turn): base = own forward median (EPS before one-offs) x sector move; bull = no move;
//    bear = own 25th percentile x the move. Sensitivities shown, never blended.
const MULT = { base: half(PE.med * k), bull: half(PE.med), bear: half(PE.p25 * k) };
const ALT = { reported: half(FM.median * k), allFive: half(PE.med * (1 + sector5All / 100)), withLg: half(PE.med * (1 + sector5Lg / 100)), postBreak: half(PEB * (1 + sectorB / 100)), last12: half(PEL * (1 + sectorL / 100)), ownMove: half(PE.med * (1 + dr5.WHIRLPOOL / 100)), allYears: half(PE.medAll * k) };
const PE27 = medH(vals(fwdAdj.filter(x => x[2] !== 2027))); ALT.ex27 = half(PE27 * k); // FY27E treated as a trough (sensitivity)
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA median since Apr-2021 x the same move, restated to Sep-28E EBITDA
const evHist = (S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

// ICICI Securities' method on our numbers: 48x core EPS (EPS less after-tax other income) + net cash per share at Mar-28E
const coreSep = epsSep.base - sep(F.otherIncome) * (1 - AS.taxRate[1] / 100) / shares, cashPs28 = F.treasury[1] / shares, iciciVal = 48 * coreSep + cashPs28;
const nbVal = 20 * (0.25 * F.eps[0] + 0.75 * F.eps[1]); // Nirmal Bang's 20x Dec-27E on our EPS
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;

// Street as it stood on 30-Sep-2026 (latest note per broker)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null, withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);

module.exports = { ROOT, RD, C, D, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, BREAK, L12, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, Q1, FY26, G,
  treas0, ttmOI, epsRep, epsAdj, excAT, troughAdj, fyOf, FM, fwdAdj, fwdAdjW, PE, byYear, PEB, PEL, fwdNow, sepNow, fwd27, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, dr5, drB, drL, sector5, sector5All, sector5Lg, sectorB, sectorL, k, shortName,
  MULT, ALT, PE27, coreSep, cashPs28, iciciVal, nbVal, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps };

if (require.main === module) {
  console.log('treas0', treas0, 'ttmOI', ttmOI, 'epsAdj', Object.entries(epsAdj).filter(([y]) => y >= 2019).map(([y, v]) => `${y} ${n2(v)}`).join(', '));
  console.log('PE', PE, 'troughAdj', troughAdj, 'FM', FM.median, FM.medianAll, FM.troughYears, 'PEB', PEB, 'PEL', PEL);
  console.log('byYear', byYear.map(x => x[0] + ' ' + n1(x[1])).join(', '), 'now fwd27/fwd28/sep/trail', n1(fwd27), n1(fwdNow), n1(sepNow), n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v?.toFixed(1)}`).join(', '), '| used', sector5.toFixed(2), 'all', sector5All.toFixed(2), 'withLg', sector5Lg.toFixed(2), '| break', sectorB.toFixed(2), '| L12', sectorL.toFixed(2));
  console.log('PE27', PE27, 'core', coreSep, cashPs28, iciciVal, nbVal);
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove);
}
