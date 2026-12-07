// Apar Industries initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// ===================== PEER SET (cables; T&D as a sensitivity) =================================================================
// Brokers group Apar with the cable makers (PL applies cable-company P/Es of 40x to its conductor and cable profits; Antique's
// Dec-2025 initiation framed it as trading at a discount to cable peers). BASE = the published cables set (POLYCAB.ctx.js:
// KEI, FINCABLES widened with HAVELLS, BLUESTARCO, WHIRLPOOL) plus POLYCAB itself, now a usable peer: POLYCAB, KEI, FINCABLES,
// HAVELLS, BLUESTARCO, WHIRLPOOL. Excluded: APARINDS (self), RRKABEL (listed Sep-2023), VOLTAS (trough), CROMPTON (FY26 loss),
// LGEINDIA (listed Oct-2025). Sensitivity rows: cables only (POLYCAB, KEI, FINCABLES); the capital-goods / T&D set published
// by BHEL (BHEL.ctx.js: CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE); both sets together.
// Move = median of trailing P/E at the 30-Sep-2026 close vs each name's five-year median (sector-factor.js method).
// ===============================================================================================================================
// OWN MULTIPLE: house forwardMedian since Apr-2021 (every 5th weekly close). Trough rule: no trough years (EPS never fell below
// half the previous three-year high). One-offs: FY26 exceptional Rs33 cr (Rs26 cr after tax, ~Rs6/share) is too small to
// change the median; reported EPS used. Regime break (1-Dec rule): forward P/E was 3-11x for dates in FY22-FY23 (the market did
// not foresee EPS rising 2.5x in FY23) and 24-40x from FY24; publish on the rule, show the post-break window (since 1-Apr-2023,
// same-window peer move) and since 1-Apr-2024 as sensitivity rows, and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { QIP_SHARES, SHARES_PRE_QIP } = require('./APARINDS.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APARINDS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APARINDS.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', BREAK = '2023-04-01', BREAK2 = '2024-04-01';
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
const Q1 = C.q1fy27, QIP = C.qip2026;
const qipPerShare = QIP.net / shares; // QIP cash not in the engine's base balance sheet (engine gap)

// 1) Build checks: segments sum to model revenue; other income = explicit lines (no treasury yield: net debt with acceptances)
const SEG = F.seg, KEYS = AS.segments.map(s => s.key);
const segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
F.years.forEach((y, i) => {
  const rev = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0), e = KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
  if (Math.abs(rev - F.sales[i]) > 1) throw new Error(`APARINDS segment revenue ${y}: ${rev} vs ${F.sales[i]}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`APARINDS EBITDA build ${y}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`APARINDS other income ${y}`);
});
if (Math.abs(shares - (SHARES_PRE_QIP + QIP_SHARES)) > 0.002) throw new Error(`APARINDS shares ${shares}`);
const divE = i => ['cd', 'oil', 'cb', 'oth'].reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
const perMt = i => SEG.cd.adjEbitda[i] * 1e7 / AS.cdVolumeMt[i], perKl = i => SEG.oil.adjEbitda[i] * 1e7 / AS.oilVolumeKl[i];
const oilWindfall = Q1.oilEbitda - 100; // vs ~Rs84-105 cr a quarter in FY26
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E since Apr-2021 (house function; every fifth weekly close)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('APARINDS', M);
const house = forwardSeries('APARINDS', M, 'eps').filter(([d]) => d >= '2021-04-01');
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(house);
const byFy = {}; house.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k, v]) => [`FY${String(k).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their medians, excluding Apar and distorted peers
const USED = D.peers.used, TND = D.peers.tnd, EXCL = D.peers.excluded, CAB = ['POLYCAB', 'KEI', 'FINCABLES'];
const ALLP = [...new Set([...USED, ...TND, 'RRKABEL', 'KEC'])];
const PEERS = peersAsOf(['APARINDS', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const fromOf = s => (s === 'RRKABEL' ? '2024-01-01' : FROM5);
const MED5 = Object.fromEntries(['APARINDS', ...ALLP].map(s => [s, medFrom(s, fromOf(s))]));
const dr5 = Object.fromEntries(['APARINDS', ...ALLP].map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const mv5 = set => medOf(set.map(s => dr5[s]));
const sector = mv5(USED), k = 1 + sector / 100;
const SUB = { cables: mv5(CAB), cablesRr: mv5([...CAB, 'RRKABEL']), tnd: mv5(TND), both: mv5([...new Set([...USED, ...TND])]) };
const drW = from => Object.fromEntries(USED.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const POST = stat(house.filter(x => x[0] >= BREAK)), POST2 = stat(house.filter(x => x[0] >= BREAK2));
const drB = drW(BREAK), sectorB = medOf(USED.map(s => drB[s])), drB2 = drW(BREAK2), sectorB2 = medOf(USED.map(s => drB2[s]));
const own5 = dr5.APARINDS, ownMed5 = MED5.APARINDS;
const shortName = s => ({ APARINDS: 'Apar Industries', POLYCAB: 'Polycab India', KEI: 'KEI Industries', FINCABLES: 'Finolex Cables', RRKABEL: 'R R Kabel', HAVELLS: 'Havells India', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool of India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', KEC: 'KEC International' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median x sector move; bull = no move; bear = 25th percentile of the post-break
// window (since 1-Apr-2023) x move. The full-window 25th percentile (pre-break FY22-FY23 dates at 3-7x forward) is not a floor.
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(POST.p25 * k) };
const ALT = { post: half(POST.med * (1 + sectorB / 100)), post2: half(POST2.med * (1 + sectorB2 / 100)), ownMove: half(FM.median * (1 + own5 / 100)) };
for (const [kk, v] of Object.entries(SUB)) ALT[kk] = half(FM.median * (1 + v / 100));
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA five-year median x the same move, restated from trailing to Sep-28E EBITDA
const evHist = ser('APARINDS', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= FROM5 && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(ser('APARINDS', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= BREAK && d <= ASOF && x > 0).map(x => x[1]), 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp), medTp = medOf(latest.map(s => s.tp)), medAll = medOf(ST.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, BREAK, BREAK2, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, QIP, qipPerShare,
  SEG, KEYS, segM, divE, perMt, perKl, oilWindfall, ttmOI, fyOf, FM, house, HA, medByFy, fwdNow, fwd27, sepNow, trailEps, trailPe, POST, POST2, drB, sectorB, sectorB2, own5, ownMed5,
  USED, TND, CAB, EXCL, PEERS, P, MED5, dr5, sector, SUB, k, shortName, MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, tpAt, ST, latest, medTp, medAll };

if (require.main === module) {
  console.log('seg margins', KEYS.map(k2 => k2 + ' ' + segM(k2).map(n1).join('/')).join('; '), '| OI', F.otherIncome.map(n0), 'ttmOI', ttmOI, 'qip/sh', n0(qipPerShare));
  console.log('FM', FM.median, FM.troughYears, 'HA', HA, 'byFy', medByFy, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'SUB', SUB, 'POST', POST.med, sectorB.toFixed(2), 'POST2', POST2.med, sectorB2.toFixed(2), 'MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT);
  console.log('epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medAll, 'buy<', buyBelow, 'sell>', sellAbove, 'F.eps', F.eps.map(n2), 'perMt', [0, 1, 2].map(i => n0(perMt(i))), 'perKl', [0, 1, 2].map(i => n0(perKl(i))), 'FM', FM.median, 'POSTp25', POST.p25);
}
