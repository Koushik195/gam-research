// Astral initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (building materials, set at the top of KAJARIACER.ctx.js; applied the same way as SUPREMEIND.ctx.js):
//   KAJARIACER's full set is CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND, PRINCEPIPE, GREENPANEL, GREENLAM, with
//   PRINCEPIPE, GREENPANEL and GREENLAM excluded as distorted (house trough test on current EPS). For Astral: drop Astral itself and
//   add Kajaria: base = KAJARIACER, CERA, SOMANYCERA, SUPREMEIND, CENTURYPLY, STYLAMIND.
//   Pipes sub-set as SUPREMEIND treated it: SUPREMEIND and FINPIPE usable; PRINCEPIPE (FY25-26 EPS below half of FY24) and
//   APOLLOPIPE (FY26 EPS ₹1.70 vs ₹10.84 in FY24; TTM loss) excluded. Two usable names < three, so the pipes pair is a
//   sensitivity row, not the base.
//
// OWN MULTIPLE (PLAYBOOK §4/§7c): house forwardMedian since Apr-2021 on reported consolidated EPS (bonus-adjusted, Screener).
//   No trough years (FY23 EPS ₹17.00 vs FY22 ₹18.06; FY25 ₹19.50 vs FY24 ₹20.33). One-offs: FY26 exceptional items ₹22.6 cr (4% of
//   profit) left in; earlier years < 3%. Base = own median × (1 + sector move), nearest half-turn.
// REGIME BREAK (GAM decision 1-Dec): the stock de-rated from ~80-100x forward (FY22-FY25 forward years) to ~40-45x since mid-2025.
//   Published on the rule as written; the 12-month window × the same peers' 12-month move is a sensitivity row and flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { build } = require('./ASTRAL.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASTRAL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASTRAL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ASTRAL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', W12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), sa = fy => SA.find(r => r.fy === fy);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Business-line build = model revenue; other income = treasury yield × opening net treasury + misc
const LINES = build(AJ);
F.years.forEach((y, i) => { if (Math.abs(LINES[i].total - F.sales[i]) > 3) throw new Error(`ASTRAL business-line build ${y}: ${Math.round(LINES[i].total)} vs model ${F.sales[i]}: run node tools/authoring/ASTRAL.val.js`); });
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const tr = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0); if (Math.abs(tr + AS.otherIncome[i] - F.otherIncome[i]) > 0.6) throw new Error(`ASTRAL other income ${y}`); });
const TREAS_INC = F.years.map((_, i) => AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0));

// 2) Own one-year-forward P/E since Apr-2021 (house series, reported consolidated EPS)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('ASTRAL', M);
const house = forwardSeries('ASTRAL', M, 'eps').filter(([d]) => d >= '2021-04-01');
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HR = stat(house);
const byFy = {}; house.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their five-year medians
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const EXTRA = ['FINPIPE', 'APOLLOPIPE'];
const ALLS = ['ASTRAL', ...PEER_SYMS, ...EXTRA];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EVMED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5, 'evEbitda', 'EV Multiple')]));
const ev5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const mv5 = set => medOf(set.map(s => dr5[s]).filter(v => v != null));
const sector = mv5(USED), sectorEv = medOf(USED.map(s => ev5[s]));
const SUB = { pipes: mv5(['SUPREMEIND', 'FINPIPE']), tiles: mv5(['KAJARIACER', 'CERA', 'SOMANYCERA']), panels: mv5(['CENTURYPLY', 'STYLAMIND']),
  exCentury: mv5(USED.filter(s => s !== 'CENTURYPLY')), withFinpipe: mv5([...USED, 'FINPIPE']), all: mv5([...PEER_SYMS, ...EXTRA]) };
const k = 1 + sector / 100;
const POST = stat(house.filter(x => x[0] >= W12));
const dr12 = Object.fromEntries(USED.map(s => { const m12 = medFrom(s, W12); return [s, P[s]?.pe && m12 ? (P[s].pe / m12 - 1) * 100 : null]; }));
const sector12 = medOf(USED.map(s => dr12[s]));
const own5 = dr5.ASTRAL, ownMed5 = MED5.ASTRAL;
const shortName = s => ({ ASTRAL: 'Astral', SUPREMEIND: 'Supreme Industries', KAJARIACER: 'Kajaria Ceramics', CERA: 'Cera Sanitaryware', SOMANYCERA: 'Somany Ceramics', CENTURYPLY: 'Century Plyboards', STYLAMIND: 'Stylam Industries', PRINCEPIPE: 'Prince Pipes', GREENPANEL: 'Greenpanel', GREENLAM: 'Greenlam', FINPIPE: 'Finolex Industries', APOLLOPIPE: 'Apollo Pipes' }[s] || s);

// 4) Multiples (nearest half-turn): base = house median × sector move; bull = no move; bear = 25th percentile × move
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(HR.p25 * k) };
const peM = bl => bl.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { post12: half(POST.med * (1 + sector12 / 100)), ownMove: half(FM.median * (1 + own5 / 100)) };
for (const [key, v] of Object.entries(SUB)) ALT[key] = half(FM.median * (1 + v / 100));

// 5) EV/EBITDA cross-check: one-year-forward EV/EBITDA since Apr-2021 (EV = price × shares less net treasury at the last March;
//    EBITDA of the next full year, ours for FY27-28E), same weekly sampling, × the peers' EV move.
const ebitdaFy = {}, treasFy = {}; A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaFy[y] = A.ebitda[i]; treasFy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((y, i) => (ebitdaFy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const lastMar = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() : dt.getFullYear() - 1; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const evSeries = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round((p * shares - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)] * 10) / 10]).filter(x => x[1] > 0);
const evHist = evSeries.map(x => x[1]), evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ke = 1 + sectorEv / 100;
const evMULT = { base: half(evMed * ke), bull: half(evMed), bear: half(evP25 * ke) };
const ebitdaSep28 = sep(F.ebitda);

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp), postQ1 = latest.filter(s => s.date >= '2026-08-12');
const medTp = medOf(latest.map(s => s.tp)), medTpQ1 = medOf(postQ1.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, sa, b, price, shares, mcap, sep, Q1, FY26,
  LINES, treas0, TREAS_INC, fyOf, FM, house, HR, medByFy, fwdNow, sepNow, fwd27, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, dr5, EVMED5, ev5, sector, sectorEv, SUB, k, POST, dr12, sector12, own5, ownMed5, shortName,
  MULT, ALT, epsSep, tpAt, evSeries, evMed, evP25, evMULT, ebitdaSep28, BM, mv, rating, buyBelow, sellAbove, ST, latest, postQ1, medTp, medTpQ1, hi52, lo52 };

if (require.main === module) {
  console.log('lines', LINES.map(r => Math.round(r.total)), 'F.sales', F.sales.map(Math.round), 'treas0', n0(treas0), 'OI', F.otherIncome.map(Math.round), 'treasInc', TREAS_INC.map(Math.round));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, 'HR', HR, 'byFy', medByFy, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'SUB', SUB, 'sector12', sector12.toFixed(2), 'POST', POST, 'own5', own5);
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, evMULT, 'epsSep', epsSep);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'medTp', medTp, medTpQ1, 'buy<', buyBelow, 'sell>', sellAbove, 'hi/lo', hi52, lo52, 'F.eps', F.eps.map(n2));
}
