// Diamond Power Infrastructure initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET (cables & electricals; matches KEI.ctx.js / APARINDS.ctx.js / RRKABEL.ctx.js) ===============
// BASE = the published cables and electricals set: POLYCAB, KEI, FINCABLES, APARINDS, RRKABEL, HAVELLS, BLUESTARCO, WHIRLPOOL.
//   Diamond Power is not a member, so no 'self' exclusion. R R Kabel was left out of the KEI/Apar bases only for lacking five years
//   of history; our window is six months, which it covers, so it is in (the published seven without it = sensitivity row).
//   Excluded as in the published reports: VOLTAS (trough: FY26 EPS below half of FY25), CROMPTON (FY26 loss), LGEINDIA (listed
//   Oct-2025, an appliance maker; never in the published set).
// Sensitivity rows: cables only (POLYCAB, KEI, FINCABLES, APARINDS, RRKABEL); the published seven; the capital-goods / T&D set
//   published by BHEL (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE); the five-year move of the base set.
// Move = median of trailing P/E at the 30-Sep-2026 close vs each name's median over the SAME window as our own median.
// ===========================================================================================================================
// OWN MULTIPLE (turnaround rule, 24-Nov-2026; settled start = 1 April after the first full recovery year, as SUZLON, FORCEMOT,
// TITAGARH, INOXWIND): the restarted company earned EPS of Rs0.32 (FY24) and Rs0.65 (FY25), near zero against Rs3.00 in FY26 and
// our Rs6.8 / Rs10.4 for FY27-28E, so a since-relisting median is dominated by a near-zero-earnings period (forward P/E from 4x
// to 60x+). FY26 is the first full year at a normal margin (11.7%) and scale (Rs1,910 cr), so the own window starts on
// 1-Apr-2026: six months, every weekly close (forwardSeries keeps every 5th point: too few here; HYUNDAI/RRKABEL precedent),
// paired with the peers' move over the same window. Thin own history: flagged on the cover. Sensitivity rows: 12-month window
// (since 1-Oct-2025) with the 12-month peer move; since relisting (22-Sep-2023); peers' own forward-P/E median as a level check.
// Forward EPS: reported EPS to FY26 (Rs3.00, the pre-QIP basis the price then reflected), our FY27E/FY28E (post-QIP shares).
// No trough years inside the window (FY28E EPS is the forward year throughout). No exceptional items in profit (the Rs370 cr
// prior-period depreciation was booked outside Q1FY27 profit).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PT = require('./DIACABS.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DIACABS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DIACABS.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2023-09-22', TURN = '2026-04-01', R12 = '2025-10-01', FROM5 = '2021-09-30', QIPD = '2026-07-28';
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

