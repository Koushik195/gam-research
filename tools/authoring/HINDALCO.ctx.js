// Hindalco Industries initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== NON-FERROUS PEER SET AND METHOD (set here first; HINDZINC, VAML, NATIONALUM, HINDCOPPER should match) ==========
// Peer set: HINDALCO, HINDZINC, VAML, NATIONALUM, HINDCOPPER; each report excludes itself. VAML (Vedanta Aluminium Metal,
//   listed Jun-2026 after the Vedanta demerger) has no five-year history: excluded as a sector-move name (recent-listing
//   rule). VEDL (post-demerger Vedanta) is not in the set: its five-year history is the old multi-metal company
//   (distorted; sensitivity row only).
// Sector move: EV/EBITDA analogue of the house factor (§7c, as hospitals and IOC do): each peer's trailing EV/EBITDA at the
//   30-Sep-2026 close vs its own five-year median (Screener 'EV Multiple', 30-Sep-2021 to 30-Sep-2026, positive values);
//   median of the set excluding the company itself. For HINDALCO: HINDZINC, NATIONALUM, HINDCOPPER (three usable names =
//   the minimum, so no widening in the base; the metals-and-mining widening, steel set + NMDC + COALINDIA, and the set
//   with VEDL are sensitivity rows). P/E-based moves are shown for reference.
// Primary method: sum of the parts on EV/EBITDA as the street does (MOSL India 7.0x / Novelis 7.5x FY28E; PL 7x / 6.5x
//   Mar-28E; BOB 6.0x / 6.5x Jun-28E; JM aluminium 7.5x, copper 5.5x, Novelis 7.0x): segment EBITDA on Sep-28E (½ FY28E
//   + ½ FY29E) × derived multiples, plus listed group stakes at the 30-Sep close less 20% (§7c), less net debt at Sep-27E.
// Multiples (TMPV template: one segment from a listed proxy, the other implied by the stock's own price):
//   India (upstream, downstream, copper and the unallocated line) = NATIONALUM's one-year-forward EV/EBITDA median on
//   dates Apr-2021 to Mar-2025 (forward years FY23-FY26 all reported: no look-ahead), trough years out (forward EBITDA
//   below half the highest of the previous three years). Novelis = the multiple implied by Hindalco's own price on every
//   weekly close since Apr-2021: core EV (price × 221.98 cr shares + borrowings − cash − all investments at the last
//   published year-end) less India forward EBITDA (net of the unallocated line) × the NALCO median, ÷ Novelis forward
//   EBITDA. Base = median × (1 + move); bull = median; bear = 25th percentile × (1 + move); nearest half-turn.
//   Cross-check: Hindalco's own consolidated one-year-forward core EV/EBITDA median × (1 + move).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { SH_NET } = require('./HINDALCO.patch');
const { builds } = require('./HINDALCO.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDALCO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDALCO.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27;
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const seg = k => F.seg[k];

// 1) Builds must match the engine's segment lines
const BLD = builds(AS);
for (const k of ['nov', 'up', 'dn', 'cu']) F.years.forEach((y, i) => {
  if (Math.abs(seg(k).revenue[i] / BLD[k].rev[i] - 1) > 0.002 || Math.abs(seg(k).adjEbitda[i] / BLD[k].eb[i] - 1) > 0.002) throw new Error(`HINDALCO build ${k} ${y}`); });
const segSum = F.years.map((_, i) => ['nov', 'up', 'dn', 'cu'].reduce((s, k) => s + seg(k).adjEbitda[i], 0));
F.years.forEach((y, i) => { if (Math.abs(segSum[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`HINDALCO EBITDA bridge ${y}`); });
const indE = i => seg('up').adjEbitda[i] + seg('dn').adjEbitda[i] + seg('cu').adjEbitda[i];

// 2) Sector move: trailing EV/EBITDA (and P/E) at the 30-Sep close vs five-year medians
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened, EXTRA = Object.keys(D.peers.notInSet);
const ALL = ['HINDALCO', ...SET, ...EXTRA, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = (s, ch, kk) => pct((scr(s).charts?.[ch]?.[kk] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const EVMED5 = Object.fromEntries(ALL.filter(s => !EXCL.includes(s)).map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.filter(s => !EXCL.includes(s)).map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(Object.keys(EVMED5).map(s => [s, P[s]?.evEbitda > 0 && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(Object.keys(PEMED5).map(s => [s, P[s]?.pe > 0 && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const sectorMv = medOf(USED.map(s => evMove[s])), k = 1 + sectorMv / 100;
const SENS = { withVedl: medOf([...USED, ...EXTRA].map(s => evMove[s])), wide: medOf([...USED, ...WIDE].map(s => evMove[s])), pe: medOf(USED.map(s => peMove[s])) };
const shortName = s => ({ HINDALCO: 'Hindalco', HINDZINC: 'Hindustan Zinc', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', VAML: 'Vedanta Aluminium', VEDL: 'Vedanta', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', NMDC: 'NMDC', COALINDIA: 'Coal India' }[s] || s);

// 3) Forward EV/EBITDA helpers (Screener annual tables; balance sheet of the last year-end published by each date)
const yearly = S => { const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cs = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], o = { op: {}, eps: {}, np: {}, b: {} };
  pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); o.op[y] = pl.rows['Operating Profit'][i]; o.eps[y] = pl.rows['EPS in Rs'][i]; o.np[y] = pl.rows['Net Profit'][i]; } });
  bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) o.b[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cs[p] }; }); return o; };
const bsAt = (bb, d) => bb[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const trough = (op, fy) => { const pk = Math.max(...[1, 2, 3].map(j => op[fy - j]).filter(v => v != null)); return !(op[fy] > 0) || op[fy] < 0.5 * pk; };
const sumStats = arr => ({ med: pct(arr, 0.5), p25: pct(arr, 0.25), p75: pct(arr, 0.75), n: arr.length });

// 3a) NALCO proxy for the India businesses (forward years reported only)
const NS = scr('NATIONALUM'), NY = yearly(NS), nSh = NY.np[2025] / NY.eps[2025];
const nalRows = NS.charts.price.Price.filter(([d]) => d >= FROM && d <= '2025-03-31').map(([d, p]) => { const fy = fyOf(d), q = bsAt(NY.b, d); return { d, fy, m: (p * nSh + q.debt - q.cash - q.inv) / NY.op[fy], t: trough(NY.op, fy) }; });
const NAL = sumStats(nalRows.filter(r => !r.t).map(r => r.m)), nalTroughs = [...new Set(nalRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const nalByFy = Object.fromEntries([...new Set(nalRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(nalRows.filter(r => r.fy === fy).map(r => r.m)), eb: NY.op[fy] }]));

// 3b) Hindalco: consolidated forward core EV/EBITDA and the implied Novelis multiple, every weekly close since Apr-2021
const HS = scr('HINDALCO'), HY = yearly(HS); F.years.forEach((y, i) => { HY.op[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const SGY = {}; SA.forEach(a => { const y = 2000 + +a.fy.slice(2); SGY[y] = { nov: a.novEbitda, ind: a.upEbitda + a.dnEbitda + a.cuEbitda }; });
F.years.forEach((y, i) => { SGY[2000 + +y.slice(2, 4)] = { nov: seg('nov').adjEbitda[i], ind: indE(i) }; });
for (const y of Object.keys(SGY)) SGY[y].un = SGY[y].nov + SGY[y].ind - HY.op[y]; // segment sum less Screener operating profit
const hpx = [...HS.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF), [ASOF, price]];
const own = hpx.map(([d, p]) => { const fy = fyOf(d), q = bsAt(HY.b, d), ev = p * SH_NET + q.debt - q.cash - q.inv, s = SGY[fy];
  return { d, fy, p, ev, cons: ev / HY.op[fy], nov: (ev - NAL.med * (s.ind - s.un)) / s.nov, t: trough(HY.op, fy) }; });
const kept = own.filter(r => !r.t), ownTroughs = [...new Set(own.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const CONS = sumStats(kept.map(r => r.cons)), NOV = sumStats(kept.map(r => r.nov)), now = own[own.length - 1];
const exWar = kept.filter(r => r.fy !== 2027), CONSX = sumStats(exWar.map(r => r.cons)), NOVX = sumStats(exWar.map(r => r.nov));
const ownByFy = Object.fromEntries([...new Set(own.map(r => r.fy))].map(fy => { const rr = own.filter(r => r.fy === fy); return [`FY${String(fy).slice(2)}`, { n: rr.length, cons: medOf(rr.map(r => r.cons)), nov: medOf(rr.map(r => r.nov)), eb: HY.op[fy], novE: SGY[fy].nov, indE: SGY[fy].ind - SGY[fy].un }]; }));

// 4) Multiples (nearest half-turn)
const MULT = { nov: { base: half(NOV.med * k), bull: half(NOV.med), bear: half(NOV.p25 * k) }, ind: { base: half(NAL.med * k), bull: half(NAL.med), bear: half(NAL.p25 * k) }, ev: { base: half(CONS.med * k), bull: half(CONS.med), bear: half(CONS.p25 * k) } };

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, CL, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, medOf, pct, shortDate, fyOf, SA, SQ, QL, yr, A26, A25, Q1, b, price, shares, mcap, sep, seg, indE, segSum, BLD,
  SET, EXCL, USED, WIDE, EXTRA, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENS, shortName,
  nalRows, NAL, nalTroughs, nalByFy, own, kept, ownTroughs, CONS, NOV, now, CONSX, NOVX, ownByFy, SGY, MULT, SH_NET };
Object.assign(module.exports, require('./HINDALCO.ctx2')(module.exports));