// 1) Build checks: product build = model revenue; other income explicit (treasury yield 0); post-QIP share count
const BL = AS.businessLines, LINES = Object.keys(BL.base), LB = {};
LINES.forEach(k => { let v = BL.base[k]; LB[k] = BL.growth[k].map(g => (v *= 1 + g / 100)); });
F.years.forEach((y, i) => { const s = LINES.reduce((t, k) => t + LB[k][i], 0); if (Math.abs(s - F.sales[i]) > 1.5) throw new Error(`DIACABS product build ${y}: ${s} vs ${F.sales[i]}`); });
F.years.forEach((y, i) => { if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.01) throw new Error(`DIACABS other income ${y}`); });
if (Math.abs(shares - PT.SHARES) > 0.01) throw new Error(`DIACABS shares ${shares} vs ${PT.SHARES}`);
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E on every weekly close (next full fiscal year's EPS)
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DIACABS', 'screener.json'), 'utf8'));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = { 2024: 0.32, 2025: 0.65, 2026: 3.0 }; F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PEW = stat(fwdPe, TURN), PE12 = stat(fwdPe, R12), PEL = stat(fwdPe, LISTED);
const house = fwdPe.filter(([d]) => d >= TURN), long = fwdPe;
const byFy = {}; fwdPe.forEach(([d, x]) => (byFy[fyOf(d) - 1] ||= []).push(x)); // keyed by the fiscal year the date falls in
const medByFy = Object.fromEntries(Object.entries(byFy).map(([kk, v]) => [`FY${String(kk).slice(2)}`, { med: medOf(v), min: Math.min(...v), max: Math.max(...v), n: v.length }]));
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const pxAt = d => px.filter(x => x[0] <= d).at(-1)[1];

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians over the same window
const USED = D.peers.used, CAB = D.peers.cables, P7 = D.peers.published7, TND = D.peers.tnd, EXCL = D.peers.excluded;
const ALLP = [...new Set([...USED, ...TND])];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch, key) => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mkDr = (from, ch = 'pe', key = 'Price to Earning', fld = 'pe') => { const MED = Object.fromEntries(ALLP.map(s => [s, medFrom(s, from, ch, key)])); return { MED, dr: Object.fromEntries(ALLP.map(s => [s, P[s]?.[fld] && MED[s] ? (P[s][fld] / MED[s] - 1) * 100 : null])) }; };
const W = mkDr(TURN), Y1 = mkDr(R12), Y5 = mkDr(FROM5), WE = mkDr(TURN, 'evEbitda', 'EV Multiple', 'evEbitda');
const MEDW = W.MED, drW = W.dr;
const mvOf = (dr, set) => medOf(set.map(s => dr[s]));
const sector = mvOf(drW, USED), k = 1 + sector / 100, sectorEv = mvOf(WE.dr, USED), kEv = 1 + sectorEv / 100;
const SUB = { r12: mvOf(Y1.dr, USED), five: mvOf(Y5.dr, USED), cables: mvOf(drW, CAB), p7: mvOf(drW, P7), tnd: mvOf(drW, TND) };
const shortName = s => ({ DIACABS: 'Diamond Power', KEI: 'KEI Industries', POLYCAB: 'Polycab India', APARINDS: 'Apar Industries', FINCABLES: 'Finolex Cables', RRKABEL: 'R R Kabel', HAVELLS: 'Havells India', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool of India', VOLTAS: 'Voltas', CROMPTON: 'Crompton Greaves Consumer', LGEINDIA: 'LG Electronics India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median since 1-Apr-2026 x same-window move; bull = no move; bear = 25th pct x move
const MULT = { base: half(PEW.med * k), bull: half(PEW.med), bear: half(PEW.p25 * k) };
const ALT = { r12: half(PE12.med * (1 + SUB.r12 / 100)), listing: half(PEL.med * k), five: half(PEW.med * (1 + SUB.five / 100)), cables: half(PEW.med * (1 + SUB.cables / 100)), p7: half(PEW.med * (1 + SUB.p7 / 100)), tnd: half(PEW.med * (1 + SUB.tnd / 100)), postQip: half(stat(fwdPe, QIPD).med * k) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own one-year-forward EV/EBITDA on every weekly close (EV = price x shares then + economic net debt:
// Rs578 cr before the QIP (Mar-26: borrowings Rs2,536 cr less the Rs1,853.7 cr bond deferred liability, less Rs104 cr cash),
// -Rs1,036 cr after it (pro forma)), x the peers' same-window EV/EBITDA move.
const ebBy = {}; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const ND_PRE = 2536 - PT.BOND_DEFERRED - 104, ND_POST = (A.borrowings[b] || 0) - (A.cash[b] || 0);
const fwdEv = px.filter(([d]) => d >= TURN).map(([d, p]) => [d, Math.round((p * (d >= QIPD ? PT.SHARES : PT.SH_PRE) + (d >= QIPD ? ND_POST : ND_PRE)) / ebBy[fyOf(d)] * 10) / 10]);
const EVW = stat(fwdEv, TURN), evMed = EVW.med, evP25 = EVW.p25;
const evMULT = { base: half(evMed * kEv), bull: half(evMed), bear: half(evP25 * kEv) };
const evNow = (price * shares + ND_POST) / sep(F.ebitda);

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const ST = D.street?.brokers || [], latest = ST.filter(s => s.current && s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
const ROE = F.roe;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, TURN, R12, LISTED, QIPD, PT, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1,
  LINES, LB, ttmOI, fyOf, epsBy, fwdPe, house, long, PEW, PE12, PEL, medByFy, fwdNow, fwd27, sepNow, trailEps, trailPe, pxAt,
  USED, CAB, P7, TND, EXCL, PEERS, P, MEDW, drW, W, Y1, Y5, WE, sector, sectorEv, SUB, k, kEv, shortName, MULT, ALT, epsSep, fwdEv, EVW, evMed, evP25, evMULT, evNow, ND_PRE, ND_POST, BM, mv, rating, buyBelow, sellAbove, tpAt, ST, latest, medTp, ROE };

if (require.main === module) {
  console.log('LB', Object.fromEntries(LINES.map(l => [l, LB[l].map(n0)])), 'sales', F.sales.map(n0), 'OI', F.otherIncome, 'ttmOI', ttmOI);
  console.log('PEW', PEW, 'PE12', PE12, 'PEL', PEL, 'byFy', JSON.stringify(medByFy), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), trailEps);
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MEDW[s] && MEDW[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'sectorEv', sectorEv.toFixed(2), 'SUB', SUB, 'MULT', MULT, 'ALT', ALT, 'EVW', EVW, evMULT, 'evNow', n1(evNow), ND_PRE, ND_POST);
  console.log('epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'F.eps', F.eps.map(n2), 'methods', BM.map(m => [m.key, Math.round(m.value)]));
}
